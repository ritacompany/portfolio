// Gates for the hero block: points saved, three versions each covering every point, reader check passed.
import fs from 'node:fs';
const d = new URL('.', import.meta.url).pathname;
const t = fs.readFileSync(d + 'hero.md', 'utf8');
const bad = [];
for (const p of 'ABCDE') if (!new RegExp(`\\*\\*${p}\\. `).test(t)) bad.push(`point ${p} missing`);
for (const v of 'ABC') { const s = t.split(`### Hero · ${v}`)[1]; if (!s || !/Covers: A, B, C, D, E\./.test(s.split('###')[0])) bad.push(`version ${v} missing or not covering every point`); }
const which = process.argv[2] || 'all';
if (which === 'reader' || which === 'all') {
  const r = d + '../reader-check/hero-r1/result.txt';
  if (!fs.existsSync(r)) bad.push('reader check on the current text has not run');
  else if (/FAIL/.test(fs.readFileSync(r, 'utf8'))) bad.push('reader check has a FAIL');
}
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
console.log('HERO-PASS');
if (process.argv[2] === 'r4') {
  const r = t.slice(t.indexOf('\n## Round 4 ('));
  const errs = [];
  for (const v of 'ABC') {
    const s = (r.split(`### Round 4 · Hero · ${v}`)[1] || '').split('###')[0];
    if (!s) { errs.push(`r4 ${v} missing`); continue; }
    if (/button, a colour palette|four brand images|two typefaces/.test(s)) errs.push(`r4 ${v} still lists the starting kit`);
    if (!s.includes('Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.')) errs.push(`r4 ${v} lost the product line`);
    if ((s.match(/\bbut\b/g) || []).length > 1) errs.push(`r4 ${v} has a but chain`);
    if (/\bcan now\b/.test(s)) errs.push(`r4 ${v} uses present tense for the story (can now)`);
  }
  if (errs.length) { console.log(errs.join('\n')); process.exit(1); }
  console.log('HERO-R4-PASS'); process.exit(0);
}
