// Serves site/ for a look by hand, with the staged files in site/dev/work-section/overlay/ (while they exist) in
// place of site/'s. Usage: node reports/work-section-2026-12-14/serve.mjs [port]
import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
const repo = resolve(new URL('../..', import.meta.url).pathname);
const site = join(repo, 'site'), overlay = join(site, 'dev/work-section/overlay');
const roots = existsSync(overlay) ? [overlay, site] : [site];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp4': 'video/mp4' };
createServer((q, r) => {
  const url = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  for (const root of roots) {
    let p = resolve(join(root, normalize(url)));
    if (!p.startsWith(root)) continue;
    try { if (statSync(p).isDirectory()) p = join(p, 'index.html'); if (statSync(p).isFile()) { r.writeHead(200, { 'content-type': TYPES[extname(p).toLowerCase()] || 'application/octet-stream' }).end(readFileSync(p)); return; } } catch {}
  }
  r.writeHead(404).end();
}).listen(+(process.argv[2] || 4411), '127.0.0.1', () => console.log('serving', roots.join(' over ')));
