// G1: every board in the tool is drawn by the engine and compared, pixel by pixel, with the canvas board it came from.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page as source } from '../import/import.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const tool = join(dirname(fileURLToPath(import.meta.url)), '..'), out = process.env.SHOTS; if (out) mkdirSync(out, { recursive: true });
const boards = JSON.parse(readFileSync(join(tool, 'boards.js'), 'utf8').replace(/^[\s\S]*?window\.REBUS_BOARDS = /, '').replace(/;\s*$/, ''));
const now = (await import('node:vm')).default.runInNewContext(`const window = {}; ${readFileSync(join(tool, 'now.js'), 'utf8')}; JSON.stringify(window.REBUS_NOW)`); boards.push(JSON.parse(now).find((b) => b.id === 'Now58')); const FROM = { Now58: 'ThingsLines' };
const b64 = (w) => `url(data:font/woff2;base64,${readFileSync(join(tool, `fonts/satoshi-${w}.woff2`)).toString('base64')})`;
const css = [400, 500, 700].map((w) => `@font-face{font-family:Satoshi;src:${b64(w)};font-weight:${w}}`).join('');
const engine = readFileSync(join(tool, 'engine.js'), 'utf8');
const plant = process.argv.includes('--plant'), only = process.argv.filter((a) => /^[A-Z]/.test(a));
const b = await chromium.launch(), res = [], q = boards.filter((x) => !only.length || only.includes(x.id));
await Promise.all(Array.from({ length: 6 }, async () => {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, ignoreHTTPSErrors: true }), c = await b.newPage();
  while (q.length) {
    const bd = q.shift(), clip = { x: 0, y: 0, width: bd.W, height: bd.H };
    await p.setContent(source((FROM[bd.id] || bd.id) + '.dc.html'), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    const A = await p.screenshot({ clip, fullPage: true });
    if (plant && bd.rows[0]) bd.rows[0].items[0].tr = (bd.rows[0].items[0].tr || 0) + 0.04, bd.rows.forEach((r) => { r.y += 6; });
    await p.setContent(`<style>${css}body{margin:0}</style><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=UnifrakturMaguntia&display=swap"><div id=o style="position:relative;overflow:hidden;width:${bd.W}px;height:${bd.H}px;background:${bd.bg}"></div>`, { waitUntil: 'load' });
    await p.addScriptTag({ content: engine });
    await p.evaluate(async (bd) => { await Promise.all([...new Set([...bd.rows.flatMap((r) => r.items), ...bd.free].filter((i) => i.k === 't').map((i) => i.wt + ' 20px "' + i.f + '"'))].map((f) => document.fonts.load(f))); RE.reset(); document.getElementById('o').innerHTML = RE.html(bd); }, bd);
    const B = await p.screenshot({ clip, fullPage: true });
    if (out) { (await import('node:fs')).writeFileSync(join(out, bd.id + '-canvas.png'), A); (await import('node:fs')).writeFileSync(join(out, bd.id + '-tool.png'), B); }
    // share of the frame that is plainly different, in 4 by 4 blocks; Chrome snaps text to whole pixels, so one pixel either way is forgiven
    const d = await c.evaluate(async ([a, b]) => {
      const load = async (s, dy, dx = 0) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width / 4; k.height = i.height / 4; const x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, dx / 4, dy / 4, k.width, k.height); return x.getImageData(0, 0, k.width, k.height).data; };
      const x = await load(a, 0), ys = await Promise.all([[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]].map(([d, e]) => load(b, d, e))); let n = 0;
      for (let i = 0; i < x.length; i += 4) if (ys.every((y) => Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 150)) n++;
      return n / (x.length / 4) * 100;
    }, [A.toString('base64'), B.toString('base64')]);
    res.push([d, bd.no, bd.id, bd.rows.some((r) => r.rot)]);
  }
}));
await b.close(); res.sort((a, b) => b[0] - a[0]);
const bad = res.filter((r) => r[0] > (r[3] ? 1 : 0.6)); // tilted lines land between pixels, so they get a little more room
console.log(res.slice(0, 14).map((r) => `${r[1]} ${r[2]} ${r[0].toFixed(2)}%`).join('\n'));
if (bad.length) { console.log(`FAIL: ${bad.length} boards differ from the canvas`); process.exit(1); }
console.log(`fidelity ok: ${res.length} boards match the canvas, worst ${res[0][0].toFixed(2)}% of pixels`);
