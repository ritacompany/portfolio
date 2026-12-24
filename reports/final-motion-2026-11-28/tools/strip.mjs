// Real time strip of one entrance, for the final motion pass, 28 Nov.
// Why not live-capture: its frozen page clock drives GSAP and timers but not CSS transitions or Web Animations,
// which home and the framework page use for every entrance, so it reports them as never starting.
//   node strip.mjs --page /haven/ --target ".ending-bar" --out ../img/x.png [--widths 1440,390] [--times 0,150,...]
//     [--reduced] [--label "..."] [--pad 40] [--place 0.7]
// Scrolls so the target top sits at --place of the screen height in one jump, then screenshots the target's
// area at each time (ms after the jump, real clock). One row per width.
import { chromium } from "playwright";
import path from "node:path";
const a = process.argv.slice(2), arg = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const PAGE = arg("page"), TARGET = arg("target"), OUT = arg("out"), LABEL = arg("label", "");
const WIDTHS = arg("widths", "1440,390").split(",").map(Number);
const TIMES = arg("times", "0,150,300,500,750,1000,1400,2000").split(",").map(Number);
const PAD = +arg("pad", 40), PLACE = +arg("place", 0.7), REDUCED = a.includes("--reduced"), BASE = arg("base", "http://localhost:4404");
const browser = await chromium.launch();
const rows = [];
for (const W of WIDTHS) {
  const H = W < 700 ? 844 : W < 1000 ? 1024 : 900;
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: REDUCED ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  await page.goto(BASE + PAGE, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  const y = await page.evaluate(([s, place]) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top + scrollY - innerHeight * place; }, [TARGET, PLACE]);
  await page.evaluate((y) => { const l = (window.__hm && window.__hm.lenis) || (window.__mm && window.__mm.lenis) || (window.__haven && window.__haven.lenis); if (l) l.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, y);
  const t0 = Date.now(), shots = [];
  for (const t of TIMES) {
    const wait = t0 + t - Date.now(); if (wait > 0) await page.waitForTimeout(wait);
    const r = await page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, TARGET);
    const clip = { x: 0, y: Math.max(0, r.y - PAD), width: W, height: Math.min(H - Math.max(0, r.y - PAD), r.h + 2 * PAD) };
    shots.push([await page.screenshot({ clip }), `${W} wide, ${Date.now() - t0} ms`]);
  }
  rows.push(shots);
  await ctx.close();
}
const sp = await browser.newPage({ viewport: { width: 1600, height: 100 } });
const cell = ([b, l]) => `<div><img src="data:image/png;base64,${b.toString("base64")}" style="width:100%;display:block;border:1px solid #333"><div>${l}</div></div>`;
await sp.setContent(`<body style="margin:0;background:#111;font:13px system-ui;color:#ddd"><div style="padding:8px">${LABEL}${REDUCED ? " (reduced motion on)" : ""}</div>${rows.map((r) => `<div style="display:grid;grid-template-columns:repeat(${r.length},1fr);gap:4px;padding:4px 8px">${r.map(cell).join("")}</div>`).join("")}</body>`);
await sp.screenshot({ path: path.resolve(OUT), fullPage: true });
await browser.close();
console.log("wrote", OUT);
