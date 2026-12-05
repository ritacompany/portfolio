// Geometry check for the About row accordion (docs/motion/capabilities-accordion/GATES.md, G1).
// Expected values come from his Figma row (6576:6789: boxes 629 of 1440, padding 36, card 115) and the
// reference timeline (hold 3 units, close over 3, linear), never from the page's own script.
//
//   node scripts/check-capabilities.mjs        prints CAPABILITIES_GEOMETRY_OK when every check passes
import { createServer } from "node:http";
import { existsSync, createReadStream } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");
const require = createRequire(import.meta.url);
const pwPath = [process.env.PLAYWRIGHT_MODULE, path.join(root, "node_modules/playwright/index.js")]
  .filter(Boolean).find((p) => existsSync(p)) || require.resolve("playwright", { paths: ["/opt/node-tools/node_modules", root] });
const pw = await import(pathToFileURL(pwPath).href);
const chromium = pw.chromium || pw.default.chromium;

// Figma: boxes 629 wide in a 1440 frame; a closed box is its card (115) with the box padding (36) each side.
const BOX = 629 / 1440, CLOSED = 36 + 115 + 36;
function expected(vw, u) {
  const s = Math.min(1, Math.max(0, (u - 3) / 3));
  const about = vw * BOX, mid = vw * BOX + (CLOSED - vw * BOX) * s;
  return { about, midRight: about + mid, normieRight: Math.max(vw, about + mid + vw * BOX), fade: 1 - s };
}

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const server = createServer((req, res) => {
  const f = path.join(site, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(site) || !existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const url = `http://127.0.0.1:${server.address().port}/motion-lab/capabilities-accordion.html`;

const fails = [];
const near = (a, b, tol, what) => { if (!(Math.abs(a - b) <= tol)) fails.push(`${what}: got ${Number(a).toFixed(2)}, expected ${Number(b).toFixed(2)}`); };
const browser = await chromium.launch();

async function open(vw, vh, reduced = false) {
  const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, reducedMotion: reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  await page.addInitScript(() => { window.__RENDER__ = true; });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page };
}
async function at(page, p) {
  return page.evaluate(async (p) => {
    const s = document.getElementById("ab");
    const top = s.getBoundingClientRect().top + scrollY;
    scrollTo(0, top + p * (s.offsetHeight - innerHeight));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const boxes = [...s.querySelectorAll(".ab__box")];
    const rect = (el) => el.getBoundingClientRect();
    return {
      rights: boxes.map((b) => rect(b).right), lefts: boxes.map((b) => rect(b).left),
      fades: boxes.map((b) => [...b.querySelectorAll(".ab__fade")].map((f) => +getComputedStyle(f).opacity)),
      cards: boxes.slice(1).map((b) => +getComputedStyle(b.querySelector(".ab__card")).opacity),
      aboutPill: rect(s.querySelector(".ab__pill")).left - rect(boxes[0]).left,
      pinTop: rect(s.querySelector(".ab__pin")).top,
      pinPos: getComputedStyle(s.querySelector(".ab__pin")).position,
      reached: Math.min(1, Math.max(0, (scrollY - top) / (s.offsetHeight - innerHeight))),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  }, p);
}

// Desktop grid: hold, then DSGN GUY closes to its card while its words fade; NORMIE fills.
for (const [vw, vh] of [[1440, 900], [1680, 1050], [1280, 800]]) {
  const { ctx, page } = await open(vw, vh);
  for (const u of [0, 1.5, 3, 4, 4.5, 5, 6]) {
    const r = await at(page, u / 6), e = expected(vw, r.reached * 6), tag = `${vw}x${vh} u=${u}`;
    near(r.rights[0], e.about, 0.75, `${tag} ABOUT right edge`);
    near(r.rights[1], e.midRight, 0.75, `${tag} DSGN GUY right edge`);
    near(r.rights[2], e.normieRight, 0.75, `${tag} NORMIE right edge`);
    r.fades[1].forEach((o) => near(o, e.fade, 0.02, `${tag} DSGN GUY words opacity`));
    r.fades[2].forEach((o) => near(o, 1, 0, `${tag} NORMIE words opacity`));
    r.cards.forEach((o, i) => near(o, 1, 0, `${tag} card ${i + 1} opacity`));
    near(r.aboutPill, 35, 0.5, `${tag} ABOUT pill inset`);
    near(r.pinTop, 0, 0.75, `${tag} pinned`);
  }
  const end = await at(page, 1);
  // NORMIE keeps its own width; at the end its right edge sits at or past the screen edge, never short of it.
  if (end.rights[2] < vw - 0.75) fails.push(`${vw}x${vh} end: NORMIE stops ${(vw - end.rights[2]).toFixed(1)}px short of the edge`);
  if (end.overflow > 0) fails.push(`${vw}x${vh}: horizontal overflow ${end.overflow}px`);
  await ctx.close();
}

// Tablet, phone and reduced motion: nothing pins, nothing moves, all words visible, no overflow.
for (const [vw, vh, reduced] of [[390, 844, false], [1024, 768, false], [1440, 900, true]]) {
  const { ctx, page } = await open(vw, vh, reduced);
  const a = await at(page, 0), b = await at(page, 0.5), tag = `${vw}x${vh}${reduced ? " reduced" : ""}`;
  if (a.pinPos === "sticky") fails.push(`${tag}: pin is still sticky`);
  a.rights.forEach((r, i) => near(r - a.lefts[i], b.rights[i] - b.lefts[i], 0.5, `${tag} box ${i + 1} changed width while scrolling`));
  [...a.fades, ...b.fades].flat().forEach((o) => near(o, 1, 0, `${tag} words opacity`));
  if (a.overflow > 0) fails.push(`${tag}: horizontal overflow ${a.overflow}px`);
  await ctx.close();
}

await browser.close();
server.close();
if (fails.length) { console.error(fails.map((f) => "FAIL  " + f).join("\n")); process.exit(1); }
console.log("CAPABILITIES_GEOMETRY_OK");
