// Geometry check for the About row accordion (docs/motion/capabilities-accordion/GATES.md, G1).
// Expected values come from his Figma row (6576:6789: boxes 629 of 1440, padding 36, card 115, row 715)
// and from Reform Co's section as measured on their live site (scale = width / 1440 from 1200 up and 1 on
// tablets; label 40 above a bottom anchored row that shrinks on short screens; hold 3 units, then each box
// closes over 3, linear). Nothing is read from the page's own script.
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

const scaleFor = (vw) => (vw >= 1200 ? vw / 1440 : 1);
function expected(vw, u) {
  const s = scaleFor(vw), open = 629 * s, shut = (36 + 115 + 36) * s;
  const t = [0, 1].map((i) => Math.min(1, Math.max(0, (u - 3 - 3 * i) / 3)));
  const w0 = open + (shut - open) * t[0], w1 = open + (shut - open) * t[1];
  return { s, edges: [w0, w0 + w1], normieRight: Math.max(vw, w0 + w1 + open), fades: [1 - t[0], 1 - t[1], 1] };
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
    const R = (el) => el.getBoundingClientRect();
    const boxes = [...s.querySelectorAll(".ab__box")], row = s.querySelector(".ab__row"), label = s.querySelector(".ab__label");
    return {
      rights: boxes.map((b) => R(b).right), lefts: boxes.map((b) => R(b).left),
      fades: boxes.map((b) => [...b.querySelectorAll(".ab__fade")].map((f) => +getComputedStyle(f).opacity)),
      cards: boxes.map((b) => [R(b.querySelector(".ab__card")).width, +getComputedStyle(b.querySelector(".ab__card")).opacity, R(b.querySelector(".ab__card")).left - R(b).left]),
      rowTop: R(row).top, rowBottom: R(row).bottom, labelTop: R(label).top, labelBottom: R(label).bottom, labelLeft: R(label).left,
      pinTop: R(s.querySelector(".ab__pin")).top, pinPos: getComputedStyle(s.querySelector(".ab__pin")).position,
      reached: Math.min(1, Math.max(0, (scrollY - top) / (s.offsetHeight - innerHeight))),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  }, p);
}

// Desktop and tablet: hold, ABOUT closes, then DSGN GUY closes; cards stay; NORMIE fills; the reference's
// viewport behaviour for size and height.
for (const [vw, vh] of [[1440, 900], [1440, 700], [1920, 1080], [1280, 800], [1024, 768]]) {
  const { ctx, page } = await open(vw, vh);
  for (const u of [0, 1.5, 3, 4.5, 6, 7.5, 9]) {
    const r = await at(page, u / 9), e = expected(vw, r.reached * 9), tag = `${vw}x${vh} u=${u}`;
    near(r.rights[0], e.edges[0], 0.75, `${tag} ABOUT right edge`);
    near(r.rights[1], e.edges[1], 0.75, `${tag} DSGN GUY right edge`);
    near(r.rights[2], e.normieRight, 0.75, `${tag} NORMIE right edge`);
    r.fades.forEach((fs, i) => fs.forEach((o) => near(o, e.fades[i], 0.02, `${tag} box ${i + 1} words opacity`)));
    r.cards.forEach(([w, o, x], i) => { near(w, 115 * e.s, 0.75, `${tag} card ${i + 1} width`); near(o, 1, 0, `${tag} card ${i + 1} opacity`); near(x, 36 * e.s, 0.75, `${tag} card ${i + 1} inset`); });
    near(r.pinTop, 0, 0.75, `${tag} pinned`);
    near(r.rowBottom, vh, 0.75, `${tag} row sits on the screen bottom`);
    near(r.rowBottom - r.rowTop, Math.min(715 * e.s, vh - 40 * e.s - (r.labelBottom - r.labelTop) - 40 * e.s), 1, `${tag} row height`);
    near(r.rowTop - r.labelBottom, 40 * e.s, 1, `${tag} label gap`);
    near(r.labelLeft, 36 * e.s, 1, `${tag} label inset`);
    if (r.labelTop < 0) fails.push(`${tag}: label cut off at the top`);
  }
  const end = await at(page, 1);
  if (end.rights[2] < vw - 0.75) fails.push(`${vw}x${vh} end: NORMIE stops short of the edge`);
  if (end.overflow > 0) fails.push(`${vw}x${vh}: horizontal overflow ${end.overflow}px`);
  await ctx.close();
}

// Phone and reduced motion: nothing pins, nothing moves, all words visible, no overflow.
for (const [vw, vh, reduced] of [[390, 844, false], [1440, 900, true]]) {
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
if (fails.length) { console.error(fails.slice(0, 20).map((f) => "FAIL  " + f).join("\n") + (fails.length > 20 ? `\n... ${fails.length - 20} more` : "")); process.exit(1); }
console.log("CAPABILITIES_GEOMETRY_OK");
