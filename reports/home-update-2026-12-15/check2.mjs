// Round 2 checks (his notes, 15 Dec evening), run on site/ itself. Usage: node reports/home-update-2026-12-15/check2.mjs <fit|end|cats|navhover|links|health>
// Prints "<name> check passed" or the failures.
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { join, resolve, normalize, extname } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const site = resolve(new URL('../../site', import.meta.url).pathname);
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.json': 'application/json' };
const srv = await new Promise((ok) => {
  const s = createServer((q, r) => {
    let p = resolve(join(site, normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname))));
    try { if (p.startsWith(site)) { if (statSync(p).isDirectory()) p = join(p, 'index.html'); r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p)); return; } } catch {}
    r.writeHead(404).end();
  }).listen(0, '127.0.0.1', () => ok({ s, url: `http://127.0.0.1:${s.address().port}` }));
});

const fails = [];
const near = (a, b, tol, what) => { if (!(Math.abs(a - b) <= tol)) fails.push(`${what}: ${a} (want ${b} +-${tol})`); };
const must = (c, what) => { if (!c) fails.push(what); };
const which = process.argv[2];
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = async (w, h, reduced = false) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage(); p._err = [];
  p.on('pageerror', (e) => p._err.push(String(e))); p.on('console', (m) => m.type() === 'error' && p._err.push(m.text()));
  p.on('response', (r) => r.status() >= 400 && p._err.push(`${r.status()} ${r.url()}`));
  await p.goto(srv.url + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500); return p;
};
const go = (p, where) => p.evaluate((where) => {
  const ab = document.querySelector('.ab'), top = ab.getBoundingClientRect().top + scrollY;
  const y = where === 'start' ? top : top + ab.offsetHeight - innerHeight;
  const l = window.__hm && window.__hm.lenis; l ? l.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y);
}, where).then(() => p.waitForTimeout(400));

