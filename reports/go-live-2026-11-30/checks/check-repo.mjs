// G4, G5 (files) and G9: the repo side of the go-live gates.
//   node reports/go-live-2026-11-30/checks/check-repo.mjs secrets   -> SECRETS_CLEAN
//   node reports/go-live-2026-11-30/checks/check-repo.mjs noindex   -> NOINDEX_OK
//   node reports/go-live-2026-11-30/checks/check-repo.mjs build     -> BUILD_OK
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../../../", import.meta.url).pathname;
const run = (cmd, args) => execFileSync(cmd, args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 30 });
const mode = process.argv[2];
const problems = [];

// A literal value given to the gate secret: GATE_PASSWORD = "x", GATE_PASSWORD: x, GATE_PASSWORD=x.
// Template and env reads (env.GATE_PASSWORD, GATE_PASSWORD=${...}) are not values.
const assignment = /GATE_PASSWORD\s*[:=]\s*(?!\$\{)(?![)\s,;]|$)["']?[^\s"'`;,)]{4,}/;

if (mode === "secrets") {
  // Positive control first, so a regex that can never match is caught. The planted samples are this
  // file's own lines, so history lines that call assignment.test( are skipped below.
  if (!assignment.test('GATE_PASSWORD="hunter22"') || !assignment.test("GATE_PASSWORD=hunter22")) problems.push("self test: the pattern misses a planted password");
  if (assignment.test("const secret = env.GATE_PASSWORD;") || assignment.test("`GATE_PASSWORD=${password}`")) problems.push("self test: the pattern flags code that only reads the secret");
  const history = run("git", ["log", "-p", "--all", "--no-color", "--", "."]);
  history.split("\n").forEach((line) => { if (/^[+-](?![+-])/.test(line) && !line.includes("assignment.test(") && assignment.test(line)) problems.push(`history: ${line.slice(0, 120)}`); });
  const everTracked = run("git", ["log", "--all", "--name-only", "--format=", "--", ".dev.vars", "**/.dev.vars", ".env", ".env.local"]).trim();
  if (everTracked) problems.push(`secret file committed at some point: ${everTracked}`);
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log("SECRETS_CLEAN: no gate password value in any commit; .dev.vars and .env never committed");
}

if (mode === "noindex") {
  const robots = readFileSync(join(root, "site/robots.txt"), "utf8");
  if (!/^User-agent:\s*\*\s*$/m.test(robots) || !/^Disallow:\s*\/\s*$/m.test(robots) || /^Allow:/m.test(robots)) problems.push("site/robots.txt does not disallow everything");
  if (existsSync(join(root, "site/sitemap.xml"))) problems.push("site/sitemap.xml exists while the site is gated");
  const mw = readFileSync(join(root, "functions/_middleware.js"), "utf8");
  if (!/"X-Robots-Tag":\s*"noindex, nofollow"/.test(mw)) problems.push("middleware does not send X-Robots-Tag noindex");
  const pages = [];
  (function walk(dir) { for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) { if (!["dev", "motion-lab", "vendor"].includes(n)) walk(p); } else if (n.endsWith(".html")) pages.push(p); } })(join(root, "site"));
  // The header covers every response; the meta tag is a second layer some pages carry. Reported, not required.
  const bare = pages.filter((p) => !p.endsWith("profile-study.html") && !/<meta name="robots" content="noindex, nofollow">/.test(readFileSync(p, "utf8")));
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log(`NOINDEX_OK: robots.txt disallows all, no sitemap, X-Robots-Tag noindex on every response${bare.length ? `; pages without the extra meta tag: ${bare.map((p) => p.slice(root.length)).join(", ")}` : ""}`);
}

if (mode === "build") {
  console.log(run("npm", ["run", "check", "--silent"]).trim());
  run("npm", ["run", "build", "--silent"]);
  const dist = join(root, "dist");
  for (const banned of ["dev", "motion-lab", "haven/profile-study.html"]) if (existsSync(join(dist, banned))) problems.push(`dist contains ${banned}`);
  for (const needed of ["index.html", "haven/index.html", "mondai/index.html", "mondai/framework/index.html", "robots.txt"]) if (!existsSync(join(dist, needed))) problems.push(`dist lacks ${needed}`);
  if (existsSync(join(dist, "styles.css")) && !existsSync(join(dist, "css"))) problems.push("dist is the old holding page, not site/");
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log("BUILD_OK: npm run check passed; npm run build ships site/ without dev, motion-lab or the profile study");
}
if (!["secrets", "noindex", "build"].includes(mode)) { console.error("mode: secrets | noindex | build"); process.exit(2); }
