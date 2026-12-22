#!/usr/bin/env node
// Checks DECISIONS.md against the message index and the words file. Usage: node check-ledger.mjs [ledger] [index json]
// Fails a row with no message id or no quote, a quote that is not verbatim in the message it cites (and, for a message from
// the words file, in the words file itself), a message id that does not exist, changes out of time order, a topic
// tag that is not in topics.json, or any message on the row's topic, or caught by its sweep after its last change, that the row does not list.
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const L = process.argv[2] || path.join(here, 'DECISIONS.md'), I = process.argv[3] || path.join(here, 'MESSAGE-INDEX.json');
const idx = JSON.parse(fs.readFileSync(I, 'utf8')).messages;
const words = fs.readFileSync(path.resolve(here, '../../../.claude/harness/words/cs3.md'), 'utf8').replace(/^> ?/gm, '');
const topics = JSON.parse(fs.readFileSync(path.join(here, 'topics.json'), 'utf8'));
const by = new Map(idx.map(m => [m.id, m])), num = id => +id.slice(1), flat = s => s.replace(/\s+/g, ' ');
const wflat = flat(words), bad = [], used = new Set();
export const rows = fs.readFileSync(L, 'utf8').split(/^### /m).slice(1).map(b => {
  b = b.split(/^## /m)[0]; const f = (k) => [...b.matchAll(new RegExp(`^${k}: (.*)$`, 'gm'))].map(m => m[1]);
  return { id: (b.match(/^(D\d+)/) || [])[1], title: b.split('\n')[0], topic: f('Topic')[0], status: f('Status')[0], now: f('Now')[0], first: f('First'), changed: f('Changed'), seen: (f('Read, no change')[0] || '').match(/W\d+/g) || [], sweep: f('Sweep')[0], evidence: f('Evidence')[0] };
});
for (const r of rows) {
  const e = m => bad.push(`${r.id || r.title}: ${m}`);
  if (!r.id || !/^(current|superseded|open)$/.test(r.status || '') || !r.now || !r.evidence) e('missing id, status, now or evidence');
  if (r.first.length !== 1) { e('needs exactly one First line'); continue; }
  if (!topics[r.topic]) e(`topic ${r.topic} is not in topics.json`); used.add(r.topic);
  if (!r.sweep) e('no sweep terms');
  const cites = [...r.first, ...r.changed].map(line => {
    const m = line.match(/^(W\d+) "(.*?)"(?: |$)/);
    if (!m) { e(`no message id and quote at: ${line.slice(0, 50)}`); return null; }
    const msg = by.get(m[1]); if (!msg) { e(`${m[1]} is not in the index`); return null; }
    const q = flat(m[2]);
    if (!flat(msg.text).includes(q)) e(`quote not found verbatim in ${m[1]}: "${q.slice(0, 60)}"`);
    if (msg.sources.includes('words') && !wflat.includes(q)) e(`quote not in the words file: "${q.slice(0, 60)}"`);
    return m[1];
  }).filter(Boolean);
  for (let i = 1; i < cites.length; i++) if (num(cites[i]) <= num(cites[i - 1])) e(`${cites[i]} is listed out of order`);
  for (const s of r.seen) if (!by.has(s)) e(`${s} is not in the index`);
  if (!cites.length) continue;
  const listed = new Set([...cites, ...r.seen]), last = num(cites[cites.length - 1]);
  const miss = idx.filter(m => m.topics.includes(r.topic) && !listed.has(m.id)).map(m => m.id);
  if (miss.length) e(`on the topic but not listed: ${miss.join(', ')}`);
  if (r.sweep) { const rx = new RegExp(r.sweep, 'i'); const hit = idx.filter(m => num(m.id) > last && rx.test(m.text) && !listed.has(m.id)).map(m => m.id); if (hit.length) e(`sweep hits after the last change, not listed: ${hit.join(', ')}`); }
}
for (const t of Object.keys(topics)) if (!used.has(t)) bad.push(`topic ${t} has no row`);
const ids = rows.map(r => r.id); if (new Set(ids).size !== ids.length) bad.push('two rows share an id');
if (rows.length < 30) bad.push(`only ${rows.length} rows`);
console.log(bad.length ? 'LEDGER_FAIL\n' + bad.join('\n') : `LEDGER_PASS ${rows.length} rows, ${rows.reduce((a, r) => a + 1 + r.changed.length, 0)} quotes`);
process.exitCode = bad.length ? 1 : 0;
