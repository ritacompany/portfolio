// The page around the screen: which way in, which background, how it feels, and three ways to watch it. The story itself is in story.js.
import LAPTOPS from '../../work-animations/data/laptops.json';
import { DEFAULTS, LIMITS, draw, tidy } from './story.js'; import { load, make, PICTURES } from './load.js'; import { Player } from './player.js';
const $ = (id) => document.getElementById(id), all = (s) => [...document.querySelectorAll(s)], esc = (t) => { const p = document.createElement('p'); p.textContent = t; return p.innerHTML; };
const INTOS = [
  { id: 'line', name: 'Loading line', pick: 1, what: 'The M pulls straight into a loading bar. The desktop loads inside the bar, then the bar opens into the whole screen.' },
  { id: 'dock', name: 'Into the dock', what: 'The whole green picture shrinks and lands in the dock as the Mondai app. The pointer opens it from there.' },
  { id: 'signal', name: 'Breaks into blocks', what: 'The M breaks up like your glitch pictures. The blocks spread from the line and sharpen into the desktop.' },
  { id: 'part', name: 'The M opens up', what: 'The desktop loads along the M itself. Then the M swells until it fills the screen.' },
];
const BGS = [{ id: 'blocks', name: 'Blocks' }, { id: 'streaks', name: 'Streaks' }, { id: 'bands', name: 'Bands' }];
const FEEL = [['wait', 'The M stays for', .1, 's'], ['speed', 'Speed', 5, '%'], ['push', 'How far it zooms in', 5, '%'], ['pointer', 'Pointer size', 5, '%'], ['hold', 'Holds at the end', .5, 's'], ['slow', 'Laptop turns slower while it plays', 5, '%']];
const BACK = [['bright', 'Brightness', 5, '%'], ['colour', 'Colour', 5, '%'], ['hue', 'Shift the colours', 5, '°'], ['soft', 'Blur', 1, '%'], ['zoom', 'Zoom', 5, '%'], ['side', 'Left to right', 1, '%'], ['move', 'Drift', 5, '%']];
const st = Tool.store('laptop-screen-v1', { view: 'card', w: 'fill', s: {}, laptop: LAPTOPS[0].name, turns: true, rate: 1, notes: '', owns: [], mine: 0, at: 0, panelHidden: false });
const S = () => st.get(), own = () => S().owns[S().mine] || '', screen = () => tidy({ ...S().s, bg: S().s.bg === 'own' && !own() ? 'blocks' : S().s.bg }), laptop = () => LAPTOPS.find((l) => l.name === S().laptop) || LAPTOPS[0];

// ---- the live copy of the home page
let full = false, asked = false, ready = false, note = ''; const app = document.querySelector('.app'), frame = $('frame'), say = (m) => frame.contentWindow?.postMessage({ work: 1, ...m }, '*');
const push = () => ready && say({ set: { title: false, turn: S().turns ? 'spin' : 'still', scroll: S().turns ? 'flick' : 'alone', arrive: 'none', rate: S().rate, laptop: laptop().s, screen: screen(), own: own() } });
const loadHome = () => { if (frame.getAttribute('src')) return; frame.src = 'home/page.html'; setTimeout(() => { if (!ready) $('wait').textContent = 'Still loading. The 3D parts can take a moment.'; }, 12000); };
addEventListener('message', (e) => { if (e.source !== frame.contentWindow || !e.data?.work) return; if (e.data.key) press(e.data.key); if (e.data.ready) { ready = true; push(); say({ home: 1 }); $('wait').hidden = true; if (e.data.reduced) note = 'Your computer asks for less motion, so the card rests on a still picture.'; paint(); } });
function fit() { if (S().view !== 'card') return size(); const box = $('box'); if (full) { for (const e of [frame, box]) Object.assign(e.style, { width: innerWidth + 'px', height: innerHeight + 'px', transform: 'none' }); return; }
  const live = $('live'), W = live.clientWidth, H = innerWidth > 900 ? live.clientHeight : Math.round(innerHeight * .62); if (S().w === 'fill') { const w = innerWidth > 900 ? Math.max(W, 1080) : W, k = W / w; /* beside the panel the page keeps its three cards */ Object.assign(frame.style, { width: w + 'px', height: H / k + 'px', transform: k < 1 ? `scale(${k})` : 'none' }); Object.assign(box.style, { width: W + 'px', height: H + 'px' }); return; }
  const w = +S().w, h = w === 390 ? 844 : w === 768 ? 1024 : 900, k = Math.min(1, W / w, H / h); Object.assign(frame.style, { width: w + 'px', height: h + 'px', transform: `scale(${k})` }); Object.assign(box.style, { width: w * k + 'px', height: h * k + 'px' }); }
