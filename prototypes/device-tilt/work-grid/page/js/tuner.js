// Tuner for the work grid preview: the page runs in a frame at a real width (grid.html), the controls sit in a
// right panel he can drag wider or narrower and hide. Sliders and number fields are continuous: a value is
// wherever the pointer puts it, never snapped to steps. Everything saves on its own (localStorage, KEY).
import { DEFAULTS, KEY } from './defaults.js';

const $ = (s, r = document) => r.querySelector(s);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const round = (v) => Math.round(v * 10000) / 10000;

// min, max, decimals shown, unit, plain hint
const R = (key, label, min, max, dp, unit = '', hint = '') => ({ key, label, min, max, dp, unit, hint, kind: 'range' });
const O = (key, label, options, hint = '') => ({ key, label, options, hint, kind: 'options' });
const GROUPS = [
  { id: 'size', title: 'Size', note: 'At 1 the longer side of each device matches the grey square. Bigger grows upward; the gap to the text below stays.', rows: [
    R('size', 'Size of both', 0.4, 2, 2, '×'),
    R('lapSize', 'Laptop size', 0.4, 2, 2, '×'),
    R('phoneSize', 'Phone size', 0.4, 2, 2, '×'),
    O('square', 'Grey square behind', [['off', 'Hidden'], ['on', 'Shown']]),
  ] },
  { id: 'pose', title: 'Resting pose', note: 'Or drag a device in the preview. Hold Shift while dragging to lean it.', rows: [
    R('lapTurn', 'Laptop turn', -180, 180, 1, '°'),
    R('lapTip', 'Laptop tip toward you', -70, 70, 1, '°'),
    R('lapLean', 'Laptop lean', -60, 60, 1, '°'),
    R('phoneTurn', 'Phone turn', -180, 180, 1, '°'),
    R('phoneTip', 'Phone tip toward you', -70, 70, 1, '°'),
    R('phoneLean', 'Phone lean', -60, 60, 1, '°'),
  ] },
  { id: 'hover', title: 'Hover', rows: [
    R('side', 'Turn left and right', 0, 45, 1, '°', 'How far it turns toward the pointer'),
    R('updown', 'Turn up and down', 0, 30, 1, '°'),
    R('follow', 'Follow speed', 0.02, 0.3, 3, '', 'Lower trails behind the pointer longer'),
    R('lift', 'Grow on hover', 1, 1.15, 3, '×'),
    O('leave', 'When the pointer leaves', [['back', 'Drifts back'], ['stay', 'Stays put']]),
    { ...R('back', 'Drift back speed', 0.005, 0.1, 3, '', 'Lower drifts back more slowly'), when: (v) => v.leave === 'back', off: 'Only used when it drifts back' },
  ] },
  { id: 'look', title: 'Light and camera', rows: [
    R('camHeight', 'Camera height', 0, 35, 1, '°', 'How far above the device we look from'),
    R('shine', 'Shine on the body', 0, 1, 2, '', '0 is fully matte'),
    R('light', 'Light on the body', 0.2, 2.5, 2, '×'),
    R('screen', 'Screen brightness', 0.4, 1, 2, '×'),
  ] },
];
const VIEWS = { 1440: 'Desktop', 1000: 'Tablet', 390: 'Phone' };
const PANEL_W = 340;

// saved state
const store = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
const V = { ...DEFAULTS };
for (const k in store.values || {}) if (k in DEFAULTS && typeof store.values[k] === typeof DEFAULTS[k]) V[k] = store.values[k];
const ui = {
  panelW: clamp(+store.panelW || PANEL_W, 260, 900),
  collapsed: typeof store.collapsed === 'boolean' ? store.collapsed : innerWidth <= 760,
  view: VIEWS[store.view] ? +store.view : innerWidth <= 760 ? 390 : 1440,
  shut: Array.isArray(store.shut) ? store.shut : [],
};
let saveT = 0;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify({ values: V, ...ui })); } catch {} }, 120);
}

