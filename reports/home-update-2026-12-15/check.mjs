// Gate checks for reports/home-update-2026-12-15/GATES.md. Serves the overlay (site/dev/home-update/overlay over site/)
// and the live site side by side on free ports, drives Chromium with Playwright and prints "<name> check passed" only
// when every assertion of that gate holds. Usage: node reports/home-update-2026-12-15/check.mjs <top|work|cats|about|footer|lines|weights|health>
import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const repo = resolve(new URL('../..', import.meta.url).pathname);
const site = join(repo, 'site'), overlay = join(site, 'dev/home-update/overlay');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp4': 'video/mp4' };
function serve(roots) {
  return new Promise((ok) => {
    const s = createServer((q, r) => {
      const url = decodeURIComponent(new URL(q.url, 'http://x').pathname);
      for (const root of roots) {
        let p = resolve(join(root, normalize(url)));
        if (!p.startsWith(root)) continue;
        try { if (statSync(p).isDirectory()) p = join(p, 'index.html'); if (statSync(p).isFile()) { r.writeHead(200, { 'content-type': TYPES[extname(p).toLowerCase()] || 'application/octet-stream' }).end(readFileSync(p)); return; } } catch {}
      }
      r.writeHead(404).end();
    }).listen(0, '127.0.0.1', () => ok({ s, url: `http://127.0.0.1:${s.address().port}` }));
  });
}

const fails = [];
const near = (a, b, tol, what) => { if (!(Math.abs(a - b) <= tol)) fails.push(`${what}: ${a} (want ${b} +-${tol})`); };
const must = (cond, what) => { if (!cond) fails.push(what); };

