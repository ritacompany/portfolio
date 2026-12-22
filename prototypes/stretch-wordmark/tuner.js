(function () {
  const S = window.Stretch, $ = (s, r = document) => r.querySelector(s);
  const el = (t, a = {}, ...kids) => { const n = document.createElement(t); for (const k in a) if (k === 'class') n.className = a[k]; else if (k in n && k !== 'list') n[k] = a[k]; else n.setAttribute(k, a[k]); n.append(...kids); return n; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // ---------- values. HERO is the Figma frame. BASE is the first pass, kept because the start points build on it.
  // SENT is what he sent back on 22 Dec and is where the tuner opens; LIQ is the liquify brush on top.
  const HERO = { weight: '500', side: 14.2, top: 79.8, height: 378.5, tracking: 0, ink: '#f2f1f8', ground: '#040405' };
  const BASE = {
    way: 'wide', stretch: 80, reach: 13, peak: 1.6, lean: 0, bend: 100, steps: 0, vertical: 0,
    area: 'hero', track: 100, curve: 1, margin: 6, speed: 0,
    follow: 'spring', time: 650, past: 0,
    enter: 450, exit: 900, wait: 0, leave: 'rest',
    idle: 'off', sweep: 8, range: 90, idleAmount: 60,
    intro: true, introFrom: 'left', introAmount: 95, introTime: 1400, introWait: 100, introFade: 300, introEase: 'slow',
    squash: 0, squashOver: 380
  };
  const SENT = {
    ...BASE, stretch: 72, reach: 29.7, peak: 1.7, lean: -16, area: 'page', margin: 0, speed: 39,
    time: 1480, past: 4, enter: 1030, introAmount: 56, introTime: 2550, introWait: 720, introFade: 360
  };
  const LIQ = {
    liq: true, liqBloat: 30, liqPush: 0, liqTwirl: 0, liqRipple: 0,
    liqSize: 640, liqOval: 0, liqSoft: 40, liqAxis: 0,
    liqPath: 'across', liqLevel: 50, liqTime: 900, liqWobble: 15, liqTrail: 200, liqMove: 0, liqIn: 700, liqOut: 1200, liqHold: true,
    liqWave: 180, liqRate: 0.6
  };
  const MOTION = { ...SENT, ...LIQ };
  const START = { ...MOTION, ...HERO };
  const FIGMA_RIGHT = 1424.4; // where the K ends in the Figma frame, kept only for the Figma comparison
  // versions saved before the margins matched held a left and a right edge: the left one now sets both
  const load = (s) => { const { left, right, ...rest } = s || {}; return { ...START, ...(left === undefined ? {} : { side: clamp(left, 0, 200) }), ...rest }; };
  // a version he saved before liquify existed comes back as he saw it
  const loadOld = (s) => load(s && 'liq' in s ? s : { ...s, liq: false });
  const PRESETS = [
    ['yours', 'Yours', {}],
    ['omse', 'OMSE', { stretch: 100, reach: 7.2, peak: 1.15, track: 0, curve: 3, margin: 0, area: 'page', follow: 'glide', time: 1000, enter: 300, exit: 600, leave: 'hold', idle: 'always', sweep: 7.85, range: 100, idleAmount: 100, intro: false, squash: 100, squashOver: 380 }],
    ['quiet', 'Quiet', { stretch: 38, reach: 22, peak: 2, time: 900, exit: 1200 }],
    ['blocks', 'Whole letters', { stretch: 78, reach: 14, peak: 2, bend: 0, time: 550 }],
    ['pinch', 'Pinch', { way: 'narrow', stretch: 100, reach: 13, peak: 2.4, time: 500 }],
    ['moving', 'When moving', { stretch: 90, reach: 14, speed: 100, enter: 250, exit: 1100, time: 420 }]
  ];
  PRESETS.forEach((p) => { if (p[0] !== 'yours') p[2] = { ...BASE, liq: false, ...p[2] }; });
  const full = (p) => ({ ...START, ...p });
  // brush picks: one tool on its own. The sliders under them mix tools
  const TOOLS = [['bloat', 'Bloat', { liqBloat: 30 }], ['pinch', 'Pinch', { liqBloat: -45 }], ['push', 'Push', { liqPush: 70 }], ['twirl', 'Twirl', { liqTwirl: 35 }], ['ripple', 'Ripple', { liqRipple: 40 }], ['jelly', 'Jelly', { liqBloat: 25, liqPush: -35, liqRipple: 15 }]];
  const toolOf = (p) => ({ liqBloat: 0, liqPush: 0, liqTwirl: 0, liqRipple: 0, ...p });

  const st = Tool.store('stretch-wordmark-v1', { v: START, ui: { page: 'desktop', rate: '1', compare: 'none' }, mine: [], notes: '', open: { start: true, shape: true, follow: true } });
  let v = load(st.get().v);
  const ui = () => st.get().ui;

  // ---------- controls. [key, label, min, max, step, unit, low end, high end]
  const range = (k, name, min, max, step, unit = '', lo, hi, when, why) => ({ t: 'range', k, name, min, max, step, unit, lo, hi, when, why });
  const pick = (k, name, opts, when) => ({ t: 'pick', k, name, opts, when });
  const LQ = (c) => c.liq;
  const GROUPS = {
    paneMotion: [
      ['start', 'Start from', 'starts'],
      ['shape', 'Stretch', [
        { t: 'graph', id: 'gShape' },
        pick('way', 'Under the pointer', [['wide', 'Widens'], ['narrow', 'Narrows']]),
        range('stretch', 'Stretch', 0, 100, 1, '%'),
        range('reach', 'Reach', 2, 45, 0.1, '%', 'One stem', 'Half the word'),
        range('peak', 'Peak', 0.6, 8, 0.05, '', 'Pointed', 'Flat'),
        range('lean', 'Lean', -100, 100, 1, '%', 'Spreads left', 'Spreads right'),
        range('bend', 'Letters bend', 0, 100, 1, '%', 'Whole letters widen', 'Strokes bend'),
        range('vertical', 'Up and down too', 0, 100, 1, '%', 'Sideways only', 'Height too'),
        range('steps', 'Stepped', 0, 100, 1, '%', 'Smooth', 'A few hard steps')
      ]],
      ['pointer', 'Pointer', [
        pick('area', 'Reacts to', [['word', 'Word'], ['hero', 'Hero'], ['page', 'Page']]),
        range('track', 'Stays under the pointer', 0, 100, 1, '%', 'Drifts to the middle', 'Exactly under it'),
        range('curve', 'Pull to the middle', 1, 4, 0.05, '', 'Follows evenly', 'Hurries at the ends'),
        range('margin', 'Stop short of the ends', 0, 30, 0.5, '%'),
        range('speed', 'Needs movement', 0, 100, 1, '%', 'Stretches when still', 'Only while moving')
      ]],
      ['follow', 'Follow', [
        { t: 'graph', id: 'gFollow' },
        pick('follow', 'Follows like a', [['glide', 'Glide'], ['spring', 'Spring']]),
        range('time', 'Catches up in', 60, 3000, 10, 'ms'),
        range('past', 'Goes past', 0, 100, 1, '%', 'Stops dead on', 'Wobbles', (c) => c.follow === 'spring', 'A glide can’t go past. Choose Spring to use this.')
      ]],
      ['leave', 'Arrive and leave', [
        range('enter', 'Stretch builds in', 0, 2000, 10, 'ms'),
        pick('leave', 'When it leaves', [['rest', 'Back to rest'], ['hold', 'Stay stretched']]),
        range('wait', 'Wait first', 0, 3000, 50, 'ms', null, null, (c) => c.leave === 'rest', 'Only used when it goes back to rest.'),
        range('exit', 'Settles in', 0, 4000, 10, 'ms', null, null, (c) => c.leave === 'rest' || c.idle !== 'off' || c.speed > 0, 'Only used when it goes back to rest.')
      ]],
      ['idle', 'Moves on its own', [
        pick('idle', 'Sweeps', [['off', 'Never'], ['away', 'Pointer away'], ['always', 'Always']]),
        range('sweep', 'One side to the other', 0.5, 20, 0.05, 's', null, null, (c) => c.idle !== 'off', 'Turn the sweep on to use these.'),
        range('range', 'Travels across', 0, 100, 1, '%', null, null, (c) => c.idle !== 'off'),
        range('idleAmount', 'Sweep stretch', 0, 100, 1, '%', null, null, (c) => c.idle !== 'off')
      ]],
      ['intro', 'Load in', [
        { t: 'switch', k: 'intro', name: 'Unroll when the page loads' },
        { t: 'button', id: 'replay', name: 'Play the load in', when: (c) => c.intro },
        pick('introFrom', 'Starts bunched', [['left', 'Left'], ['middle', 'Middle'], ['right', 'Right']], (c) => c.intro),
        range('introAmount', 'Bunched up', 0, 100, 1, '%', null, null, (c) => c.intro, 'Turn the load in on to use these.'),
        range('introTime', 'Unrolls in', 100, 4000, 10, 'ms', null, null, (c) => c.intro),
        range('introWait', 'Wait first', 0, 2000, 10, 'ms', null, null, (c) => c.intro),
        range('introFade', 'Fades in over', 0, 2000, 10, 'ms', null, null, (c) => c.intro),
        { t: 'select', k: 'introEase', name: 'Speed curve', opts: Object.entries(S.EASES).map(([k, e]) => [k, e.name]), when: (c) => c.intro }
      ]],
      ['scroll', 'On scroll', [
        { t: 'scroll' },
        range('squash', 'Word flattens', 0, 100, 1, '%', 'Scrolls away whole', 'Flat to a line'),
        range('squashOver', 'Flat after scrolling', 100, 800, 10, 'px', null, null, (c) => c.squash > 0, 'Raise Word flattens to use this.')
      ]]
    ],
    paneLiquify: [
      ['brush', 'Brush', [
        { t: 'switch', k: 'liq', name: 'Liquify the word' },
        { t: 'tools', when: LQ },
        { t: 'graph', id: 'gMesh' },
        range('liqBloat', 'Bloat or pinch', -100, 100, 1, '%', 'Pinch', 'Bloat', LQ, 'Turn liquify on to use these.'),
        range('liqPush', 'Push', -100, 100, 1, '%', 'Drags behind you', 'Shoves ahead of you', LQ),
        range('liqTwirl', 'Twirl', -100, 100, 1, '%', 'Turns left', 'Turns right', LQ),
        range('liqRipple', 'Ripple', 0, 100, 1, '%', 'Still', 'Choppy', LQ),
        range('liqWave', 'Ripple length', 30, 800, 1, 'px', 'Tight', 'Long swells', (c) => c.liq && c.liqRipple > 0, 'Raise Ripple to use these two.'),
        range('liqRate', 'Ripple speed', -3, 3, 0.05, 'a sec', 'Runs left', 'Runs right', (c) => c.liq && c.liqRipple > 0)
      ]],
      ['brushShape', 'Brush shape', [
        range('liqSize', 'Size', 80, 1800, 1, 'px', 'One stroke', 'Most of the word', LQ),
        range('liqSoft', 'Softness', 0, 100, 1, '%', 'Firm edge', 'Soft edge', LQ),
        range('liqOval', 'Oval', -100, 100, 1, '%', 'Tall', 'Wide', LQ),
        range('liqAxis', 'Bloat direction', -100, 100, 1, '%', 'Up and down only', 'Sideways only', LQ)
      ]],
      ['brushMove', 'How it moves', [
        pick('liqPath', 'Travels', [['across', 'Side to side'], ['pointer', 'With the pointer']], LQ),
        range('liqLevel', 'Sits at', 0, 100, 1, '%', 'Top of the letters', 'Bottom', (c) => c.liq && c.liqPath === 'across', 'Only used when it travels side to side.'),
        range('liqTime', 'Catches up in', 60, 3000, 10, 'ms', null, null, LQ),
        range('liqWobble', 'Wobble', 0, 100, 1, '%', 'Settles straight away', 'Like jelly', LQ),
        range('liqTrail', 'Trail', 0, 1500, 10, 'ms', 'One spot', 'Long smear', LQ),
        range('liqMove', 'Needs movement', 0, 100, 1, '%', 'Works when still', 'Only while moving', LQ),
        range('liqIn', 'Swells in', 60, 3000, 10, 'ms', null, null, LQ),
        range('liqOut', 'Melts back in', 60, 4000, 10, 'ms', null, null, LQ),
        { t: 'switch', k: 'liqHold', name: 'Keep the side margins', when: LQ }
      ]]
    ],
    paneWord: [
      ['size', 'Size and place', [
        pick('weight', 'Weight', [['400', 'Regular'], ['500', 'Medium'], ['700', 'Bold']]),
        range('height', 'Height', 80, 700, 0.1, 'px'),
        range('top', 'From the top', 40, 300, 0.1, 'px'),
        range('side', 'Side margins', 0, 200, 0.1, 'px'),
        range('tracking', 'Letter gap', -6, 20, 0.1, '%', 'Overlapping', 'Open')
      ]],
      ['colour', 'Colour', [{ t: 'colour', k: 'ink', name: 'Word' }, { t: 'colour', k: 'ground', name: 'Background' }]]
    ]
  };
  const ALL = Object.values(GROUPS).flat().flatMap((g) => (Array.isArray(g[2]) ? g[2] : [])).filter((c) => c.k);
  const chev = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8l5 5 5-5"/></svg>';
  const refresh = [];

  function segment(opts, name, get, set) {
    const s = el('div', { class: 'seg', role: 'group', 'aria-label': name });
    for (const [k, t] of opts) { const b = el('button', { type: 'button', textContent: t }); b.dataset.v = k; b.onclick = () => set(k); s.append(b); }
    const up = () => { for (const b of s.children) b.setAttribute('aria-pressed', String(b.dataset.v === String(get()))); };
    return [s, up];
  }
  function control(c) {
    const moved = (n) => n.classList.toggle('moved', v[c.k] !== START[c.k]);
    const gate = (n) => { const off = c.when && !c.when(v); n.classList.toggle('off', !!off); n.querySelectorAll('input,button,select').forEach((i) => (i.disabled = !!off)); if (why) why.hidden = !off; };
    let why = c.why ? el('p', { class: 'why', textContent: c.why }) : null;
    if (c.t === 'range') {
      const r = el('input', { type: 'range', min: c.min, max: c.max, step: 'any' }), num = el('input', { type: 'number', min: c.min, max: c.max, step: c.step });
      r.setAttribute('aria-label', c.name); num.setAttribute('aria-label', c.name + ' value' + (c.unit ? ' in ' + c.unit : '')); num.dataset.k = r.dataset.k = c.k;
      const box = el('div', { class: 'sl' + (c.min < 0 && c.max === -c.min ? ' mid' : '') }, r, el('span', { class: 'nl', textContent: c.name }), el('div', { class: 'val' }, num, el('span', { textContent: c.unit })));
      box.title = 'Double click to reset';
      const dp = (String(c.step).split('.')[1] || '').length, rnd = (x) => +(Math.round(x / c.step) * c.step).toFixed(dp);
      r.oninput = () => change({ [c.k]: rnd(+r.value) });
      num.oninput = () => { if (num.value !== '' && isFinite(+num.value)) change({ [c.k]: clamp(+num.value, c.min, c.max) }, num); };
      num.onblur = () => sync();
      r.ondblclick = () => change({ [c.k]: START[c.k] });
      const wrap = el('div', { class: 'rows' }, box); wrap.style.cssText = 'padding:0;gap:4px';
      if (c.lo) wrap.append(el('div', { class: 'ends' }, el('span', { textContent: c.lo }), el('span', { textContent: c.hi })));
      if (why) wrap.append(why);
      refresh.push((skip) => { r.value = v[c.k]; if (skip !== num) num.value = v[c.k]; box.style.setProperty('--p', clamp((v[c.k] - c.min) / (c.max - c.min), 0, 1)); moved(box); gate(wrap); });
      return wrap;
    }
    if (c.t === 'pick') {
      const [s, up] = segment(c.opts, c.name, () => v[c.k], (x) => change({ [c.k]: x }));
      const n = el('div', { class: 'pick' }, el('span', { textContent: c.name }), s);
      refresh.push(() => { up(); moved(n); gate(n); }); return n;
    }
    if (c.t === 'select') {
      const s = el('select', { id: 'f-' + c.k }); for (const [k, t] of c.opts) s.append(el('option', { value: k, textContent: t }));
      s.onchange = () => { change({ [c.k]: s.value }); };
      const n = el('label', { class: 'pick' }, el('span', { textContent: c.name }), s);
      refresh.push(() => { s.value = v[c.k]; moved(n); gate(n); }); return n;
    }
    if (c.t === 'switch') {
      const i = el('input', { type: 'checkbox' }), n = el('label', { class: 'sw' }, c.name, i); i.onchange = () => change({ [c.k]: i.checked });
      refresh.push(() => { i.checked = v[c.k]; moved(n); gate(n); }); return n;
    }
    if (c.t === 'colour') {
      const sw = el('input', { type: 'color' }), hx = el('input', { type: 'text', maxLength: 7 }); sw.setAttribute('aria-label', c.name + ' colour'); hx.setAttribute('aria-label', c.name + ' hex');
      sw.oninput = () => change({ [c.k]: sw.value });
      hx.oninput = () => { const x = hx.value.replace(/^#?/, '#'); if (/^#[0-9a-f]{6}$/i.test(x)) change({ [c.k]: x.toLowerCase() }, hx); };
      hx.onblur = () => sync();
      const n = el('div', { class: 'cf' }, el('span', { class: 'nl', textContent: c.name }), sw, hx);
      refresh.push((skip) => { sw.value = v[c.k]; if (skip !== hx) hx.value = v[c.k]; }); return n;
    }
    if (c.t === 'button') { const b = el('button', { type: 'button', class: 'ghost', textContent: c.name, id: c.id }); refresh.push(() => (b.disabled = c.when && !c.when(v))); return b; }
    if (c.t === 'tools') {
      const n = el('div', { class: 'starts', role: 'group', 'aria-label': 'Brush' });
      for (const [id, name, p] of TOOLS) {
        const cv = el('canvas'), b = el('button', { type: 'button', class: 'start' }, cv, el('b', { textContent: name })); b.dataset.tool = id;
        b.onclick = () => { change(toolOf(p), null, true); showAlone(); }; n.append(b);
        refresh.push(() => { b.setAttribute('aria-pressed', String(Object.entries(toolOf(p)).every(([k, x]) => v[k] === x))); if (cv.offsetParent) mesh(fit(cv), { ...START, ...Object.fromEntries(Object.entries(toolOf(p)).map(([k, x]) => [k, clamp(x * 2, -95, 95)])), liqWave: 260, liqSoft: 10 }, 7.5, 24); });
      }
      refresh.push(() => gate(n)); return n;
    }
    if (c.t === 'graph') { return el('div', { class: 'graph', id: c.id }, el('canvas'), el('div', { class: 'cap' }, el('span'), el('span', { class: 'n' }))); }
    if (c.t === 'scroll') {
      const r = el('input', { type: 'range', min: 0, max: 800, step: 'any', value: 0, id: 'scroll' }); r.setAttribute('aria-label', 'Scroll the preview');
      const o = el('span', { class: 'n', textContent: '0' });
      r.oninput = () => { scroll = +r.value; calm = false; };
      const box = el('div', { class: 'sl', id: 'scrollRow' }, r, el('span', { class: 'nl', textContent: 'Scroll the preview' }), el('div', { class: 'val' }, o, el('span', { textContent: 'px' })));
      return box;
    }
  }
  for (const [pane, groups] of Object.entries(GROUPS)) for (const [id, name, items] of groups) {
    const d = el('details', { class: 'group' }); d.innerHTML = `<summary>${name} ${chev}</summary>`; d.dataset.g = id;
    d.open = pane !== 'paneMotion' && (st.get().open || {})[id] === undefined || !!(st.get().open || {})[id];
    d.addEventListener('toggle', () => { st.set({ open: { ...st.get().open, [id]: d.open } }); drawGraphs(); });
    const box = el('div', { class: 'rows' }); d.append(box);
    if (items === 'starts') starts(box); else items.forEach((c) => box.append(control(c)));
    document.getElementById(pane).append(d);
  }

  // ---------- start points and his own versions
  function starts(box) {
    const g = el('div', { class: 'starts' }), mine = el('div', { class: 'mine', 'aria-label': 'Saved versions' });
    for (const [id, name, p] of PRESETS) {
      const cv = el('canvas'), b = el('button', { type: 'button', class: 'start' }, cv, el('b', { textContent: name }));
      b.dataset.preset = id; b.onclick = () => { const word = {}; for (const k in HERO) word[k] = v[k]; change({ ...START, ...p, ...word }, null, true); };
      g.append(b); requestAnimationFrame(() => thumb(cv, full(p)));
      refresh.push(() => b.setAttribute('aria-pressed', String(Object.keys(MOTION).every((k) => v[k] === full(p)[k]))));
    }
    const nm = el('input', { type: 'text', id: 'keepName', maxLength: 30 }), k = el('button', { type: 'button', class: 'ghost', textContent: 'Save version', id: 'keep' });
    nm.setAttribute('aria-label', 'Name for this version'); nm.placeholder = 'Name this version';
    k.onclick = () => { const l = st.get().mine; let i = l.length + 1; while (l.some((m) => m.name === 'Version ' + i)) i++; st.set({ mine: [...l, { id: Date.now().toString(36), name: nm.value.trim() || 'Version ' + i, v: { ...v } }] }); nm.value = ''; sync(); };
    refresh.push(() => {
      mine.textContent = '';
      for (const m of st.get().mine) {
        const on = ALL.every((c) => loadOld(m.v)[c.k] === v[c.k]);
        const a = el('button', { type: 'button', class: 'row' }, el('span', { textContent: m.name }), el('i', { textContent: on ? 'showing' : '' })); a.setAttribute('aria-current', String(on)); a.onclick = () => change(loadOld(m.v), null, true);
        const x = el('button', { type: 'button', class: 'ib', title: 'Delete ' + m.name }); x.setAttribute('aria-label', 'Delete ' + m.name); x.innerHTML = '<svg class="i" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m6 6 8 8m0-8-8 8"/></svg>';
        x.onclick = () => { snap(); st.set({ mine: st.get().mine.filter((q) => q.id !== m.id) }); if (ui().compare === m.id) setUi({ compare: 'none' }); sync(); };
        mine.append(el('div', {}, a, x));
      }
    });
    box.append(g, mine, el('div', { class: 'keep' }, nm, k)); box.style.gap = '0'; box.style.paddingBottom = '0';
  }
  function fit(cv) { const r = cv.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1); if (!r.width) return null; const w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, r.width, r.height); return { x, w: r.width, h: r.height }; }
  function thumb(cv, c) { const f = fit(cv); if (!f) return; const w = wordOf(START), e = S.create({ ...c, speed: 0, idle: 'off', intro: false }, w.letters); for (let i = 0; i < 400; i++) e.step(1 / 60, { x: 0.62, y: 0.5 }); f.x.fillStyle = '#d8d8d6'; S.draw(f.x, w, e.frame(), { x: 0, y: 2, w: f.w, h: f.h - 4 }, 1); }

  // ---------- change, undo, save
  const past = [], next = []; let lastSnap = 0;
  const pack = () => JSON.stringify({ v, mine: st.get().mine });
  function snap() { past.push(pack()); if (past.length > 200) past.shift(); next.length = 0; }
  function change(p, skip, whole) {
    if (Object.keys(p).every((k) => v[k] === p[k])) return;
    const now = performance.now(); if (whole || now - lastSnap > 500) snap(); lastSnap = whole ? 0 : now;
    v = { ...v, ...p }; st.set({ v }); sync(skip);
    if (whole && v.intro) loadIn();
  }
  function travel(from, to) { if (!from.length) return; to.push(pack()); const s = JSON.parse(from.pop()); v = load(s.v); lastSnap = 0; st.set({ v, mine: s.mine }); sync(); }
  $('#undo').onclick = () => travel(past, next); $('#redo').onclick = () => travel(next, past);
  addEventListener('keydown', (e) => { if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z' || /^(textarea|text)$/.test(e.target.type || '')) return; e.preventDefault(); e.shiftKey ? travel(next, past) : travel(past, next); });
  $('#reset').onclick = () => change({ ...START }, null, true);
  function sync(skip) {
    $('#undo').disabled = !past.length; $('#redo').disabled = !next.length;
    refresh.forEach((f) => f(skip)); words(); cells.forEach((c) => c.apply()); compareList(); drawGraphs(); calm = false;
  }
  const setUi = (p) => { st.set({ ui: { ...ui(), ...p } }); layout(); };

  // ---------- the page: Hero option 4, exact Figma numbers at 1461 wide
  const DOLLY = '<svg width="14" height="14" viewBox="-.6 -.6 13.9 14.6" fill="none" stroke="#c9c9d4" stroke-width="1.1"><path d="M6.65 11.92C5.95 12.17 5.18 11.82 4.93 11.13C4.68 10.43 5.03 9.67 5.73 9.42C6.42 9.17 7.19 9.52 7.44 10.21C7.69 10.9 7.34 11.67 6.65 11.92ZM9.29 1.72L4.91 3.33L5.83 5.83L10.21 4.22M12.21 7.75L9.03 8.91C9.14 9.11 9.23 9.31 9.31 9.52C9.39 9.73 9.45 9.95 9.48 10.17L12.67 9M11.69 4.39L6.06 6.45L6.39 7.33C7.22 7.39 8 7.76 8.59 8.37L12.61 6.89M0 .67H2.53L5.06 7.6"/></svg>';
  const LOGO = 'M7.915 1.191C8.971 1.877 8.124 3.165 6.874 2.445C5.943 1.908 2.883 1.63 2.066 4.684C1.692 6.179 1.977 10.502 5.659 11.632C7.463 11.988 9.703 12.186 13.661 9.831C15.633 8.493 20.96 3.623 22.531.279C22.801-.173 23.753-.07 23.651.546C23.394 2.889 23.017 7.194 24.355 7.747C25.079 7.868 25.68 7.747 26.594 6.519C27 5.93 27.846 4.427 28.297 4.427C28.748 4.427 28.852 4.675 28.868 5.276C28.908 6.822 27.534 11.166 29.147 11.925C30.013 12.333 32.478 11.715 35.407 5.985C35.514 5.757 35.664 5.095 35.011 4.078C34.071 2.342 36.364-.287 37.419 3.612C37.533 4.288 37.381 4.977 37.381 4.977C38.592 5.375 41.456 5.885 43.221 4.748C44.064 4.212 45.478 3.35 46.194 2.86C46.85 2.412 48.449 3.288 46.194 4.783C44.027 6.22 42.412 8.065 36.959 6.751C34.733 12.877 26.594 18.452 26.419 8.897C24.837 9.867 21.763 10.262 21.81 4.078C17.698 9.994 8.782 17.211 2.259 11.922C.813 10.616-1.804 5.404 1.881 1.777C2.73.944 5.124-.341 7.915 1.191Z';
  const pic = () => window.BELOW || 'assets/below-hero.jpg';
  const at = (n, x, y, w) => { n.style.left = x + 'px'; n.style.top = y + 'px'; if (w) n.style.width = w + 'px'; return n; };
  const svg = (h) => { const s = el('span'); s.innerHTML = h; s.firstChild.style.display = 'block'; return s; };
  const PAGES = { desktop: { w: 1461, hero: 800 }, tablet: { w: 768, hero: 640 }, phone: { w: 390, hero: 520 } };
  // the word's box at each width. Desktop is his; the narrower two keep the same proportions, as a stand in
  function boxOf(c, page) {
    const k = PAGES[page].w / 1461, x = c.side, right = c.figmaRight || 1461 - x;
    return page === 'desktop' ? { x, y: c.top, w: right - x, h: c.height } : { x: x * k, y: 72 + (c.top - HERO.top) * k, w: (right - x) * k, h: c.height * k * (page === 'phone' ? 1.5 : 1.2) };
  }
  function buildPage(root, page) {
    root.textContent = '';
    const P = PAGES[page], box = boxOf(START, page), W = P.w, d = page === 'desktop', m = d ? 40 : 20;
    root.append(at(svg(`<svg width="47.4" height="14" viewBox="0 0 47.4 14.04"><path d="${LOGO}" fill="#f2f1f8"/></svg>`), m, 19));
    if (page !== 'phone') root.append(at(el('div', { class: 'nm', textContent: 'Chadwick Fenner' }), d ? 389.4 : 200, 15));
    const lx = W - 1461 + (d ? 0 : 20);
    [['WRK', 1205], ['ABT', 1272], ['CNTCT', 1333]].forEach(([t, x]) => root.append(at(el('div', { class: 'lk', textContent: t }), x + lx, 19)));
    root.append(at(svg('<svg width="12" height="12"><path d="M5.25 0V9.131L1.05 4.931L0 6L6 12L12 6L10.95 4.931L6.75 9.131V0Z" fill="#e8e7ee"/></svg>'), 1388 + lx, 20));
    const y = d ? 535.4 : box.y + box.h + 48;
    root.append(at(el('div', { class: 'st', textContent: 'I’m a system-minded, nuance led designer, looking for tomorrow’s problem in today’s perfectly reasonable decision.' }), m, y, Math.min(457, W - 2 * m)));
    const cx = d ? 630 : m, cy = d ? y : y + (page === 'phone' ? 130 : 104);
    root.append(at(el('div', { class: 'ci', textContent: 'CHICAGO, IL' }), cx, cy), at(svg(DOLLY), cx - 0.6, cy + 26), at(el('div', { class: 're', textContent: 'Looking to relocate to NYC' }), cx + 22, cy + 22));
    root.append(at(el('img', { src: pic(), alt: '' }), 0, P.hero, W));
  }

  // ---------- a preview cell: the page, the word and one engine
  const wordOf = (c) => S.word(window.GLYPHS[c.weight], 507.40625, [-9, -9, -7, -9], c.tracking);
  const cache = {}; const cached = (c) => { const k = c.weight + '/' + c.tracking; return cache[k] || (cache[k] = wordOf(c)); };
  function words() { const ks = Object.keys(cache); if (ks.length > 40) ks.forEach((k) => delete cache[k]); }
  function Cell(getCfg, label) {
    const root = el('div', { class: 'cell' }), pb = el('div', { class: 'pagebox' }), pg = el('div', { class: 'page' }), cv = el('canvas'), tag = el('span', { class: 'tag' });
    const ptr = svg('<svg class="ghostptr" viewBox="0 0 22 22"><path d="M4 2.5 17.5 11l-6 1.4L8.7 18Z" fill="#fff" stroke="#111" stroke-width="1.2" stroke-linejoin="round"/></svg>').firstChild; ptr.style.display = 'none';
    pb.append(pg); root.append(pb, cv, ptr, tag);
    const me = { root, engine: null, scale: 1, ox: 0, last: null };
    me.apply = () => {
      const c = getCfg(); me.cfg = c; me.word = cached(c);
      if (!me.engine) me.engine = S.create(c, me.word.letters); else me.engine.set(c);
      if (me.lk !== c.weight + c.tracking) { const s = me.engine.state; me.engine = S.create(c, me.word.letters); Object.assign(me.engine.state, s); me.lk = c.weight + c.tracking; }
      root.style.background = c.ground; tag.textContent = label(); tag.hidden = !label();
    };
    me.size = () => {
      const r = root.getBoundingClientRect(), page = ui().page, P = PAGES[page];
      if (me.page !== page) { buildPage(pg, page); me.page = page; }
      me.w = r.width; me.h = r.height;
      me.scale = page === 'desktop' ? r.width / P.w : Math.min(1, r.width / P.w, page === 'phone' ? Math.max(r.height / 560, 0.4) : 9);
      if (page !== 'desktop' && innerWidth <= 900) me.scale = Math.min(r.width / P.w, r.height / 420);
      me.ox = (r.width - P.w * me.scale) / 2;
      pb.style.width = P.w + 'px'; pb.style.height = r.height / me.scale + 'px'; pb.style.transform = `translate(${me.ox}px,0) scale(${me.scale})`; pb.style.outline = page === 'desktop' ? '' : `${1 / me.scale}px solid rgba(255,255,255,.14)`;
    };
    // page pixels to 0 to 1 across the word, or null outside the area that reacts
    me.toWord = (x, y) => {
      const c = me.cfg, b = boxOf(c, ui().page), P = PAGES[ui().page], py = y + scroll;
      if (x < 0 || x > P.w || y < 0) return null;
      if (c.area === 'word' && (x < b.x || x > b.x + b.w || py < b.y || py > b.y + b.h)) return null;
      if (c.area === 'hero' && py > P.hero) return null;
      return { x: clamp((x - b.x) / b.w, 0, 1), y: clamp((py - b.y) / b.h, 0, 1) };
    };
    me.draw = (still, ghost) => {
      const f = fit(cv); if (!f || !me.cfg) return;
      pg.style.transform = `translateY(${-scroll}px)`;
      const c = me.cfg, b = boxOf(c, ui().page), k = me.scale, P = PAGES[ui().page];
      const fr = still ? S.create({ ...c, idle: 'off', intro: false }, me.word.letters).frame() : me.engine.frame(); me.last = fr;
      const over = c.squashOver * (P.w / 1461), sq = 1 - (c.squash / 100) * clamp(scroll / over, 0, 1);
      if (sq > 0.002) {
        f.x.save(); if (ui().page !== 'desktop') { f.x.beginPath(); f.x.rect(me.ox, 0, P.w * k, f.h); f.x.clip(); }
        f.x.globalAlpha = fr.opacity; f.x.fillStyle = c.ink;
        S.draw(f.x, me.word, fr, { x: me.ox + b.x * k, y: (b.y - scroll) * k, w: b.w * k, h: b.h * k }, sq); f.x.restore();
        if (ring > performance.now() && c.liq && me === cells[0]) {
          const q = b.w / S.REF, o = Math.pow(2, c.liqOval / 100), r = (c.liqSize / 2) * q * k; f.x.beginPath();
          f.x.ellipse(me.ox + (b.x + b.w * fr.brush.x) * k, (b.y - scroll + b.h * fr.brush.y) * k, r * o, r / o, 0, 0, 7); f.x.strokeStyle = 'rgba(0,0,0,.6)'; f.x.lineWidth = 3; f.x.stroke(); f.x.strokeStyle = '#fff'; f.x.lineWidth = 1; f.x.stroke();
        }
      }
      ptr.style.display = ghost ? '' : 'none'; if (ghost) ptr.style.transform = `translate(${me.ox + ghost.x * k - 4}px,${ghost.y * k - 2}px)`;
    };
    me.apply(); return me;
  }
  let cells = [];
  function compareCfg() {
    const id = ui().compare, p = PRESETS.find((x) => x[0] === id), m = st.get().mine.find((x) => x.id === id);
    if (id === 'dry') return [{ ...v, liq: false }, 'Without liquify'];
    if (id === 'still') return [{ ...START, figmaRight: FIGMA_RIGHT, stretch: 0, intro: false, idle: 'off', squash: 0 }, 'Figma, at rest'];
    if (p) return [full(p[2]), p[0] === 'yours' ? 'Yours, as you sent it' : p[1]]; if (m) return [loadOld(m.v), m.name]; return null;
  }
  function compareList() {
    const s = $('#compare'), o = [['none', 'Nothing'], ['dry', 'Yours without liquify'], ['still', 'Figma, at rest'], ...PRESETS.map((p) => [p[0], p[0] === 'yours' ? 'Yours, as you sent it' : p[1]]), ...st.get().mine.map((m) => [m.id, m.name])];
    const key = JSON.stringify(o); if (s.dataset.key !== key) { s.dataset.key = key; s.textContent = ''; for (const [k, t] of o) s.append(el('option', { value: k, textContent: t })); }
    s.value = ui().compare; if (s.selectedIndex < 0) s.value = 'none';
  }
  $('#compare').onchange = (e) => setUi({ compare: e.target.value });
  function layout() {
    const want = compareCfg() ? 2 : 1, view = $('#view');
    if (cells.length !== want) {
      cells.forEach((c) => c.root.remove()); cells = [Cell(() => v, () => (compareCfg() ? 'Yours' : ''))];
      if (want === 2) cells.push(Cell(() => (compareCfg() || [v])[0], () => (compareCfg() || ['', ''])[1]));
      cells.forEach((c) => { view.append(c.root); wire(c); });
    }
    cells.forEach((c) => { c.apply(); c.size(); });
    document.querySelectorAll('[data-ui]').forEach((g) => { for (const b of g.children) { b.setAttribute('aria-pressed', String(ui()[g.dataset.ui] === b.dataset.v)); b.onclick = () => setUi({ [g.dataset.ui]: b.dataset.v }); } });
    compareList(); calm = false;
  }

  // ---------- pointer: his own, or the played pass
  let mouse = null, playing = false, t = 0, scroll = 0, calm = false, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // while he works a control the pointer is on the panel, so the preview keeps showing the effect where he last pointed
  let demo = 0, ring = 0, lastAt = null;
  function showAlone(k) { if (still()) return; const n = performance.now(); if (!playing) { if (held || t) stop(); held = false; demo = n + 2200; } if (/^liq(Size|Oval|Soft|Level|Path)$/.test(k || '')) ring = n + 1200; calm = false; }
  const spot = () => { const P = PAGES[ui().page], w = boxOf(v, ui().page); return lastAt && lastAt.x < P.w && lastAt.x > 0 ? lastAt : { x: P.w * 0.6, y: w.y + w.h / 2 - scroll }; };
  const PASS = 9;
  function wire(c) {
    const put = (e) => { const r = c.root.getBoundingClientRect(); mouse = lastAt = { x: (e.clientX - r.left - c.ox) / c.scale, y: (e.clientY - r.top) / c.scale }; demo = 0; if (playing || t) stop(); calm = false; };
    c.root.addEventListener('pointermove', put); c.root.addEventListener('pointerdown', put);
    for (const n of ['pointerleave', 'pointercancel']) c.root.addEventListener(n, () => { mouse = null; calm = false; });
    c.root.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') mouse = null; });
    c.root.addEventListener('wheel', (e) => { if (e.ctrlKey) return; e.preventDefault(); scroll = clamp(scroll + e.deltaY / c.scale, 0, 800); calm = false; }, { passive: false });
  }
  // the pass, in fractions of the page: in from the left, slow across, quick back, a stop, then out
  const KEYS = [[0.4, -0.02, 0.75], [1.2, 0.12, 0.4], [3.4, 0.88, 0.35], [4.0, 0.9, 0.5], [4.6, 0.3, 0.45], [5.9, 0.3, 0.45], [6.5, 0.62, 0.3], [7.0, 0.62, 0.3], [7.5, 1.03, 0.2]];
  function script(s) {
    if (s < KEYS[0][0] || s > KEYS[KEYS.length - 1][0]) return null;
    for (let i = 1; i < KEYS.length; i++) if (s <= KEYS[i][0]) { const [a, x0, y0] = KEYS[i - 1], [b, x1, y1] = KEYS[i]; let q = (s - a) / (b - a); q = q * q * (3 - 2 * q); const P = PAGES[ui().page], w = boxOf(START, ui().page); return { x: P.w * (x0 + (x1 - x0) * q), y: w.y + w.h * (1.15 * (y0 + (y1 - y0) * q)) }; }
  }
  const ICON = { play: '<svg class="i" viewBox="0 0 20 20" fill="currentColor"><path d="M7 4.8v10.4a.6.6 0 0 0 .9.5l8.3-5.2a.6.6 0 0 0 0-1L7.9 4.3a.6.6 0 0 0-.9.5Z"/></svg>', pause: '<svg class="i" viewBox="0 0 20 20" fill="currentColor"><rect x="5.5" y="4.5" width="3" height="11" rx="1"/><rect x="11.5" y="4.5" width="3" height="11" rx="1"/></svg>' };
  function showPlay() { const b = $('#play'); if (b.dataset.s === String(playing)) return; b.dataset.s = playing; b.innerHTML = playing ? ICON.pause : ICON.play; b.title = playing ? 'Pause' : 'Play a pointer pass'; b.setAttribute('aria-label', b.title); }
  function stop() { playing = false; t = 0; ghost = null; showPlay(); $('#scrub').value = 0; $('#time').textContent = '0.0 s'; }
  let ghost = null, forced = false;
  const still = () => reduced && !forced;
  function advance(dt, p) { for (const c of cells) c.engine.step(dt, p ? c.toWord(p.x, p.y) : null); }
  function seek(s) { // the same place always gives the same picture
    s = clamp(s, 0, PASS); cells.forEach((c) => c.engine.reset()); t = 0; const h = 1 / 120;
    while (t + h <= s) { t += h; advance(h, script(t)); } t = s; ghost = script(t); calm = false; paint();
  }
  window.seek = (s) => { forced = true; playing = false; held = true; seek(s); };
  let held = false;
  function loadIn() { if (still()) return; if (playing || t) stop(); cells.forEach((c) => { if (c.cfg.intro) c.engine.load(); }); calm = false; }
  $('#play').onclick = () => { if (still()) forced = true; held = false; if (!playing && (t <= 0 || t >= PASS)) { t = 0; cells.forEach((c) => c.engine.reset()); } playing = !playing; mouse = null; showPlay(); $('#calmNote').hidden = !still(); calm = false; };
  $('#scrub').oninput = (e) => { playing = false; held = true; if (still()) forced = true; mouse = null; showPlay(); seek(+e.target.value); $('#calmNote').hidden = true; };
  $('#replay').onclick = () => { forced = true; held = false; $('#calmNote').hidden = true; loadIn(); };
  $('#playAnyway').onclick = () => { forced = true; $('#calmNote').hidden = true; loadIn(); };
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => { reduced = e.matches; forced = false; $('#calmNote').hidden = !still(); calm = false; });

  function paint() {
    cells.forEach((c) => c.draw(still(), ghost)); liveGraph();
    if (playing || held) { $('#scrub').value = t; $('#time').textContent = t.toFixed(1) + ' s'; }
    const r = $('#scroll'), row = $('#scrollRow'); if (r && +r.value !== scroll) r.value = scroll; if (row) { row.style.setProperty('--p', scroll / 800); row.querySelector('.n').textContent = Math.round(scroll); }
  }
  let prev = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    let dt = Math.min(0.05, (now - prev) / 1000) * +ui().rate; prev = now;
    if (held && !playing) { if (mouse) { held = false; stop(); } else { if (!calm) { paint(); calm = true; } return; } }
    if (still()) { if (!calm) { ghost = null; paint(); calm = true; } return; }
    if (playing) { t += dt; if (t >= PASS) { stop(); } else { ghost = script(t); } advance(dt, playing ? ghost : null); }
    else { ghost = null; if (calm) return; const own = !mouse && demo > now; advance(dt, mouse || (own ? spot() : null)); if (own || ring > now) { paint(); return; } }
    paint();
    // sleep once nothing is moving
    if (!playing && !mouse && cells.every((c) => c.last && c.last.still && (c.cfg.idle === 'off') && c.engine.state.a < 0.001)) calm = true;
  }

  // ---------- graphs he can drag
  const LINE = 'rgba(255,255,255,.85)', SOFT = 'rgba(255,255,255,.12)';
  function liveGraph() {
    const g = $('#gShape'); if (!g || !g.offsetParent) return; const f = fit($('canvas', g)); if (!f) return;
    // the shape the settings ask for, at the middle of the word, with the room each place gets right now over it
    const n = S.N, d = new Float64Array(n), c = v; S.density({ ...c }, [{ at: 0.5, a: 1 }], cells[0].word.letters, n, d);
    let hi = 0, lo = 1e9; for (const x of d) { hi = Math.max(hi, x); lo = Math.min(lo, x); }
    const top = 30, base = f.h - 8, max = Math.max(3, hi * 1.05), Y = (x) => base - (base - top) * (x / max);
    const live = cells[0].last && !cells[0].last.still ? cells[0].last.density : null;
    f.x.fillStyle = SOFT; f.x.fillRect(0, Math.round(Y(1)), f.w, 1);
    if (live) { f.x.beginPath(); f.x.moveTo(0, base); for (let i = 0; i < n; i++) f.x.lineTo((i / (n - 1)) * f.w, Y(Math.min(max, live[i]))); f.x.lineTo(f.w, base); f.x.fillStyle = 'rgba(255,255,255,.16)'; f.x.fill(); }
    f.x.beginPath(); for (let i = 0; i < n; i++) f.x[i ? 'lineTo' : 'moveTo']((i / (n - 1)) * f.w, Y(d[i])); f.x.strokeStyle = LINE; f.x.lineWidth = 1.5; f.x.stroke();
    const cap = g.querySelectorAll('.cap span'); cap[0].textContent = 'Drag: up stretches, out widens'; cap[1].textContent = `${hi.toFixed(1)}× to ${lo.toFixed(2)}×`;
  }
  function response(c, T, n) { const k = S.followConstants(c), out = []; let x = 0, u = 0; const h = T / n; for (let i = 0; i <= n; i++) { out.push(x); if (k.rate) x = 1 - Math.exp(-k.rate * h * (i + 1)); else for (let j = 0; j < 8; j++) { u += (k.stiffness * (1 - x) - k.damping * u) * (h / 8); x += u * (h / 8); } } return out; }
  function drawFollow() {
    const g = $('#gFollow'); if (!g || !g.offsetParent) return; const f = fit($('canvas', g)); if (!f) return;
    const T = 3, r = response(v, T, 300), top = 44, base = f.h - 10, Y = (y) => base - (base - top) * y;
    f.x.fillStyle = SOFT; f.x.fillRect(0, Y(1), f.w, 1); const tx = (v.time / 1000 / T) * f.w; f.x.fillRect(tx, top - 14, 1, base - top + 14);
    f.x.beginPath(); r.forEach((y, i) => f.x[i ? 'lineTo' : 'moveTo']((i / 300) * f.w, Y(y))); f.x.strokeStyle = LINE; f.x.lineWidth = 1.5; f.x.stroke();
    const iy = r[Math.min(300, Math.round((v.time / 3000) * 300))]; f.x.beginPath(); f.x.arc(tx, Y(iy), 5, 0, 7); f.x.fillStyle = '#fafaf9'; f.x.fill();
    const cap = g.querySelectorAll('.cap span'); cap[0].textContent = v.follow === 'spring' ? 'Drag: right is slower, up goes past' : 'Drag: right is slower'; cap[1].textContent = '3 s';
  }
  // the brush on a plain grid, so each tool reads at a glance
  function mesh(f, c, cell, r) { // cell and r, the brush radius, in pixels of the picture
    if (!f) return; const k = r / (c.liqSize / 2), W = f.w / k, H = f.h / k, nx = Math.round(f.w / cell), ny = Math.round(f.h / cell);
    const g = S.liquify(c, [{ x: W / 2, y: H / 2, w: 1, vx: 0.85, vy: 0 }], 0.1), at = (x, y) => { const m = c.liq ? g(x, y) : [0, 0]; return [(x + m[0]) * k, (y + m[1]) * k]; };
    f.x.strokeStyle = 'rgba(255,255,255,.5)'; f.x.lineWidth = 1; f.x.beginPath();
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= 60; j++) f.x[j ? 'lineTo' : 'moveTo'](...at((i / nx) * W, (j / 60) * H));
    for (let i = 0; i <= ny; i++) for (let j = 0; j <= 120; j++) f.x[j ? 'lineTo' : 'moveTo'](...at((j / 120) * W, (i / ny) * H));
    f.x.stroke();
  }
  function drawMesh() {
    const g = $('#gMesh'); if (!g || !g.offsetParent) return; const cv = $('canvas', g), f = fit(cv); if (!f) return;
    mesh(f, v, 13.5, 14 + 76 * Math.sqrt(v.liqSize / 1800)); g.querySelector('.cap span').textContent = 'Drag: up bloats, down pinches, out grows'; g.classList.toggle('off', !v.liq);
  }
  function drawGraphs() { if (!cells.length) return; liveGraph(); drawFollow(); drawMesh(); }
  function dragger(id, fn) { const g = $(id); g.addEventListener('pointerdown', (e) => { e.preventDefault(); g.setPointerCapture(e.pointerId); const s = { x: e.clientX, y: e.clientY, v: { ...v }, w: g.clientWidth, h: g.clientHeight, side: e.clientX < g.getBoundingClientRect().left + g.clientWidth / 2 ? -1 : 1 }; const mv = (m) => fn(m.clientX - s.x, m.clientY - s.y, s), up = () => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); }; g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); }); }
  dragger('#gShape', (dx, dy, s) => change({ reach: +clamp(s.v.reach + ((dx * s.side) / s.w) * 100, 2, 45).toFixed(1), stretch: Math.round(clamp(s.v.stretch - dy, 0, 100)) }));
  dragger('#gMesh', (dx, dy, s) => { if (!v.liq) return; change({ liqBloat: Math.round(clamp(s.v.liqBloat - dy, -100, 100)), liqSize: Math.round(clamp(s.v.liqSize + ((dx * s.side) / s.w) * 1800, 80, 1800)) }); showAlone('liqSize'); });
  dragger('#gFollow', (dx, dy, s) => change({ time: Math.round(clamp(s.v.time + (dx / s.w) * 3000, 60, 3000) / 10) * 10, ...(v.follow === 'spring' ? { past: Math.round(clamp(s.v.past - dy, 0, 100)) } : {}) }));

  // ---------- notes, send back
  const notes = $('#notes'); notes.value = st.get().notes; notes.oninput = () => st.set({ notes: notes.value });
  function shipped() {
    const f = S.followConstants(v), o = {}; for (const c of ALL) o[c.k] = v[c.k];
    o.followConstants = f.rate ? { rate: +f.rate.toFixed(2) } : { stiffness: +f.stiffness.toFixed(1), damping: +f.damping.toFixed(2), mass: 1 };
    if (v.intro) o.introBezier = S.EASES[v.introEase].css; return o;
  }
  $('#sendBtn').onclick = () => {
    const say = (c, x) => (c.opts ? c.opts.find((o) => o[0] === x)[1] : typeof x === 'boolean' ? (x ? 'on' : 'off') : x + (c.unit ? (c.unit === '%' ? '%' : ' ' + c.unit) : ''));
    const name = {}; Object.values(GROUPS).flat().forEach(([, g, i]) => Array.isArray(i) && i.forEach((c) => (name[c.k] = g)));
    const ch = ALL.filter((c) => v[c.k] !== START[c.k]).map((c) => `${name[c.k]}, ${c.name}: ${say(c, v[c.k])} (was ${say(c, START[c.k])})`);
    const n = notes.value.trim();
    Tool.send('Send back to the chat', `Wordmark stretch, Hero option 4\n\n${ch.length ? 'Changed\n' + ch.join('\n') : 'Nothing changed. These are the starting values.'}${n ? '\n\nNotes\n' + n : ''}\n\nAll values\nconst WORDMARK_STRETCH = ${JSON.stringify(shipped(), null, 2)};`);
  };

  $('.panel').addEventListener('input', (e) => { if (e.target.closest('.pane') && !/^(notes|keepName|scroll)$/.test(e.target.id)) showAlone(e.target.dataset.k); });
  $('[data-grip]').addEventListener('dblclick', () => { $('[data-part=panel]').style.width = ''; st.set({ panelW: 0 }); });
  Tool.shell(st); Tool.tabs(st);
  document.addEventListener('click', (e) => { if (e.target.closest('[role=tab],[data-collapse],[data-open]')) sync(); });
  layout(); sync(); showPlay(); $('#calmNote').hidden = !still();
  new ResizeObserver(() => { cells.forEach((c) => c.size()); calm = false; drawGraphs(); }).observe($('#view'));
  for (const p of ['#paneMotion', '#paneLiquify']) new ResizeObserver(() => drawGraphs()).observe($(p));
  document.fonts && document.fonts.ready.then(() => (calm = false));
  if (v.intro) loadIn();
  requestAnimationFrame((n) => { prev = n; tick(n); });
  window.__t = { get v() { return v; }, cells: () => cells, START, ALL, PRESETS, change };
})();
