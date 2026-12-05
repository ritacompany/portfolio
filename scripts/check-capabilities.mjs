// Geometry check for the About row accordion (docs/motion/capabilities-accordion/GATES.md, G1).
// Expected values come from his Figma row (6576:6789: boxes 629 of 1440, padding 36, card 115, row 715)
// and from Reform Co's section as measured on their live site (scale = width / 1440 from 1200 up and 1 on
// tablets; label 40 above a bottom anchored row that shrinks on short screens; hold 3 units, then each box
// closes over 3, linear). Nothing is read from the page's own script.
//
// Round 4 (his calls, 5 Dec): the About label in normal case, every line Neutral/700 and none at the screen
// edge, no card in ABOUT, NORMIE's content laid out at its end width (filling the screen, never reflowing)
// and a blank white section straight after the row.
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

const fails = [], r4 = [];
let normieAt0;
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
      end: (() => { const e = document.getElementById("end"); return e && { prev: e.previousElementSibling === s, bg: getComputedStyle(e).backgroundColor, h: R(e).height, top: R(e).top, sBottom: R(s).bottom }; })(),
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
    if (r.cards[0]) r4.push(`${tag}: ABOUT still has a card`);
    r.cards.slice(1).forEach((c, j) => { const i = j + 1; if (!c) return fails.push(`${tag}: card ${i + 1} missing`); const [w, o, x] = c; near(w, 115 * e.s, 0.75, `${tag} card ${i + 1} width`); near(o, 1, 0, `${tag} card ${i + 1} opacity`); near(x, 36 * e.s, 0.75, `${tag} card ${i + 1} inset`); });
    // Lines: ABOUT and DSGN GUY end on a 1 px Neutral/700 line (#1d1d21); NORMIE meets the screen edge with none.
    r.lines.slice(0, 2).forEach((l, i) => { if (!(l.includes("rgb(29, 29, 33)") && l.includes("-1px"))) r4.push(`${tag}: box ${i + 1} line is ${l}, not Neutral/700`); });
    if (r.lines[2] !== "none") r4.push(`${tag}: NORMIE has a line at the screen edge (${r.lines[2]})`);
    // NORMIE's words keep one layout from start to end, and at the end they run to its right padding.
    if (u === 0) normieAt0 = r.descs[2];
    else { near(r.descs[2][0], normieAt0[0], 0.5, `${tag} NORMIE description reflowed (width)`); near(r.descs[2][2], normieAt0[2], 0.5, `${tag} NORMIE description reflowed (height)`); }
    if (u === 9) near(r.descs[2][1], Math.max(vw, e.edges[1] + 629 * e.s) - 36 * e.s, 1.5, `${tag} NORMIE description does not reach its box's right padding at the end`);
    near(r.pinTop, 0, 0.75, `${tag} pinned`);
    near(r.rowBottom, vh, 0.75, `${tag} row sits on the screen bottom`);
    near(r.rowBottom - r.rowTop, Math.min(715 * e.s, vh - 40 * e.s - (r.labelBottom - r.labelTop) - 40 * e.s), 1, `${tag} row height`);
    near(r.rowTop - r.labelBottom, 40 * e.s, 1, `${tag} label gap`);
    near(r.labelLeft, 36 * e.s, 1, `${tag} label inset`);
    if (r.labelTop < 0) fails.push(`${tag}: label cut off at the top`);
  }
  const end = await at(page, 1);
  if (end.labelCase !== "none" || end.labelText !== "About") r4.push(`${vw}x${vh}: label is "${end.labelText}" with text-transform ${end.labelCase}, not normal case About`);
  if (!end.end) r4.push(`${vw}x${vh}: no ending section`);
  else {
    if (!end.end.prev) r4.push(`${vw}x${vh}: ending section does not follow the row`);
    if (end.end.bg !== "rgb(255, 255, 255)") r4.push(`${vw}x${vh}: ending section is ${end.end.bg}, not white`);
    near(end.end.h, vh, 1, `${vw}x${vh} ending section height`);
    near(end.end.top, end.end.sBottom, 0.5, `${vw}x${vh} ending section starts where the row's section ends`);
  }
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
fails.push(...r4);
if (fails.length) { console.error(fails.slice(0, 20).map((f) => "FAIL  " + f).join("\n") + (fails.length > 20 ? `\n... ${fails.length - 20} more` : "")); process.exit(1); }
console.log("CAPABILITIES_GEOMETRY_OK\nROUND4_OK");
