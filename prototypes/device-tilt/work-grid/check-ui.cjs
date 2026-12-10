// Checks for the work grid tuner (GATES.md). Serves page/ on a local port, drives it in Chromium and prints
// "<mode> check passed" only when every assertion holds. Modes: resize collapse sliders taste state gap toolcheck.
// The models are not in git (page/dev3d/ is ignored): copy laptop.glb and phone.glb there first; the gap check
// fails without them.
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
let chromium;
for (const where of [undefined, '/opt/node22/lib/node_modules', '/usr/local/lib/node_modules', '/usr/lib/node_modules']) {
  try { chromium = (where ? require(require.resolve('playwright', { paths: [where] })) : require('playwright')).chromium; break; } catch {}
}
const mode = process.argv[2];
const ROOT = path.join(__dirname, 'page');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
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
    return p;
  };
  try {
    if (mode === 'resize') {
      const p = await open();
      const panelW = () => p.evaluate(() => document.querySelector('#panel').getBoundingClientRect().width);
      const stageW = () => p.evaluate(() => document.querySelector('#stage').getBoundingClientRect().width);
      const w0 = await panelW(), s0 = await stageW();
      const e = await p.locator('#edge').boundingBox();
      await p.mouse.move(e.x + e.width / 2, 400); await p.mouse.down();
      for (let i = 1; i <= 20; i++) await p.mouse.move(e.x + e.width / 2 - i * 10, 400);
      await p.mouse.up(); await p.waitForTimeout(300);
      const w1 = await panelW(), s1 = await stageW();
      ok(Math.abs(w1 - (w0 + 200)) <= 3, `panel width after a 200 px drag: ${w0} to ${w1}`);
      ok(Math.abs((s0 - s1) - (w1 - w0)) <= 3, `stage did not follow: ${s0} to ${s1}`);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(400);
      ok(Math.abs((await panelW()) - w1) <= 2, 'width lost on reload');
      await p.locator('#edge').dblclick(); await p.waitForTimeout(200);
      ok(Math.abs((await panelW()) - 340) <= 2, 'double click did not restore 340');
      console.log(`panel ${w0} -> ${w1} -> reload ${w1} -> default ${await panelW()}`);
    }
    if (mode === 'collapse') {
      const p = await open();
      const s0 = await p.evaluate(() => document.querySelector('#stage').getBoundingClientRect().width);
      await p.click('#panel-toggle'); await p.waitForTimeout(300);
      const vis = await p.evaluate(() => getComputedStyle(document.querySelector('#panel')).visibility);
      const s1 = await p.evaluate(() => document.querySelector('#stage').getBoundingClientRect().width);
      ok(vis === 'hidden', 'panel still visible after hide');
      ok(s1 >= 1440 - 1, `stage did not take the room: ${s0} to ${s1}`);
      ok(await p.getAttribute('#panel-toggle', 'aria-expanded') === 'false', 'toggle aria-expanded not false');
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(400);
      ok(await p.evaluate(() => getComputedStyle(document.querySelector('#panel')).visibility) === 'hidden', 'hidden state lost on reload');
      await p.click('#panel-toggle'); await p.waitForTimeout(300);
      ok(await p.evaluate(() => getComputedStyle(document.querySelector('#panel')).visibility) === 'visible', 'panel did not come back');
      const m = await open(390, 844);
      ok(await m.evaluate(() => getComputedStyle(document.querySelector('#panel')).visibility) === 'hidden', 'phone: panel should start hidden');
      await m.click('#panel-toggle'); await m.waitForTimeout(300);
      const r = await m.evaluate(() => { const b = document.querySelector('#panel').getBoundingClientRect(); return { l: b.left, r: b.right, w: innerWidth }; });
      ok(r.l >= 0 && r.r <= r.w + 1, `phone: panel spills ${JSON.stringify(r)}`);
      console.log(`stage ${s0} -> ${s1}; phone panel ${JSON.stringify(r)}`);
    }
    if (mode === 'sliders') {
      const p = await open();
      const sl = p.locator('[aria-label="Size of both"][role="slider"]');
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
      // typed value kept exactly
      await p.click('#c-size-num'); await p.waitForTimeout(100);
      await p.fill('#c-size-num', '1.237'); await p.keyboard.press('Enter');
      ok(await p.evaluate(() => window.__tuner.V.size) === 1.237, 'typed 1.237 not kept');
      // scrub the number field
      const nb = await p.locator('.tu-num:has(#c-lapTip-num)').boundingBox();
      const before = await p.evaluate(() => window.__tuner.V.lapTip);
      await p.mouse.move(nb.x + 20, nb.y + nb.height / 2); await p.mouse.down();
      for (let i = 1; i <= 30; i++) await p.mouse.move(nb.x + 20 + i, nb.y + nb.height / 2);
      await p.mouse.up();
      const after = await p.evaluate(() => window.__tuner.V.lapTip);
      ok(after > before + 5, `scrub moved lapTip ${before} to ${after}`);
      // values reach the preview frame
      await p.waitForTimeout(200);
      const inFrame = await p.frame({ url: /grid\.html/ }).evaluate(() => window.__wg3d && window.__wg3d.S.size);
      ok(inFrame === 1.237, `frame got size ${inFrame}`);
      console.log(`distinct ${distinct}/201, avg step ${avg.toFixed(5)}, max ${max.toFixed(5)}, scrub ${before} -> ${after}, frame size ${inFrame}`);
    }
    if (mode === 'taste') {
      const p = await open();
      const r = await p.evaluate(() => {
        const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number).slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };
        const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; } return 'rgb(0,0,0)'; };
        const out = { small: [], contrast: [], tab: [], slow: [], sel: [] };
        const chrome = document.querySelectorAll('.tu-bar, .tu-panel');
        for (const root of chrome) for (const el of root.querySelectorAll('button, [role="slider"], input, .tu-num, [role="separator"]')) {
          const b = el.getBoundingClientRect(); if (!b.width || getComputedStyle(el).visibility === 'hidden') continue;
          if (b.height < 24 || (b.width < 24 && el.getAttribute('role') !== 'separator')) out.small.push(el.className || el.tagName);
        }
        for (const root of chrome) for (const el of root.querySelectorAll('*')) {
          if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || el.closest('.is-off')) continue;
          const a = lum(cs.color), c = lum(bgOf(el)), ratio = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
          if (ratio < 4.5) out.contrast.push(`${el.textContent.trim().slice(0, 20)} ${ratio.toFixed(2)}`);
        }
        for (const el of document.querySelectorAll('.tu-num input')) if (!/tabular-nums/.test(getComputedStyle(el).fontVariantNumeric)) out.tab.push(el.id);
        for (const el of document.querySelectorAll('.tu *, .tu')) {
          const ds = getComputedStyle(el).transitionDuration.split(',').map((s) => parseFloat(s) * (s.includes('ms') ? 1 : 1000));
          if (ds.some((d) => d > 300)) out.slow.push(el.className);
        }
        for (const el of document.querySelectorAll('[aria-checked="true"]')) {
          const cs = getComputedStyle(el), off = el.parentElement.querySelector('[aria-checked="false"]'), co = off && getComputedStyle(off);
          const cues = [cs.backgroundColor !== co.backgroundColor, cs.borderTopColor !== co.borderTopColor, cs.color !== co.color].filter(Boolean).length;
          if (cues < 2) out.sel.push(el.textContent);
        }
        return out;
      });
      const css = require('fs').readFileSync(path.join(ROOT, 'css/tuner.css'), 'utf8');
      // every :hover rule sits inside an @media (hover: hover) block
      const outside = css.replace(/@media \(hover: hover\)[^{]*\{([^{}]*\{[^{}]*\})*[^{}]*\}/g, '').match(/[^{}]*:hover[^{}]*\{/g) || [];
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
      await p.click('[data-set="theme"][data-value="dark"]'); await p.waitForTimeout(300);
      ok(await frameEval(() => document.querySelector('.wg-page').classList.contains('wg-dark')), 'Dark did not reach the preview');
      await p.click('[data-view="390"]'); await p.waitForTimeout(300);
      ok(await p.evaluate(() => document.querySelector('#frame').style.width) === '390px', 'Phone width not applied');
      ok(await frameEval(() => innerWidth) === 390, 'preview not 390 wide');
      await p.click('.tu-opts [data-v="on"]'); await p.waitForTimeout(200);
      await p.evaluate(() => window.__tuner.set('lapTurn', 47.3));
      await p.waitForTimeout(400);
      await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(800);
      const back = await p.evaluate(() => ({ theme: window.__tuner.V.theme, view: window.__tuner.ui.view, sq: window.__tuner.V.square, t: window.__tuner.V.lapTurn }));
      const fr = await frameEval(() => ({ dark: document.querySelector('.wg-page').classList.contains('wg-dark'), t: window.__wg3d.S.lapTurn, sq: document.documentElement.dataset.devSquare }));
      ok(back.theme === 'dark' && back.view === 390 && back.sq === 'on' && back.t === 47.3, 'tuner lost values on reload ' + JSON.stringify(back));
      ok(fr.dark && fr.t === 47.3 && fr.sq === 'on', 'preview lost values on reload ' + JSON.stringify(fr));
      console.log('after reload', JSON.stringify(back), JSON.stringify(fr));
    }
    if (mode === 'gap') {
      const has = fs.existsSync(path.join(ROOT, 'dev3d/laptop.glb')) && fs.existsSync(path.join(ROOT, 'dev3d/phone.glb'));
      ok(has, 'models missing from page/dev3d/');
      if (has) for (const theme of ['light', 'dark']) for (const view of [1440, 1000, 390]) {
        const ctx = await b.newContext({ viewport: { width: view, height: 1000 } });
        const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
        await p.goto(base + 'grid.html', { waitUntil: 'networkidle' });
        await p.evaluate(([t]) => window.postMessage({ type: 'wg3d:set', values: { theme: t, square: 'off' } }, location.origin), [theme]);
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
    if (mode === 'toolcheck') {
      const tc = '/home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs';
      let out = '';
      // run it as a child without blocking, since this process is serving the page it loads
      out = await new Promise((res) => require('child_process').execFile('node', [tc, base, '--out', path.join(require('os').tmpdir(), 'wg3d-toolcheck')], { encoding: 'utf8', timeout: 240000 }, (e, so, se) => res((so || '') + (se || ''))));
      console.log(out.trim().split('\n').slice(-12).join('\n'));
      ok(/tool-check passed/.test(out), 'tool-check did not pass');
    }
  } catch (e) { fails.push('crashed: ' + e.message); }
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  await b.close(); server.close();
  if (fails.length) { console.log('FAILED\n- ' + fails.join('\n- ')); process.exit(1); }
  console.log(`${mode} check passed`);
})();
