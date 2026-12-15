// Checks for the work section on the home page (GATES.md beside this file). Serves site/ on a local port, drives the
// home page in Chromium and prints "<mode> check passed" only when every assertion holds.
// While the work is staged in site/dev/work-section/overlay/ (before his yes moved it into site/), files there are
// served in place of site/'s; once moved, the overlay is gone and site/ is checked as it ships.
// Modes: figma devices clock cursor lazy reduced touch responsive strip
import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, normalize, resolve } from 'node:path';

const MODES = ['figma', 'devices', 'clock', 'cursor', 'lazy', 'reduced', 'touch', 'responsive', 'strip'];
const mode = process.argv[2];
if (!MODES.includes(mode)) { console.log(`FAILED\n- no check called ${mode}`); process.exit(1); }
const repo = resolve(new URL('../..', import.meta.url).pathname);
const site = join(repo, 'site'), overlay = join(site, 'dev/work-section/overlay');
const roots = existsSync(overlay) ? [overlay, site] : [site];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp4': 'video/mp4' };
const file = (url) => {
  for (const root of roots) {
    let p = resolve(join(root, normalize(decodeURIComponent(url))));
    if (!p.startsWith(root)) continue;
    try { if (statSync(p).isDirectory()) p = join(p, 'index.html'); if (statSync(p).isFile()) return p; } catch {}
  }
  return null;
};
const requests = [];
const server = createServer((q, r) => {
  const path = new URL(q.url, 'http://x').pathname; requests.push(path);
  const p = file(path);
  if (!p) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'content-type': TYPES[extname(p).toLowerCase()] || 'application/octet-stream' }).end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const fails = [], errs = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

async function home(opts = {}, { wait = true, noGL = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...opts });
  if (noGL) await ctx.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : get.call(this, t, ...a); };
  });
  const p = await ctx.newPage();
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  if (wait) await drawn(p);
  return p;
}
const drawn = (p) => p.waitForFunction(() => (window.__workDevices || []).length === 2 && window.__workDevices.every((d) => d.ready && d.screenIs), null, { timeout: 60000 }).then(() => p.waitForTimeout(400));
// scroll a card fully into view, then return its centre (or a point 60 px under its top)
async function at(p, n, top = false) {
  return p.evaluate(({ n, top }) => {
    const c = document.querySelector(`.wg-card[data-card=${n}]`);
    const r0 = c.getBoundingClientRect(); if (r0.top < 0 || r0.bottom > innerHeight) { (window.__hm?.lenis?.stop?.()); scrollTo(0, r0.top + scrollY - 120); }
    const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: top ? r.top + 60 : r.top + r.height / 2 };
  }, { n, top });
}

