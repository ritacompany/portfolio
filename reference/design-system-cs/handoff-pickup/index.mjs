#!/usr/bin/env node
// Builds MESSAGE-INDEX.json and MESSAGE-INDEX.md: every message Chadwick wrote about CS3, numbered W1, W2... in time order.
// Sources: the words file (primary), the two exported transcripts, outside-messages.json (messages other CS3 sessions hold
// that never reached the words file) and this branch's _unfiled.md. The same message in two sources is one entry that names both.
// The check argument rebuilds in memory, counts the sources with a second, independent parser and compares both with the files on disk.
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../../..');
const rd = f => fs.readFileSync(path.resolve(root, f), 'utf8');
const WORDS = '.claude/harness/words/cs3.md', UNF = '.claude/harness/words/_unfiled.md';
const T = ['lead', 'child'].map(k => [k, `reference/design-system-cs/handoff-2026-12-19/transcript-${k}-session.md`]);
const TOPICS = fs.existsSync(path.join(here, 'topics.json')) ? JSON.parse(fs.readFileSync(path.join(here, 'topics.json'), 'utf8')) : {};

// The seeded entries carry a file name in place of a time; their order comes from their headers.
const SEED = { 'Before_the_2_Dec_message:_on_the_synthes': '2026-12-02T00:00', '2026-12-02-message.md': '2026-12-02T00:01', 'After_the_2_Dec_message': '2026-12-02T00:02', '2026-12-02-checkpoint1-notes': '2026-12-02T00:20', 'His_answer_to_the_revised_core_idea_(ver': '2026-12-02T00:21' };
const norm = s => s.replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLowerCase();
const clean = t => {
  const c = t.match(/=== BEGIN ARTIFACT COMMENT \w+ ===\n([\s\S]*?)\n=== END/);
  if (!c) return { text: t.trim() };
  const loc = (t.match(/^Location: (.*)$/m) || [])[1] || '';
  return { text: c[1].split('\n').map(l => l.replace(/^>\s?/, '')).join('\n').trim(), comment: loc.replace(/&quot;/g, '"').replace(/&#39;/g, "'") };
};
// This folder is public. One personal passage in the 19 Dec 04:15 message stays only in the words file.
const PERSONAL = /a lot of times for human eye[\s\S]*?so I brought it up initially\./;
const isBrief = t => /^Workstream: /.test(t);

function build() {
  const raw = [], skipped = [];
  // On 22 Dec Chadwick pasted this chat into the old lead chat. Only the words before the paste are new; the rest is an assistant's text or messages indexed already.
  const PASTED = /^(this chat has been so bad im still not there) "oh, let's do most of that[\s\S]*$/;
  const add = (at, session, source, body, extra = {}) => { const c = clean(body.trim().replace(PASTED, '$1')); c.text = c.text.replace(PERSONAL, '[personal detail left out here; it is in the words file, 19 Dec 04:15]'); if (!c.text) { skipped.push({ at, source, why: 'empty' }); return; } raw.push({ at: at.replace(/Z$/, ''), session, sources: [source], ...c, ...extra }); };
  for (const [file, label] of [[WORDS, 'words'], [UNF, 'unfiled']]) {
    for (const part of rd(file).split(/^## (?=\S+ session )/m).slice(1)) {
      const nl = part.indexOf('\n'); const [, t, s] = part.slice(0, nl).match(/^(\S+) session (\S+)/); const body = part.slice(nl + 1).trim();
      if (t === 'After_the_2_Dec_message') { body.split(/^(?=\d+\. )/m).filter(x => x.trim()).forEach((x, i) => add(`2026-12-02T00:${String(3 + i).padStart(2, '0')}`, s, label, x)); continue; }
      add(SEED[t] || t, s, label, body);
    }
  }
  for (const [k, f] of T) for (const part of rd(f).split(/^## (?=2026-)/m).slice(1)) {
    const nl = part.indexOf('\n'); const head = part.slice(0, nl);
    const m = head.match(/^(\S+) (\d\d:\d\d) (.*)$/);
    const body = part.slice(nl + 1).split(/^(?:\*\*\d\d[^*]*Assistant:\*\*|\*\*[^*\n]*Assistant:\*\*|- tool: )/m)[0].trim();
    if (!/^Chadwick/.test(m[3]) || isBrief(body)) { skipped.push({ at: `${m[1]}T${m[2]}`, source: `transcript ${k}`, why: 'a brief from another session, not typed by Chadwick' }); continue; }
    add(`${m[1]}T${m[2]}`, k === 'lead' ? '29b6ff23-dc6' : 'e24b2fb7-ce4', `transcript ${k}`, body);
  }
  const outp = path.join(here, 'outside-messages.json');
  for (const o of JSON.parse(fs.readFileSync(outp, 'utf8'))) {
    if (isBrief(o.text)) { skipped.push({ at: o.at, source: o.source, why: 'a brief from another session' }); continue; }
    add(o.at, o.session, o.source, o.text, { outside: o.why });
  }
  // One message, several sources: same opening words within 20 minutes, from a different source. Two sends of the same text
  // inside one source stay two messages.
  const mins = a => Date.parse(a.length <= 16 ? a + ':00Z' : a + 'Z') / 6e4;
  const list = [];
  for (const r of raw) {
    const key = norm(r.text).slice(0, 90);
    const hit = list.filter(x => norm(x.text).slice(0, 90) === key && !x.sources.includes(r.sources[0]) && Math.abs(mins(x.at) - mins(r.at)) <= 20 && !(r.outside && x.sources.some(s => s.startsWith('session events')) && r.sources[0].startsWith('session events')))
      .sort((a, b) => Math.abs(mins(a.at) - mins(r.at)) - Math.abs(mins(b.at) - mins(r.at)))[0];
    if (hit) { hit.sources.push(r.sources[0]); if (r.at.length > 16) hit.at = r.at; if (r.text.length > hit.text.length) hit.text = r.text; } else list.push({ ...r, seq: list.length });
  }
  list.sort((a, b) => mins(a.at) - mins(b.at) || a.seq - b.seq);
  list.forEach((x, i) => { x.id = `W${i + 1}`; delete x.seq; x.at = x.at.slice(0, 16); });
  for (const x of list) {
    const hay = x.text + ' ' + (x.comment || '');
    x.topics = Object.entries(TOPICS).filter(([, t]) => new RegExp(t.search, 'i').test(hay)).map(([k]) => k);
  }
  return { list, skipped, rawCount: raw.length };
}
const { list, skipped, rawCount } = build();

// Second count, by headers only, sharing nothing with build() but the file names.
const count = () => {
  const lines = f => rd(f).split('\n');
  let n = lines(WORDS).filter(l => /^## .* session /.test(l)).length + lines(UNF).filter(l => /^## .* session /.test(l)).length;
  const w = lines(WORDS); const a = w.findIndex(l => l.startsWith('## After_the_2_Dec_message')); let k = 0;
  for (let i = a + 1; !w[i].startsWith('## '); i++) if (/^\d+\. /.test(w[i])) k++;
  n += k - 1;
  for (const [, f] of T) n += lines(f).filter(l => /^## 2026-\d\d-\d\d \d\d:\d\d Chadwick/.test(l)).length;
  const o = JSON.parse(fs.readFileSync(path.join(here, 'outside-messages.json'), 'utf8')).length;
  return { n: n + o };
};
// The planted tests point the check at a damaged copy of the index.
const disk0 = process.argv[3] || path.join(here, 'MESSAGE-INDEX.json');
const json = JSON.stringify({ count: list.length, skipped, messages: list }, null, 1) + '\n';
const md = `# Message index: everything Chadwick wrote about CS3\n\nBuilt by \`index.mjs\`; never edited by hand. ${list.length} messages in time order (UTC), from the words file, the two transcripts\nand the CS3 sessions whose messages never reached the words file (marked **outside the words file**). 2 Dec entries carry\nno clock time, so their order is the order the words file gives them.\n\n` +
  list.map(x => `## ${x.id} · ${x.at} · ${x.session}${x.outside && !x.sources.includes('words') ? ' · **outside the words file** (' + x.outside + ')' : ''}\nSources: ${x.sources.join('; ')}\nTopics: ${x.topics.join(', ') || 'none'}${x.comment ? `\nComment on: ${x.comment}` : ''}\n\n${x.text.replace(/^#/gm, '\\#')}\n`).join('\n') +
  `\n## Left out\n\n${skipped.map(s => `- ${s.at}, ${s.source}: ${s.why}`).join('\n')}\n`;

if (process.argv.includes('check')) {
  const bad = []; const { n } = count(); const briefs = skipped.filter(s => /brief/.test(s.why) && !/child/.test(s.source)).length; const empties = skipped.filter(s => s.why === 'empty').length;
  if (rawCount + briefs + empties !== n) bad.push(`the sources hold ${n} entries by header count, the builder read ${rawCount} plus ${briefs} briefs and ${empties} empty`);
  const merged = list.reduce((a, x) => a + x.sources.length, 0); if (merged !== rawCount) bad.push(`${rawCount} entries read but ${merged} accounted for in the index`);
  const disk = JSON.parse(fs.readFileSync(disk0, 'utf8'));
  if (disk.messages.length !== list.length) bad.push(`index on disk has ${disk.messages.length} messages, the sources give ${list.length}`);
  if (JSON.stringify(disk) !== JSON.stringify(JSON.parse(json))) bad.push('index on disk differs from a fresh build');
  const heads = (fs.readFileSync(path.join(here, 'MESSAGE-INDEX.md'), 'utf8').match(/^## W\d+ /gm) || []).length; if (heads !== list.length) bad.push(`MESSAGE-INDEX.md lists ${heads}`);
  for (let i = 1; i < list.length; i++) if (list[i].at < list[i - 1].at) bad.push(`${list[i].id} is out of time order`);
  console.log(bad.length ? 'INDEX_FAIL\n' + bad.join('\n') : `INDEX_PASS ${list.length} messages from ${n} source entries`); process.exit(bad.length ? 1 : 0);
}
fs.writeFileSync(path.join(here, 'MESSAGE-INDEX.json'), json); fs.writeFileSync(path.join(here, 'MESSAGE-INDEX.md'), md);
console.log(`${list.length} messages; ${skipped.length} left out; ${rawCount} entries read`);
