// Checks for version D (site/dev/work-grid/d/), his Figma frame "new work section" (Desktop 1 (MVP), CS, 6640:27637).
// Usage: node check-d.mjs <match|copy|hover|fit|tokens>. Prints "<gate> PASS" or "<gate> FAIL <reasons>".
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const gate = process.argv[2];
const pagePath = process.env.WD_PAGE || "/dev/work-grid/d/";
const fails = [];

if (gate === "tokens") {
  const css = readFileSync(join(root, "site/dev/work-grid/d/d.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  if (/#[0-9a-f]{3,8}\b/i.test(css)) fails.push("hex value");
  const raw = css.match(/(^|[\s;{])font:(?!\s*var\()/g); if (raw) fails.push(`raw font shorthand x${raw.length}`);
  console.log(fails.length ? `tokens FAIL ${fails.join("; ")}` : "tokens PASS");
  process.exit(0);
}

const port = 8000 + Math.floor(Math.random() * 900);
const srv = spawn("python3", ["-m", "http.server", String(port), "--directory", join(root, "site")], { stdio: "ignore" });
await new Promise(r => setTimeout(r, 700));
const browser = await chromium.launch();
const near = (a, b, t = 1.5) => Math.abs(a - b) <= t;
const widths = gate === "fit" ? [390, 768, 1024, 1200, 1440, 1920] : [1440];
try {
  for (const w of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: 1000 } });
    await page.goto(`http://localhost:${port}${pagePath}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const tag = `@${w}`;
    const r = await page.evaluate(() => {
      const cards = [...document.querySelectorAll(".wd-card")];
      const box = el => { const b = el.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; };
      const li = [...document.querySelectorAll(".wd__grid > li")];
      return {
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        cards: cards.map(c => {
          const ph = c.querySelector(".wd-card__ph"), tags = c.querySelector(".wd-card__tags");
          const cb = box(c.parentElement), pb = box(ph), tb = box(tags);
          return {
            id: c.dataset.card, box: cb, ph: pb, phBg: getComputedStyle(ph).backgroundColor,
            phCentreX: pb.x + pb.w / 2 - (cb.x + cb.w / 2), tagsCentreX: tb.x + tb.w / 2 - (cb.x + cb.w / 2),
            tagsH: tb.h, tagsOver: tags.scrollWidth > tb.w + 1 || tb.x < cb.x || tb.x + tb.w > cb.x + cb.w,
            clipped: c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1,
            name: c.querySelector(".wd-card__name").textContent, sub: c.querySelector(".wd-card__sub").textContent,
            tags: [...tags.children].map(t => t.textContent).join(" "), tagsUpper: getComputedStyle(tags).textTransform,
          };
        }),
        title: document.querySelector(".wd__title").textContent,
        titleSize: parseFloat(getComputedStyle(document.querySelector(".wd__title")).fontSize),
        rule: getComputedStyle(document.querySelector(".wd__grid")).borderTopColor,
        liBorder: li.map(l => getComputedStyle(l).borderLeftColor),
      };
    });
    if (gate === "match") {
      const nv = "rgb(29, 29, 33)";
      r.cards.forEach(c => {
        if (!near(c.box.w, 480) || !near(c.box.h, 507)) fails.push(`${c.id} card ${c.box.w}x${c.box.h}`);
        if (!near(c.ph.w, 187) || !near(c.ph.h, 187)) fails.push(`${c.id} square ${c.ph.w}x${c.ph.h}`);
        if (!near(c.phCentreX, 0)) fails.push(`${c.id} square off centre ${c.phCentreX}`);
        if (!near(c.tagsCentreX, 0)) fails.push(`${c.id} tags off centre ${c.tagsCentreX}`);
        if (c.phBg !== nv) fails.push(`${c.id} square ${c.phBg}`);
      });
      if (!near(r.titleSize, 165.832, 0.5)) fails.push(`title ${r.titleSize}`);
      if (r.rule !== nv || r.liBorder[1] !== nv) fails.push(`rules ${r.rule} ${r.liBorder}`);
    }
    if (gate === "copy") {
      const want = [
        ["framework", "Mondai", "Framework", "Visual design | AI product | Web-first"],
        ["design-system", "Mondai", "Design system", "AI scalable | Visual design | Web-first"],
        ["haven", "Haven", "LGBTQIA + teen app", "Visual design | UX research | iOS app"],
      ];
      if (r.title !== "WRK") fails.push(`title ${r.title}`);
      want.forEach((x, i) => { const c = r.cards[i]; if (!c || c.id !== x[0] || c.name !== x[1] || c.sub !== x[2] || c.tags !== x[3] || c.tagsUpper !== "uppercase") fails.push(`card ${i} ${JSON.stringify(c && [c.id, c.name, c.sub, c.tags])}`); });
    }
    if (gate === "hover") {
      const d = await page.evaluate(async () => {
        const c = document.querySelector(".wd-card"), pick = () => [getComputedStyle(c).backgroundColor, getComputedStyle(c.querySelector(".wd-card__name")).color, getComputedStyle(c.querySelector(".wd-card__tags")).color, getComputedStyle(c.querySelector(".wd-card__ph")).backgroundColor];
        const rest = pick(); c.classList.add("is-hover"); await new Promise(f => setTimeout(f, 1000)); const hov = pick(); return { rest, hov };
      });
      const ink = "rgb(4, 4, 5)", paper = "rgb(242, 241, 248)";
      if (d.rest[0] !== ink || d.rest[1] !== "rgb(232, 231, 238)" || d.rest[2] !== "rgb(255, 255, 255)") fails.push(`rest ${d.rest}`);
      if (d.hov[0] !== paper || d.hov[1] !== ink || d.hov[2] !== ink || d.hov[3] !== "rgb(210, 210, 219)") fails.push(`hover ${d.hov}`);
    }
    if (gate === "fit") {
      if (r.overflowX > 0) fails.push(`${tag} overflowX ${r.overflowX}`);
      r.cards.forEach(c => { if (c.clipped) fails.push(`${tag} ${c.id} clipped`); if (c.tagsOver || c.tagsH > 20) fails.push(`${tag} ${c.id} tags h=${c.tagsH}`); });
    }
    await page.close();
  }
} finally { await browser.close(); srv.kill(); }
console.log(fails.length ? `${gate} FAIL ${fails.join("; ")}` : `${gate} PASS`);