// the preview frame
const tu = $('#tu'), frame = $('#frame'), box = $('#frame-box'), stage = $('#stage');
let pageH = 900, sendQ = null;
// a sandboxed host can give the page an opaque origin; then post to any origin and trust only the frame itself
const TO = location.origin === 'null' ? '*' : location.origin;
function send(values) {
  sendQ = { ...(sendQ || {}), ...values };
  requestAnimationFrame(() => { if (!sendQ) return; frame.contentWindow?.postMessage({ type: 'wg3d:set', values: sendQ }, TO); sendQ = null; });
}
frame.addEventListener('load', () => send(V));
addEventListener('message', (e) => {
  if (e.source !== frame.contentWindow || !e.data) return;
  if (e.data.type === 'wg3d:height') { pageH = e.data.h + 120; fit(); }
  if (e.data.type === 'wg3d:pose') { for (const [k, v] of Object.entries(e.data.values)) set(k, v, { echo: false }); }
});
function fit() {
  const w = ui.view, avail = stage.clientWidth - parseFloat(getComputedStyle(stage).paddingLeft) * 2;
  const s = Math.min(1, avail / w), h = Math.max(pageH, 560);
  frame.style.width = w + 'px'; frame.style.height = h + 'px'; frame.style.transform = `scale(${s})`;
  box.style.width = w * s + 'px'; box.style.height = h * s + 'px';
  $('#scale-note').textContent = `${VIEWS[w]}, ${w} px wide` + (s < 0.999 ? `, shown at ${Math.round(s * 100)}% to fit` : '');
}
new ResizeObserver(fit).observe(stage);

// top bar switches
function syncSwitches() {
  for (const b of document.querySelectorAll('[data-set="theme"]')) b.setAttribute('aria-checked', String(b.dataset.value === V.theme));
  for (const b of document.querySelectorAll('[data-view]')) b.setAttribute('aria-checked', String(+b.dataset.view === ui.view));
}
for (const b of document.querySelectorAll('[data-set="theme"]')) b.addEventListener('click', () => { V.theme = b.dataset.value; send({ theme: V.theme }); syncSwitches(); save(); });
for (const b of document.querySelectorAll('[data-view]')) b.addEventListener('click', () => { ui.view = +b.dataset.view; syncSwitches(); fit(); save(); });
for (const g of document.querySelectorAll('.tu-seg')) g.addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
  const bs = [...g.querySelectorAll('button')], i = bs.indexOf(document.activeElement);
  const n = bs[(i + d + bs.length) % bs.length]; n.click(); n.focus(); e.preventDefault();
});

// panel: drag the left edge to resize, double click for the default, the top bar button hides it
const edge = $('#edge'), toggle = $('#panel-toggle');
function applyPanel() {
  const max = Math.max(260, Math.min(900, innerWidth * 0.7));
  ui.panelW = clamp(ui.panelW, 260, max);
  tu.style.setProperty('--panel-w', ui.panelW + 'px');
  tu.classList.toggle('is-collapsed', ui.collapsed); document.documentElement.classList.remove('tu-shut');
  toggle.setAttribute('aria-expanded', String(!ui.collapsed));
  toggle.setAttribute('aria-label', ui.collapsed ? 'Show controls' : 'Hide controls');
  toggle.title = toggle.getAttribute('aria-label');
  edge.setAttribute('aria-valuenow', String(Math.round(ui.panelW)));
  tu.style.setProperty('--bar-top', $('.tu-bar').getBoundingClientRect().height + 'px');
  fit();
}
toggle.addEventListener('click', () => { ui.collapsed = !ui.collapsed; applyPanel(); save(); });
edge.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  edge.setPointerCapture(e.pointerId); tu.classList.add('is-resizing'); e.preventDefault();
});
edge.addEventListener('pointermove', (e) => {
  if (!tu.classList.contains('is-resizing')) return;
  ui.panelW = innerWidth - e.clientX; applyPanel();
});
const endResize = () => { if (tu.classList.contains('is-resizing')) { tu.classList.remove('is-resizing'); save(); } };
edge.addEventListener('pointerup', endResize); edge.addEventListener('pointercancel', endResize);
edge.addEventListener('dblclick', () => { ui.panelW = PANEL_W; applyPanel(); save(); });
edge.addEventListener('keydown', (e) => {
  const d = { ArrowLeft: 16, ArrowRight: -16 }[e.key]; if (!d) return;
  ui.panelW += e.shiftKey ? d * 4 : d; applyPanel(); save(); e.preventDefault();
});
addEventListener('resize', applyPanel);

