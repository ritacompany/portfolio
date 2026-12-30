// Every setting of the works section in one place: the words on the cards, the mouse and the turning objects. The mouse's come straight
// from the mouse tool, so both tools always mean the same thing. TODAY is the live site; MINE is where this tool starts: Chadwick's
// own mouse and turntable from the tools before this one, with the words that replace the label on the mouse.
import * as M from '../../mouse-tool/src/settings.js';
import { RULE } from '../../work-animations/src/rule.js';
import LAPTOPS from '../../work-animations/data/laptops.json';
import MOUSE from '../../../docs/motion/mouse-tool/picks/2026-12-30-mouse-only.txt';
export { CARDS, SIDES, SHADOWS } from '../../mouse-tool/src/settings.js';
const CARDS = M.CARDS, n = (k, label, v, min, max, step, more = {}) => ({ k, label, v, min, max, step, ...more }), one = (k, label, v, options, more = {}) => ({ k, label, v, options, type: 'chips', ...more }), list = (k, label, v, options, more = {}) => ({ k, label, v, options, type: 'select', ...more }), col = (k, label, v, more = {}) => ({ k, label, v, type: 'colour', ...more }), yes = (k, label, v, more = {}) => ({ k, label, v, type: 'switch', ...more });

// ---- the words on the cards. Seven ways that work differently, not one with other numbers
export const LOOKS = [
  ['bar', 'Loading bar', 'A bar of pixels loads across and leaves the words behind it.', 1],
  ['flicker', 'Flickers on', 'Each letter is a light that does not catch at once.'],
  ['decode', 'Decodes', 'Signs run through in every place until each letter is found.'],
  ['pixels', 'Sharpens', 'A few big pixels first, then smaller ones, until it is type.'],
  ['slices', 'Locks in', 'Strips of the words jump in from both sides and lock together.'],
  ['typed', 'Typed', 'A block cursor types the words, then blinks out.'],
  ['count', 'Counts up', 'It counts to 100% like a loader, then the words are there.'],
];
const is = (...l) => (s) => l.includes(s.tLook), PLACES = [['under', 'Under the arrow'], ['beside', 'Left of the arrow'], ['name', 'Under the name'], ['foot', 'Above the tags']];
const TEXT = [
  { tab: 'text', id: 'tlook', short: 'Animation', label: 'How the words come in', see: 'label', play: 'words', items: [{ k: 'tLook', label: 'Animation', type: 'looks', v: 'bar' },
    n('tStrength', 'Strength', 85, 0, 100, 1, { unit: '%', hintFor: { flicker: 'How dark a letter goes between flashes', decode: 'How long it looks for each letter', bar: 'How long the full part of the bar is', pixels: 'How many pixels are missing on the way', slices: 'How far the strips come from', count: 'How dark a letter goes between flashes' }, when: (s) => s.tLook !== 'typed' }),
    n('tRate', 'Changes a second', 26, 4, 60, 1, { hintFor: { slices: 'Fewer makes bigger jumps' }, hint: 'Lower is slower and rougher', when: (s) => !['bar', 'typed'].includes(s.tLook) }),
    one('tSigns', 'Signs it runs through', 'mixed', [['mixed', 'Mixed'], ['letters', 'Letters'], ['numbers', 'Numbers'], ['code', 'Code'], ['binary', '0 and 1']], { when: is('decode') }), n('tPixel', 'Pixel size', 2, 1, 6, .5, { unit: 'px', when: is('bar', 'pixels') }), n('tParts', 'Strips', 6, 2, 16, 1, { when: is('slices') }), yes('tCaret', 'The cursor keeps blinking', false, { when: is('typed') }), yes('tArrow', 'The arrow flickers with them', true, { hint: 'So the words seem to come out of it' })] },
  { tab: 'text', id: 'ttime', short: 'Timing', label: 'Timing', see: 'label', play: 'words', items: [n('tDelay', 'Wait after the card turns', 80, 0, 1000, 10, { unit: 'ms' }), n('tMs', 'How long it takes', 620, 100, 2500, 10, { unit: 'ms', hintOf: (s) => `The card takes ${s.wBeat} ms to change colour` }), n('tStagger', 'Stagger', 8, 0, 100, 1, { unit: '%', ends: ['All together', 'One by one'] }), one('tOrder', 'Who goes first', 'random', [['right', 'From the arrow'], ['left', 'Left to right'], ['middle', 'From the middle'], ['edges', 'From the ends'], ['random', 'Mixed up']]), n('tAgain', 'Flickers again while you stay, every', 0, 0, 10, .5, { unit: 's', hint: '0 is never' })] },
  { tab: 'text', id: 'tleave', short: 'Leaving', label: 'How the words leave', see: 'label', play: 'leave', items: [one('tLeave', 'When the mouse goes', 'back', [['back', 'The way they came'], ['flicker', 'Flicker out'], ['fade', 'Fade'], ['cut', 'At once']]), n('tLeaveMs', 'How long it takes', 220, 0, 1200, 10, { unit: 'ms', when: (s) => s.tLeave !== 'cut' })] },
  { tab: 'text', id: 'twords', short: 'Words', label: 'Words and type', see: 'label', items: [yes('tOn', 'Show the words', true), ...CARDS.map(([id, name], i) => ({ k: 'tWord' + i, label: name, type: 'line', v: i === 1 ? 'Coming soon' : 'View case study', card: id })), n('tSize', 'Size', 16, 9, 40, .5, { unit: 'px', hint: 'On a 1440 wide page. It grows with the card' }), one('tWeight', 'Weight', 500, [[400, 'Regular'], [500, 'Medium'], [700, 'Bold']]), one('tCaps', 'Capitals', 'none', [['none', 'As typed'], ['uppercase', 'ALL'], ['lowercase', 'none']]), n('tTrack', 'Letter spacing', -1, -8, 40, .5, { unit: '%' }), yes('tInkOwn', 'A colour of its own', false, { hint: 'Off, it has the same colour as the name on the card' }), col('tInk', 'Colour', '#7c5cff', { when: (s) => s.tInkOwn })] },
  { tab: 'text', id: 'tplace', short: 'Place', label: 'Where the words sit', see: 'label', items: [one('tPlace', 'Place', 'under', PLACES), one('tLines', 'Lines', 'auto', [['auto', 'As it fits'], ['1', 'One'], ['2', 'Two'], ['3', 'Three']]), n('tLead', 'Line spacing', 50, 10, 150, 1, { unit: '%' }), n('tGap', 'Distance', 7, 0, 60, 1, { unit: 'px' }), n('tX', 'Move left or right', 0, -120, 120, 1, { unit: 'px' }), n('tY', 'Move up or down', 0, -120, 120, 1, { unit: 'px' })] },
  { tab: 'text', id: 'ttouch', short: 'Touch', label: 'On a phone or tablet', see: 'touch', play: 'touch', note: 'A finger cannot hover and the card stays dark. The page shows this as if it were a touch screen while this tab is open.', items: [one('tTouch', 'The words', 'once', [['once', 'Come in once, when the card is in view'], ['there', 'Are always there'], ['off', 'Do not show']])] },
];

