// The page around the live copy: which idea, which arrival, which laptop and the shared numbers. The motion itself is in home.js.
import LAPTOPS from '../data/laptops.json';
import { RULE } from './rule.js';
const $ = (id) => document.getElementById(id), all = (s) => [...document.querySelectorAll(s)], esc = (t) => { const p = document.createElement('p'); p.textContent = t; return p.innerHTML; };
const KINDS = [
  { id: 'still', name: 'As today', what: 'The objects stand still.' },
  { id: 'tumble', name: 'A. End over end', what: 'The laptop goes all the way round like a wheel. You see its underside, then its lid from behind.' },
  { id: 'spin', name: 'B. Turntable', pick: 1, what: 'The laptop turns on the spot, all the way round. It takes its time facing you and is quicker past its back.' },
  { id: 'sway', name: 'C. Sway', what: 'The laptop never goes all the way round. It drifts from side to side with the screen always in view.' },
];
const SCROLLS = [
  { id: 'flick', name: 'Flick', pick: 1, what: 'It turns softly by itself and slows down in the middle of the window. Scroll and you flick it: the faster you scroll, the faster it spins. Then it eases back to soft.' },
  { id: 'alone', name: 'Nothing', what: 'Scrolling changes nothing. The turning goes on by itself.' },
  { id: 'push', name: 'Pushes it', what: 'It turns by itself. Scrolling down gives it a push and scrolling up sends it the other way.' },
  { id: 'drive', name: 'Drives it', what: 'It only turns while you scroll. Stop and it stops, scroll back and it turns back.' },
  { id: 'settle', name: 'Brings it to rest', what: 'It comes in with its back to you, turns round as you scroll and stops facing you when the cards reach the middle. It turns away again as you leave.' },
];
const ARRIVALS = [
  { id: 'none', name: 'As today', what: 'The section is already there when you scroll to it.' },
  { id: 'lines', name: 'Drawn in', what: 'The thin lines draw first, then each card’s words and object fade in, one card after the other.' },
  { id: 'light', name: 'Passing light', what: 'The title lights up letter by letter if it is on, then the hover look passes once through all three cards.' },
  { id: 'open', name: 'Opens up', what: 'As you scroll in, the laptop opens while the square and the phone stand up.' },
];
const LISTS = [['turn', KINDS, 'turns'], ['scroll', SCROLLS, 'scrolls'], ['arrive', ARRIVALS, 'arrivals']];
const FIELDS = [['lap', 'Soft turn, once round', 4, 60, 1, 's'], ['calm', 'Slower in the middle', 0, 95, 5, '%'], ['drive', 'Flick strength', .1, 3, .05, 'turns'], ['coast', 'Keeps spinning', 0, 3, .05, 's'], ['push', 'Push from scrolling', 0, 4, .1, 'turns'], ['rest', 'Length of the turn', .2, 1, .02, 'windows'], ['linger', 'Extra time facing you', 0, .9, .05, ''], ['behind', 'Each one follows by', 0, .3, .01, 'turns'], ['turn', 'Hover turn', 0, 40, .1, '°'], ['grow', 'Hover grow', 0, 40, .5, '%'], ['beat', 'Hover takes', 300, 1500, 1, 'ms']];
const st = Tool.store('works-motion-v4', { view: 'live', title: false, panelHidden: false, turn: 'spin', scroll: 'flick', who: 'all', arrive: 'none', move: 'shared', rate: 1, laptop: LAPTOPS[0].name, owns: [], rule: {}, notes: '', w: 'fill', at: 0 });
// what was set before this version: the laptop, the arrival, the hover and the notes come along; the turn and the scroll start from the new default
const carry = (v) => { const p = {}; for (const k of ['laptop', 'owns', 'notes', 'move', 'who']) if (v?.[k] !== undefined) p[k] = v[k]; const h = Object.fromEntries(['turn', 'grow', 'beat', 'behind'].filter((k) => v?.rule?.[k] !== undefined).map((k) => [k, v.rule[k]])); return { ...p, rule: h, carried: 1 }; };
if (!st.get().at && !st.get().carried) { let v = null; try { v = JSON.parse(localStorage.getItem('works-motion-v3')); } catch {} if (v?.at) st.set(carry(v)); }
const S = () => st.get(), rule = () => ({ ...RULE, ...S().rule }), mine = (id) => S().owns.find((l) => 'mine:' + l.name === id), laptop = () => mine(S().laptop) || LAPTOPS.find((l) => l.name === S().laptop) || LAPTOPS[0];

