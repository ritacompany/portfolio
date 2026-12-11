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
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.glb': 'model/gltf-binary' };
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
      const sl = p.locator('[aria-label="Both"][role="slider"]');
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
      ok(/Laptop turn: 47\.3°/.test(sent) && /Version: Light/.test(sent), 'Send back text wrong: ' + sent);
      console.log('after reload', JSON.stringify(back), JSON.stringify(fr), '| send:', sent.replace(/\n/g, ' / '));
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
    if (mode === 'spacing') {
      // in the real tuner: move the square, centre the devices in it, and read the live gaps line
      const p = await open(1440, 900);
      await p.waitForTimeout(3000);
      const fr = () => p.frame({ url: /grid\.html/ });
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
        ok(Math.abs(b.phTop - a.phTop - (40 - (b.side - a.side) / 2)) <= 2 || Math.abs((b.phTop + b.phBottom) / 2 - (a.phTop + a.phBottom) / 2 - 40) <= 2, `${a.kind}: square did not move down 40 (${a.phTop} to ${b.phTop})`);
        ok(Math.abs(b.side / a.side - 1.2) <= 0.02, `${a.kind}: square not 1.2 times (${a.side} to ${b.side})`);
        ok(Math.abs(b.bottom - b.phBottom) <= 1.5, `${a.kind}: device left the square's bottom edge (${b.bottom.toFixed(1)} against ${b.phBottom})`);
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
      const g = await p.evaluate(() => {
        const r = (e) => { const b = e.getBoundingClientRect(); return { x: b.left, y: b.top + scrollY, w: b.width, h: b.height }; };
        return { dark: document.querySelector('.wg-page').classList.contains('wg-dark'), title: r(document.querySelector('.wg__title')),
          cards: [...document.querySelectorAll('.wg-card')].map((c) => ({ card: r(c), name: r(c.querySelector('.wg-card__name')), kind: r(c.querySelector('.wg-card__kind')), ph: r(c.querySelector('.wg-card__ph')), tags: r(c.querySelector('.wg-card__tags > span')), tagsBox: r(c.querySelector('.wg-card__tags')), text: c.querySelector('.wg-card__kind').textContent })) };
      });
      const near = (a, b, what) => ok(Math.abs(a - b) <= 2, `${what}: ${a.toFixed(1)} against Figma ${b}`);
      ok(g.dark, 'not opening in Dark');
      near(g.title.y, 111.5, 'title top'); near(g.title.h, 208, 'title band height');
      const T = 111.5 + 208, kinds = ['Framework', 'Design system', 'LGBTQIA + teen app'];
      g.cards.forEach((c, i) => {
        near(c.card.x, 480 * i + (i ? 0 : 0), `card ${i + 1} left`); near(c.card.w, 480, `card ${i + 1} width`); near(c.card.h, 507, `card ${i + 1} height`);
        near(c.name.y, T + 41, `card ${i + 1} name top`); near(c.kind.y, T + 41 + 26, `card ${i + 1} second line top`);
        near(c.ph.y, T + 41 + 134.86, `card ${i + 1} square top`); near(c.ph.w, 187.28, `card ${i + 1} square size`);
        near(c.ph.x + c.ph.w / 2, 480 * i + 240, `card ${i + 1} square centre`);
        near(c.tags.y, T + 41 + 414, `card ${i + 1} tags top`); near(c.tagsBox.x + c.tagsBox.w / 2, 480 * i + 240, `card ${i + 1} tags centre`);
        ok(c.text === kinds[i], `card ${i + 1} second line "${c.text}"`);
      });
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
      ok(Math.abs(sizes[1440].head - 24) < 0.1 && Math.abs(sizes[1440].title - 199) < 0.5, 'not the Figma sizes at 1440');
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
