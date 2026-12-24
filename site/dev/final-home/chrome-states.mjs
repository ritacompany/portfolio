// Home audit, 28 Nov: end bar label boxes, the site cursor at rest, the nav over scrolled content and the phone menu, on all three pages.
// Usage: node site/dev/final-home/chrome-states.mjs <base url> <out dir>
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const [base, out] = process.argv.slice(2);
const PAGES = { home: "/", haven: "/haven/", framework: "/mondai/framework/" };
const b = await chromium.launch();
for (const [k, path] of Object.entries(PAGES)) {
  // end bar spans at 1440
  let p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await p.goto(base + path, { waitUntil: "networkidle" });
  const eb = await p.evaluate(() => [...document.querySelectorAll(".ending-bar span, .ending-bar a")].filter(e => e.getBoundingClientRect().width).map(e => { const q = e.getBoundingClientRect(), c = getComputedStyle(e); return `${e.className}:${e.innerText.trim().slice(0,30)} x${q.x.toFixed(1)} w${q.width.toFixed(1)} ${c.fontSize}/${c.fontWeight}/${c.letterSpacing} ${c.textTransform}`; }));
  console.log(k, "endbar", JSON.stringify(eb));
  // cursor at rest over plain page, and over a card on home
  await p.mouse.move(700, 300); await p.waitForTimeout(700);
  const cur = await p.evaluate(() => { const e = document.querySelector(".site-cursor, [class*=cursor]"); if (!e) return "none"; const all = [...document.querySelectorAll("[class*=cursor]")].map(x => { const q = x.getBoundingClientRect(), c = getComputedStyle(x); return `${x.className} ${q.width.toFixed(1)}x${q.height.toFixed(1)} bg ${c.backgroundColor} op ${c.opacity} shadow ${c.boxShadow}`; }); return all; });
  console.log(k, "cursor", JSON.stringify(cur), "html cursor:", await p.evaluate(() => getComputedStyle(document.body).cursor));
  await p.screenshot({ path: `${out}/${k}-cursor-rest.png`, clip: { x: 640, y: 240, width: 120, height: 120 } });
  // nav over content: scroll so body text runs under the nav
  await p.evaluate(() => { const t = document.querySelector(".about__body, .fw p, main p"); window.scrollTo(0, t.getBoundingClientRect().top + scrollY + 120); });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/${k}-1440-navscroll.png`, clip: { x: 0, y: 0, width: 1440, height: 120 } });
  await p.close();
  // phone menu at 390
  p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", hasTouch: true });
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.evaluate(() => window.scrollTo(0, 1600)); await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/${k}-390-bar.png`, clip: { x: 0, y: 0, width: 390, height: 120 } });
  const bar = await p.evaluate(() => [".page-header", ".navbar__logo img", ".navbar__menu"].map(s => { const e = [...document.querySelectorAll(s)].find(x => x.closest(".menu") == null); const q = e.getBoundingClientRect(), c = getComputedStyle(e); return `${s} ${q.x.toFixed(1)},${q.y.toFixed(1)} ${q.width.toFixed(1)}x${q.height.toFixed(1)} pos ${c.position} bg ${c.backgroundColor}`; }));
  console.log(k, "390 bar", JSON.stringify(bar));
  await p.click(".navbar__menu"); await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}/${k}-390-menu.png` });
  const menu = await p.evaluate(() => [...document.querySelectorAll("#site-menu .navbar__logo img, #site-menu .menu__close, #site-menu .menu__links a, #site-menu .footer__label, #site-menu .footer__email")].map(e => { const q = e.getBoundingClientRect(), c = getComputedStyle(e); return `${(e.innerText||"").trim()||e.className} ${q.x.toFixed(1)},${q.y.toFixed(1)} ${q.width.toFixed(1)}x${q.height.toFixed(1)} ${c.fontSize}/${c.fontWeight}`; }));
  console.log(k, "390 menu", JSON.stringify(menu));
  await p.close();
}
await b.close();
