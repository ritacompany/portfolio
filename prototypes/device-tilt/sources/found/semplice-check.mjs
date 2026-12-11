#!/usr/bin/env node
// Checks for the Semplice showcase search. Data: semplice/grid.json (written while working).
// grid.json: { loads: [{ n, cards, shot, flagged: [url] }], stop: "rule"|"chadwick"|null,
//              opened: [{ url, verdict: "candidate"|"near miss"|"no", note }],
//              candidates: [{ url, shot, sent: true, answer: "pending"|"yes"|"no" }] }
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2];
const fail = (m) => { console.log('FAIL: ' + m); process.exit(1); };
let g; try { g = JSON.parse(readFileSync(join(here, 'semplice/grid.json'), 'utf8')); } catch { fail('no grid.json'); }
const md = existsSync(join(here, 'semplice.md')) ? readFileSync(join(here, 'semplice.md'), 'utf8') : '';
const norm = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const candUrls = new Set(g.candidates.map((c) => norm(c.url)));
// a candidate stops the run only if it fits the sharpened filter and he has not said no
const liveUrls = new Set(g.candidates.filter((c) => c.fits !== false && c.answer !== 'no').map((c) => norm(c.url)));

if (mode === 'grid') {
  if (!g.loads.length) fail('no loads');
  g.loads.forEach((l, i) => {
    if (l.n !== i) fail(`load ${i} missing or out of order`);
    if (!existsSync(join(here, 'semplice', l.shot))) fail(`shot missing for load ${i}`);
    if (!(l.cards > 0)) fail(`load ${i} has no card count`);
  });
  // stopping rule: the plan's 5 loads of ~32 sites = 10 real loads of ~16 with no candidate, or Chadwick said stop
  const more = g.loads.slice(1);
  const tail = more.slice(-10);
  const ruleMet = tail.length === 10 && tail.every((l) => !l.flagged.some((u) => liveUrls.has(norm(u))));
  if (g.stop === 'chadwick') { console.log('grid check passed (stopped by Chadwick)'); process.exit(0); }
  if (!ruleMet) fail(`stopping rule not met: ${more.length} loads after the first, last 10 not all empty`);
  console.log(`grid check passed (${g.loads.length} screenshots, ${g.loads.at(-1).cards} cards)`);
} else if (mode === 'opened') {
  const opened = new Map(g.opened.map((o) => [norm(o.url), o]));
  for (const l of g.loads) for (const u of l.flagged) {
    const o = opened.get(norm(u));
    if (!o) fail(`flagged card not opened: ${u}`);
    if (!['candidate', 'near miss', 'no', 'blocked'].includes(o.verdict)) fail(`no verdict: ${u}`);
    if (!md.includes(norm(u))) fail(`opened card not in semplice.md: ${u}`);
  }
  for (const o of g.opened) if (o.verdict === 'candidate' && !candUrls.has(norm(o.url))) fail(`candidate verdict not in candidates: ${o.url}`);
  console.log(`opened check passed (${g.opened.length} opened)`);
} else if (mode === 'presented') {
  for (const c of g.candidates) {
    if (!c.sent) fail(`not sent to Chadwick: ${c.url}`);
    if (!existsSync(join(here, 'semplice', c.shot))) fail(`card shot missing: ${c.url}`);
    if (!['pending', 'yes', 'no'].includes(c.answer)) fail(`bad answer field: ${c.url}`);
    const row = md.split('\n').find((r) => r.includes(norm(c.url)) && r.startsWith('|'));
    if (!row) fail(`candidate not in semplice.md table: ${c.url}`);
    if (!row.toLowerCase().includes(c.answer)) fail(`semplice.md answer does not match for ${c.url}`);
  }
  console.log(`presented check passed (${g.candidates.length} candidates)`);
} else fail('usage: grid | opened | presented');
