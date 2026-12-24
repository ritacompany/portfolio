// Checks for darkdesign-GATES.md. node darkdesign-check.mjs <collected|probed|looked|recorded>
// collected: re-reads dark.design live and compares its Personal sites to darkdesign-sites.tsv.
import { readFileSync, existsSync } from 'node:fs';
const what = process.argv[2];
const PERSONAL = '93f7f816-51e6-42eb-b04c-58e379d8c81a';
const sites = readFileSync('darkdesign-sites.tsv', 'utf8').trim().split('\n').map((l) => l.split('\t'));
const urls = sites.map((s) => s[2]);
const fail = (m) => { console.log(m); process.exit(1); };
const results = () => existsSync('darkdesign-results.jsonl')
  ? readFileSync('darkdesign-results.jsonl', 'utf8').trim().split('\n').map((l) => JSON.parse(l)) : [];
const md = () => existsSync('darkdesign.md') ? readFileSync('darkdesign.md', 'utf8') : '';
if (what === 'collected') {
  const h = (await (await fetch('https://dark.design')).text()).replace(/\\"/g, '"');
  const re = new RegExp(`"slug":"([^"]*)"[^{}]*?"category_id":"${PERSONAL}"`, 'g');
  const live = new Set([...h.matchAll(re)].map((m) => m[1]));
  if (live.size < 40) fail('live extraction found only ' + live.size + ', extractor broken');
  const mine = new Set(sites.map((s) => s[0]));
  const missing = [...live].filter((s) => !mine.has(s));
  if (missing.length) fail('missing: ' + missing.join(', '));
  console.log(`collected check passed: ${mine.size} listed, ${live.size} live`);
} else if (what === 'probed') {
  const got = new Set(results().map((r) => r.input || r.url));
  const missing = urls.filter((u) => !got.has(u));
  if (missing.length) fail('not probed: ' + missing.join(', '));
  console.log(`probed check passed: ${urls.length}`);
} else if (what === 'looked') {
  const flagged = results().filter((r) => r.verdict === '3d' || r.verdict === 'maybe');
  const text = md();
  const unseen = flagged.filter((r) => !text.includes(r.input || r.url));
  if (unseen.length) fail('flagged but not in darkdesign.md: ' + unseen.map((r) => r.input || r.url).join(', '));
  console.log(`looked check passed: ${flagged.length} flagged, all reviewed`);
} else if (what === 'recorded') {
  const rows = md().split('\n').filter((l) => /^\| .*candidate/i.test(l));
  const open = rows.filter((l) => /\| *waiting *\|/i.test(l));
  if (open.length) fail(open.length + ' candidates still waiting for his answer');
  console.log(`recorded check passed: ${rows.length} candidates, all answered`);
} else fail('usage');
