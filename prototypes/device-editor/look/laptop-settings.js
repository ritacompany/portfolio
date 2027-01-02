// Everything that can be set on the laptop, as one flat object, without the 3D library: the shape, size, keys, parts, screen and glow of the
// laptop designer, and the material, gloss, color, room and light of Laptop look. What both had is here once. ../README.md has the whole mapping.
import { TODAY as DESIGNED, ITEMS as KNOWN, clean as cleanDesign } from '../../laptop-designer/src/settings.js';
import opening from './opening.json';

const LEFT = ['hoverTurn', 'hoverSize', 'hoverLight', 'card', 'cDark', 'cLight', 'matSize', 'matMix']; // the card's own, and what each part has for itself now
export const PARTS = ['lid', 'base', 'edges'], GLOSSY = ['lid', 'base', 'edges', 'keys', 'pad', 'frame'], METALS = ['lid', 'base', 'edges', 'pad'];
const M = (name, metal, gloss, coat = 0, pat = '', amount = .5, size = 1, more = {}) => ({ name, metal, gloss, coat, pat, amount, size, ...more });
// what a material brings to a part. The sliders go on from there. It never brings a color. skin and tile are the laptop designer's own surfaces
export const MATERIALS = {
  own: M('Plain', .16, .2), plastic: M('Glossy plastic', 0, .66), lacquer: M('Piano lacquer', 0, .3, 1), oldplastic: M('Old plastic', 0, .173, 0, '', .5, 1, { skin: 1 }),
  satin: M('Satin metal', 1, .46), steel: M('Polished metal', 1, .94), brushed: M('Brushed metal', .9, .5, 0, 'brushed', .7), scratched: M('Fine brushed', .7, .39, 0, '', .5, 1, { skin: 3 }),
  paint: M('Silver paint', .35, .365, 0, '', .5, 1, { skin: 2 }), rubber: M('Soft rubber', 0, .1, 0, 'grain', .7), velvet: M('Velvet', 0, .02, 0, 'velvet', .8, 1, { sheen: .9 }), leather: M('Leather', 0, .36, 0, 'leather', .7),
  carbon: M('Carbon fiber', .2, .5, 1, 'carbon', .55), pearl: M('Pearl', .35, .56, .5, '', .5, 1, { shift: .4 }), onyx: M('Onyx', 0, .9, 0, '', .5, 1, { tile: 'onyx' }), terrazzo: M('Terrazzo', 0, .746, 0, '', .5, 1, { tile: 'terrazzo' }),
};
export const ROOMS = { auto: 'Automatic', own: 'Bright room', sweep: 'Glints', studio: 'Studio', strips: 'Light strips', window: 'Window', sunset: 'Sunset', neon: 'Pink and blue' };
export const wear = (part, id) => { const m = MATERIALS[id]; return { [part + 'Mat']: id, [part + 'Metal']: m.metal, [part + 'Gloss']: m.gloss, [part + 'Coat']: m.coat, [part + 'Pat']: m.amount, [part + 'Size']: m.size }; };
const WAS = { none: 'own', gloss: 'plastic', satin: 'satin', rubber: 'rubber', plastic: 'oldplastic', paint: 'paint', brushed: 'scratched', onyx: 'onyx', terrazzo: 'terrazzo' }; // the designer's names for them

// Glossiness is one scale for every laptop, 0 matte to 1 mirror. `shine` is what a laptop came with and has no control of its own: at(shine) is where that
// lies on the scale. 20 percent is the laptop of the works section, so the numbers of Laptop look stay what they were
export const at = (shine) => (shine <= .37 ? shine / .37 * .2 : .2 + (shine - .37) / .63 * .8);
const FINISH = { ...Object.assign({}, ...PARTS.map((p) => ({ [p + 'Mat']: 'own', [p + 'Gloss']: .2, [p + 'Coat']: 0, [p + 'Metal']: .16, [p + 'Pat']: .5, [p + 'Size']: 1, [p + 'Mix']: 0 }))), keysGloss: .2, keysCoat: 0, padGloss: .2, padCoat: 0, padMetal: .16, frameGloss: .2, frameCoat: 0, reflect: 1, sharp: .5, room: 'auto', roomTurn: 0, glass: 0 };
const BODY = Object.fromEntries(Object.entries(DESIGNED).filter(([k]) => !LEFT.includes(k)));
export const SHAPED = { ...BODY, ...FINISH };