// ---- the turning objects, with the names and ranges of the works section tool
const turns = (s) => s.wTurn !== 'still', by = (...l) => (s) => turns(s) && l.includes(s.wScroll);
const TURN = [
  { tab: 'turn', id: 'wspin', short: 'Turning', label: 'How they turn', see: 'away', note: 'Scroll the page to feel it.', items: [one('wTurn', 'Kind of turn', 'still', [['spin', 'Turntable'], ['tumble', 'End over end'], ['sway', 'Sway'], ['still', 'None, as today']]), one('wScroll', 'What scrolling does', 'alone', [['flick', 'Flick'], ['push', 'Pushes it'], ['drive', 'Drives it'], ['settle', 'Brings it to rest'], ['alone', 'Nothing']], { when: turns }),
    n('wLap', 'Soft turn, once round', RULE.lap, 4, 60, 1, { unit: 's', when: by('flick', 'push', 'alone') }), n('wCalm', 'Slower in the middle', RULE.calm, 0, 95, 5, { unit: '%', when: by('flick') }), n('wDrive', 'Flick strength', RULE.drive, .1, 3, .05, { unit: 'turns', when: by('flick', 'drive') }), n('wCoast', 'Keeps spinning', RULE.coast, 0, 3, .05, { unit: 's', when: by('flick') }), n('wPush', 'Push from scrolling', RULE.push, 0, 4, .1, { unit: 'turns', when: by('push') }), n('wRest', 'Length of the turn', RULE.rest, .2, 1, .02, { unit: 'windows', when: by('settle') }), n('wLinger', 'Extra time facing you', RULE.linger, 0, .9, .05, { when: (s) => turns(s) && s.wTurn !== 'sway' }), n('wBehind', 'Each one follows by', RULE.behind, 0, .3, .01, { unit: 'turns', when: by('flick', 'push', 'alone') })] },
  { tab: 'turn', id: 'whover', short: 'Hover', label: 'When the mouse is on a card', see: 'label', play: 'words', items: [n('wBeat', 'The card changes colour in', RULE.beat, 300, 1500, 1, { unit: 'ms' }), one('wMove', 'The objects', 'today', [['shared', 'All move the same'], ['today', 'As today']]), n('wFace', 'Turn', RULE.turn, 0, 40, .1, { unit: '°', when: (s) => s.wMove === 'shared' }), n('wGrow', 'Grow', RULE.grow, 0, 40, .5, { unit: '%', when: (s) => s.wMove === 'shared' })] },
  { tab: 'turn', id: 'wlap', short: 'Laptop', label: 'Which laptop and who turns', see: 'away', items: [list('wLaptop', 'Laptop', 'Laptop on the site', LAPTOPS.map((l) => [l.name, l.name + (l.mine ? ' (yours)' : '')])), one('wWho', 'Who turns', 'all', [['all', 'All three'], ['laptop', 'Only the laptop']]), yes('wTitle', 'Show the big WRK title', true, { hint: 'Off closes its space, only in this copy' })] },
];

