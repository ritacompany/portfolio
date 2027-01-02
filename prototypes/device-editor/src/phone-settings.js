// The phone: how far each of its controls goes, its looks to start from and what makes settings from a file safe. From ../../haven-phone (its own
// branch), where the names below were given; the ones shown here are in settings.js.
import { TODAY, HAVEN, PICKED, MATERIALS, FOR, ROOMS, wear } from '../look/phone-look.js';
export { TODAY, HAVEN, PICKED, MATERIALS, FOR, ROOMS, wear };
const pc = (k, label, o = {}) => ({ k, label, min: 0, max: 1, step: .01, x: 100, unit: '%', ...o }), col = (k, label, o = {}) => ({ k, label, type: 'colour', ...o });
const pat = (s, part) => MATERIALS[s[part + 'Mat']]?.pat, two = (s, part) => /carbon|marble|flecks/.test(pat(s, part));
const surface = (part, K, see) => [
  { k: part + 'Mat', label: 'Material', type: 'material', part, see },
  col('c' + K, 'Colour', { see }), col('c' + K + '2', 'Second colour', { see, when: (s) => two(s, part) }),
  pc(part + 'Shine', 'Shininess', { see, ends: ['Matte', 'Mirror'] }), pc(part + 'Metal', 'Metal look', { see, ends: ['Plastic or glass', 'Bare metal'] }), pc(part + 'Polish', 'Glossy layer on top', { see }), pc(part + 'Shift', 'Pearl colour shift', { see }),
  pc(part + 'Pat', 'Pattern strength', { see, when: (s) => !!pat(s, part) }), pc(part + 'Size', 'Pattern size', { see, min: .3, max: 5, step: .05, when: (s) => !!pat(s, part) }),
];
export const TABS = [
  { id: 'whole', label: 'Whole phone', short: 'Whole', items: [
    { k: 'allShine', label: 'Shininess of everything', type: 'made', min: 0, max: 1, step: .01, x: 100, unit: '%', keys: ['frameShine', 'backShine', 'ringShine', 'camLineShine', 'lensShine', 'borderShine'], ends: ['Matte', 'Mirror'] },
    { k: 'allColour', label: 'One colour for all of it', type: 'swatches', keys: ['cFrame', 'cBack', 'cButtons', 'cBump', 'cRings'] },
    { k: 'allMat', label: 'One material for frame and back', type: 'material', part: 'both', keys: ['frame', 'back'].flatMap((p) => Object.keys(wear(p, 'marble')).filter((k) => !/2$/.test(k))) },
  ] },
  { id: 'frame', label: 'Frame', short: 'Frame', items: [...surface('frame', 'Frame', 'side'), col('cButtons', 'Buttons', { see: 'side', follows: 'cFrame' }), col('cLines', 'Thin lines in the frame', { see: 'side' }), col('cPorts', 'Speaker holes and screws', { see: 'bottom' })] },
  { id: 'back', label: 'Back', short: 'Back', items: [...surface('back', 'Back', 'back'), { k: 'logo', label: 'Logo', type: 'chips', options: [[true, 'Apple'], ['wk', 'Your wk mark'], [false, 'None']], see: 'back' }, col('cLogo', 'Logo colour', { see: 'back', follows: 'cBack', sameAs: 'As the glass, a little lighter', when: (s) => s.logo }), pc('logoSize', 'Size of your mark', { see: 'back', min: .4, max: 1.9, when: (s) => s.logo === 'wk' }), { k: 'logoUp', label: 'Height of your mark', min: -40, max: 36, step: 1, unit: ' mm', see: 'back', when: (s) => s.logo === 'wk' }] },
  { id: 'camera', label: 'Cameras', short: 'Cameras', items: [col('cCamLine', 'Light line round the cameras', { see: 'camera', follows: 'cLines', sameAs: 'Same as the thin lines' }), pc('camLineShine', 'Shininess of that line', { see: 'camera', ends: ['Matte', 'Mirror'] }), col('cBump', 'Raised camera area', { see: 'camera', follows: 'cFrame' }), pc('bumpShine', 'Shininess of that area', { see: 'camera', follows: 'frameShine', ends: ['Matte', 'Mirror'] }), col('cRings', 'Rings round the lenses', { see: 'camera', follows: 'cFrame' }), pc('ringShine', 'Shininess of the rings', { see: 'camera', ends: ['Matte', 'Mirror'] }), col('cLens', 'Lens glass', { see: 'camera' }), pc('lensShine', 'Shininess of the lenses', { see: 'camera', ends: ['Matte', 'Mirror'] }), pc('lensShift', 'Coloured coating on the lenses', { see: 'camera' }), col('cFlash', 'Flash', { see: 'camera' })] },
  { id: 'light', label: 'Light and reflections', short: 'Light', items: [
    pc('light', 'All the light', { max: 2.5 }), pc('key', 'Main lamp', { max: 8, step: .05, x: 1, unit: '' }), { k: 'keyTurn', label: 'Lamp from the left or right', min: -180, max: 180, step: 1, unit: '°' }, { k: 'keyUp', label: 'Lamp from below or above', min: -80, max: 89, step: 1, unit: '°' }, col('cKey', 'Lamp colour'),
    { k: 'room', label: 'What it reflects', type: 'chips', options: Object.entries(ROOMS) }, { k: 'roomTurn', label: 'Turn the reflections', min: -180, max: 180, step: 1, unit: '°' }, pc('reflect', 'Strength of the reflections', { max: 2.5 }),
    pc('edge', 'Light along the edges'), col('cEdge', 'Colour of the edge light', { turnsOn: ['edge', .5] }) ] },
  { id: 'screen', label: 'Screen', short: 'Screen', items: [pc('screen', 'Screen brightness', { min: .1, max: 1.8, see: 'front' }), pc('screenColour', 'Colour strength', { max: 2, see: 'front' }), pc('glass', 'Reflections on the glass', { see: 'front' }), pc('glassSharp', 'Sharpness of those reflections', { see: 'front', turnsOn: ['glass', .5] }), col('cBorder', 'Border round the screen', { see: 'front' }), pc('borderShine', 'Shininess of the border', { see: 'front', ends: ['Matte', 'Mirror'] })] },
];
export const ITEMS = Object.fromEntries(TABS.flatMap((t) => t.items.map((i) => [i.k, { ...i, tab: t.id }])));
export const keysOf = (i) => i.keys || [i.k];