new ResizeObserver(fit).observe($('stage')); addEventListener('resize', fit);
// a much narrower or wider page stacks its cards differently, so bring the laptop's card back into view
let wide = 0, back = 0; new ResizeObserver(() => { const w = frame.clientWidth; if (!w || Math.abs(w - wide) < 40) return; const first = !wide; wide = w; if (first) return; clearTimeout(back); back = setTimeout(() => ready && say({ home: 1 }), 300); }).observe(frame);

// ---- the screen by itself, large, and all four ways in side by side. They share one clock and one set of pictures
const SHAPE = 1.6, calm = matchMedia('(prefers-reduced-motion: reduce)'), P = new Player({}); let kits = null, look = '', paused = calm.matches, raf = 0, last = 0;
$('four').innerHTML = INTOS.map((o) => `<button class="way" type="button" data-into="${o.id}"><canvas aria-hidden="true"></canvas><span class="t"><b>${o.name}</b>${o.pick ? '<i>Claude’s pick</i>' : ''}</span><span class="d">${o.what}</span></button>`).join('');
const four = all('.way').map((b) => ({ id: b.dataset.into, c: b.querySelector('canvas') })), big = { c: $('big') };
async function pictures() { const s = screen(), key = [s.bg, s.bright, s.colour, s.hue, s.soft, s.zoom, s.side, s.bg === 'own' ? own().length + own().slice(-40) : ''].join(); if (key === look) return; look = key; await load(); const k = await make(s, SHAPE, own()); if (key !== look) return; kits = k; big.k = { ...k.big }; for (const f of four) f.k = { ...k.big, _l: null, layer: null }; stage(); }
const shown = () => (S().view === 'large' ? [big] : S().view === 'four' ? four : []);
function size() { const d = Math.min(devicePixelRatio, 2); for (const x of shown()) { const w = Math.round(Math.min(x.c.clientWidth * d, x === big ? 2400 : 1200)); if (w && x.c.width !== w) { x.c.width = w; x.c.height = Math.round(w / SHAPE); } } stage(); }
// every way in has its own length, so in the grid each one is moved to the same beat after the M
function stage() { if (!kits) return; for (const x of shown()) { if (!x.c.width) continue; const s = { ...screen(), ...(x.id ? { into: x.id } : {}) }; if (x.id) { x.p ??= new Player(s); if (JSON.stringify(x.p.S) !== JSON.stringify(s)) x.p.set(s); draw(x.c.getContext('2d'), x.c.width, x.c.height, x.p.t, s, x.k); } else draw(x.c.getContext('2d'), x.c.width, x.c.height, P.t, s, x.k); } }
function frameNow(now) { raf = 0; if (paused || document.hidden || !shown().length) return; const dt = Math.min(.1, (now - last) / 1000) * S().rate; last = now; if (S().view === 'four') for (const x of four) x.p?.tick(dt); else { P.tick(dt); if (document.activeElement !== $('at')) $('at').value = P.t; } stage(); raf = requestAnimationFrame(frameNow); }
const roll = () => { if (!raf && !paused && shown().length) { last = performance.now(); raf = requestAnimationFrame(frameNow); } };
document.addEventListener('visibilitychange', roll);
const again = () => { if (S().view === 'card') return say({ set: { restart: 1 } }); P.restart(); for (const x of four) x.p?.restart(); paused = false; paint(); };

