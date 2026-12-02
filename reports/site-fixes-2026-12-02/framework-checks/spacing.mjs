// Spacing checks for the framework page, measured box to box in the real page with motion off.
//   node spacing.mjs A7|A8|A11|A12|A13|A14
// Before 2 Dec at 1440: A7 34 px, A8 34 px top to top, A11 last line one word, A12 132 px, A13 18 px, A14 40 px.
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const id = process.argv[2];
const near = (a, b) => Math.abs(a - b) <= 1;
const { url, close } = await serve();
const browser = await chromium.launch();
const open = async (w, h = 900) => {
  const p = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  await p.goto(`${url}/mondai/framework/`, { waitUntil: "load" });
  await p.waitForTimeout(1200);
  return p;
};
const box = (p, sel) => p.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY, left: r.left, right: r.right }; }, sel);
const N = (n) => `[data-figma-node="${n}"]`;
let ok = false;
try {
  if (id === "A7") {
    const p = await open(1440);
    const para = await box(p, N("5812:16511")), fig = await box(p, N("5812:16512")), hb = await box(p, N("5812:16589")), sec = await box(p, N("5812:16501"));
    const gap = Math.round(fig.top - para.bottom);
    console.log(`Pathways paragraph to diagram: ${gap}px; diagram ends ${Math.round(sec.bottom - fig.bottom)}px above the section end; Hierarchy text ends ${Math.round(sec.bottom - hb.bottom)}px above it`);
    ok = near(gap, 58) && fig.bottom < sec.bottom && hb.bottom < sec.bottom;
  } else if (id === "A8") {
    const p = await open(1440);
    const label = await box(p, N("5812:16779")), body = await box(p, N("5812:16780"));
    const words = await p.evaluate((s) => [document.querySelector(s[0]).textContent.trim(), document.querySelector(s[1]).textContent.trim()], [N("5812:16779"), N("5812:16780")]);
    const tt = Math.round(body.top - label.top), bb = Math.round(body.top - label.bottom);
    console.log(`Focus Areas label to body: ${bb}px edge to edge, ${tt}px top to top. Body opens: "${words[1].slice(0, 40)}..."`);
    ok = near(tt, 34) && !words[1].toLowerCase().startsWith(words[0].toLowerCase());
  } else if (id === "A11") {
    ok = true;
    for (const w of [1440, 1200, 1024, 768, 390, 360]) {
      const p = await open(w);
      const counts = await p.evaluate((s) => {
        const t = document.querySelector(s), text = t.textContent;
        t.innerHTML = text.split(" ").map((x) => `<span>${x}</span>`).join(" ");
        const L = {}; for (const e of t.children) { const k = Math.round(e.getBoundingClientRect().top); L[k] = (L[k] || 0) + 1; }
        t.textContent = text;
        return Object.values(L);
      }, N("5812:20255"));
      console.log(`${w}: words per line ${counts.join(", ")}`);
      if (Math.min(...counts) < 3) ok = false;
      await p.close();
    }
  } else if (["A12", "A13", "A14"].includes(id)) {
    const p = await open(1440);
    const head = await box(p, N("5812:20501")), stage = await box(p, ".sow__stage"), dots = await box(p, ".sow__dots");
    const rows = [];
    for (const d of await p.$$(".sow__dot")) {
      await d.click(); await p.waitForTimeout(700);
      const t = await box(p, ".sow__title"), x = await box(p, ".sow__desc"), sec = await box(p, N("5812:20498"));
      rows.push({ title: await p.$eval(".sow__title", (e) => e.textContent), gap: Math.round(x.top - t.bottom), inside: x.bottom < sec.bottom });
    }
    const a12 = Math.round(stage.top - head.bottom), a14 = Math.round(dots.top - stage.bottom);
    console.log(`heading to carousel ${a12}px; cards to dots ${a14}px; title to text ${rows.map((r) => `${r.title} ${r.gap}px`).join(", ")}`);
    if (id === "A12") ok = near(a12, 84) && rows.every((r) => r.inside);
    if (id === "A13") ok = rows.length === 5 && rows.every((r) => near(r.gap, 42));
    if (id === "A14") ok = near(a14, 36);
  } else console.log("usage: node spacing.mjs A7|A8|A11|A12|A13|A14");
} finally { await browser.close(); close(); }
if (ok) console.log(`${id}_OK`);