const look = (id, name, frame, back, more) => ({ id, name, s: { ...HAVEN, ...wear('frame', frame), ...wear('back', back), ...more } });
export const LOOKS = [
  { id: 'glossy', name: 'Glossy, your pick', s: PICKED },
  { id: 'haven', name: 'Your site today, top repaired', s: HAVEN },
  look('violet', 'Haven violet, polished', 'satin', 'glass', { cFrame: '#7a68ff', cBack: '#5b3fd6', ringShine: .85, lensShine: .92, lensShift: .5, room: 'studio', light: 1.1, edge: .25, cLines: '#a99cff' }),
  look('titanium', 'Natural titanium', 'titanium', 'frosted', { cFrame: '#b8b0a4', cBack: '#a8a197', backShine: .5, ringShine: .8, lensShine: .92, lensShift: .3, room: 'studio', light: 1.15, cLines: '#8b857b' }),
  look('black', 'Black steel', 'steel', 'glass', { cFrame: '#8b8b96', cBack: '#16161c', cBump: '#5a5a64', ringShine: .95, lensShine: .95, lensShift: .3, room: 'strips', reflect: .7, light: 1.3, edge: .3, cEdge: '#8d7bff', cLines: '#2a2a30' }),
  look('silver', 'Silver and white', 'satin', 'ceramic', { cFrame: '#e6e6ea', cBack: '#f4f3f7', ringShine: .85, lensShine: .92, lensShift: .35, room: 'studio', light: 1, cLines: '#c9c9cf' }),
  look('pearl', 'Pearl', 'pearl', 'pearl', { cFrame: '#d9d2ff', cBack: '#e4dcff', ringShine: .9, lensShine: .95, lensShift: .9, room: 'studio', light: 1.1, cLines: '#c8bfff' }),
  look('neon', 'Pink and blue lights', 'steel', 'ribbed', { cFrame: '#b9b4d8', cBack: '#8f86d6', ringShine: .95, lensShine: .95, lensShift: .7, room: 'neon', light: 1.5, key: .5, edge: .5, cEdge: '#ff4dd8', cLines: '#6e66a8' }),
  look('rubber', 'Lilac soft rubber', 'rubber', 'rubber', { cFrame: '#a897ff', cBack: '#a897ff', cButtons: '#ffd23e', cRings: '#8676e8', lensShine: .85, light: 1.1, cLines: '#9585ee' }),
  look('orange', 'Orange aluminium', 'satin', 'frosted', { cFrame: '#ff7a2e', cBack: '#ff8d45', backShine: .5, ringShine: .8, lensShine: .92, lensShift: .3, room: 'studio', light: 1.05, cLines: '#e0651c' }),
  look('marble', 'Black marble and gold', 'steel', 'marble', { cFrame: '#e0b05a', cBack: '#15151a', cBack2: '#d9c9a3', cBump: '#15151a', cRings: '#e0b05a', ringShine: .95, lensShine: .95, room: 'studio', light: 1.1, cLines: '#a8803a' }),
];
export const WHOLES = [['#5d4fc4', 'Haven purple, as today'], ['#a897ff', 'Lilac'], ['#e6e6ea', 'Silver'], ['#b8b0a4', 'Titanium'], ['#26262b', 'Black'], ['#e0b05a', 'Gold'], ['#ff7a2e', 'Orange'], ['#ff5c8a', 'Pink'], ['#c62f3d', 'Red'], ['#2f9e6b', 'Green'], ['#2f6bff', 'Blue'], ['#1f2f5c', 'Dark blue']];
// anything read from a file, a store or an older version comes out as settings the phone can wear
export function clean(s) {
  const out = { ...HAVEN }; if (!s || typeof s !== 'object') return out;
  for (const k of Object.keys(HAVEN)) { const v = s[k], was = HAVEN[k], i = ITEMS[k]; if (v === undefined || v === null) continue;
    if (k === 'bumpShine') out[k] = v !== '' && Number.isFinite(+v) ? Math.max(0, Math.min(1, +v)) : ''; else if (k === 'top') out[k] = v === 'old' ? 'old' : 'right'; else if (typeof was === 'number') { if (Number.isFinite(+v)) out[k] = i && i.min !== undefined ? Math.max(i.min, Math.min(i.max, +v)) : +v; } else if (k === 'logo') out[k] = v === 'wk' ? 'wk' : !!v; else if (typeof was === 'boolean') out[k] = !!v;
    else if (/^c[A-Z]/.test(k)) { if (/^#[0-9a-f]{6}$/i.test(v) || (v === '' && was === '')) out[k] = String(v).toLowerCase(); } else if (k === 'room') { if (Object.hasOwn(ROOMS, v)) out[k] = v; } else if (/Mat$/.test(k)) { if (FOR[k.slice(0, -3)].includes(v)) out[k] = v; } }
  return out;
}
export const VIEWS = [['turn', 'Turning'], ['front', 'Front'], ['top', 'Front camera'], ['side', 'Side'], ['back', 'Back'], ['camera', 'Back camera'], ['bottom', 'Bottom']];
