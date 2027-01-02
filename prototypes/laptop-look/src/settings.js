// Every control: what it is called, how far it goes, which side of the laptop shows it, and the looks to start from.
// The settings themselves, and what each one does to the laptop, are in ../look/laptop-look.js.
import { TODAY, MATERIALS, WEARS, ROOMS, COLORS, wear } from '../look/laptop-look.js';
export { TODAY, MATERIALS, WEARS, ROOMS, COLORS, wear };
const pc = (k, label, o = {}) => ({ k, label, min: 0, max: 1, step: .01, x: 100, unit: '%', ...o }), col = (k, label, o = {}) => ({ k, label, type: 'colour', ...o });
const gloss = (k, label, o) => pc(k, label, { step: .005, now: .2, ends: ['Matte', 'Mirror'], ...o }), coat = (k, label, o) => pc(k, label, { step: .005, ...o });
const paint = (k, label, see, as) => col(k, label, { see, auto: true, as });
const surface = (p, see) => [gloss(p + 'Gloss', 'Glossiness', { see }), coat(p + 'Coat', 'Glossy layer on top', { see }), { k: p + 'Mat', label: 'Material', type: 'material', part: p, see }, pc(p + 'Metal', 'Metal look', { see, ends: ['Plastic', 'Bare metal'], needs: p + 'Gloss' }), pc(p + 'Pat', 'Pattern strength', { see, when: (s) => !!MATERIALS[s[p + 'Mat']]?.pat }), pc(p + 'Size', 'Pattern size', { see, min: .3, max: 4, step: .05, when: (s) => !!MATERIALS[s[p + 'Mat']]?.pat })];
const ALL = ['lid', 'base', 'edges', 'keys', 'pad', 'frame'];
export const each = (g, c = 0, parts = ALL) => Object.fromEntries(parts.flatMap((p) => [[p + 'Gloss', g], [p + 'Coat', c]])), all = (id) => ({ ...Object.assign({}, ...WEARS.map((p) => wear(p, id))), padGloss: MATERIALS[id].gloss, padCoat: MATERIALS[id].coat });
export const TABS = [
  { id: 'whole', label: 'Whole laptop', short: 'Whole', items: [
    { k: 'allGloss', label: 'Glossiness of everything', type: 'made', min: 0, max: 1, step: .005, x: 100, unit: '%', now: .2, keys: ALL.map((p) => p + 'Gloss'), ends: ['Matte', 'Mirror'] },
    { k: 'allCoat', label: 'Glossy layer on everything', type: 'made', min: 0, max: 1, step: .005, x: 100, unit: '%', keys: ALL.map((p) => p + 'Coat') },
    { k: 'allColor', label: 'One color for lid, base, edges and trackpad', type: 'swatches', keys: ['cLid', 'cLidEdge', 'cBase', 'cBaseEdge', 'cPad'] },
    { k: 'allMat', label: 'One material for lid, base and edges', type: 'material', part: 'all', keys: Object.keys(all('own')) },
  ] },
  { id: 'lid', label: 'Lid', short: 'Lid', items: [paint('cLid', 'Color', 'back'), ...surface('lid', 'back'), paint('cFrame', 'Frame round the screen, color', 'front'), gloss('frameGloss', 'Frame round the screen, glossiness', { see: 'front' }), coat('frameCoat', 'Frame, glossy layer', { see: 'front' }), pc('glass', 'Reflections on the screen itself', { see: 'front' })] },
  { id: 'base', label: 'Base', short: 'Base', items: [paint('cBase', 'Color', 'above'), ...surface('base', 'above')] },
  { id: 'edges', label: 'Edges', short: 'Edges', items: [paint('cBaseEdge', 'Color of the base edges', 'edge'), paint('cLidEdge', 'Color of the lid edges', 'back'), ...surface('edges', 'edge')] },
  { id: 'keys', label: 'Keys and trackpad', short: 'Keys', items: [paint('cKeys', 'Letter and number keys', 'keys'), paint('cKeysMod', 'Side keys and arrows', 'keys', 'cKeys'), paint('cKeysTop', 'Top row', 'keys', 'cKeys'), paint('cKeysSpace', 'Space bar', 'keys', 'cKeys'), paint('cLetters', 'Letters on the keys', 'keys'), paint('cBed', 'Gaps between the keys', 'keys'), paint('cPad', 'Trackpad', 'pad'), gloss('keysGloss', 'Keys, glossiness', { see: 'keys' }), coat('keysCoat', 'Keys, glossy layer', { see: 'keys' }), gloss('padGloss', 'Trackpad, glossiness', { see: 'pad' }), coat('padCoat', 'Trackpad, glossy layer', { see: 'pad' })] },
  { id: 'light', label: 'Light and reflections', short: 'Light', items: [
    pc('reflect', 'Strength of the reflections', { max: 3, now: 1 }), pc('sharp', 'Sharpness of the reflections', { ends: ['Soft', 'Sharp'], now: .5 }), { k: 'room', label: 'What it reflects', type: 'chips', options: Object.entries(ROOMS) }, { k: 'roomTurn', label: 'Turn the reflections', min: -180, max: 180, step: 1, unit: '°' }, pc('mirror', 'The screen seen in the case', { hint: 'Shows once something shines', max: 2, now: 1 }),
    pc('lamp', 'Main lamp', { max: 4, now: 1 }), { k: 'keyTurn', label: 'Lamp from the left or right', hint: 'Shows once something shines', min: -180, max: 180, step: 1, unit: '°' }, { k: 'keyUp', label: 'Lamp from below or above', hint: 'Shows once something shines', min: -80, max: 89, step: 1, unit: '°' }, pc('fill', 'Soft light all round', { max: 4, now: 1 }),
    pc('edge', 'Light along the edges', {}), col('cEdge', 'Color of the edge light', { turnsOn: ['edge', .4] }) ] },
];
export const ITEMS = Object.fromEntries(TABS.flatMap((t) => t.items.map((i) => [i.k, { ...i, tab: t.id }])));
export const keysOf = (i) => i.keys || [i.k];
const look = (id, name, s) => ({ id, name, s: { ...TODAY, ...s } });
export const LOOKS = [
  look('today', 'As it is now', {}),
  look('touch', 'A touch of gloss', { ...each(.36, .25), frameGloss: .25, frameCoat: .05 }),
  look('little', 'A little glossy', { ...each(.45, .5), frameGloss: .3, frameCoat: .15 }),
  look('glossy', 'Glossy', { ...each(.62, .8), frameGloss: .4, frameCoat: .3 }),
  look('phone', 'Glossy like the phone', { ...all('lacquer'), keysCoat: .6, edgesGloss: .5, frameCoat: .4, reflect: 1.25, edge: .15 }),
  look('lid', 'Glossy lid, quiet keys', { lidGloss: .6, lidCoat: .9, edgesGloss: .6, edgesCoat: .6, baseGloss: .3 }),
  look('satin', 'Satin metal', { ...all('satin') }),
  look('mirror', 'Black mirror', { ...each(.95, 1), frameGloss: .6, sharp: .7, reflect: 1.3 }),
];
export const SWATCHES = [['', 'As it is now'], ['#3a3b40', 'Graphite'], ['#8b8d93', 'Gray'], ['#d9dade', 'Silver'], ['#f2f1f8', 'White'], ['#260c6e', 'Purple, as the phone'], ['#a897ff', 'Lilac'], ['#0c7a3c', 'Green'], ['#2f6bff', 'Blue'], ['#ff5c8a', 'Pink'], ['#ff7a2e', 'Orange'], ['#c9a35a', 'Gold']];
// the colors out of a set of settings: a start brings a finish and leaves the colors as they are
export const colorsOf = (s) => Object.fromEntries(Object.keys(COLORS).map((k) => [k, s[k]]));
// anything read from a file, a store or an older version comes out as settings the laptop can wear
export function clean(s) {
  const out = { ...TODAY }; if (!s || typeof s !== 'object') return out;
  for (const k of Object.keys(TODAY)) { const v = s[k], was = TODAY[k], i = ITEMS[k]; if (v === undefined || v === null || v === '') continue;
    if (typeof was === 'number') { if (Number.isFinite(+v)) out[k] = i && i.min !== undefined ? Math.max(i.min, Math.min(i.max, +v)) : +v; } else if (k === 'cEdge' || k in COLORS) { if (/^#[0-9a-f]{6}$/i.test(v)) out[k] = String(v).toLowerCase(); } else if (k === 'room') { if (Object.hasOwn(ROOMS, v)) out[k] = v; } else if (/Mat$/.test(k) && Object.hasOwn(MATERIALS, v)) out[k] = v; }
  return out;
}
export const SITE = [['turn', 'Turning'], ['front', 'Front'], ['side', 'Side'], ['back', 'Lid'], ['above', 'From above']];
export const NEAR = [['turn', 'Turning'], ['front', 'Front'], ['lid', 'Lid'], ['above', 'From above'], ['keys', 'Keys'], ['pad', 'Trackpad'], ['edge', 'Edge'], ['side', 'Side']];
