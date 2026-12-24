// Home audit, 28 Nov: prints live boxes of named home elements at one width, to set against the Figma frame.
// Usage: node site/dev/final-home/probe.mjs <base url> <width> [height]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const [base, w, h] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +(h || 900) }, reducedMotion: "reduce" });
await p.goto(base + "/", { waitUntil: "networkidle" });
await p.waitForTimeout(500);
const S = [".navbar__role", ".link-nav", ".navbar__menu img", ".hero__lede", ".hero__city", ".hero__move span", ".hero__move img", ".hero__name img", ".hero__vertical", ".hero__contact", ".hero__contact .button__label", ".works__title", ".work-card__name", ".work-card__slashes", ".work-card__kind", ".work-card__desc", ".work-card__media", ".work-card__more", ".about__label", ".about__when", ".about__body", ".footer", ".footer__back", ".footer__label", ".footer__email", ".footer .button__label", ".footer__meta", ".footer__out span"];
const r = await p.evaluate((S) => S.map((s) => [s, [...document.querySelectorAll(s)].filter((e) => e.getBoundingClientRect().width > 0 && getComputedStyle(e).display !== "none").map((e) => { const q = e.getBoundingClientRect(), c = getComputedStyle(e); return `${(e.innerText || "").trim().slice(0, 16).replace(/\n/g, "/")} ${q.x.toFixed(1)},${(q.y + scrollY).toFixed(1)} ${q.width.toFixed(1)}x${q.height.toFixed(1)} ${c.fontSize}/${c.fontWeight} ${c.color}`; })]), S);
for (const [s, a] of r) console.log(s.padEnd(30), a.join(" | "));
await b.close();