// ---- lists and controls
const slider = ([k, n, step, u]) => `<div class="slide"><label class="nf wide"><span class="nl">${n}</span><input type="number" min="${LIMITS[k][0]}" max="${LIMITS[k][1]}" step="${step}" data-f="${k}" style="text-align:right"><span class="u">${u}</span></label><input type="range" min="${LIMITS[k][0]}" max="${LIMITS[k][1]}" step="${step}" data-r="${k}" aria-label="${n}"></div>`;
$('feel').innerHTML = FEEL.map(slider).join(''); $('back').innerHTML = BACK.map(slider).join('');
$('ways').innerHTML = INTOS.map((o) => `<button class="row" type="button" data-into="${o.id}" title="${o.what}"><span>${o.name}</span>${o.pick ? '<i>Claude’s pick</i>' : ''}</button>`).join('');
$('laptops').innerHTML = LAPTOPS.map((l) => `<button class="row" type="button" data-laptop="${esc(l.name)}"><span>${esc(l.name)}</span>${l.mine ? '<i>yours</i>' : ''}</button>`).join('');
function paint() {
  const s = S(), v = screen(), on = (sel, k, val) => all(sel).forEach((b) => b.setAttribute(b.classList.contains('row') ? 'aria-current' : 'aria-pressed', String(b.dataset[k] === String(val))));
  on('[data-into]', 'into', v.into); on('[data-open-how]', 'openHow', v.open); $('pics').querySelectorAll('[data-mine]').forEach((b) => b.remove()); s.owns.forEach((src, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pic'; b.dataset.mine = i; b.style.backgroundImage = `url(${src})`; b.innerHTML = `<span>Yours ${i + 1}</span>`; b.setAttribute('aria-pressed', String(v.bg === 'own' && i === s.mine)); $('pics').append(b); }); on('[data-bg]', 'bg', v.bg); on('[data-laptop]', 'laptop', laptop().name); on('.top [data-view]', 'view', s.view); on('[data-w]', 'w', s.w); on('[data-rate]', 'rate', s.rate); on('[data-turns]', 'turns', s.turns ? 'yes' : 'no');
  $('about').textContent = INTOS.find((o) => o.id === v.into).what; for (const i of all('[data-f],[data-r]')) if (document.activeElement !== i) i.value = v[i.dataset.f || i.dataset.r]; $('openHint').textContent = v.open === 'already' && v.into === 'dock' ? 'Here the browser comes out of the dock by itself.' : '';
  $('dropOwn').hidden = v.bg !== 'own'; $('dropOwn').textContent = `Remove yours ${s.mine + 1}`; $('add').disabled = s.owns.length >= 6;
  app.dataset.view = $('stage').dataset.view = s.view; $('stage').dataset.fill = String(s.view === 'card' && s.w === 'fill'); $('live').hidden = s.view !== 'card'; $('large').hidden = s.view !== 'large'; $('four').hidden = s.view !== 'four'; $('widths').hidden = s.view !== 'card'; $('scrub').hidden = s.view !== 'large'; $('pause').hidden = s.view === 'card'; $('pause').textContent = paused ? 'Play' : 'Pause'; $('calm').textContent = s.view === 'card' ? note : ''; $('again').hidden = s.view === 'card' && !!note;
  P.set(v); $('at').max = P.p.end - .01; if (document.activeElement !== $('notes')) $('notes').value = s.notes; if (s.view === 'card') loadHome(); else pictures(); fit(); roll();
}
// Large and All four carry on from the same moment
function carry(to) { const from = S().view, one = from === 'large' ? P : from === 'four' ? four.find((f) => f.id === screen().into)?.p : null, at = one?.where(); if (!one || to === from || to === 'card') return; for (const x of to === 'large' ? [{ p: P }] : four) { x.p ??= new Player({ ...screen(), into: x.id }); x.p.t = at ? Math.min(x.p.p.end - .01, x.p.p[at[0]] + at[1]) : one.t; } $('at').value = P.t; }
const change = (p) => { if (p.view) carry(p.view); st.set({ ...p, at: Date.now() }); paint(); push(); keep(); }, set = (p, start) => { change({ s: { ...S().s, ...p } }); if (start) again(); };
// a change to the background shows the whole desktop, so it can be seen at once
const seen = () => { P.show(); for (const x of four) x.p?.show(); if (S().view === 'card') say({ set: { show: 1 } }); else stage(); }, back_ = (p) => { set(p); seen(); }, isBack = (k) => BACK.some((f) => f[0] === k);
document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.into) { set({ into: d.into }, S().view !== 'four'); if (b.classList.contains('way')) toast(INTOS.find((o) => o.id === d.into).name + ' is picked'); } else if (d.openHow) set({ open: d.openHow }, true); else if (d.bg) back_({ bg: d.bg }); else if (d.mine) { st.set({ mine: +d.mine }); back_({ bg: 'own' }); } else if (d.laptop) change({ laptop: d.laptop, view: 'card' }); else if (d.view) change({ view: d.view }); else if (d.w) { change({ w: d.w }); setTimeout(() => say({ home: 1 }), 250); } else if (d.rate) change({ rate: +d.rate }); else if (d.turns) change({ turns: d.turns === 'yes', view: 'card' }); });
all('[data-f]').forEach((i) => { i.addEventListener('input', () => { const v = +i.value; if (i.value !== '' && Number.isFinite(v)) (isBack(i.dataset.f) ? back_ : set)({ [i.dataset.f]: Math.max(+i.min, Math.min(+i.max, v)) }); }); i.addEventListener('blur', () => { i.value = screen()[i.dataset.f]; }); });
all('[data-r]').forEach((i) => i.addEventListener('input', () => (isBack(i.dataset.r) ? back_ : set)({ [i.dataset.r]: +i.value })));
$('resetFeel').onclick = () => set(Object.fromEntries(FEEL.map(([k]) => [k, DEFAULTS[k]]))); $('resetBack').onclick = () => back_(Object.fromEntries(BACK.map(([k]) => [k, DEFAULTS[k]])));
$('again').onclick = again; $('pause').onclick = () => { paused = !paused; paint(); }; $('at').oninput = () => { paused = true; P.stay = 0; P.t = +$('at').value; $('pause').textContent = 'Play'; stage(); }; $('notes').oninput = () => { st.set({ notes: $('notes').value, at: Date.now() }); keep(); };
let bye = 0; const toast = (t) => { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(bye); bye = setTimeout(() => $('toast').classList.remove('on'), 1600); };
// a picture of their own, made small enough to keep with the page
$('add').onclick = () => $('file').click(); $('file').onchange = async () => { const files = [...$('file').files], got = []; $('file').value = ''; for (const f of files) { try { const im = await createImageBitmap(f), k = Math.min(1, 1200 / im.width), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); got.push(c.toDataURL('image/jpeg', .78)); } catch {} }
  $('msg').textContent = got.length < files.length ? (files.length === 1 ? 'That file could not be opened as a picture.' : 'Some of those could not be opened as pictures.') : ''; if (!got.length) return; const owns = [...S().owns, ...got].slice(0, 6); st.set({ owns, mine: owns.length - 1 }); back_({ bg: 'own' }); };
