#!/usr/bin/env node
// Every bullet in STATE, PROCESS-NOW and OPEN ends in a bracket that cites ledger rows or files that exist; quoted copy in STATE is on
// the live canvas copy; the live copies have the hashes read from the artifact on 22 Dec; no block is called approved while the ledger row it cites is open.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const h = path.dirname(new URL(import.meta.url).pathname), rd = f => fs.readFileSync(path.join(h, f), 'utf8'), bad = [];
const st = new Map(rd('DECISIONS.md').split(/^### /m).slice(1).map(b => [b.match(/^D\d+/)[0], b.match(/^Status: (.*)$/m)[1]]));
const HASH = { 'Main.dc.html': '7cf97869ae5b5b0f4b44fdb0d52eab92d07caf7ef09a74a96f9a1e9e3f909c1c', 'built-c.dc.html': '988a03da011c48ecca7853c67a7c690ee2ba5c7ca3cb0ca72bd0899ca9b3319c', 'canvas.json': '2974056de2170f1e3a26beeac9de3ad125eb371dbe8ad5a672d85e8281936004' };
for (const [f, x] of Object.entries(HASH)) if (crypto.createHash('sha256').update(fs.readFileSync(path.join(h, 'live-canvas', f))).digest('hex') !== x) bad.push(`live-canvas/${f} is not the file read from the artifact`);
const live = Object.keys(HASH).map(f => rd('live-canvas/' + f)).join('\n').replace(/<[^>]+>/g, '').replace(/&#39;|&apos;|’/g, "'").replace(/\s+/g, ' ');
let n = 0;
for (const f of ['STATE.md', 'PROCESS-NOW.md', 'OPEN.md']) for (const l of rd(f).split('\n').filter(l => l.startsWith('- '))) {
  n++; const c = (l.match(/\[([^\]]+)\]$/) || [])[1]; if (!c) { bad.push(`${f}: no source: ${l.slice(0, 60)}`); continue; }
  for (const d of c.match(/\bD\d+\b/g) || []) if (!st.has(d)) bad.push(`${f}: ${d} does not exist`);
  for (const p of [...l.matchAll(/`([^`]+)`/g)].map(m => m[1])) if (/[\/.]/.test(p) && !fs.existsSync(path.join(h, p)) && !fs.existsSync(path.resolve(h, '../../../.claude/hooks', p))) bad.push(`${f}: ${p} does not exist`);
  if (f === 'STATE.md') { for (const q of [...l.matchAll(/"([^"]+)"/g)].map(m => m[1])) if (!live.includes(q)) bad.push(`STATE.md: not on the live canvas: ${q.slice(0, 60)}`);
    if (/(?<!not )approved, in the Master/.test(l) && (c.match(/\bD\d+\b/g) || []).some(d => st.get(d) !== 'current')) bad.push(`STATE.md: approved but cites an open row: ${l.slice(0, 50)}`); }
}
const S = rd('STATE.md'); for (const [d, s] of st) if (s === 'open' && !new RegExp(`\\b${d}\\b`).test(rd('OPEN.md') + S)) bad.push(`${d} is open but not in OPEN.md or STATE.md`);
console.log(bad.length ? 'STATE_FAIL\n' + bad.join('\n') : `STATE_PASS ${n} lines sourced`); process.exit(bad.length ? 1 : 0);
