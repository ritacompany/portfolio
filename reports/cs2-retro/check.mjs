// Gates check for the CS2 process retrospective. Prints a success token only when every assertion passes.
import fs from 'node:fs';
const notesDir = 'research_notes/CS2 process retrospective';
const report = 'reports/CS2 process retrospective.md';
const proposal = 'reports/cs2-retro/CS3_PROCESS_PROPOSAL.md';
const verdicts = 'reports/cs2-retro/claim-check.md';
const which = process.argv[2];
const fail = (m) => { console.log('FAIL ' + m); process.exit(1); };
const read = (p) => { if (!fs.existsSync(p)) fail('missing ' + p); return fs.readFileSync(p, 'utf8'); };
const dashCheck = (p, t) => {
  if (/[—–]/.test(t)) fail(p + ' has an em or en dash');
  const prose = t.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').replace(/https?:\S+/g, '');
  if (/\s--\s/.test(prose)) fail(p + ' has a double hyphen dash');
  const ox = prose.match(/\b\w+, \w+(?: \w+)?, and \w+/);
  if (ox) fail(p + ' Oxford comma: ' + ox[0]);
};
if (which === 'notes') {
  const need = ['process-timeline.md', 'his-signals.md', 'cloud-sessions.md', 'cs3-state.md'];
  for (const n of need) { const t = read(`${notesDir}/${n}`); if (t.length < 3000) fail(n + ' too thin'); }
  console.log('NOTES_OK');
} else if (which === 'report') {
  const t = read(report);
  for (const h of ['Was a review ever done', 'What worked', 'What did not work', 'Why', 'For CS3']) if (!t.includes(h)) fail('report missing section ' + h);
  dashCheck(report, t);
  const p = read(proposal);
  for (const h of ['Keep', 'Change', 'New for CS3', 'Enforced by', 'Waits on Chadwick']) if (!p.includes(h)) fail('proposal missing ' + h);
  dashCheck(proposal, p);
  console.log('REPORT_OK');
} else if (which === 'claims') {
  const t = read(verdicts);
  const rows = t.split('\n').filter(l => /^\| *C\d+/.test(l));
  if (rows.length < 15) fail('fewer than 15 claims checked: ' + rows.length);
  const bad = rows.filter(r => /\| *(UNSUPPORTED|CONTRADICTED) *\|/i.test(r) && !/fixed/i.test(r));
  if (bad.length) fail(bad.length + ' claims unsupported and not fixed');
  console.log('CLAIMS_OK ' + rows.length);
} else fail('usage: check.mjs notes|report|claims');
