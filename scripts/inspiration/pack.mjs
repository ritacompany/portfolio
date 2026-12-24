// Builds the published copy of the library. An artifact holds at most 512 files and the library has
// over 900 screenshots, so the copy packs them into a few script files that load when a screen needs
// them. Usage: node pack.mjs <outDir>. The repo's own index.html keeps loading shots/ directly.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(new URL('../../inspiration/', import.meta.url).pathname);
const out = resolve(process.argv[2] || 'inspiration-published');
const MAX = 2.5e6; // bytes of base64 per pack
rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}/fonts`, { recursive: true });
mkdirSync(`${out}/packs`, { recursive: true });

global.window = {};
const dataSrc = readFileSync(`${root}/data.js`, 'utf8');
new Function('window', dataSrc)(global.window);
const D = global.window.INSPO;

// every screen the page can ask for
const want = new Set();
for (const i of D.items) {
  for (const s of i.shots || []) want.add(`${i.id}-${s}`);
  for (const h of i.hovers || []) if (!h.error) { want.add(`${i.id}-hov-${h.kind}-a`); want.add(`${i.id}-hov-${h.kind}-b`); }
}
const keys = [...want].filter((k) => existsSync(`${root}/shots/${k}.webp`)).sort();
const missing = [...want].filter((k) => !existsSync(`${root}/shots/${k}.webp`));
if (missing.length) { console.error(`missing screenshots: ${missing.slice(0, 10).join(', ')}`); process.exit(1); }

// grid thumbnails first (first screens and hover crops), then the rest, so the list needs few packs
const isThumb = (k) => /-top$|-hov-[a-z]+-b$/.test(k);
const order = [...keys.filter(isThumb), ...keys.filter((k) => !isThumb(k))];
const manifest = {}; let pack = [], size = 0, n = 0;
const flush = () => {
  if (!pack.length) return;
  const name = `p${n++}`;
  const body = Object.fromEntries(pack.map(([k, b]) => [k, `data:image/webp;base64,${b}`]));
  writeFileSync(`${out}/packs/${name}.js`, `window.__shotPack(${JSON.stringify(name)},${JSON.stringify(body)});\n`);
  for (const [k] of pack) manifest[k] = name;
  pack = []; size = 0;
};
for (const k of order) {
  const b = readFileSync(`${root}/shots/${k}.webp`).toString('base64');
  if (size + b.length > MAX) flush();
  pack.push([k, b]); size += b.length;
}
flush();

const loader = `<script>
(() => {
  const map = ${JSON.stringify(manifest)};
  const got = {}, asked = {};
  const ph = (k) => "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='16' height='10' data-shot='" + k + "'/>");
  const keyOf = (src) => { const m = /data-shot%3D'([^']+)'|data-shot='([^']+)'/.exec(decodeURIComponent(src || "")); return m && (m[1] || m[2]); };
  window.__shotSrc = (k) => got[k] || ph(k);
  const fill = () => document.querySelectorAll("img[src^='data:image/svg+xml']").forEach((im) => {
    const k = keyOf(im.getAttribute("src")); if (!k) return;
    if (got[k]) { im.src = got[k]; return; }
    const p = map[k]; if (!p || asked[p]) return;
    asked[p] = true; const s = document.createElement("script"); s.src = "packs/" + p + ".js"; document.head.appendChild(s);
  });
  window.__shotPack = (name, shots) => { Object.assign(got, shots); fill(); };
  new MutationObserver(fill).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
  document.addEventListener("DOMContentLoaded", fill);
})();
</script>`;

let html = readFileSync(`${root}/index.html`, 'utf8');
const imgFn = 'function img(id, shot) { return shot && `shots/${id}-${shot}.webp`; }';
if (!html.includes(imgFn)) { console.error('img() not found in index.html'); process.exit(1); }
html = html.replace(imgFn, "function img(id, shot) { return shot && window.__shotSrc(id + '-' + shot); }");
html = html.replace('<script src="data.js">', `${loader}\n<script src="data.js">`);
if (!html.includes('window.__shotPack')) { console.error('loader not injected'); process.exit(1); }
writeFileSync(`${out}/index.html`, html);
for (const f of ['data.js', 'tool.css', 'tool.js', 'fonts/aspekta-400.woff', 'fonts/aspekta-500.woff', 'fonts/aspekta-600.woff']) copyFileSync(`${root}/${f}`, `${out}/${f}`);
console.log(`${keys.length} screenshots in ${n} packs; ${n + 7} files in ${out}\nPACK OK`);
