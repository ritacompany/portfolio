// Does every entrance land? Final motion pass, 28 Nov.
// For each page and width: scroll the whole page fast (a flick every 120 ms, 0.9 of a screen each), stop at the
// bottom, wait --wait ms, then scroll back to the top in the same steps. At every stop, list content that is still
// hidden (opacity under 0.99, visibility hidden or a clip path) while it sits on screen. Run with motion on and
// with reduced motion on (where it waits only 200 ms: nothing should be hidden at all).
//   node settle.mjs [--pages /,/haven/,/mondai/framework/] [--widths 1440,768,390] [--wait 2500]
import { chromium } from "playwright";
const a = process.argv.slice(2), arg = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const PAGES = arg("pages", "/,/haven/,/mondai/framework/").split(","), WIDTHS = arg("widths", "1440,768,390").split(",").map(Number);
const WAIT = +arg("wait", 2500), BASE = arg("base", "http://localhost:4404");
const browser = await chromium.launch();
let bad = 0;
function hiddenOnScreen() {
  const out = [], vh = innerHeight;
  const skip = (e) => e.closest('[aria-hidden="true"], .menu, .site-cursor, [role="tooltip"], .pill-tip, dialog, template, .sr-only, .visually-hidden');
  for (const e of document.querySelectorAll("body *")) {
    if (!e.childElementCount && !(e.textContent || "").trim() && e.tagName !== "IMG") continue;
    if (e.tagName !== "IMG" && ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 60 || r.top > vh - 60) continue;
    if (skip(e)) continue;
    let x = e, why = null;
    while (x && x !== document.body) {
      const cs = getComputedStyle(x);
      if (cs.display === "none") { why = "skip"; break; }
      if (cs.visibility === "hidden") { why = "visibility hidden"; break; }
      if (+cs.opacity < 0.99) { why = "opacity " + (+cs.opacity).toFixed(2); break; }
      if (cs.clipPath && cs.clipPath !== "none" && /inset\((?:[^)]*?)(?:100%|9\d(?:\.\d+)?%)/.test(cs.clipPath)) { why = "clipped " + cs.clipPath.slice(0, 40); break; }
      x = x.parentElement;
    }
    if (why && why !== "skip") out.push(`${why}: ${e.tagName.toLowerCase()}${e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).join(".") : ""} "${(e.textContent || e.alt || "").trim().slice(0, 40)}" at ${Math.round(r.top)}`);
  }
  return out;
}
for (const P of PAGES) for (const W of WIDTHS) for (const reduced of [false, true]) {
  const H = W < 700 ? 844 : W < 1000 ? 1024 : 900;
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: reduced ? "reduce" : "no-preference", hasTouch: W < 1000, isMobile: W < 700 });
  const page = await ctx.newPage();
  await page.goto(BASE + P, { waitUntil: "load" });
  await page.waitForTimeout(800);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const go = (y) => page.evaluate((y) => scrollTo(0, y), y);
  for (let y = 0; y < max; y += H * 0.9) { await go(y); await page.waitForTimeout(120); }
  await go(max); await page.waitForTimeout(reduced ? 200 : WAIT);
  const found = new Set();
  for (let y = max; y >= 0; y -= H * 0.9) { await go(y); await page.waitForTimeout(reduced ? 60 : 120); (await page.evaluate(hiddenOnScreen)).forEach((f) => found.add(f)); }
  await go(0); await page.waitForTimeout(reduced ? 60 : 300); (await page.evaluate(hiddenOnScreen)).forEach((f) => found.add(f));
  const tag = `${P} ${W} ${reduced ? "reduced" : "motion"}`;
  if (found.size) { bad++; console.log(`HIDDEN ${tag}: ${found.size}`); [...found].slice(0, 12).forEach((f) => console.log("  " + f)); }
  else console.log(`ok ${tag}`);
  await ctx.close();
}
await browser.close();
console.log(bad ? `SETTLE_HIDDEN ${bad}` : "SETTLE_OK");
