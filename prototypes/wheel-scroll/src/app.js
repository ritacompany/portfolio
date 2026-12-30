// The tool around the pages: which page, today or new, the two numbers, the recorder, saving and send back.
(() => {
  const $ = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  const PAGES = { home: 'works/page.html', haven: 'pages/haven/index.html', framework: 'pages/mondai/framework/index.html', mondai: 'pages/mondai/index.html' };
  const RANGE = { top: [1, 8, 0.5], weight: [1, 10, 1], distance: [0.5, 1.5, 0.1] }, REC = window.WheelScroll.DEFAULTS;
  const STARTS = { light: { top: 4, weight: 3, distance: 1 }, mine: { top: REC.top, weight: REC.weight, distance: REC.distance }, heavy: { top: 2, weight: 8, distance: 1 } };
  const STEPS = [
    ['mouse-slow', 'Mouse: one click of the wheel at a time, slowly'], ['mouse-normal', 'Mouse: scroll as you would to read'], ['mouse-flick', 'Mouse: a few hard flicks'],
    ['pad-slow', 'Trackpad: scroll as you would to read'], ['pad-flick', 'Trackpad: a few hard flicks'],
  ];
  const st = Tool.store('scroll-feel-tool-2', { page: 'home', on: true, top: REC.top, weight: REC.weight, distance: REC.distance, device: 'auto', recs: {}, stepAt: 'mouse-slow', at: 0 });
  const s = () => st.get(), frame = $('#frame');

  // ---- saving: this browser at once, and the page's own store when it has one, so Claude can read it
  let db = null, timer = 0, heard = false; const waiting = new Map();
  const flush = async () => {
    if (!db || !waiting.size) return;
    const jobs = [...waiting]; waiting.clear(); let ok = true;
    for (const [path, data] of jobs) try { await db.doc(path).set(data); } catch { ok = false; }
    $('#saved').textContent = ok ? 'Saved' : 'Saved in this browser';
  };
  const keep = (path, data) => { waiting.set(path, JSON.parse(JSON.stringify(data))); clearTimeout(timer); timer = setTimeout(flush, 800); };
  const values = () => { const { page, on, top, weight, distance, device } = s(); return { page, on, top, weight, distance, device }; };
  const change = (p) => { heard = true; st.set({ ...p, at: Date.now() }); $('#saved').textContent = 'Saved'; keep('tool/state-2', { ...values(), at: s().at }); draw(); };
  (async () => {
    try { db = window.claude && window.claude.use ? await window.claude.use('db') : null; } catch { db = null; }
    if (!db) return;
    try {
      const d = await db.doc('tool/state-2').get();
      if (d.exists && !heard && d.data().at > s().at) { const was = s().page; st.set(d.data()); draw(); if (s().page !== was) open(s().page); }
    } catch {}
    flush();
  })();

  // ---- the page
  let smooth = true, kind = '', using = [];
  const push = () => frame.contentWindow && frame.contentWindow.postMessage({ feelSet: { on: s().on, top: s().top, weight: s().weight, distance: s().distance, device: s().device } }, '*');
  const open = (p) => { $('#kind').textContent = 'Opening the page'; $('#fast').textContent = ''; frame.src = PAGES[p]; };
  const size = () => ({ w: innerWidth, h: innerHeight, dpr: devicePixelRatio });
  addEventListener('message', (e) => {
    const m = e.data; if (e.source !== frame.contentWindow || !m) return;
    if (m.work && m.ready) frame.contentWindow.postMessage({ work: 1, set: window.WORKS_SET }, '*'); // Home's turning objects
    if (!m.feel) return;
    if (PAGES[m.ready]) {
      smooth = m.smooth; if (m.ready !== s().page) change({ page: m.ready }); push(); // a link inside the page moved to another one
      $('#kind').textContent = smooth ? 'Scroll the page' : 'Less motion is on'; $('#fast').textContent = smooth ? '' : 'Smooth scroll is off';
    }
    if (m.press) menu(false);
    if (m.key) key(m.key);
    if (m.events && m.events.length) { kind = m.events.at(-1).k; using = using.concat(m.events).slice(-400); keep('recordings/while-using', { events: using, at: Date.now(), screen: size(), scroll: values(), agent: navigator.userAgent }); }
    if (typeof m.fast === 'number' && smooth) {
      const k = s().device === 'auto' ? kind : s().device;
      $('#kind').textContent = k === 'wheel' ? 'Mouse wheel, fastest' : k === 'pad' ? 'Trackpad, fastest' : 'Fastest';
      $('#fast').textContent = m.fast.toFixed(1) + ' screens a second';
    }
  });

  // ---- controls
  const say = { top: (v) => String(v), weight: (v) => String(v), distance: (v) => Math.round(v * 100) + '%' }, tip = { top: 'The fastest the wheel moves the page, in screens a second. A flick still goes as far, it takes longer', weight: '1 is light, 10 is very heavy: slower to get going and longer to settle', distance: 'How far a flick goes' };
  function draw() {
    const v = s(), recording = !$('#rec').hidden;
    all('[data-page]').forEach((b) => b.setAttribute('aria-pressed', String(!recording && b.dataset.page === v.page)));
    all('[data-on]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.on === '1') === v.on)));
    all('[data-step]').forEach((el) => {
      const k = el.dataset.step, [lo, hi] = RANGE[k];
      el.querySelector('b').textContent = say[k](v[k]); el.classList.toggle('off', !v.on);
      el.title = tip[k];
      el.querySelector('[data-d="-1"]').disabled = v[k] <= lo; el.querySelector('[data-d="1"]').disabled = v[k] >= hi;
    });
    all('[data-start]').forEach((b) => { const p = STARTS[b.dataset.start]; b.setAttribute('aria-current', String(p.top === v.top && p.weight === v.weight && p.distance === v.distance)); });
    all('[data-device]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.device === v.device)));
    $('#recBtn').setAttribute('aria-pressed', String(recording));
    push();
  }
  all('[data-page]').forEach((b) => b.addEventListener('click', () => {
    const back = !$('#rec').hidden, same = b.dataset.page === s().page; done(); $('#rec').hidden = true; change({ page: b.dataset.page });
    if (!same || !back) open(b.dataset.page);
  }));
  all('[data-on]').forEach((b) => b.addEventListener('click', () => change({ on: b.dataset.on === '1' })));
  // a number changed while Today is showing would do nothing, so it switches to New
  all('[data-step] button').forEach((b) => b.addEventListener('click', () => {
    const k = b.closest('[data-step]').dataset.step, [lo, hi, by] = RANGE[k];
    change({ on: true, [k]: Math.round(Math.min(hi, Math.max(lo, s()[k] + by * b.dataset.d)) * 10) / 10 });
  }));
  all('[data-start]').forEach((b) => b.addEventListener('click', () => change({ on: true, ...STARTS[b.dataset.start] })));
  all('[data-device]').forEach((b) => b.addEventListener('click', () => change({ device: b.dataset.device })));
  const menu = (o) => { $('#menu').hidden = !o; $('#more').setAttribute('aria-expanded', String(o)); };
  $('#more').addEventListener('click', () => menu($('#menu').hidden));
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#menu,#more')) menu(false); });
  const tuck = (o) => { menu(false); $('#bar').hidden = o; $('#show').hidden = !o; };
  $('#hide').addEventListener('click', () => { tuck(true); $('#show').focus({ preventScroll: true }); });
  $('#show').addEventListener('click', () => { tuck(false); $('#hide').focus({ preventScroll: true }); });

  // ---- full screen: the page takes the window, and the whole display when the browser allows it
  const full = (o) => {
    if (o) { done(); $('#rec').hidden = true; }
    $('#feel').classList.toggle('is-full', o); menu(false);
    try {
      if (o && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
      else if (!o && document.fullscreenElement) document.exitFullscreen().catch(() => {});
    } catch {}
    if (!o) tuck(false);
    draw();
  };
  $('#full').addEventListener('click', () => full(true)); $('#exit').addEventListener('click', () => full(false));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && $('#feel').classList.contains('is-full')) full(false); });
  function key(k) {
    if (document.querySelector('dialog[open]')) return;
    const f = $('#feel').classList.contains('is-full');
    if (/^t$/i.test(k)) change({ on: !s().on });
    else if (/^f$/i.test(k)) full(!f);
    else if (k === 'Escape') { if (!$('#menu').hidden) menu(false); else if (f) full(false); }
  }
  addEventListener('keydown', (e) => { if (!e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) key(e.key); });

  // ---- recorder: scroll on the box; 1.2 s of quiet ends a row and moves to the next. One slow click at a time needs longer.
  let run = [], runTimer = 0, sort = null;
  const nums = (r) => {
    const ys = r.map((e) => Math.abs(e.y)).filter(Boolean), gaps = r.slice(1).map((e, i) => e.t - r[i].t).filter((g) => g < 200).sort((a, b) => a - b);
    return { count: r.length, small: ys.length ? Math.min(...ys) : 0, big: ys.length ? Math.max(...ys) : 0, gap: gaps.length ? gaps[gaps.length >> 1] : 0, wheel: r.filter((e) => e.k === 'wheel').length / r.length };
  };
  const tidy = (v) => (v < 10 && v % 1 ? v.toFixed(1) : String(Math.round(v)));
  const tale = (n) => `${n.count} ${n.count === 1 ? 'event' : 'events'}, from ${tidy(n.small)} to ${tidy(n.big)} pixels${n.gap ? `, one every ${tidy(n.gap)} ms` : ''}. Read as ${n.wheel > 0.5 ? 'a mouse wheel' : 'a trackpad'}.`;
  function plot(r) {
    const svg = $('#plot'), w = svg.clientWidth || 600, h = svg.clientHeight || 200, t0 = r.length ? r[0].t : 0, len = Math.max(500, r.length ? r.at(-1).t - t0 : 0), big = Math.max(20, ...r.map((e) => Math.abs(e.y)));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = r.map((e) => { const y = Math.max(1, Math.abs(e.y) / big * (h - 8)); return `<rect x="${(2 + (e.t - t0) / len * (w - 4)).toFixed(1)}" y="${(h - y).toFixed(1)}" width="2" height="${y.toFixed(1)}" rx="1" fill="${e.k === 'wheel' ? '#fafaf9' : 'rgba(250,250,249,.5)'}"/>`; }).join('');
  }
  function drawRec() {
    const v = s(), nav = $('#steps'), had = nav.contains(document.activeElement); nav.textContent = '';
    for (const [id, name] of STEPS) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'row'; b.dataset.rec = id; b.setAttribute('aria-current', String(id === v.stepAt));
      b.append(Object.assign(document.createElement('span'), { textContent: name }), Object.assign(document.createElement('i'), { textContent: v.recs[id] ? 'Done' : '' }));
      b.addEventListener('click', () => { done(); st.set({ stepAt: id }); drawRec(); }); nav.append(b); if (had && id === v.stepAt) b.focus({ preventScroll: true });
    }
    const r = v.recs[v.stepAt]; $('#padSay').textContent = STEPS.find((x) => x[0] === v.stepAt)[1]; plot(r || []);
    $('#padSub').textContent = r ? tale(nums(r)) + ' Scroll again to replace it.' : 'Put the pointer here and scroll.';
    $('#recNote').textContent = STEPS.some((x) => !v.recs[x[0]]) ? 'Skip any row you have no device for. Everything saves by itself.' : 'All five are saved. Nothing else to do here.';
  }
  function done() {
    clearTimeout(runTimer); if (!run.length) return;
    const id = s().stepAt, r = run.slice(0, 600), recs = { ...s().recs, [id]: r }; run = [];
    st.set({ recs }); keep('recordings/' + id, { events: r, at: Date.now(), screen: size(), agent: navigator.userAgent }); drawRec();
    const next = STEPS.find((x) => !recs[x[0]]);
    if (next) setTimeout(() => { if (!run.length && s().stepAt === id) { st.set({ stepAt: next[0] }); drawRec(); } }, 1800);
  }
  $('#pad').addEventListener('wheel', (e) => {
    e.preventDefault(); if (!run.length) sort = window.WheelScroll.sorter();
    const y = e.deltaY, x = e.deltaX; run.push({ t: Math.round(e.timeStamp * 10) / 10, y, x, m: e.deltaMode, w: e.wheelDeltaY, k: sort(e) });
    $('#padSub').textContent = `${run.length} ${run.length === 1 ? 'event' : 'events'}`; if (run.length % 3 === 1) plot(run);
    clearTimeout(runTimer); runTimer = setTimeout(done, s().stepAt === 'mouse-slow' ? 2500 : 1200);
  }, { passive: false });
  $('#recBtn').addEventListener('click', () => { const o = $('#rec').hidden; done(); $('#rec').hidden = !o; menu(false); draw(); if (o) drawRec(); });
  addEventListener('resize', () => { if (!$('#rec').hidden && !run.length) drawRec(); });

  // ---- send back
  $('#send').addEventListener('click', () => {
    done(); const v = s(), lines = ['Scroll feel', `Scroll: ${v.on ? 'New' : 'Today'}`, `Top speed: ${v.top} screens a second`, `Weight: ${v.weight} of 10`, `Distance: ${say.distance(v.distance)}`, `Scrolling read as: ${{ auto: 'worked out', wheel: 'always a mouse wheel', pad: 'always a trackpad' }[v.device]}`];
    for (const [id, name] of STEPS) if (v.recs[id]) lines.push(`${name}: ${tale(nums(v.recs[id]))}`);
    if (!Object.keys(v.recs).length) lines.push('Nothing recorded yet');
    keep('tool/sent', { ...values(), text: lines.join('\n'), at: Date.now() }); Tool.send('Send this back', lines.join('\n'));
  });
  addEventListener('pagehide', () => { done(); flush(); });

  draw(); open(s().page);
})();
