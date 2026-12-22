#!/usr/bin/env node
// Every ledger row carries search terms, the adversary checked every original row, and each of its findings has an answer whose
// row now lists the message the finding was about.
import fs from 'node:fs'; import path from 'node:path';
const h = path.dirname(new URL(import.meta.url).pathname), J = f => JSON.parse(fs.readFileSync(path.join(h, f), 'utf8'));
const L = fs.readFileSync(path.join(h, 'DECISIONS.md'), 'utf8').split(/^### /m).slice(1), F = J('SWEEP-FINDINGS.json'), A = J('SWEEP-ANSWERS.json'), idx = J('MESSAGE-INDEX.json').messages, bad = [];
const row = new Map(L.map(b => [b.match(/^D\d+/)[0], b]));
for (const [id, b] of row) if (!/^Sweep: \S/m.test(b)) bad.push(`${id} has no search terms`);
for (let i = 1; i <= 45; i++) if (!F.rows_checked.includes(`D${i}`)) bad.push(`the reviewer skipped D${i}`);
const R2 = J('SWEEP-ROUND2.json');
const R3 = J('NARRATIVE-REVIEW.json').rows_checked || []; // the third reading covered the rows added for 22 Dec
for (const id of row.keys()) if (!R2.rows_checked.includes(id) && !R3.includes(id)) bad.push(`the second pass skipped ${id}`);
if (!F.findings.length) bad.push('no findings: the reviewer did not try');
for (const f of [...F.findings, ...R2.findings]) {
  const m = idx.find(x => x.id === f.message); if (!m || !m.text.includes(f.quote)) bad.push(`${f.id}: its own quote is not in ${f.message}`);
  const a = A[f.id]; if (!a || !/^(accepted|noted|rejected)$/.test(a.outcome) || a.answer.length < 20) { bad.push(`${f.id} has no answer`); continue; }
  const ds = a.answer.match(/D\d+/g) || [];
  if (a.outcome !== 'rejected' && !ds.some(d => new RegExp(`\\b${f.message}\\b`).test(row.get(d) || ''))) bad.push(`${f.id}: no answered row lists ${f.message}`);
}
console.log(bad.length ? 'SWEEP_FAIL\n' + bad.join('\n') : `SWEEP_PASS ${row.size} rows, ${F.findings.length + R2.findings.length} findings answered`); process.exit(bad.length ? 1 : 0);
