// Checks the type audit outputs. Usage: node verify.mjs <gate>
import fs from 'node:fs';
const dir = new URL('.', import.meta.url).pathname;
const load = f => JSON.parse(fs.readFileSync(dir + 'data/' + f, 'utf8'));
const fail = m => { console.log('FAIL ' + m); process.exit(1); };
const g = process.argv[2];
const need = (rows, pred, msg) => { if (!rows.some(pred)) fail(msg); };
const pagesOf = rows => new Set(rows.map(r => r.page));
if (g === 'figma') {
  const r = load('figma.json');
  if (!Array.isArray(r) || r.length < 5) fail('fewer than 5 Figma text styles');
  for (const s of r) if (!s.name || !s.size || !s.font) fail('style missing name, size or font: ' + JSON.stringify(s));
  console.log('FIGMA_OK ' + r.length + ' styles');
} else if (g === 'haven') {
  const r = load('haven.json');
  need(r, x => x.viewport === 1440, 'no 1440 rows'); need(r, x => x.viewport === 390, 'no 390 rows');
  for (const s of r) if (!s.size || !s.font || !s.case) fail('row missing fields');
  console.log('HAVEN_OK ' + r.length + ' rows');
} else if (g === 'jon' || g === 'metalab') {
  const r = load(g === 'jon' ? 'jonhowell.json' : 'metalab.json');
  const p = pagesOf(r);
  if (p.size < 3) fail('fewer than 3 pages: ' + [...p]);
  need(r, x => x.pageType === 'case study', 'no case study page');
  need(r, x => x.pageType !== 'case study', 'no non case study page');
  need(r, x => x.case === 'caps', 'no caps rows found');
  console.log(g.toUpperCase() + '_OK ' + p.size + ' pages ' + r.length + ' rows');
} else if (g === 'compare') {
  const h = fs.readFileSync(dir + 'index.html', 'utf8');
  for (const k of ['Figma styles', 'Haven', 'Jon Howell', 'Metalab', 'Caps next to sentence case'])
    if (!h.includes(k)) fail('comparison page missing section: ' + k);
  if (/—/.test(h)) fail('em dash in page');
  console.log('COMPARE_OK');
} else fail('unknown gate');
