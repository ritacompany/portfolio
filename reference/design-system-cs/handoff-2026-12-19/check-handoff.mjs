#!/usr/bin/env node
// Checks for the 19 Dec CS3 handoff (GATES.md in this folder). Run from the repo root: node <this> <transcripts|brief|approved|pushed>
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const dir = 'reference/design-system-cs/handoff-2026-12-19';
const which = process.argv[2];
const bad = [];
const read = p => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : (bad.push(`missing ${p}`), ''));

if (which === 'transcripts') {
  const t = read(`${dir}/transcript-child-session.md`);
  const words = read('.claude/harness/words/cs3.md');
  // Every message he typed in this child session (words file, session e24b2fb7) appears in the transcript.
  const entries = words.split(/^## /m).filter(e => /session e24b2fb7/.test(e.split('\n')[0]));
  if (entries.length < 6) bad.push(`words file holds ${entries.length} messages from the child session, expected 6`);
  for (const e of entries) {
    const first = e.split('\n').slice(1).join(' ').trim().slice(0, 60);
    if (first && !t.replace(/\s+/g, ' ').includes(first.replace(/\s+/g, ' '))) bad.push(`transcript lacks: ${first}`);
  }
  const heads = (t.match(/^## .* Chadwick$/gm) || []).length;
  if (heads !== entries.length) bad.push(`transcript has ${heads} of his messages, words file has ${entries.length}`);
  if (!/not typed by him/.test(t)) bad.push('the lead brief is not marked as not typed by him');
  console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'TRANSCRIPTS_OK');
} else if (which === 'brief') {
  const b = read(`${dir}/BRIEF.md`);
  const need = ['Nyi4rbxNHDv2oHaW3j9fY5', 'this is perfect now', 'soft touch of brutalism', 'between the hero and "Setting it up"',
    'placeholders', 'Then stop', 'git show origin/main:reference/design-system-cs/WORKING_LOOP.md', 'words/cs3.md',
    'transcript-child-session.md', 'APPROVED.md', 'the-system-i-designed-r8.json', 'session_01NtNprtRzbFuzMDftDvG3ZR',
    '3BAem6vX274NxKQbUvTYmJ', 'X3ozAY9wEukp9KpQvN5RUt', 'Role field', 'What I added', 'two beat', 'Michael', 'read back', '"@parent"'];
  for (const n of need) if (!b.includes(n)) bad.push(`brief lacks: ${n}`);
  console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'BRIEF_OK');
} else if (which === 'approved') {
  const a = read('reference/design-system-cs/asks/APPROVED.md');
  if (!/19 Dec, the system I designed: the written part is approved[\s\S]*this is perfect now just need to settle the layout thing/.test(a)) bad.push('A4 lacks his 19 Dec approval in his words');
  const r8 = read('reference/design-system-cs/versions/the-system-i-designed-r8.json');
  const live = read('reference/design-system-cs/design-canvas/project/system-a.dc.html');
  if (!r8.includes('soft touch of brutalism') || !live.includes('soft touch of brutalism')) bad.push('his hand edit is not in r8 and the mirror');
  console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'APPROVED_OK');
} else if (which === 'pushed') {
  const sh = c => execSync(c, { encoding: 'utf8' }).trim();
  if (sh('git rev-parse HEAD') !== sh('git rev-parse origin/claude/busy-hawking-pf14c4')) bad.push('HEAD is not on the remote branch');
  if (sh('git status --short reference .claude/harness')) bad.push('uncommitted changes under reference or the words file');
  console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'PUSHED_OK');
} else { console.log('usage: transcripts|brief|approved|pushed'); process.exit(2); }
process.exit(bad.length ? 1 : 0);
