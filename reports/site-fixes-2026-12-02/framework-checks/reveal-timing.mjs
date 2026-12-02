// Reveal timing on the framework page (A6, A9, A15). Scrolls the real page with the mouse wheel through
// Lenis at a steady pace and records, for every item that reveals, where its top sits on the screen at the
// moment its reveal finishes. An item fails when it finishes after its top has passed the middle of the
// screen (or never finishes). Items already on screen at load are left out: they arrive with the page.
//
//   node reveal-timing.mjs [--pace normal|fast] [--section "<aria label>"] [--node <figma id>] [--width 1440] [--height 900]
//
// normal is about 700 px a second, fast about 1800, measured from the page's own scroll, not assumed.
// Prints one line per failure, the measured pace and REVEALS_OK when nothing failed.
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const PACE = { normal: 700, fast: 1800 }[process.argv[2] && !process.argv[2].startsWith("-") ? process.argv[2] : arg("pace", "normal")];
const SECTION = arg("section", null), NODE = arg("node", null);
const W = +arg("width", 1440), H = +arg("height", 900);
const LINE = 0.5; // the middle of the screen

const { url, close } = await serve();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto(`${url}/mondai/framework/`, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  await page.evaluate(({ SECTION, NODE }) => {
    const rec = (window.__rt = { done: [], starts: [], pre: new Set(), scrollLog: [] });
    const want = (el) => {
      const sec = el.closest("section");
      if (SECTION && (!sec || sec.getAttribute("aria-label") !== SECTION)) return false;
      if (NODE && el.dataset.figmaNode !== NODE) return false;
      return true;
    };
    const items = [...window.__mm.texts(), ...window.__mm.imgs()].filter(want);
    rec.items = items;
    items.forEach((el) => { if (el.dataset.mmDone === "1" || el.getBoundingClientRect().top < innerHeight) rec.pre.add(el); });
    new MutationObserver((ms) => {
      for (const m of ms) {
 const el = m.target;
        if (el.dataset.mmDone === "0" && items.includes(el) && !rec.pre.has(el) && !el._rtStart) { el._rtStart = true; const r0 = el.getBoundingClientRect(); rec.starts.push({ node: el.dataset.figmaNode, top: Math.round(r0.top), bottom: Math.round(r0.bottom), vh: innerHeight }); }
        if (el.dataset.mmDone !== "1" || rec.pre.has(el) || !items.includes(el) || el._rtSeen) continue;
        el._rtSeen = true;
        const r = el.getBoundingClientRect();
        rec.done.push({ node: el.dataset.figmaNode || el.className, sec: (el.closest("section") || {}).ariaLabel || "", top: Math.round(r.top), frac: r.top / innerHeight });
      }
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-mm-done"] });
    const tick = () => { rec.scrollLog.push([performance.now(), scrollY]); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, { SECTION, NODE });

  await page.mouse.move(W / 2, H / 2);
  // each notch moves the page 100 px times the page's wheel multiplier, so the cadence is set from what it really moves
  const mult = await page.evaluate(() => (window.__mm.lenis && window.__mm.lenis.options.wheelMultiplier) || 1);
  const STEP = 100, every = ((STEP * mult) / PACE) * 1000;
  const t0 = Date.now();
  for (;;) {
    await page.mouse.wheel(0, STEP);
    // the page grows as images load, so the end is read again each step
    const [y, maxY] = await page.evaluate(() => [scrollY, document.documentElement.scrollHeight - innerHeight]);
    if (y >= maxY - 2) break;
    await page.waitForTimeout(Math.max(0, every - ((Date.now() - t0) % every)));
    if (Date.now() - t0 > 120000) break;
  }
  await page.waitForTimeout(3000);
  const out = await page.evaluate(() => {
    const rec = window.__rt;
    const log = rec.scrollLog, mid = log.filter(([, y]) => y > 300 && y < document.documentElement.scrollHeight - innerHeight - 300);
    const pace = mid.length > 2 ? (mid[mid.length - 1][1] - mid[0][1]) / ((mid[mid.length - 1][0] - mid[0][0]) / 1000) : 0;
    const missing = rec.items.filter((el) => !rec.pre.has(el) && el.dataset.mmDone !== "1").map((el) => el.dataset.figmaNode || el.className);
    return { pace: Math.round(pace), starts: rec.starts, done: rec.done, missing, counted: rec.items.length - rec.pre.size };
  });
  const fails = out.done.filter((d) => d.frac < 0.5);
  for (const f of fails) console.log(`LATE ${f.sec} ${f.node}: finished with its top at ${f.top}px (${Math.round(f.frac * 100)}% down the screen)`);
  for (const m of out.missing) console.log(`NEVER ${m}: did not finish`);
  if (NODE) for (const s of out.starts) console.log(`START ${s.node}: top ${s.top}px, bottom ${s.bottom}px, screen ${s.vh}px`);
  if (NODE) for (const d of out.done) console.log(`DONE ${d.node}: top ${d.top}px (${Math.round(d.frac * 100)}%)`);
  const worst = out.done.reduce((a, d) => Math.min(a, d.frac), 1);
  console.log(`pace ${out.pace} px/s, ${out.counted} items counted, ${out.done.length} finished, lowest finish ${Math.round(worst * 100)}% down the screen`);
  if (out.counted > 0 && !fails.length && !out.missing.length && Math.abs(out.pace - PACE) / PACE < 0.25) console.log("REVEALS_OK");
  else if (Math.abs(out.pace - PACE) / PACE >= 0.25) console.log(`PACE_OFF wanted ${PACE}`);
} finally { await browser.close(); close(); }
