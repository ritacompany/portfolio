#!/usr/bin/env node
// Nothing outside this folder changed since the pickup began (76077fb), committed or not, apart from the words log and the copy of Chadwick's 22 Dec messages, and the harness points Chadwick confirmed the same day.
import { execFileSync } from 'node:child_process'; import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..'), git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
const all = [...git('diff', '--name-only', '76077fb'), ...git('ls-files', '--others', '--exclude-standard')];
// The old lead's hook work, pushed to this branch on 22 Dec (e6408e79 to e412ee4a), is not this session's.
const theirs = git('diff', '--name-only', '4005ebc1', 'e412ee4a');
const out = all.filter(f => !(theirs.includes(f) && !git('diff', '--name-only', 'e412ee4a', '--', f).length) && !f.startsWith('reference/design-system-cs/handoff-pickup/') && !f.startsWith('.claude/harness/words/') && !['asks/source/2026-12-22-messages.md', 'versions/the-harness.md'].includes(f.replace('reference/design-system-cs/', '')));
if (!all.length) { console.log('UNTOUCHED_FAIL nothing changed at all, so this looked in the wrong place'); process.exit(1); }
console.log(out.length ? 'UNTOUCHED_FAIL\n' + out.join('\n') : `UNTOUCHED_PASS ${all.length} files, all in the pickup folder`); process.exit(out.length ? 1 : 0);
