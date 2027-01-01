// Did three cold readers pass the exact words being sent? Used by case-study-canvas-guard.mjs (fixes/2026-12-23-reader-check-skipped.md).
// A run folder is any folder under reference/*/reader-check holding copy_num.txt, run1-3.txt and extra1-3.txt. It counts when
//   aggregate.py gives every version PASS, every numbered sentence was answered in all three runs, and no line was marked
//   as reading like AI, told from the machine's side or inner detail by all three readers (extra.md).
// Lines in Chadwick's own words outrank the readers: kept.txt lists them as `V1.S3 | the words as recorded`. A line is kept only
//   when that quote is in the word record and shares four words in a row with the line, so it can't be used to wave a flag through.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const norm = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
const words = (s) => (s.match(/[a-z0-9']+/gi) || []).length;
const read = (f) => fs.readFileSync(f, 'utf8');
function* folders(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) { yield path.join(dir, e.name); yield* folders(path.join(dir, e.name)); }
}
export const flat = (s) => (norm(s).match(/[a-z0-9']+/g) || []).join(' ');
export function record(project, cs) {
  const out = [], add = (d, re) => { if (fs.existsSync(d)) for (const x of fs.readdirSync(d)) if (re.test(x)) out.push(read(path.join(d, x))); };
  add(path.join(project, '.claude/harness/words'), /\.md$/); add(path.join(project, 'reference', cs, 'asks/source'), /\.md$/); add(path.join(project, 'reference', cs, 'handoff-pickup'), /^MESSAGE-INDEX\.json$/);
  return flat(out.join(' ').replace(/\\n/g, ' '));
}
function kept(file, lines, words) {
  if (!fs.existsSync(file)) return new Set();
  const ok = new Set();
  for (const m of read(file).matchAll(/^(V\d+\.S\d+)\s*\|\s*(.+)$/gm)) {
    const q = flat(m[2]).split(' '), line = ' ' + flat((lines.find((l) => l[1] === m[1]) || [])[2] || '') + ' ';
    if (words.includes(q.join(' ')) && q.some((_, i) => i + 4 <= q.length && line.includes(' ' + q.slice(i, i + 4).join(' ') + ' '))) ok.add(m[1]);
  }
  return ok;
}
export function readerCheck(project, pieces) {
  const want = [...new Set(pieces.filter((t) => words(t) >= 5 && !/^Sources?:/.test(t)).map(norm))];
  if (!want.length) return null;
  let best = null;
  const ref = path.join(project, 'reference');
  for (const cs of fs.existsSync(ref) ? fs.readdirSync(ref) : []) {
    const base = path.join(ref, cs, 'reader-check');
    if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) continue;
    for (const dir of folders(base)) {
      const f = (n) => path.join(dir, n);
      if (!fs.existsSync(f('copy_num.txt'))) continue;
      const lines = read(f('copy_num.txt')).split('\n').map((l) => l.match(/^(V\d+\.S\d+)\s+(.*)$/)).filter(Boolean);
      const copy = norm(lines.map((m) => m[2]).join(' '));
      const missing = want.filter((t) => !copy.includes(t)), why = [];
      if (missing.length) why.push(`${missing.length} line(s) no reader has seen, such as "${missing[0].slice(0, 80)}"`);
      const runs = [1, 2, 3].map((n) => f(`run${n}.txt`)), extra = [1, 2, 3].map((n) => f(`extra${n}.txt`));
      const absent = [...runs, ...extra].filter((x) => !fs.existsSync(x));
      if (absent.length) why.push(`missing ${absent.map((x) => path.basename(x)).join(', ')}`);
      else {
        for (const r of runs) { const t = read(r), un = lines.filter((m) => !new RegExp(`^${m[1].replace('.', '\\.')}\\s+Q3\\s+(yes|no)`, 'mi').test(t)); if (un.length) why.push(`${path.basename(r)} skipped ${un.length} sentence(s)`); }
        const a = spawnSync('python3', ['-I', path.join(project, 'reference/cs2/reader-check/aggregate.py'), ...runs], { encoding: 'utf8' });
        const his = kept(f('kept.txt'), lines, record(project, cs));
        // A section title can't be explained before the section that explains it, so a short label's Q2 and Q4 flags don't count.
        const label = (l) => /\sQ[24]\s/.test(l) && words((lines.find((m) => m[1] === l.trim().split(' ')[0]) || [])[2] || '') < 5;
        const flags = a.stdout.split('\n').filter((l) => /^\s+V\d+\.S\d+/.test(l) && !his.has(l.trim().split(' ')[0]) && !label(l));
        if (a.status !== 0 || !/^V\d+ (PASS|FAIL)/m.test(a.stdout) || /no decision/.test(a.stdout) || flags.length) why.push('the readers flagged: ' + (flags.join('; ') || a.stdout || a.stderr).trim());
        const sets = extra.map((x) => new Set([...read(x).matchAll(/^(V\d+\.S\d+)\s*\|/gm)].map((m) => m[1])));
        const all = [...sets[0]].filter((id) => sets[1].has(id) && sets[2].has(id) && !his.has(id));
        if (all.length) why.push(`all three readers marked ${all.join(', ')} as reading like AI, the machine's side or inner detail`);
      }
      if (!why.length) return null;
      if (!best || missing.length < best.n) best = { n: missing.length, dir: path.relative(project, dir), why };
    }
  }
  return `The reader check has not passed on these exact words${best ? ` (closest run: ${best.dir}: ${best.why.join('; ')})` : ' (no run found)'}. Run it on the final wording (reference/cs2/reader-check/README.md) and fix what it flags before this goes on the canvas.`;
}
