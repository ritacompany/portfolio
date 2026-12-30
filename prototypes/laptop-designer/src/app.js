// The page: controls, undo, versions, comparing, saving and handing back. The laptop itself is laptop3d.js.
import * as THREE from 'three';
import { GLTFExporter } from '../vendor/GLTFExporter.js';
import { Laptop, CARD } from './laptop3d.js';
import { TODAY, TABS, GROUPS, ITEMS, MADE, PRESETS, VIEW, MATERIALS, GLOWS, KEYSTYLES, clean } from './settings.js';
import data from './data.json';
import { wears, keysOf } from './shape.js';
import picture from '../../../site/assets/work/laptop-screen.webp';
import onyx from './img/onyx.webp';
import terrazzo from './img/terrazzo.webp';
import siteRest from './img/site-rest.webp';
import siteHover from './img/site-hover.webp';
const $ = (i) => document.getElementById(i), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const st = window.Tool.store('laptop-designer-v1', { s: clean(PRESETS[0].s), from: PRESETS[0].id, at: 0, home: 0, seeded: 0, view: 'card', wide: 1440, versions: [], gone: [], compare: '', tab: 'shape', sub: {} });
const g = () => st.get(), presetOf = (id) => PRESETS.find((p) => p.id === id), sameLook = (a, b) => Object.keys(TODAY).every((k) => a[k] === b[k]);
// the page used to start from the laptop on the site; anyone still on that start moves to his own laptop, so resets go there. Nothing on screen changes
if (!g().home) st.set({ home: 1, from: g().from === 'today' ? 'mine' : g().from });
const OWN = PRESETS.filter((p) => p.own).map((p, i) => ({ id: p.id, name: p.name, s: clean(p.s), root: p.id, at: p.at || i + 1 })), atHome = (from, s) => (from === 'mine' && sameLook(clean(s), OWN[0].s) ? OWN[0].id : from);
// the six old laptops were redone, then given backs: a preset that still holds an earlier drawing, under its own name, takes the new one.
// One he changed or renamed no longer matches this print of the first drawing, so it is left alone
const FIRST = { beige: ['1dpqelg', '1tbr7x2'], toshiba: ['u6rze6', 'mgck3c'], duo: ['16q1ip6', '3n16h5'], titanium: ['1ctkcuk', '177aush'], powerbook: ['1x1p34', 'gdbpwe'], letsnote: ['1oh6tnc', '1i39nei'] }, print = (s) => { let q = 5381; for (const c of Object.keys(s || {}).sort().map((k) => k + '=' + s[k]).join()) q = Math.imul(q, 33) ^ c.charCodeAt(0) | 0; return (q >>> 0).toString(36); };
const redrawn = (id, s) => !!FIRST[id]?.includes(print(s)), renew = (v) => { const n = redrawn(v.id, v.s) && OWN.find((q) => q.id === v.id); return n && v.name === n.name ? { ...v, s: n.s, at: n.at } : v; };
if (g().versions.some((v) => renew(v) !== v)) st.set({ versions: g().versions.map(renew) }); if (redrawn(g().from, g().s)) st.set({ s: OWN.find((q) => q.id === g().from).s });
const byAge = (a, b) => a.at - b.at, unseen = OWN.filter((v) => !g().gone.includes(v.id) && !g().versions.some((q) => q.id === v.id)); if (unseen.length || !g().seeded) st.set({ seeded: 1, versions: [...unseen, ...g().versions].sort(byAge), from: g().seeded ? g().from : atHome(g().from, g().s) });
let S = clean(g().s), hover = 0, hoverTo = 0, look = null, close = 1, pan = [0, 0], A, B, T;

// ---- what "reset" goes back to: the look or version he started from
const verOf = (id) => g().versions.find((v) => v.id === id), start = () => clean((verOf(g().from) || presetOf(g().from) || PRESETS[0]).s);
const rootOf = (id) => presetOf(id)?.id || g().versions.find((v) => v.id === id)?.root || 'today';
const nameOf = (id) => verOf(id)?.name || presetOf(id)?.name || PRESETS[0].name;

// ---- undo: one step per drag of a slider, however long he holds it
const past = [], future = []; let lastKey = '', lastAt = 0, held = false; addEventListener('pointerdown', () => { held = true; lastKey = ''; }, true); for (const e of ['pointerup', 'pointercancel', 'blur']) addEventListener(e, (q) => { if (e !== 'blur' || q.target === window) held = false; }, true); // blur only when he leaves the window, not when one control hands over to the next
function change(patch, key) {
  if (sameLook(clean({ ...S, ...patch }), S)) { paintAll(); return; } // leaving a field without changing it is not a step to undo
  const t = Date.now(); if (key !== lastKey || (!held && t - lastAt > 700)) { past.push({ s: S, from: g().from }); if (past.length > 200) past.shift(); } lastKey = key; lastAt = t; future.length = 0;
  S = clean({ ...S, ...patch }); keepIt(); paintAll();
}
function step(from, to) { const p = from.pop(); if (!p) return; to.push({ s: S, from: g().from }); S = p.s; lastKey = ''; keepIt({ from: p.from }); paintAll(); lists(); }
function begin(s, from) { change(s, 'begin' + from + Date.now()); st.set({ from }); keepIt(); paintAll(); lists(); }

// ---- saving: this browser at once, and the page's own store so it is there on another computer
let db = null, later, dirty = false;
function keepIt(more = {}) { st.set({ ...more, s: S, at: Date.now() }); dirty = true; clearTimeout(later); later = setTimeout(push, 700); }
let pushing = false;
async function push() { if (!db || pushing || !dirty) return; pushing = true; dirty = false; try { await db.doc('designer/state').set({ s: S, from: g().from, at: g().at, home: 1, seeded: 1, gone: g().gone }); } catch { } pushing = false; if (dirty) later = setTimeout(push, 700); }
let line = Promise.resolve(); // one save at a time, tried again if it did not arrive
const saveVersion = (v) => (line = line.then(() => putVersion(v)));
async function putVersion(v, again = 2) { if (!db || !verOf(v.id)) return; try { await db.doc('versions/' + v.id).set({ name: v.name, s: v.s, root: v.root || 'today', at: v.at }); } catch { if (again) { await new Promise((r) => setTimeout(r, 1500)); return putVersion(v, again - 1); } } }
async function connect() {
  if (!window.claude?.use) return; let d; try { d = await window.claude.use('db'); } catch { return; } if (!d) return;
  try {
    const [now, vs] = await Promise.all([d.doc('designer/state').get(), d.collection('versions').get()]); db = d;
    if (now.exists && (now.data().at || 0) > g().at && !past.length) { const f = now.data().from || 'today'; S = redrawn(f, now.data().s) ? OWN.find((q) => q.id === f).s : clean(now.data().s); st.set({ s: S, from: atHome(f === 'today' && !now.data().home ? 'mine' : f, S), at: now.data().at }); }
    const all = new Map(vs.docs.map((x) => [x.id, { id: x.id, ...x.data() }])); for (const id of g().gone) if (all.delete(id)) d.doc('versions/' + id).delete().catch(() => {});
    // his own laptops: one he deleted stays deleted on every computer, one that is only missing (a save that never arrived) comes back
    const gone = new Set([...g().gone, ...(now.data()?.gone || [])]), lost = OWN.filter((v) => !gone.has(v.id) && !all.has(v.id) && !verOf(v.id)); if (gone.size > g().gone.length || lost.length) st.set({ gone: [...gone], versions: [...lost, ...g().versions].filter((v) => !gone.has(v.id)).sort(byAge) }); for (const id of gone) all.delete(id); if (!now.exists || gone.size !== (now.data().gone || []).length) { dirty = true; setTimeout(push); }
    for (const v of g().versions) if (!all.has(v.id) || (all.get(v.id).at || 0) < v.at && !(FIRST[v.id] && renew(all.get(v.id)) === all.get(v.id) && sameLook(v.s, OWN.find((q) => q.id === v.id).s))) { all.set(v.id, v); saveVersion(v); }
    st.set({ versions: [...all.values()].map((v) => ({ id: v.id, name: String(v.name || 'Version'), s: clean(v.s), root: presetOf(v.root) ? v.root : 'today', at: v.at || 0 })).sort((a, b) => a.at - b.at) }); paintAll(); lists();
  } catch { db = d; }
}

