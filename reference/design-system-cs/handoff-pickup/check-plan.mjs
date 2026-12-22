#!/usr/bin/env node
// VISUALS.md covers every section in D1's page order with a verdict and, where one is needed, what it shows. TACTICS-NOW.md names every pick the
// outline walk and the two copy walks hold, each with a real bank id. Counts of the banks are read from the banks.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import path from 'node:path';
const h = path.dirname(new URL(import.meta.url).pathname), rd = f => fs.readFileSync(path.join(h, f), 'utf8'), bad = [];
const V = rd('VISUALS.md').toLowerCase(), T = rd('TACTICS-NOW.md');
const order = rd('DECISIONS.md').match(/### D1 [\s\S]*?^Now: (.*)$/m)[1].replace(' (working name)', '').replace(/\.$/, '').split(', ').map(x => x.toLowerCase());
if (order.length !== 9) bad.push(`page order has ${order.length} parts`);
const heads = V.match(/^## .*$/gm).join('\n'); for (const s of order) if (!heads.includes(s)) bad.push(`VISUALS.md has no heading for: ${s}`);
const rows = rd('VISUALS.md').split('\n').filter(l => /^\| (?!Idea|---)/.test(l) && !l.startsWith('|---')); if (rows.length < 14) bad.push('too few ideas judged');
for (const r of rows) { const c = r.split('|').map(x => x.trim()); if (!/^(Leads|Supports|Words)$/.test(c[2]) || c[3].length < 20) bad.push(`no verdict or no reason: ${c[1]}`); }
// one leading picture per section that has any, and every animated concept named is a real one in the animator
for (const s of rd('VISUALS.md').split(/^## /m).slice(1)) { const n = (s.match(/^\|[^|]*\| Leads \|/gm) || []).length; if (/^\| /m.test(s) && n !== 1 && !(n === 0 && !/^\|[^|]*\| Supports \|/m.test(s))) bad.push(`${s.split('\n')[0]}: ${n} leading pictures`); }
const presets = new Set([...execFileSync('git', ['show', 'origin/claude/cs3-concept-animator:tools/concept-animator/schema.js'], { cwd: h, encoding: 'utf8' }).matchAll(/name: '([^']+)', builtIn: true/g)].map(m => m[1]));
for (const [, n] of rd('VISUALS.md').matchAll(/Animated, from (?:the ready concept )?`([^`]+)`/g)) if (!presets.has(n)) bad.push(`no such concept in the animator: ${n}`);
const bank = f => new Set(rd('../../../docs/about-source/' + f).match(/id:\s*'t\d+'/g).map(x => x.match(/t\d+/)[0])), cs = bank('case_study_tactics.html'), re = bank('tactics_bank.html');
if (!T.includes(`${cs.size} case study tactics and ${re.size} reader effect tactics`)) bad.push(`bank counts are wrong: ${cs.size} and ${re.size}`);
for (const [, b, t] of (T + rd('VISUALS.md')).matchAll(/\b(cs|re)-(t\d+)/g)) if (!(b === 'cs' ? cs : re).has(t)) bad.push(`${b}-${t} is not in its bank`);
for (const f of ['../asks/wave4/TACTICS-OUTLINE.md', '../versions/tactics-already-built.md', '../versions/tactics-the-system-i-designed.md']) for (const u of rd(f).split(/^## Unit: /m).slice(1)) {
  const name = u.split('\n')[0], pick = (u.match(/^Pick: ((?:cs|re)-t\d+)/m) || [])[1];
  if (f.includes('OUTLINE') && /section [2345]$/.test(name)) continue; // section 2 is off the page; 3 to 5 were replaced by later walks or merges
  if (f.includes('designed') && name === 'headline') continue; // approved as written
  if (!pick || !T.includes(pick)) bad.push(`${path.basename(f)} ${name}: ${pick} is not in TACTICS-NOW.md`);
}
console.log(bad.length ? 'PLAN_FAIL\n' + bad.join('\n') : `PLAN_PASS ${rows.length} ideas judged, ${cs.size + re.size} tactics`); process.exit(bad.length ? 1 : 0);
