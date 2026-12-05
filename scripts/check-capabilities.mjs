// Geometry check for the capabilities accordion (docs/motion/capabilities-accordion/GATES.md, G1).
// Expected values are worked out here from tokens.css and the reference timeline, never read from the
// page's own script, so a wrong formula in the page fails.
//
//   node scripts/check-capabilities.mjs        prints CAPABILITIES_GEOMETRY_OK when every check passes
import { createServer } from "node:http";
import { readFileSync, existsSync, createReadStream } from "node:fs";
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

// Grid values straight from tokens.css: the :root block and the two breakpoint blocks.
const tokens = readFileSync(path.join(site, "css/tokens.css"), "utf8");
const grab = (block, name) => Number(block.match(new RegExp(`--${name}:\\s*([\\d.]+)`))[1]);
const desktopBlock = tokens.slice(0, tokens.indexOf("@media"));
const tabletBlock = tokens.slice(tokens.indexOf("@media (max-width: 1199.98px)"), tokens.indexOf("@media (max-width: 767.98px)"));
const grids = {
  desktop: { n: grab(desktopBlock, "grid-columns"), m: grab(desktopBlock, "grid-margin"), g: grab(desktopBlock, "grid-gutter"), max: grab(desktopBlock, "page-max") },
  tablet: { n: grab(tabletBlock, "grid-columns"), m: grab(tabletBlock, "grid-margin"), g: grab(tabletBlock, "grid-gutter") },
};
grids.tablet.max = grids.desktop.max;

// Reference timeline (Reform Co, read from their code): hold 3 units, each closing 3 units, linear.
// Three panels, last never closes: 9 units. Open 5 grid units on 12 columns (4 on 8), closed 2.
function expected(vw, grid, u) {
  const { n, m, g, max } = grid;
  const w = Math.min(vw, max), off = (vw - w) / 2;
  const unit = (w - 2 * m - (n - 1) * g) / n + g;
  const line = (k) => off + m + k * unit - g / 2;
  const OPEN = n === 12 ? 5 : 4, CLOSED = 2;
  const s = [0, 1].map((i) => Math.min(1, Math.max(0, (u - 3 - 3 * i) / 3)));
  const w1 = line(OPEN) + (line(CLOSED) - line(OPEN)) * s[0];
  const w2 = OPEN * unit + (CLOSED * unit - OPEN * unit) * s[1];
  return { edges: [w1, w1 + w2], fades: [1 - s[0], 1 - s[1], 1], lastRight: Math.max(vw, w1 + w2 + OPEN * unit) };
}

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  const f = path.join(site, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(site) || !existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const url = `http://127.0.0.1:${server.address().port}/motion-lab/capabilities-accordion.html`;

const fails = [];
const near = (a, b, tol, what) => { if (Math.abs(a - b) > tol) fails.push(`${what}: got ${a.toFixed(2)}, expected ${b.toFixed(2)}`); };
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
    const s = document.getElementById("cap");
    const top = s.getBoundingClientRect().top + scrollY;
    scrollTo(0, top + p * (s.offsetHeight - innerHeight));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const panels = [...s.querySelectorAll(".cap__panel")];
    return {
      rights: panels.map((el) => el.getBoundingClientRect().right),
      lefts: panels.map((el) => el.getBoundingClientRect().left),
      fades: panels.map((el) => [...el.querySelectorAll(".cap__fade")].map((f) => +getComputedStyle(f).opacity)),
      cards: panels.map((el) => +getComputedStyle(el.querySelector(".cap__card")).opacity),
      pinTop: s.querySelector(".cap__pin").getBoundingClientRect().top,
      // Scroll lands on whole pixels, so expected values use the progress actually reached.
      reached: Math.min(1, Math.max(0, (scrollY - top) / (s.offsetHeight - innerHeight))),
      pinPos: getComputedStyle(s.querySelector(".cap__pin")).position,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  }, p);
}

// Desktop and tablet: sample the timeline at hold, mid hold, each closing's start, middle and end.
for (const [vw, vh, grid] of [[1440, 900, grids.desktop], [1680, 1050, grids.desktop], [1199, 800, grids.tablet], [1024, 768, grids.tablet]]) {
  const { ctx, page } = await open(vw, vh);
  for (const u of [0, 1.5, 3, 4.5, 6, 7.5, 9]) {
    const r = await at(page, u / 9), e = expected(vw, grid, r.reached * 9), tag = `${vw}x${vh} u=${u}`;
    near(r.rights[0], e.edges[0], 0.75, `${tag} divider 1`);
    near(r.rights[1], e.edges[1], 0.75, `${tag} divider 2`);
    near(r.rights[2], e.lastRight, 0.75, `${tag} last panel right edge`);
    r.fades.forEach((fs, i) => fs.forEach((o) => near(o, e.fades[i], 0.02, `${tag} panel ${i + 1} words opacity`)));
    r.cards.forEach((o, i) => near(o, 1, 0, `${tag} panel ${i + 1} card opacity`));
    near(r.pinTop, 0, 0.75, `${tag} pinned`);
  }
  // End state: last panel fills to the screen edge.
  const end = await at(page, 1);
  near(end.rights[2], vw, 0.75, `${vw}x${vh} end, last panel reaches the right edge`);
  if (end.overflow > 0) fails.push(`${vw}x${vh}: horizontal overflow ${end.overflow}px`);
  await ctx.close();
}

// Phones and reduced motion: nothing pins, nothing moves, all words visible, no overflow.
for (const [vw, vh, reduced] of [[390, 844, false], [1440, 900, true], [1024, 768, true]]) {
  const { ctx, page } = await open(vw, vh, reduced);
  const a = await at(page, 0), b = await at(page, 0.5), tag = `${vw}x${vh}${reduced ? " reduced" : ""}`;
  if (a.pinPos === "sticky") fails.push(`${tag}: pin is still sticky`);
  a.lefts.forEach((l, i) => near(l, b.lefts[i], 0.5, `${tag} panel ${i + 1} moved sideways while scrolling`));
  a.rights.forEach((r, i) => near(r - a.lefts[i], b.rights[i] - b.lefts[i], 0.5, `${tag} panel ${i + 1} changed width while scrolling`));
  [...a.fades, ...b.fades].flat().forEach((o) => near(o, 1, 0, `${tag} words opacity`));
  if (a.overflow > 0) fails.push(`${tag}: horizontal overflow ${a.overflow}px`);
  await ctx.close();
}

await browser.close();
server.close();
if (fails.length) { console.error(fails.map((f) => "FAIL  " + f).join("\n")); process.exit(1); }
console.log("CAPABILITIES_GEOMETRY_OK");