try {
  if (mode === 'figma') {
    // at the starting values, no reset (his call 14 Dec: exactly the frame); the devices have started, so the two device
    // cards' squares are the hidden anchors and the Design system square is the frame's
    const p = await home();
    const g = await p.evaluate(() => {
      const s = document.querySelector('section#work'), T0 = s.getBoundingClientRect().top, cs0 = getComputedStyle(s);
      const r = (e) => { const b = e.getBoundingClientRect(); return { x: b.left, y: b.top - T0, w: b.width, h: b.height }; };
      const t = s.querySelector('.wg__title'), cs = getComputedStyle(t);
      return { pad: [parseFloat(cs0.paddingTop), parseFloat(cs0.paddingBottom)], cls: s.className, ids: document.querySelectorAll('#work').length, title: r(t), word: t.textContent, label: t.getAttribute('aria-label'), tsize: cs.fontSize, tcol: cs.color,
        cards: [...s.querySelectorAll('.wg-card')].map((c) => ({ card: r(c), name: r(c.querySelector('.wg-card__name')), kind: r(c.querySelector('.wg-card__kind')), ph: r(c.querySelector('.wg-card__ph')), tags: r(c.querySelector('.wg-card__tags > span')), tagsBox: r(c.querySelector('.wg-card__tags')), arrow: r(c.querySelector('.wg-card__arrow')),
          ink: [getComputedStyle(c).backgroundColor, getComputedStyle(c.querySelector('.wg-card__name')).color, getComputedStyle(c.querySelector('.wg-card__kind')).color, getComputedStyle(c.querySelector('.wg-card__ph')).backgroundColor, getComputedStyle(c.querySelector('.wg-sep')).color, getComputedStyle(c.querySelector('.wg-card__tags')).color],
          phVis: getComputedStyle(c.querySelector('.wg-card__ph')).visibility, text: c.querySelector('.wg-card__kind').firstChild.textContent, name1: c.querySelector('.wg-card__name').textContent, href: c.getAttribute('href') })) };
    });
    const near = (a, b, what) => ok(Math.abs(a - b) <= 2, `${what}: ${a.toFixed(1)} against Figma ${b}`);
    ok(g.ids === 1 && g.cls === 'wg', `section#work: ${g.ids} found, class ${g.cls}`);
    near(g.pad[0], 111.5, 'space above'); near(g.pad[1], 136.5, 'space below');
    near(g.title.y, 111.5, 'title top'); near(g.title.h, 176, 'title band height');
    const T = 111.5 + 176, kinds = ['Framework', 'Design system', 'LGBTQIA + teen app'], names = ['Mondai', 'Mondai', 'Haven'], hrefs = ['/mondai/framework/', null, '/haven/'];
    g.cards.forEach((c, i) => {
      near(c.card.x, 480 * i, `card ${i + 1} left`); near(c.card.w, 480, `card ${i + 1} width`); near(c.card.h, 507, `card ${i + 1} height`);
      near(c.name.y, T + 41, `card ${i + 1} name top`); near(c.kind.y, T + 41 + 22, `card ${i + 1} second line top`);
      if (i === 1) { near(c.ph.y, T + 41 + 131.86, 'design system square top'); near(c.ph.w, 187.28, 'design system square size'); ok(c.phVis === 'visible', 'design system square hidden'); }
      else { near(c.ph.w, 187.28 * 1.16, `card ${i + 1} anchor size`); near(c.ph.y + c.ph.h / 2, T + 41 + 131.86 + 187.28 / 2 + 23, `card ${i + 1} anchor centre (23 lower)`); ok(c.phVis === 'hidden', `card ${i + 1} anchor shows`); }
      near(c.ph.x + c.ph.w / 2, 480 * i + 240, `card ${i + 1} square centre`);
      near(c.tags.y, T + 41 + 415, `card ${i + 1} tags top`); near(c.arrow.w, 12, `card ${i + 1} arrow size`);
      near(c.arrow.x + c.arrow.w, 480 * i + 40 + 397, `card ${i + 1} arrow right edge`); near(c.tagsBox.x + c.tagsBox.w / 2, 480 * i + 240, `card ${i + 1} tags centre`);
      ok(c.text === kinds[i] && c.name1 === names[i], `card ${i + 1} reads "${c.name1} / ${c.text}"`);
      ok(c.href === hrefs[i], `card ${i + 1} links to ${c.href}`);
      ok(JSON.stringify(c.ink) === JSON.stringify(['rgb(4, 4, 5)', 'rgb(255, 255, 255)', 'rgb(255, 255, 255)', 'rgb(242, 241, 248)', 'rgb(40, 40, 43)', 'rgb(255, 255, 255)']), `card ${i + 1} colours (ground, headings, square, bars, tags) ${c.ink}`);
    });
    ok(g.word === 'WRK' && g.label === 'Work', `title reads "${g.word}" (${g.label})`);
    ok(g.tsize === '164px' && g.tcol === 'rgb(242, 241, 248)', `title ${g.tsize} ${g.tcol}`);
    console.log(JSON.stringify({ title: g.title, card1: g.cards[0].card, ink: g.cards[0].ink }));
  }

  if (mode === 'devices') {
    const p = await home();
    await p.mouse.move(700, 5);
    const out = [];
    for (const n of ['framework', 'haven', 'design-system']) {
      await at(p, n); await p.waitForTimeout(500);
      const info = await p.evaluate((n) => {
        const c = document.querySelector(`.wg-card[data-card=${n}]`), m = c.querySelector('.wg-card__media'), ph = c.querySelector('.wg-card__ph');
        const mr = m.getBoundingClientRect(), pr = ph.getBoundingClientRect(), side = parseFloat(getComputedStyle(ph).width);
        const d = (window.__workDevices || []).find((x) => x.card === c);
        return { media: { x: mr.left, y: mr.top, width: mr.width, height: mr.height }, sqBottom: (pr.top + pr.bottom) / 2 + side / 2, side, canvas: !!m.querySelector('canvas'), drawnCls: m.classList.contains('has-device'), phVis: getComputedStyle(ph).visibility, screen: d && d.screenIs, kind: d && d.kind };
      }, n);
      if (n === 'design-system') { ok(!info.canvas && info.phVis === 'visible', `design system square: canvas ${info.canvas}, square ${info.phVis}`); out.push([n, info.phVis]); continue; }
      ok(info.canvas && info.drawnCls && info.phVis === 'hidden', `${n}: canvas ${info.canvas}, drawn ${info.drawnCls}, square ${info.phVis}`);
      ok(info.screen === 'his', `${n}: screen is ${info.screen}, not his picture`);
      // the drawn device, read from a screenshot of the media: rows that differ from the card's ground
      const png = await p.screenshot({ clip: info.media });
      const limit = Math.round(info.sqBottom - info.media.y + 6); // the tag row's glyphs reach into the media's last rows
      const rows = await p.evaluate(async ({ b64, limit }) => {
        const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
        const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
        const px = g.getImageData(0, 0, cv.width, cv.height).data, bg = [4, 4, 5]; let top = -1, bottom = -1, count = 0;
        for (let y = 0; y < Math.min(cv.height, limit); y++) { let hit = 0; for (let x = 0; x < cv.width; x++) { const i = (y * cv.width + x) * 4; if (Math.abs(px[i] - bg[0]) + Math.abs(px[i + 1] - bg[1]) + Math.abs(px[i + 2] - bg[2]) > 12) hit++; }
          if (hit >= 3) { if (top < 0) top = y; bottom = y; } count += hit; }
        return { top, bottom, count, w: cv.width };
      }, { b64: png.toString('base64'), limit });
      ok(rows.count > 2000, `${n}: only ${rows.count} drawn pixels`);
      // his values: a device smaller than the square rises 16 percent of the room left in it, then its own height
      // (laptop 12 px; phone 21 px since his 15 Dec Send back)
      const own = n === 'haven' ? 21 : 12;
      const drawnH = rows.bottom - rows.top + 1, rise = 0.16 * Math.max(0, info.side - drawnH);
      const want = info.sqBottom - info.media.y - rise - own, got = rows.bottom + 1;
      ok(Math.abs(got - want) <= 2, `${n}: drawn bottom ${got.toFixed(1)} against ${want.toFixed(1)} (square bottom less rise ${rise.toFixed(1)} and ${own})`);
      out.push([n, info.kind, info.screen, rows.count, +got.toFixed(1), +want.toFixed(1)]);
    }
    console.log(JSON.stringify(out));
  }

  if (mode === 'clock') {
    const p = await home();
    const read = (n) => p.evaluate((n) => { const c = document.querySelector(`.wg-card[data-card=${n}]`), d = window.__workDevices.find((x) => x.card === c);
      return { bg: (getComputedStyle(c).backgroundColor.match(/[\d.]+/g) || []).slice(0, 3).map(Number).reduce((a, b) => a + b, 0), h: d.h }; }, n);
    const ms = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.wg')).getPropertyValue('--wg-fade')));
    ok(ms === 668, `hover timing ${ms}`);
    const log = [];
    for (const n of ['haven', 'framework']) {
      const c = await at(p, n, true), outPt = { x: c.x, y: 5 };
      await p.mouse.move(outPt.x, outPt.y); await p.waitForTimeout(ms + 600);
      const rest = await read(n); await p.mouse.move(c.x, c.y); await p.waitForTimeout(ms + 600);
      const full = await read(n);
      ok(full.h > 0.999 && rest.h < 0.001, `${n}: hover progress did not run 0 to 1 (${rest.h}, ${full.h})`);
      for (const [dir, to] of [['in', c], ['out', outPt]]) {
        if (dir === 'in') { await p.mouse.move(outPt.x, outPt.y); await p.waitForTimeout(ms + 600); }
        await p.mouse.move(to.x, to.y);
        for (const w of [ms * 0.15, ms * 0.12, ms * 0.1]) {
          await p.waitForTimeout(w);
          const v = await read(n), colour = (v.bg - rest.bg) / (full.bg - rest.bg), diff = Math.abs(colour - v.h);
          log.push([n, dir, +colour.toFixed(3), +v.h.toFixed(3)]);
          ok(diff <= 0.08, `${n} ${dir}: card colour at ${(colour * 100).toFixed(0)}%, device at ${(v.h * 100).toFixed(0)}%`);
        }
      }
    }
    ok(log.some(([, , c]) => c > 0.1 && c < 0.9), 'never caught the move in the middle: ' + JSON.stringify(log));
    console.log(JSON.stringify(log));
  }

  if (mode === 'cursor') {
    const p = await home();
    const want = { framework: 'View case study', 'design-system': 'Coming soon', haven: 'View case study' }, seen = [];
    const c0 = await at(p, 'design-system'); await p.mouse.move(c0.x, 5);
    for (const n of ['framework', 'design-system', 'haven', 'design-system', 'framework', 'haven', 'framework']) {
      const c = await p.evaluate((n) => { const r = document.querySelector(`.wg-card[data-card=${n}]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, n);
      await p.mouse.move(c.x, c.y, { steps: 12 }); await p.waitForTimeout(150);
      const r = await p.evaluate(() => { const c = document.querySelector('.site-cursor'); return c && { state: c.dataset.state, label: c.querySelector('.site-cursor__label').textContent.trim() }; });
      seen.push([n, r && r.label]);
      ok(r && r.state === 'pill' && r.label === want[n], `${n}: cursor ${JSON.stringify(r)}`);
    }
    console.log(JSON.stringify(seen));
  }

  if (mode === 'lazy') {
    // land on the footer (#contact) in a short window: the section is more than a screen above, so nothing of the
    // devices loads until a scroll brings it near
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 400 } });
    const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push(String(e)));
    requests.length = 0;
    await p.goto(base + '/#contact', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
    const heavy = (r) => /three-0\.170|work-devices|\/assets\/work\//.test(r);
    const before = requests.filter(heavy), gap = await p.evaluate(() => { const r = document.querySelector('#work').getBoundingClientRect(); return Math.max(r.top - innerHeight, -r.bottom); });
    ok(gap > 400, `section only ${gap} px off the screen; the check needs it further`);
    ok(before.length === 0, 'loaded before the section neared: ' + before.join(', '));
    await p.evaluate(() => { window.__hm?.lenis?.stop?.(); scrollTo(0, document.querySelector('#work').getBoundingClientRect().top + scrollY - 200); });
    await drawn(p);
    const after = requests.filter(heavy);
    ok(['/vendor/three-0.170/three.module.min.js', '/assets/work/laptop.glb', '/assets/work/phone.glb'].every((u) => after.includes(u)), 'not loaded once near: ' + after.join(', '));
    // no WebGL: nothing requested, squares stay, the same layout
    const withGL = await (await home({}, { wait: true })).evaluate(() => [...document.querySelectorAll('.wg-card')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.top + scrollY), Math.round(r.height)]; }));
    requests.length = 0;
    const q = await home({}, { wait: false, noGL: true });
    await q.evaluate(() => scrollTo(0, document.querySelector('#work').getBoundingClientRect().top + scrollY - 100)); await q.waitForTimeout(1500);
    const none = requests.filter(heavy).filter((u) => !/work-grid/.test(u));
    ok(none.length === 0, 'without WebGL it still loaded ' + none.join(', '));
    const noGL = await q.evaluate(() => ({ cards: [...document.querySelectorAll('.wg-card')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.top + scrollY), Math.round(r.height)]; }),
      squares: [...document.querySelectorAll('.wg-card__ph')].map((e) => getComputedStyle(e).visibility), canvases: document.querySelectorAll('.wg canvas').length }));
    ok(noGL.squares.every((v) => v === 'visible') && noGL.canvases === 0, 'without WebGL: ' + JSON.stringify(noGL));
    ok(JSON.stringify(noGL.cards) === JSON.stringify(withGL), `layout differs without WebGL: ${JSON.stringify(noGL.cards)} against ${JSON.stringify(withGL)}`);
    console.log(JSON.stringify({ gap, before: before.length, after, noGL }));
  }

  if (mode === 'reduced') {
    const p = await home({ reducedMotion: 'reduce' });
    const out = [];
    for (const n of ['framework', 'haven']) {
      const c = await at(p, n); await p.mouse.move(c.x, 5); await p.waitForTimeout(200);
      await p.mouse.move(c.x, c.y, { steps: 5 }); await p.waitForTimeout(1200);
      const r = await p.evaluate((n) => { const c = document.querySelector(`.wg-card[data-card=${n}]`), d = window.__workDevices.find((x) => x.card === c); return { h: d.h, scale: d.pivot.scale.x, hover: c.classList.contains('is-hover'), drawn: c.querySelector('.wg-card__media').classList.contains('has-device') && d.ready }; }, n);
      ok(r.h === 0 && r.scale === 1 && r.drawn, `${n} with reduced motion: ${JSON.stringify(r)}`);
      out.push([n, r]);
    }
    console.log(JSON.stringify(out));
  }

  if (mode === 'touch') {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push(String(e)));
    const out = [];
    for (const [n, to] of [['framework', '/mondai/framework/'], ['haven', '/haven/']]) {
      await p.goto(base + '/', { waitUntil: 'networkidle' });
      const c = await at(p, n); await p.waitForTimeout(300);
      await Promise.all([p.waitForURL(base + to, { timeout: 15000 }).catch(() => {}), p.touchscreen.tap(c.x, c.y)]);
      const url = p.url().replace(base, '');
      ok(url === to, `${n}: tap went to ${url}`);
      out.push([n, url]);
    }
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    const c = await at(p, 'design-system'); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(400);
    const ds = await p.evaluate(() => { const c = document.querySelector('.wg-card[data-card=design-system]'); return { tag: c.tagName, href: c.getAttribute('href'), link: !!c.closest('a'), url: location.pathname, hovered: document.querySelectorAll('.wg-card.is-hover').length }; });
    ok(ds.tag === 'DIV' && !ds.href && !ds.link && ds.url === '/', 'design system card: ' + JSON.stringify(ds));
    ok(ds.hovered === 0, `${ds.hovered} cards took the hover state on touch`);
    console.log(JSON.stringify({ out, ds }));
  }

  if (mode === 'responsive') {
    const p = await home({}, { wait: false });
    const sizes = {};
    for (const w of [2560, 1920, 1680, 1440, 1366, 1280, 1200, 1100, 1024, 1000, 900, 820, 768, 767, 600, 430, 390, 360, 320]) {
      await p.setViewportSize({ width: w, height: 1000 }); await p.waitForTimeout(250);
      const r = await p.evaluate(() => {
        const out = { sx: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, bad: [] };
        for (const c of document.querySelectorAll('.wg-card')) {
          const cb = c.getBoundingClientRect(), pad = parseFloat(getComputedStyle(c).paddingLeft);
          const q = (s) => c.querySelector(s).getBoundingClientRect();
          const head = q('.wg-card__head'), kind = q('.wg-card__kind'), ph = q('.wg-card__ph'), tagsEl = c.querySelector('.wg-card__tags');
          const tags = [...tagsEl.children].filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.getBoundingClientRect());
          const rg = document.createRange(); rg.selectNodeContents(c.querySelector('.wg-card__kind'));
          const inside = (b) => b.left >= cb.left + pad - 1 && b.right <= cb.right - pad + 1 && b.top >= cb.top - 1 && b.bottom <= cb.bottom + 1;
          if (![head, ph, ...tags].every(inside) || rg.getBoundingClientRect().right > cb.right - pad + 1) out.bad.push(c.dataset.card + ' spills');
          if (!(kind.bottom <= ph.top && ph.bottom <= Math.min(...tags.map((t) => t.top)))) out.bad.push(c.dataset.card + ' out of order');
          const row = getComputedStyle(tagsEl).flexDirection === 'row';
          if (row && new Set(tags.map((t) => Math.round(t.top / 4))).size > 2) out.bad.push(c.dataset.card + ' tag row wraps');
        }
        const c = document.querySelector('.wg-card');
        out.head = parseFloat(getComputedStyle(c.querySelector('.wg-card__kind')).fontSize);
        out.title = parseFloat(getComputedStyle(document.querySelector('.wg__title')).fontSize);
        return out;
      });
      sizes[w] = r;
      ok(r.sx <= r.cw, `${w}: page ${r.sx} wide in ${r.cw}, spills sideways`);
      ok(!r.bad.length, `${w}: ${r.bad.join(', ')}`);
    }
    ok(sizes[1920].head > sizes[1440].head && sizes[1440].head > sizes[1200].head, 'heading size does not follow the window');
    ok(sizes[1920].title > sizes[1440].title && sizes[1440].title > sizes[1200].title, 'title size does not follow the window');
    ok(Math.abs(sizes[1440].head - 20) < 0.1 && Math.abs(sizes[1440].title - 164) < 0.5, 'not the Figma sizes at 1440');
    console.log(JSON.stringify(Object.fromEntries(Object.entries(sizes).map(([w, r]) => [w, [r.head, r.title]]))));
  }

  if (mode === 'strip') {
    const shipped = (rel) => readFileSync(file(rel), 'utf8');
    const TUNER = /postMessage|localStorage|sessionStorage|indexedDB|wg3d|tuner|upload|reportGaps|setPointerCapture|\bdragging\b|data-dev-square|addEventListener\('message'/;
    // positive control: the same pattern finds the tuner parts in the prototype's own file
    const proto = readFileSync(join(repo, 'prototypes/device-tilt/work-grid/page/js/devices-grid.js'), 'utf8');
    ok(TUNER.test(proto), 'control: the tuner pattern does not find the prototype tuner code');
    for (const f of ['/js/work-grid.js', '/js/work-devices.js', '/css/work-grid.css']) {
      const m = shipped(f).match(TUNER); ok(!m, `${f} still has tuner code: ${m && m[0]}`);
      ok(!/cdn\.jsdelivr|unpkg|https?:\/\//.test(shipped(f).replace(/\/\/.*$/gm, '')), `${f} loads from outside the site`);
    }
    const idx = shipped('/index.html');
    ok(!/class="works"|work-card/.test(idx), 'old works markup still on the home page');
    ok((idx.match(/id="work"/g) || []).length === 1 && /<section class="wg" id="work"/.test(idx), 'section#work missing');
    ok(/href="\/css\/work-grid\.css"/.test(idx) && /src="\/js\/work-grid\.js"/.test(idx), 'home page does not load the section');
    // the old section's styles, script and pictures stay: site/dev/home-tablet and site/dev/cursor still use them
    for (const f of ['/dev/home-tablet/index.html', '/dev/cursor/index.html']) ok(/\/css\/home\.css/.test(shipped(f)), `${f} no longer uses home.css`);
    for (const f of ['/css/home.css', '/js/home-motion.js', '/assets/home/mondai-card@2x.webp', '/assets/home/haven-card@2x.webp']) ok(file(f), `${f} was deleted though a dev page uses it`);
    ok(/stateEl/.test(shipped('/js/site-cursor.js')), 'site cursor without the label fix');
    ok(!/importmap/.test(idx), 'import map on the home page');
    ok(file('/assets/work/laptop-screen.webp') && file('/assets/work/phone-screen.webp') && /laptop-screen/.test(shipped('/js/work-devices.js')) && /phone-screen/.test(shipped('/js/work-devices.js')), 'his two screen pictures are not shipped (his 15 Dec Send back: MKDAF.png on the laptop, hvn.png on the phone)');
    console.log('files checked:', roots.map((r) => r.replace(repo + '/', '')).join(' over '));
  }
} catch (e) { fails.push('crashed: ' + (e && e.stack || e)); }

// GPU stall: a performance note from the software renderer. The view transition abort: the site's page change
// (css/page-transition.css) throws it on any tapped link in this browser, the old work cards on main included (15 Dec).
const relevant = errs.filter((e) => !/GPU stall due to ReadPixels/.test(e) && !(mode === 'touch' && /Transition was aborted because of invalid state/.test(e)));
if (mode !== 'strip') ok(!relevant.length, 'console errors: ' + relevant.join(' | '));
await browser.close(); server.close();
if (fails.length) { console.log('FAILED\n- ' + fails.join('\n- ')); process.exit(1); }
console.log(`${mode} check passed`);
