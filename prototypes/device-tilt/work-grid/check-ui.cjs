// Checks for the work grid tuner (GATES.md). Serves page/ on a local port, drives it in Chromium and prints
// "<mode> check passed" only when every assertion holds. Modes: resize collapse sliders taste state gap spacing figma
// responsive lid defaults heights welcome cases uploads hover pill island tabs perhover fadesync cursorlabel bold hoverplus
// layout toolcheck.
// The models are not in git (page/dev3d/ is ignored): copy laptop.glb and phone.glb there first; the gap check
// fails without them.
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
let chromium;
for (const where of [undefined, '/opt/node22/lib/node_modules', '/usr/local/lib/node_modules', '/usr/lib/node_modules']) {
  try { chromium = (where ? require(require.resolve('playwright', { paths: [where] })) : require('playwright')).chromium; break; } catch {}
}
const mode = process.argv[2];
// a check that does not exist must fail, never print "passed" for doing nothing
const MODES = ['bold', 'cases', 'collapse', 'cursorlabel', 'defaults', 'fadesync', 'figma', 'final', 'gap', 'heights', 'hover', 'hoverplus', 'hoverpose', 'island', 'layout', 'lid', 'motionsync', 'perhover', 'pill', 'resize', 'responsive', 'sliders', 'spacing', 'state', 'tabs', 'taste', 'toolcheck', 'uploads', 'vault', 'welcome'];
if (!MODES.includes(mode)) { console.log(`FAILED\n- no check called ${mode}`); process.exit(1); }
const ROOT = path.join(__dirname, 'page');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.png': 'image/png' };
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