// the laptop is already open when you get there: anyone still on an arrival from before is moved off it once
if (!st.get().still) st.set({ arrive: 'none', still: 1 });

// ---- the live copy
let full = false, asked = false; const app = document.querySelector('.app');
let ready = false, playFirst = false; const frame = $('frame'), say = (m) => frame.contentWindow?.postMessage({ work: 1, ...m }, '*');
const push = () => ready && say({ set: { title: S().title, turn: S().turn, scroll: S().scroll, who: S().who, arrive: S().arrive, move: S().move, rate: S().rate, rule: rule(), laptop: laptop().s } });
const load = () => { if (!frame.getAttribute('src')) { $('wait').textContent = 'Loading your page'; frame.src = 'home/page.html'; setTimeout(() => { if (!ready) $('wait').textContent = 'Still loading. The 3D parts can take a moment.'; }, 12000); } };
addEventListener('message', (e) => { if (e.source !== frame.contentWindow || !e.data?.work) return; if (e.data.key) press(e.data.key); if (e.data.ready) { ready = true; push(); say({ home: 1 }); $('wait').hidden = true; if (playFirst) setTimeout(() => say({ play: 1 }), 500); if (e.data.reduced) note = 'Your computer asks for less motion, so everything stays at rest.'; draw(); } });
let note = '';
function fit() { if (S().view !== 'live') return; if (full) { for (const e of [frame, $('box')]) Object.assign(e.style, { width: innerWidth + 'px', height: innerHeight + 'px', transform: 'none' }); return; }
  // fill: the page at its real size over all the room there is, so it lays itself out for that width as it would in a window
  if (S().w === 'fill') { const W = $('live').clientWidth, H = Math.round(innerWidth > 900 ? $('live').clientHeight : innerHeight * .68); Object.assign(frame.style, { width: W + 'px', height: H + 'px', transform: 'none' }); Object.assign($('box').style, { width: W + 'px', height: H + 'px' }); return; }
  const w = S().w, h = w === 390 ? (innerWidth > 900 ? 844 : 640) : w === 768 ? 1024 : 900, live = $('live'), W = live.clientWidth, H = innerWidth > 900 ? live.clientHeight : innerHeight * .56, k = Math.min(1, W / w, H / h); Object.assign(frame.style, { width: w + 'px', height: h + 'px', transform: `scale(${k})` }); Object.assign($('box').style, { width: w * k + 'px', height: h * k + 'px' }); }
new ResizeObserver(fit).observe($('stage')); addEventListener('resize', fit);

// ---- the films
const reel = (title, sub, list, k) => `<section><h2>${title}</h2><p class="sub">${sub}</p><div class="fgrid ${k}">${list.map((o) => film(o, k)).join('')}</div></section>`;
$('films').innerHTML = reel('How they turn', 'By themselves, with nobody scrolling. All three cards turn the same way.', KINDS.slice(1), 'turn') + reel('What scrolling does', 'Shown on the turntable. Each one works with any turn.', SCROLLS.filter((o) => o.id !== 'alone'), 'scroll') + reel('How the section arrives', 'Filmed with the big title on, because two of them use it. They work without it and with any turn.', ARRIVALS.slice(1), 'arrive');
function film(o, k) { return `<article class="film"><video src="films/${k}-${o.id}.mp4" poster="films/${k}-${o.id}.jpg" muted loop playsinline preload="metadata" aria-label="${esc(o.name)}, a silent film"></video><div class="t"><h3>${esc(o.name)}</h3><p>${esc(o.what)}</p><button class="solid" type="button" data-try="${k}:${o.id}">Try it on your page</button></div></article>`; }
const calm = matchMedia('(prefers-reduced-motion: reduce)'); const roll = () => all('.film video').forEach((v) => { v.controls = calm.matches; if (S().view === 'films' && !calm.matches) v.play().catch(() => { v.controls = true; }); else v.pause(); });