// ---- controls
const PATTERNS = { onyx, terrazzo }, rows = [], RESET = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10a6 6 0 106-6H6M8.5 1.5L6 4l2.5 2.5"/></svg>';
// the case colour takes its edges, the lid's back and the lid's edge with it, until he gives those their own colour
const caseTo = (c, q = {}) => ({ cCase: c, ...(S.cSides === S.cCase || S.cSides === TODAY.cSides ? { cSides: q.cSides || c } : {}), ...(S.cBack === S.cCase ? { cBack: q.cBack || c } : {}), ...(S.cRim === S.cCase ? { cRim: q.cRim || c } : {}) });
// a material brings its own shine, metal look and reflection; going back to what he started from brings those back too
const materialTo = (v) => { const s = start(), m = v === s.material ? s : MATERIALS[v] || TODAY; return { material: v, metal: m.metal, shine: m.shine, mirror: m.mirror }; };
const glowTo = (v) => { const s = start(), m = v === s.glowLook ? s : GLOWS[v]; return { glowLook: v, ...(v !== 'none' && m ? Object.fromEntries(Object.keys(GLOWS.tv).map((k) => [k, m[k]])) : {}) }; };
// a key style brings its own height, shape and gaps; going back to what he started from brings those back too
const styleTo = (v) => { const s = start(), m = v === s.keyStyle ? s : KEYSTYLES[v] || TODAY; return { keyStyle: v, ...Object.fromEntries(Object.keys(KEYSTYLES.tall).map((k) => [k, m[k]])) }; };
// little drawings for the pickers: each key style from the side, each pattern as a tiny keyboard in his own key colours
const DRAW = { flat: '<path d="M8 27h20v5H8zM33 27h20v5H33zM58 27h20v5H58z"/>', low: '<path d="M8 32v-7q0-5 10-5t10 5v7zM33 32v-7q0-5 10-5t10 5v7zM58 32v-7q0-5 10-5t10 5v7z"/>', desk: '<path d="M8 32l3-16q7 3 14 0l3 16zM33 32l3-16q7 3 14 0l3 16zM58 32l3-16q7 3 14 0l3 16z"/>', tall: '<path d="M7 32l5-25q6 5 12 0l5 25zM32 32l5-25q6 5 12 0l5 25zM57 32l5-25q6 5 12 0l5 25z"/>', round: '<path d="M15 32V20h6v12zM40 32V20h6v12zM65 32V20h6v12z"/><path d="M8 12h20v8H8zM33 12h20v8H33zM58 12h20v8H58z" fill="none" stroke="currentColor" stroke-width="2"/>' };
function drawing(i, v) {
  if (i.k === 'padStyle') return '<svg viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">' + { flat: '<rect x="12" y="8" width="36" height="24" rx="3"/>', buttons: '<rect x="14" y="5" width="32" height="19" rx="2"/><path d="M14 28h15v7H14zM31 28h15v7H31z"/>', round: '<circle cx="30" cy="20" r="9"/><path d="M37 7A15 15 0 1034 34.5M34 28v8"/>', ball: '<path d="M12 10h8M40 10h8M12 10v8h6M48 10v8h-6"/><circle cx="30" cy="16" r="11"/><circle cx="30" cy="16" r="6" fill="currentColor"/><rect x="18" y="31" width="24" height="6" rx="2"/>', bean: '<path d="M12 13q0-5 5-6 13-3 26 0 5 1 5 6-1 3-5 2-13-2-26 0-4 1-5-2zM20 29q0-4 4-5 6-1 12 0 4 1 4 5-1 2-4 2-6-1-12 0-3 0-4-2z"/>', channel: '<path d="M20 4h20v32H20zM20 26h20"/><circle cx="30" cy="15" r="7"/><circle cx="30" cy="15" r="3.5" fill="currentColor"/>', split: '<rect x="14" y="6" width="32" height="28" rx="5"/><path d="M14 26h32"/>' }[v] + '</svg>';
  if (i.k === 'keyStyle') return '<svg viewBox="0 0 86 40" fill="currentColor" aria-hidden="true">' + DRAW[v] + '</svg>';
  if (i.k === 'shape') { const [w, h] = { '16:9': [48, 27], '16:10': [45, 28], site: [44, 28.5], '4:3': [38, 28.5] }[v]; return `<svg viewBox="0 0 60 40" aria-hidden="true"><rect x="${30 - w / 2}" y="${20 - h / 2}" width="${w}" height="${h}" rx="2" fill="currentColor"/></svg>`; }
  if (i.k !== 'keyLayout' && i.k !== 'kbPlan') return ''; const s = i.k === 'kbPlan' ? { kbPlan: v, keyLayout: 'one', keySwap: false } : { kbPlan: 'laptop', keyLayout: v, keySwap: false };
  return '<svg viewBox="-13.9 -9.9 27.8 11.4" aria-hidden="true">' + keysOf(s, data).map(([a, b, c, d], n) => `<rect class="w${wears(s, n)}" x="${a.toFixed(2)}" y="${(-d).toFixed(2)}" width="${(b - a).toFixed(2)}" height="${(d - c).toFixed(2)}" rx=".25"/>`).join('') + '</svg>';
}
// one colour for all means all: the accent keys come off too
const layoutTo = (v) => ({ keyLayout: v, ...(v === 'one' ? { accentKeys: 'none' } : {}) });
const glossFrom = () => { const s = start(); return S.material === s.material ? s : MATERIALS[S.material] || TODAY; };
const val = (i) => (i.made ? MADE[i.k].get(S) : S[i.k]), put = (i, v, key = i.k) => change(i.k === 'gloss' ? MADE.gloss.set(S, v, glossFrom()) : i.made ? MADE[i.k].set(S, v) : i.k === 'material' ? materialTo(v) : i.k === 'glowLook' ? glowTo(v) : i.k === 'keyStyle' ? styleTo(v) : i.k === 'keyLayout' ? layoutTo(v) : i.k === 'cCase' ? caseTo(v) : { [i.k]: v }, key);
const shown = (i, v) => +((v * (i.x || 1)).toFixed(i.x === 10 ? 1 : i.x === 100 ? 0 : i.step < 1 ? 2 : 0));
function resetButton(i, get, name) { const b = el('button', 'rs'); b.type = 'button'; b.innerHTML = RESET; b.title = 'Reset'; b.setAttribute('aria-label', 'Reset ' + name); b.onclick = () => { const s = start(); if (i.made) change(i.k === 'gloss' ? { shine: s.shine, mirror: s.mirror } : i.k === 'border' ? { frameL: s.frameL, frameR: s.frameR, frameT: s.frameT } : i.k === 'shape' ? { lidHeight: s.lidHeight } : { width: s.width, lidHeight: s.lidHeight, frameL: s.frameL, frameR: s.frameR, frameT: s.frameT, frameB: s.frameB }, 'r' + i.k); else change(i.k === 'material' ? materialTo(s.material) : i.k === 'glowLook' ? glowTo(s.glowLook) : i.k === 'keyStyle' ? styleTo(s.keyStyle) : i.k === 'cCase' ? caseTo(s.cCase, s) : { [i.k]: s[i.k] }, 'r' + i.k); }; return b; }
// copying a colour: every other colour then offers a paste button filled with it, as often as he likes
let copied = null; const icon = (d) => '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const COPY = icon('<rect x="7" y="7" width="9" height="9" rx="2"/><path d="M13 7V6a2 2 0 00-2-2H6a2 2 0 00-2 2v5a2 2 0 002 2h1"/>'), PASTE = icon('<rect x="4.5" y="4.5" width="11" height="12" rx="2"/><path d="M8 4.5a2 2 0 014 0M10 8.5v5M7.8 11.4L10 13.5l2.2-2.1"/>'), TICK = icon('<path d="M5 10.5l3.3 3.3L15 7"/>');
function copyPaste(i, r) {
  const c = el('button', 'cp'), p = el('button', 'cp ps'); c.type = p.type = 'button'; let was = '';
  c.onclick = () => { if (copied?.k === i.k && copied.v === S[i.k]) { copied = null; say('Paste buttons hidden'); } else { copied = { k: i.k, v: S[i.k], name: i.label }; try { navigator.clipboard?.writeText(copied.v).catch(() => {}); } catch { } say('Copied ' + copied.name + '. Now press paste on any other colour.'); } syncPanel(); };
  p.onclick = () => { if (!copied) return; const v = copied.v, from = copied.name; put(i, v, 'paste' + i.k + Date.now()); say(i.label + ' now matches ' + from); };
  r.clip = (v) => {
    const mine = copied?.k === i.k && copied.v === v, same = copied?.v === v, key = [mine, same, copied?.v, copied?.name].join(); if (key === was) return; was = key;
    c.innerHTML = mine ? TICK : COPY; c.setAttribute('aria-label', mine ? 'Stop pasting ' + i.label : 'Copy ' + i.label); c.title = mine ? 'Copied. Press to hide the paste buttons' : 'Copy this colour'; c.setAttribute('aria-pressed', String(mine));
    p.hidden = !copied; if (!copied) return; p.style.visibility = mine ? 'hidden' : ''; p.innerHTML = same ? TICK : PASTE; p.disabled = same; p.style.background = copied.v; p.style.color = lum(copied.v) > .55 ? '#0a0a0a' : '#fff'; p.setAttribute('aria-label', (same ? 'Already matches ' : 'Paste ') + copied.name + (same ? '' : ' onto ' + i.label)); p.title = same ? 'Already matches ' + copied.name : 'Paste the colour of ' + copied.name;
  }; return [c, p];
}
// the top seen flat from the front, always at the same scale: 54 by 43 centimetres. Outer edges resize it, the green edges move the borders
const EDGES = [['height', 'Height of the top', 'y', 'lidHeight'], ['widthL', 'Width of the laptop, left edge', 'x', 'width'], ['widthR', 'Width of the laptop, right edge', 'x', 'width'], ['top', 'Top border', 'y', 'frameT'], ['bottom', 'Bottom border', 'y', 'frameB'], ['left', 'Side borders, left edge', 'x', 'frameL'], ['right', 'Side borders, right edge', 'x', 'frameR']];
function drag() {
  const box = el('div', 'topbox'), NS = 'http://www.w3.org/2000/svg', mk = (t, c, p) => { const e = document.createElementNS(NS, t); e.setAttribute('class', c); p.append(e); return e; }, set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); }, svg = mk('svg', '', box), lidR = mk('rect', 'tl', svg), scr = mk('rect', 'ts', svg), nub = mk('rect', 'tl', svg), says = el('p', 'hint'); set(svg, { viewBox: '0 0 54 43', role: 'group', 'aria-label': 'The top from the front' }); box.append(says);
  const lim = (k, v) => Math.max(ITEMS[k].min, Math.min(ITEMS[k].max, Math.round(v * 100) / 100)), move = (id, d) => { // d in centimetres, right and down are plus
    const q = move.from; if (id === 'height') return { lidHeight: lim('lidHeight', q.lidHeight - d) }; if (id === 'widthL' || id === 'widthR') return { width: lim('width', q.width + (id === 'widthR' ? 2 : -2) * d) }; if (id === 'top') return { frameT: lim('frameT', q.frameT + d) }; if (id === 'bottom') return { frameB: lim('frameB', q.frameB - d) }; const v = lim('frameL', (id === 'left' ? q.frameL : q.frameR) + (id === 'left' ? d : -d)); return { frameL: v, frameR: v }; };
  const grips = EDGES.map(([id, name, axis, k]) => { const g = mk('g', 'tg ' + axis + (k.startsWith('frame') ? ' in' : ''), svg), hit = mk('rect', 'hit', g), line = mk('rect', 'bar', g); g.dataset.e = id; set(g, { tabindex: 0, role: 'slider', 'aria-label': name, 'aria-orientation': axis === 'y' ? 'vertical' : 'horizontal', 'aria-valuemin': ITEMS[k].min, 'aria-valuemax': ITEMS[k].max });
    g.onpointerdown = (e) => { if (e.button) return; e.preventDefault(); g.focus({ preventScroll: true }); g.setPointerCapture(e.pointerId); const at = axis === 'y' ? 'clientY' : 'clientX', p0 = e[at], u = 54 / svg.getBoundingClientRect().width; move.from = { ...S }; g.classList.add('on'); g.onpointermove = (m) => change(move(id, (m[at] - p0) * u), 'edge' + id); g.onpointerup = g.onpointercancel = () => { g.onpointermove = g.onpointerup = g.onpointercancel = null; g.classList.remove('on'); }; };
    g.onkeydown = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!d || (axis === 'y') !== /Up|Down/.test(e.key)) return; e.preventDefault(); move.from = { ...S }; change(move(id, d * (e.shiftKey ? .5 : .1)), 'edge' + id); }; return { g, hit, line, id, axis, k }; });
  box.sync = () => { const W = S.width, H = S.lidHeight, x = 27 - W / 2, y = 41.5 - H, sw = Math.max(.5, W - S.frameL - S.frameR), sh = Math.max(.5, H - S.frameT - S.frameB), sx = x + S.frameL, sy = y + S.frameT; set(lidR, { x, y, width: W, height: H, rx: Math.min(S.corner, W / 2, H / 2) }); set(scr, { x: sx, y: sy, width: sw, height: sh, rx: Math.min(S.screenRound, sw / 2, sh / 2) }); const nw = S.notch ? Math.min(S.notchW, sw * .8) : 0; set(nub, { x: sx + sw / 2 - nw / 2, y: sy - .05, width: nw, height: S.notch ? Math.min(S.notchH, sh * .5) : 0, rx: .2 });
    const P = { height: [27, y], widthL: [x, y + H / 2], widthR: [x + W, y + H / 2], top: [27, sy], bottom: [27, sy + sh], left: [sx, sy + sh / 2], right: [sx + sw, sy + sh / 2] };
    for (const q of grips) { const [a, b] = P[q.id], v = q.axis === 'y', inner = q.k.startsWith('frame'), o = v ? (inner ? 8.5 : -8.5) : inner ? 5 : -5, l = v ? 5 : 5, cx = v ? a + o : a, cy = v ? b : b + o; /* outer and inner grips sit apart, so a thin border never puts one on the other */ set(q.line, v ? { x: cx - l / 2, y: cy - .45, width: l, height: .9, rx: .45 } : { x: cx - .45, y: cy - l / 2, width: .9, height: l, rx: .45 }); set(q.hit, v ? { x: cx - 5, y: cy - 2.2, width: 10, height: 4.4 } : { x: cx - 2.2, y: cy - 4.4, width: 4.4, height: 8.8 }); q.g.setAttribute('aria-valuenow', S[q.k].toFixed(2)); q.g.setAttribute('aria-valuetext', S[q.k].toFixed(1) + ' cm'); }
    says.textContent = `Top ${W.toFixed(1)} by ${H.toFixed(1)} cm. Screen ${sw.toFixed(1)} by ${sh.toFixed(1)} cm.`; };
  return box;
}
function control(i, group) {
  const row = el('div', 'ctl'), id = group + '-' + i.k, full = i.label, r = { i, row, rs: null }; row.dataset.k = i.k;
  if (i.type === 'colour') {
    row.classList.add('wide1'); const c = el('label', 'cf'), n = el('span', 'nl', full), hint = i.hint && n.append(el('small', '', i.hint)), hex = el('input'), sw = el('input'); hex.type = 'text'; hex.maxLength = 7; hex.id = id + '-hex'; hex.setAttribute('aria-label', full + ' as a hex code'); hex.spellcheck = false; sw.type = 'color'; sw.id = id; sw.setAttribute('aria-label', full);
    c.append(n, hex, sw); row.append(c); sw.oninput = () => put(i, sw.value); const take = () => { let v = hex.value.trim(); if (v[0] !== '#') v = '#' + v; if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + [...v.slice(1)].map((q) => q + q).join(''); if (/^#[0-9a-f]{6}$/i.test(v)) put(i, v); else hex.value = S[i.k]; };
    hex.onchange = take; hex.oninput = () => { if (/^#[0-9a-f]{6}$/i.test(hex.value)) put(i, hex.value); }; row.classList.add('clr'); row.append(...copyPaste(i, r)); r.sync = (v) => { sw.value = v; if (document.activeElement !== hex) hex.value = v; r.clip(v); };
  } else if (i.type === 'switch') {
    row.classList.add('wide1'); const c = el('label', 'sw', full), b = el('input'); b.type = 'checkbox'; b.id = id; c.append(b); row.append(c); b.oninput = () => put(i, b.checked); r.sync = (v) => { b.checked = v; };
  } else if (i.type === 'swatches') {
    row.classList.add('wide1', 'sws'); const box = el('div', 'swbox'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', full); const bs = i.options.map(([v, t]) => { const b = el('button', 'swb'), c = el('span', 'chip'); b.type = 'button'; b.dataset.v = v; c.dataset.m = v; c.innerHTML = drawing(i, v); if (c.firstChild) c.className = 'chip ' + i.k; if (PATTERNS[v]) c.style.backgroundImage = 'url(' + PATTERNS[v] + ')'; b.append(c, el('span', '', t)); b.onclick = () => put(i, v, 'mat' + v + Date.now()); box.append(b); return b; });
    const tip = i.k === 'keyLayout' && el('p', 'hint', 'Your outer keys and letter keys are the same colour, so patterns barely show. Give the outer keys their own colour below.'); if (tip) { tip.style.gridColumn = '1/-1'; box.prepend(tip); } row.append(el('span', 'nl', full)); r.after = box; r.sync = (v) => { for (const b of bs) b.setAttribute('aria-pressed', String(b.dataset.v === v)); if (tip) tip.hidden = v === 'one' || S.cKeys !== S.cKeysMod; if (i.k === 'keyLayout') ['cKeys', 'cKeysMod', 'cKeysTop', 'cKeysSpace'].forEach((k, n) => box.style.setProperty('--w' + (S.keySwap && n < 2 ? 1 - n : n), S[k])); };
  } else if (i.type === 'drawing') {
    row.classList.add('wide1', 'topd'); const box = drag(); row.append(el('span', 'nl', full)); r.after = box; r.sync = () => box.sync();
  } else if (i.type === 'select') {
    row.classList.add('wide1'); const c = el('label', 'pick'), s = el('select'); c.append(el('span', '', full), s); s.id = id; for (const [v, t] of i.options) { const o = el('option', '', t); o.value = v; s.append(o); } row.append(c); s.oninput = () => put(i, s.value); r.sync = (v) => { s.value = v; };
  } else {
    const k = i.x || 1, n = el('label', 'nm', full), box = el('div', 'num'), num = el('input'), sl = el('input'); n.htmlFor = id + '-n'; if (i.hint) n.append(el('small', '', i.hint)); num.type = 'number'; num.id = id + '-n'; num.min = +(i.min * k).toFixed(3); num.max = +(i.max * k).toFixed(3); num.step = 'any'; num.inputMode = 'decimal';
    sl.type = 'range'; sl.id = id; sl.min = i.min; sl.max = i.max; sl.step = i.step; sl.setAttribute('aria-label', full); box.append(num, el('span', '', i.unit || '')); row.append(n);
    sl.oninput = () => put(i, +sl.value); num.oninput = () => { if (num.value !== '' && Number.isFinite(+num.value) && +num.value >= +num.min && +num.value <= +num.max) put(i, +num.value / k); }; num.onchange = () => { if (num.value !== '') put(i, Math.max(i.min, Math.min(i.max, +num.value / k))); num.value = shown(i, val(i)); }; num.onblur = () => { num.value = shown(i, val(i)); };
    num.onkeydown = (e) => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); put(i, Math.max(i.min, Math.min(i.max, val(i) + (e.key === 'ArrowUp' ? 1 : -1) * i.step * (e.shiftKey ? 10 : 1)))); num.value = shown(i, val(i)); };
    n.onpointerdown = (e) => { if (e.pointerType === 'touch') return; e.preventDefault(); n.setPointerCapture(e.pointerId); const x = e.clientX, v0 = val(i); let moved = false; n.onpointermove = (m) => { moved = true; put(i, Math.max(i.min, Math.min(i.max, v0 + Math.round((m.clientX - x) / 2) * i.step * (m.shiftKey ? 10 : 1)))); }; n.onpointerup = () => { n.onpointermove = n.onpointerup = null; if (!moved) num.select(); }; };
    r.sync = (v) => { sl.value = v; sl.style.setProperty('--p', ((v - i.min) / (i.max - i.min) * 100).toFixed(1) + '%'); if (document.activeElement !== num) num.value = shown(i, v); sl.setAttribute('aria-valuetext', shown(i, v) + ' ' + (i.unit || '')); }; r.sl = sl; r.box = box; if (i.ends) { r.after2 = el('div', 'ends'); r.after2.append(el('span', '', i.ends[0]), el('span', '', i.ends[1])); }
  }
  r.rs = resetButton(i, null, full); row.append(r.rs); if (r.after) row.append(r.after); if (r.sl) row.append(r.box, r.sl); if (r.after2) row.append(r.after2); rows.push(r); return row;
}
// two rows of tabs: the top row picks a part of the laptop, the row under it picks what about it. Each top tab remembers where he was in it
const ICONS = { shape: '<path d="M4 14V5.5h12V14M2 14.5h16"/>', keyboard: '<rect x="2" y="5" width="16" height="10" rx="2"/><path d="M5 8.4h.1M8.3 8.4h.1M11.6 8.4h.1M14.9 8.4h.1M6 11.8h8"/>', finish: '<path d="M10 2.8s5 5.4 5 9a5 5 0 01-10 0c0-3.6 5-9 5-9z"/>', scene: '<circle cx="10" cy="10" r="3.2"/><path d="M10 2.6v1.8M10 15.6v1.8M2.6 10h1.8M15.6 10h1.8M4.8 4.8L6 6M14 14l1.2 1.2M15.2 4.8L14 6M6 14l-1.2 1.2"/>' };
const inTab = (t) => GROUPS.filter((q) => q.tab === t), at = () => { const t = TABS.some((q) => q[0] === g().tab) ? g().tab : 'shape', sub = g().sub || {}; return [t, inTab(t).some((q) => q.id === sub[t]) ? sub[t] : inTab(t)[0].id]; };
function goTab(id, focus) { // a top tab's name or a group's
  const gr = GROUPS.find((q) => q.id === id), t = gr ? gr.tab : id; st.set({ tab: t, ...(gr ? { sub: { ...g().sub, [t]: id } } : {}) }); showTab(); if (focus) $((gr ? 'sub-' : 'top-') + id).focus({ preventScroll: true });
  $('paneDesign').scrollTop = 0; const p = document.querySelector('.panel'), over = $('stage').getBoundingClientRect().bottom - p.getBoundingClientRect().top; if (innerWidth <= 900 && over > 1) scrollBy(0, -over);
}
function showTab() {
  const [t, s] = at(), mark = (b, on) => { b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; };
  for (const [id] of TABS) { mark($('top-' + id), id === t); $('subs-' + id).hidden = id !== t; } for (const q of GROUPS) { mark($('sub-' + q.id), q.id === s); q.el.hidden = q.id !== s; }
}
function tabRow(name, items, prefix, cls) {
  const row = el('div', cls); row.setAttribute('role', 'tablist'); row.setAttribute('aria-label', name);
  for (const [id, text, icon] of items) { const b = el('button'); b.type = 'button'; b.id = prefix + id; b.setAttribute('role', 'tab'); if (prefix === 'sub-') b.setAttribute('aria-controls', 'group-' + id); else b.setAttribute('aria-controls', 'subs-' + id); if (icon) b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon + '</svg>'); b.append(el('span', '', text), el('i', 'dot')); b.onclick = () => goTab(id); row.append(b); }
  row.onkeydown = (e) => { const n = items.length, i = items.findIndex((q) => prefix + q[0] === e.target.id), k = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key]; if (i < 0 || k === undefined) return; e.preventDefault(); goTab(items[k % n][0], true); }; return row;
}
function buildPanel() {
  const bar = $('panelTabs'); bar.append(tabRow('Part of the laptop', TABS.map(([id, text]) => [id, text, ICONS[id]]), 'top-', 'tops')); for (const [id, text] of TABS) { const r = tabRow(text, inTab(id).map((q) => [q.id, q.short]), 'sub-', 'subs'); r.id = 'subs-' + id; bar.append(r); }
  for (const gr of GROUPS) {
    const d = el('section', 'group'), s = el('div', 'ghead'), b = el('button', 'gr', 'Reset'); b.type = 'button'; b.setAttribute('aria-label', 'Reset ' + gr.label.toLowerCase()); d.id = 'group-' + gr.id; d.setAttribute('role', 'tabpanel'); d.setAttribute('aria-labelledby', 'sub-' + gr.id); s.append(el('h2', '', gr.label), b);
    b.onclick = () => { const q = start(), p = {}; for (const i of gr.items) if (!i.made) p[i.k] = q[i.k]; if (gr.id === 'material') Object.assign(p, materialTo(q.material)); if (gr.id === 'keystyle') Object.assign(p, styleTo(q.keyStyle)); change(p, 'g' + gr.id); };
    d.append(s); if (gr.note) d.append(el('p', 'hint', gr.note)); for (const i of gr.items) d.append(control(i, gr.id)); d.dataset.g = gr.id; $('paneDesign').append(d); gr.b = b; gr.el = d;
  }
  showTab();
}
function syncPanel() {
  const q = start();
  for (const r of rows) { const { i } = r, v = val(i); r.sync(v); const was = i.made ? MADE[i.k].get(q) : q[i.k]; r.rs.disabled = typeof v === 'number' ? Math.abs(v - was) < 1e-6 : v === was; r.row.hidden = i.when ? !S[i.when] || S[i.when] === 'none' || (i.only && !i.only.includes(S[i.when])) || !!(i.unless && S[i.unless]) : false; }
  for (const gr of GROUPS) gr.b.hidden = gr.items.every((i) => { const v = val(i), w = i.made ? MADE[i.k].get(q) : q[i.k]; return typeof v === 'number' ? Math.abs(v - w) < 1e-6 : v === w; });
  for (const gr of GROUPS) $('sub-' + gr.id).classList.toggle('did', !gr.b.hidden); for (const [t] of TABS) $('top-' + t).classList.toggle('did', inTab(t).some((q) => !q.b.hidden)); // a dot on every tab he has changed something in
  const mine = verOf(g().from), moved = mine && !sameLook(clean(mine.s), S); $('saveOver').hidden = !moved; $('saveNew').textContent = moved ? 'Save as new' : 'Save as a preset'; if (mine) $('saveOver').setAttribute('aria-label', 'Save changes to ' + mine.name);
  $('undo').disabled = !past.length; $('redo').disabled = !future.length; $('undo').style.opacity = past.length ? 1 : .35; $('redo').style.opacity = future.length ? 1 : .35;
}

// ---- drawing
let due = 0, panelDue = false;
const paintAll = () => { panelDue = true; paint(); }, paint = () => { if (!due) due = requestAnimationFrame(frame); };
const EASE = (x) => { const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t; let lo = 0, hi = 1, t = x; for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (f(.25, .5, t) < x) lo = t; else hi = t; } return x <= 0 ? 0 : x >= 1 ? 1 : f(1, 1, t); };
let move = null, clock = null, tick = 0;
const calm = matchMedia('(prefers-reduced-motion: reduce)'), flickers = (s) => s && s !== 'site' && s.glowLook !== 'none' && s.glow > 0 && s.glowFlicker > 0;
function setHover(h) { if (hoverTo === h) return; const still = matchMedia('(prefers-reduced-motion: reduce)').matches; hoverTo = h; for (const c of ['cardA', 'cardB']) $(c).classList.toggle('fade', !still); move = still ? null : { t: performance.now(), a: hover }; if (still) hover = h; document.querySelectorAll('[data-h]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.h === h))); paint(); }
const lum = (h) => { const [r, q, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return .299 * r + .587 * q + .114 * b; };
function dress(card, s) { const light = (s.card === 'light') !== (hoverTo === 1 && s.hoverLight), c = light ? s.cLight : s.cDark; card.style.backgroundColor = c; card.style.color = lum(c) > .55 ? '#040405' : '#fff'; }
function drawTo(cv, lap, s) {
  const w = cv.clientWidth; if (!w) return; const k = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * k), H = Math.round(W * CARD.h / CARD.w); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  lap.update(s); const fine = 2, c = lap.render(s, W * fine, H * fine, { fine, time: clock, hover, look, close, panX: pan[0], panY: pan[1] }), q = cv.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H); q.drawImage(c, 0, 0, W, H);
}
const other = () => { const c = g().compare; if (!c) return null; if (c === 'site') return 'site'; const v = verOf(c); if (v) return clean(v.s); const p = presetOf(c); return p ? { ...clean(p.s), ...Object.fromEntries(VIEW.map((k) => [k, S[k]])) } : null; };
function frame(now) {
  due = 0; if (!A) return; const vs = other(); clock = !calm.matches && (flickers(S) || flickers(vs)) ? now / 1000 : null;
  clearTimeout(tick); if (clock !== null) tick = setTimeout(paint, 33); // about 30 pictures a second while it flickers, none when it does not
  if (move) { const e = (now - move.t) / 668; hover = move.a + (hoverTo - move.a) * EASE(Math.max(0, e)); if (e >= 1) { hover = hoverTo; move = null; for (const c of ['cardA', 'cardB']) $(c).classList.remove('fade'); } else due = requestAnimationFrame(frame); }
  if (panelDue) { syncPanel(); panelDue = false; }
  if (onSite()) { if (drawSite(now) && !due) due = requestAnimationFrame(frame); return; }
  dress($('cardA'), S); drawTo($('viewA'), A, S); const o = other();
  if (o === 'site') { $('siteB').src = hoverTo ? siteHover : siteRest; dress($('cardB'), TODAY); } else if (o) { B ??= new Laptop(data, pic, pats); dress($('cardB'), o); drawTo($('viewB'), B, o); }
  for (const c of ['cardA', 'cardB']) $(c).classList.toggle('near', close > 1 || !!look); $('looks').hidden = !look && close === 1; $('keep').hidden = !look;
}
function fit() {
  if (onSite()) { const s = $('home'), W = g().wide, w = s.clientWidth, h = s.clientHeight; if (!w) return; const k = site.scale = Math.min(1, w / W), f = $('homeFrame').style; f.width = W + 'px'; f.height = Math.round(h / k) + 'px'; f.transform = `scale(${k})`; f.left = Math.max(0, (w - W * k) / 2) + 'px'; document.querySelectorAll('[data-wide]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.wide === W))); return paint(); }
  const o = other(), two = !!o, s = $('stage'), c = getComputedStyle(s), w = s.clientWidth - parseFloat(c.paddingLeft) * 2, h = s.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - (two ? 30 : 0);
  $('cards').classList.toggle('two', two); $('slotB').hidden = !two; $('viewB').hidden = o === 'site'; $('siteB').hidden = o !== 'site'; $('capB').textContent = o === 'site' ? 'On your site today' : two ? nameOf(g().compare) : '';
  $('cards').style.setProperty('--cw', Math.max(120, Math.floor(Math.min(two ? (w - 20) / 2 : w, h * CARD.w / CARD.h, 760))) + 'px'); paint();
}

// ---- lists of looks and versions, each with a small picture
const thumbs = new Map(); let queue = [];
function thumb(id, s) { const cv = el('canvas'), key = JSON.stringify(s), had = thumbs.get(id); cv.width = 156; cv.height = 132; if (had?.key === key) cv.getContext('2d').drawImage(had.cv, 0, 0); else { queue = queue.filter((q) => q.id !== id); queue.push({ id, key, s, cv }); soon(); } return cv; }
let busy = false; const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60)); function soon() { if (!busy && queue.length) { busy = true; idle(work, { timeout: 1500 }); } }
function work() { busy = false; const q = queue.shift(); if (!q || !A) { if (q) queue.unshift(q); return; } T ??= new Laptop(data, pic, pats); const s = { ...q.s, ...Object.fromEntries(['turn', 'tip', 'lean', 'size', 'height'].map((k) => [k, TODAY[k]])) }; T.update(s); const c = T.render(s, 480, 508, { fine: 2 }), x = q.cv.getContext('2d'); x.clearRect(0, 0, 156, 132); x.imageSmoothingQuality = 'high'; x.drawImage(c, 72, 132, 340, 288, 0, 0, 156, 132); const keep = el('canvas'); keep.width = 156; keep.height = 132; keep.getContext('2d').drawImage(q.cv, 0, 0); thumbs.set(q.id, { key: q.key, cv: keep }); soon(); }
let renaming = '';
function lists() {
  const at = g().from, box = $('starts'); box.textContent = '';
  for (const p of PRESETS) { if (p.own) continue; const b = el('button', 'look'); b.type = 'button'; b.setAttribute('aria-current', String(at === p.id)); b.append(thumb(p.id, clean(p.s)), el('span', '', p.name)); b.onclick = () => begin({ ...clean(p.s), ...Object.fromEntries(VIEW.map((k) => [k, S[k]])) }, p.id); box.append(b); }
  const vs = $('versions'); vs.textContent = ''; if (!g().versions.length) vs.append(Object.assign(el('p', 'hint', 'Nothing saved yet. Save the laptop you have now and it stays here.'), { style: 'padding:0 8px' }));
  for (const v of g().versions) {
    const on = at === v.id;
    const b = el('button', 'look'), name = el('span', '', v.name); b.type = 'button'; b.setAttribute('aria-current', String(on)); b.append(thumb(v.id, v.s), name); b.onclick = () => begin(v.s, v.id); vs.append(b);
    if (renaming === v.id) { // the name turns into a field in its own row, so nothing else in the list moves under the mouse
      const r = el('div', 'look'), i = el('input', 'rename'); r.append(b.firstChild, i); b.replaceWith(r); i.value = v.name; i.maxLength = 60; i.setAttribute('aria-label', 'New name');
      const done = (ok) => { if (renaming !== v.id) return; renaming = ''; const n = i.value.trim(), named = ok && n && n !== v.name; if (named) { v.name = name.textContent = n; editVersion(v.id, { name: n }); for (const q of a.children) q.setAttribute('aria-label', q.textContent + ' ' + n); strip(); options(); } b.prepend(r.firstChild); r.replaceWith(b); fit(); };
      i.onkeydown = (e) => { if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); }; i.onblur = () => done(true); i.focus(); i.select(); }
    const a = el('div', 'acts2'), act = (t, f) => { const q = el('button', '', t); q.type = 'button'; q.setAttribute('aria-label', t + ' ' + v.name); q.onclick = f; a.append(q); };
    act('Compare', () => { compareWith(v.id); }); act('Rename', () => { renaming = v.id; lists(); }); act('Delete', () => remove(v)); vs.append(a);
  }
  options(); strip();
}
function options() { // the Compare menu
  const c = $('compare'); c.textContent = ''; const add = (p, v, t) => { const o = el('option', '', t); o.value = v; p.append(o); }; add(c, '', 'Off'); add(c, 'site', 'Your site today'); if (g().versions.length) { const q = el('optgroup'); q.label = 'Your presets'; for (const v of g().versions) add(q, v.id, v.name); c.append(q); } const q = el('optgroup'); q.label = 'Starting looks'; for (const p of PRESETS) if (!p.own) add(q, p.id, p.name); c.append(q); c.value = g().compare; if (c.selectedIndex < 0) c.value = '';
}
// a new preset is saved on the click, with a name he can type over at once
function saveNew() {
  let n = g().versions.length + 1; while (g().versions.some((v) => v.name === 'Preset ' + n)) n++; const v = { id: 'v' + Date.now().toString(36), name: 'Preset ' + n, s: S, root: rootOf(g().from), at: Date.now() };
  st.set({ versions: [...g().versions, v], from: v.id }); saveVersion(v); keepIt(); renaming = v.id; lists(); paintAll(); say('Saved. Type a name for it, or keep ' + v.name);
}
function saveOver() { const v = verOf(g().from); if (!v) return; const was = v.s; editVersion(v.id, { s: S }); lists(); paintAll(); say('Saved into ' + v.name, 'Undo', () => { editVersion(v.id, { s: was }); lists(); paintAll(); }); }
// the row of his presets over the picture, in both views
function strip() {
  const box = $('strip'), had = box.contains(document.activeElement); box.textContent = ''; for (const v of g().versions) { const b = el('button', '', v.name); b.type = 'button'; b.dataset.id = v.id; b.setAttribute('aria-pressed', String(v.id === g().from)); b.onclick = () => begin(v.s, v.id); box.append(b); }
  box.onkeydown = (e) => { const bs = [...box.children], i = bs.indexOf(e.target), k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (i < 0 || !k) return; e.preventDefault(); bs[(i + k + bs.length) % bs.length].click(); };
  const on = box.querySelector('[aria-pressed=true]'); if (on && had) on.focus({ preventScroll: true }); if (on) box.scrollLeft = Math.max(0, on.offsetLeft - box.offsetLeft - (box.clientWidth - on.offsetWidth) / 2);
}

