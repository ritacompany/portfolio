// Writes now.js: the three boards he picked on 23 Dec, plus the list of cutouts in art/.
//   51   the canvas board in site green with white words, his cutouts lying still, a line above and below every label
//   52b  the canvas board's layout and pictures, with the words of his edit sitting on the bottom of each row
//   58   one tag per line, read from ThingsLines.dc.html
// Run it only to make them again from their sources: his own changes are saved in the tool, not here.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, extract, TAGS, engine } from './import.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const tool = join(dirname(fileURLToPath(import.meta.url)), '..'), read = (f) => readFileSync(join(tool, f), 'utf8');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 }, ignoreHTTPSErrors: true });
const NAMES = { boots: 'Platform boots', box: 'Yellow mixer', can: 'Crushed can', cap: 'Cat dad cap', 'cat-a': 'Cat with a spiked collar', 'cat-b': 'Cat with a bow', choker: 'Spiked choker', 'chrome-shades': 'Chrome shades', flower: 'Hellebore', inkblot: 'Inkblot card', lion: 'Chrome lion', mic: 'Studded mic', scoop: 'Zebra scoop', spring: 'Orange spring', 'thorn-shades': 'Thorn shades' };
await p.setContent(page('ThingsLines.dc.html'), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.addScriptTag({ content: engine });
const things = { id: 'Now58', no: '58', name: 'Things, one per line', ...(await p.evaluate(extract, TAGS)) };
const art = {}; for (const f of readdirSync(join(tool, 'art')).sort()) { const k = f.replace('.webp', ''), u = `data:image/webp;base64,${readFileSync(join(tool, 'art', f)).toString('base64')}`; const s = await p.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); return [i.naturalWidth, i.naturalHeight]; }, u); art[k] = { name: NAMES[k], w: s[0], h: s[1], src: `art/${f}` }; }
await p.addScriptTag({ content: read('boards.js') }); await p.addScriptTag({ content: read('model.js') });
const [bands, names] = await p.evaluate((art) => {
  const get = (id) => JSON.parse(JSON.stringify(window.REBUS_BOARDS.find((x) => x.id === id))), GREEN = '#077938', INK = '#f2f1f8';
  // ---------- 51
  const a = get('Bands'), C = RM.cellsOf(a), size = 0.41 * 380;
  RE.layout(a).filter((n) => n.row && n.it.k === 't').forEach((n) => { n.row.x0 = n.cx - n.w / 2; });
  a.rows.forEach((r) => { r.x = r.x0; delete r.x0; r.items = r.items.filter((i) => i.k === 't'); r.items.forEach((i) => { i.c = INK; i.gap = 0; }); });
  C.forEach((c) => { c.band.bg = GREEN; c.mem.forEach((i) => {
    if (i === c.band || i.cy < C[0].top) return; if (i.k === 't') i.c = INK; else if (i.k === 'b' && i.bd) i.bd = `border-top:1px solid ${INK};border-bottom:1px solid ${INK}`; else if (i.k === 'b') i.bg = INK;
  }); });
  // where each cutout lies: row, image, centre from the left
  const PUT = [[0, 'cat-a', 463], [0, 'box', 1232], [1, 'lion', 850], [2, 'thorn-shades', 598], [3, 'chrome-shades', 146], [3, 'flower', 920], [4, 'cat-b', 430], [4, 'cap', 1192], [5, 'can', 325], [5, 'choker', 1160], [6, 'mic', 745], [7, 'inkblot', 891], [8, 'spring', 690], [9, 'scoop', 795], [10, 'boots', 1228]];
  a.free = a.free.filter((i) => !(i.k === 'p' && i.cy > C[0].top && i.h < 200)); const top = Math.max(...RM.all(a).map((i) => i.z)), bar = a.free.find((i) => i.k === 'p' && i.h > 300); if (bar) bar.z = top + 50; a.free.forEach((i) => { if (i.k === 'p') i.k = 'b'; }); // the header block and the bar are furniture, so they are not counted or filled as pictures
  PUT.forEach(([n, k, cx], j) => { const m = art[k], s = Math.min(size / m.h, Math.sqrt(size * size * 1.39 / (m.w * m.h)), m.w / m.h >= 1.6 ? 0.41 * 560 / m.w : 9), c = C[n]; a.free.push({ k: 'p', id: 'cut' + (j + 1), z: top + 1 + j, cx, cy: c.top + 31 + (c.h - 31) / 2, w: +(m.w * s).toFixed(2), h: +(m.h * s).toFixed(2), rot: +((((n * 5 + (j % 3) * 7) % 13) - 6) * 1.7).toFixed(1), img: k, fit: 'contain', clear: true, ew: 7, ec: '#fcfbf7', es: 'cut', sh: 35, u: 'fcut' + (j + 1) }); });
  Object.assign(a, { id: 'Now51', no: '51', name: 'Bands, green with cutouts' }); delete a.at;
  // ---------- 52b: letter shapes from his saved edit
  const d = get('NamesDark'); d.rows.forEach((r) => r.items.forEach((i) => { if (i.k === 't') Object.assign(i, { fs: 75.86, tr: 0.02, sx: 1.2784, sy: 1.4797 }); })); d.tm = 22; RM.placeText(d, 'bottom'); d.rows.forEach((r) => { r.y = +r.y.toFixed(2); });
  Object.assign(d, { id: 'Now52b', no: '52b', name: 'Names, dark' }); delete d.at; return [a, d];
}, art);
await b.close();
writeFileSync(join(tool, 'now.js'), '// Made by import/now.mjs: the three boards picked on 23 Dec and the cutouts that come with the tool. Do not edit by hand.\nwindow.REBUS_ART = ' + JSON.stringify(art, null, 1) + ';\nwindow.REBUS_NOW = [\n' + [bands, names, things].map((o) => JSON.stringify(o)).join(',\n') + '\n];\n');
console.log('now.js: ' + [bands, names, things].map((x) => `${x.no} ${x.rows.length} lines`).join(', '), Object.keys(art).length, 'cutouts');
