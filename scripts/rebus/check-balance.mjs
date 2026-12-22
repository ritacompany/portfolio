// Round 7 redo: each board keeps its reference's balance of type and white space.
//   empty share of the rendered board (scripts/rebus/empty.py) within 12 points of the reference screenshot's
//   main type size (largest share of characters x size squared, as in check-round7 quality) within 25% of the
//   reference's main type size, measured by hand from the screenshot at 1440 wide (docs/rebus/ROUND7-REDO.md)
// Prints "balance ok".
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }
const here = (p) => resolve(new URL(p, import.meta.url).pathname);
const proj = here("../../docs/rebus/canvas/project"); const refs = here("../../docs/rebus/references-web");
const index = JSON.parse(readFileSync(join(proj, "canvas.json"), "utf8"));
const REF = {
  "Bands.dc.html": ["gallery-gass-records.jpg", 140], "Names.dc.html": ["gallery-possible-monuments.jpg", 150],
  "Imagine.dc.html": ["refero-replicate-imagine-refero.jpg", 140], "Editorial.dc.html": ["about-editorial-story.jpg", 92],
  "Pills.dc.html": ["edit-framer-video-in-text.jpg", 64], "Devices.dc.html": ["showcase-uxerflow.jpg", 88],
  "Swap.dc.html": ["about-rove-beyond.jpg", 110], "Things.dc.html": ["music-rechabite-meet-me.jpg", 160],
  "Stamps.dc.html": ["about-geoform.jpg", 150],
};
const fonts = { a7a05ede7089ef4927f19af1bd87070c: here("../../site/assets/fonts/satoshi-500.woff2"), "173a78441da44ff5b5d28d24afe2ff98": here("../../site/assets/fonts/satoshi-700.woff2") };
const empty = (png) => +execFileSync("python3", [here("./empty.py"), png]).toString().match(/empty\s+(\d+)%/)[1];
const out = join(tmpdir(), "rebus-balance"); mkdirSync(out, { recursive: true });
const browser = await chromium.launch(); const bad = [];
for (const [f, [ref, refMain]] of Object.entries(REF)) {
  let s = readFileSync(join(proj, f), "utf8");
  let body = s.slice(s.indexOf("<x-dc>") + 6, s.indexOf("</x-dc>")).replace(/<\/?helmet>/g, "");
  for (const [id, p] of Object.entries(fonts)) body = body.replaceAll("/_blob/" + id, "file://" + p);
  writeFileSync(join(out, f + ".html"), "<!doctype html><meta charset=utf-8><body style=margin:0>" + body);
  const page = await browser.newPage({ viewport: { width: 1440, height: +(s.match(/"height":(\d+)/) || [0, 800])[1] } });
  await page.goto("file://" + join(out, f + ".html")); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
  const main = await page.evaluate(() => { const w = new Map(); const tw = document.createTreeWalker(document.querySelector("body > div"), NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) { const e = tw.currentNode.parentElement; const t = tw.currentNode.textContent.trim(); if (!t || /^(STYLE|SCRIPT|LINK)$/.test(e.tagName)) continue;
      const fs = parseFloat(getComputedStyle(e).fontSize); w.set(fs, (w.get(fs) || 0) + t.length * fs * fs); }
    return [...w.entries()].sort((a, b) => b[1] - a[1])[0][0]; });
  const png = join(out, f + ".png"); await page.screenshot({ path: png }); await page.close();
  const eb = empty(png), er = empty(join(refs, ref));
  const line = `${f.padEnd(18)} empty ${eb}% vs ref ${er}%   main ${main}px vs ref ${refMain}px`;
  console.log(line);
  if (Math.abs(eb - er) > 12) bad.push(`${f}: empty ${eb}% is more than 12 points from the reference's ${er}%`);
  if (Math.abs(main - refMain) / refMain > 0.25) bad.push(`${f}: main type ${main}px is more than 25% from the reference's ${refMain}px`);
}
await browser.close();
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log("balance ok");
