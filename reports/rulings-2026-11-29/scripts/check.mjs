// Usage: node check.mjs <gate>
import fs from 'node:fs'; import path from 'node:path'; import {execSync} from 'node:child_process';
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const g = process.argv[2]; let ok = false; let msg = '';
if (g === 'chats') {
  const ids = fs.readFileSync(path.join(dir,'kept-sessions.txt'),'utf8').split('\n').filter(Boolean);
  const extra = fs.existsSync(path.join(dir,'sessions-before-25sep.md')) ? [...fs.readFileSync(path.join(dir,'sessions-before-25sep.md'),'utf8').matchAll(/(session_\w+)[^\n]*KEEP/g)].map(m=>m[1]) : null;
  if (extra === null) { msg = 'older listing missing'; }
  const all = [...ids, ...(extra||[])]; const bad = [];
  for (const id of all) { const f = path.join(dir,'chats',id+'.md'); if (!fs.existsSync(f) || !/reached the start: yes/i.test(fs.readFileSync(f,'utf8'))) bad.push(id); }
  ok = extra !== null && bad.length === 0 && /Listing reached the end: yes/.test(fs.readFileSync(path.join(dir,'sessions-before-25sep.md'),'utf8'));
  msg += ` sessions ${all.length}, not reached ${bad.length} ${bad.join(' ')}`;
} else if (g === 'rulings') {
  const t = fs.existsSync(path.join(dir,'RULINGS.md')) ? fs.readFileSync(path.join(dir,'RULINGS.md'),'utf8') : '';
  ok = /## Against the 29 Nov board/.test(t) && /## Against the four final audits/.test(t) && /on a branch only/.test(t) && (t.match(/^\|/gm)||[]).length > 50 && fs.existsSync(path.join(dir,'COVERAGE.md'));
  msg = `rows ${(t.match(/^\|/gm)||[]).length}`;
} else if (g === 'dashes') {
  const bad = [];
  for (const f of ['RULINGS.md','COVERAGE.md']) { const p = path.join(dir,f); if (fs.existsSync(p)) { fs.readFileSync(p,'utf8').split('\n').forEach((l,i)=>{ const own = l.replace(/"[^"]*"/g,''); if (/[–—]| -- /.test(own)) bad.push(f+':'+(i+1)); }); } else bad.push(f+' missing'); }
  ok = bad.length === 0; msg = bad.slice(0,10).join(' ');
} else if (g === 'site') {
  const out = execSync('git diff --name-only origin/main...HEAD -- site/', {cwd: dir}).toString().trim();
  ok = out === ''; msg = out;
}
console.log((ok ? 'GATE_PASS ' : 'GATE_FAIL ') + g + ' ' + msg); process.exit(ok ? 0 : 1);
