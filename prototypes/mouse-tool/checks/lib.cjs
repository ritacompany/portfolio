const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), http = require('http');
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', glb: 'model/gltf-binary', json: 'application/json' };
exports.serveDir = (dir) => new Promise((done) => { const s = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }); s.listen(0, '127.0.0.1', () => done({ url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() })); });
exports.dir = path.resolve(__dirname, '../page');
exports.serve = () => exports.serveDir(exports.dir);
exports.browser = () => chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
// a page with its errors kept; the 3D devices are left out unless asked for, they only slow a check down
exports.page = async (b, url, o = {}) => {
  const x = await b.newContext({ viewport: { width: 1440, height: 900 }, ...o }), p = await x.newPage(); p.bad = [];
  if (!o.devices) await x.route(/work-devices\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: 'export const start=()=>{}' }));
  if (o.bare) await x.route(/home-page\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: '' })); // without the tool's pretend pointer
  p.on('pageerror', (e) => p.bad.push(e.message)); p.on('console', (m) => m.type() === 'error' && p.bad.push(m.text().slice(0, 300)));
  await p.goto(url, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); return p;
};
exports.run = (name, f) => { const fails = [], ok = (what, yes, more = '') => { if (!yes) { fails.push(what); console.log('NOT OK ' + what + ' ' + more); } return yes; }; f(ok).then(() => { console.log(fails.length ? `${name} FAILED: ${fails.length}` : `${name} passed`); process.exit(fails.length ? 1 : 0); }).catch((e) => { console.log(`${name} FAILED: ${e.stack.slice(0, 900)}`); process.exit(1); }); };
// the tool itself, with the page inside it
exports.tool = async (b, url, o = {}) => { const p = await exports.page(b, url + 'index.html', o); await p.waitForFunction(() => window.__mouse?.ready, null, { timeout: 15000 }); p.home = () => p.frames().find((f) => f.url().includes('home/page.html')); return p; };