// ---- the mouse: every control of the mouse itself. What belonged to the label that opened over a card is gone with it. The shape that
// can hold words over a link or a button is still there, on a tab that shows when it is used
const mg = (id) => M.GROUPS.find((g) => g.id === id), of = (g, ...drop) => ({ ...mg(g), items: mg(g).items.filter((i) => !drop.includes(i.k)) }), inWords = (s) => s.linkLook === 'words' || s.buttonLook === 'words', holds = ['labelShape', 'labelSize', 'fontSize', 'weight', 'textColor', 'fillColor', 'labelLine', 'lineColor', 'open', 'close'];
const MICE = [of('dshape'), of('dcolour'), of('shade', 'labelShadow'), of('dshow'), of('follow'), { ...of('spring'), see: 'dot', play: 'press', note: 'This drives every change of size: a press, a link, a button.' }, { ...of('spin', 'labelSpin'), see: 'dot', note: 'A circle looks the same at every angle, so pick a shape with corners or petals.' }, of('pdot'), of('links'), of('buttons'), of('text'),
  { tab: 'over', id: 'wshape', short: 'Its words', label: 'The shape with words', see: 'link', when: inWords, note: 'What the mouse turns into over a link or a button that shows words.', items: M.GROUPS.flatMap((g) => g.items).filter((i) => holds.includes(i.k)) }];