const which = process.argv[2];
if (!existsSync(overlay)) { console.log('no overlay'); process.exit(1); }
const O = await serve([overlay, site]);
const L = await serve([site]);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = async (w = 1440, h = 900, opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  p._errors = []; p._failed = [];
  p.on('pageerror', (e) => p._errors.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error') p._errors.push(m.text()); });
  p.on('requestfailed', (r) => p._failed.push(r.url()));
  p.on('response', (r) => { if (r.status() >= 400) p._failed.push(`${r.status()} ${r.url()}`); });
  await p.goto((opts.base || O.url) + (opts.path || '/'), { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  return p;
};
const scrollTo = (p, y) => p.evaluate((y) => { const l = window.__hm && window.__hm.lenis; l ? l.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }, y);

try {
  if (which === 'top') {
    const p = await page();
    const r = await p.evaluate(() => {
      const links = [...document.querySelectorAll('.navbar-mvp .navbar__links a')];
      const cs = links.map((a) => getComputedStyle(a));
      const rects = links.map((a) => a.getBoundingClientRect());
      const img = document.querySelector('.hero-ph__art'), hero = document.querySelector('.hero-ph');
      const ir = img.getBoundingClientRect();
      return { text: links.map((a) => a.textContent.trim()), tt: cs.map((c) => c.textTransform), fw: cs.map((c) => c.fontWeight), fs: cs.map((c) => c.fontSize),
        right: rects[2].right, gaps: [rects[1].left - rects[0].right, rects[2].left - rects[1].right], arrow: !!links[2].querySelector('img'),
        heroH: hero.getBoundingClientRect().height, img: [ir.left, ir.top + scrollY, ir.width, ir.height], loaded: img.naturalWidth > 0 };
    });
    must(JSON.stringify(r.text) === '["wrk","abt","cntct"]', 'nav labels ' + r.text);
    must(r.tt.every((t) => t === 'uppercase'), 'nav capitals');
    must(r.fw.every((w) => w === '700') && r.fs.every((s) => s === '14px'), 'nav Bold 14 ' + r.fw + r.fs);
    near(r.right, 1400, 1, 'nav right edge'); r.gaps.forEach((g, i) => near(g, 32, 1, 'nav gap ' + i)); must(r.arrow, 'CNTCT arrow');
    near(r.heroH, 710, 1, 'hero height');
    near(r.img[0], 189.297, 1, 'hero art x'); near(r.img[1], 237.72, 1, 'hero art y'); near(r.img[2], 1047.793, 1, 'hero art w'); near(r.img[3], 345.488, 1.5, 'hero art h');
    must(r.loaded, 'hero art loaded');
  }

  if (which === 'work') {
    const p = await page();
    await scrollTo(p, 700); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => {
      const s = getComputedStyle(document.querySelector('.wg'));
      const cards = [...document.querySelectorAll('.wg-card')].map((c) => {
        const n = c.querySelector('.wg-card__name'), k = c.querySelector('.wg-card__kind');
        return { fw: [getComputedStyle(n).fontWeight, getComputedStyle(k).fontWeight], pitch: k.getBoundingClientRect().top - n.getBoundingClientRect().top,
          device: !!c.querySelector('.wg-card__media.has-device canvas'), ph: getComputedStyle(c.querySelector('.wg-card__ph')).visibility };
      });
      return { pt: s.paddingTop, pb: s.paddingBottom, cards };
    });
    near(parseFloat(r.pt), 106, 0.5, 'space above WRK'); near(parseFloat(r.pb), 106, 0.5, 'space under cards');
    r.cards.forEach((c, i) => { must(c.fw.every((w) => w === '500'), `card ${i} weights ${c.fw}`); near(c.pitch, 22, 1, `card ${i} name to second line`); });
    must(r.cards[0].device && r.cards[2].device, 'laptop and phone canvases');
    must(!r.cards[1].device && r.cards[1].ph === 'visible', 'design system square');
    // the device canvases have drawn something
    for (const i of [0, 2]) {
      const buf = await p.locator('.wg-card').nth(i).locator('.wg-card__media').screenshot();
      const { PNG } = await import('pngjs').catch(() => ({ PNG: null }));
      if (PNG) { const png = PNG.sync.read(buf); let lit = 0; for (let j = 0; j < png.data.length; j += 4) if (png.data[j] + png.data[j + 1] + png.data[j + 2] > 120) lit++; must(lit > 2000, `device ${i} drawn (${lit} lit px)`); }
      else {
        // No PNG decoder in node_modules: count the lit pixels with Python's Pillow instead.
        const { execFileSync } = await import('node:child_process');
        const lit = +execFileSync('python3', ['-I', '-c', 'import sys,io\nfrom PIL import Image\nim=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("L")\nprint(sum(1 for v in im.getdata() if v>40))'], { input: buf }).toString();
        must(lit > 2000, `device ${i} drawn (${lit} lit px)`);
      }
    }
  }

  if (which === 'cats') {
    const p = await page();
    const r = await p.evaluate(async () => {
      const band = document.querySelector('.cats'), track = band.querySelector('.cats__track');
      const sets = [...band.querySelectorAll('.cats__set')];
      const cats = [...band.querySelectorAll('.cat')];
      const pics = cats.map((c) => c.querySelector('.cat__pic-a') ? 'a' : 'b');
      const tf = cats.slice(0, 12).map((c) => getComputedStyle(c.querySelector('.cat__pic')).transform);
      const m0 = new DOMMatrix(getComputedStyle(track).transform).m41;
      await new Promise((r) => setTimeout(r, 700));
      const m1 = new DOMMatrix(getComputedStyle(track).transform).m41;
      const prev = band.previousElementSibling;
      return { h: band.getBoundingClientRect().height, line: getComputedStyle(band).borderTopColor, n: cats.length, sets: sets.length,
        same: sets[0].innerHTML === sets[1].innerHTML, pics, distinct: new Set(tf).size, moved: m1 - m0, anim: getComputedStyle(track).animationName,
        loaded: cats.every((c) => c.querySelector('img').naturalWidth > 0), afterWork: prev && prev.classList.contains('wg') || (prev && prev.matches('section.wg')),
        setW: sets[0].getBoundingClientRect().width, trackW: track.getBoundingClientRect().width };
    });
    near(r.h, 76.714, 1, 'band height'); must(r.line === 'rgb(40, 40, 43)', 'band line ' + r.line);
    must(r.n === 24 && r.sets === 2 && r.same, 'two identical sets of 12');
    must(r.pics.every((x, i) => x === (i % 2 ? 'b' : 'a')), 'alternating cats ' + r.pics.join(''));
    must(r.distinct >= 6, 'turns per head ' + r.distinct); must(r.loaded, 'cat pictures loaded');
    must(r.moved < -5, 'band moves ' + r.moved); must(r.anim === 'cats-run', 'marquee animation');
    near(r.trackW, 2 * r.setW, 1, 'seamless loop (track is two sets)');
    must(r.afterWork, 'band follows the work section');
    const q = await page(1440, 900, { reduced: true });
    const still = await q.evaluate(async () => { const t = document.querySelector('.cats__track'); const a = getComputedStyle(t).transform; await new Promise((r) => setTimeout(r, 500)); return [a, getComputedStyle(t).transform]; });
    must(still[0] === still[1] && (still[0] === 'none' || new DOMMatrix(still[0]).m41 === 0), 'still with reduced motion ' + still);
  }

  if (which === 'about' || which === 'footer') {
    const p = await page();
    const info = await p.evaluate(() => { const s = document.querySelector('.ab'); return { top: s.getBoundingClientRect().top + scrollY, range: parseFloat(getComputedStyle(s).getPropertyValue('--ab-range')) }; });
    const at = async (f) => { await scrollTo(p, info.top + f * info.range); await p.waitForTimeout(250); return p.evaluate(() => {
      const q = (s) => document.querySelector(s).getBoundingClientRect();
      const fade = getComputedStyle(document.querySelector('.ab__lead')).opacity;
      return { label: q('.ab__label'), panel: q('.ab__panel'), end: q('.ab__end'), row: q('.ab__row'), footer: q('.ab__end .footer'), fade: +fade,
        pin: getComputedStyle(document.querySelector('.ab__pin')).position };
    }); };
    const a0 = await at(0), a5 = await at(0.55), a1 = await at(1);
    if (which === 'about') {
      near(a0.label.width, 117, 1, 'DSGNR column'); near(a0.panel.width, 1283, 1, 'open panel'); near(a0.end.width, 40, 1, 'next panel strip');
      const copy = await p.evaluate(() => ({ lead: document.querySelector('.ab__lead').textContent, badges: document.querySelectorAll('.ab__badge').length, pic: document.querySelector('.ab__pic img').naturalWidth, word: document.querySelector('.ab__label-word').naturalWidth }));
      must(/two steps ahead/.test(copy.lead) && copy.badges === 9 && copy.pic > 0 && copy.word > 0, 'panel content ' + JSON.stringify(copy));
      must(a0.pin === 'sticky', 'pinned');
      must(a5.panel.width > 50 && a5.panel.width < 1233 && a5.fade > 0 && a5.fade < 1, `mid state panel ${a5.panel.width} fade ${a5.fade}`);
      near(a1.panel.width, 0, 0.5, 'closed panel'); near(a1.end.left, 117, 1, 'footer panel starts after the column'); near(a1.end.right, 1440, 1, 'footer panel to the right edge');
      near(a1.row.top, a0.row.top, 0.5, 'row stays pinned');
      // same frame as Lenis: during a smooth scroll every frame's panel width matches the scroll position of that frame
      await scrollTo(p, info.top);
      await p.waitForTimeout(300);
      const drift = await p.evaluate(async (info) => {
        const l = window.__hm && window.__hm.lenis; if (!l) return -1;
        const s = document.querySelector('.ab'), panel = s.querySelector('.ab__panel');
        const open = 1283 * (document.documentElement.clientWidth / 1440);
        let worst = 0, frames = 0;
        l.scrollTo(info.top + info.range, { duration: 1.2 });
        await new Promise((done) => { const tick = () => { const pr = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / info.range)); const t = Math.min(1, Math.max(0, (pr * 11 - 3) / 8)); worst = Math.max(worst, Math.abs(parseFloat(panel.style.width) - open * (1 - t))); if (++frames < 70) requestAnimationFrame(tick); else done(); }; requestAnimationFrame(tick); });
        return worst;
      }, info);
      must(drift >= 0 && drift < 2, 'panel follows Lenis in the same frame, worst ' + drift);
    } else {
      near(a1.footer.height, a1.row.height, 1, 'footer is the row height');
      const f = await p.evaluate(() => {
        const q = (s) => document.querySelector(s).getBoundingClientRect();
        const row = q('.ab__row');
        return { topBlock: q('.ab__end .footer__top').top - row.top, bottomRow: q('.ab__end .footer__bottom').bottom, word: q('.ab__end .footer__wordmark').top, rowBottom: row.bottom,
          nav: [...document.querySelectorAll('.ab__end .footer__nav li:not([hidden]) a')].map((a) => a.textContent.trim()),
          meta: getComputedStyle(document.querySelector('.ab__end .footer__meta')).fontSize, metaTrack: getComputedStyle(document.querySelector('.ab__end .footer__meta')).letterSpacing,
          gapMid: q('.ab__end .footer__bottom').top - q('.ab__end .footer__top').bottom };
      });
      must(f.topBlock < 60, 'top block at the top ' + f.topBlock);
      must(f.bottomRow < f.word && f.word - f.bottomRow < 30, `bottom row sits on the wordmark (${f.bottomRow} / ${f.word})`);
      must(f.word < f.rowBottom, 'wordmark shows above the bottom');
      must(f.gapMid > 100, 'space between top and bottom ' + f.gapMid);
      must(JSON.stringify(f.nav) === '["About","Selected works"]', 'footer links ' + f.nav);
      must(f.meta === '12px', 'bottom row Label/12 C ' + f.meta);
      // a second screen size keeps the footer at the row height
      const q2 = await page(1280, 720);
      const i2 = await q2.evaluate(() => { const s = document.querySelector('.ab'); return { top: s.getBoundingClientRect().top + scrollY, range: parseFloat(getComputedStyle(s).getPropertyValue('--ab-range')) }; });
      await scrollTo(q2, i2.top + i2.range); await q2.waitForTimeout(250);
      const h2 = await q2.evaluate(() => [document.querySelector('.ab__end .footer').getBoundingClientRect().height, document.querySelector('.ab__row').getBoundingClientRect().height, document.querySelector('.ab__end .footer__bottom').getBoundingClientRect().top - document.querySelector('.ab__end .footer__top').getBoundingClientRect().bottom]);
      near(h2[0], h2[1], 1, 'footer is the row height at 1280 by 720'); must(h2[2] > 20, 'top and bottom clear at 1280 by 720 ' + h2[2]);
    }
  }

  if (which === 'lines') {
    const p = await page();
    const r = await p.evaluate(() => {
      const c = (s, prop) => getComputedStyle(document.querySelector(s))[prop];
      return { wgTitle: c('.wg__title', 'borderTopColor'), grid: c('.wg__grid', 'borderTopColor'), gridB: c('.wg__grid', 'borderBottomColor'), gridR: c('.wg__grid', 'borderRightColor'),
        li: getComputedStyle(document.querySelectorAll('.wg__grid > li')[1]).borderLeftColor, cats: c('.cats', 'borderTopColor'),
        row: c('.ab__row', 'boxShadow'), label: c('.ab__label', 'boxShadow'), panel: c('.ab__panel', 'boxShadow'), foot: c('.ab__end .footer', 'boxShadow') };
    });
    const want = 'rgb(40, 40, 43)';
    for (const k of ['wgTitle', 'grid', 'gridB', 'gridR', 'li', 'cats']) must(r[k] === want, `${k} ${r[k]}`);
    for (const k of ['row', 'label', 'panel', 'foot']) must(r[k].includes(want) && !r[k].includes('rgb(29, 29, 33)'), `${k} ${r[k]}`);
  }

  if (which === 'weights') {
    const scan = async (base, path) => {
      const p = await page(1440, 900, { base, path });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
      return p.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('body *')) {
          if (!['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
            const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
            if (cs.display === 'none' || cs.visibility === 'hidden' || r.width === 0 || /Plex Mono/i.test(cs.fontFamily) || el.closest('[hidden], .visually-hidden')) continue;
            if (cs.fontWeight === '400') out.push(el.tagName + '.' + el.className + ': ' + el.textContent.trim().slice(0, 30));
          }
        }
        return out;
      });
    };
    const pages = ['/', '/haven/', '/mondai/framework/', '/mondai/'];
    let control = 0;
    for (const path of pages) {
      const got = await scan(O.url, path);
      if (got.length) fails.push(`${path}: ${got.length} at 400, e.g. ${got.slice(0, 3).join(' | ')}`);
      control += (await scan(L.url, path)).length;
    }
    must(control > 0, 'control: the live site should show text at 400');
    if (!fails.length) console.log(`control found ${control} texts at 400 on the live site`);
  }

  if (which === 'health') {
    for (const w of [390, 768, 1024, 1280, 1440, 1920]) {
      const p = await page(w, 900);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
      await p.waitForTimeout(400);
      const r = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
        pin: getComputedStyle(document.querySelector('.ab__pin')).position,
        stacked: document.querySelector('.ab__end .footer').getBoundingClientRect().top >= document.querySelector('.ab__panel').getBoundingClientRect().bottom - 1 }));
      must(r.sw <= r.cw, `${w}: sideways scroll ${r.sw} > ${r.cw}`);
      must(!p._errors.length, `${w}: console ${p._errors.slice(0, 2).join(' | ')}`);
      must(!p._failed.length, `${w}: failed ${p._failed.slice(0, 3).join(' | ')}`);
      if (w < 1200) must(r.pin === 'static' && r.stacked, `${w}: About stacks with the footer under it`);
    }
  }
} finally {
  await browser.close(); O.s.close(); L.s.close();
}
if (!['top', 'work', 'cats', 'about', 'footer', 'lines', 'weights', 'health'].includes(which)) { console.log('unknown check'); process.exit(1); }
if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
console.log(`${which} check passed`);
