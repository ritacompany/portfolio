#!/usr/bin/env node
// The harness points: all ten parts named as on Chadwick's slide, each tied to a file that exists in the Mondai repo, and every quote verbatim in its source.
import fs from 'node:fs'; import path from 'node:path';
const h = path.dirname(new URL(import.meta.url).pathname), M = process.env.MONDAI || '/home/user/mondai', bad = [], flat = s => s.replace(/\s+/g, ' ');
const T = fs.readFileSync(process.argv[2] || path.join(h, '../versions/the-harness.md'), 'utf8'), slide = fs.readFileSync(path.join(M, 'team-deck/gamma/PASTE.txt'), 'utf8').toLowerCase();
const rows = T.split('\n').filter(l => /^\| \d\d /.test(l)).map(l => l.split('|').map(x => x.trim()).filter(Boolean)); if (rows.length !== 10) bad.push(`${rows.length} parts, not ten`);
for (const [p, label, , file] of rows) { const n = p.slice(3).toLowerCase().replace(' and ', ' & '), line = slide.split('\n').find(l => l.startsWith(p.slice(0, 2))) || ''; if (!line.replace(/-/g, ' ').includes(n)) bad.push(`${p} is not the name on the slide`); if (!line.includes(label.toLowerCase())) bad.push(`${p}: ${label} is not its label`); if (!fs.existsSync(path.join(M, file.replace(/`/g, '')))) bad.push(`${p}: no such file ${file}`); }
let q = 0; for (const l of T.split('\n')) { const f = (l.match(/`([^`]+\.md)`/) || [])[1]; if (!f || !/^- "/.test(l)) continue; const s = flat(fs.readFileSync(f.startsWith('../') ? path.join(h, f) : path.join(M, f), 'utf8')); for (const [, x] of l.matchAll(/"([^"]+)"/g)) for (const part of x.split(' ... ')) { q++; if (!s.includes(flat(part))) bad.push(`not in ${f}: ${part.slice(0, 60)}`); } }
console.log(bad.length ? 'HARNESS_FAIL\n' + bad.join('\n') : `HARNESS_PASS ten parts, ${q} quotes`); process.exit(bad.length ? 1 : 0);
