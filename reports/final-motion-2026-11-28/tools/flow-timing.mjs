// Haven "Flow updates" list on a phone: when does the slide start and end, and where is the list on the
// screen at those moments, at a steady reading scroll. Final motion pass, 28 Nov.
//   node flow-timing.mjs [--speed 400] [--width 390] [--height 844] [--at 0.8] [--hold 450] [--frames dir]
// The page clock is frozen and stepped (Playwright clock), so times are exact. The scroll moves at a constant
// speed in px per second, from two screens above the list until the list top is at the screen top.
// --at and --hold override the page's trigger line (share of the screen height) and hold (ms) for a proposal:
// they are patched into haven.js as it is served, nothing on disk changes.
import { chromium } from "playwright";
import { readFile, mkdir } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const site = path.join(repo, "site");
const a = process.argv.slice(2), arg = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const SPEED = +arg("speed", 400), W = +arg("width", 390), H = +arg("height", 844), FPS = 30;
const FRAMES_LABEL = arg("label", "");
const AT = arg("at", null), HOLD = arg("hold", null), FRAMES = arg("frames", null), TRIG = arg("trigger", null);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".mp4": "video/mp4" };
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html";
    let body = await readFile(path.join(site, p));
    if (p === "/haven/haven.js" && (AT || HOLD || TRIG)) {
      let s = body.toString();
      if (AT) s = s.replace("AT = 0.8,", `AT = ${AT},`);
      if (HOLD) s = s.replace("HOLD = 450,", `HOLD = ${HOLD},`);
      // --trigger bottom: compare the list's bottom edge to the line instead of its top
      if (TRIG === "bottom") s = s.replace("r.top < h * AT && r.bottom > 0", "r.bottom < h * AT && r.bottom > 0");
      body = Buffer.from(s);
    }
    res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: true, isMobile: W < 768 });
const page = await ctx.newPage();
await page.clock.install({ time: 0 }); await page.clock.pauseAt(1000);
await page.goto(`http://127.0.0.1:${server.address().port}/haven/`, { waitUntil: "load" });
await page.clock.runFor(500);
const geo = await page.evaluate(() => {
  const m = document.getElementById("flow-map"), r = m.getBoundingClientRect();
  const head = m.closest("section").querySelector(".flow__title, h3, h2");
  const nav = document.querySelector(".site-nav");
  return { top: r.top + scrollY, h: r.height, navH: nav ? nav.getBoundingClientRect().height : 0, docH: document.documentElement.scrollHeight };
});
// --stop <share>: the reader stops scrolling once the list top is this far down the screen (0.06 = under the bar).
// Without it the scroll carries on until the list has left the top of the screen.
const STOP = arg("stop", null);
const y0 = Math.max(0, geo.top - 2 * H), y1 = STOP ? geo.top - H * +STOP : geo.top + geo.h;
await page.evaluate((y) => scrollTo(0, y), y0); await page.clock.runFor(300);
// The slide runs on the Web Animations clock, which the Playwright clock does not drive, so the moment the page
// calls play() is caught (fake clock time and scroll position) and the rest follows from the page's own timeline:
// Select a Confidante moves from 224 to 1184 ms and the landing bump ends at 1656 ms of a 1700 ms timeline played
// at 0.85, and the chip turns green 350 ms after the timeline ends.
await page.evaluate(() => { const p = Animation.prototype.play; window.__plays = []; Animation.prototype.play = function () { if (this.playbackRate === 0.85 && !window.__plays.length) window.__plays.push({ t: performance.now(), top: document.getElementById("flow-map").getBoundingClientRect().top, bottom: document.getElementById("flow-map").getBoundingClientRect().bottom }); return p.call(this); }; });
const dt = 1000 / FPS;
const t0 = await page.evaluate(() => performance.now());
let t = 0, crossed = null; const shots = [];
const total = Math.min((y1 - y0) / SPEED * 1000, 2 * H / SPEED * 1000 + 1500) + 1500;
while (t < total) {
  const y = Math.min(y1, y0 + SPEED * t / 1000);
  await page.evaluate((y) => scrollTo(0, y), y);
  await page.clock.runFor(dt); t += dt;
  const r = await page.evaluate(() => {
    // --frames: drive the slide from the page clock too, so the pictures show it at its true time
    const p = window.__plays && window.__plays[0];
    if (p) document.querySelectorAll("#flow-stage .flow__step").forEach((el) => el.getAnimations().forEach((an) => { an.pause(); an.currentTime = Math.min(1700, (performance.now() - p.t) * 0.85); }));
    return document.getElementById("flow-map").getBoundingClientRect().top;
  });
  if (FRAMES && Math.round(t / dt) % 6 === 0) shots.push([await page.screenshot({ type: "png" }), (t / 1000).toFixed(1) + " s"]);
  if (crossed === null && r + (TRIG === "bottom" ? geo.h : 0) < H * (AT ? +AT : 0.8)) crossed = t;
}
const play = (await page.evaluate(() => window.__plays))[0];
const pct = (v) => Math.round(v / H * 100);
const at = (ms) => { // where the list is ms after play, at this scroll speed (stops at the list top under the bar)
  const tt = play.t - t0 + ms, y = Math.min(y1, y0 + SPEED * tt / 1000), top = geo.top - y;
  return { s: +(tt / 1000).toFixed(2), top: Math.round(top), bottom: Math.round(top + geo.h), topPct: pct(top), bottomPct: pct(top + geo.h), whole: top >= geo.navH - 1 && top + geo.h <= H + 1 };
};
const R = 0.85;
const res = { speed: SPEED, stop: STOP, width: W, height: H, listHeight: Math.round(geo.h), navH: Math.round(geo.navH), at: AT || 0.8, hold: HOLD || 450, trigger: TRIG || "top",
  crossedS: crossed && +(crossed / 1000).toFixed(2), play: at(0), moveStart: at(224 / R), moveEnd: at(1184 / R), settle: at(1656 / R), green: at(1700 / R + 350) };
console.log(JSON.stringify(res));
if (FRAMES) { // one contact sheet of the run, a frame every 0.2 s, from 1 s before play to the green landing
  const from = (play.t - t0) / 1000 - 1, to = (play.t - t0 + 1700 / 0.85 + 500) / 1000;
  const pick = shots.filter(([, l]) => +l.slice(0, -2) >= from && +l.slice(0, -2) <= to);
  const sp = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  await sp.setContent(`<body style="margin:0;background:#111;font:14px system-ui;color:#ddd"><div style="padding:8px 8px 0">${FRAMES_LABEL}</div><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;padding:8px">${pick.map(([b, l]) => `<div><img src="data:image/png;base64,${b.toString("base64")}" style="width:100%;display:block"><div>${l}</div></div>`).join("")}</div></body>`);
  await sp.screenshot({ path: FRAMES, fullPage: true });
}
await browser.close(); server.close();