// ---- the laptop's screen. Its look is not picked yet, so there is only that to do
export const SCREENS = [['a', 'A. Action Hub, the list', 'One colour behind it'], ['b', 'B. Action Hub, the week', 'A gradient with noise behind it'], ['c', 'C. Growth Journey', 'One of your pictures behind it']];
const SCREEN = [{ tab: 'screen', id: 'sl', short: 'Look', label: 'What is on the laptop', see: 'away', note: 'Pick one and it gets built into this tool, with its colours, background and noise to play with. Until then the laptop keeps the M.', items: [{ k: 'sLook', label: 'Look', type: 'screens', v: '' }] }];

export const PARTS = [['text', 'Card text'], ['mouse', 'Mouse'], ['turn', 'Turning'], ['screen', 'Laptop']];
export const TABS = [['text', 'Card text', 'text'], ['dot', 'Dot', 'mouse'], ['moves', 'Movement', 'mouse'], ['click', 'Click', 'mouse'], ['over', 'Hover', 'mouse'], ['turn', 'Turning', 'turn'], ['screen', 'Laptop', 'screen']];
export const GROUPS = [...TEXT, ...MICE, ...TURN, ...SCREEN];
const MORE = Object.fromEntries([...TEXT, ...TURN, ...SCREEN].flatMap((g) => g.items).map((i) => [i.k, i]));
export const ITEMS = { ...M.ITEMS, ...MORE }, SHAPE_KEYS = M.SHAPE_KEYS;
export const partOf = (k) => (k in M.ITEMS ? 'mouse' : k[0] === 't' ? 'text' : k[0] === 'w' ? 'turn' : 'screen');
export const TODAY = { ...M.TODAY, ...Object.fromEntries(Object.values(MORE).map((i) => [i.k, i.v])), tOn: false };
export function clean(s, shapes) {
  const o = { ...TODAY, ...M.clean(s, shapes) }; for (const [k, i] of Object.entries(MORE)) { const v = s?.[k]; if (v === undefined || v === null) continue;
    if (i.type === 'switch') o[k] = !!v; else if (i.type === 'colour') { if (/^#[0-9a-f]{6}$/i.test(v)) o[k] = v.toLowerCase(); } else if (i.type === 'line') o[k] = String(v).replace(/[\u0000-\u001f]/g, ' ').slice(0, 60); else if (i.type === 'looks') { if (LOOKS.some((q) => q[0] === v)) o[k] = v; } else if (i.type === 'screens') { if (!v || SCREENS.some((q) => q[0] === v)) o[k] = v; } else if (i.options) { if (i.options.some((q) => q[0] === v)) o[k] = v; } else if (Number.isFinite(+v)) o[k] = Math.max(i.min, Math.min(i.max, +v)); }
  return o;
}

// ---- what each part of the page gets
export const toCursor = M.toCursor;
export const toText = (s, slow = 1) => ({ on: s.tOn, look: s.tLook, ms: s.tMs, stagger: s.tStagger / 100, order: s.tOrder, strength: s.tStrength / 100, rate: s.tRate, delay: s.tDelay, leave: s.tLeave, leaveMs: s.tLeaveMs, signs: s.tSigns, pixel: s.tPixel, parts: s.tParts, arrow: s.tArrow, caret: s.tCaret, again: s.tAgain, words: Object.fromEntries(CARDS.map(([id], i) => [id, s['tWord' + i].trim()])), size: s.tSize, weight: s.tWeight, caps: s.tCaps, track: s.tTrack / 100, lead: s.tLead / 100, lines: s.tLines, ink: s.tInkOwn ? s.tInk : null, place: s.tPlace, gap: s.tGap, x: s.tX, y: s.tY, touch: s.tTouch, rate1: slow });
export const toWork = (s, slow = 1) => ({ title: s.wTitle, turn: s.wTurn, scroll: s.wScroll, who: s.wWho, arrive: 'none', move: s.wMove, rate: slow, rule: { ...RULE, lap: s.wLap, calm: s.wCalm, drive: s.wDrive, coast: s.wCoast, push: s.wPush, rest: s.wRest, linger: s.wLinger, behind: s.wBehind, turn: s.wFace, grow: s.wGrow, beat: s.wBeat }, laptop: (LAPTOPS.find((l) => l.name === s.wLaptop) || LAPTOPS[0]).s });

// ---- what to start from, for each part on its own: picking one leaves the other parts alone
const only = (part, s) => Object.fromEntries(Object.entries(s).filter(([k]) => partOf(k) === part)), way = (look, o) => ({ tLook: look, tStrength: 80, tRate: 24, tSigns: 'mixed', tPixel: 2, tParts: 5, tCaret: false, tArrow: true, tDelay: 80, tMs: 620, tStagger: 10, tOrder: 'random', tAgain: 0, tLeave: 'back', tLeaveMs: 240, ...o });
const mouse = (id) => ({ ...M.STARTS.find((p) => p.id === id).s, card: 'dot' }), YOURS = { ...M.TODAY, ...MOUSE.settings, card: 'dot' };
const W = { wTurn: 'spin', wScroll: 'flick', wMove: 'shared', wLap: 16, wBeat: 717, wTitle: false, wLaptop: LAPTOPS[0].name }; // Chadwick's own, from the works section tool on 29 December
export const STARTS = {
  text: [['bar', { tMs: 640, tStagger: 30, tOrder: 'left', tStrength: 45, tLeaveMs: 320 }], ['flicker', { tStrength: 85, tRate: 26, tMs: 620, tStagger: 8 }], ['decode', { tMs: 640, tStagger: 24, tOrder: 'right', tStrength: 90, tRate: 20, tLeaveMs: 280 }], ['pixels', { tMs: 600, tStagger: 10, tStrength: 60, tRate: 18, tLeaveMs: 260 }], ['slices', { tMs: 460, tStagger: 10, tStrength: 60, tRate: 22, tLeaveMs: 220 }], ['typed', { tMs: 560, tStagger: 100, tOrder: 'left', tLeaveMs: 260 }], ['count', { tMs: 720, tStagger: 8, tRate: 26, tLeaveMs: 280 }]].map(([id, o]) => ({ id, name: LOOKS.find((l) => l[0] === id)[1], what: LOOKS.find((l) => l[0] === id)[2], s: way(id, o) })),
  mouse: [{ id: 'yours', name: 'Yours, 30 December', s: YOURS }, { id: 'today', name: 'On your site today', s: mouse('today') }, { id: 'small', name: 'Small white dot', s: mouse('sidekick') }, { id: 'flower', name: 'Flower', s: mouse('bigflower') }, { id: 'star', name: 'Turning star', s: mouse('turning') }, { id: 'burst', name: 'Sticker', s: mouse('burst') }, { id: 'flip', name: 'Flips and grows', s: mouse('flip') }].map((p) => ({ ...p, s: only('mouse', p.s) })),
  turn: [['yours', 'Yours: turntable with Flick', {}], ['tumble', 'End over end with Flick', { wTurn: 'tumble' }], ['sway', 'Sway with Flick', { wTurn: 'sway' }], ['push', 'Turntable, scrolling pushes it', { wScroll: 'push' }], ['drive', 'Turntable, scrolling drives it', { wScroll: 'drive' }], ['settle', 'Turntable, comes to rest', { wScroll: 'settle' }], ['today', 'As today, standing still', { wTurn: 'still', wScroll: 'alone', wMove: 'today', wBeat: 668, wLap: RULE.lap, wLaptop: 'Laptop on the site' }]].map(([id, name, o]) => ({ id, name, s: { ...only('turn', TODAY), ...W, ...o } })),
  screen: [],
};
export const FIRST = { text: 'bar', mouse: 'yours', turn: 'yours', screen: '' };
export const MINE = { ...TODAY, tOn: true, ...Object.assign({}, ...Object.entries(FIRST).map(([p, id]) => STARTS[p].find((q) => q.id === id)?.s || {})) };
