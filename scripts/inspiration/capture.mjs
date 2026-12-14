// Capture each saved site and element: screenshots plus facts read from the live page.
// Usage: node capture.mjs <candidates.json> <outDir> [--only id,id] [--jobs 4]
// Sites: desktop top, two scroll stops, page end, phone top, and hover before/after crops of the
// first nav link, the first button and the first image card, with the style changes the hover made.
// Elements: one desktop shot. Results go to <outDir>/facts/<id>.json and <outDir>/raw/<id>-*.png.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [, , candPath, outDir, ...rest] = process.argv;
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : null; };
const only = opt('--only') ? new Set(opt('--only').split(',')) : null;
const jobs = +(opt('--jobs') || 4);
const force = rest.includes('--force');
const all = JSON.parse(readFileSync(candPath, 'utf8')).filter((c) => c.cls !== 'source' && (!only || only.has(c.id)));
mkdirSync(`${outDir}/facts`, { recursive: true }); mkdirSync(`${outDir}/raw`, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const READ = () => {
  const cs = (el) => (el ? getComputedStyle(el) : null);
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = cs(el); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const txt = (el) => (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
  const font = (el) => { const s = cs(el); return s ? { family: s.fontFamily.split(',')[0].replace(/["']/g, '').trim(), size: s.fontSize, weight: s.fontWeight, tracking: s.letterSpacing, transform: s.textTransform, align: s.textAlign, lineHeight: s.lineHeight, color: s.color } : null; };
  const first = (sel) => [...document.querySelectorAll(sel)].find(vis);
  const header = first('header') || first('nav') || first('[class*=nav i]') || first('[class*=header i]');
  const navLinks = header ? [...header.querySelectorAll('a,button')].filter(vis).map(txt).filter(Boolean).slice(0, 14) : [];
  const hs = header ? cs(header) : null;
  const btns = [...document.querySelectorAll('a,button')].filter(vis).filter((el) => { const s = cs(el); return (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0) && el.getBoundingClientRect().height < 90 && txt(el).length < 40 && txt(el).length > 0; }).slice(0, 6)
    .map((el) => { const s = cs(el); return { text: txt(el), radius: s.borderRadius, padding: s.padding, bg: s.backgroundColor, border: `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`, font: font(el), transition: s.transitionProperty + ' ' + s.transitionDuration }; });
  const families = {}; for (const el of document.querySelectorAll('h1,h2,h3,p,a,li,span,button')) { if (!vis(el)) continue; const f = cs(el).fontFamily.split(',')[0].replace(/["']/g, '').trim(); families[f] = (families[f] || 0) + 1; }
  let bordered = 0, transitions = 0, sticky = 0; const radii = {};
  for (const el of document.querySelectorAll('body *')) { const s = cs(el); if (s.transitionDuration && s.transitionDuration !== '0s') transitions++; if (s.position === 'sticky' || s.position === 'fixed') sticky++; if (!vis(el)) continue; if (parseFloat(s.borderTopWidth) >= 1 && s.borderTopStyle !== 'none' && el.getBoundingClientRect().width > 120) bordered++; if (parseFloat(s.borderTopLeftRadius) > 0 && el.getBoundingClientRect().width > 120) radii[s.borderTopLeftRadius] = (radii[s.borderTopLeftRadius] || 0) + 1; }
  const html = document.documentElement.outerHTML;
  const libs = []; const has = (k, t) => { if (t) libs.push(k); };
  has('GSAP', window.gsap || /gsap/i.test(html)); has('ScrollTrigger', /ScrollTrigger/.test(html)); has('Lenis smooth scroll', document.documentElement.classList.contains('lenis') || /lenis/i.test(html));
  has('Locomotive scroll', /locomotive|data-scroll-container/i.test(html)); has('Framer', /framer-|data-framer/i.test(html)); has('Webflow', /data-wf-page|webflow/i.test(html));
  has('Three.js or WebGL canvas', !!document.querySelector('canvas')); has('Video', !!document.querySelector('video')); has('Barba or Swup page transitions', /barba|swup/i.test(html)); has('Next.js', /__next|_next\//.test(html)); has('Lottie', /lottie/i.test(html)); has('Rive', /rive/i.test(html) && /\.riv/.test(html)); has('Spline 3D', /spline/i.test(html));
  const cursorEl = [...document.querySelectorAll('[class*=cursor i]')].find((el) => { const s = cs(el); return s.position === 'fixed' && s.pointerEvents === 'none'; });
  const body = cs(document.body), htmlS = cs(document.documentElement);
  const bg = body.backgroundColor !== 'rgba(0, 0, 0, 0)' ? body.backgroundColor : htmlS.backgroundColor;
  const textBlocks = [...document.querySelectorAll('p')].filter(vis).filter((p) => txt(p).length > 60).slice(0, 8).map((p) => Math.round(p.getBoundingClientRect().width));
  return {
    title: document.title, description: document.querySelector('meta[name=description]')?.content || document.querySelector('meta[property="og:description"]')?.content || '',
    generator: document.querySelector('meta[name=generator]')?.content || '',
    pageHeight: document.documentElement.scrollHeight, bg, text: body.color,
    header: header ? { tag: header.tagName.toLowerCase(), position: hs.position, height: Math.round(header.getBoundingClientRect().height), bg: hs.backgroundColor, backdrop: hs.backdropFilter, links: navLinks } : null,
    h1: font(first('h1')), h2: font(first('h2')), body: font(first('p')), navFont: header ? font([...header.querySelectorAll('a')].find(vis)) : null,
    families: Object.entries(families).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([f]) => f),
    buttons: btns, borderedBlocks: bordered, radii: Object.entries(radii).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([r]) => r),
    transitions, stickyOrFixed: sticky, libs, customCursor: !!cursorEl || body.cursor === 'none', paragraphWidths: textBlocks,
    images: document.querySelectorAll('img').length,
  };
};

const STYLE_KEYS = ['color', 'backgroundColor', 'opacity', 'transform', 'borderColor', 'textDecorationLine', 'letterSpacing', 'filter', 'boxShadow', 'width', 'clipPath'];
async function hoverTest(page, id, kind, selectorFn) {
  const h = await page.evaluateHandle(selectorFn);
  const el = h.asElement(); if (!el) return null;
  try {
    await el.scrollIntoViewIfNeeded({ timeout: 3000 }); await sleep(400);
    const box = await el.boundingBox(); if (!box || box.width < 4) return null;
    const vp = page.viewportSize();
    const pad = kind === 'card' ? 24 : 40;
    const clip = { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(vp.width - Math.max(0, box.x - pad), box.width + pad * 2), height: Math.min(vp.height - Math.max(0, box.y - pad), box.height + pad * 2) };
    if (clip.width < 10 || clip.height < 10) return null;
    const read = () => el.evaluate((n, keys) => { const pick = (e) => { const s = getComputedStyle(e); return Object.fromEntries(keys.map((k) => [k, s[k]])); }; const kids = [...n.querySelectorAll('*')].slice(0, 12).map(pick); return { self: pick(n), kids }; }, STYLE_KEYS);
    const before = await read();
    await page.screenshot({ path: `${outDir}/raw/${id}-hov-${kind}-a.png`, clip });
    await el.hover({ timeout: 3000, force: true }); await sleep(900);
    const after = await read();
    await page.screenshot({ path: `${outDir}/raw/${id}-hov-${kind}-b.png`, clip });
    const changes = [];
    for (const k of STYLE_KEYS) if (before.self[k] !== after.self[k]) changes.push(`${k}: ${before.self[k]} -> ${after.self[k]}`);
    before.kids.forEach((b, i) => { for (const k of STYLE_KEYS) if (after.kids[i] && b[k] !== after.kids[i][k]) changes.push(`child ${k}: ${b[k]} -> ${after.kids[i][k]}`); });
    const label = await el.evaluate((n) => (n.innerText || n.getAttribute('aria-label') || n.querySelector('img')?.alt || '').replace(/\s+/g, ' ').trim().slice(0, 60));
    await page.mouse.move(2, 2); await sleep(300);
    return { kind, label, changes: [...new Set(changes)].slice(0, 12) };
  } catch (e) { return { kind, error: e.message.slice(0, 120) }; }
}

async function dismiss(page) {
  try { const b = page.locator('button, a').filter({ hasText: /^(accept|accept all|allow all|agree|i agree|got it|ok|okay|close)$/i }).first(); if (await b.isVisible({ timeout: 800 })) await b.click({ timeout: 1500 }); } catch {}
}
async function open(page, url) {
  const res = await page.goto(url, { timeout: 45000, waitUntil: 'domcontentloaded' });
  try { await page.waitForLoadState('networkidle', { timeout: 12000 }); } catch {}
  await sleep(2500); await dismiss(page); await sleep(500);
  return res ? res.status() : 0;
}

async function doSite(browser, c) {
  const f = { id: c.id, url: c.url, shots: [], hovers: [] };
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); page.setDefaultTimeout(8000);
  try {
    f.status = await open(page, c.url); f.finalUrl = page.url();
    await page.screenshot({ path: `${outDir}/raw/${c.id}-top.png` }); f.shots.push('top');
    f.facts = await page.evaluate(READ);
    const H = f.facts.pageHeight;
    for (const [name, y] of [['s1', 900], ['s2', 2000], ['end', H]]) {
      if (name !== 'end' && y > H - 600) continue;
      await page.evaluate((yy) => window.scrollTo(0, yy), y); await sleep(1600);
      await page.screenshot({ path: `${outDir}/raw/${c.id}-${name}.png` }); f.shots.push(name);
    }
    await page.evaluate(() => window.scrollTo(0, 0)); await sleep(800);
    const NAV = () => { const v = (e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.top < 200 && r.top >= 0; }; const h = document.querySelector('header,nav,[class*=nav i],[class*=header i]'); return [...(h || document).querySelectorAll('a')].find((a) => v(a) && (a.innerText || '').trim().length > 1) || null; };
    const BTN = () => { const v = (e) => { const r = e.getBoundingClientRect(); return r.width > 30 && r.height > 18 && r.height < 90 && r.top > 0 && r.top < 2400; }; return [...document.querySelectorAll('a,button')].find((e) => { const s = getComputedStyle(e); return v(e) && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0) && (e.innerText || '').trim().length > 1 && (e.innerText || '').trim().length < 40; }) || null; };
    const CARD = () => [...document.querySelectorAll('a')].find((a) => { const r = a.getBoundingClientRect(); return a.querySelector('img,video,picture') && r.width > 240 && r.height > 160 && r.width < 1400; }) || null;
    for (const [k, fn] of [['nav', NAV], ['btn', BTN], ['card', CARD]]) { const r = await hoverTest(page, c.id, k, fn); if (r) f.hovers.push(r); }
    await ctx.close();
    const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const mp = await m.newPage(); mp.setDefaultTimeout(8000);
    try { await open(mp, c.url); await mp.screenshot({ path: `${outDir}/raw/${c.id}-m.png` }); f.shots.push('m'); } catch (e) { f.mobileError = e.message.slice(0, 120); }
    await m.close();
  } catch (e) { f.error = e.message.split('\n')[0].slice(0, 200); try { await ctx.close(); } catch {} }
  return f;
}
async function doElement(browser, c) {
  const f = { id: c.id, url: c.url, shots: [], hovers: [] };
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); page.setDefaultTimeout(8000);
  try {
    f.status = await open(page, c.url); f.finalUrl = page.url(); await sleep(1000);
    await page.screenshot({ path: `${outDir}/raw/${c.id}-top.png` }); f.shots.push('top');
    f.facts = await page.evaluate(() => ({ title: document.title, description: document.querySelector('meta[name=description]')?.content || document.querySelector('meta[property="og:description"]')?.content || '', h1: (document.querySelector('h1')?.innerText || '').trim().slice(0, 120) }));
  } catch (e) { f.error = e.message.split('\n')[0].slice(0, 200); }
  await ctx.close(); return f;
}

const browser = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined, args: ['--autoplay-policy=no-user-gesture-required'] });
let n = 0; const queue = all.filter((c) => force || !existsSync(`${outDir}/facts/${c.id}.json`));
async function worker() {
  while (queue.length) {
    const c = queue.shift();
    const f = await Promise.race([(c.cls === 'site' ? doSite : doElement)(browser, c), sleep(170000).then(() => ({ id: c.id, url: c.url, shots: [], hovers: [], error: 'timed out after 170s' }))]);
    writeFileSync(`${outDir}/facts/${c.id}.json`, JSON.stringify(f, null, 1));
    console.log(`${++n}/${all.length} ${c.id} ${c.cls} ${f.error ? 'ERROR ' + f.error : 'ok ' + f.status + ' ' + f.shots.join(',')}`);
  }
}
await Promise.all(Array.from({ length: jobs }, worker));
await browser.close();
console.log('CAPTURE DONE');
