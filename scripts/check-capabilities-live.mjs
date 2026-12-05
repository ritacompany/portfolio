// Live feel check for the About row accordion, run on the file he opens (the self contained bundle), with
// real mouse wheel input and Lenis smooth scroll on, as he will scroll it. Not a render: no __RENDER__.
//
//   node scripts/check-capabilities-live.mjs [docs/motion/capabilities-accordion/live.html]
//
// Checks, at 1440 by 900 and 1920 by 1080 (desktop) and 1024 by 768 (tablet):
// - no script errors; Satoshi loaded from the file itself; Lenis running
// - every frame while pinned the row stays on the screen bottom (no jitter)
// - every frame the box widths are where the scroll position says (the scrub never lags the page)
// - scrolling down only ever closes boxes and scrolling back up reopens them (no back and forth)
// - a wheel tick is spread over frames: no single frame jumps a box more than 60 px (smooth, not stepped)
// - the end panel fills the screen at the end and the page carries on scrolling after the release
// At 390 by 844 with touch: nothing pins, nothing moves.
// Prints CAPABILITIES_LIVE_OK when all pass.
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.resolve(root, process.argv[2] || "docs/motion/capabilities-accordion/live.html");
const require = createRequire(import.meta.url);
const pwPath = [process.env.PLAYWRIGHT_MODULE, path.join(root, "node_modules/playwright/index.js")]
  .filter(Boolean).find((p) => existsSync(p)) || require.resolve("playwright", { paths: ["/opt/node-tools/node_modules", root] });
const pw = await import(pathToFileURL(pwPath).href);
const chromium = pw.chromium || pw.default.chromium;

const fails = [];
const browser = await chromium.launch();

// Expected widths from his Figma row and Reform's timeline, never from the page's script.
function expectedWidths(vw, p) {
  const s = vw >= 1200 ? vw / 1440 : 1, open = 629 * s, shut = 187 * s, u = p * 12;
  return [0, 1, 2].map((i) => open + (shut - open) * Math.min(1, Math.max(0, (u - 3 - 3 * i) / 3)));
}