function serve() {
  return new Promise((res) => {
    const s = http.createServer((q, r) => {
      const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
      if (!p.startsWith(ROOT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
    });
    s.listen(0, 'localhost', () => res(s));
  });
}
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];

(async () => {
  const server = await serve(), base = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch({ args: GL });
  const errs = [];
  const open = async (w = 1440, h = 900, fresh = true) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('frameattached', () => {});
    await p.goto(base, { waitUntil: 'networkidle' });
    if (fresh) { await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'networkidle' }); }
    await p.waitForTimeout(600);
    // the controls sit in the panel's tabs and groups (Laptop, Phone, Shared): before a check touches one, open its
    // tab and group the way he would
    const reveal = (sel) => p.evaluate((s) => {
      const el = document.querySelector(s); if (!el) return;
      const pane = el.closest('[role=tabpanel]'); if (pane && pane.hidden) document.querySelector(`[role=tab][aria-controls="${pane.id}"]`).click();
      const d = el.closest('details'); if (d) d.open = true;
    }, sel).catch(() => {});
    const click = p.click.bind(p), fill = p.fill.bind(p), loc = p.locator.bind(p);
    p.click = async (sel, o) => { await reveal(sel); return click(sel, o); };
    p.fill = async (sel, v, o) => { await reveal(sel); return fill(sel, v, o); };
    p.locator = (sel) => new Proxy(loc(sel), { get(t, k) {
      const v = t[k];
      if (['click', 'fill', 'boundingBox', 'dblclick'].includes(k)) return async (...a) => { await reveal(sel); return v.apply(t, a); };
      return typeof v === 'function' ? v.bind(t) : v;
    } });
    return p;
  };
  try {
    const panelW = (p) => p.evaluate(() => document.querySelector('[data-part=panel]').getBoundingClientRect().width);
    const centreW = (p) => p.evaluate(() => document.querySelector('.centre').getBoundingClientRect().width);
    if (mode === 'resize') {
      const p = await open();
      const w0 = await panelW(p), s0 = await centreW(p);
      const e = await p.locator('[data-grip]').boundingBox();
      await p.mouse.move(e.x + e.width / 2, 400); await p.mouse.down();
      for (let i = 1; i <= 20; i++) await p.mouse.move(e.x + e.width / 2 - i * 10, 400);
      await p.mouse.up(); await p.waitForTimeout(300);
      const w1 = await panelW(p), s1 = await centreW(p);
      ok(Math.abs(w1 - (w0 + 200)) <= 3, `panel width after a 200 px drag: ${w0} to ${w1}`);
      ok(Math.abs((s0 - s1) - (w1 - w0)) <= 3, `preview did not follow: ${s0} to ${s1}`);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(400);
      ok(Math.abs((await panelW(p)) - w1) <= 2, 'width lost on reload');
      await p.locator('[data-grip]').dblclick(); await p.waitForTimeout(200);
      ok(Math.abs((await panelW(p)) - 360) <= 2, 'double click did not restore 360');
      console.log(`panel ${w0} -> ${w1} -> reload ${w1} -> default ${await panelW(p)}`);
    }
    if (mode === 'collapse') {
      const p = await open();
      const s0 = await centreW(p);
      await p.click('[data-collapse=panel]'); await p.waitForTimeout(300);
      const hidden = await p.evaluate(() => document.querySelector('[data-part=panel]').hidden);
      const s1 = await centreW(p);
      ok(hidden, 'panel still shown after hide');
      ok(s1 >= 1440 - 60, `preview did not take the room: ${s0} to ${s1}`);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(400);
      ok(await p.evaluate(() => document.querySelector('[data-part=panel]').hidden), 'hidden state lost on reload');
      await p.click('[data-open=panel]'); await p.waitForTimeout(300);
      ok(!(await p.evaluate(() => document.querySelector('[data-part=panel]').hidden)), 'panel did not come back');
      // phone: the starter stacks the panel under the preview as one page, inside the screen width
      const m = await open(390, 844);
      const r = await m.evaluate(() => { const b = document.querySelector('[data-part=panel]').getBoundingClientRect(), f = document.querySelector('.centre').getBoundingClientRect(); return { l: b.left, r: b.right, top: b.top, centreBottom: f.bottom, w: innerWidth, sx: document.documentElement.scrollWidth }; });
      ok(r.l >= 0 && r.r <= r.w + 1 && r.sx <= r.w, `phone: panel spills ${JSON.stringify(r)}`);
      ok(r.top >= r.centreBottom - 1, `phone: panel not under the preview ${JSON.stringify(r)}`);
      console.log(`preview ${s0} -> ${s1}; phone ${JSON.stringify(r)}`);
    }
    if (mode === 'sliders') {
      const p = await open();
      const sl = p.locator('[aria-label="Both devices"][role="slider"]');
      const bb = await sl.boundingBox(), y = bb.y + bb.height / 2, x0 = bb.x + 40;
      const vals = [];
      await p.mouse.move(x0, y); await p.mouse.down();
      for (let i = 0; i <= 200; i++) { await p.mouse.move(x0 + i, y); vals.push(await p.evaluate(() => window.__tuner.V.size)); }
      await p.mouse.up();
      const distinct = new Set(vals).size;
      const steps = vals.slice(1).map((v, i) => Math.abs(v - vals[i])).filter((d) => d > 0);
      const avg = steps.reduce((a, b) => a + b, 0) / steps.length, max = Math.max(...steps);
      ok(distinct >= 190, `only ${distinct} distinct values over 200 px`);
      ok(max <= avg * 3, `jump ${max} against average ${avg}`);
      await p.click('#f-size'); await p.waitForTimeout(100);
      await p.fill('#f-size', '1.237'); await p.keyboard.press('Enter');
      ok(await p.evaluate(() => window.__tuner.V.size) === 1.237, 'typed 1.237 not kept');
      const nb = await p.locator('.nf:has(#f-lapTip) .nl').boundingBox();
      const before = await p.evaluate(() => window.__tuner.V.lapTip);
      await p.mouse.move(nb.x + 10, nb.y + nb.height / 2); await p.mouse.down();
      for (let i = 1; i <= 30; i++) await p.mouse.move(nb.x + 10 + i, nb.y + nb.height / 2);
      await p.mouse.up();
      const after = await p.evaluate(() => window.__tuner.V.lapTip);
      ok(after > before + 5, `scrub moved lapTip ${before} to ${after}`);
      await p.waitForTimeout(200);
      const inFrame = await p.frame({ url: /grid\.html/ }).evaluate(() => window.__wg3d && window.__wg3d.S.size);
      ok(inFrame === 1.237, `frame got size ${inFrame}`);
      console.log(`distinct ${distinct}/201, avg step ${avg.toFixed(5)}, max ${max.toFixed(5)}, scrub ${before} -> ${after}, frame size ${inFrame}`);
    }
    if (mode === 'taste') {
      const p = await open();
      const r = await p.evaluate(() => {
        const rgba = (c) => { const m = (c.match(/[\d.]+/g) || [0, 0, 0]).map(Number); return [m[0], m[1], m[2], m.length > 3 ? m[3] : 1]; };
        const over = (top, under) => top.slice(0, 3).map((v, i) => v * top[3] + under[i] * (1 - top[3])).concat(1);
        // the colour really behind an element: its own and its parents' backgrounds composited from the page up
        const behind = (el) => { const chain = []; for (let e = el; e; e = e.parentElement) chain.push(rgba(getComputedStyle(e).backgroundColor)); let c = [0, 0, 0, 1]; for (const b of chain.reverse()) c = over(b, c); return c; };
        const lum = (c) => { const m = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };
        const out = { small: [], contrast: [], tab: [], slow: [], sel: [] };
        const chrome = [...document.querySelectorAll('.top, .panel')];
        for (const root of chrome) for (const el of root.querySelectorAll('button, [role="slider"], .nf, [role="tab"]')) {
          const b = el.getBoundingClientRect(); if (!b.width || el.closest('[hidden]') || getComputedStyle(el).visibility === 'hidden') continue;
          if (b.height < 24 || b.width < 24) out.small.push((el.className || el.tagName) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height));
        }
        for (const root of chrome) for (const el of root.querySelectorAll('*')) {
          if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || el.closest('[hidden]') || el.closest('.off')) continue;
          const bg = behind(el), fg = over(rgba(cs.color), bg), a = lum(fg), c = lum(bg), ratio = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
          if (ratio < 4.5) out.contrast.push(`${el.textContent.trim().slice(0, 24)} ${ratio.toFixed(2)}`);
        }
        for (const el of document.querySelectorAll('.nf input')) if (!/tabular-nums/.test(getComputedStyle(el).fontVariantNumeric)) out.tab.push(el.id);
        for (const el of document.querySelectorAll('.app, .app *')) {
          const ds = getComputedStyle(el).transitionDuration.split(',').map((s) => parseFloat(s) * (s.includes('ms') ? 1 : 1000));
          if (ds.some((d) => d > 300)) out.slow.push(el.className);
        }
        for (const el of document.querySelectorAll('[aria-pressed="true"], [role=tab][aria-selected="true"]')) {
          const off = el.parentElement.querySelector('[aria-pressed="false"], [role=tab][aria-selected="false"]'); if (!off) continue;
          const cs = getComputedStyle(el), co = getComputedStyle(off);
          const cues = [cs.backgroundColor !== co.backgroundColor, cs.borderTopColor !== co.borderTopColor, cs.color !== co.color].filter(Boolean).length;
          const aria = el.hasAttribute('aria-pressed') || el.hasAttribute('aria-selected');
          if (cues < 2 || !aria) out.sel.push(el.textContent);
        }
        return out;
      });
      // hover rules in this tool's own styles sit inside a hover media query; tool.css is the starter, his kit, kept as it is
      const own = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
      const outside = own.replace(/@media \(hover: hover\)[^{]*\{([^{}]*\{[^{}]*\})*[^{}]*\}/g, '').match(/[^{}]*:hover[^{}]*\{/g) || [];
      ok(!r.small.length, 'hit areas under 24 px: ' + r.small.join(', '));
      ok(!r.contrast.length, 'text under 4.5:1: ' + r.contrast.join(' | '));
      ok(!r.tab.length, 'values without tabular figures: ' + r.tab.join(', '));
      ok(!r.slow.length, 'transitions over 300 ms: ' + r.slow.join(', '));
      ok(!r.sel.length, 'selected states with fewer than two cues: ' + r.sel.join(', '));
      ok(!outside.length, 'hover outside a hover media query: ' + outside.join(' '));
      console.log(`small ${r.small.length}, contrast ${r.contrast.length}, tabular ${r.tab.length}, slow ${r.slow.length}, selected ${r.sel.length}, hover outside ${outside.length}`);
    }
    if (mode === 'state') {
      const p = await open();
      const frameEval = (fn) => p.frame({ url: /grid\.html/ }).evaluate(fn);
      ok(await frameEval(() => document.querySelector('.wg-page').classList.contains('wg-dark')), 'preview does not open in Dark, the Figma frame');
      await p.click('[data-theme="light"]'); await p.waitForTimeout(300);
      ok(!(await frameEval(() => document.querySelector('.wg-page').classList.contains('wg-dark'))), 'Light did not reach the preview');
      await p.click('[data-view="390"]'); await p.waitForTimeout(300);
      ok(await p.evaluate(() => document.querySelector('#frame').style.width) === '390px', 'Phone width not applied');
      ok(await frameEval(() => innerWidth) === 390, 'preview not 390 wide');
      await p.click('.seg [data-v="on"]'); await p.waitForTimeout(200);
      await p.evaluate(() => window.__tuner.set('lapTurn', 47.3));
      await p.waitForTimeout(400);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(800);
      const back = await p.evaluate(() => ({ theme: window.__tuner.V.theme, view: +window.__tuner.st.get().view, sq: window.__tuner.V.square, t: window.__tuner.V.lapTurn }));
      const fr = await frameEval(() => ({ dark: document.querySelector('.wg-page').classList.contains('wg-dark'), t: window.__wg3d.S.lapTurn, sq: document.documentElement.dataset.devSquare }));
      ok(back.theme === 'light' && back.view === 390 && back.sq === 'on' && back.t === 47.3, 'tuner lost values on reload ' + JSON.stringify(back));
      ok(!fr.dark && fr.t === 47.3 && fr.sq === 'on', 'preview lost values on reload ' + JSON.stringify(fr));
      // Send back opens the starter's dialog with the moved values in words
      await p.click('#sendBtn'); await p.waitForTimeout(200);
      const sent = await p.evaluate(() => document.querySelector('#sendDialog pre')?.textContent || '');
      ok(/Laptop, Resting pose, Turn: 47\.3°/.test(sent) && /Version: Light/.test(sent), 'Send back text wrong: ' + sent);
      console.log('after reload', JSON.stringify(back), JSON.stringify(fr), '| send:', sent.replace(/\n/g, ' / '));
    }
    if (mode === 'gap') {
      const has = fs.existsSync(path.join(ROOT, 'dev3d/laptop.glb')) && fs.existsSync(path.join(ROOT, 'dev3d/phone.glb'));
      ok(has, 'models missing from page/dev3d/');
      if (has) for (const theme of ['light', 'dark']) for (const view of [1440, 1000, 390]) {
        const ctx = await b.newContext({ viewport: { width: view, height: 1000 } });
        const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
        await p.goto(base + 'grid.html', { waitUntil: 'networkidle' });
        await p.evaluate(([t]) => window.postMessage({ type: 'wg3d:set', values: { theme: t, square: 'off', lapY: 0, phoneY: 0, sit: 0 } }, location.origin), [theme]);
        await p.waitForTimeout(3500);
        const geo = await p.evaluate(() => [...document.querySelectorAll('.wg-card')].filter((c) => c.dataset.card !== 'design-system').map((c) => {
          const ph = c.querySelector('.wg-card__ph').getBoundingClientRect(), m = c.querySelector('.wg-card__media').getBoundingClientRect();
          return { card: c.dataset.card, x: m.left, y: m.top + scrollY, w: m.width, h: m.height, phBottom: ph.bottom - m.top };
        }));
        // read the rendered canvas pixels directly instead of the screenshot: the lowest row with any drawn pixel
        const lows = await p.evaluate(async () => {
          const out = [];
          for (const d of window.__wg3d.devices) {
            d.renderer.render(d.scene, d.camera);
            const gl = d.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
            gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
            let low = -1; // readPixels rows start at the bottom
            for (let row = 0; row < h && low < 0; row++) for (let x = 0; x < w; x++) if (px[(row * w + x) * 4 + 3] > 40) { low = row; break; }
            out.push({ kind: d.kind, bottomCss: (h - low) / (h / d.media.getBoundingClientRect().height) });
          }
          return out;
        });
        for (const l of lows) {
          const g = geo.find((x) => x.card === (l.kind === 'laptop' ? 'framework' : 'haven'));
          const diff = g.phBottom - l.bottomCss;
          ok(Math.abs(diff) <= 1.5, `${theme} ${view} ${l.kind}: device bottom ${l.bottomCss.toFixed(1)} against square bottom ${g.phBottom.toFixed(1)}`);
          console.log(`${theme} ${view} ${l.kind}: square bottom ${g.phBottom.toFixed(1)}, device bottom ${l.bottomCss.toFixed(1)}, gap difference ${diff.toFixed(1)} px`);
        }
        await ctx.close();
      }
      for (const w of [390, 1000, 1440]) { const p = await open(w, 900); await p.waitForTimeout(2500); }
    }
    if (mode === 'spacing') {
      // in the real tuner: move the square, centre the devices in it, and read the live gaps line (own heights at 0)
      const p = await open(1440, 900);
      // start from the frame's own square (his tuned size and offset are 1.16 and 23)
      await p.evaluate(() => { for (const [k, v] of [['lapY', 0], ['phoneY', 0], ['sqSize', 1], ['sqY', 0]]) window.__tuner.set(k, v); });
      await p.waitForTimeout(3000);
      const fr = () => p.frame({ url: /grid\.html/ });
      // the offset is in frame pixels, scaled with the page like every other size (one frame pixel is --k)
      const kf = await fr().evaluate(() => Math.min(innerWidth, 1920) / 1440), mv = 40 * kf;
      const geo = () => fr().evaluate(() => window.__wg3d.devices.map((d) => {
        d.renderer.render(d.scene, d.camera);
        const gl = d.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(W * H * 4);
        gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
        let lo = -1, hi = -1;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 40) { if (lo < 0) lo = y; hi = y; break; }
        const k = H / d.media.getBoundingClientRect().height, ph = d.media.querySelector('.wg-card__ph');
        return { kind: d.kind, top: (H - 1 - hi) / k, bottom: (H - lo) / k, phTop: ph.offsetTop, phBottom: ph.offsetTop + ph.offsetHeight, side: ph.offsetWidth };
      }));
      const g0 = await geo();
      await p.evaluate(() => { window.__tuner.set('sqY', 40); window.__tuner.set('sqSize', 1.2); });
      await p.waitForTimeout(800);
      const g1 = await geo();
      for (const [a, b] of g0.map((x, i) => [x, g1[i]])) {
        ok(Math.abs(b.phTop - a.phTop - (mv - (b.side - a.side) / 2)) <= 2 || Math.abs((b.phTop + b.phBottom) / 2 - (a.phTop + a.phBottom) / 2 - mv) <= 2, `${a.kind}: square did not move down 40 frame px, ${mv.toFixed(1)} here (${a.phTop} to ${b.phTop})`);
        ok(Math.abs(b.side / a.side - 1.2) <= 0.02, `${a.kind}: square not 1.2 times (${a.side} to ${b.side})`);
        ok(Math.abs(b.bottom - b.phBottom) <= 2, /* one drawn pixel of antialiasing plus the half pixel the square's rounded box can add */ `${a.kind}: device left the square's bottom edge (${b.bottom.toFixed(1)} against ${b.phBottom})`);
      }
      await p.evaluate(() => { window.__tuner.set('lapSize', 0.6); window.__tuner.set('phoneSize', 0.6); window.__tuner.set('sit', 50); });
      await p.waitForTimeout(800);
      const g2 = await geo();
      for (const d of g2) {
        const above = d.top - d.phTop, below = d.phBottom - d.bottom;
        ok(Math.abs(above - below) <= 2, `${d.kind}: not centred at 50 (above ${above.toFixed(1)}, below ${below.toFixed(1)})`);
      }
      const line = await p.evaluate(() => document.getElementById('live-gaps').textContent);
      ok(/Laptop: -?\d+ px above, -?\d+ px below\. Phone: -?\d+ px above, -?\d+ px below/.test(line), 'live gaps line: ' + line);
      console.log('moved', JSON.stringify(g1.map((d) => [d.kind, d.phTop, d.side, +d.bottom.toFixed(1)])), '| centred', JSON.stringify(g2.map((d) => [d.kind, +(d.top - d.phTop).toFixed(1), +(d.phBottom - d.bottom).toFixed(1)])), '|', line);
    }
    if (mode === 'figma') {
      // positions from the Figma frame (content starts 111.5 down; card cells 480 wide; card padding 40)
      const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
      p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(base + 'grid.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
      // his tuned square (sqSize, sqY) moves it off the frame on purpose; measure the frame's own square
      await p.evaluate(() => window.postMessage({ type: 'wg3d:set', values: { sqSize: 1, sqY: 0 } }, location.origin)); await p.waitForTimeout(300);
      const g = await p.evaluate(() => {
        const r = (e) => { const b = e.getBoundingClientRect(); return { x: b.left, y: b.top + scrollY, w: b.width, h: b.height }; };
        return { dark: document.querySelector('.wg-page').classList.contains('wg-dark'), title: r(document.querySelector('.wg__title')), word: document.querySelector('.wg__title').textContent, tsize: getComputedStyle(document.querySelector('.wg__title')).fontSize, tcol: getComputedStyle(document.querySelector('.wg__title')).color,
          cards: [...document.querySelectorAll('.wg-card')].map((c) => ({ card: r(c), name: r(c.querySelector('.wg-card__name')), kind: r(c.querySelector('.wg-card__kind')), ph: r(c.querySelector('.wg-card__ph')), tags: r(c.querySelector('.wg-card__tags > span')), tagsBox: r(c.querySelector('.wg-card__tags')), arrow: r(c.querySelector('.wg-card__arrow')), ink: [getComputedStyle(c.querySelector('.wg-card__name')).color, getComputedStyle(c.querySelector('.wg-card__kind')).color, getComputedStyle(c.querySelector('.wg-card__ph')).backgroundColor, getComputedStyle(c.querySelector('.wg-sep')).color], text: c.querySelector('.wg-card__kind').textContent })) };
      });
      const near = (a, b, what) => ok(Math.abs(a - b) <= 2, `${what}: ${a.toFixed(1)} against Figma ${b}`);
      ok(g.dark, 'not opening in Dark');
      // the frame puts the section 111.5 down; his final Send back set Space above to 108 (14 Dec), so the section starts
      // there and everything inside it is measured from it against the frame
      near(g.title.y, 108, 'title top (his Space above, 108)'); near(g.title.h, 176, 'title band height');
      const T = 108 + 176, kinds = ['Framework', 'Design system', 'LGBTQIA + teen app'];
      g.cards.forEach((c, i) => {
        near(c.card.x, 480 * i + (i ? 0 : 0), `card ${i + 1} left`); near(c.card.w, 480, `card ${i + 1} width`); near(c.card.h, 507, `card ${i + 1} height`);
        near(c.name.y, T + 41, `card ${i + 1} name top`); near(c.kind.y, T + 41 + 22, `card ${i + 1} second line top`);
        near(c.ph.y, T + 41 + 131.86, `card ${i + 1} square top`); near(c.ph.w, 187.28, `card ${i + 1} square size`);
        near(c.ph.x + c.ph.w / 2, 480 * i + 240, `card ${i + 1} square centre`);
        near(c.tags.y, T + 41 + 415, `card ${i + 1} tags top`); near(c.arrow.w, 12, `card ${i + 1} arrow size`); near(c.arrow.x + c.arrow.w, 480 * i + 40 + 397, `card ${i + 1} arrow right edge`); near(c.tagsBox.x + c.tagsBox.w / 2, 480 * i + 240, `card ${i + 1} tags centre`);
        ok(c.text === kinds[i], `card ${i + 1} second line "${c.text}"`);
      });
      ok(g.word === 'WRK', `title reads "${g.word}"`); ok(g.tsize === '164px' && g.tcol === 'rgb(242, 241, 248)', `title ${g.tsize} ${g.tcol}`);
      g.cards.forEach((c, i) => ok(JSON.stringify(c.ink) === JSON.stringify(['rgb(255, 255, 255)', 'rgb(255, 255, 255)', 'rgb(242, 241, 248)', 'rgb(40, 40, 43)']), `card ${i + 1} colours (headings, square, bars) ${c.ink}`));
      console.log(JSON.stringify({ title: g.title, card1: g.cards[0] }));
    }
    if (mode === 'responsive') {
      // the grid at every width from a small phone to a wide monitor: nothing spills sideways, everything stays
      // inside its card in order (heading, square, tags), a tag row never wraps onto a second line, and the
      // sizes follow the window (bigger at 1920 than at 1440, smaller at 1200)
      const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
      p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(base + 'grid.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
      const sizes = {};
      for (const w of [2560, 1920, 1680, 1440, 1366, 1280, 1200, 1100, 1024, 1000, 900, 820, 768, 767, 600, 430, 390, 360, 320]) {
        await p.setViewportSize({ width: w, height: 1000 }); await p.waitForTimeout(250);
        const r = await p.evaluate(() => {
          const out = { sx: document.documentElement.scrollWidth, bad: [] };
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
        ok(r.sx <= w, `${w}: page ${r.sx} wide, spills sideways`);
        ok(!r.bad.length, `${w}: ${r.bad.join(', ')}`);
      }
      ok(sizes[1920].head > sizes[1440].head && sizes[1440].head > sizes[1200].head, 'heading size does not follow the window');
      ok(sizes[1920].title > sizes[1440].title && sizes[1440].title > sizes[1200].title, 'title size does not follow the window');
      ok(Math.abs(sizes[1440].head - 20) < 0.1 && Math.abs(sizes[1440].title - 164) < 0.5, 'not the Figma sizes at 1440');
      // the tuner's Fit view: the preview is the stage's own width, unscaled, and follows a panel resize
      const t = await open(1440, 900);
      await t.click('[data-view="0"]'); await t.waitForTimeout(400);
      const fit1 = await t.evaluate(() => ({ f: document.querySelector('#frame').getBoundingClientRect().width, inner: document.querySelector('#frame').contentWindow.innerWidth, wrap: document.querySelector('.stage > .wrap').clientWidth }));
      ok(fit1.inner >= fit1.wrap - 80 && fit1.f === fit1.inner, 'Fit view is not the stage width at full size: ' + JSON.stringify(fit1));
      await t.click('[data-collapse=panel]'); await t.waitForTimeout(500);
      const fit2 = await t.evaluate(() => document.querySelector('#frame').contentWindow.innerWidth);
      ok(fit2 > fit1.inner + 200, `Fit view did not follow the panel: ${fit1.inner} to ${fit2}`);
      console.log(Object.entries(sizes).map(([w, r]) => `${w}:${r.title}/${r.head}`).join(' '), '| fit', fit1.inner, '->', fit2);
    }
    if (mode === 'lid') {
      // the laptop lid from closed to lying flat: the slider reaches the hinge, the lid turns about the hinge line
      // (closed sits on the keyboard deck, 180 lies level with the base), and the drawn bottom stays on the square
      const p = await open(1440, 900);
      await p.evaluate(() => { window.__tuner.set('lapY', 0); window.__tuner.set('sit', 0); });
      await p.waitForTimeout(3000);
      const fr = () => p.frame({ url: /grid\.html/ });
      for (const a of [0, 45, 90, 135, 180]) {
        await p.evaluate((a) => window.__tuner.set('lapOpen', a), a); await p.waitForTimeout(700);
        const r = await fr().evaluate(() => {
          const d = window.__wg3d.devices.find((x) => x.kind === 'laptop');
          d.renderer.render(d.scene, d.camera);
          const gl = d.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(W * H * 4);
          gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
          let lo = -1; for (let y = 0; y < H && lo < 0; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 40) { lo = y; break; }
          const k = H / d.media.getBoundingClientRect().height, ph = d.media.querySelector('.wg-card__ph');
          return { rot: d.hinge ? d.hinge.rotation.x * 180 / Math.PI : null, bottom: (H - lo) / k, phBottom: ph.offsetTop + ph.offsetHeight };
        });
        ok(r.rot !== null && Math.abs(r.rot - (110.4 - a)) < 0.01, `lid ${a}: hinge at ${r.rot}`);
        ok(Math.abs(r.bottom - r.phBottom) <= 1.5, `lid ${a}: drawn bottom ${r.bottom.toFixed(1)} against square bottom ${r.phBottom}`);
        console.log(`lid ${a}: hinge ${r.rot.toFixed(1)}, bottom ${r.bottom.toFixed(1)} on ${r.phBottom}`);
      }
    }
    // drawn extents of each device in the preview, read from its canvas pixels (CSS px from the media box top)
    const drawn = (fr) => fr.evaluate(() => window.__wg3d.devices.map((d) => {
      d.renderer.render(d.scene, d.camera);
      const gl = d.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(W * H * 4);
      gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
      let lo = -1, hi = -1;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 40) { if (lo < 0) lo = y; hi = y; break; }
      const k = H / d.media.getBoundingClientRect().height;
      return { kind: d.kind, top: (H - 1 - hi) / k, bottom: (H - lo) / k };
    }));
    if (mode === 'defaults') {
      // his final Send back of 14 Dec, typed here from his message, not read from defaults.js; the heading gap 4 and arrow
      // 12 are his 14 Dec Figma frame (the 8 and 14 in the Send back were an older saved copy of the starting values)
      const HIS = { theme: 'dark', lapSize: 1.14, lapY: 12, lapTurn: -25, lapTip: -2.5, lapLean: 4.6, lapLift: 1.135, lapGrow: 14, lapUpdown: 15,
        phoneSize: 0.95, phoneY: 12, phoneTurn: 0, phoneTip: -21.7, phoneLean: 0.4, phoneLift: 1.233, phoneRise: -19, phoneSide: 0, phoneUpdown: 13.1, phoneHoverTip: -14.4,
        secTop: 108, secBottom: 108, size: 1.1, sqSize: 1.16, sqY: 23, sit: 16, fade: 668, camHeight: 17.7, shine: 0.33, light: 0.9,
        kindGap: 4, arrow: 12,
        /* unchanged in it, so as before */ lapOpen: 103.2, lapCase: '#39363a', phoneCase: '#5d4fc4', lapSide: 9.4 };
      const p = await open(1440, 900); await p.waitForTimeout(1500);
      const V = await p.evaluate(() => ({ ...window.__tuner.V }));
      const S = await p.frame({ url: /grid\.html/ }).evaluate(() => ({ ...window.__wg3d.S }));
      for (const [k, v] of Object.entries(HIS)) { ok(V[k] === v, `tuner ${k} is ${V[k]}, his value ${v}`); ok(S[k] === v, `preview ${k} is ${S[k]}, his value ${v}`); }
      const pose = await p.frame({ url: /grid\.html/ }).evaluate(() => window.__wg3d.devices.find((d) => d.kind === 'laptop').hinge.rotation.x * 180 / Math.PI);
      ok(Math.abs(pose - (110.4 - 103.2)) < 0.01, 'lid not at 103.2 in the preview: hinge ' + pose);
      await p.click('#sendBtn'); await p.waitForTimeout(200);
      const sent = await p.evaluate(() => document.querySelector('#sendDialog pre')?.textContent || '');
      ok(/Version: Dark/.test(sent) && /Nothing moved/.test(sent), 'Send back on a fresh tuner: ' + sent);
      console.log(`${Object.keys(HIS).length} values checked in tuner and preview; lid hinge ${pose.toFixed(1)}; send: ${sent.replace(/\n/g, ' / ')}`);
    }
    if (mode === 'heights') {
      const p = await open(1440, 900); await p.waitForTimeout(3000);
      const fr = () => p.frame({ url: /grid\.html/ }), get = async () => Object.fromEntries((await drawn(fr())).map((d) => [d.kind, d]));
      const g0 = await get();
      await p.evaluate(() => window.__tuner.set('lapY', window.__tuner.V.lapY + 30)); await p.waitForTimeout(700);
      const g1 = await get();
      ok(Math.abs(g0.laptop.bottom - g1.laptop.bottom - 30) <= 1.5, `laptop 30 px: bottom ${g0.laptop.bottom.toFixed(1)} to ${g1.laptop.bottom.toFixed(1)}`);
      ok(Math.abs(g1.phone.bottom - g0.phone.bottom) <= 0.5 && Math.abs(g1.phone.top - g0.phone.top) <= 0.5, `phone moved with the laptop: ${g0.phone.bottom.toFixed(1)} to ${g1.phone.bottom.toFixed(1)}`);
      await p.evaluate(() => { const D = globalThis.WG3D.DEFAULTS; window.__tuner.set('lapY', D.lapY); window.__tuner.set('phoneY', D.phoneY + 30); }); await p.waitForTimeout(700);
      const g2 = await get();
      ok(Math.abs(g0.phone.bottom - g2.phone.bottom - 30) <= 1.5, `phone 30 px: bottom ${g0.phone.bottom.toFixed(1)} to ${g2.phone.bottom.toFixed(1)}`);
      ok(Math.abs(g2.laptop.bottom - g0.laptop.bottom) <= 0.5, `laptop did not come back or moved with the phone: ${g0.laptop.bottom.toFixed(1)} to ${g2.laptop.bottom.toFixed(1)}`);
      await p.evaluate(() => window.__tuner.set('phoneY', globalThis.WG3D.DEFAULTS.phoneY - 20)); await p.waitForTimeout(700);
      const g3 = await get();
      ok(Math.abs(g3.phone.bottom - g0.phone.bottom - 20) <= 1.5, `phone -20 px: bottom ${g0.phone.bottom.toFixed(1)} to ${g3.phone.bottom.toFixed(1)}`);
      const labels = await p.evaluate(() => [...document.querySelectorAll('#paneLaptop [role=slider], #panePhone [role=slider]')].map((e) => e.closest('[role=tabpanel]').id + ':' + e.getAttribute('aria-label')));
      ok(labels.includes('paneLaptop:Height') && labels.includes('panePhone:Height'), 'height sliders missing: ' + labels);
      console.log(`laptop ${g0.laptop.bottom.toFixed(1)} -> ${g1.laptop.bottom.toFixed(1)}; phone ${g0.phone.bottom.toFixed(1)} -> ${g2.phone.bottom.toFixed(1)} -> ${g3.phone.bottom.toFixed(1)}; others held`);
    }
    // the colour of the middle of a device's screen as drawn: project the screen mesh's centre and read that pixel
    const screenColour = (fr, kind) => fr.evaluate(async (kind) => {
      const d = window.__wg3d.devices.find((x) => x.kind === kind);
      const THREEV = d.camera.position.constructor, mesh = []; d.scene.traverse((o) => { if (o.isMesh && o.material && o.material.name === 'screen') mesh.push(o); });
      const box = new (await import('three')).Box3(); mesh.forEach((m) => box.expandByObject(m));
      const c = box.getCenter(new THREEV()).project(d.camera);
      d.renderer.render(d.scene, d.camera);
      const gl = d.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight;
      // the median of an 11 by 11 block: the screen's own ground, even where the middle lands on the edge of a letter
      // (the Haven wordmark sits there, and a 5 by 5 average swung with sub-pixel shifts of the drawing)
      const x = Math.round((c.x + 1) / 2 * W), y = Math.round((c.y + 1) / 2 * H), N = 11, px = new Uint8Array(4 * N * N);
      gl.readPixels(x - 5, y - 5, N, N, gl.RGBA, gl.UNSIGNED_BYTE, px);
      const all = []; for (let i = 0; i < N * N; i++) all.push([px[i * 4], px[i * 4 + 1], px[i * 4 + 2]]);
      all.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]));
      const out = all[(N * N) >> 1];
      return { rgb: out.map(Math.round), is: d.screenIs, img: d.screens[0].map.image && [d.screens[0].map.image.width, d.screens[0].map.image.height] };
    }, kind);
    if (mode === 'welcome') {
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = p.frame({ url: /grid\.html/ });
      const ph = await screenColour(fr, 'phone'), lap = await screenColour(fr, 'laptop');
      const [r, g, bl] = ph.rgb;
      ok(ph.is === 'welcome' && ph.img && ph.img[0] === 1320 && ph.img[1] === 2868, 'phone screen is not the welcome picture: ' + JSON.stringify(ph));
      // purple by hue: the Haven purples sit near 247 to 251 degrees (blue violet); pure blue (240) or a grey screen fails
      const mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), hue = mx === mn ? -1 : mx === bl ? 60 * ((r - g) / (mx - mn)) + 240 : mx === r ? (60 * ((g - bl) / (mx - mn)) + 360) % 360 : 60 * ((bl - r) / (mx - mn)) + 120;
      ok(bl > 60 && (mx - mn) / mx > 0.35 && hue >= 243 && hue <= 300, `phone screen not drawn purple: ${ph.rgb}, hue ${hue.toFixed(0)}`);
      ok(lap.is === 'model' && lap.img && lap.img[0] === 3024, 'laptop lost the Mondai screen: ' + JSON.stringify(lap));
      // the picture itself: wordmark, line and button, from the source page
      const src = fs.readFileSync(path.join(__dirname, 'screens/haven-welcome.html'), 'utf8');
      // the picture itself (his call, later on 11 Dec): the wordmark large, the line under it, no Get started button
      const wm = +(src.match(/\.mid img\{width:(\d+)px/) || [])[1], sw = +(src.match(/\.s\{[^}]*width:(\d+)px/) || [])[1];
      ok(/haven-wordmark\.svg/.test(src) && /You belong here\./.test(src), 'welcome source lacks the wordmark or the line');
      ok(!/Get started|class="go"/.test(src), 'the Get started button is still on the welcome screen');
      ok(wm / sw >= 0.6, `wordmark only ${wm} of ${sw} px wide`);
      console.log('phone centre', ph.rgb, ph.img, '| laptop', lap.is, lap.img);
    }
    if (mode === 'cases') {
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = () => p.frame({ url: /grid\.html/ });
      const mats = () => fr().evaluate(() => Object.fromEntries(window.__wg3d.devices.map((d) => {
        const all = new Map(); d.scene.traverse((o) => { if (o.isMesh) all.set(o.material.uuid, o.material); });
        return [d.kind, [...all.values()].map((m) => ({ name: m.name, hex: m.color.getHexString(), isCase: d.cases.includes(m) }))];
      })));
      const m0 = await mats();
      ok(m0.laptop.filter((m) => m.isCase).length >= 5 && m0.phone.filter((m) => m.isCase).length === 3, 'case parts not found');
      // at the start nothing changed from the model (the case parts hold their model colour)
      const startHex = await fr().evaluate(() => window.__wg3d.devices.map((d) => [d.kind, d.cases.find((m) => m.name === 'Aluminum' || d.kind === 'laptop').color.getHexString()]));
      ok(JSON.stringify(startHex) === JSON.stringify([['laptop', '39363a'], ['phone', '5d4fc4']]), 'starting case colours are not his: ' + JSON.stringify(startHex));
      // pick a colour in the real swatch input
      await p.locator('#panePhone input[aria-label="Case colour"]').evaluate((e) => { e.value = '#7a3cff'; e.dispatchEvent(new Event('input', { bubbles: true })); });
      await p.locator('#paneLaptop input[aria-label="Case hex"]').fill('#a0522d');
      await p.waitForTimeout(500);
      const m1 = await mats();
      for (const k of ['laptop', 'phone']) m0[k].forEach((a, i) => {
        const b2 = m1[k][i];
        if (a.isCase) ok(a.hex !== b2.hex, `${k} case part ${a.name} did not change`);
        else ok(a.hex === b2.hex, `${k} part ${a.name} changed but is not the case (${a.hex} to ${b2.hex})`);
      });
      const al = m1.phone.find((m) => m.name === 'Aluminum').hex;
      ok(al === '7a3cff', 'phone aluminium is ' + al + ', picked 7a3cff');
      const lapShell = m1.laptop.filter((m) => m.isCase).map((m) => m.hex);
      ok(lapShell.every((h) => h === 'a0522d'), 'laptop shell is ' + lapShell.join(','));
      await p.waitForTimeout(400);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(3500);
      const kept = await p.evaluate(() => [window.__tuner.V.phoneCase, window.__tuner.V.lapCase]);
      const m2 = await mats();
      ok(kept[0] === '#7a3cff' && kept[1] === '#a0522d' && m2.phone.find((m) => m.name === 'Aluminum').hex === '7a3cff', 'colours lost on reload ' + kept);
      await p.locator('#panePhone .cf .reset').click(); await p.waitForTimeout(400);
      const m3 = await mats();
      ok(m3.phone.find((m) => m.name === 'Aluminum').hex === m0.phone.find((m) => m.name === 'Aluminum').hex, 'reset did not bring the starting colour back');
      console.log(`laptop case parts ${m0.laptop.filter((m) => m.isCase).length}, phone ${m0.phone.filter((m) => m.isCase).map((m) => m.name).join('/')}; picked 7a3cff and a0522d; kept on reload; reset ${m3.phone.find((m) => m.name === 'Aluminum').hex}`);
    }
    if (mode === 'vault') {
      // a picture he uploads reaches Claude: with the artifact's assets store present (stubbed here, as the published
      // page gets it), the cropped picture is uploaded once, the row says so, the Send back names it, and a picture
      // already kept in the browser from before is saved on the next load without uploading it twice
      const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
      await ctx.addInitScript(() => { window.__up = []; window.claude = { use: async (n) => (n === 'assets' ? { upload: async (f) => { const bmp = await createImageBitmap(f); window.__up.push({ name: f.name, type: f.type, w: bmp.width, h: bmp.height }); return { id: 'asset' + window.__up.length, url: '/_blob/x' }; } } : null) }; });
      const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(base, { waitUntil: 'networkidle' }); await p.evaluate(() => localStorage.clear());
      await p.evaluate(() => new Promise((r) => { const q = indexedDB.deleteDatabase('wg3d-screens'); q.onsuccess = q.onerror = q.onblocked = () => r(); }));
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
      const png = Buffer.from(await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 1000; c.height = 800; const g = c.getContext('2d'); g.fillStyle = '#0a0'; g.fillRect(0, 0, 1000, 800); return c.toDataURL('image/png').split(',')[1]; }), 'base64');
      await p.locator('#paneLaptop input[type=file][aria-label="Screen picture"]').setInputFiles({ name: 'MKDAF.png', mimeType: 'image/png', buffer: png });
      await p.waitForTimeout(1500);
      const up1 = await p.evaluate(() => window.__up);
      ok(up1.length === 1 && up1[0].type === 'image/webp' && up1[0].name === 'laptop-screen.webp' && Math.abs(up1[0].w / up1[0].h - 3024 / 1964) < 0.01, 'upload ' + JSON.stringify(up1));
      const hint = await p.evaluate(() => document.querySelector('#paneLaptop .pic .hint').textContent);
      ok(/Saved for Claude/.test(hint), 'row says ' + hint);
      await p.click('#sendBtn'); await p.waitForTimeout(200);
      const sent = await p.evaluate(() => document.querySelector('#sendDialog pre')?.textContent || '');
      ok(/his own picture \(MKDAF\.png, saved for Claude as asset1\)/.test(sent), 'Send back: ' + sent);
      // reload: already saved, so nothing uploads again
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
      ok((await p.evaluate(() => window.__up.length)) === 0, 'uploaded again on reload');
      // a picture kept from before this change (no asset id) is saved on load
      await p.evaluate(() => new Promise((r) => { const q = indexedDB.open('wg3d-screens', 1); q.onsuccess = () => { const t = q.result.transaction('pics', 'readwrite'); t.objectStore('pics').get('laptop').onsuccess = (e) => { const v = e.target.result; t.objectStore('pics').put({ name: 'hvn.png', blob: v.blob }, 'phone'); }; t.oncomplete = () => { q.result.close(); r(); }; }; }));
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
      const up2 = await p.evaluate(() => window.__up);
      ok(up2.length === 1 && up2[0].name === 'phone-screen.webp', 'older picture not saved on load ' + JSON.stringify(up2));
      console.log(JSON.stringify({ up1, hint, up2 }), '| send:', sent.replace(/\n/g, ' / '));
    }
    if (mode === 'uploads') {
      // a solid green picture of the wrong shape for each screen, uploaded through the real file inputs
      const pngOf = async (w, h, col) => Buffer.from((await (await b.newPage()).evaluate(async ([w, h, col]) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
        g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#ff0000'; g.fillRect(0, 0, w, Math.round(h * 0.08));
        return c.toDataURL('image/png').split(',')[1];
      }, [w, h, col])), 'base64');
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = () => p.frame({ url: /grid\.html/ });
      const before = { laptop: await screenColour(fr(), 'laptop'), phone: await screenColour(fr(), 'phone') };
      await p.locator('#paneLaptop input[type=file][aria-label="Screen picture"]').setInputFiles({ name: 'square.png', mimeType: 'image/png', buffer: await pngOf(900, 900, '#00c040') });
      await p.locator('#panePhone input[type=file][aria-label="Screen picture"]').setInputFiles({ name: 'wide.png', mimeType: 'image/png', buffer: await pngOf(1600, 600, '#00c040') });
      await p.waitForTimeout(1500);
      const after = { laptop: await screenColour(fr(), 'laptop'), phone: await screenColour(fr(), 'phone') };
      for (const k of ['laptop', 'phone']) {
        const [r, g, bl] = after[k].rgb;
        ok(after[k].is === 'upload' && g > 120 && g > r * 2 && g > bl * 2, `${k} upload not drawn: ${JSON.stringify(after[k])}`);
      }
      // cropped to the screen's shape, not stretched: the picture handed over has the screen's proportion
      const ratio = (x) => x.img[0] / x.img[1];
      ok(Math.abs(ratio(after.laptop) - 3024 / 1964) < 0.01 && Math.abs(ratio(after.phone) - 1320 / 2868) < 0.01, 'picture not cropped to the screen shape ' + JSON.stringify([after.laptop.img, after.phone.img]));
      const hint = await p.evaluate(() => ['#paneLaptop', '#panePhone'].map((s) => document.querySelector(s + ' .ctl.pic .hint').textContent));
      ok(/square\.png/.test(hint[0]) && /wide\.png/.test(hint[1]), 'hints: ' + hint);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(4000);
      const kept = { laptop: await screenColour(fr(), 'laptop'), phone: await screenColour(fr(), 'phone') };
      ok(kept.laptop.is === 'upload' && kept.phone.is === 'upload', 'pictures lost on reload ' + JSON.stringify(kept));
      for (const k of ['laptop', 'phone']) await p.locator(`#pane${k === 'laptop' ? 'Laptop' : 'Phone'} .ctl.pic .reset`).click();
      await p.waitForTimeout(1500);
      const reset = { laptop: await screenColour(fr(), 'laptop'), phone: await screenColour(fr(), 'phone') };
      ok(reset.laptop.is === 'model' && reset.phone.is === 'welcome', 'reset did not bring the starting screens back ' + JSON.stringify(reset));
      ok(reset.phone.rgb.every((v, i) => Math.abs(v - before.phone.rgb[i]) <= 3), 'phone after reset ' + reset.phone.rgb + ' against ' + before.phone.rgb);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(3500);
      ok((await screenColour(fr(), 'laptop')).is === 'model', 'reset not kept after reload');
      console.log('upload drawn', after.laptop.rgb, after.phone.rgb, after.laptop.img, after.phone.img, '| kept', kept.laptop.is, kept.phone.is, '| reset', reset.laptop.is, reset.phone.is);
    }
    if (mode === 'hover') {
      // in the tuner at Fit (the preview narrower than 1200, where the site's own hover rule never fires), with a real pointer
      const p = await open(1440, 900); await p.waitForTimeout(2000);
      const fr = () => p.frame({ url: /grid\.html/ });
      const fw = await p.evaluate(() => document.querySelector('#frame').contentWindow.innerWidth);
      ok(fw < 1200, 'Fit preview is not under 1200 wide: ' + fw);
      const look = (i) => fr().evaluate((i) => { const c = document.querySelectorAll('.wg-card')[i], cs = (e) => getComputedStyle(e);
        return { bg: cs(c).backgroundColor, kind: cs(c.querySelector('.wg-card__kind')).color, tags: cs(c.querySelector('.wg-card__tags > span')).color }; }, i);
      const fb = await p.locator('#frame').boundingBox();
      for (const theme of ['dark', 'light']) {
        if (theme === 'light') { await p.click('[data-theme="light"]'); await p.waitForTimeout(400); }
        for (let i = 0; i < 3; i++) {
          const cb = await fr().evaluate((i) => { const r = document.querySelectorAll('.wg-card')[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 60 }; }, i);
          await p.mouse.move(fb.x + cb.x, fb.y + cb.y, { steps: 4 }); await p.waitForTimeout(700);
          const on = await look(i);
          const want = theme === 'dark' ? ['rgb(250, 250, 249)', 'rgb(250, 250, 250)', 'rgb(249, 249, 248)'] : null;
          const lum = (c) => (c.match(/\d+/g) || []).slice(0, 3).map(Number).reduce((a, b) => a + b, 0) / 3;
          if (theme === 'dark') ok(lum(on.bg) > 235 && lum(on.kind) < 60 && lum(on.tags) < 60, `dark card ${i + 1} on hover ${JSON.stringify(on)}`);
          else ok(lum(on.bg) < 60 && lum(on.kind) > 200 && lum(on.tags) > 200, `light card ${i + 1} on hover ${JSON.stringify(on)}`);
          await p.mouse.move(fb.x + 5, fb.y + 20, { steps: 2 }); await p.waitForTimeout(700);
          const off = await look(i);
          ok(off.bg !== on.bg, `${theme} card ${i + 1} did not turn back`);
          if (i === 0) console.log(theme, 'on', JSON.stringify(on), 'off', JSON.stringify(off));
        }
      }
      console.log('preview width', fw);
    }
    if (mode === 'hoverpose') {
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = () => p.frame({ url: /grid\.html/ }), fb = await p.locator('#frame').boundingBox();
      const state = () => fr().evaluate(() => window.__wg3d.devices.map((d) => ({ kind: d.kind, q: d.pivot.quaternion.toArray().map((v) => +v.toFixed(4)), s: +d.pivot.scale.x.toFixed(4) })));
      const card = (name) => fr().evaluate((n) => { const r = document.querySelector(`[data-card=${n}]`).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }, name);
      const rest = await state();
      ok(await p.evaluate(() => window.__tuner.V.hoverMode) === 'pose', 'hover does not start as Turns and grows');
      const c = await card('framework');
      await p.mouse.move(fb.x + c.l + 40, fb.y + c.t + 120, { steps: 3 }); await p.waitForTimeout(2500);
      const left = await state();
      await p.mouse.move(fb.x + c.r - 40, fb.y + c.b - 80, { steps: 6 }); await p.waitForTimeout(2500);
      const right = await state();
      const lap = (x) => x.find((d) => d.kind === 'laptop');
      const dq = (a, b) => Math.max(...a.q.map((v, i) => Math.abs(v - b.q[i])));
      ok(dq(lap(left), lap(right)) < 0.002, `laptop followed the pointer: ${lap(left).q} vs ${lap(right).q}`);
      ok(dq(lap(left), lap(rest)) > 0.05, 'laptop did not turn on hover');
      const lift = await p.evaluate(() => window.__tuner.V.lapLift);
      ok(Math.abs(lap(left).s - lift) < 0.01, `laptop did not grow to ${lift}: ` + lap(left).s);
      // the turn on hover is Turn sideways about the upright axis on top of the rest pose: angle between rest and hover
      const ang = await fr().evaluate(([a, b]) => { const qa = new (window.__wg3d.devices[0].pivot.quaternion.constructor)(...a), qb = new qa.constructor(...b); return qa.angleTo(qb) * 180 / Math.PI; }, [lap(rest).q, lap(left).q]);
      const side = await p.evaluate(() => window.__tuner.V.lapSide);
      ok(Math.abs(ang - Math.abs(side)) < 0.6, 'hover turn ' + ang.toFixed(2) + ' against Turn sideways ' + side);
      await p.mouse.move(fb.x + 5, fb.y + 20, { steps: 2 }); await p.waitForTimeout(4000);
      const back = await state();
      ok(dq(lap(back), lap(rest)) < 0.01 && Math.abs(lap(back).s - 1) < 0.01, 'laptop did not drift back');
      // the option: follows the pointer
      await p.locator('.seg [data-v="follow"]').click(); await p.waitForTimeout(300);
      await p.mouse.move(fb.x + c.l + 40, fb.y + c.t + 120, { steps: 3 }); await p.waitForTimeout(2000);
      const f1 = await state();
      await p.mouse.move(fb.x + c.r - 40, fb.y + c.b - 80, { steps: 6 }); await p.waitForTimeout(2000);
      const f2 = await state();
      ok(dq(lap(f1), lap(f2)) > 0.05, 'Follows the pointer no longer follows');
      console.log(`pose mode: same pose left and right (${dq(lap(left), lap(right)).toFixed(4)}), turn ${ang.toFixed(2)} deg, scale ${lap(left).s}; drift back ${dq(lap(back), lap(rest)).toFixed(4)}; follow mode moves ${dq(lap(f1), lap(f2)).toFixed(3)}`);
    }
    if (mode === 'pill') {
      const p = await open(1440, 900); await p.waitForTimeout(2500);
      const fr = () => p.frame({ url: /grid\.html/ }), fb = await p.locator('#frame').boundingBox();
      const c = await fr().evaluate(() => { const m = document.querySelector('[data-card=framework] .wg-card__media').getBoundingClientRect(); return { x: m.left + m.width / 2, y: m.top + m.height / 2 }; });
      await p.mouse.move(fb.x + c.x, fb.y + c.y, { steps: 5 }); await p.waitForTimeout(1500);
      const r = await fr().evaluate(() => { const cur = document.querySelector('.site-cursor'), sh = cur && cur.querySelector('.site-cursor__shape');
        return cur && { state: cur.dataset.state, shadow: getComputedStyle(sh).boxShadow, label: getComputedStyle(cur.querySelector('.site-cursor__label')).color, text: cur.textContent.trim() }; });
      ok(r && r.state === 'pill', 'no pill over the card: ' + JSON.stringify(r));
      ok(r && /rgb\(4, 4, 5\) 0px 0px 0px 100px inset/.test(r.shadow), 'pill not filled black: ' + (r && r.shadow));
      ok(r && /rgb\(255, 255, 255\) 0px 0px 0px 3px inset/.test(r.shadow), 'pill outline not white: ' + (r && r.shadow));
      const lum = (c) => (c.match(/\d+/g) || []).slice(0, 3).map(Number).reduce((a, b) => a + b, 0) / 3;
      ok(r && lum(r.label) > 240, 'pill label not white: ' + (r && r.label));
      // and in the pixels: inside the pill's outline the ground is black (the label aside) even over the laptop
      const pr = await fr().evaluate(() => { const b = document.querySelector('.site-cursor__shape').getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; });
      const shot = await p.screenshot({ clip: { x: fb.x + pr.x + 8, y: fb.y + pr.y + 6, width: pr.w - 16, height: pr.h - 12 } });
      await p.screenshot({ path: path.join(require('os').tmpdir(), 'wg3d-pill.png'), clip: { x: fb.x + pr.x - 30, y: fb.y + pr.y - 30, width: pr.w + 60, height: pr.h + 60 } });
      const px = await (await b.newPage()).evaluate(async (b64) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const g = cv.getContext('2d'); g.drawImage(im, 0, 0);
        const d = g.getImageData(0, 0, im.width, im.height).data; let black = 0, n = 0; for (let i = 0; i < d.length; i += 4) { n++; if (d[i] < 16 && d[i + 1] < 16 && d[i + 2] < 16) black++; } return [black / n]; }, shot.toString('base64'));
      ok(px[0] > 0.6, 'pill inside is only ' + (px[0] * 100).toFixed(0) + '% black');
      console.log(JSON.stringify(r), 'black inside', (px[0] * 100).toFixed(0) + '%');
    }
    if (mode === 'island') {
      // the island area of the phone's screen picture, as it is drawn: black on the welcome screen and on a white upload
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = () => p.frame({ url: /grid\.html/ });
      const sample = () => fr().evaluate(() => {
        const d = window.__wg3d.devices.find((x) => x.kind === 'phone'), img = d.screens[0].map.image;
        const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
        const at = (u, v) => [...g.getImageData(Math.round(u * img.width), Math.round(v * img.height), 1, 1).data].slice(0, 3);
        // the island's middle, its ends by the ring and the lens, and a point just outside it
        return { mid: at(0.5, 0.039), left: at(0.35, 0.039), lens: at(0.609, 0.039), outside: at(0.5, 0.09), is: d.screenIs };
      });
      const dark = (c) => Math.max(...c) < 12;
      const w = await sample();
      ok(w.is === 'welcome' && dark(w.mid) && dark(w.left) && dark(w.lens) && !dark(w.outside), 'welcome island ' + JSON.stringify(w));
      const white = await (await b.newPage()).evaluate(() => { const c = document.createElement('canvas'); c.width = 600; c.height = 1300; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 600, 1300); return c.toDataURL('image/png').split(',')[1]; });
      await p.locator('#panePhone input[type=file][aria-label="Screen picture"]').setInputFiles({ name: 'white.png', mimeType: 'image/png', buffer: Buffer.from(white, 'base64') });
      await p.waitForTimeout(1500);
      const u = await sample();
      ok(u.is === 'upload' && dark(u.mid) && dark(u.left) && dark(u.lens) && Math.min(...u.outside) > 240, 'upload island ' + JSON.stringify(u));
      console.log('welcome', JSON.stringify(w), '| white upload', JSON.stringify(u));
    }
    if (mode === 'tabs') {
      const p = await open(1440, 900); await p.waitForTimeout(1500);
      const r = await p.evaluate(() => {
        const keys = (id) => [...document.querySelectorAll(`#${id} [role=slider], #${id} input[id^="f-"], #${id} input[type=color], #${id} input[type=file]`)].map((e) => e.id || e.getAttribute('aria-label') + '@' + (e.closest('.ctl')?.querySelector('.label, .nl')?.textContent || ''));
        const ids = (id) => [...document.querySelectorAll(`#${id} input[id^="f-"]`)].map((e) => e.id.slice(2));
        const prev = document.querySelector('[data-view]')?.closest('details');
        return { top: !!document.querySelector('.top'), tabs: [...document.querySelectorAll('[role=tab]')].map((t) => t.textContent.trim()),
          lap: ids('paneLaptop'), phone: ids('panePhone'), shared: ids('paneShared'),
          lapPics: document.querySelectorAll('#paneLaptop input[type=file], #paneLaptop input[type=color]').length, phonePics: document.querySelectorAll('#panePhone input[type=file], #panePhone input[type=color]').length,
          previewIn: prev && prev.closest('[role=tabpanel]').id, previewOpen: prev && prev.open, previewTitle: prev && prev.querySelector('summary').textContent.trim(),
          foot: !!document.querySelector('.panel .pfoot #sendBtn') && !!document.querySelector('.panel .pfoot [data-saved]'),
          frameTop: document.querySelector('#frameBox').getBoundingClientRect().top };
      });
      ok(!r.top && r.frameTop <= 1, 'top bar still there: ' + JSON.stringify({ top: r.top, frameTop: r.frameTop }));
      ok(JSON.stringify(r.tabs) === JSON.stringify(['Laptop', 'Phone', 'Layout', 'Shared', 'Notes']), 'tabs: ' + r.tabs);
      const lapKeys = ['lapSize', 'lapY', 'lapOpen', 'lapTurn', 'lapTip', 'lapLean'], phoneKeys = ['phoneSize', 'phoneY', 'phoneTurn', 'phoneTip', 'phoneLean'];
      ok(lapKeys.every((k) => r.lap.includes(k)) && r.lap.every((k) => k.startsWith('lap')), 'Laptop tab holds ' + r.lap);
      ok(phoneKeys.every((k) => r.phone.includes(k)) && r.phone.every((k) => k.startsWith('phone')), 'Phone tab holds ' + r.phone);
      ok(!r.shared.some((k) => /^(lap|phone)/.test(k)), 'Shared tab holds a device control: ' + r.shared);
      ok(r.lapPics === 2 && r.phonePics === 2, `case and screen controls: laptop ${r.lapPics}, phone ${r.phonePics}`);
      ok(r.previewIn === 'paneShared' && r.previewOpen === false && r.previewTitle === 'Preview', 'Preview group: ' + JSON.stringify([r.previewIn, r.previewOpen, r.previewTitle]));
      ok(r.foot, 'Saved and Send back not at the foot of the panel');
      await p.click('#tabPhone'); await p.waitForTimeout(200);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(800);
      ok(await p.evaluate(() => document.querySelector('#tabPhone').getAttribute('aria-selected')) === 'true', 'open tab lost on reload');
      await p.click('#sendBtn'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => document.querySelector('#sendDialog')?.open), 'Send back did not open');
      console.log(JSON.stringify({ tabs: r.tabs, lap: r.lap, phone: r.phone, shared: r.shared, preview: r.previewIn }));
    }
    if (mode === 'perhover') {
      // each device has its own hover: zoom, turn and speeds in its own tab
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = () => p.frame({ url: /grid\.html/ }), fb = await p.locator('#frame').boundingBox();
      const tabRows = await p.evaluate(() => ['paneLaptop', 'panePhone', 'paneShared'].map((id) => [...document.querySelectorAll(`#${id} input[id^="f-"]`)].map((e) => e.id.slice(2)).filter((k) => /Side|Updown|Follow|Lift|Back/.test(k))));
      ok(JSON.stringify(tabRows[0]) === JSON.stringify(['lapLift', 'lapSide', 'lapUpdown']), 'Laptop hover rows ' + tabRows[0]);
      ok(JSON.stringify(tabRows[1]) === JSON.stringify(['phoneLift', 'phoneSide', 'phoneUpdown']), 'Phone hover rows ' + tabRows[1]);
      ok(!tabRows[2].length, 'Shared still holds per device hover rows ' + tabRows[2]);
      // set them through the real fields
      for (const [id, v] of [['#f-lapLift', '1.3'], ['#f-phoneLift', '1.05'], ['#f-lapSide', '30'], ['#f-phoneSide', '-5']]) { await p.click(id); await p.fill(id, v); await p.keyboard.press('Enter'); }
      await p.waitForTimeout(300);
      const scales = () => fr().evaluate(() => Object.fromEntries(window.__wg3d.devices.map((d) => [d.kind, +d.pivot.scale.x.toFixed(3)])));
      const at = (n) => fr().evaluate((n) => { const r = document.querySelector(`[data-card=${n}]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 80 }; }, n);
      let c = await at('framework'); await p.mouse.move(fb.x + c.x, fb.y + c.y, { steps: 4 }); await p.waitForTimeout(2500);
      const s1 = await scales();
      ok(Math.abs(s1.laptop - 1.3) < 0.01 && Math.abs(s1.phone - 1) < 0.002, 'laptop hover: ' + JSON.stringify(s1));
      c = await at('haven'); await p.mouse.move(fb.x + c.x, fb.y + c.y, { steps: 4 }); await p.waitForTimeout(4000);
      const s2 = await scales();
      ok(Math.abs(s2.phone - 1.05) < 0.01 && Math.abs(s2.laptop - 1) < 0.01, 'phone hover: ' + JSON.stringify(s2));
      // his old saved values (one hover set for both) carry into each device on the next load
      await p.evaluate((K) => { const s = JSON.parse(localStorage.getItem(K)); const v = s.values; for (const k of Object.keys(v)) if (/^(lap|phone)(Side|Updown|Follow|Lift|Back)$/.test(k)) delete v[k]; Object.assign(v, { side: 21, lift: 1.2, follow: 0.15, back: 0.03, updown: 7 }); localStorage.setItem(K, JSON.stringify(s)); }, 'wg3d-tuner-v3');
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(800);
      const m = await p.evaluate(() => { const V = window.__tuner.V; return [V.lapSide, V.phoneSide, V.lapLift, V.phoneLift, V.phoneUpdown]; });
      ok(JSON.stringify(m) === JSON.stringify([21, 21, 1.2, 1.2, 7]), 'old saved hover not carried over: ' + m);
      console.log('rows', JSON.stringify(tabRows), '| laptop hover', JSON.stringify(s1), '| phone hover', JSON.stringify(s2), '| carried', m);
    }
    // the page on its own at 1440, with the site cursor and the 3D devices, for the hover and layout checks
    const grid = async (w = 1440) => {
      const p = await b.newPage({ viewport: { width: w, height: 1000 } });
      p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(base + 'grid.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
      p.setVals = (v) => p.evaluate((v) => window.postMessage({ type: 'wg3d:set', values: v }, location.origin), v).then(() => p.waitForTimeout(250));
      return p;
    };
    if (mode === 'fadesync') {
      // the Design system card (its square shows): every coloured part, as a share of its own fade from rest to turned
      const p = await grid();
      const PARTS = { ground: ['.wg-card', 'backgroundColor'], name: ['.wg-card__name', 'color'], kind: ['.wg-card__kind', 'color'], arrow: ['.wg-card__arrow', 'color'], tags: ['.wg-card__tags > span', 'color'], square: ['.wg-card__ph', 'backgroundColor'] };
      const read = () => p.evaluate((P) => { const c = document.querySelector('[data-card=design-system]'); const o = {};
        for (const [k, [sel, prop]] of Object.entries(P)) { const el = sel === '.wg-card' ? c : c.querySelector(sel); o[k] = (getComputedStyle(el)[prop].match(/[\d.]+/g) || []).slice(0, 3).map(Number).reduce((a, b) => a + b, 0); }
        return o; }, PARTS);
      const at = (n) => p.evaluate((n) => { const r = document.querySelector(`[data-card=${n}]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 60 }; }, n);
      const ds = await at('design-system'), out = { x: 700, y: 40 };
      await p.mouse.move(out.x, out.y); await p.waitForTimeout(1500);
      const rest = await read();
      await p.mouse.move(ds.x, ds.y); await p.waitForTimeout(1500);
      const turned = await read();
      const frac = (v) => Object.fromEntries(Object.keys(PARTS).map((k) => [k, Math.abs(turned[k] - rest[k]) < 6 ? null : (v[k] - rest[k]) / (turned[k] - rest[k])]));
      for (const k of Object.keys(PARTS)) ok(Math.abs(turned[k] - rest[k]) >= 6, `${k} does not change on hover`);
      const spreads = [];
      for (const [dir, to] of [['in', ds], ['out', out]]) {
        if (dir === 'in') { await p.mouse.move(out.x, out.y); await p.waitForTimeout(1500); }
        await p.mouse.move(to.x, to.y);
        for (const t of [70, 90, 110]) {
          await p.waitForTimeout(t);
          const f = Object.values(frac(await read())).filter((x) => x !== null), sp = Math.max(...f) - Math.min(...f);
          spreads.push([dir, +sp.toFixed(3), +Math.min(...f).toFixed(2), +Math.max(...f).toFixed(2)]);
          ok(sp <= 0.12, `${dir}: parts ${(sp * 100).toFixed(0)}% apart on the fade (${f.map((x) => x.toFixed(2))})`);
        }
      }
      ok(spreads.some(([, , lo, hi]) => lo > 0.05 && hi < 0.95), 'never caught a fade in the middle: ' + JSON.stringify(spreads));
      // Colour fade 0: turned at once
      await p.setVals({ fade: 0 });
      await p.mouse.move(out.x, out.y); await p.waitForTimeout(300); await p.mouse.move(ds.x, ds.y); await p.waitForTimeout(40);
      const f0 = Object.values(frac(await read())).filter((x) => x !== null);
      ok(f0.every((x) => x > 0.95), 'Colour fade 0 still fades: ' + f0.map((x) => x.toFixed(2)));
      console.log('spreads', JSON.stringify(spreads), '| fade 0', f0.map((x) => +x.toFixed(2)));
    }
    if (mode === 'cursorlabel') {
      const p = await grid();
      const at = (n) => p.evaluate((n) => { const r = document.querySelector(`[data-card=${n}]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, n);
      const want = { framework: 'View case study', 'design-system': 'Coming soon', haven: 'View case study' }, seen = [];
      await p.mouse.move(700, 40);
      for (const n of ['framework', 'design-system', 'haven', 'design-system', 'framework', 'haven', 'framework']) {
        const c = await at(n); await p.mouse.move(c.x, c.y, { steps: 12 }); await p.waitForTimeout(120);
        const r = await p.evaluate(() => { const c = document.querySelector('.site-cursor'); return c && { state: c.dataset.state, label: c.querySelector('.site-cursor__label').textContent.trim() }; });
        seen.push([n, r && r.label]);
        ok(r && r.state === 'pill' && r.label === want[n], `${n}: cursor ${JSON.stringify(r)}`);
      }
      console.log(JSON.stringify(seen));
    }
    if (mode === 'bold') {
      const p = await grid(); await p.evaluate(() => document.fonts.ready);
      const r = await p.evaluate(() => ({ heads: [...document.querySelectorAll('.wg-card__name, .wg-card__kind')].map((e) => getComputedStyle(e).fontWeight),
        title: getComputedStyle(document.querySelector('.wg__title')).fontWeight,
        loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '') + ' ' + f.weight) }));
      ok(r.heads.length === 6 && r.heads.every((w) => w === '700'), 'headings not bold: ' + r.heads);
      ok(r.title === '500', 'WRK weight ' + r.title);
      ok(r.loaded.includes('Satoshi 700'), 'Satoshi Bold not loaded: ' + r.loaded);
      console.log(JSON.stringify(r));
    }
    if (mode === 'hoverplus') {
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = () => p.frame({ url: /grid\.html/ });
      const rows = await p.evaluate(() => ['paneLaptop', 'panePhone'].map((id) => [...document.querySelectorAll(`#${id} input[id^="f-"]`)].map((e) => e.id.slice(2))));
      const need = (d) => ['Rise', 'Grow', 'Shift', 'HoverTip', 'HoverLean'].map((k) => d + k);
      ok(need('lap').concat('lapHoverLid').every((k) => rows[0].includes(k)), 'Laptop hover rows: ' + rows[0]);
      ok(need('phone').every((k) => rows[1].includes(k)) && !rows[1].includes('phoneHoverLid'), 'Phone hover rows: ' + rows[1]);
      const zmax = await p.evaluate(() => [...document.querySelectorAll('[role=slider]')].filter((e) => /Zoom on hover/.test(e.closest('.ctl')?.textContent || '')).map((e) => [e.getAttribute('aria-valuemin'), e.getAttribute('aria-valuemax')]));
      ok(zmax.length === 2 && zmax.every(([a, z]) => +a === 0.8 && +z === 1.8), 'Zoom on hover range ' + JSON.stringify(zmax));
      const set = async (v) => { await p.evaluate((v) => { for (const [k, x] of Object.entries(v)) window.__tuner.set(k, x); }, v); await p.waitForTimeout(400); };
      // the drawn device, in the frame's px: top, bottom, left, right
      const geo = () => fr().evaluate(() => Object.fromEntries(window.__wg3d.devices.map((d) => {
        d.renderer.render(d.scene, d.camera);
        const gl = d.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(W * H * 4);
        gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
        let lo = H, hi = -1, l = W, r = -1;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 40) { if (y < lo) lo = y; if (y > hi) hi = y; if (x < l) l = x; if (x > r) r = x; }
        const k = H / d.media.getBoundingClientRect().height;
        return [d.kind, { top: (H - 1 - hi) / k, bottom: (H - lo) / k, left: l / k, right: (r + 1) / k, lid: d.lidAt }];
      })));
      const hover = (n, on) => fr().evaluate(([n, on]) => document.querySelector(`[data-card=${n}]`).dispatchEvent(new PointerEvent(on ? 'pointerenter' : 'pointerleave', { pointerType: 'mouse' })), [n, on]);
      const settle = () => p.waitForTimeout(2500);
      // a hover that only zooms, so the drawn edges can be compared with rest
      // his final values set Rise, Tip, Grow on hover: clear them so each one is tried from a plain zoom
      await set({ phoneSide: 0, phoneUpdown: 0, lapSide: 0, lapUpdown: 0, phoneLift: 1.3, lapLift: 1.2, phoneRise: 0, phoneGrow: 0, phoneShift: 0, phoneHoverTip: 0, phoneHoverLean: 0, lapRise: 0, lapGrow: 0, lapShift: 0, lapHoverTip: 0, lapHoverLean: 0, lapHoverLid: 0 });
      await hover('haven', false); await hover('framework', false); await settle();
      const rest = await geo();
      await hover('haven', true); await settle();
      const g0 = await geo(), log = { rest, g0 };
      ok(Math.abs(g0.phone.bottom - rest.phone.bottom) <= 2, `Grow from 0: bottom moved ${rest.phone.bottom.toFixed(1)} to ${g0.phone.bottom.toFixed(1)}`);
      ok(g0.phone.top < rest.phone.top - 10, 'zoom did not grow the phone');
      await set({ phoneGrow: 100 }); await settle();
      const g1 = await geo(); log.g1 = g1;
      ok(Math.abs(g1.phone.top - rest.phone.top) <= 2.5, `Grow from 100: top moved ${rest.phone.top.toFixed(1)} to ${g1.phone.top.toFixed(1)}`);
      ok(g1.phone.bottom > rest.phone.bottom + 10, 'Grow from 100 did not grow down');
      await set({ phoneGrow: 0, phoneRise: 30 }); await settle();
      const g2 = await geo(); log.g2 = g2;
      ok(Math.abs(rest.phone.bottom - g2.phone.bottom - 30) <= 2, `Rise 30: bottom ${rest.phone.bottom.toFixed(1)} to ${g2.phone.bottom.toFixed(1)}`);
      ok(Math.abs(g2.laptop.bottom - rest.laptop.bottom) <= 1 && Math.abs(g2.laptop.top - rest.laptop.top) <= 1, 'the laptop moved with the phone');
      await set({ phoneRise: 0, phoneShift: 30 }); await settle();
      const g3 = await geo(); log.g3 = g3;
      const cx = (g) => (g.left + g.right) / 2;
      ok(Math.abs(cx(g3.phone) - cx(g0.phone) - 30) <= 2, `Move sideways 30: centre ${cx(g0.phone).toFixed(1)} to ${cx(g3.phone).toFixed(1)}`);
      await set({ phoneShift: 0, phoneHoverTip: 25 }); await settle();
      const g4 = await geo(); log.g4 = g4;
      const diff = (a, b) => Math.max(...['top', 'bottom', 'left', 'right'].map((e) => Math.abs(a[e] - b[e])));
      ok(diff(g4.phone, g0.phone) > 3, 'Tip on hover changed nothing');
      await set({ phoneHoverTip: 0, phoneHoverLean: 25 }); await settle();
      const g5 = await geo(); log.g5 = g5;
      ok(diff(g5.phone, g0.phone) > 3, 'Lean on hover changed nothing');
      await hover('haven', false); await set({ phoneHoverLean: 0, lapHoverLid: -60 });
      await hover('framework', true); await settle();
      const g6 = await geo(); log.g6 = g6;
      const open0 = await fr().evaluate(() => window.__wg3d.S.lapOpen);
      ok(Math.abs(g6.laptop.lid - (open0 - 60)) < 0.5, `Lid on hover: lid at ${g6.laptop.lid}, rest ${open0}`);
      ok(diff(g6.laptop, rest.laptop) > 10, 'Lid on hover changed nothing in the drawing');
      await hover('framework', false); await settle();
      const g7 = await geo();
      ok(Math.abs(g7.laptop.lid - open0) < 0.5 && diff(g7.laptop, rest.laptop) <= 1.5, 'laptop did not come back after hover: ' + JSON.stringify(g7.laptop));
      console.log(JSON.stringify(Object.fromEntries(Object.entries(log).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([d, g]) => [d, [g.top, g.bottom, g.left, g.right].map((x) => +x.toFixed(1))]))]))));
    }
    if (mode === 'layout') {
      // the Layout tab holds every element dimension
      const t = await open(1440, 900);
      const KEYS = ['cardH', 'padX', 'padY', 'kindGap', 'arrow', 'tagGap', 'tagsUp', 'sqRound', 'titleY', 'titleX', 'secTop', 'secBottom', 'rule'];
      const rows = await t.evaluate(() => [...document.querySelectorAll('#paneLayout input[id^="f-"]')].map((e) => e.id.slice(2)));
      ok(KEYS.every((k) => rows.includes(k)), 'Layout tab rows: ' + rows);
      ok(await t.evaluate(() => document.querySelector('#tabLayout')?.textContent.trim()) === 'Layout', 'no Layout tab');
      // each one moves its own box by the set amount, on the page at 1440 (one frame px is one px there)
      const p = await grid();
      const m = () => p.evaluate(() => {
        const R = (e) => e.getBoundingClientRect(), c = document.querySelector('[data-card=design-system]'), cs = getComputedStyle(c);
        const sp = [...c.querySelectorAll('.wg-card__tags > span')], title = document.querySelector('.wg__title'), pg = document.querySelector('.wg-page'), gridEl = document.querySelector('.wg__grid');
        return { cardH: R(c).height, cardW: R(c).width, padX: parseFloat(cs.paddingLeft), padY: parseFloat(cs.paddingTop),
          kindGap: R(c.querySelector('.wg-card__kind')).top - R(c.querySelector('.wg-card__head')).bottom, arrow: R(c.querySelector('.wg-card__arrow')).width,
          tagGap: R(sp[1]).left - R(sp[0]).right, tagsBottom: R(c.querySelector('.wg-card__tags')).bottom, sqRound: parseFloat(getComputedStyle(c.querySelector('.wg-card__ph')).borderTopLeftRadius),
          titleH: R(title).height, titleX: parseFloat(getComputedStyle(title).paddingLeft), secTop: R(title).top - R(pg).top, secBottom: parseFloat(getComputedStyle(pg).paddingBottom), /* the page is at least a window tall, so the padding, not the gap to its end */
          rule: parseFloat(getComputedStyle(gridEl).borderTopWidth), ruleTitle: parseFloat(getComputedStyle(title).borderTopWidth),
          fade: getComputedStyle(c).transitionDuration };
      });
      const d0 = await m(), out = {};
      const near = (a, b, what) => ok(Math.abs(a - b) <= 1, `${what}: ${(+a).toFixed(1)}, wanted ${(+b).toFixed(1)}`);
      const tries = [
        [{ cardH: 600 }, (d) => near(d.cardH, d.cardW * 600 / 480, 'Card height 600')],
        [{ padX: 64 }, (d) => near(d.padX, 64, 'Padding sides 64')],
        [{ padY: 20 }, (d) => near(d.padY, 20, 'Padding top and bottom 20')],
        [{ kindGap: 22 }, (d) => near(d.kindGap, 22, 'Gap between heading lines 22')],
        [{ arrow: 28 }, (d) => near(d.arrow, 28, 'Arrow size 28')],
        [{ tagGap: 24 }, (d) => near(d.tagGap, 24, 'Gap between tags 24')],
        [{ tagsUp: 40 }, (d) => near(d0.tagsBottom - d.tagsBottom, 40, 'Tags up 40')],
        [{ sqRound: 24 }, (d) => near(d.sqRound, 24, 'Square corners 24')],
        [{ titleY: 50 }, (d) => near(d.titleH - d0.titleH, 44, 'Title padding 50 (2 x 22 more)')],
        [{ titleX: 90 }, (d) => near(d.titleX, 90, 'Title padding sides 90')],
        [{ secTop: 200 }, (d) => near(d.secTop, 200, 'Space above 200')],
        [{ secBottom: 180 }, (d) => near(d.secBottom, 180, 'Space below 180')],
        [{ rule: 3 }, (d) => { near(d.rule, 3, 'Hairlines 3 (cards)'); near(d.ruleTitle, 3, 'Hairlines 3 (title)'); }],
        [{ rule: 0 }, (d) => near(d.rule + d.ruleTitle, 0, 'Hairlines 0')],
      ];
      const DEF = await p.evaluate((K) => Object.fromEntries(K.map((k) => [k, globalThis.WG3D.DEFAULTS[k]])), KEYS);
      ok(d0.padX === 40 && d0.padY === 40 && Math.abs(d0.cardH - d0.cardW * 507 / 480) <= 1 && d0.secTop === 108 && d0.secBottom === 108 && d0.rule === 1, 'starting values are not the frame: ' + JSON.stringify(d0));
      for (const [v, test] of tries) { await p.setVals(v); const d = await m(); test(d); out[Object.keys(v)[0]] = Object.values(v)[0]; await p.setVals(DEF); }
      const back = await m();
      ok(JSON.stringify(back) === JSON.stringify(d0), 'starting values do not bring the frame back');
      console.log('start', JSON.stringify(d0), '| tried', JSON.stringify(out));
    }
    if (mode === 'motionsync') {
      // the tuner: one Hover timing in Shared, Hover; no speeds and no fade anywhere else
      const t = await open(1440, 900);
      const where = await t.evaluate(() => [...document.querySelectorAll('input[id^="f-"]')].filter((e) => /^f-(fade|\w+(Follow|Back))$/.test(e.id)).map((e) => [e.id.slice(2), e.closest('[role=tabpanel]').id, e.closest('details')?.querySelector('summary')?.textContent.trim()]));
      ok(JSON.stringify(where) === JSON.stringify([['fade', 'paneShared', 'Hover']]), 'timing controls: ' + JSON.stringify(where));
      // the page: the card's colour and the devices' hover progress at the same moments, in and out
      const p = await grid(); await p.waitForTimeout(2500);
      const read = (n) => p.evaluate((n) => { const c = document.querySelector(`[data-card=${n}]`), d = window.__wg3d.devices.find((x) => x.card === c);
        return { bg: (getComputedStyle(c).backgroundColor.match(/[\d.]+/g) || []).slice(0, 3).map(Number).reduce((a, b) => a + b, 0), h: d.h }; }, n);
      const at = (n) => p.evaluate((n) => { const r = document.querySelector(`[data-card=${n}]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 60 }; }, n);
      const out = { x: 700, y: 40 }, log = [];
      for (const [n, ms] of [['haven', 400], ['framework', 400], ['haven', 900]]) {
        await p.setVals({ fade: ms });
        const c = await at(n); await p.mouse.move(out.x, out.y); await p.waitForTimeout(ms + 600);
        const rest = await read(n); await p.mouse.move(c.x, c.y); await p.waitForTimeout(ms + 600);
        const full = await read(n);
        ok(full.h > 0.999 && rest.h < 0.001, `${n}: hover progress did not run 0 to 1 (${rest.h}, ${full.h})`);
        for (const [dir, to] of [['in', c], ['out', out]]) {
          if (dir === 'in') { await p.mouse.move(out.x, out.y); await p.waitForTimeout(ms + 600); }
          await p.mouse.move(to.x, to.y);
          for (const w of [ms * 0.15, ms * 0.25, ms * 0.3]) {
            await p.waitForTimeout(w);
            const v = await read(n), colour = (v.bg - rest.bg) / (full.bg - rest.bg), diff = Math.abs(colour - v.h);
            log.push([n, ms, dir, +colour.toFixed(3), +v.h.toFixed(3)]);
            ok(diff <= 0.08, `${n} ${ms} ms ${dir}: card colour at ${(colour * 100).toFixed(0)}%, device at ${(v.h * 100).toFixed(0)}%`);
          }
        }
      }
      ok(log.some(([, , , c]) => c > 0.1 && c < 0.9), 'never caught the move in the middle: ' + JSON.stringify(log));
      // timing 0: both at once
      await p.setVals({ fade: 0 }); const c = await at('haven');
      await p.mouse.move(out.x, out.y); await p.waitForTimeout(300); await p.mouse.move(c.x, c.y); await p.waitForTimeout(50);
      const z = await read('haven'); ok(z.h > 0.999, 'timing 0: device at ' + z.h);
      console.log(JSON.stringify(log));
    }
    if (mode === 'final') {
      // his two screen pictures (MKDAF.png on the laptop, hvn.png on the phone) are the starting screens, kept in the
      // page's own files so the site gets them too, and drawn on each device with no upload in the browser
      const files = { laptop: path.join(ROOT, 'assets/screens/laptop-screen.webp'), phone: path.join(ROOT, 'assets/screens/phone-screen.webp') };
      for (const [k, f] of Object.entries(files)) ok(fs.existsSync(f) && fs.statSync(f).size > 10000, `${k} screen picture missing: ${f}`);
      const p = await open(1440, 900); await p.waitForTimeout(3500);
      const fr = p.frame({ url: /grid\.html/ });
      for (const kind of ['laptop', 'phone']) {
        const c = await screenColour(fr, kind);
        ok(c.is === 'his', `${kind} screen is ${c.is}, not his picture`);
        ok(c.img && (kind === 'laptop' ? c.img[0] / c.img[1] > 1.4 && c.img[0] / c.img[1] < 1.7 : c.img[1] / c.img[0] > 2 && c.img[1] / c.img[0] < 2.3), `${kind} picture shape ${c.img}`);
        console.log(kind, JSON.stringify(c));
      }
    }
    if (mode === 'toolcheck') {
      const tc = '/home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs';
      let out = '';
      // run it as a child without blocking, since this process is serving the page it loads
      const kit = '/home/user/ritacompany/claude-harness/skills/tool-defaults/starter/inline.mjs';
      require('child_process').execFileSync('node', [kit, path.join(ROOT, 'index.html'), path.join(ROOT, 'index.inline.html')]);
      out = await new Promise((res) => require('child_process').execFile('node', [tc, base + 'index.inline.html', '--out', path.join(require('os').tmpdir(), 'wg3d-toolcheck')], { encoding: 'utf8', timeout: 240000 }, (e, so, se) => res((so || '') + (se || ''))));
      console.log(out.trim().split('\n').slice(-12).join('\n'));
      ok(/tool-check passed/.test(out), 'tool-check did not pass');
    }
  } catch (e) { fails.push('crashed: ' + e.message); }
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  await b.close(); server.close();
  if (fails.length) { console.log('FAILED\n- ' + fails.join('\n- ')); process.exit(1); }
  console.log(`${mode} check passed`);
})();
