// Gates for site fixes A1 to A4 (reports/site-fixes-2026-12-02/GATES-home.md).
// Serves site/ on a free port, measures in Chromium, prints one OK token per passing check.
// Usage: node scripts/site-fixes/home-gates.mjs a1|a2|a3|a4
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../site");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".mp4": "video/mp4", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, r));
const BASE = `http://localhost:${server.address().port}`;
const browser = await chromium.launch();
const fails = [];
const which = process.argv[2];

async function page(w, h, url = "/") {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.waitForTimeout(800);
  return p;
}
const lum = c => { const m = c.match(/[\d.]+/g).map(Number); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };

if (which === "a1") {
  // Desktop: wordmark bleeds 22.9 percent off the first screen (his 2 Dec follow up, the footer's cut). Tablet and phone: fully on screen.
  const sizes = [[1440, 900], [1440, 789], [1470, 840], [1366, 768], [1280, 720], [1280, 800], [1536, 864], [1680, 950], [1920, 1080], [1200, 700], [768, 1024], [390, 844]];
  let gap0 = null;
  for (const [w, h] of sizes) {
    const p = await page(w, h);
    const m = await p.evaluate(() => {
      const wm = document.querySelector(".hero__wordmark"), intro = document.querySelector(".hero__intro");
      const vis = el => el && getComputedStyle(el).display !== "none" && el.getBoundingClientRect().height > 0;
      const r = vis(wm) ? wm.getBoundingClientRect() : document.querySelector(".hero__vertical").getBoundingClientRect();
      const i = vis(wm) ? intro.getBoundingClientRect() : document.querySelector(".hero__where").getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, introTop: i.top, introBottom: i.bottom, ih: innerHeight, phone: !vis(wm) };
    });
    // Desktop (1200 up): the wordmark bleeds off the fold by the footer's share, 22.9 percent of its height.
    const desk = w >= 1200 && !m.phone;
    const cut = (m.bottom - m.ih) / (m.bottom - m.top);
    const ok = desk ? Math.abs(cut - 0.229) < 0.01 && m.introTop >= 90 : m.bottom <= m.ih + 0.5;
    console.log(`${w}x${h} wordmark ${m.top.toFixed(1)} to ${m.bottom.toFixed(1)} of ${m.ih}${desk ? `, cut ${(cut * 100).toFixed(1)}%` : ""}, text top ${m.introTop.toFixed(1)}${m.phone ? " (phone layout)" : ""} ${ok ? "ok" : "OFF"}`);
    if (!ok) fails.push(`${w}x${h}`);
    if (w >= 1200 && !m.phone) {
      const gap = m.top - m.introTop; // text to wordmark distance, the design's proportion
      if (gap0 === null) gap0 = gap; else if (Math.abs(gap - gap0) > 1) fails.push(`gap ${w}x${h} ${gap.toFixed(1)} vs ${gap0.toFixed(1)}`);
    }
    await p.close();
  }
  if (!fails.length) console.log("A1_OK");
}

if (which === "a4") {
  // CW logo: brighter on hover, darker on press, still goes home. Desktop nav and the framework page.
  for (const url of ["/", "/mondai/framework/"]) {
    if (url !== "/" && !fs.existsSync(path.join(ROOT, url, "index.html"))) continue;
    const p = await page(1440, 900, url);
    const logo = p.locator(".site-nav .navbar__logo, .navbar .navbar__logo").first();
    const read = () => logo.evaluate(a => ({ f: getComputedStyle(a.querySelector("img")).filter, href: a.getAttribute("href"), cur: getComputedStyle(a).cursor }));
    const b = s => { const m = /brightness\(([\d.]+)\)/.exec(s); return m ? +m[1] : 1; };
    const rest = await read();
    const box = await logo.boundingBox();
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await p.waitForTimeout(400);
    const hov = await read();
    await p.mouse.down();
    await p.waitForTimeout(300);
    const press = await read();
    await p.mouse.up();
    console.log(`${url} rest ${b(rest.f)} hover ${b(hov.f)} press ${b(press.f)} href ${rest.href}`);
    if (!(b(hov.f) > b(rest.f) && b(press.f) < b(rest.f) && rest.href === "/")) fails.push(url);
    await p.close();
  }
  if (!fails.length) console.log("A4_OK");
}

