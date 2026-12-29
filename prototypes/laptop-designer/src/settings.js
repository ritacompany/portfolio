// Every control on the page, what it is called, how far it goes, and the seven starting points.
// Lengths are stored in centimetres; x10 means the page shows millimetres.
export const TODAY = {
  width: 35.46, depth: 24.81, baseThick: 1.1, corner: 1.05, edge: .16, lidHeight: 24.85, lidThick: .55, lidAngle: 103.2, thumb: 4.4,
  frameL: .55, frameR: .55, frameT: .55, frameB: 2.03, rim: .18, screenRound: .36, screenDepth: .03, notch: true, notchW: 3.72, notchH: .84,
  kbW: 27.23, kbH: 10.86, kbX: 0, kbY: 4.2, gapX: .249, gapY: .25, keyHeight: .17, keyRound: .2, keyEdge: .03, keyTaper: 0, keySink: .16,
  keyStyle: 'flat', keyLayout: 'own', keySwap: false, cRing: '#85858c',
  letters: true, letterSize: .52, letterSpace: .02, letterWeight: 400,
  padW: 15.89, padH: 9.94, padX: 0, padY: -6.85, padRound: .5, padDepth: 0,
  cCase: '#3a383b', cSides: '#141015', cBack: '#3a383b', cRim: '#3a383b', cFrame: '#010101', cKeys: '#0b0b0c', cKeysMod: '#0b0b0c', cKeysTop: '#0b0b0c', cKeysSpace: '#0b0b0c', cLetters: '#ffffff', cLettersMod: '#ffffff', cLettersTop: '#ffffff', cPad: '#302e32', cBed: '#010101',
  accentKeys: 'none', cAcc1: '#ff8a3a', cAcc2: '#59d66b', cAcc3: '#3f86e8',
  material: 'none', matKeys: false, matSize: 1, matMix: 0, mirror: 0, shine: .2, metal: .3, grain: 0, clay: 0, facets: 0, worn: 0, steps: 0, dots: 0, dotSize: 2,
  glowLook: 'none', glow: .5, glowReach: .5, glowRoom: .2, glowHaze: .2, glowDim: .4, glowFlicker: 0, glowOwn: true, cGlow: '#4a7dff',
  light: 1.08, fill: .9, lightTurn: -27, lightUp: 34, warmth: 0, edgeLight: 0, cEdge: '#6a5bff', shadow: 0,
  turn: -25, tip: -2.5, lean: 4.6, size: 100, height: 0, hoverTurn: 9.4, hoverSize: 113.5, hoverLight: true, card: 'dark', cDark: '#040405', cLight: '#f2f1f8',
};
const n = (k, label, min, max, step = .1, o = {}) => ({ k, label, min, max, step, ...o });
const mm = (k, label, min, max, o = {}) => ({ k, label, min, max, step: .01, x: 10, unit: 'mm', ...o }), cm = (k, label, min, max, o = {}) => n(k, label, min, max, .05, { unit: 'cm', ...o });
const pc = (k, label, o = {}) => ({ k, label, min: 0, max: 1, step: .01, x: 100, unit: '%', ...o }), col = (k, label, o = {}) => ({ k, label, type: 'colour', ...o });
// the panel's two rows of tabs: the top row, then the groups that name it in `tab`
export const TABS = [['shape', 'Shape'], ['keyboard', 'Keyboard'], ['finish', 'Finish'], ['scene', 'Scene']];
export const GROUPS = [
  { id: 'size', tab: 'shape', short: 'Size', label: 'Proportions', items: [
    cm('width', 'Overall width', 20, 50), cm('depth', 'Overall depth', 15, 38), cm('baseThick', 'Base thickness', .4, 6),
    cm('corner', 'Corner roundness', 0, 6), mm('edge', 'Edge softness', 0, 2), n('lidAngle', 'Lid angle', 40, 160, .5, { unit: '°' }), cm('thumb', 'Opening notch width', 0, 14)] },
  { id: 'screen', tab: 'shape', short: 'Top screen', label: 'Top screen', note: 'Drag an edge in the drawing. The outer edges resize the top, the green edges change the borders.', items: [
    { k: 'top', label: 'The top, from the front', type: 'drawing', made: true },
    { k: 'shape', label: 'Screen shape', type: 'swatches', made: true, options: [['16:9', 'Wide'], ['16:10', 'Laptop'], ['site', 'Your site'], ['4:3', 'Square']] },
    cm('lidHeight', 'Height of the top', 12, 40, { hint: 'The borders stay, the screen grows' }), mm('border', 'Border, sides and top', .15, 6, { made: true, hint: 'Makes all three the same' }), mm('frameB', 'Border, bottom', .15, 8),
    mm('screenRound', 'Screen corner roundness', 0, 4), mm('screenDepth', 'How deep the screen sits', 0, 1.5), cm('lidThick', 'Thickness of the top', .2, 5), mm('rim', 'Lid edge, width', 0, 1, { hint: 'The thin line between the screen frame and the card' }),
    { k: 'notch', label: 'Camera notch', type: 'switch' }, cm('notchW', 'Notch width', .5, 14, { when: 'notch' }), mm('notchH', 'Notch height', .2, 4, { when: 'notch' }),
    mm('frameT', 'Border, top only', .15, 6), mm('frameL', 'Border, left only', .15, 6), mm('frameR', 'Border, right only', .15, 6)] },
  { id: 'pad', tab: 'shape', short: 'Trackpad', label: 'Trackpad', items: [
    cm('padW', 'Trackpad width', 3, 34), cm('padH', 'Trackpad height', 1.5, 16), cm('padX', 'Move left or right', -10, 10), cm('padY', 'Move towards the keyboard', -14, 2, { hint: 'A smaller trackpad has more room to move' }), mm('padRound', 'Trackpad corner roundness', 0, 4), mm('padDepth', 'How deep it sits', -.8, .8, { hint: 'Below zero it stands up' })] },
  { id: 'keystyle', tab: 'keyboard', short: 'Style', label: 'Key style', items: [
    { k: 'keyStyle', label: 'Style', type: 'swatches', options: [['flat', 'Laptop'], ['low', 'Low and soft'], ['desk', 'Desktop'], ['tall', 'Old computer'], ['round', 'Typewriter']] },
    col('cRing', 'Metal rims', { when: 'keyStyle', only: ['round'] })] },
  { id: 'keycols', tab: 'keyboard', short: 'Colours', label: 'Key colours', note: 'Patterns share out the colours below: letter keys are the plain ones, outer keys are the coloured ones and the top row colour is the second colour.', items: [
    { k: 'keyLayout', label: 'Colour pattern', type: 'swatches', options: [['one', 'All one colour'], ['own', 'By group'], ['esc', 'Escape only'], ['pair', 'Escape and return'], ['trio', 'With spacebar'], ['arrows', 'With arrows'], ['edge', 'Outer edge'], ['pop', 'Edge and ends'], ['popspace', 'Edge and space'], ['stripe', 'Striped edge'], ['fade', 'Fade across']] },
    { k: 'keySwap', label: 'Swap plain and coloured', type: 'switch' },
    col('cKeys', 'Letter keys', { hint: 'Numbers, symbols' }), col('cKeysMod', 'Outer keys', { hint: 'Tab, shift, arrows' }), col('cKeysTop', 'Top row keys'), col('cKeysSpace', 'Spacebar'), col('cBed', 'Between the keys'),
    { k: 'accentKeys', label: 'Accent keys', type: 'select', options: [['none', 'None'], ['few', 'Escape, return and space'], ['arrows', 'Arrow keys'], ['words', 'Keys with words'], ['top', 'Top row'], ['sweep', 'Three colours across']] },
    col('cAcc1', 'Accent one', { when: 'accentKeys' }), col('cAcc2', 'Accent two', { when: 'accentKeys', only: ['few', 'sweep'] }), col('cAcc3', 'Accent three', { when: 'accentKeys', only: ['sweep'] })] },
  { id: 'keys', tab: 'keyboard', short: 'Layout', label: 'Key size and spacing', items: [
    cm('kbW', 'Keyboard width', 14, 46), cm('kbH', 'Keyboard height', 5, 20), cm('kbX', 'Move left or right', -8, 8), cm('kbY', 'Move towards the screen', -6, 9),
    mm('gapX', 'Gap between keys, across', 0, 1.2), mm('gapY', 'Gap between keys, down', 0, 1.2), mm('keyHeight', 'Key height', .05, 2), mm('keyRound', 'Key corner roundness', 0, .85), mm('keyEdge', 'Key edge softness', 0, .4),
    pc('keyTaper', 'Narrower towards the top'), mm('keySink', 'How far keys sink in', .02, 1)] },
  { id: 'letters', tab: 'keyboard', short: 'Letters', label: 'Letters on the keys', items: [
    { k: 'letters', label: 'Show letters', type: 'switch' }, mm('letterSize', 'Letter size', .15, 1.2, { when: 'letters' }), pc('letterSpace', 'Space between letters', { min: -.05, max: .5, when: 'letters' }), n('letterWeight', 'Letter weight', 100, 900, 10, { when: 'letters' }), col('cLetters', 'Print on letter keys', { when: 'letters' }), col('cLettersMod', 'Print on outer keys', { when: 'letters' }), col('cLettersTop', 'Print on top row', { when: 'letters' })] },
  { id: 'colours', tab: 'finish', short: 'Colours', label: 'Case and screen colours', items: [
    col('cCase', 'Case'), col('cSides', 'Case edges'), col('cBack', 'Lid back'), col('cRim', 'Lid edge'), col('cFrame', 'Screen frame'), col('cPad', 'Trackpad')] },
  { id: 'material', tab: 'finish', short: 'Material', label: 'Material', note: 'Pick a material, then slide it from matte to glossy. The three sliders under it are for fine tuning.', items: [
    { k: 'material', label: 'Case material', type: 'swatches', options: [['none', 'Plain'], ['satin', 'Satin metal'], ['gloss', 'Glossy plastic'], ['rubber', 'Soft rubber'], ['onyx', 'Onyx'], ['terrazzo', 'Terrazzo']] },
    pc('gloss', 'Matte to glossy', { made: true, ends: ['Matte', 'Glossy'], hint: 'Moves shine and screen reflection together' }), pc('shine', 'Shine'), pc('mirror', 'Screen reflection'), pc('metal', 'Metal look'),
    { k: 'matKeys', label: 'On the keys too', type: 'switch', when: 'material' }, n('matSize', 'Pattern size', .3, 3, .01, { x: 100, unit: '%', when: 'material', only: ['onyx', 'terrazzo'] }), pc('matMix', 'Mix in your case colours', { when: 'material', only: ['onyx', 'terrazzo'] })] },
  { id: 'surface', tab: 'finish', short: 'Surface', label: 'Surface', note: 'Each runs from none to strong, and you can mix them.', items: [
    pc('grain', 'Grain'), pc('clay', 'Uneven clay feel'), pc('facets', 'Flat facets'), pc('worn', 'Worn texture'), pc('steps', 'Stepped corners'), pc('dots', 'Dotted shading'), n('dotSize', 'Dot size', 1, 6, .5, { unit: 'px' })] },
  { id: 'glow', tab: 'scene', short: 'Glow', label: 'Screen glow', note: 'The screen lights up the keys, the case and the air around them like an old TV. The picture itself stays as it is.', items: [
    { k: 'glowLook', label: 'Glow', type: 'swatches', options: [['none', 'Off'], ['soft', 'Soft'], ['tv', 'Old TV'], ['night', 'Dark room']] },
    pc('glow', 'Strength', { when: 'glowLook' }), pc('glowReach', 'How far it spreads', { when: 'glowLook' }), pc('glowRoom', 'Light in the air', { when: 'glowLook' }), pc('glowHaze', 'Haze around the screen', { when: 'glowLook' }), pc('glowDim', 'Dim the other lights', { when: 'glowLook' }), pc('glowFlicker', 'Flicker', { when: 'glowLook' }),
    { k: 'glowOwn', label: 'Take the colour from the picture', type: 'switch', when: 'glowLook' }, col('cGlow', 'Glow colour', { when: 'glowLook', unless: 'glowOwn' })] },
  { id: 'light', tab: 'scene', short: 'Light', label: 'Light', items: [
    n('light', 'Main light', 0, 5, .02), n('fill', 'Soft light all round', 0, 3, .02), n('lightTurn', 'Light from left or right', -180, 180, 1, { unit: '°' }), n('lightUp', 'Light height', 0, 90, 1, { unit: '°' }), pc('warmth', 'Cool to warm', { min: -1, max: 1 }), pc('shadow', 'Shadows'), pc('edgeLight', 'Coloured edge light'), col('cEdge', 'Edge light colour')] },
  { id: 'view', tab: 'scene', short: 'View', label: 'View on the card', items: [
    n('turn', 'Turn', -180, 180, .5, { unit: '°' }), n('tip', 'Tip forward or back', -90, 90, .5, { unit: '°' }), n('lean', 'Lean', -180, 180, .1, { unit: '°' }), n('size', 'Size in the card', 40, 160, 1, { unit: '%' }), n('height', 'Move up or down', -80, 80, 1, { unit: 'px' }),
    { k: 'card', label: 'Card at rest', type: 'select', options: [['dark', 'Dark'], ['light', 'Light']] }, col('cDark', 'Dark card background'), col('cLight', 'Light card background'), n('hoverTurn', 'Hover: extra turn', -60, 60, .2, { unit: '°' }), n('hoverSize', 'Hover: size', 80, 150, .5, { unit: '%' }), { k: 'hoverLight', label: 'Hover swaps the card colour', type: 'switch' }] }
];
// what each material does to the sliders; the pattern itself is a picture laid on the case (src/img, both CC0 from ambientCG)
export const MATERIALS = { satin: { metal: 1, shine: .66, mirror: .7 }, gloss: { metal: 0, shine: .9, mirror: 1 }, rubber: { metal: 0, shine: .12, mirror: 0 }, onyx: { metal: 0, shine: .92, mirror: 1 }, terrazzo: { metal: 0, shine: .8, mirror: .8 } };
// where each glow starts its sliders
export const GLOWS = { soft: { glow: .4, glowReach: .4, glowRoom: .15, glowHaze: .15, glowDim: .35, glowFlicker: 0 }, tv: { glow: .7, glowReach: .5, glowRoom: .3, glowHaze: .2, glowDim: .65, glowFlicker: .3 }, night: { glow: .9, glowReach: .6, glowRoom: .25, glowHaze: .15, glowDim: .95, glowFlicker: 0 } };
// what each key style does to the keyboard's sliders; its own top, stem and rims are in shape.js
export const KEYSTYLES = { low: { keyHeight: .4, keyRound: .5, keyEdge: .18, keyTaper: .2, keySink: .16, gapX: .16, gapY: .16 }, desk: { keyHeight: .75, keyRound: .2, keyEdge: .1, keyTaper: .75, keySink: .2, gapX: .1, gapY: .1 }, tall: { keyHeight: 1.2, keyRound: .3, keyEdge: .16, keyTaper: 1, keySink: .2, gapX: .08, gapY: .08 }, round: { keyHeight: .95, keyRound: .85, keyEdge: .08, keyTaper: 0, keySink: .25, gapX: .24, gapY: .24 } };
export const TILE = { onyx: 34, terrazzo: 24 }; // centimetres one tile covers at 100%
export const VIEW = ['turn', 'tip', 'lean', 'size', 'height', 'hoverTurn', 'hoverSize', 'hoverLight', 'card', 'cDark', 'cLight'];
// controls that are worked out from other settings: `get` reads them, `set` says what to change
// matte to glossy is one slider over two settings. Most of its travel is shine; the last stretch turns the case into a mirror.
// It runs through `from`, the shine and reflection the look or material starts with, so sliding away and back loses nothing
const GLOSS = .7, SHINE = .9, glossAt = (shine) => (shine <= SHINE ? shine / SHINE * GLOSS : GLOSS + (shine - SHINE) / (1 - SHINE) * (1 - GLOSS));
const SHAPES = { '16:9': 16 / 9, '16:10': 1.6, site: 34.36 / 22.27, '4:3': 4 / 3 };
export const MADE = {
  gloss: { get: (s) => glossAt(s.shine), set: (s, v, from) => { const t = glossAt(from.shine); return { shine: v <= GLOSS ? v / GLOSS * SHINE : SHINE + (v - GLOSS) / (1 - GLOSS) * (1 - SHINE), mirror: v <= t ? from.mirror * (v / (t || 1)) ** 2 : from.mirror + (1 - from.mirror) * (v - t) / (1 - t) }; } },
top: { get: (s) => ['width', 'lidHeight', 'frameL', 'frameR', 'frameT', 'frameB'].map((k) => s[k]).join() },
  // the borders stay as they are; the top gets as tall as this shape of screen needs
  shape: { get: (s) => Object.keys(SHAPES).find((k) => Math.abs((s.width - s.frameL - s.frameR) / (s.lidHeight - s.frameT - s.frameB) - SHAPES[k]) < .012) || '', set: (s, v) => ({ lidHeight: (s.width - s.frameL - s.frameR) / SHAPES[v] + s.frameT + s.frameB }) },
  border: { get: (s) => (s.frameL + s.frameR + s.frameT) / 3, set: (s, v) => ({ frameL: v, frameR: v, frameT: v }) },
};
const pre = (o) => ({ metal: 0, rim: .1, ...o });
// the six finishes from laptop-board/blender/laptop.py, in centimetres
export const PRESETS = [
  // his own laptops of 28 December, put in his presets once; after that they are his to rename or delete. The first is what the page opens with
  { id: 'slim', own: true, name: 'Slim and sharp', s: { width: 38.05, depth: 26.6, baseThick: 1.25, corner: 0.55, edge: 0, lidHeight: 29.55, lidThick: 0.65, lidAngle: 99, thumb: 4.05, frameL: 0.425, frameR: 0.425, frameT: 3.91, frameB: 3.01, rim: 0.28, screenRound: 0.51, screenDepth: 0.19, notchW: 3.55, notchH: 0.9, kbW: 31.3, kbH: 12.15, kbY: 3.7, gapX: 0.16, gapY: 0.31, keyHeight: 0.21, keyRound: 0.09, keyEdge: 0.04, keyTaper: 0.13, keySink: 0.15, keyLayout: 'one', letterSize: 0.74, letterSpace: -0.03, letterWeight: 380, padW: 14.5, padH: 7.7, padY: -7.8, padRound: 0.57, padDepth: -0.09, cCase: '#18191b', cSides: '#27282a', cBack: '#18191b', cRim: '#0c0d0d', cFrame: '#000000', cKeys: '#18181b', cKeysMod: '#305a37', cKeysTop: '#305a4a', cKeysSpace: '#050505', cPad: '#000000', cBed: '#2f3032', material: 'gloss', mirror: 0.18, shine: 0.37, metal: 0.16, glowLook: 'soft', glow: 0.23, glowReach: 0.4, glowRoom: 0.15, glowHaze: 0.15, glowDim: 0.35, glowFlicker: 0 } },
  { id: 'mine', own: true, name: 'Thick and rounded', s: { width: 37.65, depth: 26.6, baseThick: 2.1, corner: 1.3, edge: 0.74, lidHeight: 23.9, lidThick: 0.6, lidAngle: 99, thumb: 4.05, frameL: 0.2, frameR: 0.2, frameT: 0.54, frameB: 2.16, rim: 0.24, screenRound: 0, screenDepth: 0.2, notchW: 3.4, notchH: 0.9, kbW: 29.5, kbY: 3.65, gapX: 0.28, gapY: 0.28, keyHeight: 0.43, keyEdge: 0.04, keySink: 0.17, keyLayout: 'popspace', padW: 15.6, padH: 10, padY: -9.3, padRound: 1.64, padDepth: -0.03, cCase: '#18191b', cSides: '#18191b', cBack: '#18191b', cRim: '#18191b', cFrame: '#000000', cKeys: '#18181b', cKeysMod: '#305a37', cKeysTop: '#305a4a', cKeysSpace: '#050505', cPad: '#000000', cBed: '#2f3032', material: 'gloss', mirror: 0.25, shine: 0.9, metal: 0, glowLook: 'soft', glow: 0.1, glowReach: 0.3, glowRoom: 0.29, glowHaze: 0.18, glowDim: 0.37, glowFlicker: 0.51 } },
  { id: 'today', name: 'Laptop on the site', s: {} },
  { id: 'pick1228', own: true, name: 'First pick', s: { width: 37.2, depth: 25.2, rim: 0.21, cCase: '#18191b', cSides: '#18191b', cBack: '#18191b', cRim: '#18191b', cFrame: '#000000', cKeys: '#18181b', cKeysMod: '#305a37', cKeysTop: '#305a4a', cKeysSpace: '#050505', cPad: '#000000', cBed: '#2f3032', material: 'gloss', mirror: 0.13, shine: 0.9, metal: 0, glowLook: 'soft', glow: 0.17, glowReach: 0.3, glowRoom: 0.29, glowHaze: 0.18, glowDim: 0.37, glowFlicker: 0.51 } },
  { id: 'lowpoly', name: 'Low-poly', s: pre({ width: 36.5, depth: 25.9, lidHeight: 24.4, baseThick: 1.8, corner: 1.8, edge: .3, lidThick: 1.05, thumb: 0, frameL: 1.35, frameR: 1.35, frameT: 1.4, frameB: 1.55, screenDepth: .4, notch: true, keyHeight: .64, keySink: .05, keyRound: .16, keyEdge: .13, keyTaper: .4, padDepth: -.13, padRound: .5, kbY: 4.6,
    cCase: '#e48fd6', cSides: '#e48fd6', cBack: '#e48fd6', cFrame: '#8f43a6', cKeys: '#54479c', cPad: '#d07fd4', cBed: '#24153f', cLetters: '#e9c9f5', accentKeys: 'few', cAcc1: '#ffb52e', cAcc2: '#f2503f', shine: .4, facets: .72, light: 2.4, fill: .5, warmth: .45, edgeLight: .5, cEdge: '#6a5bff', shadow: .5 }) },
  { id: 'soft', name: 'Soft and puffy', s: pre({ width: 38.2, depth: 26.2, lidHeight: 26, baseThick: 2.9, corner: 2.8, edge: 1.05, lidThick: 1.8, thumb: 0, frameL: 2.2, frameR: 2.2, frameT: 2.2, frameB: 2.3, screenDepth: .5, keyHeight: .8, keySink: .05, keyRound: .54, keyEdge: .32, gapX: .22, gapY: .22, padDepth: -.37, padRound: 1.3,
    cCase: '#6c6e86', cSides: '#6c6e86', cBack: '#6c6e86', cFrame: '#5a5c73', cKeys: '#2b2c37', cPad: '#9294ab', cBed: '#5a5c73', cLetters: '#c4c6d8', shine: .55, light: 1.7, fill: .8, shadow: .45 }) },
  { id: 'dotted', name: 'Dotted', s: pre({ baseThick: 1.4, corner: 1.3, edge: .3, lidThick: .75, thumb: 0, frameL: .8, frameR: .8, frameT: .9, frameB: 1.1, screenDepth: .08, keyHeight: .34, keySink: .05, keyRound: .37, keyEdge: .1, padDepth: -.12, cCase: '#e9e9ee', cSides: '#e9e9ee', cBack: '#e9e9ee', cFrame: '#15151a', cKeys: '#d5d5dc', cPad: '#c4c4cf', cBed: '#30303a', cLetters: '#30303a',
    shine: .45, dots: .55, dotSize: 1, light: 1.5, fill: .45, warmth: .35, edgeLight: .7, cEdge: '#4a6bff', shadow: .5 }) },
  { id: 'retro', name: 'Retro', s: pre({ width: 38, depth: 26.1, lidHeight: 25.8, baseThick: 3.2, corner: .55, edge: .22, lidThick: 1.8, thumb: 0, frameL: 2.1, frameR: 2.1, frameT: 2.1, frameB: 2.2, screenDepth: .5, keyHeight: 1.02, keySink: .05, keyRound: .16, keyEdge: .12, keyTaper: .4, padDepth: -.12, padRound: .5,
    cCase: '#cbbf94', cSides: '#cbbf94', cBack: '#cbbf94', cFrame: '#565457', cKeys: '#ddd3ad', cPad: '#565457', cBed: '#3a352a', cLetters: '#4a4436', shine: .1, facets: .06, worn: .7, light: 2, fill: .6, warmth: .2, shadow: .55 }) },
  { id: 'clay', name: 'Grainy clay', s: pre({ width: 38.8, depth: 26.5, lidHeight: 26.6, baseThick: 3.3, corner: 3.4, edge: 1.45, lidThick: 2.1, thumb: 0, frameL: 2.5, frameR: 2.5, frameT: 2.5, frameB: 2.6, screenDepth: .6, screenRound: .8, notch: false, keyHeight: .86, keySink: .05, keyRound: .7, keyEdge: .4, padDepth: -.43, padRound: 1.6,
    cCase: '#f3dbb2', cSides: '#f3dbb2', cBack: '#f3dbb2', cFrame: '#f3dbb2', cKeys: '#abcbdd', cPad: '#eda9a5', cBed: '#ecd0a2', cLetters: '#6f93a8', shine: 0, grain: .55, clay: .5, light: 1.8, fill: .75, warmth: .2, shadow: .45 }) },
  { id: 'blocks', name: 'Soft blocks', s: pre({ width: 37.4, depth: 25.8, lidHeight: 25.2, baseThick: 2.25, corner: 4.8, edge: .13, lidThick: 1.3, thumb: 0, frameL: 1.8, frameR: 1.8, frameT: 1.8, frameB: 1.9, screenDepth: .5, keyHeight: .96, keySink: .05, keyRound: .05, keyEdge: .08, padDepth: -.24, padRound: .1,
    cCase: '#46c0b0', cSides: '#46c0b0', cBack: '#46c0b0', cFrame: '#2f6fd0', cKeys: '#1c2350', cPad: '#6fe3ff', cBed: '#10143a', cLetters: '#10143a', accentKeys: 'sweep', cAcc1: '#ff8a3a', cAcc2: '#59d66b', cAcc3: '#3f86e8', shine: .4, steps: .6, light: 1.9, fill: .5, warmth: 0, edgeLight: .4, cEdge: '#6a7bff', shadow: .5 }) },
];
export const ITEMS = Object.fromEntries(GROUPS.flatMap((g) => g.items).filter((i) => !i.made).map((i) => [i.k, i]));
const hex = /^#[0-9a-f]{6}$/i;
// settings from anywhere (a file, an older save) made safe: unknown names dropped, numbers held in range
export function clean(raw, under = TODAY) {
  const s = { ...under };
  // saved before the lid's edge had its own colour and width: it wore the lid back's colour
  if (raw?.cBack && !raw.cRim) raw = { ...raw, cRim: raw.cBack, rim: raw.rim ?? (raw.edge > .2 ? .1 : TODAY.rim) };
  // saved when all the keys shared one colour
  if (raw?.cKeys) raw = { cKeysMod: raw.cKeys, cKeysTop: raw.cKeys, cKeysSpace: raw.cKeys, ...raw }; if (raw?.cLetters) raw = { cLettersMod: raw.cLetters, cLettersTop: raw.cLetters, ...raw };
  for (const k in TODAY) {
    const v = raw?.[k], t = TODAY[k], it = ITEMS[k]; if (v === undefined || v === null) continue;
    if (typeof t === 'number') { if (Number.isFinite(+v)) s[k] = Math.max(it.min, Math.min(it.max, +v)); }
    else if (typeof t === 'boolean') s[k] = !!v;
    else if (t[0] === '#') { if (hex.test(v)) s[k] = v.toLowerCase(); }
    else if (it.options.some((o) => o[0] === v)) s[k] = v;
  }
  return s;
}