$('dropOwn').onclick = () => { const owns = S().owns.filter((_, i) => i !== S().mine); st.set({ owns, mine: Math.max(0, S().mine - 1) }); back_({ bg: owns.length ? 'own' : 'blocks' }); };

// ---- hand back
const words = () => { const v = screen(), line = (l) => l.map(([k, n, , u]) => `${n[0].toLowerCase() + n.slice(1)} ${v[k]}${u === 's' ? ' s' : u}`).join(', '); return ['The laptop screen, my pick', `From the M to the desktop: ${INTOS.find((o) => o.id === v.into).name}`, `The browser: ${v.open === 'click' ? 'the pointer opens it from the dock' : 'already open'}`, `Background: ${BGS.find((b) => b.id === v.bg)?.name || `my own picture, number ${S().mine + 1}`}, ${line(BACK)}`, `Feel: ${line(FEEL)}`, `Laptop: ${laptop().name}, ${S().turns ? 'turning' : 'standing still'}`, ...(S().notes.trim() ? ['', 'Notes:', S().notes.trim()] : []), '', JSON.stringify({ laptopScreen: 1, screen: v, laptop: laptop().name, turns: S().turns })].join('\n'); };
$('send').onclick = () => { const text = words(); Tool.send('Send back to the chat', text); doc('sent').then((d) => d?.set({ text, at: Date.now() })).catch(() => {}); };
// also kept with the page, so another computer opens where they left off
let db, t = 0; const doc = async (id) => { db ??= window.claude?.use ? window.claude.use('db').catch(() => null) : Promise.resolve(null); return (await db)?.doc('screen/' + id) || null; };
function keep() { clearTimeout(t); t = setTimeout(() => { const { owns, mine, panelHidden, panelW, w, ...rest } = S(); doc('state').then((d) => d?.set(JSON.parse(JSON.stringify(rest)))).catch(() => {}); }, 900); }
doc('state').then((d) => d?.get()).then((x) => { const v = x?.exists && x.data(); if (v && v.s && v.at > (S().at || 0)) { st.set(v); paint(); push(); } }).catch(() => {});

