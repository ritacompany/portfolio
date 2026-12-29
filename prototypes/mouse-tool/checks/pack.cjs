// The big set of abstract shapes (from the private swipe repo): every version, as the dot and on a card, at a size of its own
// and at the size its words need. The words stay inside it. Picking one from the list, its versions and a surprise all work,
// a saved pick is kept while the set is still loading, and with no set at all the tool still works.
const L = require('./lib.cjs'), fs = require('fs'), path = require('path');
L.run('pack', async (ok) => {
  if (!fs.existsSync(path.join(L.dir, 'pack.js'))) { ok('the shapes are there (attach ritacompany/swipe and build)', false); return; }
  const s = await L.serve(), b = await L.browser(), measure = async (part, of) => {
    const p = await L.tool(b, s.url); await p.waitForFunction(() => window.__mouse.pack);
    const out = await p.evaluate(([part, of]) => {
      const M = window.__mouse, host = document.createElement('div'), bad = []; host.style.cssText = 'position:fixed;left:700px;top:450px;width:0;height:0;font-family:var(--font)'; document.body.append(host); let n = 0;
      const base = M.toCursor({ ...M.today, labelLine: 2, lines: 2, padX: 4, padY: 4 }), open = (o, state, more) => { host.textContent = ''; const v = SiteCursor.view(host, { ...base, ...o, open: 'cut' }); v.root.classList.add('is-jump'); v.place(0, 0); v.show(state, more); v.paint(); return v; };
      [...M.pack.values()].filter((_, i) => i % of === part).forEach((q) => {
        const def = { [q.id]: { d: q.d, w: q.w, h: q.h, rooms: q.rooms, fit: q.fit, slice: null, most: 6 } };
        for (const text of ['View case study', 'Go']) for (const labelSize of [0, 150]) { n++; const v = open({ shapes: def, labelShape: q.id, labelSize }, 'pill', { text }), l = v.root.querySelector('.site-cursor__label').getBoundingClientRect(), z = v.shape.getBoundingClientRect(), a = v.root.querySelector('.site-cursor__art .is-face'); let miss = 0;
          for (let i = 0; i <= 8; i++) for (const y of [l.top + 1, l.bottom - 1]) if (!a.isPointInFill(new DOMPoint(l.left + 1 + (l.width - 2) * i / 8 - z.x, y - z.y))) miss++; if (miss) bad.push(`${q.id} "${text}" at ${labelSize}: ${miss} points outside`); if (labelSize && Math.max(z.width, z.height) < 149.5) bad.push(`${q.id} is smaller than asked`); }
        n++; const v = open({ shapes: def, dotShape: q.id, dot: 40 }, 'dot', {}), r = v.shape.getBoundingClientRect(), g = v.root.querySelector('.site-cursor__art .is-face').getBBox(); if (Math.abs(Math.max(r.width, r.height) - 40) > .1 || Math.abs(g.width - r.width) > .6 || Math.abs(g.height - r.height) > .6) bad.push(`dot ${q.id}: ${g.width} by ${g.height} in ${r.width} by ${r.height}`);
      }); return { n, bad, all: M.pack.size };
    }, [part, of]); ok('no script errors', !p.bad.length, p.bad.join()); await p.context().close(); return out;
  };
  const use = async () => {
    const p = await L.tool(b, s.url), S = (k) => p.evaluate((k) => __mouse.S[k], k); await p.waitForFunction(() => window.__mouse.pack); await p.evaluate(() => __mouse.show('dshape')); await p.waitForTimeout(300);
    ok('305 to pick from for the dot', (await p.locator('[data-k=dotShape] .lots button').count()) === 305); await p.locator('[data-k=dotShape] .lots [data-v^="abs-62-"]').click(); ok('picked', (await S('dotShape')) === 'abs-62-1'); await p.locator('[data-k=dotShape] .turns button').nth(1).click(); ok('its other version', (await S('dotShape')) === 'abs-62-2'); await p.locator('[data-k=dotShape] .bighead button').click(); ok('a surprise', /^abs-/.test(await S('dotShape')) && (await S('dotShape')) !== 'abs-62-2');
    await p.locator('#undo').click(); ok('undo goes back', (await S('dotShape')) === 'abs-62-2'); await p.waitForTimeout(300); ok('drawn on the page', await p.home().evaluate(() => !!SiteCursor.options.shapes['abs-62-2'] && document.querySelector('.site-cursor').dataset.paint === 'path'));
    await p.evaluate(() => __mouse.show('lshape')); await p.waitForTimeout(300); ok('305 for the cards', (await p.locator('[data-k=labelShape] .lots button').count()) === 305); await p.locator('[data-k=labelShape] .lots [data-v^="abs-271-"]').click();
    await p.evaluate(() => __mouse.show('each')); await p.locator('[data-k=shape1] .picked').click(); await p.locator('[data-k=shape1] .lots [data-v^="abs-46-"]').click(); ok('one card has its own', (await S('shape1')) === 'abs-46-1' && (await S('labelShape')) === 'abs-271-1' && (await S('shape0')) === ''); await p.locator('[data-k=shape1] .gal [data-v=""]').click(); ok('and can go back to the same', (await S('shape1')) === ''); await p.locator('[data-k=shape1] .lots [data-v^="abs-46-"]').click();
    const text = await p.evaluate(() => __mouse.sendText()); ok('send back names it', /Abstract 271/.test(text) && /Abstract 46/.test(text), text.slice(0, 400)); await p.waitForTimeout(300); await p.reload(); await p.waitForFunction(() => window.__mouse?.ready && window.__mouse.pack); ok('kept after a reload', (await S('labelShape')) === 'abs-271-1' && (await S('shape1')) === 'abs-46-1');
    await p.context().route(/pack\.js/, (r) => r.abort()); await p.reload(); await p.waitForFunction(() => window.__mouse?.ready); await p.waitForTimeout(300); ok('without the set, a pick is not lost', (await S('labelShape')) === 'abs-271-1'); await p.evaluate(() => __mouse.show('lshape')); await p.waitForTimeout(200); ok('and its list is not shown', await p.locator('[data-k=labelShape] .big').isHidden()); ok('no script errors but the missing file', p.bad.every((x) => /ERR_FAILED|Failed to load/.test(x)), p.bad.join());
  };
  const [u, ...r] = await Promise.all([use(), ...[0, 1, 2].map((i) => measure(i, 3))]), bad = r.flatMap((q) => q.bad); for (const x of bad.slice(0, 30)) ok(x, false); console.log(`${r[0].all} versions, ${r.reduce((a, q) => a + q.n, 0)} looks measured`); ok('873 versions', r[0].all === 873); ok('all of them', !bad.length, bad.length + ''); await b.close(); s.close();
});
