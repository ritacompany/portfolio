// G1: ANALYSIS.md covers every part in the inventory, has a timeline table for each concept whose played times match
// concepts.js, and lists every primitive with its parameters.
import fs from 'node:fs';
import path from 'node:path';
import { HERE, load, stubs } from './lib.mjs';

const md = fs.readFileSync(path.join(HERE, '..', 'ANALYSIS.md'), 'utf8');
const flat = md.replace(/(\d) (\d{3})/g, '$1$2');
const { CM, CONCEPTS } = load();
const fails = [];
const need = (cond, msg) => { if (!cond) fails.push(msg); };

// every inventory part has its own section
const sections = {
  'Cover "rise"': /### 4\. Cover "rise"/, 'Check': /### 1\. Check/, 'Flow': /### 2\. Flow/, 'Branch': /### 3\. Branch/,
  'Drift dots': /Drift dots \(READ/, 'Step bar': /### Step bar/, 'Loop': /### The loop/, 'Entrance': /### Entrance/,
  'Contents rail': /### Contents rail/, 'Index bar': /### Index bar/, 'Bits hover': /### Bits hover/, 'Underline wipe': /### Underline wipe/,
  'Header hairline': /Header: a 1 px line/, 'Projects sheet': /Projects sheet: opacity/, 'Phone menu': /Phone menu: the toggle/,
  'Intro': /- Intro: a full screen canvas/, 'Footer sky': /- Footer: the same red/, 'Sound': /- Sound: square wave/,
  'Responsive': /## Responsive behaviour/, 'Reduced motion': /## Reduced motion/,
};
const inv = md.split('## Inventory')[1].split('##')[0];
const rows = inv.split('\n').filter(l => /^\| \d+ \|/.test(l));
need(rows.length === Object.keys(sections).length - 2, `inventory has ${rows.length} rows, sections expect ${Object.keys(sections).length - 2}`);
for (const [k, re] of Object.entries(sections)) need(re.test(md), `no section for ${k}`);

// each diagram: played length, step marks and every track start in the table
for (const [name, head] of [['check', '### 1. Check'], ['flow', '### 2. Flow'], ['branch', '### 3. Branch']]) {
  const c = CONCEPTS[name]; const { q } = stubs();
  const tl = CM.timeline({ pace: c.pace, moveCap: c.moveCap, dur: c.dur, marks: c.marks }).add(c.build(q));
  const sec = flat.split(head)[1].split('\n### ')[0];
  need(sec.includes(`Plays ${tl.dur} ms`), `${name}: played length ${tl.dur} not stated`);
  need(sec.includes('Steps: ' + tl.marks.map(m => m[0]).join(', ') + ' ms'), `${name}: step marks differ`);
  need(/\| Starts \(ms\) \| Lasts \(ms\) \| Ease \| Values \|/.test(sec), `${name}: no timeline table`);
  const starts = new Set(tl.tracks.map(t => tl.scaled(t)).filter(t => t.at > 0).map(t => t.at));
  const tableNums = new Set((sec.match(/\| \d[\d, ]*\|/g) || []).flatMap(s => s.replace(/[| ]/g, '').split(',').map(Number)));
  const missing = [...starts].filter(s => !tableNums.has(s));
  need(!missing.length, `${name}: starts missing from the table: ${missing.join(', ')}`);
}
// cover
{
  const p = CONCEPTS.cover.plan; const sec = flat.split('### 4. Cover')[1].split('\n## ')[0];
  p.starts.forEach((s, i) => need(sec.includes(`| ${i + 1} | ${s.toFixed(0)} | ${p.stepMs(i).toFixed(0)} |`), `cover step ${i + 1} row differs`));
  need(sec.includes(`Ends at ${p.end.toFixed(0)} ms`), 'cover end differs');
}
// primitives with parameters
const prim = md.split('## The grammar: primitives')[1] || '';
for (const n of ['startAs', 'fade', 'rise', 'pop', 'travel', 'dip', 'sweep', 'swap', 'draw', 'timeline', 'loop', 'stepBar', 'drift', 'coverPlan']) {
  need(new RegExp('\\| `' + n + '` \\|[^\\n]*\\(?\\d').test(prim), `primitive ${n} missing or without a default`);
  if (n !== 'loop') need(typeof CM[n] === 'function', `primitive ${n} not in primitives.js`);
}
for (const e of ['.4, 0, .2, 1', '.22, 1, .36, 1', '.45, 0, .2, 1', '.65, 0, .35, 1']) need(prim.includes(e), `curve ${e} missing`);

if (fails.length) { console.log(fails.join('\n')); console.log('ANALYSIS_FAILED'); process.exit(1); }
console.log(`${rows.length} inventory parts, 4 concept specs, 14 primitives and 4 curves checked against the code.`);
console.log('ANALYSIS_OK');
