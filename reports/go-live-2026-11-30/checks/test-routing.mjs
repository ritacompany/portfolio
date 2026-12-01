// G2 and G3: which host gets which page, run against functions/_middleware.js in Node with stand in
// Pages objects. chadwickfenner.com and www get the holding page on every path; pages.dev and any other
// host get the real site; noindex on everything.
//   node reports/go-live-2026-11-30/checks/test-routing.mjs [path to middleware] -> ROUTING_OK
import { fileURLToPath, pathToFileURL } from "node:url";
const target = process.argv[2] || fileURLToPath(new URL("../../../functions/_middleware.js", import.meta.url));
const { onRequest } = await import(pathToFileURL(target).href);

const SOON = "<p>Coming soon.</p>";
const env = { ASSETS: { fetch: async (u) => new Response(new URL(u).pathname === "/soon/" ? SOON : "MISSING", { status: 200 }) } };
const call = async (url) => {
  const res = await onRequest({ request: new Request(url), env, next: async () => new Response("SITE", { status: 200 }) });
  return { status: res.status, body: await res.text(), robots: res.headers.get("x-robots-tag") };
};

const problems = [];
const paths = ["/", "/haven", "/mondai", "/mondai/framework", "/css/home.css", "/assets/ui/footer-portrait.webp"];
for (const host of ["chadwickfenner.com", "www.chadwickfenner.com"]) {
  for (const p of paths) {
    const r = await call(`https://${host}${p}`);
    if (r.body !== SOON) problems.push(`${host}${p}: expected the holding page, got ${r.body.slice(0, 20)}`);
    if (r.robots !== "noindex, nofollow") problems.push(`${host}${p}: no noindex`);
  }
  for (const p of ["/soon/soon.css", "/assets/fonts/satoshi-700.woff2", "/robots.txt"]) {
    if ((await call(`https://${host}${p}`)).body !== "SITE") problems.push(`${host}${p}: holding page file not served`);
  }
}
for (const host of ["chadwick-portfolio.pages.dev", "abc123.chadwick-portfolio.pages.dev", "chadwickfenner.com.evil.example"]) {
  for (const p of paths) {
    const r = await call(`https://${host}${p}`);
    if (r.body !== "SITE") problems.push(`${host}${p}: expected the site`);
    if (r.robots !== "noindex, nofollow") problems.push(`${host}${p}: no noindex`);
  }
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("ROUTING_OK: chadwickfenner.com and www show Coming soon on every path; pages.dev and other hosts show the site; noindex everywhere");
