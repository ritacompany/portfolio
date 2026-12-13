// Fails when a file every session reads first still names one Figma file as the source for all sessions.
// Usage: node check-pointers.mjs [git ref]. With a ref, checks that ref's copies (negative control on main).
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
const ref = process.argv[2];
const files = ['CLAUDE.md', 'docs/PROJECT_CONTEXT.md', 'NEXT.md', '.claude/portfolio-rules.md'];
const PIN = /IarvWaqjIwrZ2afQmMxKm6|5RO0m4bYYrTvbiaOgaU3tI|no list of Figma locations/;
let bad = 0;
for (const f of files) {
  const text = ref ? execFileSync('git', ['show', `${ref}:${f}`], { encoding: 'utf8' }) : existsSync(f) ? readFileSync(f, 'utf8') : '';
  text.split('\n').forEach((l, i) => { if (PIN.test(l)) { bad++; console.log(`${f}:${i + 1}: ${l.trim()}`); } });
}
console.log(bad ? `POINTERS_FAIL ${bad}` : 'POINTERS_OK');
process.exit(bad ? 1 : 0);
