// Rebus round 1: renders each direction (A, B, C) in place on site/dev/rebus/frame.html at 390, 768, 1440 and 1920,
// fails on sideways scroll, text spilling out of the section or a script error, and saves a screenshot of the rebus
// section with its neighbours to output/rebus/. Serves site/ itself on a free port. Prints "rebus render ok".
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

// Playwright is pre-installed globally in the cloud container and in node_modules on his Mac.
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }

const root = resolve(new URL("../../site/", import.meta.url).pathname);
const out = resolve(new URL("../../output/rebus/", import.meta.url).pathname);
mkdirSync(out, { recursive: true });
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".jpg": "image/jpeg" };
const server = createServer((req, res) => {
  let p = join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" });
  createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const widths = [390, 768, 1440, 1920];
const problems = [];
const browser = await chromium.launch();
for (const v of ["a", "b", "c"]) {
  for (const w of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${base}/dev/rebus/frame.html?v=${v}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate((v) => {
      const sec = document.querySelector(`.rb-v${v}`);
      const box = sec.getBoundingClientRect();
      const visible = getComputedStyle(sec).display !== "none";
      const others = [...document.querySelectorAll(".rb")].filter((s) => s !== sec && getComputedStyle(s).display !== "none").length;
      const spill = [];
      for (const el of sec.querySelectorAll("*")) {
        const b = el.getBoundingClientRect();
        if (!b.width) continue;
        if (b.left < box.left - 0.5 || b.right > box.right + 0.5 || b.top < box.top - 0.5 || b.bottom > box.bottom + 0.5) spill.push(el.className || el.tagName);
        if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== "visible") spill.push("clipped " + el.className);
      }
      // Text that leaves the content box (between the page margins) counts as spill too.
      const cs = getComputedStyle(sec);
      const left = box.left + parseFloat(cs.paddingLeft), right = box.right - parseFloat(cs.paddingRight);
      for (const el of sec.querySelectorAll(".rb-pill, .rb-sum__line, .rb__text")) {
        const b = el.getBoundingClientRect();
        if (b.left < left - 0.5 || b.right > right + 0.5) spill.push("past margin " + el.className);
      }
      return { visible, others, spill, sideways: document.documentElement.scrollWidth - innerWidth, h: Math.round(box.height), top: box.top + scrollY };
    }, v);
    if (!r.visible) problems.push(`${v} ${w}: section hidden`);
    if (r.others) problems.push(`${v} ${w}: ${r.others} other directions showing`);
    if (r.sideways > 0) problems.push(`${v} ${w}: sideways scroll ${r.sideways}px`);
    if (r.spill.length) problems.push(`${v} ${w}: spill ${[...new Set(r.spill)].join(", ")}`);
    if (errors.length) problems.push(`${v} ${w}: script error ${errors[0]}`);
    // The rebus with a slice of the hero above and the work title below.
    const top = Math.max(0, r.top - 160);
    await page.setViewportSize({ width: w, height: Math.min(r.h + 360, 2400) });
    await page.evaluate((y) => window.scrollTo(0, y), top);
    await page.screenshot({ path: join(out, `${v}-${w}.png`) });
    console.log(`${v.toUpperCase()} at ${w}: section ${r.h}px tall`);
    await page.close();
  }
}
await browser.close();
server.close();
if (problems.length) { console.log(problems.join("\n")); process.exit(1); }
console.log("rebus render ok");
