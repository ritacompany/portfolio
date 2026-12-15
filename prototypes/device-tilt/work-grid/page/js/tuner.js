// Tuner for the work grid with the 3D devices, built on the tool-defaults starter (tool.css and tool.js):
// Tool.store autosaves, Tool.shell hides the right panel to its rail and lets the grip drag it wider, Tool.tabs
// remembers the open tab, Tool.send hands the values back. The page runs in a frame at a real width (grid.html).
// Sliders and fields are continuous: a value is wherever the pointer puts it, never snapped to steps.
(function () {
  const { DEFAULTS, KEY, SCREENS } = globalThis.WG3D;
  const $ = (s, r = document) => r.querySelector(s);
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const round = (v) => Math.round(v * 10000) / 10000;

  // min, max, decimals shown, unit, plain hint
  const R = (key, label, min, max, dp, unit = '', hint = '') => ({ key, label, min, max, dp, unit, hint, kind: 'range' });
  const O = (key, label, options) => ({ key, label, options, kind: 'options' });
  const C = (key, label, hint = '') => ({ key, label, hint, kind: 'colour' });
  const P = (key, label, start) => ({ key, label, start, kind: 'picture' });
  // The panel's tabs (his ask, 11 Dec): the laptop and the phone each have their own tab, what they share (size of
  // both, the square, spacing, hover, light, and the preview's version and width) is in Shared. No top bar.
  const HTML = (html) => ({ kind: 'html', html });
  const TABS = [
    { tab: 'Laptop', pane: 'paneLaptop', groups: [
      { title: 'Size and position', rows: [
        R('lapSize', 'Size', 0.4, 2, 2, '×', 'At 1 its longer side matches the grey square. Bigger grows upward'),
        R('lapY', 'Height', -60, 120, 0, 'px', 'Moves only the laptop. Plus raises it'),
      ] },
      { title: 'Resting pose', note: 'Or drag the laptop in the preview. Hold Shift while dragging to lean it.', rows: [
        R('lapOpen', 'Lid', 0, 180, 1, '°', '0 is closed, 90 stands straight up, 180 lies flat open'),
        R('lapTurn', 'Turn', -180, 180, 1, '°'),
        R('lapTip', 'Tip', -70, 70, 1, '°', 'Tips it toward you'),
        R('lapLean', 'Lean', -60, 60, 1, '°'),
      ] },
      { title: 'Hover', note: 'What the laptop does when its card is hovered. Turns and grows or follows the pointer, and the timing, are set in Shared.', rows: [
        R('lapLift', 'Zoom on hover', 0.8, 1.8, 3, '×', 'How much it grows when the card is hovered. Under 1 it shrinks'),
        R('lapGrow', 'Grow from', 0, 100, 0, '%', '0 keeps the bottom where it is and grows upward, 50 grows from the middle, 100 keeps the top and grows down'),
        R('lapRise', 'Rise on hover', -120, 120, 0, 'px', 'Moves it up while hovered. Minus moves it down'),
        R('lapShift', 'Move sideways on hover', -120, 120, 0, 'px', 'Plus moves it right while hovered'),
        R('lapSide', 'Turn sideways', -45, 45, 1, '°', 'How far it turns when the card is hovered'),
        { ...R('lapUpdown', 'Turn up and down', 0, 30, 1, '°'), when: (v) => v.hoverMode === 'follow', off: 'Only used when it follows the pointer' },
        R('lapHoverTip', 'Tip on hover', -40, 40, 1, '°', 'Extra tip toward you while hovered'),
        R('lapHoverLean', 'Lean on hover', -40, 40, 1, '°', 'Extra lean while hovered'),
        R('lapHoverLid', 'Lid on hover', -90, 90, 1, '°', 'Opens the lid further while hovered. Minus closes it'),
      ] },
      { title: 'Case and screen', note: 'A picture is cropped to the screen\'s shape, never stretched. Pictures stay in this browser.', rows: [
        C('lapCase', 'Case', 'The model\'s own space black is #3e3b3f'),
        P('laptop', 'Screen', 'Starts on your green Mondai mark'),
      ] },
    ] },
    { tab: 'Phone', pane: 'panePhone', groups: [
      { title: 'Size and position', rows: [
        R('phoneSize', 'Size', 0.4, 2, 2, '×', 'At 1 its longer side matches the grey square. Bigger grows upward'),
        R('phoneY', 'Height', -60, 120, 0, 'px', 'Moves only the phone. Plus raises it'),
      ] },
      { title: 'Resting pose', note: 'Or drag the phone in the preview. Hold Shift while dragging to lean it.', rows: [
        R('phoneTurn', 'Turn', -180, 180, 1, '°'),
        R('phoneTip', 'Tip', -70, 70, 1, '°', 'Tips it toward you'),
        R('phoneLean', 'Lean', -60, 60, 1, '°'),
      ] },
      { title: 'Hover', note: 'What the phone does when its card is hovered. Turns and grows or follows the pointer, and the timing, are set in Shared.', rows: [
        R('phoneLift', 'Zoom on hover', 0.8, 1.8, 3, '×', 'How much it grows when the card is hovered. Under 1 it shrinks'),
        R('phoneGrow', 'Grow from', 0, 100, 0, '%', '0 keeps the bottom where it is and grows upward, 50 grows from the middle, 100 keeps the top and grows down'),
        R('phoneRise', 'Rise on hover', -120, 120, 0, 'px', 'Moves it up while hovered. Minus moves it down'),
        R('phoneShift', 'Move sideways on hover', -120, 120, 0, 'px', 'Plus moves it right while hovered'),
        R('phoneSide', 'Turn sideways', -45, 45, 1, '°', 'How far it turns when the card is hovered'),
        { ...R('phoneUpdown', 'Turn up and down', 0, 30, 1, '°'), when: (v) => v.hoverMode === 'follow', off: 'Only used when it follows the pointer' },
        R('phoneHoverTip', 'Tip on hover', -40, 40, 1, '°', 'Extra tip toward you while hovered'),
        R('phoneHoverLean', 'Lean on hover', -40, 40, 1, '°', 'Extra lean while hovered'),
      ] },
      { title: 'Case and screen', note: 'A picture is cropped to the screen\'s shape, never stretched. Pictures stay in this browser.', rows: [
        C('phoneCase', 'Case', 'Tints the sides and back; the black bezel stays. The model\'s own aluminium is #cdcdcd'),
        P('phone', 'Screen', 'Starts on the Haven welcome screen'),
      ] },
    ] },
    { tab: 'Layout', pane: 'paneLayout', groups: [
      { title: 'Cards', note: 'In Figma pixels at 1440. Everything scales with the window, as the page does.', rows: [
        R('cardH', 'Card height', 300, 800, 0, 'px', 'The card is 480 wide at 1440. The frame has 507'),
        R('padX', 'Padding sides', 0, 120, 0, 'px'),
        R('padY', 'Padding top and bottom', 0, 120, 0, 'px'),
        R('kindGap', 'Gap between heading lines', 0, 40, 0, 'px', 'Between the company and the case study line'),
        R('arrow', 'Arrow size', 6, 40, 0, 'px'),
        R('tagGap', 'Gap between tags', 0, 40, 0, 'px', 'Either side of each bar'),
        R('tagsUp', 'Tags up from the bottom', -40, 160, 0, 'px', 'Plus lifts the tag row off the bottom padding'),
        R('sqRound', 'Square corners', 0, 94, 0, 'px', 'The grey square on Design system, and behind the devices when shown'),
      ] },
      { title: 'Title and section', rows: [
        R('titleY', 'Title padding top and bottom', 0, 120, 0, 'px'),
        R('titleX', 'Title padding sides', 0, 160, 0, 'px'),
        R('secTop', 'Space above', 0, 320, 1, 'px', 'Above the title line'),
        R('secBottom', 'Space below', 0, 320, 1, 'px', 'Under the cards'),
        R('rule', 'Hairlines', 0, 4, 1, 'px', '0 hides them'),
      ] },
    ] },
    { tab: 'Shared', pane: 'paneShared', groups: [
      { title: 'Size', note: 'Scales both devices together, on top of each one\'s own size.', rows: [
        R('size', 'Both devices', 0.4, 2, 2, '×'),
        O('square', 'Grey square behind', [['off', 'Hidden'], ['on', 'Shown']]),
      ] },
      { title: 'Spacing', note: 'Measuring the gaps…', live: 'gaps', rows: [
        R('sqSize', 'Square size', 0.5, 1.6, 2, '×', 'The devices scale with it'),
        R('sqY', 'Square up or down', -80, 80, 0, 'px', 'Plus moves it down: more space above, less below'),
        R('sit', 'Device in square', 0, 100, 0, '%', '0 sits on the bottom edge, 50 is centred. A device bigger than the square stays on the bottom edge'),
      ] },
      { title: 'Hover', note: 'Zoom and turn are set for each device in its own tab. The timing is one for everything.', rows: [
        R('fade', 'Hover timing', 0, 1500, 0, 'ms', 'How long the card takes to turn and the devices take to move, in and out'),
        O('hoverMode', 'On hover', [['pose', 'Turns and grows'], ['follow', 'Follows the pointer']]),
        { ...O('leave', 'When the pointer leaves', [['back', 'Drifts back'], ['stay', 'Stays put']]), when: (v) => v.hoverMode === 'follow' },
      ] },
      { title: 'Light and camera', rows: [
        R('camHeight', 'Camera height', 0, 35, 1, '°', 'How far above the device we look from'),
        R('shine', 'Shine', 0, 1, 2, '', '0 is fully matte'),
        R('light', 'Light', 0.2, 2.5, 2, '×'),
        R('screen', 'Screen', 0.4, 1, 2, '×', 'Screen brightness'),
      ] },
      { title: 'Preview', shut: true, rows: [
        HTML(`<div class="ctl wide"><span class="label" style="padding:0;margin:0">Version</span><div class="seg" role="group" aria-label="Version"><button type="button" data-theme="dark" aria-pressed="true">Dark</button><button type="button" data-theme="light" aria-pressed="false">Light</button></div></div>`),
        HTML(`<div class="ctl wide"><span class="label" style="padding:0;margin:0">Width</span><div class="seg" role="group" aria-label="Preview width"><button type="button" data-view="0" aria-pressed="true" title="The preview takes the room it has">Fit</button><button type="button" data-view="1440" aria-pressed="false">Desktop</button><button type="button" data-view="1000" aria-pressed="false">Tablet</button><button type="button" data-view="390" aria-pressed="false">Phone</button></div><p class="hint" id="what"></p></div>`),
      ] },
    ] },
  ];
  const GROUPS = TABS.flatMap((t) => t.groups.map((g) => ({ ...g, tab: t.tab, pane: t.pane })));
  const VIEWS = { 0: 'Fit', 1440: 'Desktop', 1000: 'Tablet', 390: 'Phone' }; // 0: the preview takes the stage's own width, live
  const PANEL_W = 360;

  // state: Tool.store saves on every change (localStorage, KEY) and shows Saved in the top bar
  const st = Tool.store(KEY, { values: {}, view: 0, notes: '' });
  // the preview opens on Fit, the real page at the room it has (his call, 11 Dec); once for anyone saved on a width
  if (st.get().viewV !== 2) st.set({ view: 0, viewV: 2 });
  // hover used to be one set for both devices: carry his saved values into each device's own, once
  { const old = st.get().values || {}, cap = { side: 'Side', updown: 'Updown', follow: 'Follow', lift: 'Lift', back: 'Back' };
    if ('side' in old && !('lapSide' in old)) { const v = { ...old }; for (const [k, K] of Object.entries(cap)) if (k in old) { v['lap' + K] = old[k]; v['phone' + K] = old[k]; delete v[k]; } st.set({ values: v }); } }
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
  frame.addEventListener('load', () => { send(V); for (const [k, v] of Object.entries(pics)) if (v) sendPic(k, v.blob); });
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
    const what = $('#what'); if (what) what.textContent = `${VIEWS[v]}, ${w} px wide` + (s < 0.999 ? `, shown at ${Math.round(s * 100)}%` : v === 0 ? ', follows the window' : '');
  }
  new ResizeObserver(fit).observe(wrap);

  // Preview group: Light or Dark, preview width
  function syncTop() {
    document.querySelectorAll('[data-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === V.theme)));
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.view === +st.get().view)));
  }
  // the version and width buttons live in the Shared tab's Preview group, built below: listen on the page
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-theme]'), w = e.target.closest('[data-view]');
    if (t) set('theme', t.dataset.theme);
    if (w) { st.set({ view: +w.dataset.view }); syncTop(); fit(); }
  });

  // controls
  const rows = new Map();
  const fmt = (c, v) => Number(v).toFixed(c.dp);
  function set(key, value, from = '') {
    const c = rows.get(key)?.c;
    if (c && c.kind === 'range') value = round(clamp(value, c.min, c.max));
    if (V[key] === value) return;
    V[key] = value;
    rows.get(key)?.show(from);
    if (key === 'leave' || key === 'hoverMode') for (const r of rows.values()) if (r.c.when) r.show();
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

  // case colour: the starter's colour field (swatch plus hex), with a reset inside it like the number fields
  const HEX = /^#[0-9a-f]{6}$/i;
  function colourRow(c) {
    const el = document.createElement('div'); el.className = 'ctl wide num';
    el.innerHTML = `<label class="cf"><span class="nl">${c.label}</span><input type="color" aria-label="${c.label} colour"><input type="text" aria-label="${c.label} hex" maxlength="7" spellcheck="false" autocomplete="off"><button class="ib reset" type="button" aria-label="Reset ${c.label}" title="Back to the starting colour">${resetIcon}</button></label>${c.hint ? `<p class="hint">${c.hint}</p>` : ''}`;
    const sw = el.querySelector('input[type=color]'), hex = el.querySelector('input[type=text]');
    const show = () => { sw.value = V[c.key]; if (document.activeElement !== hex) hex.value = V[c.key]; el.classList.toggle('changed', V[c.key].toLowerCase() !== DEFAULTS[c.key]); };
    sw.addEventListener('input', () => set(c.key, sw.value.toLowerCase()));
    hex.addEventListener('input', () => { let v = hex.value.trim(); if (!v.startsWith('#')) v = '#' + v; if (HEX.test(v)) set(c.key, v.toLowerCase(), 'typed'); });
    hex.addEventListener('blur', () => { hex.value = V[c.key]; });
    el.querySelector('.reset').addEventListener('click', () => set(c.key, DEFAULTS[c.key]));
    rows.set(c.key, { c, show });
    return el;
  }

  // screen pictures: his own image, cropped to the screen's shape (cover, centred) at up to 2048 px on the long
  // side, kept in IndexedDB (too big for the saved values) and handed to the preview as an image file
  const SHAPE = { laptop: [3024, 1964], phone: [1320, 2868] };
  const pics = {};
  const db = new Promise((res) => {
    try { const q = indexedDB.open(SCREENS, 1); q.onupgradeneeded = () => q.result.createObjectStore('pics'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch { res(null); }
  });
  const idb = async (mode, fn) => { const d = await db; if (!d) return null; return new Promise((res) => { try { const r = fn(d.transaction('pics', mode).objectStore('pics')); r.onsuccess = () => res(r.result ?? true); r.onerror = () => res(null); } catch { res(null); } }); };
  // a picture he uploads is also saved to the artifact's own storage (assets), so Claude can read it and build it
  // into the page: the Send back names it, and a picture kept only in this browser is saved there on the next load
  const vault = globalThis.claude?.use ? claude.use('assets').catch(() => null) : Promise.resolve(null);
  async function keep(kind) {
    const p = pics[kind]; if (!p || p.asset) return;
    const a = await vault; if (!a) return;
    try {
      const r = await a.upload(new File([p.blob], `${kind}-screen.webp`, { type: 'image/webp' }));
      p.asset = r.id; await idb('readwrite', (s) => s.put({ name: p.name, blob: p.blob, asset: r.id }, kind));
      rows.get('pic:' + kind)?.show();
    } catch { /* stays in this browser; the Send back says so */ }
  }
  function sendPic(kind, blob) { frame.contentWindow?.postMessage({ type: 'wg3d:screen', kind, blob: blob || null }, TO); }
  async function crop(file, kind) {
    const bmp = await createImageBitmap(file), [W, H] = SHAPE[kind], k = Math.min(1, 2048 / Math.max(W, H));
    const w = Math.round(W * k), h = Math.round(H * k), s = Math.max(w / bmp.width, h / bmp.height);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(bmp, (w - bmp.width * s) / 2, (h - bmp.height * s) / 2, bmp.width * s, bmp.height * s);
    return new Promise((res) => cv.toBlob((b) => res(b), 'image/webp', 0.92));
  }
  function pictureRow(c) {
    const el = document.createElement('div'); el.className = 'ctl wide pic';
    el.innerHTML = `<span class="label" style="padding:0;margin:0">${c.label}</span>
      <div class="picline"><button class="ghost" type="button">Upload a picture</button><button class="ghost reset" type="button">Back to the start</button></div>
      <input type="file" accept="image/*" hidden aria-label="${c.label} picture"><p class="hint" aria-live="polite"></p>`;
    const file = el.querySelector('input[type=file]'), up = el.querySelector('.ghost'), back = el.querySelector('.reset'), hint = el.querySelector('.hint');
    const show = (msg) => { const p = pics[c.key]; el.classList.toggle('changed', !!p); back.hidden = !p; hint.textContent = msg || (p ? `Your picture: ${p.name}${p.asset ? '. Saved for Claude' : ''}` : `${c.start}. Drop an image here or upload one`); };
    async function use(f) {
      if (!f || !/^image\//.test(f.type)) { show('That file is not an image'); return; }
      show('Cropping…');
      try {
        const blob = await crop(f, c.key);
        pics[c.key] = { name: f.name, blob }; sendPic(c.key, blob);
        const kept = await idb('readwrite', (s) => s.put({ name: f.name, blob }, c.key));
        keep(c.key);
        show(kept ? '' : `Your picture: ${f.name}. This browser will not keep it after a reload`);
      } catch { show('That image could not be read'); }
    }
    up.addEventListener('click', () => file.click());
    file.addEventListener('change', () => { use(file.files[0]); file.value = ''; });
    el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('over'); });
    el.addEventListener('dragleave', () => el.classList.remove('over'));
    el.addEventListener('drop', (e) => { e.preventDefault(); el.classList.remove('over'); use(e.dataTransfer.files[0]); });
    back.addEventListener('click', async () => { delete pics[c.key]; sendPic(c.key, null); await idb('readwrite', (s) => s.delete(c.key)); show(); });
    idb('readonly', (s) => s.get(c.key)).then((v) => { if (v && v.blob) { pics[c.key] = v; sendPic(c.key, v.blob); keep(c.key); } show(); });
    rows.set('pic:' + c.key, { c, show: () => show() });
    show();
    return el;
  }

  function optionsRow(c) {
    const el = document.createElement('div'); el.className = 'ctl wide';
    el.innerHTML = `<span class="label" style="padding:0;margin:0">${c.label}</span>
      <div class="seg" role="group" aria-label="${c.label}">${c.options.map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`).join('')}</div>`;
    const bs = [...el.querySelectorAll('button')];
    bs.forEach((b) => b.addEventListener('click', () => set(c.key, b.dataset.v)));
    rows.set(c.key, { c, show: () => { bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === V[c.key]))); if (c.when) el.classList.toggle('off', !c.when(V)); } });
    return el;
  }

  const chevron = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8l5 5 5-5"/></svg>';
  const shut = st.get().shut2 || GROUPS.filter((g) => g.shut).map((g) => g.tab + '/' + g.title);
  const htmlRow = (c) => { const t = document.createElement('template'); t.innerHTML = c.html.trim(); return t.content.firstElementChild; };
  for (const g of GROUPS) {
    const id = g.tab + '/' + g.title;
    const d = document.createElement('details'); d.className = 'group'; d.open = !shut.includes(id);
    d.innerHTML = `<summary>${g.title} ${chevron}</summary>${g.note ? `<p class="hint note"${g.live ? ` id="live-${g.live}" aria-live="polite"` : ''}>${g.note}</p>` : ''}<div class="fields"></div>`;
    const fields = d.querySelector('.fields');
    for (const c of g.rows) fields.append({ range: rangeRow, colour: colourRow, picture: pictureRow, options: optionsRow, html: htmlRow }[c.kind](c));
    d.addEventListener('toggle', () => {
      const s = new Set(st.get().shut2 || shut); d.open ? s.delete(id) : s.add(id); st.set({ shut2: [...s] });
    });
    $('#' + g.pane).append(d);
  }
  for (const { show } of rows.values()) show();

  // notes go back with the values
  const notes = $('#notes'); notes.value = st.get().notes || '';
  notes.addEventListener('input', () => st.set({ notes: notes.value }));

  // Send back: the values moved from the start, in plain words, plus his notes
  $('#sendBtn').addEventListener('click', () => {
    const all = GROUPS.flatMap((g) => g.rows.filter((c) => c.key).map((c) => ({ ...c, group: `${g.tab}, ${g.title}` })));
    const lines = [`Version: ${V.theme === 'dark' ? 'Dark' : 'Light'}`];
    for (const c of all) {
      if (c.kind === 'picture') { if (pics[c.key]) lines.push(`${c.group}, ${c.label}: his own picture (${pics[c.key].name}${pics[c.key].asset ? `, saved for Claude as ${pics[c.key].asset}` : ', only in this browser: not saved for Claude'})`); continue; }
      if (c.kind === 'colour') { if (V[c.key] !== DEFAULTS[c.key]) lines.push(`${c.group}, ${c.label}: ${V[c.key]}`); continue; }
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
  window.__tuner = { V, st, set, pics };
})();
