// Checks for A5, the Mondai collection page (GATES-mondai-collection.md).
// Usage: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs live|cursor|reduced|home|fade|greybox
// Browser modes need the dev server: PORT=4318 node scripts/serve.mjs
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.BASE || "http://127.0.0.1:4318";
const LIVE = "https://chadwick-portfolio.pages.dev";
const which = process.argv[2];
let bad = 0;
const fail = (m) => { console.log("FAIL: " + m); bad++; };
const done = (token) => { if (bad) process.exit(1); console.log(token); };

function browserLib() {
  const req = createRequire(import.meta.url);
  try { return req("playwright"); } catch { return createRequire(join(execSync("npm root -g").toString().trim(), "x.js"))("playwright"); }
}
async function withPage(fn, { reduced = false, w = 1440, h = 949 } = {}) {
  const browser = await browserLib().chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
    await fn(page);
  } finally { await browser.close(); }
}
const cursorState = (page) => page.evaluate(() => {
  const c = document.querySelector(".site-cursor");
  return c ? { state: c.dataset.state, label: (c.querySelector(".site-cursor__label") || {}).textContent } : null;
});

if (which === "live") {
  // The live page is the 20 Nov collection with the fade and the site cursor; step 2 replaces the frame id.
  const html = execSync(`curl -sfL ${LIVE}/mondai/`).toString();
  const want = process.argv[3] || "6331:27875";
  if (!html.includes(`data-figma-node="${want}"`)) fail(`live /mondai/ is not built from ${want}`);
  if (!html.includes("/css/page-transition.css")) fail("live /mondai/ has no page fade");
  if (!html.includes("/js/site-cursor.js")) fail("live /mondai/ has no site cursor");
  if (!/data-cursor="button"[^>]*data-cursor-label="(View case study|Framework case study|Framework CS)"/.test(html)) fail("live Framework card has no cursor label");
  const home = execSync(`curl -sfL ${LIVE}/`).toString();
  if (!home.includes("/css/page-transition.css")) fail("live Home has no page fade");
  done("LIVE PASS");
}

if (which === "cursor") {
  await withPage(async (page) => {
    await page.goto(BASE + "/mondai/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    const live = await page.locator("a.cv-card").boundingBox();
    await page.mouse.move(live.x + 20, live.y + 20);
    await page.mouse.move(live.x + live.width / 2, live.y + live.height / 2, { steps: 8 });
    await page.waitForTimeout(600);
    const on = await cursorState(page);
    if (!on) fail("no site cursor on the page");
    else {
      if (on.state !== "pill") fail(`over the Framework image the cursor is "${on.state}", not the button`);
      if (on.label !== "Framework CS") fail(`button reads "${on.label}"`);
      const icon = await page.evaluate(() => !!document.querySelector(".site-cursor__label .site-cursor__icon-arrow"));
      if (!icon) fail("no arrow after the label");
    }
    const locked = await page.evaluate(() => [...document.querySelectorAll("div.cv-card")].map((c) => ({ link: !!c.closest("a"), btn: c.hasAttribute("data-cursor"), soon: !!c.querySelector(".cv-soon img[src*=lock-filled]") && /Coming soon/.test(c.textContent) })));
    if (locked.length !== 2 || locked.some((l) => l.link || l.btn || !l.soon)) fail(`locked cards ${JSON.stringify(locked)}`);
    for (const i of [0, 1]) {
      const b = await page.locator("div.cv-card").nth(i).boundingBox();
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
      await page.waitForTimeout(600);
      const st = await cursorState(page);
      if (!st || st.state !== "dot") fail(`over locked card ${i} the cursor is "${st && st.state}"`);
    }
  });
  done("CURSOR PASS");
}

if (which === "reduced") {
  await withPage(async (page) => {
    await page.goto(BASE + "/mondai/", { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => ({
      anims: document.getAnimations().filter((a) => a.playState === "running").length,
      hidden: [...document.querySelectorAll(".cv-head, .cv-card > img, .cv-soon")].filter((e) => { const s = getComputedStyle(e); return s.opacity !== "1" || s.visibility !== "visible" || s.clipPath !== "none"; }).length,
    }));
    if (r.anims) fail(`${r.anims} animations running on load`);
    if (r.hidden) fail(`${r.hidden} items hidden on load`);
  }, { reduced: true });
  done("REDUCED PASS");
}

if (which === "home") {
  // Home's files against main: only the page fade link may be added.
  const diff = execSync("git diff origin/main -- site/index.html site/css/home.css site/js/site-cursor.js site/css/components.css").toString();
  const changed = diff.split("\n").filter((l) => /^[+-](?![+-])/.test(l));
  const allowed = ['+  <link rel="stylesheet" href="/css/page-transition.css">'];
  const extra = changed.filter((l) => !allowed.includes(l));
  if (extra.length) fail("Home changes beyond the fade link:\n" + extra.join("\n"));
  if (!changed.length) fail("Home has no fade link");
  done("HOME PASS");
}

if (which === "home2") {
  // Step 2 against main: Home's page, styles and shared component sheet untouched; the site cursor only gains lines.
  const page = execSync("git diff origin/main -- site/index.html site/css/components.css").toString();
  if (page.trim()) fail("Home files changed:\n" + page);
  // Step 3: home.css may only change the Mondai card description rule (and its comment).
  const css = execSync("git diff -U0 origin/main -- site/css/home.css").toString().split("\n").filter((l) => /^[+-](?![+-])/.test(l));
  const stray = css.filter((l) => !/work-card-mondai \.work-card__desc|^\+\/\* Mondai: one header line|^\+   the same line the collection/.test(l));
  if (stray.length) fail("home.css changes beyond the Mondai description:\n" + stray.join("\n"));
  const cur = execSync("git diff origin/main -- site/js/site-cursor.js").toString().split("\n").filter((l) => /^-(?!--)/.test(l));
  if (cur.length) fail("site cursor lines removed or changed:\n" + cur.join("\n"));
  done("HOME2 PASS");
}

if (which === "fade") {
  for (const f of ["site/index.html", "site/mondai/index.html", "site/mondai/framework/index.html"]) {
    if (!readFileSync(f, "utf8").includes('href="/css/page-transition.css"')) fail(`${f} has no page fade link`);
  }
  if (!existsSync("site/css/page-transition.css")) fail("page-transition.css missing");
  for (const f of ["site/js/cursor-button.js", "site/css/cursor-button.css"]) if (existsSync(f)) fail(`${f} still in site/`);
  const refs = execSync("git grep -l cursor-button -- site ':!site/dev' || true").toString().trim();
  if (refs) fail("still referenced: " + refs);
  done("FADE PASS");
}

if (which === "greybox") {
  await withPage(async (page) => {
    await page.goto(BASE + "/mondai/", { waitUntil: "networkidle" });
    const r = await page.evaluate(() => ({
      live: getComputedStyle(document.querySelector("a.cv-card")).backgroundColor,
      locked: getComputedStyle(document.body).backgroundColor, // positive control: the page itself has a fill
    }));
    if (!/rgba\(0, 0, 0, 0\)|transparent/.test(r.live)) fail(`Framework slot fill ${r.live}`);
    if (/rgba\(0, 0, 0, 0\)|transparent/.test(r.locked)) fail("positive control: the page reads as unfilled, so this check cannot tell");
  });
  done("GREYBOX PASS");
}

if (!["live", "cursor", "reduced", "home", "home2", "fade", "greybox"].includes(which)) { console.log("usage: live|cursor|reduced|home|fade|greybox"); process.exit(1); }