try {
  if (which === 'fit') {
    // The open panel keeps the frame's layout across the width: at 1440 the chips end 129 short of the panel's right
    // edge, the portrait starts 466 in and the lead is 64 px, whatever the screen's height.
    for (const [w, h] of [[1440, 760], [1440, 800], [1440, 900], [1920, 1000]]) {
      const p = await page(w, h); await go(p, 'start');
      const r = await p.evaluate(() => {
        const R = (s) => document.querySelector(s).getBoundingClientRect();
        const pan = R('.ab__panel'), row = R('.ab__row');
        const kids = ['.ab__lead', '.ab__pic', '.ab__intent', '.ab__body', '.ab__badges'].map((s) => R(s));
        return { s: document.documentElement.clientWidth / 1440, gap: pan.right - R('.ab__badges').right, pic: R('.ab__pic').left - pan.left,
          lead: parseFloat(getComputedStyle(document.querySelector('.ab__lead')).fontSize), bottom: Math.max(...kids.map((k) => k.bottom)) - row.bottom, rowTop: row.top };
      });
      near(r.gap, 129 * r.s, 2, `${w}x${h} chips to panel edge`);
      near(r.pic, 466 * r.s, 2, `${w}x${h} portrait left`);
      near(r.lead, 64 * r.s, 0.6, `${w}x${h} lead size`);
      must(r.bottom <= 0, `${w}x${h} content runs ${r.bottom.toFixed(1)} past the row`);
      near(r.rowTop, 52, 1, `${w}x${h} row starts under the nav`);
      await p.context().close();
    }
  } else if (which === 'end') {
    // At the end the footer is the whole screen: no nav, no DSGNR column, no line on top.
    for (const [w, h] of [[1440, 800], [1920, 1080]]) {
      const p = await page(w, h); await go(p, 'end');
      const r = await p.evaluate(() => {
        const f = document.querySelector('.ab__end .footer').getBoundingClientRect(), hd = document.querySelector('.page-header').getBoundingClientRect();
        return { f: [f.left, f.top, f.width, f.height], vw: document.documentElement.clientWidth, vh: innerHeight, hdBottom: hd.bottom,
          label: document.querySelector('.ab__label').getBoundingClientRect().width,
          lines: [getComputedStyle(document.querySelector('.ab__end .footer')).boxShadow, getComputedStyle(document.querySelector('.ab__row')).boxShadow] };
      });
      near(r.f[0], 0, 1, `${w} footer left`); near(r.f[1], 0, 1, `${w} footer top`); near(r.f[2], r.vw, 1, `${w} footer width`); near(r.f[3], r.vh, 1, `${w} footer height`);
      must(r.hdBottom <= 0, `${w} nav still shows (bottom ${r.hdBottom})`);
      near(r.label, 0, 0.5, `${w} DSGNR column width`);
      must(r.lines.every((b) => b === 'none' || /rgba\([^)]*, 0\)/.test(b)), `${w} a line on top: ${r.lines.join(' | ')}`);
      await p.context().close();
    }
  } else if (which === 'cats') {
    const p = await page(1440, 900, true);
    const r = await p.evaluate(() => { const b = document.querySelector('.cats').getBoundingClientRect(); const mid = (b.top + 1 + b.bottom) / 2;
      return [...document.querySelectorAll('.cat')].map((c) => { const q = c.getBoundingClientRect(); return (q.top + q.bottom) / 2 - mid; }); });
    r.forEach((d, i) => near(+d.toFixed(2), 0, 0.6, `cat ${i + 1} off centre`));
  } else if (which === 'navhover') {
    const p = await page(1440, 900);
    for (const i of [0, 1, 2]) {
      const a = p.locator('.navbar-mvp .navbar__links a').nth(i);
      const before = await a.evaluate((e) => { const r = e.firstChild.parentNode.getBoundingClientRect(); return [r.left, r.top, r.width]; });
      const textBefore = await a.evaluate((e) => { const g = document.createRange(); g.selectNodeContents(e.firstChild); const r = g.getBoundingClientRect(); return [r.left, r.top]; });
      await a.hover(); await p.waitForTimeout(50);
      const c = await a.evaluate((e) => { const s = getComputedStyle(e); const g = document.createRange(); g.selectNodeContents(e.firstChild); const r = g.getBoundingClientRect(); return { bg: s.backgroundColor, fg: s.color, t: [r.left, r.top] }; });
      must(c.bg === 'rgb(232, 231, 238)', `link ${i} hover background ${c.bg}`);
      must(c.fg === 'rgb(4, 4, 5)', `link ${i} hover text ${c.fg}`);
      near(c.t[0], textBefore[0], 0.01, `link ${i} text moved x`); near(c.t[1], textBefore[1], 0.01, `link ${i} text moved y`);
      void before;
    }
  } else if (which === 'links') {
    const p = await page(1440, 900);
    const t = await p.evaluate(() => [...document.querySelectorAll('.ab__end .footer__links a, .ab__end .footer__nav a')].filter((a) => a.offsetParent).map((a) => a.textContent.trim()));
    must(JSON.stringify(t.slice(0, 2)) === JSON.stringify(['Selected works', 'About']), `footer links ${JSON.stringify(t)}`);
  } else if (which === 'health') {
    for (const [w, h] of [[390, 844], [768, 1024], [1024, 768], [1280, 720], [1440, 800], [1920, 1080]]) {
      const p = await page(w, h);
      for (const y of [0, 0.5, 1]) { await p.evaluate((f) => { const l = window.__hm && window.__hm.lenis; const y = f * (document.documentElement.scrollHeight - innerHeight); l ? l.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }, y); await p.waitForTimeout(200);
        const x = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); must(x <= 0, `${w} sideways scroll ${x}`); }
      must(p._err.length === 0, `${w} errors: ${p._err.join(' ; ')}`);
      await p.context().close();
    }
  } else { fails.push('unknown check ' + which); }
} finally { await browser.close(); srv.s.close(); }
if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
console.log(`${which} check passed`);
