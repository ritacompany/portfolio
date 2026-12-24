// Checks for framer-GATES.md. node framer-check.mjs <terms|looked|candidates|stop>
import { readFileSync, existsSync } from 'node:fs';
const dir = new URL('./framer/', import.meta.url).pathname;
const md = existsSync(dir + '../framer.md') ? readFileSync(dir + '../framer.md', 'utf8') : '';
const rows = existsSync(dir + 'results.jsonl') ? readFileSync(dir + 'results.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const fail = (m) => { console.log(m); process.exit(1); };
const what = process.argv[2];
if (what === 'terms') {
  const want = ['3d', 'spline', 'iphone', 'device', 'three', 'webgl'];
  const s = existsSync(dir + 'searches.json') ? JSON.parse(readFileSync(dir + 'searches.json', 'utf8')) : {};
  const missing = want.filter((t) => !Array.isArray(s[t]) || s[t].length === 0);
  if (missing.length) fail('terms not run or empty: ' + missing.join(', '));
  console.log('terms check passed');
} else if (what === 'looked') {
  const flagged = rows.filter((r) => r.verdict === '3d').map((r) => host(r.final || r.url));
  if (!flagged.length) fail('no flagged sites in results.jsonl');
  const unseen = [...new Set(flagged)].filter((h) => !md.includes(h));
  if (unseen.length) fail('flagged but not in framer.md: ' + unseen.join(', '));
  console.log(`looked check passed (${new Set(flagged).size} flagged)`);
} else if (what === 'candidates') {
  const blocks = md.split(/\n### /).slice(1).filter((b) => /Kind: (match|near miss)/.test(b));
  if (!blocks.length) fail('no candidates in framer.md');
  const bad = blocks.filter((b) => !/Sent: yes/.test(b) || !/Answer: (yes|no|waiting)/.test(b) || !(b.match(/Screenshot: (\S+)/) && existsSync(dir + '../' + b.match(/Screenshot: (\S+)/)[1])));
  if (bad.length) fail('incomplete candidates: ' + bad.map((b) => b.split('\n')[0]).join(', '));
  console.log(`candidates check passed (${blocks.length})`);
} else if (what === 'stop') {
  const n = new Set(rows.map((r) => r.url)).size;
  if (n < 200 && !/Stopped by Chadwick/.test(md)) fail(`only ${n} sites checked`);
  console.log(`stop check passed (${n} checked)`);
} else { console.log('usage'); process.exit(2); }
