// node check-ui.cjs <rest|margins|reference|ends|follow|state|calm|taste> [page.html]. Each prints "<name> check passed" only when every assertion holds.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const url = 'file://' + path.resolve(process.argv[3] || path.join(__dirname, 'index.html')), what = process.argv[2];
const bad = []; const ok = (c, m) => { if (!c) bad.push(m); };
const open = async (b, o = {}) => { const p = await b.newPage({ viewport: { width: 1440, height: 900 }, ...o }); p.on('pageerror', (e) => bad.push('page error ' + e.message)); await p.goto(url); await p.mouse.move((o.viewport ? o.viewport.width : 1440) - 60, 880); await p.waitForTimeout(400); return p; };
const T = {
  async rest(b) { // at rest the drawn word is the Figma word
    const p = await open(b, { viewport: { width: 1461 + 384, height: 900 } });
    await p.evaluate(() => { __t.change({ intro: false, figmaRight: 1424.4 }); }); await p.waitForTimeout(2500);
    const shot = (await p.screenshot({ clip: { x: 0, y: 0, width: 1461, height: 800 } })).toString('base64'), ref = fs.readFileSync(path.join(__dirname, 'reference/hero-option-4-figma.png')).toString('base64');
    const r = await p.evaluate(async ([a, c]) => {
      const px = async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = 1023; k.height = 560; const x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 1023, 560); return x.getImageData(0, 0, 1023, 340).data; };
      const A = await px(a), B = await px(c); let word = 0, off = 0; for (let i = 0; i < A.length; i += 4) { if (B[i] > 128) word++; if (Math.abs(A[i] - B[i]) > 110) off++; } return { word, off };
    }, [shot, ref]);
    console.log(r); ok(r.word > 50000, 'reference is empty'); ok(r.off / r.word < 0.004, 'differs from Figma by ' + r.off + ' of ' + r.word);
  },
  async margins(b) { // drawn pixels at 3x, since the K ends in a sharp corner: the word stops the same distance from both sides of the page, at rest and stretched, at each width
    const p = await open(b, { deviceScaleFactor: 3 }); await p.evaluate(() => __t.change({ intro: false }));
    for (const w of ['Desktop', 'Tablet', 'Phone']) for (const s of [0, 1.5, 3.2, 6.8]) { await p.getByRole('button', { name: w, exact: true }).click(); await p.evaluate((s) => seek(s), s);
      const r = await p.evaluate(() => { const c = __t.cells()[0], cv = c.root.querySelector('canvas'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height), W = cv.width; let a = W, z = 0; for (let i = 3; i < d.data.length; i += 4) if (d.data[i] > 40) { const x = ((i - 3) / 4) % W; if (x < a) a = x; if (x > z) z = x; } return [a / 3 - c.ox, c.w - c.ox - (z + 1) / 3].map((x) => +(x / c.scale).toFixed(1)); });
      console.log(w, s, r); ok(Math.abs(r[0] - r[1]) < 1, w + ' at ' + s + ' s: ' + r); }
    // someone who already used the tuner gets matching margins too
    await p.evaluate(() => { const k = 'stretch-wordmark-v1', o = JSON.parse(localStorage[k]); delete o.v.side; o.v.left = 14.2; o.v.right = 1424.4; o.v.stretch = 55; localStorage[k] = JSON.stringify(o); }); await p.reload(); ok(await p.evaluate(() => __t.v.side === 14.2 && __t.v.stretch === 55 && !('right' in __t.v)), 'old saved values');
  },
  async reference(b) { // the OMSE start point against that site's own sum, worked out separately here with 200 strips
    const p = await open(b);
    const r = await p.evaluate(() => { const c = { ...__t.START, ...__t.PRESETS[1][2], idle: 'off' }; const out = [];
      for (const m of [0.02, 0.25, 0.5, 0.7, 0.97]) { const e = Stretch.create(c, null); for (let i = 0; i < 1200; i++) e.step(1 / 60, { x: m, y: 0.5 }); const f = e.frame(), j = Math.pow((m - 0.5) * 2, 3), w = []; let s = 0; for (let i = 0; i < 200; i++) { const q = Math.pow(1 - Math.abs((j + 1) / 2 - (i + 0.5) / 200), 10); w.push(q); s += q; } let t = 0, worst = 0; w.forEach((q, i) => { t += q / s; worst = Math.max(worst, Math.abs(t - f.x((i + 1) / 200))); }); out.push(+worst.toFixed(4)); } return out; });
    console.log('worst gap, share of the word, at five cursor places', r); r.forEach((x) => ok(x < 0.008, 'off by ' + x));
  },
  async ends(b) { // every control at both ends changes the picture, keeps the width fixed and never folds
    const p = await open(b);
    const r = await p.evaluate(() => {
      const w = Stretch.word(GLYPHS[500], 507.4, [-9, -9, -7, -9], 0), res = [];
      const trace = (c) => { const e = Stretch.create(c, w.letters), o = []; let bad = ''; if (c.intro) e.load();
        for (let i = 0; i < 900; i++) { const t = i / 60, on = t > 2.5 && t < 7; e.step(1 / 60, on ? { x: t < 5 ? 0.1 + 0.32 * (t - 2.5) : 0.9, y: 0.2 } : null); if (i % 9 === 0) { const f = e.frame(); let l = -1; for (let u = 0; u <= 1.0001; u += 0.02) { const x = f.x(Math.min(1, u)); if (!(x > l)) bad = 'folds'; l = x; if (i % 27 === 0) o.push(x); } if (Math.abs(f.x(0)) > 1e-9 || Math.abs(f.x(1) - 1) > 1e-6) bad = 'width moved'; o.push(f.y(0.3), f.opacity); } } return { o, bad }; };
      const diff = (a, c) => Math.max(...a.o.map((x, i) => Math.abs(x - c.o[i])));
      const onlyPage = ['squash', 'squashOver', 'weight', 'height', 'top', 'side', 'tracking', 'ink', 'ground', 'area'];
      for (const c of __t.ALL) { if (onlyPage.includes(c.k)) continue; let base = { ...__t.START, idle: ['sweep', 'range', 'idleAmount'].includes(c.k) ? 'away' : 'off', peak: 2, exit: 600 };
        if (c.k === 'wait') base.exit = 200;
        const vals = c.t === 'range' ? [c.min, c.max] : c.t === 'switch' ? [false, true] : c.opts.map((o) => o[0]); const tr = vals.map((x) => trace({ ...base, [c.k]: x })); tr.forEach((q, i) => q.bad && res.push(c.name + ' at ' + vals[i] + ' ' + q.bad));
        const d = diff(tr[0], tr[tr.length - 1]); if (!(d > 0.01)) res.push(c.name + ' does nothing (' + d + ')'); }
      return res; });
    r.forEach((x) => bad.push(x));
    // the ones that act on the page: compare the drawn picture
    const shot = async (v, sc = 0) => { await p.evaluate(([v, sc]) => { __t.change({ ...__t.START, intro: false, ...v }); const s = document.getElementById('scroll'); s.value = sc; s.dispatchEvent(new Event('input')); seek(3); }, [v, sc]); return (await p.screenshot({ clip: { x: 0, y: 0, width: 1056, height: 500 } })).toString('base64'); };
    for (const [k, a, z, sc, o] of [['squash', 0, 100, 200], ['squashOver', 100, 800, 90, { squash: 100 }], ['weight', '400', '700'], ['height', 80, 700], ['top', 40, 300], ['side', 0, 200], ['tracking', -6, 20], ['ink', '#f2f1f8', '#ff0000'], ['ground', '#040405', '#223344']]) ok((await shot({ ...o, [k]: a }, sc)) !== (await shot({ ...o, [k]: z }, sc)), k + ' does nothing');
    const area = await p.evaluate(() => ['word', 'hero', 'page'].map((a) => { __t.change({ area: a, intro: false }); return [[700, 200], [700, 700], [700, 1000]].map(([x, y]) => !!__t.cells()[0].toWord(x, y - 0)).join(); }));
    console.log(area); ok(new Set(area).size === 3, 'area options agree: ' + area);
  },
  async follow(b) {
    const p = await open(b); const r = await p.evaluate(() => { const out = {}; const run = (c) => { const e = Stretch.create({ ...__t.START, track: 0, margin: 0, ...c }, null); for (let i = 0; i < 600; i++) e.step(1 / 240, { x: 0.2, y: 0.5 }); const xs = []; for (let i = 0; i < 1440; i++) { e.step(1 / 240, { x: 0.8, y: 0.5 }); xs.push((e.state.x - 0.2) / 0.6); } return xs; };
      for (const f of ['glide', 'spring']) for (const time of [300, 650, 2000]) { const x = run({ follow: f, time }); out[f + time] = [x.findIndex((q) => q >= 0.95) / 240, Math.max(...x)]; } out.past = Math.max(...run({ past: 60 }));
      const e = Stretch.create({ ...__t.START, track: 0 }, null); let l = null, jump = 0; for (let i = 0; i < 400; i++) { e.step(1 / 120, { x: i % 60 < 30 ? 0.9 : 0.1, y: 0.5 }); if (l !== null) jump = Math.max(jump, Math.abs(e.state.x - l)); l = e.state.x; } out.jump = jump; return out; });
    console.log(r); for (const k in r) if (Array.isArray(r[k])) { const t = +k.match(/\d+/)[0] / 1000; ok(Math.abs(r[k][0] - t) < t * 0.08 + 0.01, k + ' arrives at ' + r[k][0]); ok(r[k][1] < 1.001, k + ' goes past'); } ok(r.past > 1.05, 'Goes past does nothing'); ok(r.jump < 0.06, 'jumps on reversal ' + r.jump);
  },
  async state(b) {
    const p = await open(b), get = (k) => p.evaluate((k) => __t.v[k], k), num = (k) => p.locator(`input[type=number][data-k=${k}]`);
    await num('stretch').fill('41'); ok((await get('stretch')) === 41, 'typed value'); await p.locator('#undo').click(); ok((await get('stretch')) === 80, 'undo'); await p.locator('#redo').click(); ok((await get('stretch')) === 41, 'redo');
    const rb = await p.locator('input[type=range][data-k=reach]').boundingBox(); await p.mouse.move(rb.x + rb.width * 0.26, rb.y + 17); await p.mouse.down(); const seen = new Set(); for (let i = 0; i < 60; i++) { await p.mouse.move(rb.x + rb.width * 0.26 + i, rb.y + 17); seen.add(await get('reach')); } await p.mouse.up(); ok(seen.size > 50, 'slider steps ' + seen.size);
    const g = await p.locator('#gShape').boundingBox(), r0 = await get('reach'), s0 = await get('stretch'); await p.mouse.move(g.x + 250, g.y + 60); await p.mouse.down(); await p.mouse.move(g.x + 280, g.y + 40, { steps: 4 }); await p.mouse.up(); ok((await get('reach')) > r0 && (await get('stretch')) > s0, 'stretch graph drag');
    await p.locator('#gFollow').scrollIntoViewIfNeeded(); const h = await p.locator('#gFollow').boundingBox(), t0 = await get('time'); await p.mouse.move(h.x + 80, h.y + 70); await p.mouse.down(); await p.mouse.move(h.x + 130, h.y + 50, { steps: 4 }); await p.mouse.up(); ok((await get('time')) > t0 && (await get('past')) > 0, 'follow graph drag');
    await p.fill('#keepName', 'Mine'); await p.click('#keep'); const kept = await p.evaluate(() => JSON.stringify(__t.v));
    await p.click('[data-preset=omse]'); ok((await get('peak')) === 1.15, 'preset'); await p.getByRole('button', { name: /^Mine/ }).click(); ok((await p.evaluate(() => JSON.stringify(__t.v))) === kept, 'saved version comes back');
    await p.selectOption('#compare', 'omse'); ok((await p.locator('.cell').count()) === 2, 'compare'); for (const n of ['Tablet', 'Phone', 'Desktop']) await p.getByRole('button', { name: n, exact: true }).click();
    await p.click('#tabNotes'); await p.fill('#notes', 'softer at the ends'); await p.reload(); await p.waitForTimeout(400); ok((await p.evaluate(() => JSON.stringify(__t.v))) === kept, 'values after reload'); ok((await p.inputValue('#notes')) === 'softer at the ends', 'notes after reload'); ok((await p.locator('.cell').count()) === 2, 'compare after reload');
    await p.click('#sendBtn'); const txt = await p.locator('#sendDialog pre').textContent(); ok(/Changed\nStretch, Stretch: /.test(txt) && /softer at the ends/.test(txt) && /const WORDMARK_STRETCH/.test(txt), 'send back text'); const js = JSON.parse(txt.split('WORDMARK_STRETCH = ')[1].replace(/;$/, '')); ok(js.stretch === (await get('stretch')), 'constants'); console.log(txt.slice(0, 420)); await p.click('[data-close]');
    await p.click('#reset'); ok((await p.evaluate(() => JSON.stringify(__t.v) === JSON.stringify(__t.START))), 'reset');
    const w1 = (await p.locator('#view').boundingBox()).width; await p.click('[data-collapse=panel]'); ok((await p.locator('#view').boundingBox()).width > w1 + 250, 'collapse'); await p.click('[data-open=panel]');
    const gr = await p.locator('[data-grip]').boundingBox(); await p.mouse.move(gr.x + 3, 400); await p.mouse.down(); await p.mouse.move(gr.x - 97, 400, { steps: 4 }); await p.mouse.up(); ok((await p.locator('.panel').boundingBox()).width > 470, 'panel drag'); await p.locator('[data-grip]').dblclick(); ok(Math.abs((await p.locator('.panel').boundingBox()).width - 384) < 2, 'default width');
    // the played pass is repeatable, and the pointer takes over
    const a = await p.evaluate(() => { seek(3); const x = __t.cells()[0].engine.state.x; seek(5); seek(3); return [x, __t.cells()[0].engine.state.x]; }); ok(a[0] === a[1], 'pass repeats'); await p.click('#play'); await p.waitForTimeout(700); ok(+(await p.inputValue('#scrub')) > 3, 'plays on from where it was scrubbed'); await p.mouse.move(400, 200, { steps: 3 }); ok((await p.inputValue('#scrub')) === '0', 'pointer takes over');
    await p.mouse.wheel(0, 300); await p.waitForTimeout(100); ok(+(await p.inputValue('#scroll')) > 200, 'wheel scrolls the page');
  },
  async calm(b) {
    const p = await open(b, { reducedMotion: 'reduce' }); const word = () => p.evaluate(() => __t.cells()[0].last.widest); await p.mouse.move(300, 200, { steps: 5 }); await p.waitForTimeout(500); ok((await word()) < 1.001, 'moves with reduced motion'); ok(await p.locator('#calmNote').isVisible(), 'no note'); await p.click('#playAnyway'); await p.mouse.move(320, 220, { steps: 5 }); await p.waitForTimeout(600); ok((await word()) > 1.5, 'play anyway');
    const q = await open(b, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await q.evaluate(() => __t.change({ intro: false })); await q.waitForTimeout(1200); const c = await q.context().newCDPSession(q); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 100, y: 60 }] }); for (let i = 0; i < 12; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 100 + i * 10, y: 60 }] }); await q.waitForTimeout(16); } ok((await q.evaluate(() => __t.cells()[0].last.widest)) > 1.5, 'touch'); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await q.waitForTimeout(3000); ok((await q.evaluate(() => __t.cells()[0].last.widest)) < 1.02, 'rests after touch');
    await q.evaluate(() => scrollTo(0, 1200)); await q.waitForTimeout(100); ok((await q.locator('#centre').boundingBox()).y === 0, 'preview stays in view on a phone');
  },
  async taste(b) {
    for (const w of [1440, 390]) { const p = await open(b, { viewport: { width: w, height: 900 } }); await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => (d.open = true)); document.getElementById('keep').click(); }); await p.waitForTimeout(200);
      const r = await p.evaluate(() => { const o = [], vis = (e) => e.getClientRects().length && !e.closest('.pagebox'); const lum = (c) => { const f = c.map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }; const over = (a, b) => { const k = a[3] === undefined ? 1 : a[3]; return [0, 1, 2].map((i) => a[i] * k + b[i] * (1 - k)); }; const nums = (s) => s.match(/[\d.]+/g).map(Number); const sizes = new Set();
        for (const e of document.querySelectorAll('button,input,select,textarea,summary')) if (vis(e)) { const q = e.closest('label') && e.type === 'checkbox' ? e.closest('label') : e, s = q.getBoundingClientRect(); if (s.height < 24 || s.width < 24) if (e.type !== 'color') o.push('small target ' + (e.ariaLabel || e.textContent || e.className) + ' ' + Math.round(s.width) + 'x' + Math.round(s.height)); if (/INPUT|SELECT|TEXTAREA/.test(e.tagName) && !(e.labels && e.labels.length) && !e.ariaLabel) o.push('no label ' + e.id); }
        const tw = document.createTreeWalker(document.querySelector('.panel'), 4); while (tw.nextNode()) { const n = tw.currentNode, e = n.parentElement; if (!n.data.trim() || !vis(e) || e.closest('.off,:disabled,option')) continue; const cs = getComputedStyle(e); sizes.add(cs.fontSize); let bg = [10, 10, 10]; const up = []; for (let x = e; x; x = x.parentElement) up.unshift(getComputedStyle(x).backgroundColor); up.forEach((c) => (bg = over(nums(c), bg))); const a = lum(over(nums(cs.color), bg)), c = lum(bg), ra = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05); if (ra < 4.5) o.push('contrast ' + ra.toFixed(2) + ' ' + n.data.trim()); if (/['"]/.test(n.data)) o.push('straight quote ' + n.data); if (e.scrollWidth > e.clientWidth + 1 && cs.overflow === 'hidden') o.push('cut off ' + n.data); }
        return { o, sizes: [...sizes] }; }); console.log(w, r.sizes); r.o.forEach((x) => bad.push(w + ' ' + x)); }
    const css = fs.readFileSync(path.join(__dirname, 'tuner.css'), 'utf8').replace(/@media \(hover:hover\)\{[\s\S]*?\n\}/, ''); ok(!/:hover/.test(css), 'hover outside a hover query'); ok(!/100vh/.test(css), '100vh');
  }
};
(async () => { const b = await chromium.launch(); try { await T[what](b); } catch (e) { bad.push(e.message.split('\n').slice(0, 3).join(' ')); } await b.close(); if (bad.length) { console.log([...new Set(bad)].join('\n')); console.log(what + ' check failed'); process.exit(1); } console.log(what + ' check passed'); })();
