// Checks for the work grid proposal (site/dev/work-grid). Serves site/ itself, loads the page at four
// widths and prints one PASS or FAIL line per gate. Usage: node reports/work-grid-2026-12/check.mjs <gate>
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const gate = process.argv[2];
const port = 8000 + Math.floor(Math.random() * 900);
const pagePath = process.env.WG_PAGE || "/dev/work-grid/";
const widths = gate === "align" || gate === "lines" ? [390, 768, 1024, 1200, 1300, 1440, 1920] : [390, 768, 1024, 1440];

if (gate === "tokens") {
  const css = readFileSync(join(root, "site/dev/work-grid/work-grid.css"), "utf8");
  const hex = css.match(/#[0-9a-f]{3,8}\b/gi) || [];
  const rawFont = css.match(/font:(?!\s*var\()/g) || [];
  console.log(hex.length === 0 && rawFont.length === 0 ? "tokens PASS" : `tokens FAIL hex=${hex} rawFont=${rawFont.length}`);
  process.exit(0);
}

const srv = spawn("python3", ["-m", "http.server", String(port), "--directory", join(root, "site")], { stdio: "ignore" });
await new Promise(r => setTimeout(r, 800));
const browser = await chromium.launch();
const fails = [];
try {
  for (const w of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto(`http://localhost:${port}${pagePath}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const cards = [...document.querySelectorAll(".wg-card")];
      return {
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        names: cards.map(c => c.dataset.card),
        lefts: cards.map(c => Math.round(c.getBoundingClientRect().left)),
        tops: cards.map(c => Math.round(c.getBoundingClientRect().top)),
        bg: getComputedStyle(document.querySelector(".wg-page")).backgroundColor,
        bodyBg: getComputedStyle(document.body).backgroundColor,
        ph: cards.map(c => { const p = c.querySelector(".wg-card__ph"); const b = p.getBoundingClientRect(); return { bg: getComputedStyle(p).backgroundColor, w: Math.round(b.width), h: Math.round(b.height) }; }),
        clipped: cards.filter(c => c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1).length,
        font: getComputedStyle(document.querySelector(".wg-card__name")).fontFamily,
        text: document.querySelector(".wg").innerText,
        descLines: cards.map(c => { const d = c.querySelector(".wg-card__desc"); const r = document.createRange(); r.selectNodeContents(d); return Math.round(r.getBoundingClientRect().height / parseFloat(getComputedStyle(d).lineHeight)); }),
        upper: cards.filter(c => getComputedStyle(c.querySelector(".wg-card__name")).textTransform === "uppercase").length,
        align: (() => {
          const cs = getComputedStyle(document.documentElement);
          const cols = +cs.getPropertyValue("--grid-columns"), m = parseFloat(cs.getPropertyValue("--grid-margin")), g = parseFloat(cs.getPropertyValue("--grid-gutter"));
          const wg = document.querySelector(".wg").getBoundingClientRect();
          const colw = (wg.width - 2 * m - (cols - 1) * g) / cols;
          const start = k => wg.left + m + k * (colw + g);
          const names = cards.map(c => c.querySelector(".wg-card__name").getBoundingClientRect().left);
          const title = document.querySelector(".wg__title").getBoundingClientRect().left + parseFloat(getComputedStyle(document.querySelector(".wg__title")).paddingLeft);
          const want = cols === 12 ? [0, 4, 8] : [0, 0, 0];
          const off = cols === 8 ? [Math.abs(names[0] - start(0))] : names.map((x, i) => Math.abs(x - start(want[i])));
          off.push(Math.abs(title - start(0)));
          return Math.max(...off);
        })(),
      };
    });
    const tag = `@${w}`;
    if (gate === "order") {
      if (r.names.join("|") !== "framework|design-system|haven") fails.push(`${tag} names ${r.names}`);
      const rowSorted = w >= 768 ? r.lefts[0] < r.lefts[1] && r.lefts[1] < r.lefts[2] : r.tops[0] < r.tops[1] && r.tops[1] < r.tops[2];
      if (!rowSorted) fails.push(`${tag} order left=${r.lefts} top=${r.tops}`);
    }
    if (gate === "fit") {
      if (r.overflowX > 0) fails.push(`${tag} overflowX ${r.overflowX}`);
      if (r.clipped) fails.push(`${tag} clipped cards ${r.clipped}`);
    }
    if (gate === "look") {
      if (r.bg !== "rgb(255, 255, 255)" || r.bodyBg !== "rgb(255, 255, 255)") fails.push(`${tag} bg ${r.bg} ${r.bodyBg}`);
      for (const p of r.ph) if (p.bg !== "rgb(222, 222, 229)" || Math.abs(p.w - p.h) > 1 || p.w < 80) fails.push(`${tag} placeholder ${JSON.stringify(p)}`);
      if (!/Satoshi/.test(r.font)) fails.push(`${tag} font ${r.font}`);
    }
    if (gate === "lines") { if (Math.max(...r.descLines) > 3) fails.push(`${tag} overview lines ${r.descLines}`); if (r.upper) fails.push(`${tag} ${r.upper} titles in capitals`); }
    if (gate === "align" && r.align > 1.5) fails.push(`${tag} off grid by ${r.align.toFixed(1)}px`);
    if (gate === "copy") {
      if (/[–—]|--/.test(r.text)) fails.push(`${tag} dash`);
      if (/,\s+(and|or)\s/i.test(r.text)) fails.push(`${tag} oxford`);
    }
    if (gate === "dots") { const n = await page.evaluate(() => document.querySelectorAll(".wg__ticks, .wg__ticks i").length); if (n) fails.push(`${tag} ${n} grid dots`); }
    if (gate === "dark") {
      if (r.bg !== "rgb(4, 4, 5)" || r.bodyBg !== "rgb(4, 4, 5)") fails.push(`${tag} page bg ${r.bg} ${r.bodyBg}`);
      const d = await page.evaluate(async () => {
        const c = document.querySelector(".wg-card"), pick = el => [getComputedStyle(c).backgroundColor, ...[".wg-card__name", ".wg-card__desc", ".wg-card__tags"].map(s => getComputedStyle(c.querySelector(s)).color)];
        const rest = pick(); c.classList.add("is-hover"); await new Promise(f => setTimeout(f, 800)); const hov = pick(); c.classList.remove("is-hover"); return { rest, hov };
      });
      const light = "rgb(242, 241, 248)", dark = "rgb(4, 4, 5)";
      if (!/rgba\(0, 0, 0, 0\)|rgb\(4, 4, 5\)/.test(d.rest[0]) || d.rest.slice(1).some(x => x !== light)) fails.push(`${tag} rest ${d.rest}`);
      if (d.hov[0] !== light || d.hov.slice(1).some(x => x !== dark)) fails.push(`${tag} hover ${d.hov}`);
    }
    await page.close();
  }
} finally { await browser.close(); srv.kill(); }
if (gate === "dark" && /#[0-9a-f]{3,8}\b/i.test(readFileSync(join(root, "site/dev/work-grid/c-dark/dark.css"), "utf8"))) fails.push("hex in dark.css");
console.log(fails.length ? `${gate} FAIL ${fails.join("; ")}` : `${gate} PASS`);
