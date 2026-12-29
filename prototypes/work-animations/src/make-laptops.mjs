// Writes data/laptops.json: the designer's own starting laptops plus the ones Chadwick saved (saved.json, read from the designer's store on 29 December).
import { PRESETS, clean } from '../../laptop-designer/src/settings.js'; import { readFileSync, writeFileSync } from 'node:fs';
const at = (f) => new URL('../data/' + f, import.meta.url), saved = JSON.parse(readFileSync(at('saved.json'), 'utf8')), list = [...saved.map((l) => ({ name: l.name, mine: true, s: l.s })), ...PRESETS.map((p) => ({ name: p.name, s: p.s }))];
writeFileSync(at('laptops.json'), JSON.stringify(list.map((l) => ({ ...l, s: clean(l.s) })), null, 0) + '\n'); console.log(list.map((l) => l.name).join(', '));
