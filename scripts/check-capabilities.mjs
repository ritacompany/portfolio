// Geometry check for the About row accordion (docs/motion/capabilities-accordion/GATES.md, G1).
// Expected values come from his Figma row (6576:6789: boxes 629 of 1440, padding 36, card 115, row 715)
// and from Reform Co's section as measured on their live site (scale = width / 1440 from 1200 up and 1 on
// tablets; label 40 above a bottom anchored row that shrinks on short screens; hold 3 units, then each box
// closes over 3, linear). Nothing is read from the page's own script.
//
// Round 4 and 5 (his calls, 5 Dec): the About label in normal case, every line Neutral/700, no card in
// ABOUT, and Reform's end panel: NORMIE closes too and a blank white panel slides in from off the screen and
// fills the row (12 units, as Reform's 200vh section).
//
//   node scripts/check-capabilities.mjs        prints CAPABILITIES_GEOMETRY_OK and ROUND4_OK when every
//                                               check passes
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
  const t = [0, 1, 2].map((i) => Math.min(1, Math.max(0, (u - 3 - 3 * i) / 3)));
  const w = t.map((ti) => open + (shut - open) * ti);
  const edges = [w[0], w[0] + w[1], w[0] + w[1] + w[2]];
  return { s, edges, endRight: Math.max(vw, edges[2] + open), fades: t.map((ti) => 1 - ti) };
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

const fails = [], r4 = [];
let normieAt0;
const U = 12;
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
      cards: boxes.map((b) => b.querySelector(".ab__card")).map((c, i) => c && [R(c).width, +getComputedStyle(c).opacity, R(c).left - R(boxes[i]).left]),
      lines: boxes.map((b) => getComputedStyle(b).boxShadow),
      descs: boxes.map((b) => b.querySelector(".ab__desc")).map((d) => d && [R(d).width, R(d).right, d.getClientRects().length && Math.round(R(d).height)]),
      labelCase: getComputedStyle(label).textTransform, labelText: label.textContent.trim(),
      endBg: boxes[3] && getComputedStyle(boxes[3]).backgroundColor, endText: boxes[3] && boxes[3].textContent.trim(),
      endSection: !!document.getElementById("end"), sectionH: s.offsetHeight,
      rowTop: R(row).top, rowBottom: R(row).bottom, labelTop: R(label).top, labelBottom: R(label).bottom, labelLeft: R(label).left,
      pinTop: R(s.querySelector(".ab__pin")).top, pinPos: getComputedStyle(s.querySelector(".ab__pin")).position,
      reached: Math.min(1, Math.max(0, (scrollY - top) / (s.offsetHeight - innerHeight))),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  }, p);
}

// Desktop and tablet: hold, ABOUT, DSGN GUY and NORMIE close in turn; cards stay; the end panel fills; the reference's
// viewport behaviour for size and height.
for (const [vw, vh] of [[1440, 900], [1440, 700], [1920, 1080], [1280, 800], [1024, 768]]) {
  const { ctx, page } = await open(vw, vh);
  for (const u of [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12]) {
    const r = await at(page, u / U), e = expected(vw, r.reached * U), tag = `${vw}x${vh} u=${u}`;
    if (r.rights.length !== 4) { fails.push(`${tag}: ${r.rights.length} boxes, expected ABOUT, DSGN GUY, NORMIE and the end panel`); continue; }
    near(r.rights[0], e.edges[0], 0.75, `${tag} ABOUT right edge`);
    near(r.rights[1], e.edges[1], 0.75, `${tag} DSGN GUY right edge`);
    near(r.rights[2], e.edges[2], 0.75, `${tag} NORMIE right edge`);
    near(r.rights[3], e.endRight, 0.75, `${tag} end panel right edge`);
    if (u === 0 && r.lefts[3] < vw) r4.push(`${tag}: end panel already on the screen at the start (left ${r.lefts[3]})`);
    if (r.endBg !== "rgb(255, 255, 255)") r4.push(`${tag}: end panel is ${r.endBg}, not white`);
    if (r.endText) r4.push(`${tag}: end panel is not blank ("${r.endText}")`);
    r.fades.forEach((fs, i) => fs.forEach((o) => near(o, e.fades[i], 0.02, `${tag} box ${i + 1} words opacity`)));
    if (r.cards[0]) r4.push(`${tag}: ABOUT still has a card`);
    if (r.cards[3]) r4.push(`${tag}: end panel has a card`);
    r.cards.slice(1, 3).forEach((c, j) => { const i = j + 1; if (!c) return fails.push(`${tag}: card ${i + 1} missing`); const [w, o, x] = c; near(w, 115 * e.s, 0.75, `${tag} card ${i + 1} width`); near(o, 1, 0, `${tag} card ${i + 1} opacity`); near(x, 36 * e.s, 0.75, `${tag} card ${i + 1} inset`); });
    // Lines: ABOUT, DSGN GUY and NORMIE end on a 1 px Neutral/700 line (#1d1d21); the end panel has none.
    r.lines.slice(0, 3).forEach((l, i) => { if (!(l.includes("rgb(29, 29, 33)") && l.includes("-1px"))) r4.push(`${tag}: box ${i + 1} line is ${l}, not Neutral/700`); });
    if (r.lines[3] !== "none") r4.push(`${tag}: end panel has a line (${r.lines[3]})`);
    // NORMIE's words keep one layout while its box changes width.
    if (u === 0) normieAt0 = r.descs[2];
    else { near(r.descs[2][0], normieAt0[0], 0.5, `${tag} NORMIE description reflowed (width)`); near(r.descs[2][2], normieAt0[2], 0.5, `${tag} NORMIE description reflowed (height)`); }
    near(r.pinTop, 0, 0.75, `${tag} pinned`);
    near(r.rowBottom, vh, 0.75, `${tag} row sits on the screen bottom`);
    near(r.rowBottom - r.rowTop, Math.min(715 * e.s, vh - 40 * e.s - (r.labelBottom - r.labelTop) - 40 * e.s), 1, `${tag} row height`);
    near(r.rowTop - r.labelBottom, 40 * e.s, 1, `${tag} label gap`);
    near(r.labelLeft, 36 * e.s, 1, `${tag} label inset`);
    if (r.labelTop < 0) fails.push(`${tag}: label cut off at the top`);
  }
  const end = await at(page, 1);
  if (end.labelCase !== "none" || end.labelText !== "About") r4.push(`${vw}x${vh}: label is "${end.labelText}" with text-transform ${end.labelCase}, not normal case About`);
  if (end.endSection) r4.push(`${vw}x${vh}: a separate ending section is back; the ending is the end panel in the row`);
  if (end.rights[3] < vw - 0.75) fails.push(`${vw}x${vh} end: the end panel stops short of the edge`);
  // Reform's section is 200vh: the 12 units take one screen of scroll.
  near(end.sectionH, 2 * vh, 1, `${vw}x${vh} section height`);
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
fails.push(...r4);
if (fails.length) { console.error(fails.slice(0, 20).map((f) => "FAIL  " + f).join("\n") + (fails.length > 20 ? `\n... ${fails.length - 20} more` : "")); process.exit(1); }
console.log("CAPABILITIES_GEOMETRY_OK\nROUND4_OK");
