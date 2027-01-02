// Shared by the checks: a small server for the untouched site/ (and page/), a browser and wheel input.
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
export { chromium };
export const here = join(dirname(fileURLToPath(import.meta.url)), '..');
export const site = join(here, '../../site');
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4', '.json': 'application/json', '.glb': 'model/gltf-binary' };
export const serve = (root) => new Promise((ok) => {
  const s = createServer((q, r) => {
    let p = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    try { if (statSync(p).isDirectory()) p = join(p, 'index.html'); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(p)); }
    catch { r.writeHead(404); r.end(); }
  }).listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() }));
});
export const engine = () => readFileSync(join(here, 'src/wheel-scroll.js'), 'utf8');
export const PAGES = { home: '/', haven: '/haven/', framework: '/mondai/framework/' };
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Wheel events made in the page, on its own clock, so their spacing is exact. deltaY list, ms apart.
// What the page did is read once a frame: time, scroll position.
export const drive = (page, events, after = 2500) => page.evaluate(async ({ events, after }) => {
  const rows = []; let on = true; const t0 = performance.now();
  const f = (t) => { rows.push([t - t0, scrollY]); if (on) requestAnimationFrame(f); }; requestAnimationFrame(f);
  for (const e of events) {
    const dt = t0 + e.at - performance.now(); if (dt > 0) await new Promise((r) => setTimeout(r, dt));
    const w = new WheelEvent('wheel', { deltaY: e.dy, deltaX: e.dx || 0, deltaMode: 0, bubbles: true, cancelable: true, composed: true, clientX: innerWidth / 2, clientY: innerHeight / 2 });
    (document.elementFromPoint(innerWidth / 2, innerHeight / 2) || document.body).dispatchEvent(w);
  }
  await new Promise((r) => setTimeout(r, after)); on = false; return rows;
}, { events, after });
// px per second, over a 50 ms window so one late frame in a slow container does not read as speed
export const peak = (rows) => { let m = 0, j = 0; for (let i = 0; i < rows.length; i++) { while (rows[i][0] - rows[j][0] > 60) j++; const d = rows[i][0] - rows[j][0]; if (d >= 40) m = Math.max(m, Math.abs(rows[i][1] - rows[j][1]) / d * 1000); } return Math.round(m); };
export const travel = (rows) => Math.round(rows.at(-1)[1] - rows[0][1]);
