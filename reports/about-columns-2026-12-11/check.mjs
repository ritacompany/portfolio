// Gate oracle for this research. Usage: node check.mjs <captured|patterns|directions|dashes>
import fs from 'node:fs'; import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const doc = fs.readFileSync(path.join(here, 'README.md'), 'utf8');
const mode = process.argv[2];
const sections = (re) => doc.split(/\n(?=### )/).filter(s => re.test(s));
if (mode === 'captured') {
  const dir = '/tmp/claude-0/s/717664046748/scratchpad/wop/about';
  const n = fs.readdirSync(dir).filter(f => f.endsWith('.json')).filter(f => { const r = JSON.parse(fs.readFileSync(path.join(dir, f))); return !r.error && (r.text || '').length > 400; }).length;
  console.log('captured', n); if (n >= 40) console.log('CAPTURED_OK');
} else if (mode === 'patterns') {
  const ps = sections(/^### P\d+\./); const bad = ps.filter(s => !/https:\/\/\S+/.test(s));
  console.log('patterns', ps.length, 'without url', bad.length); if (ps.length >= 8 && bad.length === 0) console.log('PATTERNS_OK');
} else if (mode === 'directions') {
  const ds = sections(/^### D\d+\./); const bad = ds.filter(s => !/Columns: /.test(s) || !/Fills: /.test(s));
  console.log('directions', ds.length, 'malformed', bad.length); if (ds.length >= 6 && bad.length === 0) console.log('DIRECTIONS_OK');
} else if (mode === 'clean') {
  const hits = doc.match(/psycholog|Mondai|mentor|verbal processor|bootcamp|New York|Chicago|attribution line|locked|superpower|cause and effect/gi) || [];
  console.log('own-copy hits', hits.length, hits.join(',')); if (hits.length === 0) console.log('CLEAN_OK');
} else if (mode === 'dashes') {
  const hits = (doc.match(/[–—]| -- /g) || []).length; console.log('dash hits', hits); if (hits === 0) console.log('DASHES_OK');
}