// ---- his real home page, with this laptop on its Framework card. The page (home/, a copy of site/) says how big the card is and when a mouse is on it
const site = { size: null, h: 0, to: 0, move: null, busy: false, again: false, n: 0 }, onSite = () => g().view === 'site';
function showView(v) {
  st.set({ view: v }); document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v))); $('app').classList.toggle('onsite', v === 'site'); $('home').hidden = v !== 'site';
  if (v === 'site' && !$('homeFrame').src) { $('homeFrame').src = 'home/page.html'; setTimeout(() => { if (!site.size) $('homeWait').textContent = 'Your home page did not load here. Reload this page to try again.'; }, 15000); } fit();
}
function heard(e) {
  if (e.source !== $('homeFrame').contentWindow || !e.data?.laptop) return; const m = e.data;
  if (Array.isArray(m.size)) { site.size = m.size.map((q) => Math.max(1, Math.min(4000, +q || 1))); $('homeWait').hidden = true; } if ((m.hover === 0 || m.hover === 1) && !calm.matches) { site.move = { t: performance.now(), a: site.h }; site.to = m.hover; } paint();
}
function drawSite(now) { // true while the laptop on the page is still moving
  if (site.move) { const e = (now - site.move.t) / 668; site.h = site.move.a + (site.to - site.move.a) * EASE(Math.max(0, e)); if (e >= 1) { site.h = site.to; site.move = null; } }
  if (!site.size) return false; if (site.busy) { site.again = true; return !!site.move; } site.busy = true; const [w, h] = site.size, k = Math.min(2, 1000 / w, Math.max(1, (devicePixelRatio || 1) * site.scale)), W = Math.round(w * k), H = Math.round(h * k), cv = site.cv ??= el('canvas'); cv.width = W; cv.height = H;
  A.update(S); const c = A.render(S, W * 2, H * 2, { fine: 2, time: clock, hover: site.h }), q = cv.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, W, H);
  createImageBitmap(cv).then((picture) => { $('homeFrame').contentWindow.postMessage({ picture, n: ++site.n, tall: A.tall(S) }, '*', [picture]); }).catch(() => {}).finally(() => { site.busy = false; if (site.again) { site.again = false; paint(); } }); return !!site.move;
}
function editVersion(id, patch) { const vs = g().versions.map((v) => (v.id === id ? { ...v, ...patch, at: Date.now() } : v)); st.set({ versions: vs }); saveVersion(vs.find((v) => v.id === id)); }
function remove(v) { const was = g(); st.set({ versions: was.versions.filter((q) => q.id !== v.id), gone: [...was.gone, v.id], from: was.from === v.id ? PRESETS[0].id : was.from, compare: was.compare === v.id ? '' : was.compare }); if (db) { line = line.then(() => db.doc('versions/' + v.id).delete()).catch(() => {}); dirty = true; clearTimeout(later); later = setTimeout(push, 700); } lists(); fit(); paintAll();
  say('Deleted ' + v.name, 'Undo', () => { st.set({ versions: [...g().versions, v].sort((a, b) => a.at - b.at), gone: g().gone.filter((q) => q !== v.id) }); saveVersion(v); lists(); }); }
