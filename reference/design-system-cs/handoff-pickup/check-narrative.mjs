#!/usr/bin/env node
// NARRATIVE.md: every quote with a W number is verbatim in that message, quotes from files are in the file, every section in the page order is placed,
// each join has a because, no problem lacks what was done and where it lives, and the independent reading's findings are all answered.
import fs from 'node:fs'; import path from 'node:path';
const h = path.dirname(new URL(import.meta.url).pathname), rd = f => fs.readFileSync(path.join(h, f), 'utf8'), bad = [], flat = s => s.replace(/\s+/g, ' ');
const N = fs.readFileSync(process.argv[2] || path.join(h, 'NARRATIVE.md'), 'utf8'), idx = JSON.parse(rd('MESSAGE-INDEX.json')).messages, by = new Map(idx.map(m => [m.id, flat(m.text)])); let q = 0;
for (const l of N.split('\n')) { const qs = [...l.matchAll(/"([^"]+)"/g)].map(m => m[1]), ws = l.match(/W\d+/g) || [], fs_ = [...l.matchAll(/`([^`]+\.md)`/g)].map(m => m[1]);
  for (const w of ws) if (!by.has(w)) bad.push(`${w} does not exist`);
  if (/^## Read for this|^Both transcripts/.test(l)) continue;
  for (const x of qs) { if (x === 'because') continue; q++; const hay = [...ws.map(w => by.get(w) || ''), ...fs_.map(f => flat(rd(f)))]; if (!hay.some(t => t.includes(flat(x)))) bad.push(`not verbatim where it is cited: "${x.slice(0, 60)}"`); } }
const order = rd('DECISIONS.md').match(/### D1 [\s\S]*?^Now: (.*)$/m)[1].replace(' (working name)', '').replace(/\.$/, '').split(', ').map(x => x.toLowerCase()).filter(x => x !== 'next case study');
const joins = N.split('\n').filter(l => /^\| (?!From)/.test(l)); for (const s of order) if (!joins.some(l => l.toLowerCase().includes('| ' + s))) bad.push(`no join names ${s}`);
for (const j of joins) if (j.split('|')[3].trim().length < 25) bad.push(`join with no because: ${j}`);
const P = N.split(/^### (?=\d)/m).slice(1); if (P.length < 3) bad.push('fewer than three problems'); for (const p of P) for (const k of ['What was true:', 'What was done', 'The thinking:', 'Where it lives:']) if (!p.includes(k)) bad.push(`${p.split('\n')[0]}: no ${k}`);
const R = JSON.parse(rd('NARRATIVE-REVIEW.json')); if (R.findings.length < 1) bad.push('the review found nothing at all'); for (const f of R.findings) if (!f.answer || f.answer.length < 20) bad.push(`review ${f.id} has no answer`);
console.log(bad.length ? 'NARRATIVE_FAIL\n' + bad.join('\n') : `NARRATIVE_PASS ${P.length} problems, ${joins.length} joins, ${q} quotes, ${R.findings.length} review findings answered`); process.exit(bad.length ? 1 : 0);
