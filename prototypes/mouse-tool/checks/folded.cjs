// Full screen with the side panel folded beforehand, also from the first moment of a visit: every tab shows the same as with
// the panel open. Found in Chadwick's screenshots, 29 December: the folded panel is marked hidden, so nothing in it was drawn.
const L = require('./lib.cjs');
L.run('folded', async (ok) => {
  const s = await L.serve(), b = await L.browser(), look = async (fold) => {
    const p = await L.tool(b, s.url, { viewport: { width: 1470, height: 860 } }); if (fold) { await p.locator('.panel [data-collapse=panel]').click(); await p.waitForTimeout(900); await p.reload(); await p.waitForFunction(() => window.__mouse?.ready); } await p.waitForFunction(() => window.__mouse.pack); await p.waitForTimeout(400);
    ok(fold ? 'starts folded' : 'starts open', (await p.locator('.panel').isVisible()) === !fold); await p.keyboard.press('f'); await p.waitForTimeout(500); await p.locator('#tune').click(); await p.waitForTimeout(400); const out = {};
    for (const id of await p.evaluate(() => __mouse.groups.map((g) => g.id))) { await p.evaluate((id) => __mouse.show(id), id); await p.waitForTimeout(250); out[id] = await p.evaluate((id) => { const g = document.getElementById('group-' + id); return [...g.querySelectorAll('*')].filter((e) => e.getClientRects().length).length + ' things, ' + g.querySelectorAll('[aria-pressed=true]').length + ' picked, ' + g.querySelectorAll('.site-cursor').length + ' drawn'; }, id); }
    await p.evaluate(() => __mouse.show('lshape')); await p.locator('#group-lshape [data-set=abstract]').click(); await p.locator('#group-lshape .lots [data-v^="abs-62-"]').click(); await p.waitForTimeout(200); ok('an abstract shape can be picked', (await p.evaluate(() => __mouse.S.labelShape)) === 'abs-62-1' && await p.locator('#group-lshape .lots [aria-pressed=true]').isVisible());
    ok('no script errors', !p.bad.length, p.bad.join()); await p.context().close(); return out;
  };
  const [open, folded] = await Promise.all([look(false), look(true)]); for (const id in open) ok(`${id} is the same either way`, open[id] === folded[id], `open: ${open[id]}. folded: ${folded[id]}`); console.log(Object.keys(open).length + ' tabs compared'); await b.close(); s.close();
});