function compareWith(id) { if (id && onSite()) showView('card'); /* two laptops only fit side by side on the card */ st.set({ compare: id }); $('compare').value = id; fit(); }
let msgT; function say(t, act, f) { const m = $('msg'); m.textContent = t; if (act) { const b = el('button', 'tb', act); b.type = 'button'; b.style.cssText = 'height:26px;margin-left:8px;color:var(--text)'; b.onclick = () => { m.hidden = true; f(); }; m.append(b); } m.hidden = false; clearTimeout(msgT); msgT = setTimeout(() => { m.hidden = true; }, act ? 8000 : 3500); }

// ---- files and handing back
const file = () => ({ laptopDesigner: 1, name: nameOf(g().from), settings: S });
const slug = () => 'laptop-' + (nameOf(g().from).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'design');
async function give(filename, body) {
  if (window.claude?.use) { const d = await window.claude.use('downloads').catch(() => null); if (!d) return say('This view cannot save files. Send back gives you the settings as text.'); try { await d.save({ filename, data: body }); say('Saved ' + filename); } catch (e) { if (e?.code !== 'declined') say('The file could not be saved here. Try again from a computer.'); } return; }
  const a = el('a'); a.href = URL.createObjectURL(body instanceof Blob ? body : new Blob([body])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function zip(name, bytes) { // one file, stored as it is: the page may hand over a zip but not a bare 3D file
  let c = -1; for (let i = 0; i < bytes.length; i++) { c ^= bytes[i]; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } c = (c ^ -1) >>> 0; const n = new TextEncoder().encode(name), L = bytes.length;
  const head = (sig, more) => { const v = new DataView(new ArrayBuffer(more ? 46 : 30)); let o = 0; const w = (x) => { v.setUint16(o, x, true); o += 2; }, d = (x) => { v.setUint32(o, x, true); o += 4; }; d(sig); if (more) w(20); w(20); w(0); w(0); w(0); w(33); d(c); d(L); d(L); w(n.length); w(0); if (more) { w(0); w(0); w(0); d(0); d(0); } return new Uint8Array(v.buffer); };
  const a = head(0x04034b50), b = head(0x02014b50, true), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, 1, true); e.setUint16(10, 1, true); e.setUint32(12, 46 + n.length, true); e.setUint32(16, 30 + n.length + L, true); return new Blob([a, n, bytes, b, n, e.buffer]);
}
async function glb() {
  const L = new Laptop(data, pic); L.update(S); L.root.remove(L.floor, L.air); L.groups.lid.remove(L.haze); const wrap = new THREE.Group(); wrap.name = 'laptop'; L.root.position.set(0, 0, 0); wrap.add(L.root); wrap.scale.setScalar(.01); for (const m of L.groups.letters.children) m.position.z = .01; wrap.updateMatrixWorld(true);
  return new Uint8Array(await new GLTFExporter().parseAsync(wrap, { binary: true, onlyVisible: true }));
}
function words() {
  const q = clean(presetOf(rootOf(g().from)).s), out = []; for (const gr of GROUPS) { const l = []; for (const i of gr.items) { if (i.type === 'drawing') continue; const v = val(i), w = i.made ? MADE[i.k].get(q) : q[i.k]; if (typeof v === 'number' ? Math.abs(v - w) < 1e-6 : v === w) continue; const f = (z) => (typeof z === 'number' ? shown(i, z) + (i.unit ? (/^[°%]/.test(i.unit) ? '' : ' ') + i.unit : '') : typeof z === 'boolean' ? (z ? 'on' : 'off') : i.options ? (i.options.find((o) => o[0] === z) || ['', 'Your own'])[1] : z); l.push('  ' + i.label + ': ' + f(v) + ' (was ' + f(w) + ')'); } if (l.length) out.push(TABS.find((t) => t[0] === gr.tab)[1] + ', ' + gr.label.toLowerCase(), ...l); }
  return out;
}
function sendBack() {
  const w = words(), text = ['Laptop designer, my pick', ...(verOf(g().from) ? ['Preset: ' + nameOf(g().from)] : []), 'Started from: ' + presetOf(rootOf(g().from)).name, ...(w.length ? ['Changed:', ...w] : ['No changes to it.']), '', 'Settings file:', JSON.stringify(file())].join('\n');
  window.Tool.send('Send back to the chat', text); if (db) db.doc('designer/sent').set({ text, s: S, at: Date.now() }).catch(() => {});
}

// ---- hands on the laptop: drag to turn, wheel or the buttons to look closer
function zoomTo(z, at) { z = Math.max(1, Math.min(6, z)); const r = z / close, c = at || [0, 0]; pan = z === 1 ? [0, 0] : [c[0] - (c[0] - pan[0]) * r, c[1] - (c[1] - pan[1]) * r]; close = z; paint(); }
function hands(cv) {
  cv.addEventListener('pointerdown', (e) => { if (e.button) return; cv.setPointerCapture(e.pointerId); const x = e.clientX, y = e.clientY, from = look || { turn: 0, tip: 0 }, slide = e.shiftKey, p0 = pan;
    const go = (m) => { const dx = m.clientX - x, dy = m.clientY - y; if (Math.abs(dx) + Math.abs(dy) < 3) return; if (slide) pan = [p0[0] + dx / cv.clientWidth * 2, p0[1] - dy / cv.clientHeight * 2]; else look = { turn: from.turn + dx * .45, tip: Math.max(-100, Math.min(100, from.tip + dy * .35)) }; paint(); }, up = () => { cv.removeEventListener('pointermove', go); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up); };
    cv.addEventListener('pointermove', go); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); });
  cv.addEventListener('wheel', (e) => { if (innerWidth <= 900) return; e.preventDefault(); const b = cv.getBoundingClientRect(); zoomTo(close * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), [(e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2]); }, { passive: false });
}
function keepAngle() { // the angle on screen, written back as turn, tip and lean
  const e = new THREE.Euler().setFromQuaternion(A.pose(S, 0, look), 'ZXY'), d = THREE.MathUtils.radToDeg; look = null; const r = (v) => Math.round(v * 10) / 10; change({ turn: r(d(e.y)), tip: r(d(e.x)), lean: r(d(e.z)) }, 'keep' + Date.now());
}

