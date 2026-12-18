// Writes CONTROLS.md from controls.json so the two never disagree. Run: node build-controls-md.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const d = JSON.parse(readFileSync(join(here, 'controls.json'), 'utf8'));
const head = readFileSync(join(here, 'controls-intro.md'), 'utf8').trimEnd();
const fmt = c => {
  if (c.type === 'range') return `${c.min} to ${c.max}${c.unit ? ' ' + c.unit : ''}, step ${c.step}`;
  if (c.type === 'select') return c.options.join('; ');
  if (c.type === 'color') return 'colour picker';
  return 'on or off';
};
const val = c => (c.type === 'toggle' ? (c.default ? 'on' : 'off') : `${c.default}${c.type === 'range' && c.unit ? ' ' + c.unit : ''}`);
let out = head + '\n';
for (const g of d.groups) {
  out += `\n## ${g.label}\n\n| Control | Range | Her default | Source | Where it was read |\n|---|---|---|---|---|\n`;
  for (const c of g.controls) {
    const note = c.note ? ` ${c.note}` : '';
    out += `| ${c.label} (\`${c.id}\`) | ${fmt(c)} | ${val(c)} | ${c.source} | ${c.where}.${note} |\n`;
  }
}
writeFileSync(join(here, 'CONTROLS.md'), out);
console.log('CONTROLS.md written');