// ---- lists, controls
const row = (o, on, k) => `<button class="row" type="button" data-${k}="${o.id}" aria-current="${on}" title="${esc(o.what)}"><span>${esc(o.name)}</span>${o.pick ? '<i class="pick">Claude’s pick</i>' : ''}</button>`;
const sliders = (l) => l.map(([k, n, a, b, s, u]) => `<div class="slide"><label class="nf wide"><span class="nl">${n}</span><input type="number" min="${a}" max="${b}" step="${s}" data-f="${k}" style="text-align:right"><span class="u">${u}</span></label><input type="range" min="${a}" max="${b}" step="${s}" data-r="${k}" aria-label="${n}"></div>`).join(''); const late = /^(behind|turn|grow|beat)$/; $('fields').innerHTML = sliders(FIELDS.filter((f) => !late.test(f[0]))); $('fields2').innerHTML = sliders(FIELDS.filter((f) => late.test(f[0])));
function draw() {
  const s = S(), touch = !matchMedia('(hover: hover)').matches;
  for (const [k, list, box] of LISTS) $(box).innerHTML = list.map((o) => row(o, o.id === s[k], k)).join('');
  $('title').checked = s.title;
  $('about').textContent = (s.turn === 'still' ? KINDS[0] : SCROLLS.find((o) => o.id === s.scroll)).what; $('hoverHint').textContent = touch ? 'With no mouse the objects just turn. A tap opens the case study.' : 'Move your mouse over a card and its object comes round to face you.';
 $('stage').dataset.fill = String(s.w === 'fill'); $('stage').dataset.view = document.querySelector('.app').dataset.view = s.view; $('films').hidden = s.view !== 'films'; $('live').hidden = s.view !== 'live'; $('widths').hidden = s.view !== 'live'; $('backLive').hidden = s.view === 'live'; $('what').textContent = s.view === 'live' ? note : '';
  for (const [k, v] of [['view', s.view], ['w', s.w], ['move', s.move], ['rate', s.rate], ['who', s.who]]) all(`[data-${k}]`).forEach((b) => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', String(b.dataset[k] === String(v))));
  $('moveHint').textContent = s.move === 'shared' ? 'Laptop, square and phone turn by the same angle and grow by the same amount, on the same beat.' : 'The laptop turns, the phone tips back and the square only grows.';
  for (const i of all('[data-f]')) { if (document.activeElement !== i) i.value = rule()[i.dataset.f]; i.disabled = (s.move !== 'shared' && /^(turn|grow)$/.test(i.dataset.f)) || (s.turn === 'still' && /lap|linger|push|behind/.test(i.dataset.f)) || (s.scroll !== 'push' && i.dataset.f === 'push') || (!/drive|flick/.test(s.scroll) && i.dataset.f === 'drive') || (s.scroll !== 'flick' && /calm|coast/.test(i.dataset.f)) || (s.turn === 'still' && /drive|calm|coast|rest/.test(i.dataset.f)) || (s.scroll !== 'settle' && i.dataset.f === 'rest') || (/drive|settle/.test(s.scroll) && /lap|behind/.test(i.dataset.f)) || (s.turn === 'sway' && i.dataset.f === 'linger'); i.closest('.slide').hidden = i.disabled; const r = i.closest('.slide').querySelector('[data-r]'); if (document.activeElement !== r) r.value = rule()[i.dataset.f]; } // only the ones that change something now
  $('laptops').innerHTML = [...s.owns.map((l) => ({ name: l.name, id: 'mine:' + l.name })), ...LAPTOPS.map((l) => ({ ...l, id: l.name }))].map((l) => `<button class="row" type="button" data-laptop="${esc(l.id)}" aria-current="${l.id === s.laptop}"><span>${esc(l.name)}</span>${l.mine || l.id.startsWith('mine:') ? '<i>yours</i>' : ''}</button>${l.id.startsWith('mine:') ? `<button class="ib" type="button" data-drop="${esc(l.id)}" aria-label="Remove ${esc(l.name)}" title="Remove"><svg class="i" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l8 8M14 6l-8 8"/></svg></button>` : ''}`).map((h) => `<div class="lrow">${h}</div>`).join('');
  if (document.activeElement !== $('notes')) $('notes').value = s.notes; if (s.view === 'live') load(); fit(); roll();
}
const change = (p, again) => { st.set({ ...p, at: Date.now() }); draw(); if (ready) { push(); if (again) setTimeout(() => say({ play: 1 }), 60); } else playFirst = !!again; keep(); };
document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.view) change({ view: d.view }); else if (d.w) { change({ w: +d.w || d.w }); setTimeout(() => say({ home: 1 }), 250); } else if (d.move) change({ move: d.move }); else if (d.rate) change({ rate: +d.rate });
  else if (d.who) change({ who: d.who }); else if (d.turn) pick({ turn: d.turn }); else if (d.scroll) pick({ scroll: d.scroll }); else if (d.arrive) change({ arrive: d.arrive, view: 'live' }, true); else if (d.drop) { const owns = S().owns.filter((l) => 'mine:' + l.name !== d.drop); change({ owns, laptop: S().laptop === d.drop ? LAPTOPS[0].name : S().laptop }); } else if (d.laptop) change({ laptop: d.laptop, view: 'live' });
  else if (d.try) { const [k, v] = d.try.split(':'); pick({ [k]: v }, k !== 'turn'); } });