// ---- full screen, as in the mouse tool
addEventListener('keydown', (e) => { if (e.target.closest('input:not([type=range]),textarea,dialog') || e.metaKey || e.ctrlKey || e.altKey) return; press(e.key); });
function press(k) { if (k === 'Escape') return full && goFull(false); if (String(k).toLowerCase() === 'f') return goFull(!full); if (k === ' ' && S().view !== 'card' && document.activeElement === document.body) { paused = !paused; paint(); } }
function goFull(on) { if (on === full) return; full = on; app.classList.toggle('full', on); app.classList.remove('tuning', 'tucked'); bars(); if (on) { asked = false; document.documentElement.requestFullscreen?.().then(() => { asked = true; if (!full) document.exitFullscreen().catch(() => {}); }, () => {}); } else if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); paint(); if (on && innerWidth <= 900) setTimeout(() => say({ home: 1 }), 200); $(on ? 'noFull' : 'goFull').focus({ preventScroll: true }); }
const bars = () => { const c = app.classList; $('tune').setAttribute('aria-pressed', String(c.contains('tuning'))); $('tuck').textContent = c.contains('tucked') ? 'Show the bar' : 'Hide'; };
$('goFull').onclick = () => goFull(true); $('noFull').onclick = () => goFull(false); $('tune').onclick = () => { app.classList.toggle('tuning'); bars(); if (innerWidth <= 900 && app.classList.contains('tuning')) say({ look: $('bar').getBoundingClientRect().top }); }; $('tuck').onclick = () => { app.classList.toggle('tucked'); app.classList.remove('tuning'); bars(); };
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && asked && full) { asked = false; goFull(false); } });
document.addEventListener('click', (e) => { if (full && e.target.closest('[data-collapse=panel]')) { e.stopPropagation(); app.classList.remove('tuning'); bars(); $('tune').focus(); } }, true);
for (const b of BGS) document.querySelector(`[data-bg=${b.id}]`).style.backgroundImage = `url(${PICTURES[b.id]})`;
Tool.shell(st); Tool.tabs(st); Tool.numbers(); paint(); window.__tool = { S, screen, words, P, four, get ready() { return ready; }, get kits() { return !!kits; }, get paused() { return paused; } };
