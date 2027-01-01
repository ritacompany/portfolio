// node reports/cs3-harness-context/check.mjs coverage | copy | paths | plant
// Repositories: this one, ../mondai and ../mondaihistory. Names never to print sit in .unlazy/private-names.txt (not in git).
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(here, '../..');
const read = f => fs.readFileSync(f, 'utf8');
const report = () => read(path.join(here, 'REPORT.md'));
const asks = ['A3','A4','A5','A6','A7','A8','A9','A10','A11','A12','A13','A14','A16','A17'];

function coverage(t) {
  const bad = [];
  for (const a of asks) {
    const row = t.split('\n').find(l => l.startsWith(`| ${a} |`));
    const cells = row ? row.split('|').slice(1, -1).map(c => c.trim()) : [];
    if (cells.length < 4 || cells.some(c => c.length < 2)) bad.push(`${a}: no full row`);
  }
  for (let q = 1; q <= 8; q++) {
    const m = t.match(new RegExp(`\\n### ${q}\\. [^\\n]+\\n([\\s\\S]*?)(?=\\n##)`));
    if (!m || m[1].length < 600) bad.push(`question ${q}: missing or too thin`);
  }
  return bad;
}
function copy(t, names) {
  const bad = [];
  t.replace(/```[\s\S]*?```/g, '').split('\n').forEach((l, i) => {
    const s = l.replace(/^\s*[-*] /, '').replace(/`[^`]*`/g, 'X').replace(/"[^"]*"/g, 'X').replace(/https?:[^\s),]+/g, 'X'); // bullets, paths, his or a source's quoted words and links are not ours to reword
    if (/[\u2013\u2014]|\w ?-- ?\w| - /.test(s)) bad.push(`line ${i + 1}: dash`);
    if (/\w+, [^,.;:|]{1,40}, (and|or) /.test(s)) bad.push(`line ${i + 1}: Oxford comma? ${s.match(/\w+, [^,.;:|]{1,40}, (and|or) /)[0]}`);
    for (const n of names) if (new RegExp(`\\b${n}\\b`).test(l)) bad.push(`line ${i + 1}: private name`);
  });
  return bad;
}
function paths(t) {
  const bad = []; let n = 0;
  // Written as `M:path`, `H:path` or `P:path`, with an optional :line, :from-to or #message.
  for (const [, r, p, line, , msg] of t.matchAll(/`([MHP]):([^`:#]+)(?::(\d+)(-\d+)?)?(?:#(\d+))?`/g)) {
    n++;
    const f = path.join({ M: path.resolve(root, '../mondai'), H: path.resolve(root, '../mondaihistory/claude/conversations'), P: root }[r], p);
    if (!fs.existsSync(f)) { bad.push(`${r}:${p} missing`); continue; }
    if (line && read(f).split('\n').length < +line) bad.push(`${r}:${p} has no line ${line}`);
    if (msg && !read(f).includes(`### [${msg}]`)) bad.push(`${r}:${p} has no message ${msg}`);
  }
  if (n < 20) bad.push(`only ${n} paths found`);
  return bad;
}
const names = fs.existsSync(path.join(root, '.unlazy/private-names.txt')) ? read(path.join(root, '.unlazy/private-names.txt')).split('\n').filter(Boolean) : null;
const mode = process.argv[2];
const done = (bad, ok) => { console.log(bad.length ? bad.join('\n') : ok); process.exit(bad.length ? 1 : 0); };
if (mode === 'coverage') done(coverage(report()), 'COVERAGE OK');
if (mode === 'copy') { if (!names) done(['the name list is missing, so names were not checked'], ''); done(['REPORT.md', 'GATES.md', 'CLAIM-CHECK.md'].flatMap(f => copy(read(path.join(here, f)), names).map(b => `${f} ${b}`)), 'COPY OK'); }
if (mode === 'paths') done(paths(report()), 'PATHS OK');
if (mode === 'plant') { // each check must fail on a planted fault
  const got = [coverage('| A3 | x |').length > 0, copy('a \u2014 b', []).length === 1, copy('red, green, and blue', []).length === 1, copy('Zed', ['Zed']).length === 1, copy('red, green and blue', []).length === 0, paths('`M:no/such/file.md`').some(b => /missing/.test(b)), paths('`P:CLAUDE.md:99999`').some(b => /no line/.test(b))];
  done(got.every(Boolean) ? [] : [`planted faults: ${got.join(' ')}`], 'PLANTS CAUGHT 7 of 7');
}
