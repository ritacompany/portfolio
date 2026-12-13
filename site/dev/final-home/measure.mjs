// Home audit, 28 Nov: measures the shared chrome on home, Haven and framework and takes the pictures.
// Usage: node site/dev/final-home/measure.mjs <base url> <out dir>
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const [base, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const PAGES = { home: "/", haven: "/haven/", framework: "/mondai/framework/" };
const W = [390, 768, 1024, 1150, 1200, 1440];
const SEL = [".page-header", ".navbar", ".navbar__logo img", ".navbar__role", ".link-nav", ".navbar__menu", ".navbar__menu img",
  ".ending-bar", ".ending-bar__prev", ".ending-bar__all", ".ending-bar__next", ".ending-bar img",
  ".footer", ".footer__back", ".footer__nav a", ".footer__label", ".footer__email", ".footer__note p", ".footer .button",
  ".footer .button__label", ".footer__pill", ".footer__wordmark", ".footer__meta", ".footer__out", ".footer__links-label"];
const PROPS = ["display", "position", "top", "font-family", "font-size", "font-weight", "line-height", "letter-spacing", "color", "background-color", "opacity", "padding", "margin", "gap", "border", "filter", "content"];
const browser = await chromium.launch();
const all = {};
for (const [k, path] of Object.entries(PAGES)) for (const w of W) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const data = await page.evaluate(([SEL, PROPS]) => {
    const r = {};
    for (const s of SEL) r[s] = [...document.querySelectorAll(s)].map((el) => {
      const b = el.getBoundingClientRect(), cs = getComputedStyle(el), st = {};
      for (const p of PROPS) st[p] = cs.getPropertyValue(p);
      return { text: (el.innerText || el.getAttribute("src") || "").trim().slice(0, 40), x: +b.x.toFixed(2), y: +(b.y + scrollY).toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2), hidden: el.closest("[hidden]") != null || cs.display === "none" || b.width === 0, st };
    });
    r.docH = document.documentElement.scrollHeight; r.scrollW = document.documentElement.scrollWidth;
    r.bodyBg = getComputedStyle(document.body).backgroundColor;
    return r;
  }, [SEL, PROPS]);
  all[`${k}@${w}`] = data;
  await page.screenshot({ path: `${out}/${k}-${w}-top.png` });
  const f = await page.$(".ending-bar") || await page.$(".footer");
  if (f) { await f.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); }
  const box = await page.evaluate(() => { const e = document.querySelector(".ending-bar") || document.querySelector(".footer"); const b = e.getBoundingClientRect(); return { y: b.y + scrollY }; });
  const docH = data.docH;
  await page.screenshot({ path: `${out}/${k}-${w}-end.png`, fullPage: true, clip: { x: 0, y: Math.max(0, box.y - 40), width: w, height: Math.min(docH - Math.max(0, box.y - 40), 2400) } });
  if (k === "home") await page.screenshot({ path: `${out}/home-${w}-full.png`, fullPage: true });
  await page.close();
}
writeFileSync(`${out}/chrome.json`, JSON.stringify(all, null, 1));
await browser.close();
console.log("MEASURED", Object.keys(all).length);
