// Scroll performance and motion regression check for the built site (17 Dec).
//   node scripts/perf/scroll-check.cjs measure   wheel scrolls each page top to bottom at 1440x900 and prints frame
//                                                times, long tasks, layouts per frame, hit tests per frame and errors
//   node scripts/perf/scroll-check.cjs sample    jumps to fixed scroll spots and prints what the scroll linked motion
//                                                drew there, so a speed fix can be proven not to change the motion
// Serves site/ itself on a free port. Headless Chromium draws WebGL on the CPU (SwiftShader), so 3D frame costs here
// run far above a real GPU's; script, layout and hit test counts are what this check is for.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = process.env.SITE_ROOT || path.join(__dirname, '../../site');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp4': 'video/mp4', '.webm': 'video/webm' };
const PAGES = ['/', '/haven/', '/mondai/framework/'];

function serve() {
  return new Promise((res) => {
    const s = http.createServer((q, r) => {
      let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
      if (!f.startsWith(ROOT)) { r.writeHead(403); return r.end(); }
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); });
    }).listen(0, '127.0.0.1', () => res(s));
  });
}
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];

async function measure(base, page) {
  const b = await chromium.launch({ args: ARGS });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('requestfailed', (r) => errors.push('failed ' + r.url()));
  await p.addInitScript(() => {
    window.__perf = { frames: [], long: [], hits: 0, rects: 0, on: false };
    const gbcr = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = function () { if (__perf.on) __perf.rects++; return gbcr.call(this); };
    const efp = Document.prototype.elementFromPoint;
    Document.prototype.elementFromPoint = function (...a) { if (__perf.on) __perf.hits++; return efp.apply(this, a); };
    try { new PerformanceObserver((l) => l.getEntries().forEach((e) => __perf.on && __perf.long.push(Math.round(e.duration)))).observe({ type: 'longtask' }); } catch {}
    let last = 0; const f = (t) => { if (last && __perf.on) __perf.frames.push(t - last); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f);
  });
  await p.goto(base + page, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Performance.enable');
  const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  await p.mouse.move(700, 450);
  const m0 = await metrics();
  await p.evaluate(() => { __perf.on = true; });
  for (let i = 0; i < 500; i++) {
    await p.mouse.wheel(0, 100); await p.waitForTimeout(16);
    if (await p.evaluate(() => scrollY + innerHeight >= document.documentElement.scrollHeight - 2)) break;
  }
  await p.waitForTimeout(1500);
  const m1 = await metrics();
  const r = await p.evaluate(() => { __perf.on = false; const f = __perf.frames.slice().sort((a, b) => a - b); const q = (k) => f[Math.min(f.length - 1, Math.floor(f.length * k))]; return { n: f.length, p50: q(0.5), p95: q(0.95), p99: q(0.99), slow: f.filter((x) => x > 33.4).length, long: __perf.long, hits: __perf.hits, rects: __perf.rects, bottom: scrollY + innerHeight >= document.documentElement.scrollHeight - 2 }; });
  await b.close();
  const d = (k) => m1[k] - m0[k];
  return { page, reachedBottom: r.bottom, frames: r.n, p50: +r.p50.toFixed(1), p95: +r.p95.toFixed(1), p99: +r.p99.toFixed(1), slowFrames: r.slow, longTasks: r.long.length, longMax: Math.max(0, ...r.long),
    layoutsPerFrame: +(d('LayoutCount') / r.n).toFixed(2), hitTestsPerFrame: +(r.hits / r.n).toFixed(2), boxReadsPerFrame: +(r.rects / r.n).toFixed(2), scriptMs: Math.round(d('ScriptDuration') * 1000), layoutMs: Math.round(d('LayoutDuration') * 1000), errors };
}

// What the scroll linked motion shows at fixed spots: the About accordion and header on Home, the laptop on Framework.
const SPOTS = { '/': [0, 400, 800, 1200, 1500, 1700, 1900, 2100, 2300, 2508], '/mondai/framework/': [0, 6000, 6300, 6500, 6700, 6900, 7100, 7300, 7600, 7900, 8300, 8800, 9500] };
async function sample(base, page) {
  const b = await chromium.launch({ args: ARGS });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(base + page, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const out = [];
  for (const y of SPOTS[page]) {
    const v = await p.evaluate(async (y) => {
      const l = (window.__hm && window.__hm.lenis) || (window.__mm && window.__mm.lenis);
      if (l) l.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))));
      const q = (s) => document.querySelector(s);
      const round = (n) => Math.round(n * 2) / 2;
      const o = { y: Math.round(scrollY) };
      const panel = q('.ab [data-closes]'), row = q('.ab__row'), hd = q('.page-header');
      if (panel) { o.panelW = round(panel.getBoundingClientRect().width); o.rowH = round(row.getBoundingClientRect().height); o.header = hd.style.transform || 'none'; o.endOp = (q('.ab__end .footer__main') || {}).style?.opacity || ''; }
      if (window.__mm) o.laptop = [...document.querySelectorAll('[data-figma-node]')].filter((e) => /translate3d/.test(e.style.transform)).map((e) => e.style.transform).join('|') || 'none';
      return o;
    }, y);
    out.push(v);
  }
  await b.close();
  return { page, spots: out };
}

(async () => {
  const mode = process.argv[2] || 'measure';
  const s = await serve();
  const base = `http://127.0.0.1:${s.address().port}`;
  try {
    if (mode === 'measure') for (const pg of PAGES) console.log(JSON.stringify(await measure(base, pg)));
    else if (mode === 'sample') for (const pg of Object.keys(SPOTS)) console.log(JSON.stringify(await sample(base, pg)));
  } finally { s.close(); }
})();