all('[data-f]').forEach((i) => { i.addEventListener('input', () => { const v = +i.value; if (i.value === '' || !Number.isFinite(v)) return; change({ rule: { ...S().rule, [i.dataset.f]: Math.max(+i.min, Math.min(+i.max, v)) } }); }); i.addEventListener('blur', () => { i.value = rule()[i.dataset.f]; }); });
all('[data-r]').forEach((i) => i.addEventListener('input', () => change({ rule: { ...S().rule, [i.dataset.r]: +i.value } })));
$('title').onchange = () => { change({ title: $('title').checked }); setTimeout(() => say({ home: 1 }), 120); }; $('play').onclick = () => say({ play: 1 }); $('reset').onclick = () => change({ rule: {}, turn: 'spin', scroll: 'flick' }); $('notes').oninput = () => { st.set({ notes: $('notes').value, at: Date.now() }); keep(); };

// ---- a laptop from the designer: its settings file, or the whole text of a Send back
function bring(text, name) { let o = null; const from = text.indexOf('{'); for (let i = from; i >= 0 && i < text.length && !o; i = text.indexOf('{', i + 1)) for (let j = text.lastIndexOf('}'); j > i && !o; j = text.lastIndexOf('}', j - 1)) { try { const r = JSON.parse(text.slice(i, j + 1)); if (r && typeof r === 'object') o = r; } catch { if (i !== from) break; } }
  const s = o?.settings || o?.s || o; if (!s || typeof s !== 'object' || !['width', 'lidHeight', 'cCase'].some((k) => k in s)) { $('msg').textContent = 'No laptop settings in there. Copy the last line of a Send back, or the whole file.'; return; }
  let n = String(o.name || name || 'Pasted laptop').slice(0, 40), k = 2; const base = n; while (S().owns.some((l) => l.name === n && JSON.stringify(l.s) !== JSON.stringify(s))) n = `${base} ${k++}`; change({ owns: [...S().owns.filter((l) => l.name !== n), { name: n, s }], laptop: 'mine:' + n, view: 'live' }); $('msg').textContent = 'It is on the card.'; $('paste').value = ''; }
$('use').onclick = () => bring($('paste').value); $('open').onclick = () => $('file').click(); $('file').onchange = async () => { const f = $('file').files[0]; if (f) bring(await f.text(), f.name.replace(/\.json$/, '')); $('file').value = ''; };

// ---- hand back
const words = () => { const s = S(), r = rule(), name = ([k, list]) => list.find((o) => o.id === s[k]).name; return ['Works section motion, my pick', `How they turn: ${name(LISTS[0])}`, `What scrolling does: ${name(LISTS[1])}`, `The big title: ${s.title ? 'shown' : 'hidden'}`, `Who turns: ${s.who === 'all' ? 'all three' : 'the laptop only'}`, `How the section arrives: ${name(LISTS[2])}`, `Hover: ${s.move === 'shared' ? 'all move the same' : 'as today'}`, `Laptop: ${laptop().name}`, `Numbers: ${FIELDS.map(([k, n, , , , u]) => `${n.toLowerCase()} ${r[k]}${u === '°' || u === '%' || !u ? '' : ' '}${u}`).join(', ')}`, ...(s.notes.trim() ? ['', 'Notes:', s.notes.trim()] : []), ...(mine(s.laptop) ? ['', 'Settings file for the laptop:', JSON.stringify({ laptopDesigner: 1, name: laptop().name, settings: laptop().s })] : [])].join('\n'); };
$('send').onclick = () => { const text = words(); Tool.send('Send back to the chat', text); doc('sent4').then((d) => d?.set({ text, at: Date.now() })).catch(() => {}); };

