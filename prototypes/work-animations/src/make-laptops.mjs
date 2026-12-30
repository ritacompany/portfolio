// Writes data/laptops.json: Chadwick's saved laptops (saved.json, read from the designer's store) and the designer's own starting ones.
import { PRESETS, clean } from '../../laptop-designer/src/settings.js'; import { readFileSync, writeFileSync } from 'node:fs';
const at = (f) => new URL('../data/' + f, import.meta.url), saved = JSON.parse(readFileSync(at('saved.json'), 'utf8')), flat = (a) => JSON.stringify(clean(a), (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v)), ids = new Set(PRESETS.map((p) => p.id));
const gone = ['slim', 'mine', 'pick1228']; // Chadwick deleted these three in the designer
const alike = ['Mid gray', 'Preset 4']; // the same laptop as Slim, fixed top but for a hair, so only that one is listed
const mine = saved.filter((l) => !ids.has(l.id) && !alike.includes(l.name)), list = [...mine.map((l) => ({ name: l.name, mine: true, s: l.s })), ...PRESETS.filter((p) => !gone.includes(p.id)).map((p) => ({ name: p.name, s: p.s }))].filter((l, i, a) => a.findIndex((x) => flat(x.s) === flat(l.s) && x.name === l.name) === i);
for (const l of saved) { const p = PRESETS.find((x) => x.id === l.id); if (p && flat(p.s) !== flat(l.s)) console.log('differs from the designer now: ' + l.name); }
for (const l of list) if (clean(l.s).frameT > 2.6) throw new Error(l.name + ' still has a tall band over its screen');
writeFileSync(at('laptops.json'), JSON.stringify(list.map((l) => ({ ...l, s: clean(l.s) }))) + '\n'); console.log(list.map((l) => l.name).join(', '));
