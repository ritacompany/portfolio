// A15 guard rails. The pacing is framework only: the Mondai collection page keeps Haven's timing (text waits
// until it is 100 px inside the screen, then fades over 1.4 s). With reduced motion the framework page hides
// nothing and nothing animates.
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const { url, close } = await serve();
const browser = await chromium.launch();
let ok = true;
const bad = (m) => { ok = false; console.log("FAIL " + m); };
try {
  // Collection page: an item 50 px inside the screen has not started; at 150 px it has, and runs 1.4 s.
  const c = await browser.newPage({ viewport: { width: 390, height: 400 } }); // short enough that the page has items below the screen
  await c.goto(`${url}/mondai/`, { waitUntil: "load" });
  await c.waitForTimeout(2000);
  const res = await c.evaluate(async () => {
    const T = window.__mm && window.__mm.T;
    const items = window.__mm.texts().filter((e) => e.getBoundingClientRect().top > innerHeight + 160);
    if (!items.length) return { T, note: "no item below the screen" };
    const el = items[0];
    window.__mm.lenis && window.__mm.lenis.stop();
    const to = (inside) => { scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight + inside); return new Promise((r) => setTimeout(r, 400)); };
    await to(50);
    const at50 = el.dataset.mmDone;
    await to(150);
    const a = el.getAnimations()[0];
    return { T, at50: at50 === undefined ? "waiting" : at50, at150: el.dataset.mmDone, dur: a ? a.effect.getTiming().duration : null };
  });
  console.log("collection:", JSON.stringify(res));
  if (!res.T || res.T.textDur !== 1.4 || res.T.trigger !== 100 || res.T.maskDur !== 1.2 || res.T.stagger !== 0.15) bad("collection timing values changed");
  if (res.note) bad(res.note);
  else {
    if (res.at50 !== "waiting") bad("collection text started before it was 100 px inside");
    if (res.at150 !== "0" && res.at150 !== "1") bad("collection text did not start at 150 px inside");
    if (res.dur !== null && res.dur !== 1400) bad(`collection fade lasts ${res.dur} ms, not 1400`);
  }
  // Framework, reduced motion: every item visible, nothing clipped, nothing animating.
  const r = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await r.goto(`${url}/mondai/framework/`, { waitUntil: "load" });
  await r.waitForTimeout(1500);
  const rm = await r.evaluate(() => {
    const els = [...document.querySelectorAll(".framework .fw-sec > *")];
    const hidden = els.filter((e) => { const s = getComputedStyle(e); return s.visibility === "hidden" || +s.opacity < 1 || (s.clipPath && s.clipPath !== "none"); }).map((e) => e.dataset.figmaNode || e.className);
    return { count: els.length, hidden, anims: document.getAnimations().length };
  });
  console.log("framework reduced motion:", JSON.stringify(rm));
  if (rm.hidden.length) bad("hidden under reduced motion: " + rm.hidden.join(", "));
  if (rm.anims) bad(`${rm.anims} animations under reduced motion`);
} finally { await browser.close(); close(); }
if (ok) console.log("REGRESS_OK");
