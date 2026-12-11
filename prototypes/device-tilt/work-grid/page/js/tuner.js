// Tuner for the work grid with the 3D devices, built on the tool-defaults starter (tool.css and tool.js):
// Tool.store autosaves, Tool.shell hides the right panel to its rail and lets the grip drag it wider, Tool.tabs
// remembers the open tab, Tool.send hands the values back. The page runs in a frame at a real width (grid.html).
// Sliders and fields are continuous: a value is wherever the pointer puts it, never snapped to steps.
(function () {
  const { DEFAULTS, KEY } = globalThis.WG3D;
  const $ = (s, r = document) => r.querySelector(s);
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const round = (v) => Math.round(v * 10000) / 10000;

  // min, max, decimals shown, unit, plain hint
  const R = (key, label, min, max, dp, unit = '', hint = '') => ({ key, label, min, max, dp, unit, hint, kind: 'range' });
  const O = (key, label, options) => ({ key, label, options, kind: 'options' });
  const GROUPS = [
    { title: 'Size', note: 'At 1 the longer side of each device matches the grey square. Bigger grows upward; the gap to the tags below stays.', rows: [
      R('size', 'Both', 0.4, 2, 2, '×'),
      R('lapSize', 'Laptop', 0.4, 2, 2, '×'),
      R('phoneSize', 'Phone', 0.4, 2, 2, '×'),
      O('square', 'Grey square behind', [['off', 'Hidden'], ['on', 'Shown']]),
    ] },
    { title: 'Spacing', note: 'Measuring the gaps…', live: 'gaps', rows: [
      R('sqSize', 'Square size', 0.5, 1.6, 2, '×', 'The devices scale with it'),
      R('sqY', 'Square up or down', -80, 80, 0, 'px', 'Plus moves it down: more space above, less below'),
      R('sit', 'Device in square', 0, 100, 0, '%', '0 sits on the bottom edge, 50 is centred. A device bigger than the square stays on the bottom edge'),
    ] },
    { title: 'Resting pose', note: 'Or drag a device in the preview. Hold Shift while dragging to lean it.', rows: [
      R('lapOpen', 'Laptop lid', 0, 180, 1, '°', '0 is closed, 90 stands straight up, 180 lies flat open'),
      R('lapTurn', 'Laptop turn', -180, 180, 1, '°'),
      R('lapTip', 'Laptop tip', -70, 70, 1, '°', 'Tips it toward you'),
      R('lapLean', 'Laptop lean', -60, 60, 1, '°'),
      R('phoneTurn', 'Phone turn', -180, 180, 1, '°'),
      R('phoneTip', 'Phone tip', -70, 70, 1, '°', 'Tips it toward you'),
      R('phoneLean', 'Phone lean', -60, 60, 1, '°'),
    ] },
    { title: 'Hover', rows: [
      R('side', 'Turn sideways', 0, 45, 1, '°', 'How far it turns toward the pointer'),
      R('updown', 'Turn up and down', 0, 30, 1, '°'),
      R('follow', 'Follow speed', 0.02, 0.3, 3, '', 'Lower trails behind the pointer longer'),
      R('lift', 'Grow on hover', 1, 1.15, 3, '×'),
      O('leave', 'When the pointer leaves', [['back', 'Drifts back'], ['stay', 'Stays put']]),
      { ...R('back', 'Drift back speed', 0.005, 0.1, 3, '', 'Lower drifts back more slowly'), when: (v) => v.leave === 'back', off: 'Only used when it drifts back' },
    ] },
    { title: 'Light and camera', rows: [
      R('camHeight', 'Camera height', 0, 35, 1, '°', 'How far above the device we look from'),
      R('shine', 'Shine', 0, 1, 2, '', '0 is fully matte'),
      R('light', 'Light', 0.2, 2.5, 2, '×'),
      R('screen', 'Screen', 0.4, 1, 2, '×', 'Screen brightness'),
    ] },
  ];
  const VIEWS = { 0: 'Fit', 1440: 'Desktop', 1000: 'Tablet', 390: 'Phone' }; // 0: the preview takes the stage's own width, live
  const PANEL_W = 360;

  // state: Tool.store saves on every change (localStorage, KEY) and shows Saved in the top bar
  const st = Tool.store(KEY, { values: {}, view: 0, notes: '' });
  // the preview opens on Fit, the real page at the room it has (his call, 11 Dec); once for anyone saved on a width
  if (st.get().viewV !== 2) st.set({ view: 0, viewV: 2 });
  const V = { ...DEFAULTS };
  for (const k in st.get().values) if (k in DEFAULTS && typeof st.get().values[k] === typeof DEFAULTS[k]) V[k] = st.get().values[k];
  let saveT = 0;
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => st.set({ values: { ...V } }), 120); };

  // the preview frame: the grid at a real width, scaled down to fit the stage
  const frame = $('#frame'), box = $('#frameBox'), wrap = $('.stage > .wrap');
  const TO = location.origin === 'null' ? '*' : location.origin;
  let pageH = 900, q = null;
  function send(values) {
    q = { ...(q || {}), ...values };
    requestAnimationFrame(() => { if (!q) return; frame.contentWindow?.postMessage({ type: 'wg3d:set', values: q }, TO); q = null; });
  }
  frame.addEventListener('load', () => send(V));
  addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow || !e.data) return;
    if (e.data.type === 'wg3d:height') { pageH = e.data.h; fit(); }
    if (e.data.type === 'wg3d:gaps') {
      const g = e.data.gaps, el = document.getElementById('live-gaps'), say = (n, x) => x ? `${n}: ${x.above} px above, ${x.below} px below` : '';
      if (el) el.textContent = [say('Laptop', g.laptop), say('Phone', g.phone)].filter(Boolean).join('. ') + ` (${VIEWS[st.get().view] || 'this'} width, at rest)`;
    }
    if (e.data.type === 'wg3d:pose') for (const [k, v] of Object.entries(e.data.values)) set(k, v);
  });
  function fit() {
    const cs = getComputedStyle(wrap), room = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const v = +st.get().view, w = v === 0 ? Math.max(320, Math.floor(room)) : v, s = Math.min(1, room / w), h = Math.max(pageH, 560);
    frame.style.width = w + 'px'; frame.style.height = h + 'px'; frame.style.transform = `scale(${s})`;
    box.style.width = Math.round(w * s) + 'px'; box.style.height = Math.round(h * s) + 'px';
    $('#what').textContent = `${VIEWS[v]}, ${w} px wide` + (s < 0.999 ? `, shown at ${Math.round(s * 100)}%` : v === 0 ? ', follows the window' : '');
  }
  new ResizeObserver(fit).observe(wrap);

  // top bar: Light or Dark, preview width
  function syncTop() {
    document.querySelectorAll('[data-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === V.theme)));
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.view === +st.get().view)));
  }
  document.querySelectorAll('[data-theme]').forEach((b) => b.addEventListener('click', () => set('theme', b.dataset.theme)));
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { st.set({ view: +b.dataset.view }); syncTop(); fit(); }));

  // controls
  const rows = new Map();
  const fmt = (c, v) => Number(v).toFixed(c.dp);
  function set(key, value, from = '') {
    const c = rows.get(key)?.c;
    if (c && c.kind === 'range') value = round(clamp(value, c.min, c.max));
    if (V[key] === value) return;
    V[key] = value;
    rows.get(key)?.show(from);
    if (key === 'leave') rows.get('back')?.show();
    if (key === 'theme') syncTop();
    send({ [key]: value }); save();
  }
  const resetIcon = '<svg class="i" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 10a5.5 5.5 0 1 0 1.6-3.9M4.5 3.5v3h3"/></svg>';

  function rangeRow(c) {
    const el = document.createElement('div'); el.className = 'ctl wide num';
    const id = 'f-' + c.key;
    el.innerHTML = `<div class="line"><label class="nf"><span class="nl" title="Drag sideways to change, Shift for finer">${c.label}</span><input id="${id}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">${c.unit ? `<span class="u">${c.unit}</span>` : ''}<button class="ib reset" type="button" aria-label="Reset ${c.label}" title="Back to ${fmt(c, DEFAULTS[c.key])}">${resetIcon}</button></label></div>
      <div class="sl" role="slider" tabindex="0" aria-label="${c.label}" aria-valuemin="${c.min}" aria-valuemax="${c.max}"><span class="fill"></span><span class="tick"></span><span class="thumb"></span></div>
      ${c.hint || c.off ? `<p class="hint">${c.hint}</p>` : ''}`;
    const sl = el.querySelector('.sl'), fill = el.querySelector('.fill'), thumb = el.querySelector('.thumb'), tick = el.querySelector('.tick');
    const inp = el.querySelector('input'), lab = el.querySelector('.nl'), hint = el.querySelector('.hint');
    const span = c.max - c.min, pct = (v) => ((v - c.min) / span) * 100;
    tick.style.left = pct(DEFAULTS[c.key]) + '%';
    const show = (from) => {
      const v = V[c.key], p = pct(v) + '%';
      thumb.style.left = p; fill.style.width = p;
      if (from !== 'typed' || document.activeElement !== inp) inp.value = fmt(c, v);
      sl.setAttribute('aria-valuenow', String(v)); sl.setAttribute('aria-valuetext', fmt(c, v) + (c.unit ? ' ' + c.unit : ''));
      el.classList.toggle('changed', Math.abs(v - DEFAULTS[c.key]) > 1e-9);
      if (c.when) { const on = c.when(V); el.classList.toggle('off', !on); if (hint) hint.textContent = on ? c.hint : c.off; }
    };
    // slider: the value is where the pointer is; Shift drags ten times finer from the grab point
    let drag = null;
    const at = (x) => { const r = sl.getBoundingClientRect(); return c.min + clamp((x - r.left) / r.width, 0, 1) * span; };
    sl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      sl.setPointerCapture(e.pointerId); sl.focus(); e.preventDefault();
      drag = { x: e.clientX, v: V[c.key], w: sl.getBoundingClientRect().width };
      if (!e.shiftKey) { set(c.key, at(e.clientX)); drag.v = V[c.key]; }
    });
    sl.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (e.shiftKey) set(c.key, drag.v + ((e.clientX - drag.x) / drag.w) * span * 0.1);
      else { set(c.key, at(e.clientX)); drag.v = V[c.key]; drag.x = e.clientX; }
    });
    const end = () => { drag = null; };
    sl.addEventListener('pointerup', end); sl.addEventListener('pointercancel', end);
    sl.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) set(c.key, V[c.key] + d * span * (e.shiftKey ? 0.05 : 0.005));
      else if (e.key === 'Home') set(c.key, c.min);
      else if (e.key === 'End') set(c.key, c.max);
      else return;
      e.preventDefault();
    });
    // the field's label scrubs, as in the starter, but continuously: Shift for ten times finer
    let scrub = null;
    lab.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault(); lab.setPointerCapture(e.pointerId); scrub = { x: e.clientX, v: V[c.key] };
    });
    lab.addEventListener('pointermove', (e) => { if (scrub) set(c.key, scrub.v + (e.clientX - scrub.x) * (span / 300) * (e.shiftKey ? 0.1 : 1)); });
    const endScrub = () => { scrub = null; };
    lab.addEventListener('pointerup', endScrub); lab.addEventListener('pointercancel', endScrub);
    // typing: only a value he typed is applied, so leaving the field never rounds the value to what it shows
    let typed = false;
    inp.addEventListener('input', () => { typed = true; });
    const commit = () => {
      if (typed) { const v = parseFloat(String(inp.value).replace(',', '.')); if (Number.isFinite(v)) set(c.key, v, 'typed'); }
      typed = false; inp.value = fmt(c, V[c.key]);
    };
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { commit(); inp.blur(); }
      else if (e.key === 'Escape') { typed = false; inp.value = fmt(c, V[c.key]); inp.blur(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        set(c.key, V[c.key] + (e.key === 'ArrowUp' ? 1 : -1) * span * (e.shiftKey ? 0.1 : 0.01)); inp.value = fmt(c, V[c.key]); e.preventDefault();
      }
    });
    inp.addEventListener('blur', commit);
    el.querySelector('.reset').addEventListener('click', () => set(c.key, DEFAULTS[c.key]));
    rows.set(c.key, { c, show });
    return el;
  }

  function optionsRow(c) {
    const el = document.createElement('div'); el.className = 'ctl wide';
    el.innerHTML = `<span class="label" style="padding:0;margin:0">${c.label}</span>
      <div class="seg" role="group" aria-label="${c.label}">${c.options.map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`).join('')}</div>`;
    const bs = [...el.querySelectorAll('button')];
    bs.forEach((b) => b.addEventListener('click', () => set(c.key, b.dataset.v)));
    rows.set(c.key, { c, show: () => bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === V[c.key]))) });
    return el;
  }

  const pane = $('#paneDevices');
  const chevron = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8l5 5 5-5"/></svg>';
  const shut = st.get().shut || [];
  for (const g of GROUPS) {
    const d = document.createElement('details'); d.className = 'group'; d.open = !shut.includes(g.title);
    d.innerHTML = `<summary>${g.title} ${chevron}</summary>${g.note ? `<p class="hint note"${g.live ? ` id="live-${g.live}" aria-live="polite"` : ''}>${g.note}</p>` : ''}<div class="fields"></div>`;
    const fields = d.querySelector('.fields');
    for (const c of g.rows) fields.append(c.kind === 'range' ? rangeRow(c) : optionsRow(c));
    d.addEventListener('toggle', () => {
      const s = new Set(st.get().shut || []); d.open ? s.delete(g.title) : s.add(g.title); st.set({ shut: [...s] });
    });
    pane.append(d);
  }
  for (const { show } of rows.values()) show();

  // notes go back with the values
  const notes = $('#notes'); notes.value = st.get().notes || '';
  notes.addEventListener('input', () => st.set({ notes: notes.value }));

  // Send back: the values moved from the start, in plain words, plus his notes
  $('#sendBtn').addEventListener('click', () => {
    const all = GROUPS.flatMap((g) => g.rows.map((c) => ({ ...c, group: g.title })));
    const lines = [`Version: ${V.theme === 'dark' ? 'Dark' : 'Light'}`];
    for (const c of all) {
      if (V[c.key] === DEFAULTS[c.key]) continue;
      const v = c.kind === 'range' ? fmt(c, V[c.key]) + (c.unit === '°' ? '°' : c.unit ? ' ' + c.unit : '') : c.options.find((o) => o[0] === V[c.key])[1];
      lines.push(`${c.group}, ${c.label}: ${v}`);
    }
    if (lines.length === 1) lines.push('Nothing moved from the starting values yet.');
    if (st.get().notes) lines.push('', 'Notes: ' + st.get().notes);
    Tool.send('Send back to the chat', lines.join('\n'));
  });

  // the starter's shell and tabs; a double click on the grip puts the panel back to its default width
  Tool.shell(st); Tool.tabs(st);
  const grip = $('[data-grip]'), panel = $('[data-part=panel]');
  grip.addEventListener('dblclick', () => { panel.style.width = PANEL_W + 'px'; st.set({ panelW: PANEL_W }); });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-collapse], [data-open]')) requestAnimationFrame(fit); });
  syncTop(); fit();
  window.__tuner = { V, st, set };
})();
