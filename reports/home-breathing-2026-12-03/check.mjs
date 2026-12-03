// Checks for reports/home-breathing-2026-12-03/GATES.md.
// Usage: node reports/home-breathing-2026-12-03/check.mjs apart|together|title|fit <path> , or untouched|strategies|transition|sources
// Browser modes need the dev server: PORT=4318 node scripts/serve.mjs
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.BASE || "http://127.0.0.1:4318";
const [which, path = "/"] = process.argv.slice(2);
let bad = 0;
const fail = (m) => { console.log("FAIL: " + m); bad++; };
const done = (t) => { if (bad) process.exit(1); console.log(t); };
const SIZES = [[1440, 900], [1440, 778], [1280, 800], [1024, 768], [768, 1024]];

function pw() {
  const req = createRequire(import.meta.url);
  try { return req("playwright"); } catch { return createRequire(join(execSync("npm root -g").toString().trim(), "x.js"))("playwright"); }
}
async function pages(sizes, fn) {
  const b = await pw().chromium.launch();
  try {
    for (const [w, h] of sizes) {
      const p = await b.newPage({ viewport: { width: w, height: h } });
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.goto(BASE + path, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready);
      await fn(p, w, h);
      await p.close();
    }
  } finally { await b.close(); }
}
// Page coordinates of CHDWCK's painted glyphs (the image box) and of the work section's first visible content.
const boxes = (p) => p.evaluate(() => {
  const r = (e) => { const b = e.getBoundingClientRect(); return { top: b.top + scrollY, bottom: b.bottom + scrollY }; };
  const word = document.querySelector(".hero__wordmark");
  const title = document.querySelector(".works__title");
  const titleShown = title && title.getBoundingClientRect().height > 2 && getComputedStyle(title).clipPath === "none";
  const first = titleShown ? title : document.querySelector(".works__cards");
  return { word: word && word.getClientRects().length ? r(word) : null, work: r(first), titleShown };
});

if (which === "apart" || which === "together") {
  let together = 0;
  await pages(SIZES, async (p, w, h) => {
    const b = await boxes(p);
    if (!b.word) { fail(`${w}x${h}: no CHDWCK on the page`); return; }
    // Both share the screen at some scroll position when the gap between them is smaller than the screen.
    const gap = b.work.top - b.word.bottom;
    const shared = gap < h;
    console.log(`${w}x${h}: CHDWCK ends ${b.word.bottom.toFixed(0)}, work starts ${b.work.top.toFixed(0)}, gap ${gap.toFixed(0)}, screen ${h}: ${shared ? "share the screen" : "never together"}`);
    if (shared) together++;
  });
  if (which === "apart") { if (together) fail(`${together} sizes still show both at once`); done("APART PASS"); }
  else { if (together !== SIZES.length) fail(`only ${together} of ${SIZES.length} sizes share the screen`); done("TOGETHER CONFIRMED"); }
}

if (which === "title") {
  await pages([[1440, 900], [1024, 768], [768, 1024], [390, 844]], async (p, w) => {
    const t = await p.evaluate(() => {
      const e = document.querySelector(".works__title"); const b = e.getBoundingClientRect(); const s = getComputedStyle(e);
      const c = document.querySelector(".works__cards").getBoundingClientRect();
      const range = document.createRange(); range.selectNodeContents(e); const tb = range.getBoundingClientRect();
      return { text: e.textContent.trim(), shown: b.height > 2 && s.clipPath === "none", centre: tb.left + tb.width / 2, size: s.fontSize, weight: s.fontWeight, above: b.bottom <= c.top, vw: document.documentElement.clientWidth };
    });
    if (t.text !== "Selected works") fail(`${w}: title reads "${t.text}"`);
    if (!t.shown) fail(`${w}: title hidden`);
    if (!t.above) fail(`${w}: title not above the cards`);
    if (w >= 768) {
      if (Math.abs(t.centre - t.vw / 2) > 1) fail(`${w}: title centre ${t.centre.toFixed(1)} vs page centre ${t.vw / 2}`);
      const want = w >= 1200 ? "64px" : w >= 768 ? null : null;
      if (want && t.size !== want) fail(`${w}: title size ${t.size}, want ${want}`);
      if (t.weight !== "500") fail(`${w}: title weight ${t.weight}`);
    }
    console.log(`${w}: "${t.text}" ${t.size} centre ${t.centre.toFixed(1)} of ${t.vw}`);
  });
  done("TITLE PASS");
}