// how a laptop of the designer is made of what it came with: its finish on the scale above
export const finishOf = (d) => { const g = at(d.shine), m = WAS[d.material] || 'own'; return { ...FINISH, room: d.shine > .5 ? 'own' : 'auto', /* one that came shiny keeps the bright room it was made in, which is how it looked. Under that no reflection is sharp enough to tell them apart */ ...Object.fromEntries(GLOSSY.map((p) => [p + 'Gloss', g])), ...Object.fromEntries(METALS.map((p) => [p + 'Metal', d.metal])), ...Object.assign({}, ...PARTS.map((p) => ({ [p + 'Mat']: m, [p + 'Size']: d.matSize ?? 1, [p + 'Mix']: d.matMix ?? 0, ...(m === 'rubber' ? { [p + 'Pat']: 0 } : {}) }))) }; };
export const fromDesigner = (raw) => { const d = cleanDesign(raw); return clean({ ...Object.fromEntries(Object.keys(BODY).map((k) => [k, d[k]])), ...finishOf(d) }); };
// Laptop look worked on top of a laptop: its settings and the laptop it lay on, as one
const INTO = { cLid: ['cBack'], cLidEdge: ['cRim'], cFrame: ['cFrame'], cBase: ['cCase'], cBaseEdge: ['cSides'], cPad: ['cPad'], cKeys: ['cKeys'], cKeysMod: ['cKeysMod'], cKeysTop: ['cKeysTop'], cKeysSpace: ['cKeysSpace'], cBed: ['cBed'], cLetters: ['cLetters', 'cLettersMod', 'cLettersTop'] };
const LOOKED = { lamp: 1, fill: 1, reflect: 1, sharp: .5, room: 'auto', roomTurn: 0, mirror: 1, glass: 0, keyTurn: -27, keyUp: 34, edge: 0, cEdge: '#ffffff' };
export function fromLook(k, under = opening.under) {
  const d = cleanDesign(under), o = { ...fromDesigner(d) }, q = { ...LOOKED, ...k }, g0 = at(d.shine);
  for (const p of GLOSSY) { const g = +(q[p + 'Gloss'] ?? .2); o[p + 'Gloss'] = g <= .2 ? g / .2 * g0 : g0 + (g - .2) / .8 * (1 - g0); o[p + 'Coat'] = +(q[p + 'Coat'] ?? 0); } for (const p of PARTS) { o[p + 'Mat'] = q[p + 'Mat'] || 'own'; o[p + 'Metal'] = Math.max(0, Math.min(1, d.metal + (+(q[p + 'Metal'] ?? .16) - .16))); o[p + 'Pat'] = q[p + 'Pat'] ?? .5; o[p + 'Size'] = q[p + 'Size'] ?? 1; }
  if (o.keyLayout === 'one' && ['cKeysMod', 'cKeysTop', 'cKeysSpace'].some((c) => q[c])) Object.assign(o, grouped(o)); for (const c in INTO) if (/^#[0-9a-f]{6}$/i.test(q[c] || '')) for (const t of INTO[c]) o[t] = q[c]; if (q.cKeys && o.keyLayout !== 'one') for (const t of ['cKeysMod', 'cKeysTop', 'cKeysSpace']) if (!q[t] && under.keyLayout === 'one') o[t] = q.cKeys;
  Object.assign(o, { light: d.light * q.lamp, fill: d.fill * q.fill, reflect: q.fill > 0 ? q.reflect / q.fill : q.reflect, lightTurn: d.lightTurn + q.keyTurn + 27, lightUp: d.lightUp + q.keyUp - 34, mirror: q.mirror <= 1 ? d.mirror * q.mirror : d.mirror + (q.mirror - 1) * (2 - d.mirror), sharp: q.sharp, room: q.room, roomTurn: q.roomTurn, glass: q.glass, ...(q.edge > 0 ? { edgeLight: Math.min(1, d.edgeLight + q.edge), cEdge: q.cEdge } : {}) });
  return clean(o);
}
// keys of one color, told by group, so that one group can get a color of its own
export const grouped = (s) => ({ keyLayout: 'own', cKeysMod: s.cKeys, cKeysTop: s.cKeys, cKeysSpace: s.cKeys, cLettersMod: s.cLetters, cLettersTop: s.cLetters });

const LIMITS = { mirror: [0, 2], reflect: [0, 4], sharp: [0, 1], roomTurn: [-180, 180], glass: [0, 1], lightUp: [-89, 89], light: [0, 5], fill: [0, 3] };
export const limitsOf = (k) => LIMITS[k] || (/(Gloss|Coat|Metal|Pat|Mix)$/.test(k) && k in FINISH ? [0, 1] : /Size$/.test(k) && k in FINISH ? [.3, 4] : KNOWN[k] ? [KNOWN[k].min, KNOWN[k].max] : [-1e9, 1e9]);
// settings from anywhere, a file or an older save, made safe: what is missing is what the laptop opens with
export function clean(raw, under) {
  const out = { ...(under || (opening.s ? { ...SHAPED, ...opening.s } : SHAPED)) }; if (!raw || typeof raw !== 'object') return out;
  for (const k in out) { const v = raw[k], t = SHAPED[k]; if (v === undefined || v === null || v === '') continue;
    if (typeof t === 'number') { if (Number.isFinite(+v)) { const [a, b] = limitsOf(k); out[k] = Math.max(a, Math.min(b, +v)); } } else if (typeof t === 'boolean') out[k] = !!v; else if (t[0] === '#') { if (/^#[0-9a-f]{6}$/i.test(v)) out[k] = String(v).toLowerCase(); }
    else if (k === 'room') { if (Object.hasOwn(ROOMS, v)) out[k] = v; } else if (/^(lid|base|edges)Mat$/.test(k)) { if (Object.hasOwn(MATERIALS, v)) out[k] = v; } else if (KNOWN[k]?.options?.some((o) => o[0] === v)) out[k] = v; }
  return out;
}
export const LAPTOP = clean(opening.s); // the laptop as Chadwick left it in Laptop look, 2 January 2027
// what the designer's laptop is drawn from. Keys of one color are always worn by group, which looks the same, so a color never builds them again
export const laptopOf = (s) => { const o = Object.fromEntries(Object.keys(BODY).map((k) => [k, s[k]])); return { ...o, mirror: Math.min(1, s.mirror), lightUp: s.lightUp, matSize: 1, matMix: 0, ...(s.keyLayout === 'one' ? grouped(s) : {}) }; };
const QUIET = new Set([...Object.keys(FINISH), ...Object.keys(BODY).filter((k) => /^c[A-Z]/.test(k) || /^glow/.test(k)), 'shine', 'metal', 'mirror', 'material', 'matKeys', 'light', 'fill', 'lightTurn', 'lightUp', 'warmth', 'edgeLight', 'shadow', 'contact', 'grain', 'worn', 'dots', 'dotSize']);
export const shapeKey = (s) => { const o = laptopOf(s); return Object.keys(o).filter((k) => !QUIET.has(k)).map((k) => o[k]).join('|'); }; // two laptops with the same one are the same model, in other clothes
