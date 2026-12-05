// Checks the 4 Dec branch build against the Figma frames (Desktop 1 (MVP), CS page, "Branch 1 and 2").
// Pages are the proposals in site/dev (branch-1 or branch-2, framework-caps, collection-updated).
// Starts its own server on a spare port, measures the real pages in Chromium and prints
// "branches check OK" only when every assertion holds. Usage: node scripts/check-branches.mjs
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const port = 4390 + Math.floor(Math.random() * 50);
const server = spawn(process.execPath, [new URL("./serve.mjs", import.meta.url).pathname], { env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
const base = `http://127.0.0.1:${port}`;
const fails = [];
const near = (a, b, tol, what) => { if (Math.abs(a - b) > tol) fails.push(`${what}: ${a.toFixed(1)} vs ${b}`); };
const yes = (ok, what) => { if (!ok) fails.push(what); };

await new Promise((r) => setTimeout(r, 600));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const open = async (path, width, height = 900) => {
    await page.setViewportSize({ width, height });
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
  };
  const box = (sel) => page.evaluate((sel) => {
    const e = document.querySelector(sel); if (!e) return null;
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height, fs: parseFloat(cs.fontSize), tt: cs.textTransform };
  }, sel);

  // No sideways scroll anywhere, at every review width
  const fs = await import("node:fs");
const homePath = ["/dev/branch-1/", "/dev/branch-2/"].find((p) => fs.existsSync(new URL(`../site${p}index.html`, import.meta.url)));
if (!homePath) { console.error("no branch home page in site/dev"); process.exit(1); }
for (const path of [homePath, "/dev/collection-updated/", "/dev/framework-caps/"]) for (const w of [390, 768, 1024, 1440]) {
    await open(path, w);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    yes(sw <= w, `${path} at ${w} scrolls sideways (${sw})`);
  }

  // Home at 1440
  await open(homePath, 1440);
  const branch = await page.evaluate(() => (document.querySelector(".wk-b1") ? 1 : document.querySelector(".wk-b2") ? 2 : 0));
  yes(branch > 0, "home has neither branch's works section");
  const t = await box(".wk__title, .wk__band-text");
  yes(t && t.fs === 96 && t.tt === "uppercase", "Selected works is not Display/96 in capitals");
  const panels = await page.evaluate(() => document.querySelectorAll(".ab-panel").length);
  yes(panels === 3, `About has ${panels} panels, Figma has 3`);
  const about = await box(".ab__title");
  yes(about && about.fs === 96 && about.tt === "uppercase", "ABOUT is not Display/96 in capitals");
  const m = await box(".wk-media-mondai"), h = await box(".wk-media-haven");
  near(m.w, 722.04, 1, "Mondai picture width"); near(m.h, 481.59, 1, "Mondai picture height");
  near(h.w, 349, 1, "Haven picture width"); near(h.h, 412.02, 1, "Haven picture height");
  const ab = await box(".ab");
  if (branch === 1) {
    const cards = await box(".wk__cards");
    near(cards.y, 878 + 279, 1.5, "Branch 1 card field top");
    near(m.x, 718.96, 1.5, "Branch 1 Mondai picture left");
    near(h.x, 40.27, 1, "Branch 1 Haven picture left"); near(h.y - cards.y, 445, 1.5, "Branch 1 Haven picture top in field");
    near(ab.y, 2078, 1.5, "Branch 1 About top");
  } else if (branch === 2) {
    const band = await page.evaluate(() => [document.querySelectorAll(".wk__band .wk__band-text").length, document.querySelectorAll(".wk__band img").length]);
    yes(band[0] === 3 && band[1] === 3, `Branch 2 band has ${band[0]} titles and ${band[1]} asterisks, Figma has 3 and 3`);
    near(m.x, 740.28, 1.5, "Branch 2 Mondai picture left");
    near(h.x, 40, 1, "Branch 2 Haven picture left");
    near(ab.y, 2251.32, 2, "Branch 2 About top");
  }

  // Framework case study
  await open("/dev/framework-caps/", 1440);
  const h1 = await box(".fw-title");
  yes(h1 && h1.fs === 178 && h1.tt === "uppercase", `Framework title is ${h1 && h1.fs}px ${h1 && h1.tt}, not Display/178 in capitals`);
  const eyebrows = await page.evaluate(() => [...document.querySelectorAll(".fw-sec > h2")].map((e) => [parseFloat(getComputedStyle(e).fontSize), getComputedStyle(e).textTransform]));
  yes(eyebrows.length === 14 && eyebrows.every(([fs, tt]) => fs === 16 && tt === "uppercase"), `framework eyebrows not all Label/16 C (${JSON.stringify(eyebrows)})`);
  const refs = await page.evaluate(() => [...document.querySelectorAll(".ref-label")].map((e) => parseFloat(getComputedStyle(e).fontSize)));
  yes(refs.length === 4 && refs.every((fs) => fs === 12), "reference labels not Label/12 C");

  // Collection
  await open("/dev/collection-updated/", 1440, 778);
  const media = await page.evaluate(() => [...document.querySelectorAll(".cv-card__media")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }));
  yes(media.length === 3, "collection does not have 3 cards");
  media.forEach(([x, y, w, hh], i) => { near(w, 295.8, 1, `card ${i + 1} width`); near(hh, 352.11, 1, `card ${i + 1} height`); near(y, 67, 1.5, `card ${i + 1} top`); });
  near(media[0][0], 233.6, 1.5, "first card left");
  const name = await box(".cv-name"), kind = await box(".cv-kind");
  yes(name.fs === 96 && name.tt === "uppercase", "MONDAI is not Display/96 in capitals");
  yes(kind.fs === 20 && kind.tt === "uppercase", "collection label is not Label/20 C");
  near(name.x, 40, 1, "MONDAI left");
} finally {
  await browser.close();
  server.kill();
}

if (fails.length) { console.error(fails.join("\n")); console.error(`branches check failed: ${fails.length}`); process.exit(1); }
console.log("branches check OK");
