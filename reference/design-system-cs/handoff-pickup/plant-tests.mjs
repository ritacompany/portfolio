#!/usr/bin/env node
// Plants one mistake at a time in a temporary copy and proves the checker that should catch it does, for the right reason.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const h = path.dirname(new URL(import.meta.url).pathname), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'plant-')), rd = f => fs.readFileSync(path.join(h, f), 'utf8'), bad = []; let n = 0;
const run = (s, ...a) => spawnSync('node', [path.join(h, s), ...a], { encoding: 'utf8', cwd: path.resolve(h, '../../..') });
const plant = (name, src, edit, script, args, want) => { n++; const t = rd(src), e = edit(t); if (e === t) return bad.push(`${name}: the plant changed nothing`); const p = path.join(tmp, n + path.extname(src)); fs.writeFileSync(p, e); const r = run(script, ...args(p)); if (r.status === 0 || !want.test(r.stdout)) bad.push(`${name}: not caught (${r.stdout.trim().slice(0, 120)})`); };
const led = p => [p], ind = p => ['check', p];
if (run('check-ledger.mjs').status !== 0) bad.push('the clean ledger does not pass');
plant('row with no message id', 'DECISIONS.md', t => t.replace('First: W67 "', 'First: "'), 'check-ledger.mjs', led, /D29: no message id/);
plant('altered quote', 'DECISIONS.md', t => t.replace('should always be three lines', 'should always be two lines'), 'check-ledger.mjs', led, /D29: quote not found/);
plant('quote cited to the wrong message', 'DECISIONS.md', t => t.replace('First: W67 "', 'First: W66 "'), 'check-ledger.mjs', led, /D29: quote not found/);
plant('early decision given as current, later message hidden', 'DECISIONS.md', t => t.replace(/^Changed: W108 "I think what we actually need.*\n/m, ''), 'check-ledger.mjs', led, /D1: .*W108/);
plant('later message left out of the hero line', 'DECISIONS.md', t => t.replace(/^Changed: W48 .*\n/m, ''), 'check-ledger.mjs', led, /D6: .*W48/);
plant('changes out of order', 'DECISIONS.md', t => t.replace(/^(Changed: W47 .*\n)(Changed: W48 .*\n)/m, '$2$1'), 'check-ledger.mjs', led, /listed out of order/);
const drop = f => t => { const d = JSON.parse(t); f(d); return JSON.stringify(d); };
plant('message dropped from the index', 'MESSAGE-INDEX.json', drop(d => d.messages.splice(85, 1)), 'index.mjs', ind, /the sources give/);
plant('message text changed in the index', 'MESSAGE-INDEX.json', drop(d => { d.messages[85].text += ' x'; }), 'index.mjs', ind, /differs from a fresh build/);
plant('one wrong quiz answer', 'QUIZ-ANSWERS.json', drop(d => { d[7].answer = 'Z'; }), 'score-quiz.mjs', led, /14\/15, missed 7/);
plant('narrative quote altered', 'NARRATIVE.md', t => t.replace('all that existed was an idea', 'all we had was an idea'), 'check-narrative.mjs', led, /not verbatim/);
plant('narrative join dropped', 'NARRATIVE.md', t => t.replace(/^\| .*\| The system at work \|.*\n/m, '').replace(/^\| The system at work \|.*\n/m, ''), 'check-narrative.mjs', led, /no join names the system at work/);
plant('a harness part cut', '../versions/the-harness.md', t => t.replace(/^\| 05 .*\n/m, ''), 'check-harness.mjs', led, /9 parts/);
plant('a harness quote altered', '../versions/the-harness.md', t => t.replace('a little work and', 'some work and'), 'check-harness.mjs', led, /not in team-deck/);
fs.rmSync(tmp, { recursive: true });
console.log(bad.length ? 'PLANTS_FAIL\n' + bad.join('\n') : `PLANTS_PASS ${n} planted mistakes caught`); process.exit(bad.length ? 1 : 0);