// controls
const rows = new Map();
const svg = (d, vb = '0 0 12 12') => `<svg viewBox="${vb}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const fmt = (c, v) => Number(v).toFixed(c.dp);

function set(key, value, { echo = true, from = '' } = {}) {
  const c = rows.get(key)?.c;
  if (c && c.kind === 'range') value = round(clamp(value, c.min, c.max));
  if (V[key] === value) return;
  V[key] = value;
  rows.get(key)?.show(from);
  if (key === 'leave') rows.get('back')?.show();
  send({ [key]: value }); save();
}

function rangeRow(c) {
  const row = document.createElement('div'); row.className = 'tu-row';
  const id = 'c-' + c.key;
  row.innerHTML = `<div class="tu-row__head">
      <label class="tu-row__label" for="${id}-num" title="${c.hint || c.label}">${c.label}</label>
      <button type="button" class="tu-reset" title="Back to ${fmt(c, DEFAULTS[c.key])}" aria-label="Reset ${c.label}">${svg('M2.5 6a3.5 3.5 0 1 0 1-2.5M2.5 1.5v2.2h2.2')}</button>
      <span class="tu-num"><input id="${id}-num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">${c.unit ? `<span class="tu-num__unit">${c.unit}</span>` : ''}</span>
    </div>${c.hint ? `<span class="tu-row__why">${c.hint}</span>` : ''}
    <div class="tu-slider" role="slider" tabindex="0" aria-label="${c.label}" aria-valuemin="${c.min}" aria-valuemax="${c.max}">
      <span class="tu-slider__fill"></span><span class="tu-slider__tick"></span><span class="tu-slider__thumb"></span>
    </div>`;
  const slider = row.querySelector('.tu-slider'), fill = row.querySelector('.tu-slider__fill'), thumb = row.querySelector('.tu-slider__thumb');
  const tick = row.querySelector('.tu-slider__tick'), num = row.querySelector('input'), numBox = row.querySelector('.tu-num');
  const why = row.querySelector('.tu-row__why');
  const span = c.max - c.min, pct = (v) => ((v - c.min) / span) * 100;
  tick.style.left = pct(DEFAULTS[c.key]) + '%';
  const show = (from) => {
    const v = V[c.key], p = pct(v) + '%';
    thumb.style.left = p; fill.style.width = p;
    if (from !== 'num' || document.activeElement !== num) num.value = fmt(c, v);
    slider.setAttribute('aria-valuenow', String(v)); slider.setAttribute('aria-valuetext', fmt(c, v) + (c.unit ? ' ' + c.unit : ''));
    row.classList.toggle('is-changed', Math.abs(v - DEFAULTS[c.key]) > 1e-9);
    if (c.when) {
      const on = c.when(V); row.classList.toggle('is-off', !on);
      if (why) why.textContent = on ? c.hint : c.off;
    }
  };
  // slider: the value is where the pointer is; Shift drags ten times finer from the grab point
  let drag = null;
  const at = (x) => { const r = slider.getBoundingClientRect(); return c.min + clamp((x - r.left) / r.width, 0, 1) * span; };
  slider.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    slider.setPointerCapture(e.pointerId); slider.classList.add('is-dragging'); slider.focus();
    drag = { x: e.clientX, v: V[c.key], w: slider.getBoundingClientRect().width };
    if (!e.shiftKey) set(c.key, at(e.clientX)), drag.v = V[c.key], drag.x = e.clientX;
    e.preventDefault();
  });
  slider.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (e.shiftKey) set(c.key, drag.v + ((e.clientX - drag.x) / drag.w) * span * 0.1);
    else { set(c.key, at(e.clientX)); drag.v = V[c.key]; drag.x = e.clientX; }
  });
  const end = () => { drag = null; slider.classList.remove('is-dragging'); };
  slider.addEventListener('pointerup', end); slider.addEventListener('pointercancel', end);
  slider.addEventListener('keydown', (e) => {
    const small = span / 200, big = span / 20;
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) set(c.key, V[c.key] + d * (e.shiftKey ? big : small));
    else if (e.key === 'Home') set(c.key, c.min);
    else if (e.key === 'End') set(c.key, c.max);
    else return;
    e.preventDefault();
  });
  // number field: drag sideways to scrub (Shift finer), click to type, Enter keeps, Escape cancels
  let scrub = null;
  numBox.addEventListener('pointerdown', (e) => {
    if (document.activeElement === num || e.button !== 0) return;
    numBox.setPointerCapture(e.pointerId); scrub = { x: e.clientX, v: V[c.key], moved: false }; e.preventDefault();
  });
  numBox.addEventListener('pointermove', (e) => {
    if (!scrub) return;
    const dx = e.clientX - scrub.x;
    if (!scrub.moved && Math.abs(dx) < 3) return;
    scrub.moved = true;
    set(c.key, scrub.v + dx * (span / 300) * (e.shiftKey ? 0.1 : 1));
  });
  const endScrub = () => { if (!scrub) return; const m = scrub.moved; scrub = null; if (!m) { num.focus(); num.select(); } };
  numBox.addEventListener('pointerup', endScrub); numBox.addEventListener('pointercancel', () => { scrub = null; });
  // only a value he typed is applied, so leaving the field never rounds the value to what it shows
  let typed = false;
  num.addEventListener('input', () => { typed = true; });
  const commit = () => {
    if (typed) { const v = parseFloat(String(num.value).replace(',', '.')); if (Number.isFinite(v)) set(c.key, v, { from: 'num' }); }
    typed = false; num.value = fmt(c, V[c.key]);
  };
  num.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { commit(); num.blur(); }
    else if (e.key === 'Escape') { typed = false; num.value = fmt(c, V[c.key]); num.blur(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      set(c.key, V[c.key] + (e.key === 'ArrowUp' ? 1 : -1) * (span / 100) * (e.shiftKey ? 10 : 1)); num.value = fmt(c, V[c.key]); e.preventDefault();
    } else return;
  });
  num.addEventListener('blur', commit);
  const reset = () => set(c.key, DEFAULTS[c.key]);
  row.querySelector('.tu-reset').addEventListener('click', reset);
  row.querySelector('.tu-row__label').addEventListener('dblclick', reset);
  rows.set(c.key, { c, show });
  return row;
}

function optionsRow(c) {
  const row = document.createElement('div'); row.className = 'tu-row';
  row.innerHTML = `<div class="tu-row__head"><span class="tu-row__label" id="l-${c.key}">${c.label}</span></div>
    <div class="tu-opts" role="radiogroup" aria-labelledby="l-${c.key}">${c.options.map(([v, t]) => `<button type="button" role="radio" data-v="${v}">${t}</button>`).join('')}</div>`;
  const bs = [...row.querySelectorAll('button')];
  bs.forEach((b) => b.addEventListener('click', () => set(c.key, b.dataset.v)));
  row.querySelector('.tu-opts').addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    const i = bs.findIndex((b) => b.dataset.v === V[c.key]), n = bs[(i + d + bs.length) % bs.length];
    n.click(); n.focus(); e.preventDefault();
  });
  rows.set(c.key, { c, show: () => bs.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.v === V[c.key]))) });
  return row;
}

const host = $('#controls');
for (const g of GROUPS) {
  const sec = document.createElement('section'); sec.className = 'tu-group';
  const open = !ui.shut.includes(g.id);
  sec.innerHTML = `<button type="button" class="tu-group__head" aria-expanded="${open}" aria-controls="g-${g.id}">${svg('M2 4l4 4 4-4', '0 0 12 12')}${g.title}</button>
    <div class="tu-group__body" id="g-${g.id}"${open ? '' : ' hidden'}>${g.note ? `<p class="tu-group__note">${g.note}</p>` : ''}</div>`;
  const body = sec.querySelector('.tu-group__body'), head = sec.querySelector('.tu-group__head');
  for (const c of g.rows) body.append(c.kind === 'range' ? rangeRow(c) : optionsRow(c));
  head.addEventListener('click', () => {
    const now = head.getAttribute('aria-expanded') !== 'true';
    head.setAttribute('aria-expanded', String(now)); body.hidden = !now;
    ui.shut = now ? ui.shut.filter((x) => x !== g.id) : [...ui.shut, g.id]; save();
  });
  host.append(sec);
}
for (const { show } of rows.values()) show();

// copy the values (only the ones moved from the start, plus the version) for pasting back into the chat
const toast = $('#toast');
function say(t) { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('is-on'), 1800); }
$('#copy').addEventListener('click', async () => {
  const out = {};
  for (const k in V) if (V[k] !== DEFAULTS[k] || k === 'theme') out[k] = V[k];
  const text = JSON.stringify(out, null, 2);
  try { await navigator.clipboard.writeText(text); }
  catch {
    const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select();
    document.execCommand('copy'); t.remove();
  }
  say('Values copied');
});

syncSwitches(); applyPanel();
window.__tuner = { V, ui, set };
