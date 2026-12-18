// Verifies the CS3 visual library against the brief. Prints one success token per check.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const R = join(dirname(fileURLToPath(import.meta.url)), '..');
const which = process.argv[2];
const L = JSON.parse(readFileSync(join(R, 'library.json'), 'utf8'));
const md = readFileSync(join(R, 'LIBRARY.md'), 'utf8');
const fail = m => { console.log('FAIL ' + m); process.exit(1); };
const valid = new Set(L.cats.map(c => c[0]));
if (which === 'count') {
  const n = L.pages.length; if (n < 15) fail('studies ' + n);
  const kept = L.pages.flatMap(p => p.visuals.filter(v => v.worth >= 2 && valid.has(v.category)));
  if (kept.length < 50) fail('entries ' + kept.length);
  console.log('COUNT_OK studies ' + n + ' entries ' + kept.length);
} else if (which === 'shots') {
  let n = 0;
  for (const p of L.pages) for (const v of p.visuals) { n++; if (!v.shows || !v.composition || !v.img) fail('fields ' + p.id + v.file); if (v.worth >= 2 && valid.has(v.category) && !md.includes(v.img)) fail('not in md ' + v.img); }
  const { execSync } = await import('node:child_process');
  const tracked = execSync('git ls-files -- images', { cwd: R }).toString().trim();
  if (tracked || existsSync(join(R, 'images'))) fail('screenshots are in the public repo');
  for (const p of L.pages) if (!/^https?:\/\//.test(p.url) || !md.includes(p.url)) fail('url ' + p.id);
  console.log('SHOTS_OK ' + n);
} else if (which === 'map') {
  const order = ['Hero', 'The system I designed', 'Setting it up for AI to build from', 'How it holds my standard', 'The system at work', "What's still open", 'Next case study'];
  let at = -1; for (const s of order) { const i = md.indexOf('### ' + s + '\n'); if (i < 0 || i < at) fail('section ' + s); at = i; }
  const sec = md.slice(md.indexOf('### The system I designed'), md.indexOf('### Setting it up'));
  if (!/neutrals/i.test(sec) || !/kit beside today/i.test(sec)) fail('system section lacks kit pair or neutrals');
  const picks = (md.slice(md.indexOf('## Mapping'), md.indexOf('## The library')).match(/^- \*\*/gm) || []).length;
  if (picks < 15) fail('picks ' + picks);
  if (!/^Browsable page \(private\): https:\/\/claude\.ai\/artifact\/\w+/m.test(md.split('\n').slice(0, 4).join('\n'))) fail('link at top');
  console.log('MAP_OK picks ' + picks);
} else if (which === 'copy') {
  const files = ['LIBRARY.md', 'page/gallery.html', 'page/data.js'];
  for (const f of files) {
    const t = readFileSync(join(R, f), 'utf8').replace(/\|---(\|---)+\|/g, '');
    if (/[\u2013\u2014]/.test(t)) fail('dash in ' + f);
    if (/[^-!<]--[^->]/.test(t.replace(/--[a-z][\w-]*/g, ''))) fail('double hyphen in ' + f);
    if (/\b(he|his|him)\b/.test(t.replace(/<[^>]+>/g, ''))) fail('he/his in ' + f);
  }
  if (/, [^,.;:\n]+, (and|or) /.test(md)) fail('oxford comma');
  console.log('COPY_OK');
} else fail('unknown');
