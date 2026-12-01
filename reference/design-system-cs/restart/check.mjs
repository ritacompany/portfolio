// Structural checks for the CS3 restart leaves. Usage: node check.mjs <audience|problems|process|story|reader|review>
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const here = path.dirname(new URL(import.meta.url).pathname);
const read = f => { try { return fs.readFileSync(path.join(here, f), 'utf8'); } catch { return null; } };
const fail = m => { console.log('FAIL ' + m); process.exit(1); };
const need = (t, hs, f) => hs.forEach(h => { if (!t.includes(h)) fail(`${f} missing "${h}"`); });
const sections = (t, re) => t.split(/\n(?=## )/).filter(s => re.test(s));
const copyCheck = (text, label) => {
  const tmp = path.join(here, `.copy-${label}.txt`); fs.writeFileSync(tmp, text);
  const r = spawnSync('node', [path.join(here, '../../cs2/check-copy.mjs'), '-' + '-fragments', tmp], { encoding: 'utf8' });
  fs.unlinkSync(tmp); if (!/CS2COPY_PASS/.test(r.stdout)) fail(`${label} copy check: ${r.stdout.slice(0, 600)}`);
};
const which = process.argv[2];
if (which === 'audience') {
  const t = read('AUDIENCE.md'); if (!t) fail('no AUDIENCE.md');
  need(t, ['## Reader', '## What he liked', '## What he rejected', '## Implications for CS3'], 'AUDIENCE.md');
  const n = (t.match(/Source:/g) || []).length; if (n < 10) fail(`only ${n} Source: lines`);
  console.log('AUDIENCE_OK');
} else if (which === 'problems') {
  const t = read('PROBLEMS.md'); if (!t) fail('no PROBLEMS.md');
  const ps = sections(t, /^## P\d+/); if (ps.length < 3) fail(`only ${ps.length} problems`);
  ps.forEach(s => { need(s, ['Problem:', 'Why it mattered:', 'How it was solved:', 'Evidence:'], s.split('\n')[0]);
    if (!/CONFIRMED|ESTIMATE|PARAPHRASE|INFERENCE/.test(s)) fail(`${s.split('\n')[0]} has no marker`); });
  need(t, ['## Rejected candidates'], 'PROBLEMS.md');
  console.log('PROBLEMS_OK');
} else if (which === 'process') {
  const t = read('PROCESS.md'); if (!t) fail('no PROCESS.md');
  need(t, ['## What misfit', '## What CS3 needs', '## Changed method', '## Skills per step', '## Tactics'], 'PROCESS.md');
  console.log('PROCESS_OK');
} else if (which === 'story') {
  const t = read('STORY.md'); if (!t) fail('no STORY.md');
  need(t, ['## Reader', '## Spine', '## How it honours both rulings', '## Hero'], 'STORY.md');
  const hero = sections(t, /^## Hero/)[0];
  need(hero, ['Title:', 'Role:', 'Affiliate:', 'Focus:', 'Statement:', 'Body:'], 'Hero');
  const ss = sections(t, /^## Section \d+/); if (ss.length < 4) fail(`only ${ss.length} sections`);
  const pids = new Set(); let copy = [];
  for (const s of ss) {
    need(s, ['Eyebrow:', 'Headline:', 'Says:', 'Problem answered:', 'Evidence:', 'Image:'], s.split('\n')[0]);
    if (/^Layout:/m.test(s)) fail('layout field present');
    const h = (s.match(/^Headline: (.*)$/m) || [])[1] || ''; if (h.length > 140) fail(`headline over three lines: ${h}`);
    (s.match(/\bP\d+\b/g) || []).forEach(p => pids.add(p));
    copy.push(h, (s.match(/^Eyebrow: (.*)$/m) || [])[1] || '', (s.match(/^Says:([\s\S]*?)(?=^Problem answered:)/m) || [])[1] || '');
  }
  if (pids.size < 3) fail(`only ${pids.size} problems carried into sections`);
  copy.push((hero.match(/^Statement: (.*)$/m) || [])[1] || '', (hero.match(/^Body:([\s\S]*?)(?=^Evidence:)/m) || [])[1] || '');
  copyCheck(copy.join('\n'), 'story');
  const log = read('HUMANIZER-LOG.md'); if (!log) fail('no HUMANIZER-LOG.md');
  need(log, ['## Draft', '## Audit', '## Final'], 'HUMANIZER-LOG.md');
  console.log('STORY_OK');
} else if (which === 'reader') {
  const d = path.join(here, '../reader-check/restart');
  const r = spawnSync('python3', ['-I', path.join(here, '../../cs2/reader-check/aggregate.py'), ...['run1.txt', 'run2.txt', 'run3.txt'].map(f => path.join(d, f))], { encoding: 'utf8' });
  if (r.status !== 0 || /FAIL/.test(r.stdout) || !/PASS/.test(r.stdout)) fail('reader check: ' + r.stdout.slice(0, 800));
  console.log('READER_OK');
} else if (which === 'review') {
  let j; try { j = JSON.parse(read('REVIEW.json')); } catch { fail('no REVIEW.json'); }
  for (let i = 1; i <= 13; i++) { const c = j.criteria && j.criteria['A' + i]; if (!c) fail(`A${i} missing`);
    if (c.score !== 10 || !(c.confidence >= 0.9)) fail(`A${i} ${c.score} at ${c.confidence}: ${c.why}`); }
  if (j.verdict !== 'PASS') fail('verdict ' + j.verdict);
  console.log('REVIEW_OK');
} else fail('unknown check');
