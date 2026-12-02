#!/usr/bin/env node
// Checks for the Haven fixes A16 to A21 (his site notes, 2 Dec). Serves site/ on a local port, measures the real
// Haven page in Chromium and prints <ID>_OK only when every assertion for that fix passes.
// Usage: node reports/site-fixes-2026-12-02/check-haven.mjs A16|A17|A18|A19|A20|A21|chat-lands
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../site');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.glb': 'model/gltf-binary' };
const id = process.argv[2];
const fails = [];
const must = (ok, msg) => { if (!ok) fails.push(msg); };

function serve() {
  return new Promise((res) => {
    const s = http.createServer((req, rsp) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let f = path.join(ROOT, p);
      if (!f.startsWith(ROOT)) { rsp.writeHead(403); return rsp.end(); }
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) { rsp.writeHead(404); return rsp.end(); }
      rsp.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(rsp);
    }).listen(0, () => res(s));
  });
}

async function open(browser, port, width, height = 900) {
  const p = await browser.newPage({ viewport: { width, height } });
  await p.goto(`http://localhost:${port}/haven/`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  return p;
}
const jump = (p, y) => p.evaluate((y) => { const l = window.__haven && window.__haven.lenis; if (l) l.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, y);

// Screen top of each element at every 20 px of scroll between a and b.
async function sweep(p, sel, a, b, step = 20) {
  const out = [];
  for (let y = a; y <= b; y += step) {
    await jump(p, y);
    await p.waitForTimeout(40);
    out.push(await p.evaluate((sel) => { const o = { sy: scrollY, vis: {} }; for (const k in sel) { const e = document.querySelector(sel[k]); const r = e && e.getBoundingClientRect(); o[k] = r ? r.top : null; o.vis[k] = !!r && r.bottom > 0 && r.top < innerHeight; } return o; }, sel));
  }
  return out;
}
const secTop = (p, s) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, s);

const browser = await chromium.launch();
const server = await serve();
const port = server.address().port;
try {
  if (id === 'A16') {
    const svg = fs.readFileSync(path.join(ROOT, 'haven/assets/ticker-arrow.svg'), 'utf8');
    const fill = (svg.match(/fill="(#[0-9a-fA-F]{6})"/g) || []).map((m) => m.slice(6, 13).toUpperCase());
    must(fill.length === 1 && fill[0] === '#36363C', `arrow fill is ${fill.join(',')}, want #36363C`);
    const p = await open(browser, port, 1440);
    const m = await p.evaluate(() => { const i = [...document.querySelectorAll('.ticker__set i')].slice(0, 3); return i.map((e) => { const r = e.getBoundingClientRect(), a = e.previousSibling, b = e.nextSibling; const rg = document.createRange(); rg.selectNodeContents(b); const rb = rg.getBoundingClientRect(); return { bg: getComputedStyle(e).backgroundImage, gapAfter: rb.left - r.right, w: r.width }; }); });
    must(m.length && m.every((x) => /ticker-arrow\.svg/.test(x.bg)), 'ticker arrows no longer use the arrow image');
    must(m.length && m.every((x) => Math.abs(x.gapAfter - 12) < 1.5), `arrows not centred with 12 px after: ${JSON.stringify(m.map((x) => x.gapAfter))}`);
  }

  if (id === 'A17') {
    // Baseline measured on main before the fix (2 Dec): 281 px at 1160 and up, 96 tablet, 64 phone; section 1152 tall at 1280 and 1440.
    const want = { 1440: 241, 1280: 241, 1160: 241, 1024: 96, 768: 96, 390: 64 };
    for (const w of Object.keys(want).map(Number)) {
      const p = await open(browser, port, w);
      const m = await p.evaluate(() => { const s = document.querySelector('.program'), t = document.querySelector('.program__text .h40').getBoundingClientRect(), r = document.querySelector('.program__row').getBoundingClientRect(), md = document.querySelector('.program__media').getBoundingClientRect(), sr = s.getBoundingClientRect(); return { gap: r.top - t.bottom, below: sr.bottom - md.bottom, h: sr.height }; });
      must(Math.abs(m.gap - want[w]) < 1, `${w}: gap ${m.gap.toFixed(1)}, want ${want[w]}`);
      if (w >= 1280) {
        must(Math.abs(m.h - 1112) < 1, `${w}: section height ${m.h.toFixed(1)}, want 1112 (40 less, so the cut is not moved below the image)`);
      }
      await p.close();
    }
  }

  if (id === 'A21') {
    const p = await open(browser, port, 1440);
    await p.evaluate(() => window.__haven.revealAll());
    const pill = p.locator('.quiz .pill').first();
    await pill.scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
    const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const st = () => p.evaluate(() => { const c = getComputedStyle(document.querySelector('.quiz .pill')); return { color: c.color, border: c.borderColor }; });
    await p.mouse.move(5, 5); await p.waitForTimeout(600); const rest = await st();
    const box = await pill.boundingBox();
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(800); const hover = await st();
    const n100 = 'rgb(232, 231, 238)';
    must(hover.color === n100, `hover text ${hover.color}, want Neutral/100 ${n100}`);
    must(lum(hover.color) / lum(rest.color) > 1.15, `hover text not clearly lighter than rest: rest ${rest.color}, hover ${hover.color}`);
    must(hover.border === n100, `hover outline ${hover.border}, want ${n100}`);
    // Every chip rests in the same colour (pointer moved off first)
    await p.mouse.move(5, 5); await p.waitForTimeout(600);
    const n = await p.evaluate(() => { const all = [...document.querySelectorAll('.pill')]; const c = new Set(all.map((e) => getComputedStyle(e).color)); return c.size; });
    must(n === 1, `chips rest in ${n} different text colours`);
  }

  if (id === 'A18' || id === 'A19') {
    // Quiz phone moves exactly with the page while on screen, at 1440 and 1024 (the phone layout under 768 keeps its approved rise).
    for (const w of [1440, 1024]) {
      const p = await open(browser, port, w);
      const top = await secTop(p, '.quiz'), H = await p.evaluate(() => document.querySelector('.quiz').offsetHeight);
      const s = await sweep(p, { phone: '.quiz__phone' }, Math.max(0, Math.round(top - 900)), Math.round(top + H + 200));
      let worst = 0;
      for (let i = 1; i < s.length; i++) { const d = s[i].sy - s[i - 1].sy; if (!d) continue; const r = -(s[i].phone - s[i - 1].phone) / d; worst = Math.max(worst, Math.abs(r - 1)); }
      must(worst < 0.02, `${w}: quiz phone leaves page speed by up to ${(worst * 100).toFixed(0)}%`);
      await p.close();
    }
  }

  if (id === 'A19') {
    // Nothing on Haven moves up the screen faster than the page scrolls (more than 15% over page speed), whole page, 1440.
    const p = await open(browser, port, 1440);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    const sel = { quizPhone: '.quiz__phone', crPhone: '.cr-phone', crPara: '.cr-para', crPill: '.cr-pill', profile: '#profile-frame .phone__content', bridge: '#bridge', flow: '#flow-map' };
    // Mount the chat phone first, so its one time placement is not read as motion
    await jump(p, Math.round(await secTop(p, '.chat') - 900)); await p.waitForTimeout(800);
    const s = await sweep(p, sel, 0, H - 900);
    const fast = [];
    for (let i = 1; i < s.length; i++) { const d = s[i].sy - s[i - 1].sy; if (!d) continue; for (const k in sel) { if (s[i][k] == null || s[i][k] > 900 || s[i][k] < -1500) continue; const r = -(s[i][k] - s[i - 1][k]) / d; if (r > 1.15) fast.push(`${k}@${s[i].sy}=${r.toFixed(2)}`); } }
    must(fast.length === 0, `faster than the page: ${fast.slice(0, 8).join(' ')}`);
  }

  if (id === 'scroll') {
    // His pick, 2 Dec: Haven's smooth scroll at lerp 0.075, wheel 0.9; one wheel notch travels 90 px and peaks lower than at 0.1 and 1.
    const p = await open(browser, port, 1440);
    const o = await p.evaluate(() => { const l = window.__haven.lenis; return l ? { lerp: l.options.lerp, wheel: l.options.wheelMultiplier } : null; });
    must(o && o.lerp === 0.075 && o.wheel === 0.9, `Lenis options ${JSON.stringify(o)}, want lerp 0.075 wheel 0.9`);
    const notch = async () => {
      await jump(p, 3000); await p.waitForTimeout(600); await p.mouse.move(700, 450);
      await p.evaluate(() => { window.__s = []; const t0 = performance.now(); const f = () => { window.__s.push([performance.now() - t0, scrollY]); if (window.__s.length < 120) requestAnimationFrame(f); }; requestAnimationFrame(f); });
      await p.mouse.wheel(0, 100); await p.waitForTimeout(2200);
      const s = await p.evaluate(() => window.__s); let v = 0; for (let i = 1; i < s.length; i++) v = Math.max(v, (s[i][1] - s[i - 1][1]) / ((s[i][0] - s[i - 1][0]) / 1000));
      return { total: s[s.length - 1][1] - s[0][1], peak: v };
    };
    const now = await notch();
    await p.evaluate(() => { const l = window.__haven.lenis; l.options.lerp = 0.1; l.options.wheelMultiplier = 1; if (l.virtualScroll) l.virtualScroll.options.wheelMultiplier = 1; });
    const live = await notch();
    must(Math.abs(now.total - 90) <= 2, `one notch travels ${now.total}, want 90`);
    must(now.peak < live.peak * 0.85, `peak ${now.peak.toFixed(0)} px/s not clearly below the old setting's ${live.peak.toFixed(0)}`);
  }

  if (id === 'A20' || id === 'chat-lands') {
    for (const w of [1440, 1024, 390]) {
      const p = await open(browser, port, w, w < 768 ? 844 : 900);
      const vh = w < 768 ? 844 : 900;
      const top = await secTop(p, '.chat');
      await jump(p, Math.round(top - vh)); await p.waitForTimeout(1500);
      const ready = await p.evaluate(() => document.querySelector('#chat-rotate').classList.contains('has-chat'));
      must(ready, `${w}: chat phone did not mount`);
      const H = await p.evaluate(() => document.querySelector('.chat').offsetHeight);
      if (id === 'A20') {
        // From the section entering to it leaving, every 20 px of scroll moves something in the section by at least 4 px on screen.
        const s = await sweep(p, { phone: '.cr-phone', para: '.cr-para', pill: '.cr-pill', text: '.chat__text' }, Math.round(top - vh), Math.round(top + H));
        const dead = [];
        for (let i = 1; i < s.length; i++) { const ks = ['phone', 'para', 'pill', 'text'].filter((k) => s[i].vis[k] || s[i - 1].vis[k]); if (!ks.length) continue; const mv = Math.max(...ks.map((k) => Math.abs(s[i][k] - s[i - 1][k]))); if (mv < 4) dead.push(s[i].sy); }
        must(dead.length === 0, `${w}: ${dead.length} steps of 20 px where nothing in the chat section moves (first at ${dead[0]})`);
      } else {
        // The phone still turns to face the reader and lands beside the paragraph.
        const meet = await p.evaluate(() => +document.querySelector('#chat-rotate').dataset.meet);
        await jump(p, Math.round(meet) + 2); await p.waitForTimeout(300);
        const turn = await p.evaluate(() => +document.querySelector('#chat-rotate').dataset.turn);
        must(turn > 0.999, `${w}: phone turn at the meeting point is ${turn}, want 1`);
        await jump(p, Math.round(top - vh + 40)); await p.waitForTimeout(300);
        const t0 = await p.evaluate(() => +document.querySelector('#chat-rotate').dataset.turn);
        must(t0 < 0.05, `${w}: phone already turned (${t0}) as the section enters`);
      }
      await p.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
if (!['A16', 'A17', 'A18', 'A19', 'A20', 'A21', 'chat-lands', 'scroll'].includes(id)) { console.log('UNKNOWN ID'); process.exit(1); }
if (fails.length) { console.log('FAIL ' + id + '\n' + fails.join('\n')); process.exit(1); }
console.log(`${id}_OK`);