// Records one sample per animation frame in the page: scroll, progress, row bottom, box widths.
const RECORDER = () => {
  window.__frames = [];
  const s = document.getElementById("ab"), row = s.querySelector(".ab__row"), boxes = [...s.querySelectorAll(".ab__box")];
  const tick = () => {
    const top = s.getBoundingClientRect().top, range = s.offsetHeight - innerHeight;
    window.__frames.push({
      t: performance.now(), y: scrollY, p: Math.min(1, Math.max(0, -top / range)), pinned: top <= 0 && -top <= range,
      rowBottom: row.getBoundingClientRect().bottom, widths: boxes.map((b) => b.getBoundingClientRect().width),
      endRight: boxes[3].getBoundingClientRect().right,
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

for (const [vw, vh] of [[1440, 900], [1920, 1080], [1024, 768]]) {
  const tag = `${vw}x${vh}`;
  const ctx = await browser.newContext({ viewport: { width: vw, height: vh } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  const env = await page.evaluate(() => ({
    satoshi: document.fonts.check('500 20px "Satoshi"') && [...document.fonts].some((f) => f.family.includes("Satoshi") && f.status === "loaded"),
    lenis: document.documentElement.classList.contains("lenis"),
  }));
  if (!env.satoshi) fails.push(`${tag}: Satoshi did not load from the file`);
  if (!env.lenis) fails.push(`${tag}: Lenis smooth scroll is not running`);
  await page.evaluate(RECORDER);
  await page.mouse.move(vw / 2, vh / 2);

  // Scroll down through the whole pin and past it, like a person on a mouse wheel, then back up.
  const sectionEnd = await page.evaluate(() => { const s = document.getElementById("ab"); return s.offsetTop + s.offsetHeight; });
  for (let i = 0; i < 400 && (await page.evaluate(() => scrollY)) < sectionEnd - 100; i++) { await page.mouse.wheel(0, 100); await page.waitForTimeout(120); }
  await page.waitForTimeout(1500);
  const down = await page.evaluate(() => window.__frames.splice(0));
  const sectionTop = await page.evaluate(() => document.getElementById("ab").offsetTop);
  for (let i = 0; i < 400 && (await page.evaluate(() => scrollY)) > sectionTop - 100; i++) { await page.mouse.wheel(0, -100); await page.waitForTimeout(120); }
  await page.waitForTimeout(1500);
  const up = await page.evaluate(() => window.__frames.splice(0));

  if (!down.some((f) => f.p >= 1)) fails.push(`${tag}: never reached the end of the pin by wheel`);
  if (!up.some((f) => f.p <= 0)) fails.push(`${tag}: never got back to the start by wheel`);
  for (const [dir, frames, sign] of [["down", down, -1], ["up", up, 1]]) {
    let jitter = 0, lag = 0, backtrack = 0, jump = 0, maxStep = 0;
    frames.forEach((f, i) => {
      if (f.pinned && Math.abs(f.rowBottom - vh) > 1) jitter++;
      expectedWidths(vw, f.p).forEach((w, k) => { if (Math.abs(f.widths[k] - w) > 1.5) lag++; });
      const g = frames[i - 1];
      if (!g) return;
      f.widths.slice(0, 3).forEach((w, k) => {
        const d = w - g.widths[k];
        if (Math.sign(d) === -sign && Math.abs(d) > 0.5) backtrack++;
        // Per 60 Hz frame, so a dropped frame in a slow headless browser is not read as a step.
        if (Math.abs(d) * (1000 / 60) / Math.max(f.t - g.t, 1000 / 60) > 60) jump++;
        maxStep = Math.max(maxStep, Math.abs(d) * (1000 / 60) / Math.max(f.t - g.t, 1000 / 60));
      });
    });
    if (jitter) fails.push(`${tag} ${dir}: row left the screen bottom on ${jitter} pinned frames`);
    if (lag) fails.push(`${tag} ${dir}: box widths off the scroll position on ${lag} frame samples`);
    if (backtrack) fails.push(`${tag} ${dir}: boxes moved against the scroll on ${backtrack} frame samples`);
    console.log(`${tag} ${dir}: largest box move per frame ${maxStep.toFixed(1)} px`);
    if (jump) fails.push(`${tag} ${dir}: a box jumped over 60 px in one frame ${jump} times (scroll not smoothed)`);
  }
  const atEnd = down.filter((f) => f.p >= 1 && f.pinned);
  if (atEnd.length && Math.abs(atEnd[atEnd.length - 1].endRight - vw) > 1) fails.push(`${tag}: end panel does not reach the screen edge at the end`);
  if (!(down[down.length - 1].y > sectionEnd - vh + 50)) fails.push(`${tag}: page did not carry on scrolling after the release`);
  if (errors.length) fails.push(`${tag}: script errors: ${errors.join(" | ")}`);
  console.log(`${tag}: ${down.length + up.length} frames sampled`);
  await ctx.close();
}

// Phone: touch, no pin, nothing moves.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(file).href);
  const r = await page.evaluate(async () => {
    const s = document.getElementById("ab"), boxes = [...s.querySelectorAll(".ab__box")];
    const w0 = boxes.map((b) => b.getBoundingClientRect().width);
    scrollTo(0, s.offsetTop + s.offsetHeight / 2);
    await new Promise((res) => setTimeout(res, 400));
    return { pos: getComputedStyle(s.querySelector(".ab__pin")).position, same: boxes.every((b, i) => Math.abs(b.getBoundingClientRect().width - w0[i]) < 0.5),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  });
  if (r.pos === "sticky") fails.push("390x844: pin is sticky on a phone");
  if (!r.same) fails.push("390x844: boxes change width while scrolling on a phone");
  if (r.overflow > 0) fails.push(`390x844: horizontal overflow ${r.overflow}px`);
  await ctx.close();
}

await browser.close();
if (fails.length) { console.error(fails.slice(0, 25).map((f) => "FAIL  " + f).join("\n")); process.exit(1); }
console.log("CAPABILITIES_LIVE_OK");
