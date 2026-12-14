// Gate checks for darkfolios-GATES.md. node darkfolios-check.mjs <pages|probed|looked|recorded>
import { readFileSync, existsSync } from 'node:fs';
const what = process.argv[2];
const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : null);
const fail = (m) => { console.log(m); process.exit(1); };
const links = (read('darkfolios-links.txt') || '').split('\n').filter(Boolean).map((l) => l.split('\t').pop());
const results = (read('darkfolios-results.jsonl') || '').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const looked = JSON.parse(read('darkfolios-looked.json') || '{}');
if (what === 'pages') {
  const pages = JSON.parse(read('darkfolios-pages.json') || fail('no pages file'));
  const nums = Object.keys(pages).map(Number);
  const empty = nums.filter((n) => !pages[n].links.length);
  for (let n = 1; n <= 61; n++) if (!pages[n]) fail('missing page ' + n);
  if (empty.length) fail('pages with no links: ' + empty.join(','));
  const uniq = new Set(nums.flatMap((n) => pages[n].links));
  if (uniq.size !== links.length) fail(`links.txt ${links.length} != pages ${uniq.size}`);
  console.log(`pages: ${nums.length}, links: ${links.length}, per page: ${nums.map((n) => n + ':' + pages[n].links.length).join(' ')}`);
  console.log('pages check passed');
} else if (what === 'probed') {
  const got = new Set(results.map((r) => r.url));
  const miss = links.filter((u) => !got.has(u));
  if (miss.length) fail(`${miss.length} links not probed, e.g. ${miss.slice(0, 3).join(' ')}`);
  const c = {}; for (const r of results) c[r.verdict] = (c[r.verdict] || 0) + 1;
  console.log('verdicts ' + JSON.stringify(c));
  console.log('probed check passed');
} else if (what === 'looked') {
  const flagged = results.filter((r) => r.verdict === '3d').map((r) => r.url);
  const miss = flagged.filter((u) => !looked[u] || !looked[u].seen);
  if (miss.length) fail(`${miss.length} flagged sites not looked at: ${miss.slice(0, 5).join(' ')}`);
  console.log(`flagged ${flagged.length}, looked ${Object.keys(looked).length}`);
  console.log('looked check passed');
} else if (what === 'recorded') {
  const md = read('darkfolios.md') || fail('no darkfolios.md');
  const cands = Object.entries(looked).filter(([, v]) => v.kind === 'candidate');
  const bad = cands.filter(([u, v]) => !v.sent || !md.includes(new URL(u).hostname));
  if (bad.length) fail('candidates not sent or not in darkfolios.md: ' + bad.map(([u]) => u).join(' '));
  console.log(`candidates ${cands.length}, all sent and recorded`);
  console.log('recorded check passed');
} else if (what === 'selftest') {
  const { execFileSync } = await import('node:child_process');
  try { process.stdout.write(execFileSync('node', ['../probe.mjs', '-' + '-selftest'], { encoding: 'utf8' })); } catch (e) { fail(String(e.stdout || e)); }
} else { console.log('usage: pages|probed|looked|recorded'); process.exit(2); }
