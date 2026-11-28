// Gate checks for reports/cs3-process. Run from the repo root: node reports/cs3-process/check.mjs <gate>
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
const dir = 'reports/cs3-process';
const read = f => readFileSync(`${dir}/${f}`, 'utf8');
const fail = m => { console.log('FAIL: ' + m); process.exit(1); };
const ok = m => { console.log(m); process.exit(0); };
const gate = process.argv[2];
const prose = ['RETROSPECTIVE.md', 'PROCESS.md', 'claim-check.md', 'humanizer.md', 'ASK_CHECK.md'];

function punct(text, name) {
  const t = text.replace(/```[\s\S]*?```/g, '');
  if (/[–—]/.test(t)) return `${name}: en or em dash`;
  if (/(^|[^-])--([^-]|$)/m.test(t.replace(/^\s*\|?[-| :]+\|?\s*$/gm, '').replace(/^---$/gm, ''))) return `${name}: double hyphen`;
  if (/,[^,.;:\n"]{1,40},\s+(and|or)\s/i.test(t)) return `${name}: list comma before and/or (Oxford comma check)`;
  return null;
}

if (gate === 'control') {
  // positive control: the punctuation check must catch planted cases
  const planted = ['a — b', 'x -- y', 'red, blue, and green'];
  for (const p of planted) if (!punct(p, 'planted')) fail('control missed: ' + p);
  if (punct('red, blue and green', 'clean')) fail('control false positive');
  ok('CONTROL_OK');
}
if (gate === 'files') {
  for (const f of prose) if (!existsSync(`${dir}/${f}`)) fail('missing ' + f);
  ok('FILES_OK');
}
if (gate === 'punct') {
  for (const f of prose) { const p = punct(read(f), f); if (p) fail(p); }
  ok('PUNCT_OK');
}
if (gate === 'answer') {
  const r = read('RETROSPECTIVE.md');
  if (!/^## Was a review of the CS2 process ever done/m.test(r)) fail('no answer heading');
  if (!/\*\*No\.\*\*/.test(r)) fail('no plain answer');
  if (!/4eff90c/.test(r)) fail('answer not tied to the first retro commit');
  ok('ANSWER_OK');
}
if (gate === 'his-words') {
  const r = read('RETROSPECTIVE.md');
  // quotes of his that carry a pointer: a session event uuid prefix or a commit hash or a file path
  const lines = r.split('\n').filter(l => /"[^"]{12,}"/.test(l) && /(uuid [0-9a-f]{8}|\b[0-9a-f]{7}\b|\.md)/.test(l));
  if (lines.length < 12) fail('only ' + lines.length + ' lines with a quote and a pointer');
  for (const h of ['## What worked best', '## What went wrong', '## Why', '## What the evidence cannot see']) if (!r.includes(h)) fail('missing ' + h);
  ok('HIS_WORDS_OK ' + lines.length);
}
if (gate === 'process') {
  const p = read('PROCESS.md');
  const need = ['## Who does what', '## Step 1', '## Step 2', '## Step 3', '## Step 4', '## Step 5', '## Step 6',
    '## How a round is shown to him', '## What counts as settled', '## How the existing CS3 material feeds in',
    '## The first session', '## What changes if he says yes'];
  for (const h of need) if (!p.includes(h)) fail('PROCESS.md missing ' + h);
  if (!/proposal/i.test(p.split('\n')[0] + p.slice(0, 600))) fail('not marked as a proposal near the top');
  ok('PROCESS_OK');
}
if (gate === 'scope') {
  const base = execSync('git merge-base HEAD origin/main').toString().trim();
  const changed = execSync(`git diff --name-only ${base} HEAD`).toString().trim().split('\n').filter(Boolean);
  const wt = execSync('git status --porcelain').toString().replace(/\s+$/,'').split('\n').filter(Boolean).map(l => l.slice(3));
  const all = [...changed, ...wt];
  const out = all.filter(f => !f.startsWith(dir + '/'));
  if (out.length) fail('files outside the folder: ' + out.join(', '));
  ok('SCOPE_OK ' + all.length);
}
if (gate === 'claims') {
  const c = read('claim-check.md');
  const rows = c.split('\n').filter(l => /^\| L\d+ \|/.test(l));
  if (rows.length < 12) fail('only ' + rows.length + ' claims checked');
  if (!/^Unresolved: 0$/m.test(c)) fail('unresolved claims remain');
  ok('CLAIMS_OK ' + rows.length);
}
if (gate === 'humanizer') {
  const h = read('humanizer.md');
  for (const s of ['## Draft', '## Audit', '## Final']) if (!h.includes(s)) fail('humanizer missing ' + s);
  ok('HUMANIZER_OK');
}
if (gate === 'ask') {
  const a = read('ASK_CHECK.md');
  const rows = a.split('\n').filter(l => /^\| A\d+ \|/.test(l));
  if (rows.length < 14) fail('only ' + rows.length + ' ask rows');
  const bad = rows.filter(l => !/\| Met \|/.test(l));
  if (bad.length) fail('not met: ' + bad.map(l => l.slice(0, 8)).join(' '));
  ok('ASK_OK ' + rows.length);
}
if (gate === 'pushed') {
  execSync('git fetch -q origin claude/cs3-process-foundation');
  const h = execSync('git rev-parse HEAD').toString().trim();
  const r = execSync('git rev-parse origin/claude/cs3-process-foundation').toString().trim();
  if (h !== r) fail('remote behind');
  ok('PUSHED_OK');
}
fail('unknown gate ' + gate);