if (which === "a2") {
  // Learn more (the site cursor's pill over a work card) turns white on click and stays white until the
  // next page shows. The next page is held so "stays" is measured over 1.25 s, not a flash. Measured as
  // the mean brightness of the pill's pixels: white fill reads high, the outline look reads dark.
  for (const sel of [".work-card-mondai", ".work-card-haven"]) {
    const p = await page(1440, 900);
    // The next page answers 204 No Content, so the browser stays on Home and the samples see what he sees
    // between the click and the next page. (A request left hanging freezes headless Chromium's page.)
    await p.route(/\/(mondai|haven)\/(index\.html)?$/, r => r.fulfill({ status: 204, body: "" }));
    const card = p.locator(sel);
    await card.scrollIntoViewIfNeeded();
    const bb = await card.locator(".work-card__media").boundingBox();
    await p.mouse.move(bb.x + bb.width / 2 - 20, bb.y + bb.height / 2);
    await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 5 });
    await p.waitForTimeout(700);
    const shade = async () => {
      const r = await p.locator(".site-cursor__shape").boundingBox({ timeout: 500 }).catch(() => null);
      if (!r || r.width < 40) return -1;
      const png = await p.screenshot({ clip: { x: r.x + 2, y: r.y + 2, width: 10, height: r.height - 4 } });
      return await p.evaluate(async b64 => { const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode(); const c = new OffscreenCanvas(img.width, img.height); const x = c.getContext("2d"); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, img.width, img.height).data; let t = 0; for (let i = 0; i < d.length; i += 4) t += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; return Math.round(t / (d.length / 4)); }, png.toString("base64"));
    };
    const before = await shade();
    await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up();
    const samples = [];
    for (let t = 0; t < 5; t++) { await p.waitForTimeout(250); samples.push(await shade()); }
    const white = before >= 0 && before < 120 && samples.every(v => v > 200);
    console.log(`${sel} pill brightness before ${before}, after click ${samples.join(" ")} ${white ? "white" : "NOT white"}`);
    if (!white) fails.push(sel);
    await p.close();
  }
  if (!fails.length) console.log("A2_OK");
}

if (which === "a3") {
  // Footer Contact: fills white on hover, deeper on press, and does not move in and out.
  const p = await page(1440, 900);
  const btn = p.locator(".footer__contact .button");
  await btn.scrollIntoViewIfNeeded();
  await p.waitForTimeout(500);
  const read = () => btn.evaluate(e => { const r = e.getBoundingClientRect(); const lbl = e.querySelector(".button__label"), ic = e.querySelector(".button__icon"); return { bg: getComputedStyle(lbl).backgroundColor + "/" + getComputedStyle(e).backgroundColor, x: r.x, w: r.width, icx: ic.getBoundingClientRect().x, lx: lbl.getBoundingClientRect().x }; });
  const rest = await read();
  const bb = await btn.boundingBox();
  await p.mouse.move(bb.x + bb.width * 0.7, bb.y + bb.height / 2);
  const moves = [];
  for (let t = 0; t < 8; t++) { await p.waitForTimeout(100); moves.push(await read()); }
  const hov = moves[moves.length - 1];
  await p.mouse.down(); await p.waitForTimeout(250); const press = await read(); await p.mouse.up();
  const still = moves.every(m => Math.abs(m.icx - rest.icx) < 0.5 && Math.abs(m.lx - rest.lx) < 0.5);
  const filled = hov.bg.split("/").some(c => !/rgba\(0, 0, 0, 0\)/.test(c) && lum(c) > 200);
  const pressed = press.bg !== hov.bg;
  console.log(`rest ${rest.bg} hover ${hov.bg} press ${press.bg} still ${still}`);
  if (!(still && filled && pressed)) fails.push("footer contact");
  if (!fails.length) console.log("A3_OK");
}

if (which === "c1") {
  // His note, 3 Dec: after a click that changes page the site cursor is still drawn, at the same spot, on
  // the new page, before any mouse move (no fall back to the system arrow). Home card to the Mondai
  // collection, then the Framework card to the case study. Also the card's label reads Framework CS.
  const p = await page(1440, 900);
  const hop = async (sel, expectPath) => {
    const el = p.locator(sel).first();
    await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
    const bb = await el.boundingBox();
    const px = bb.x + bb.width / 2, py = bb.y + Math.min(bb.height / 2, 300);
    await p.mouse.move(px - 20, py); await p.mouse.move(px, py, { steps: 5 }); await p.waitForTimeout(600);
    const label = await p.evaluate(() => document.querySelector(".site-cursor__label")?.textContent.trim());
    await Promise.all([p.waitForURL("**" + expectPath, { timeout: 8000 }), p.mouse.click(px, py)]);
    await p.waitForLoadState("networkidle"); await p.waitForTimeout(300);
    const m = await p.evaluate(() => { const r = document.querySelector(".site-cursor"); if (!r) return null; const t = /translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(r.style.transform); return { shown: r.classList.contains("is-shown"), cls: document.documentElement.classList.contains("has-site-cursor"), x: t && +t[1], y: t && +t[2], state: r.dataset.state }; });
    const ok = m && m.shown && m.cls && Math.abs(m.x - px) < 1 && Math.abs(m.y - py) < 1;
    console.log(`${sel} label "${label}" -> ${expectPath}: ${JSON.stringify(m)} ${ok ? "carried" : "LOST"}`);
    if (!ok) fails.push(sel);
    return label;
  };
  await hop(".work-card-mondai .work-card__media", "/mondai/");
  const label = await hop('a.cv-card[href="/mondai/framework/"]', "/mondai/framework/");
  if (!/^framework cs$/i.test(label || "")) fails.push(`label ${label}`);
  if (!fails.length) console.log("C1_OK");
}

if (fails.length) console.log("FAIL " + fails.join(", "));
await browser.close(); server.close();
process.exit(fails.length ? 1 : 0);