let pic; const pats = {};
async function go() {
  buildPanel(); lists(); window.Tool.shell(st); fit(); syncPanel();
  document.querySelectorAll('[data-h]').forEach((b) => { b.onclick = () => setHover(+b.dataset.h); }); $('undo').onclick = () => step(past, future); $('redo').onclick = () => step(future, past);
  $('in').onclick = () => zoomTo(close * 1.4); $('out').onclick = () => zoomTo(close / 1.4); $('back').onclick = () => { look = null; close = 1; pan = [0, 0]; paint(); }; $('keep').onclick = keepAngle; $('compare').oninput = (e) => compareWith(e.target.value);
  $('saveNew').onclick = saveNew; $('saveOver').onclick = saveOver; document.querySelectorAll('[data-view]').forEach((b) => { b.onclick = () => showView(b.dataset.view); }); document.querySelectorAll('[data-wide]').forEach((b) => { b.onclick = () => { st.set({ wide: +b.dataset.wide }); fit(); }; }); addEventListener('message', heard); showView(g().view);
  const menu = (o) => { $('fileMenu').hidden = !o; $('files').setAttribute('aria-expanded', String(o)); }; $('files').onclick = (e) => { e.stopPropagation(); menu($('fileMenu').hidden); }; document.addEventListener('click', () => menu(false));
  $('dlSet').onclick = () => give(slug() + '.json', JSON.stringify(file(), null, 1)); $('opSet').onclick = () => $('file').click(); $('dlGlb').onclick = async () => { say('Making the 3D file'); const b = await glb(); if (window.claude?.use) give(slug() + '.zip', zip(slug() + '.glb', b)); else give(slug() + '.glb', new Blob([b])); };
  $('file').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const j = JSON.parse(await f.text()), s = j.settings || j; if (!Object.keys(TODAY).some((k) => Object.hasOwn(s, k))) throw 0; change(clean(s), 'file' + Date.now()); say('Opened ' + f.name); } catch { say('That file has no laptop settings in it. Pick one saved from this page.'); } };
  $('send').onclick = sendBack;
  document.addEventListener('keydown', (e) => { if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z' || (/^(text|number)$/.test(e.target.type) && !e.target.closest('.ctl'))) return; e.preventDefault(); if (e.target.blur && e.target !== document.body) e.target.blur(); e.shiftKey ? step(future, past) : step(past, future); });
  const seen = new ResizeObserver(fit); seen.observe($('stage')); seen.observe($('home')); hands($('viewA')); hands($('viewB'));
  pic = new Image(); pic.src = picture; await pic.decode(); await Promise.all(Object.entries(PATTERNS).map(async ([k, v]) => { const p = pats[k] = new Image(); p.src = v; await p.decode(); }));
  try { A = new Laptop(data, pic, pats); } catch { say('This browser cannot draw in 3D, so the laptop cannot show here.'); return; }
  paintAll(); soon(); connect();
  window.__designer = { get S() { return S; }, set: (p) => change(p, 'test' + Math.random()), A, glb, file, words, show: (k) => goTab((GROUPS.find((q) => q.id === k) || GROUPS.find((q) => q.items.some((i) => i.k === k)) || { id: k }).id), settle: () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))) };
}
go();
