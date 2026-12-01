// G2, G3 and part of G5: runs the real build behind the real middleware in Cloudflare's local runtime
// (wrangler pages dev) and proves the gate from outside, the way a browser would.
//
//   node reports/go-live-2026-11-30/checks/test-gate.mjs
//
// The test password is random per run, passed to wrangler as a binding and never written to disk.
// Needs wrangler: set WRANGLER to its path, or have it on PATH (npx wrangler). Prints GATE_TEST_OK.

import { spawn, execFileSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import { randomBytes } from "node:crypto";

const root = new URL("../../../", import.meta.url).pathname;
const port = 8799;
const base = `http://127.0.0.1:${port}`;
const password = randomBytes(18).toString("base64url");
const failures = [];
const fail = (msg) => failures.push(msg);

execFileSync("npm", ["run", "build", "--silent"], { cwd: root, stdio: "inherit" });
// Until his yes moves the page into site/gate/, test the proposal from site/dev/gate/.
if (!existsSync(`${root}dist/gate/index.html`) && existsSync(`${root}site/dev/gate`)) {
  cpSync(`${root}site/dev/gate`, `${root}dist/gate`, { recursive: true });
  console.log("note: gate page taken from site/dev/gate (proposal, not yet in site/gate)");
}

const wrangler = process.env.WRANGLER || "npx";
const args = [...(process.env.WRANGLER ? [] : ["wrangler"]), "pages", "dev", "dist", "--port", String(port), "--ip", "127.0.0.1", "--binding", `GATE_PASSWORD=${password}`, "--log-level", "warn"];
const server = spawn(wrangler, args, { cwd: root, stdio: ["ignore", "pipe", "pipe"], detached: true, env: { ...process.env, WRANGLER_SEND_METRICS: "false" } });
let log = "";
server.stdout.on("data", (d) => (log += d));
server.stderr.on("data", (d) => (log += d));
const stop = () => { try { process.kill(-server.pid, "SIGTERM"); } catch {} };

try {
  let up = false;
  for (let i = 0; i < 120 && !up; i++) {
    try { await fetch(`${base}/robots.txt`); up = true; } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  if (!up) throw new Error(`wrangler did not start:\n${log}`);

  const paths = ["/", "/haven", "/mondai", "/mondai/framework", "/assets/ui/footer-portrait.webp", "/css/home.css"];
  const mustMatch = { "/": /<title>Chadwick Fenner, product designer/, "/haven": /<html/i, "/mondai": /<html/i, "/mondai/framework": /<html/i, "/css/home.css": /[{}]/ };
  const isGate = (body) => body.includes('action="/__gate"');

  // G2: no cookie, every path is the gate page, never content.
  for (const path of paths.slice(0, 6)) {
    const res = await fetch(base + path, { redirect: "manual" });
    const body = await res.text();
    if (res.status !== 401 || !isGate(body)) fail(`G2 ${path}: expected gate (401), got ${res.status}`);
    if (!/noindex/.test(res.headers.get("x-robots-tag") || "")) fail(`G5 ${path}: gate response has no noindex header`);
    if (path !== "/" && !body.includes(`value="${path}"`)) fail(`G2 ${path}: gate does not remember the page asked for`);
  }

  // The gate page's own files load without the password, from any depth (absolute paths).
  const deep = await (await fetch(`${base}/mondai/framework`)).text();
  for (const ref of [...deep.matchAll(/(?:href|src)="(\/[^"]+)"/g)].map((m) => m[1])) {
    const r = await fetch(base + ref);
    if (r.status !== 200) fail(`gate page file ${ref} is blocked (${r.status})`);
  }
  if (!/href="\/gate\/gate\.css"/.test(deep)) fail("gate page stylesheet is not an absolute /gate/ path");

  // Wrong password: gate again with the error showing, and no cookie.
  const wrong = await fetch(`${base}/__gate`, { method: "POST", redirect: "manual", body: new URLSearchParams({ password: "not-it", next: "/haven" }) });
  const wrongBody = await wrong.text();
  if (wrong.status !== 401 || wrong.headers.get("set-cookie") || !/data-gate-error(?! hidden)[^>]*>/.test(wrongBody) || wrongBody.includes("data-gate-error hidden")) fail(`wrong password: expected 401 with the error line and no cookie, got ${wrong.status}`);

  // An outside next is refused.
  const bounce = await fetch(`${base}/__gate`, { method: "POST", redirect: "manual", body: new URLSearchParams({ password, next: "//evil.example/x" }) });
  if (bounce.headers.get("location") !== "/") fail(`open redirect: next=//evil.example went to ${bounce.headers.get("location")}`);

  // G3: right password, sent back to the page asked for, with a 30 day cookie.
  const right = await fetch(`${base}/__gate`, { method: "POST", redirect: "manual", body: new URLSearchParams({ password, next: "/mondai/framework" }) });
  const setCookie = right.headers.get("set-cookie") || "";
  if (right.status !== 303 || right.headers.get("location") !== "/mondai/framework") fail(`G3 login: expected 303 to /mondai/framework, got ${right.status} ${right.headers.get("location")}`);
  for (const part of ["HttpOnly", "Secure", "SameSite=Lax", "Max-Age=2592000", "Path=/"]) if (!setCookie.includes(part)) fail(`G3 cookie lacks ${part}`);
  const cookie = setCookie.split(";")[0];

  for (const path of paths.slice(0, 6)) {
    const res = await fetch(base + path, { headers: { Cookie: cookie } });
    const body = await res.text();
    if (res.status !== 200 || isGate(body)) { fail(`G3 ${path}: expected content (200), got ${res.status}`); continue; }
    if (mustMatch[path] && !mustMatch[path].test(body)) fail(`G3 ${path}: body is not the expected content`);
    if (!/noindex/.test(res.headers.get("x-robots-tag") || "")) fail(`G5 ${path}: content response has no noindex header`);
    if (!/private/.test(res.headers.get("cache-control") || "")) fail(`${path}: gated content is not marked private`);
  }
  // The next visit: same cookie, a fresh page, still in.
  const again = await fetch(`${base}/haven`, { headers: { Cookie: cookie } });
  if (again.status !== 200 || isGate(await again.text())) fail("G3 next visit: the cookie did not keep him in");

  // A forged or expired cookie is refused.
  const [exp, sig] = cookie.split("=")[1].split(".");
  for (const bad of [`cf_gate=${Number(exp) + 999}.${sig}`, `cf_gate=1.${sig}`, "cf_gate=junk"]) {
    const res = await fetch(`${base}/`, { headers: { Cookie: bad } });
    if (res.status !== 401) fail(`forged cookie ${bad.slice(0, 20)}... let in with ${res.status}`);
  }

  // robots.txt passes the gate and disallows everything (G5).
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  if (!/Disallow:\s*\/\s*$/m.test(robots)) fail("G5 robots.txt does not disallow everything");
} catch (error) {
  fail(String(error.stack || error));
} finally {
  stop();
  rmSync(`${root}.wrangler`, { recursive: true, force: true });
}

if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("GATE_TEST_OK: 6 paths gated without the password, open with it, cookie holds, forged cookies and outside redirects refused");
