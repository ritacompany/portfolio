const { chromium } = require('playwright'), path = require('path');
exports.page = process.env.PAGE || path.resolve(__dirname, '../page/index.html');
exports.url = '';
exports.open = async (w = 1440, h = 900, o = {}) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), x = await b.newContext({ viewport: { width: w, height: h }, acceptDownloads: true, ...o }), p = await x.newPage(); p.bad = [];
  if (o.store) await x.addInitScript((docs) => { // a stand in for the page's own store, with what another computer left in it
    const W = window.__stored = { docs, read: 0 }, snap = (k) => ({ id: k.split('/').pop(), exists: k in docs, data: () => docs[k] }); window.claude = { use: async (n) => n !== 'db' ? null : { doc: (k) => ({ get: async () => { W.read++; return snap(k); }, set: async (v) => { docs[k] = v; }, delete: async () => { delete docs[k]; } }), collection: (c) => ({ get: async () => { W.read++; return { docs: Object.keys(docs).filter((k) => k.startsWith(c + '/')).map(snap) }; } }) } }; }, o.store);
  // the checks start from the laptop on the site, which the older ones measure against; ask for { home: true } to see what he sees
  p.on('pageerror', (e) => p.bad.push(e.message)); p.on('console', (m) => m.type() === 'error' && p.bad.push(m.text().slice(0, 300)));
  await p.goto(o.url || 'file://' + exports.page); const up = () => p.waitForFunction(() => window.__designer, null, { timeout: 60000 }); await up();
  if (!o.home) { await p.evaluate((own) => localStorage.setItem('laptop-designer-v1', JSON.stringify({ s: {}, from: 'today', at: 1, home: 1, seeded: own ? 0 : 1, gone: own ? [] : ['slim', 'mine', 'pick1228', 'beige', 'toshiba', 'duo', 'titanium', 'powerbook', 'letsnote'] })), !!o.own); await p.reload(); await up(); }
  await p.evaluate(() => __designer.settle());
  p.show = (k) => p.evaluate((k) => __designer.show(k), k); // opens the tab a control lives in, the way a click on it does
  return { b, x, p };
};
// the designer and its copy of the home page over http, which the page inside needs
exports.serve = () => new Promise((done) => { const http = require('http'), fs = require('fs'), dir = path.dirname(exports.page), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', glb: 'model/gltf-binary' };
  if (!fs.existsSync(dir + '/home/page.html')) require('child_process').execFileSync('node', [path.resolve(__dirname, '../build-home.mjs')]);
  const s = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }); s.listen(0, '127.0.0.1', () => done({ url: `http://127.0.0.1:${s.address().port}/index.html`, close: () => s.close() })); });
