// Checks outline 2 against the 28 Nov frame ruling. Usage: node check-outline.mjs [material] [handoff]
import { readFileSync } from 'node:fs';
const dir = new URL('.', import.meta.url).pathname;
const m = readFileSync(process.argv[2] || dir + 'MATERIAL.md', 'utf8');
const h = readFileSync(process.argv[3] || dir + '../draft/HANDOFF.md', 'utf8');
const fails = [];
if (!/- 28 Nov 2026: CS3 takes the shape of Nayara Marques/.test(m)) fails.push('decision not logged');
const order = ['### 1. Opening', '### 2. The agent test', '### 3. Proving the checks', '### 4. What the system changed', '#### 4a. Colour', '#### 4b. Layout', '### 5. The result', '### 6. Ending'];
let last = -1;
for (const t of order) { const i = m.indexOf(t); if (i < 0 || i < last) fails.push('order: ' + t); last = i; }
if (/## Part one|## Part two/.test(m)) fails.push('old part headings remain');
for (const [n, s] of [['material', m], ['handoff', h]]) {
  if (/[–—]|\s--\s/.test(s)) fails.push(n + ': dash');
  if (/\b\w+, \w+, (and|or) \w+/.test(s)) fails.push(n + ': possible Oxford comma');
}
if (/has not ruled/.test(h)) fails.push('handoff still lists the frame as open');
if (!/28 Nov: "yes" to CS3 taking Marques/.test(h)) fails.push('handoff missing the ruling');
if (fails.length) { console.log('OUTLINE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
console.log('OUTLINE CHECK PASSED');
