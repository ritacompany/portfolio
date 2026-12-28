// Records the current laptop and phone from the site's own code as short picture runs (rest to hover), transparent, so
// the page shows them exactly without shipping their 10 MB of models. Usage: node capture.mjs
import { createServer } from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const here = dirname(fileURLToPath(import.meta.url)), site = join(here, '../../site');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const srv = createServer((q, r) => { let p = new URL(q.url, 'http://x').pathname; if (p.endsWith('/')) p += 'index.html'; try { let b = readFileSync(join(site, p)); if (p.endsWith('work-devices.js')) b = b + '\nwindow.__at = (d, h) => { d.h = h; d.x = h; if (d.kind === "laptop") setLid(d); pose(d); d.pivot.scale.setScalar(1 + (hv(d, "Lift") - 1) * h); d.draw(); return d.renderer.domElement.toDataURL("image/webp", 0.86); };'; r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }).end(b); } catch { r.writeHead(404).end(); } }).listen(0);
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }); await p.goto(`http://127.0.0.1:${srv.address().port}/`);
await p.evaluate(() => document.querySelector('#work').scrollIntoView()); await p.waitForFunction(() => window.__workDevices?.length === 2 && window.__workDevices.every((d) => d.ready && d.screenIs === 'his'), null, { timeout: 60000 }); await p.waitForTimeout(1500);
for (const [i, kind] of ['laptop', 'phone'].entries()) for (let f = 0; f <= 10; f++) { const u = await p.evaluate(([i, h]) => window.__at(window.__workDevices[i], h), [i, f / 10]); writeFileSync(join(here, `page/frames/${kind}-${String(f).padStart(2, '0')}.webp`), Buffer.from(u.split(',')[1], 'base64')); }
await b.close(); srv.close(); console.log('captured');
