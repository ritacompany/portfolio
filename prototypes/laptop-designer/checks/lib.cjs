const { chromium } = require('playwright'), path = require('path');
exports.page = process.env.PAGE || path.resolve(__dirname, '../page/index.html');
exports.open = async (w = 1440, h = 900, o = {}) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), x = await b.newContext({ viewport: { width: w, height: h }, acceptDownloads: true, ...o }), p = await x.newPage(); p.bad = [];
  // the checks start from the laptop on the site, which the older ones measure against; ask for { home: true } to see what he sees
  p.on('pageerror', (e) => p.bad.push(e.message)); p.on('console', (m) => m.type() === 'error' && p.bad.push(m.text().slice(0, 300)));
  await p.goto('file://' + exports.page); const up = () => p.waitForFunction(() => window.__designer, null, { timeout: 60000 }); await up();
  if (!o.home) { await p.evaluate(() => localStorage.setItem('laptop-designer-v1', JSON.stringify({ s: {}, from: 'today', at: 1, home: 1 }))); await p.reload(); await up(); }
  await p.evaluate(() => __designer.settle());
  p.show = (k) => p.evaluate((k) => __designer.show(k), k); // opens the tab a control lives in, the way a click on it does
  return { b, x, p };
};
