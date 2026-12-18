// Checks the web reference set for the rebus section: docs/rebus/references-web/finds.json.
// Usage: node scripts/rebus/check-refs.mjs [count|fields|moves|copy]
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

const dir = 'docs/rebus/references-web';
const file = join(dir, 'finds.json');
const mode = process.argv[2] || 'all';
const fail = (m) => { console.error('FAIL ' + m); process.exit(1); };

if (!existsSync(file)) fail(`${file} missing`);
const finds = JSON.parse(readFileSync(file, 'utf8'));
if (!Array.isArray(finds)) fail('finds.json is not an array');

const run = (m) => mode === 'all' || mode === m;

if (run('count')) {
  if (finds.length < 30) fail(`only ${finds.length} finds, need 30`);
  console.log(`count ok: ${finds.length}`);
}
if (run('fields')) {
  for (const [i, f] of finds.entries()) {
    for (const k of ['url', 'screenshot', 'move', 'group', 'why', 'source'])
      if (!f[k] || typeof f[k] !== 'string') fail(`find ${i} missing ${k}`);
    if (!/^https?:\/\//.test(f.url)) fail(`find ${i} url not http: ${f.url}`);
    const p = join(dir, f.screenshot);
    if (!existsSync(p) || statSync(p).size < 5000) fail(`find ${i} screenshot missing or tiny: ${p}`);
  }
  console.log('fields ok');
}
if (run('moves')) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z ]/g, '').trim();
  const seen = new Map();
  for (const f of finds) {
    const m = norm(f.move);
    if (seen.has(m)) fail(`duplicate move: "${f.move}" (${seen.get(m)} and ${f.url})`);
    seen.set(m, f.url);
  }
  const groups = new Set(finds.map((f) => f.group));
  if (groups.size < 5) fail(`only ${groups.size} layout groups`);
  console.log(`moves ok: ${seen.size} distinct, ${groups.size} groups`);
}
if (run('copy')) {
  const texts = [readFileSync(file, 'utf8')];
  const page = join(dir, 'index.html');
  if (existsSync(page)) texts.push(readFileSync(page, 'utf8'));
  for (const t of texts) {
    if (/[\u2013\u2014]/.test(t)) fail('em or en dash found');
    if (/\s--\s/.test(t)) fail('double hyphen used as a dash');
  }
  console.log('copy ok');
}
console.log('REFS CHECK PASSED');
