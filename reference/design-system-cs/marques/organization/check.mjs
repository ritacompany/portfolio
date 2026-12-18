// Gate oracle for the Organization session. Run: node check.mjs [folder]  (default: this folder)
// Prints ORGANIZATION CHECK OK only when every assertion passes.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = process.argv.slice(2).find(a => a !== 'controls-only') || dirname(fileURLToPath(import.meta.url));
const fails = [];
const need = (ok, msg) => { if (!ok) fails.push(msg); };
const want = process.argv.includes('controls-only') ? ['controls'] : ['controls', 'organization'];

// controls.json
const d = JSON.parse(readFileSync(join(dir, 'controls.json'), 'utf8'));
const req = ['layout', 'nodes', 'connectors', 'labels', 'type', 'colour', 'timing', 'easing', 'stagger', 'trigger'];
const gids = d.groups.map(g => g.id);
req.forEach(r => need(gids.includes(r), `missing group ${r}`));
const ids = new Set();
let n = 0;
for (const g of d.groups) {
  need(g.controls.length >= 3, `group ${g.id} has fewer than 3 controls`);
  for (const c of g.controls) {
    n++;
    need(!ids.has(c.id), `duplicate id ${c.id}`); ids.add(c.id);
    need(c.label && c.where, `${c.id} lacks label or where`);
    need(['measured', 'estimate', 'inferred'].includes(c.source), `${c.id} bad source`);
    if (c.type === 'range') {
      need(typeof c.min === 'number' && typeof c.max === 'number' && c.min < c.max, `${c.id} bad range`);
      need(c.default >= c.min && c.default <= c.max, `${c.id} default ${c.default} outside ${c.min}..${c.max}`);
      need(typeof c.unit === 'string' && c.step > 0, `${c.id} lacks unit or step`);
    } else if (c.type === 'select') need(c.options.includes(c.default), `${c.id} default not an option`);
    else if (c.type === 'color') need(/^#[0-9A-Fa-f]{6}$/.test(c.default), `${c.id} bad colour`);
    else if (c.type === 'toggle') need(typeof c.default === 'boolean', `${c.id} bad toggle`);
    else need(false, `${c.id} unknown type ${c.type}`);
  }
}
need(n >= 60, `only ${n} controls`);
const md = readFileSync(join(dir, 'CONTROLS.md'), 'utf8');
ids.forEach(id => need(md.includes('`' + id + '`'), `CONTROLS.md misses ${id}`));

// ORGANIZATION.md
if (want.includes('organization')) {
  const p = join(dir, 'ORGANIZATION.md');
  need(existsSync(p), 'ORGANIZATION.md missing');
  if (existsSync(p)) {
    const o = readFileSync(p, 'utf8');
    ['## The organization model', '## Measured visual system', '## How CS3 maps onto it', '## What fits', '## What does not fit', '## Measured and inferred']
      .forEach(h => need(o.includes(h), `ORGANIZATION.md lacks "${h}"`));
    ['The system I designed', 'Setting it up', 'How it holds my standard', 'The system at work', "What's still open"]
      .forEach(s => need(o.toLowerCase().includes(s.toLowerCase()), `ORGANIZATION.md does not map CS3 section "${s}"`));
  }
}

// punctuation and privacy across the folder
for (const f of readdirSync(dir)) {
  need(!/\.(png|jpe?g|webp|gif|avif)$/i.test(f), `image file ${f} in the public folder`);
  if (!/\.(md|json)$/.test(f)) continue;
  const s = readFileSync(join(dir, f), 'utf8');
  need(!/[\u2013\u2014]/.test(s), `${f} has an en or em dash`);
  need(!/(^|[^-|])--([^-|]|$)/m.test(s.replace(/^\|[-| ]+\|$/gm, '').replace(/^\s*CHECK:.*$/gm, '')), `${f} has a double hyphen`);
}
if (fails.length) { console.log(fails.join('\n')); console.log(`${fails.length} FAILED`); process.exit(1); }
console.log(`ORGANIZATION CHECK OK (${n} controls, ${d.groups.length} groups)`);
