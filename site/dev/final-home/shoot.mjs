// Home audit, 28 Nov: before and after pictures for each finding. "After" is a mock: the proposed CSS or
// markup change injected into the live page in the browser only; no site file changes.
// Usage: node site/dev/final-home/shoot.mjs <base url> <out dir>
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const [base, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });

const F = [
  { id: "F01-haven-nav-top", url: "/haven/", w: 1440, h: 900, clip: [0, 0, 1440, 60],
    css: ".page-header.site-nav { top: 19px; }" },
  { id: "F01-home-nav-top-reference", url: "/", w: 1440, h: 900, clip: [0, 0, 1440, 60] },
  { id: "F02-framework-nav-1440", url: "/mondai/framework/", w: 1440, h: 900, scroll: 3000, clip: [0, 0, 1440, 160],
    css: "html .framework .page-header { position: fixed; top: 19px; z-index: 30; pointer-events: none; } .framework .page-header a { pointer-events: auto; }" },
  { id: "F02-framework-nav-390", url: "/mondai/framework/", w: 390, h: 844, scroll: 3000, clip: [0, 0, 390, 160],
    css: ".framework .page-header { position: fixed; top: 0; z-index: 30; background: var(--neutral-1000); } .framework .navbar { padding-block: 18px; --grid-margin: 24px; }" },
  { id: "F03-nav-over-text-home", url: "/", w: 1440, h: 900, scroll: 1950, clip: [0, 0, 1440, 140],
    css: "html.hm .home .page-header::before { content: ''; position: absolute; left: 0; right: 0; top: -19px; height: 84px; background: linear-gradient(var(--neutral-900) 62%, transparent); z-index: -1; }" },
  { id: "F03-nav-over-text-haven", url: "/haven/", w: 1440, h: 900, scroll: 1500, clip: [0, 0, 1440, 140],
    css: ".page-header.site-nav::before { content: ''; position: absolute; left: 0; right: 0; top: -24px; height: 84px; background: linear-gradient(var(--neutral-900) 62%, transparent); z-index: -1; }" },
  { id: "F04-framework-phone-margin-menu", url: "/mondai/framework/", w: 390, h: 844, menu: true, clip: [0, 0, 390, 844],
    css: ".framework ~ .menu { padding-inline: 24px !important; }" },
  { id: "F04-home-phone-menu-reference", url: "/", w: 390, h: 844, menu: true, clip: [0, 0, 390, 844] },
  { id: "F05-framework-phone-endbar", url: "/mondai/framework/", w: 390, h: 844, at: ".ending-bar", clip: [0, 0, 390, 120],
    css: ".ending-bar { grid-template-columns: 1fr 1fr; grid-template-areas: 'prev next'; row-gap: 0; column-gap: 16px; padding-inline: 24px; } .ending-bar .ending-bar__prev span, .ending-bar .ending-bar__next span { white-space: nowrap; text-wrap: balance; }",
    js: () => { const a = document.querySelector(".ending-bar__prev span"), b = document.querySelector(".ending-bar__next span"); a.innerHTML = "Mondai design<br>system CS"; b.innerHTML = "Haven<br>youth app CS"; } },
  { id: "F05-haven-phone-endbar-reference", url: "/haven/", w: 390, h: 844, at: ".ending-bar", clip: [0, 0, 390, 120] },
  { id: "F06-footer-contact-weight-home", url: "/", w: 1440, h: 900, at: ".footer__contact", clip: [560, 0, 520, 420],
    css: ".footer .button__label { font-weight: 500; }" },
  { id: "F07-resume-home", url: "/", w: 1440, h: 900, at: ".footer__bottom", clip: [0, 0, 1440, 80],
    js: () => document.querySelectorAll("[data-link-until]").forEach((e) => (e.hidden = true)) },
  { id: "F07-resume-haven-phone", url: "/haven/", w: 390, h: 844, at: ".footer", clip: [0, 0, 390, 844],
    js: () => document.querySelectorAll("[data-link-until]").forEach((e) => (e.hidden = true)) },
  { id: "F08-haven-footer-nav", url: "/haven/", w: 1440, h: 900, at: ".footer", clip: [0, 0, 600, 330],
    js: () => { const li = [...document.querySelectorAll(".footer__nav li")].find((l) => l.textContent.trim() === "Contact"); if (li) li.remove(); } },
  { id: "F09-tablet-learn-more-768", url: "/", w: 768, h: 1024, at: ".works", clip: [0, 280, 768, 300],
    css: "@media (min-width: 768px) and (max-width: 983.98px) { .works .work-card__desc { flex: 0 0 100%; } }" },
  { id: "F09-tablet-learn-more-900", url: "/", w: 900, h: 1024, at: ".works", clip: [0, 300, 900, 320],
    css: "@media (min-width: 768px) and (max-width: 983.98px) { .works .work-card__desc { flex: 0 0 100%; } }" },
  { id: "F10-about-offset-1440", url: "/", w: 1440, h: 900, at: ".about", clip: [0, 0, 1440, 90] },
  { id: "F11-footer-bottom-row-1440", url: "/", w: 1440, h: 900, at: ".footer__bottom", clip: [0, 0, 1440, 60] },
];

const b = await chromium.launch();
for (const f of F) for (const phase of f.css || f.js ? ["before", "after"] : ["before"]) {
  const p = await b.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 2, reducedMotion: "reduce", hasTouch: f.w < 768 });
  await p.goto(base + f.url, { waitUntil: "networkidle" });
  if (phase === "after") { if (f.css) await p.addStyleTag({ content: f.css }); if (f.js) await p.evaluate(f.js); }
  let [x, y, w, h] = f.clip;
  if (f.scroll) { await p.evaluate((s) => scrollTo(0, s), f.scroll); }
  if (f.at) { await p.evaluate((s) => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY - 20); }, f.at); y += 20; }
  if (f.menu) { await p.evaluate(() => scrollTo(0, 0)); await p.click(".navbar__menu"); }
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/${f.id}-${phase}.png`, clip: { x, y, width: Math.min(w, f.w - x), height: Math.min(h, f.h - y) } });
  await p.close();
}
await b.close();
console.log("SHOTS", F.length);