// ---- also kept with the page, so another computer opens where he left off
let db; const doc = async (id) => { db ??= window.claude?.use ? window.claude.use('db').catch(() => null) : Promise.resolve(null); return (await db)?.doc('motion/' + id) || null; }; let t = 0;
function keep() { clearTimeout(t); t = setTimeout(() => doc('state4').then((d) => d?.set(JSON.parse(JSON.stringify(S())))).catch(() => {}), 900); }
doc('state4').then(async (d) => { const x = await d?.get(); if (x?.exists || S().at || S().carried) return x; const old = await (await doc('state3'))?.get(); if (old?.exists) { st.set(carry(old.data())); draw(); push(); } return x; }).then((x) => { const v = x?.exists && x.data(); if (v && v.turn && v.at > (S().at || 0)) { const { sideHidden, panelHidden, panelW, w, ...rest } = v; if (!v.still) Object.assign(rest, { arrive: 'none', still: 1 }); st.set(rest); draw(); push(); } }).catch(() => {});
addEventListener('keydown', (e) => { if (e.target.closest('input:not([type=range],[type=checkbox]),textarea,dialog') || e.metaKey || e.ctrlKey || e.altKey) return; press(e.key); }); function press(k) { if (k === 'Escape') { if (full) goFull(false); return; } if (String(k).toLowerCase() === 'f') return goFull(!full); const o = KINDS.find((s) => s.name[1] === '.' && s.name[0].toLowerCase() === String(k).toLowerCase()); if (o) pick({ turn: o.id }); }
// scrolling can only change something that turns: picking a scroll behaviour starts the turntable, and standing still clears it
function pick(p, again) { if (p.turn === 'still') p.scroll = 'alone'; if (p.turn && p.turn !== 'still' && S().turn === 'still') p.scroll = 'flick'; if (p.scroll && p.scroll !== 'alone' && S().turn === 'still' && !p.turn) p.turn = 'spin'; change({ ...p, view: 'live' }, again); }
// ---- full screen, as in the mouse tool: the page fills the window at its true size and the controls float over it
function goFull(on) { if (on === full) return; full = on; const c = app.classList; c.toggle('full', on); c.remove('tuning', 'tucked'); bars();
  if (on) { if (S().view !== 'live') change({ view: 'live' }); asked = false; document.documentElement.requestFullscreen?.().then(() => { asked = true; if (!full) document.exitFullscreen().catch(() => {}); }, () => {}); } // where the browser says no, it still fills the window
  else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  draw(); if (on && innerWidth <= 900) setTimeout(() => say({ home: 1 }), 200); $(on ? 'noFull' : 'goFull').focus({ preventScroll: true }); }
const bars = () => { const c = app.classList; $('tune').setAttribute('aria-pressed', String(c.contains('tuning'))); $('tuck').textContent = c.contains('tucked') ? 'Show the bar' : 'Hide'; };
$('goFull').onclick = () => goFull(true); $('noFull').onclick = () => goFull(false); $('tune').onclick = () => { app.classList.toggle('tuning'); bars(); if (innerWidth <= 900 && app.classList.contains('tuning')) say({ look: $('bar').getBoundingClientRect().top }); }; $('tuck').onclick = () => { app.classList.toggle('tucked'); app.classList.remove('tuning'); bars(); };
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && asked && full) { asked = false; goFull(false); } }); // Escape, or the browser's own way out
document.addEventListener('click', (e) => { if (full && e.target.closest('[data-collapse=panel]')) { e.stopPropagation(); app.classList.remove('tuning'); bars(); $('tune').focus(); } }, true);
Tool.shell(st); Tool.tabs(st); Tool.numbers(); draw(); window.__tool = { S, change, words, get ready() { return ready; } };