if (which === "fit") {
  await pages([[390, 844], [768, 1024], [1024, 768], [1440, 900]], async (p, w) => {
    const r = await p.evaluate(() => {
      const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const els = [...document.querySelectorAll(".works__title, .work-card__name, .work-card__kind, .work-card__desc, .hero__lede, .hero__city, .hero__move")].filter((e) => e.getClientRects().length && getComputedStyle(e).clipPath === "none");
      const bx = els.map((e) => [e, e.getBoundingClientRect()]); const hits = [];
      for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) {
        const [a, A] = bx[i], [c, B] = bx[j]; if (a.contains(c) || c.contains(a)) continue;
        if (Math.min(A.right, B.right) - Math.max(A.left, B.left) > 1 && Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) > 1) hits.push(`${a.className} x ${c.className}`);
      }
      return { over, hits };
    });
    if (r.over > 0) fail(`${w}: sideways scroll ${r.over}px`);
    if (r.hits.length) fail(`${w}: overlaps ${r.hits.join("; ")}`);
  });
  done("FIT PASS");
}

if (which === "sweep") {
  await pages(SIZES, async (p, w, h) => {
    await p.emulateMedia({ reducedMotion: "no-preference" }); await p.reload({ waitUntil: "networkidle" }); await p.waitForTimeout(1200);
    const E = await p.evaluate(() => window.__moment && window.__moment.E);
    if (!E) { fail(`${w}x${h}: no moment script`); return; }
    let shared = 0;
    for (let s = 0; s <= E + 200; s += 4) {
      const r = await p.evaluate((s) => { scrollTo({ top: s, behavior: "instant" }); window.__moment.draw();
        const gone = /transparent, transparent/.test(document.querySelector(".hero").style.maskImage);
        const img = document.querySelector(".hero__wordmark").getBoundingClientRect();
        const t = document.querySelector(".works__title").getBoundingClientRect();
        return !gone && img.bottom > 0 && img.top < innerHeight && t.top < innerHeight; }, s);
      if (r) shared++;
    }
    if (shared) fail(`${w}x${h}: ${shared} positions share the screen`);
  });
  await pages([[1440, 900]], async (p) => {
    await p.evaluate(() => scrollTo(0, 500)); await p.waitForTimeout(200);
    const r = await p.evaluate(() => [document.querySelector(".hero").style.transform, getComputedStyle(document.querySelector(".works__title")).position]);
    if (r[0] || r[1] !== "static") fail(`reduced motion: hero ${r[0] || "still"}, title ${r[1]}`);
  });
  done("SWEEP PASS");
}

if (which === "untouched") {
  const d = execSync("git diff origin/main -- site/index.html site/css/home.css").toString();
  if (d.trim()) fail("shipped Home changed:\n" + d.slice(0, 2000));
  done("UNTOUCHED PASS");
}

const R = "reports/swipe-review-2026-12-03/";
if (which === "strategies") {
  const f = R + "STRATEGIES.md";
  if (!existsSync(f)) fail("no " + f);
  else {
    const s = readFileSync(f, "utf8");
    if (!/top 5/i.test(s)) fail("no top 5");
    const rows = s.split("\n").filter((l) => /^\|/.test(l) && !/^\|\s*-/.test(l) && !/Swipe source/.test(l));
    if (rows.length < 5) fail(`only ${rows.length} table rows`);
    const noSource = rows.filter((l) => !/(captures|taste|layouts)\//.test(l));
    if (noSource.length) fail(`${noSource.length} rows without a Swipe source path`);
    if (/[–—]|\s--\s/.test(s)) fail("a dash in the report");
    console.log(`${rows.length} rows`);
  }
  done("STRATEGIES PASS");
}
if (which === "transition") {
  const f = R + "TRANSITION.md";
  if (!existsSync(f)) fail("no " + f);
  else {
    const s = readFileSync(f, "utf8");
    if (!/(captures|taste|layouts)\//.test(s)) fail("no Swipe sources");
    const dirs = (s.match(/^#{2,4} .*direction/gim) || []).length;
    if (dirs < 3) fail(`${dirs} direction headings, want 3`);
    if (!/\bpick\b/i.test(s)) fail("no pick");
    if (/[–—]|\s--\s/.test(s)) fail("a dash in the report");
  }
  done("TRANSITION PASS");
}
if (which === "sources") {
  let n = 0;
  for (const f of ["STRATEGIES.md", "TRANSITION.md"]) {
    if (!existsSync(R + f)) { fail("no " + f); continue; }
    const s = readFileSync(R + f, "utf8");
    for (const m of s.matchAll(/\b((?:captures|taste|layouts)\/[\w./-]+?\.(?:md|json|png|jpg|webp))\b/g)) {
      n++;
      if (!existsSync(join("/home/user/swipe", m[1]))) fail(`${f}: ${m[1]} is not in Swipe`);
    }
  }
  if (!n) fail("no source paths found");
  console.log(`${n} source paths checked`);
  done("SOURCES PASS");
}
