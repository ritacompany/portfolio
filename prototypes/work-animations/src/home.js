// Runs inside the copy of the home page. It moves the works section: how the three objects turn (src/turns.js), what scrolling does to
// that, one shared answer to the mouse (src/rule.js) and three ways for the section to arrive. The laptop's screen keeps its picture and
// nothing here touches the cursor.
import data from '../../laptop-designer/src/data.json';
import onyx from '../../laptop-designer/src/img/onyx.webp';
import terrazzo from '../../laptop-designer/src/img/terrazzo.webp';
import art from '../../../site/assets/work/laptop-screen.webp';
import { RULE, OUT, SCRUB, Move, clamp, mix } from './rule.js';
import { TURNS, SCROLL, Turn } from './turns.js';
import { FreeLaptop, Laptop, TODAY, clean, renderer } from './laptop.js';
const section = document.querySelector('.wg'), title = section.querySelector('.wg__title'), grid = section.querySelector('.wg__grid'), CARDS = [...section.querySelectorAll('.wg-card')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const tell = (m) => parent.postMessage({ work: 1, ...m }, '*'), rad = (d) => d * Math.PI / 180;
const O = { turn: 'spin', scroll: 'flick', title: false, who: 'all', arrive: 'none', move: 'shared', rate: 1, laptop: clean({}), rule: { ...RULE } };

// ---- time: one clock for everything here, so slow motion slows all of it
let T = 0, last = 0, raf = 0; const beat = () => O.rule.beat, stats = window.__work = { draws: 0, frames: 0, O };
function kick() { if (raf) return; last = performance.now(); raf = requestAnimationFrame(frame); }
const waits = new Set(), later = (beats, f) => { const id = setTimeout(() => { waits.delete(id); f(); kick(); }, beats * beat() / O.rate); waits.add(id); };

// ---- the cards. h is the mouse (0 to 1), a is the arrival (-1 away, 0 here), q is how far it has opened, o how visible
const cards = CARDS.map((el, i) => ({ el, i, kind: el.dataset.card, words: [...el.children].filter((e) => !e.classList.contains('wg-card__media') && !e.classList.contains('visually-hidden')), h: new Move(0), a: new Move(0), o: new Move(1), q: 1, turn: new Turn(), start: 0, on: false, met: false, off: 0, goal: 0, want: 0 }));
const lap = cards.find((c) => c.kind === 'framework'), square = cards.find((c) => c.kind === 'design-system'), phone = cards.find((c) => c.kind === 'haven');
const dial = (c) => (O.move === 'shared' ? c.a.v + (1 - c.a.v) * c.h.v : c.h.v), size = (p) => 1 + O.rule.grow / 100 * p;

// ---- the laptop, where the site stands it (the same sums as the designer's home-card.js)
const cv = document.createElement('canvas'), pen = cv.getContext('2d'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;pointer-events:none;z-index:0'; lap.el.prepend(cv);
const st = document.createElement('style'); st.textContent = `[data-card=framework] > :not(canvas){position:relative;z-index:1}[data-card=framework]{overflow:hidden}
.wg{position:relative}.wg-card .wg-card__ph{transition:background-color var(--wg-fade) var(--ease-quart-out)!important;transform:none}.wg-card__arrow{transition-timing-function:var(--ease-quart-out)!important}
.wa{position:absolute;inset:0;pointer-events:none;z-index:2}.wa i{position:absolute;background:var(--neutral-675);display:block}.wa b{position:absolute;height:1px;width:34%;left:0;background:linear-gradient(90deg,transparent,var(--neutral-050) 70%,transparent);opacity:0}
.wg.is-drawing{--wg-rule:transparent}.wg.no-title .wg__title{display:none}`; document.head.append(st);
lap.el.querySelector('.wg-card__media').classList.add('has-device');
let L = null, W = 0, H = 0, sharp = 0, slow = 0, gaps = [], well = 0, tries = 0;
let tallest = 0; const stand = () => { if (!L) return; L.update(O.laptop); L.own = null; tallest = L.tall(O.laptop); L.centre(); fit(); };
// room to turn in: between the card's name and its tags, for the kind of turn that is on
const makeRoom = (top) => { if (!L || O.turn === 'still') return; L.update(O.laptop); L.own = null; const c = lap.el.getBoundingClientRect(), y = (e, side) => 1 - 2 * (lap.el.querySelector(e).getBoundingClientRect()[side] - c.top - top) / H; L.room(O.laptop, Array.from({ length: 24 }, (_, i) => TURNS[O.turn](i / 24, 0)), y('.wg-card__kind', 'bottom') - 16 / H, y('.wg-card__tags', 'top') + 16 / H); };
function fit() { const c = lap.el.getBoundingClientRect(), q = lap.el.querySelector('.wg-card__ph').getBoundingClientRect(), foot = q.bottom - c.top - 12, room = foot - (lap.el.querySelector('.wg-card__media').getBoundingClientRect().top - c.top) - 2, k = Math.min(q.width / 217, tallest ? room / (tallest * 507) : 9) /* never up into the heading */; W = 480 * k; H = 507 * k; const top = foot - 385.4 * k; makeRoom(top);
  Object.assign(cv.style, { width: W + 'px', height: H + 'px', left: (q.left + q.right) / 2 - c.left - W / 2 + 'px', top: top + 'px', maskImage: top + H < c.height - 2 ? 'linear-gradient(#000 88%, transparent)' : '' }); }
let drawnAs = '';
const dark = (hex) => clamp(1.15 - 2 * Math.max(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))) / 255); // 1 for a black lid, 0 from mid grey up
function drawLaptop(moving) {
  if (!L || !W) return; const c = lap, p = dial(c), free = own(c), open = c.q < 1 ? mix(6, O.laptop.lidAngle, c.q) : O.laptop.lidAngle;
  const S = { ...O.laptop, lidAngle: open, ...(O.move === 'shared' ? { hoverTurn: O.rule.turn, hoverSize: 100 + O.rule.grow } : {}) }, back = free ? free.back : 0, dpr = Math.min(devicePixelRatio, 2) / (stats.rough ? 4 : slow > 1 ? 2 : slow ? 1.4 : 1), over = slow || stats.rough ? 1 : moving ? (dpr > 1.5 ? 1 : 1.5) : Math.min(2, 2000 / (W * dpr)), w = Math.round(W * dpr * over), h = Math.round(H * dpr * over);
  const key = [p.toFixed(5), same(free), open.toFixed(3), w, h, c.o.v.toFixed(3), stats.look].join(); if (key === drawnAs) return; drawnAs = key;
  const behind = back * back * dark(S.cBack), more = 1 + O.rule.behindLight * behind; S.fill *= more; S.light *= more; L.trace.intensity = free ? O.rule.behindEdge * behind * dark(S.cBack) * ((1 + Math.cos(rad(free.rx))) / 2) ** 2 : 0; /* upright only: a lid lying flat would catch all of it */ L.update(S); L.own = free; const out = L.render(S, w, h, { hover: p, fine: over }); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } pen.clearRect(0, 0, w, h); pen.drawImage(out, 0, 0); cv.style.opacity = c.o.v; stats.draws++; sharp = moving ? 0 : 1;
}
// ---- the square: the same turn in the same view
const flat = square.el.querySelector('.wg-card__ph');
function drawSquare() {
  const c = square, p = dial(c), g = own(c), sh = O.move === 'shared', s = sh ? size(p) : 1 + .035 * p, high = square.el.clientHeight || 507;
  const turned = (sh ? O.rule.turn * p : 0) + (g ? g.ry : 0), tip = (1 - c.q) * 78 - (g ? g.rx : 0), up = g ? g.up * high / 507 : 0;
  flat.style.transformOrigin = sh && !g ? `50% ${100 - O.rule.sink}%` : '50% 50%'; flat.style.opacity = c.o.v;
  flat.style.transform = p || tip || turned || up ? `perspective(${(high * 2.35).toFixed(0)}px) translateY(${(-up).toFixed(2)}px) rotateY(${turned.toFixed(3)}deg) rotateX(${tip.toFixed(3)}deg) scale(${s.toFixed(5)})` : 'none';
}
// ---- the phone: the site's own, with its hover handed over to the dial
let D = null, REST = null, phoneAs = '', HOLD = null, holdAs = '';
function drawPhone() {
  if (!D?.ready) return; const c = phone, p = dial(c), sh = O.move === 'shared', g = own(c), site = window.__siteValues, key = [p.toFixed(5), same(g), c.q.toFixed(4), D.w, D.hgt, sh, stats.look].join();
  D.renderer.domElement.style.opacity = c.o.v; if (key === phoneAs) return; phoneAs = key;
  if (!REST) { REST = D.pivot.quaternion.clone(); D.camera.near = D.radius * 2; D.camera.far = D.radius * 7; } // a tighter depth range, or the glass flickers through the screen while the phone tips
  const Q = REST.clone(), by = REST.clone(), axis = D.camera.position.clone(), round = (x, y, d) => by.setFromAxisAngle(axis.set(x, y, 0), rad(d));
  // turning, it goes round its own middle: the camera that was set for the phone at rest is kept and only the phone moves
  if (g && holdAs !== D.w + 'x' + D.hgt) { D.h = 0; site.phoneGrow = 0; D.pivot.quaternion.copy(REST); D.pivot.scale.setScalar(1); D.draw(); HOLD = D.camera.projectionMatrix.clone(); holdAs = D.w + 'x' + D.hgt; }
  if (sh) Q.premultiply(round(0, 1, O.rule.turn * p)); else Q.premultiply(round(1, 0, site.phoneHoverTip * p));
  if (g) { Q.multiply(round(0, 1, g.ry)); Q.multiply(round(1, 0, g.rx)); } if (c.q < 1) Q.premultiply(round(1, 0, -(1 - c.q) * 66));
  D.h = sh || g ? 0 : p; site.phoneGrow = sh ? O.rule.sink : 0; D.pivot.quaternion.copy(Q); D.pivot.scale.setScalar(sh ? size(p) : 1 + (site.phoneLift - 1) * p); stats.phone = (stats.phone || 0) + 1;
  if (!g) return D.draw(); const cam = D.camera; cam.projectionMatrix.copy(HOLD); cam.projectionMatrix.elements[9] -= g.up / 507 * 2; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); D.renderer.render(D.scene, cam);
}

// ---- turning. One clock turns all three and each follows it a little behind the one before. The mouse brings an object round to face
// you by the short way; when it leaves, the object catches up with the others. Off screen nothing turns and nothing is drawn
// where the page is, from the site's own smooth scrolling (Lenis, js/home-motion.js). The browser rounds its own number to whole pixels,
// which would make a turn that follows it step
const at_ = () => { const l = window.__hm?.lenis; return l ? l.animatedScroll : scrollY; };
let round = 0, pushed = 0, fling = 0, drift = null, way = 1, lastY = scrollY;
const spins = (c) => O.turn !== 'still' && !reduced && (O.who === 'all' || c === lap), alone = () => O.scroll === 'alone' || O.scroll === 'push' || O.scroll === 'flick';
function own(c) { return spins(c) || c.turn.t % 1 ? TURNS[O.turn](c.turn.t, O.rule.linger) : null; }
function same(g) { return g ? [g.rx, g.ry, g.up].map((v) => v.toFixed(3)).join() : ''; }
const inView = (c) => { const r = c.el.getBoundingClientRect(); c.on = r.bottom > 0 && r.top < innerHeight; return (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight; };
// a card already in view before anyone scrolls starts out facing you, so the scroll counts from there
const anchor = () => { for (const c of cards) { const s = inView(c) - scrollY / innerHeight; c.start = s > -.5 ? Math.min(0, s) : 0; } };
// flick: the scroll's own speed spins them, at once. When it slows down the spin runs on and dies away into the soft turn, which goes on the
// same way round. off is how far the nearest card is from the middle of the window
function flick(dt, ds, soft, off) {
  const v = Math.abs(ds) < .6 ? clamp(ds / dt * O.rule.drive, -4, 4) : 0, more = v * fling < 0 || Math.abs(v) > Math.abs(fling); if (Math.abs(v) > .03) way = Math.sign(v);
  fling += (v - fling) * (1 - Math.exp(-dt / (more ? .05 : Math.max(.02, O.rule.coast)))); const want = way * soft * (1 - O.rule.calm / 100 * SCRUB(clamp(1 - off / .55)));
  drift = drift === null ? want : drift + (want - drift) * (1 - Math.exp(-dt / .5)); return drift + fling;
}
function turning(dt) { // seconds. Says whether anything on screen still turns
  const y = at_(), slip = y - scrollY, ds = (y - lastY) / innerHeight, self = alone(); lastY = y; let speed = 0, busy = false; const at = cards.map((c) => inView(c) + slip / innerHeight), any = cards.some((c) => c.on);
  if (O.scroll === 'push' && Math.abs(ds) > 1e-4 && Math.abs(ds) < .6) { way = Math.sign(ds); pushed += ds * O.rule.push; }
  if (self && any && dt > 0) { const now = pushed * (1 - Math.exp(-dt / .8)); pushed -= now; const soft = 1 / (O.rule.lap * (O.turn === 'sway' ? .6 : 1)); speed = O.scroll === 'flick' ? flick(dt, ds, soft, Math.min(...cards.map((c, i) => (c.on ? Math.abs(at[i]) : 9)))) : (O.scroll === 'push' ? way : 1) * soft + now / dt; round += speed * dt; }
  for (const c of cards) {
    const met = !!(c.over || c.auto || c.focus), goes = spins(c); let want = 0, v = 0;
    if (goes && self) { const place = round - c.i * O.rule.behind; if (!met && c.met) { c.off = c.goal - place; c.off -= Math.round(c.off); } else if (!met) c.off *= Math.exp(-dt / O.rule.rejoin); want = place + c.off; v = speed; } else if (goes) { want = SCROLL[O.scroll].at(at[c.i], c.start, O.rule); const d = dt > 0 ? (want - c.want) / dt : 0; c.want = want; v = Math.abs(d) < 5 ? d : 0; }
    if (met && !c.met) c.goal = Math.round(c.turn.t + c.turn.v * .15); c.met = met;
    if (met) { want = c.goal; v = 0; } else want += Math.round(c.turn.t - want); // the same facing, on whichever lap it is on
    if (!c.on) { c.turn.set(want); continue; }
    busy = c.turn.tick(dt, want, v, met || self ? O.rule.chase * (O.scroll === 'flick' && !met ? 2.5 : 1) /* a flick has to land at once */ : O.rule.chase * .7) || (goes && self && !met) || busy;
  }
  return busy;
}

// ---- lines over the section's own hairlines, only while they draw or carry light
const lay = document.createElement('div'); lay.className = 'wa'; lay.setAttribute('aria-hidden', 'true'); section.append(lay); let lines = [];
function measure() { const s = section.getBoundingClientRect(), g = grid.getBoundingClientRect(), t = title.getBoundingClientRect(), li = CARDS.map((c) => c.parentElement.getBoundingClientRect()), across = li[1].top < li[0].bottom - 2, was = lines; lay.textContent = '';
  const add = (o, x, y, n, of) => { const e = document.createElement('i'); e.style.cssText = o === 'h' ? `left:${x}px;top:${y}px;width:${n}px;height:1px;transform-origin:0 0` : `left:${x}px;top:${y}px;height:${n}px;width:1px;transform-origin:0 0`; lay.append(e); return { o, e, of }; };
  lines = [...(O.title ? [add('h', 0, t.top - s.top, s.width, 'title')] : []), add('h', 0, g.top - s.top, g.width, 0)]; if (across) { li.slice(1).forEach((r, i) => lines.push(add('v', r.left - s.left, g.top - s.top, g.height, i + 1))); lines.push(add('v', g.right - s.left - 1, g.top - s.top, g.height, 3)); } else li.slice(1).forEach((r, i) => lines.push(add('h', 0, r.top - s.top, g.width, i + 1))); lines.push(add('h', 0, g.bottom - s.top - 1, g.width, across ? 'foot' : 3));
  lines.forEach((l, i) => { l.m = was.length === lines.length ? was[i].m : new Move(1); }); lay.hidden = !section.classList.contains('is-drawing'); lines.across = across; }
const drawLines = () => { for (const l of lines) l.e.style.transform = l.o === 'h' ? `scaleX(${l.m.v})` : `scaleY(${l.m.v})`; if (section.classList.contains('is-drawing') && lines.every((l) => l.m.v >= 1 && !l.m.on)) { section.classList.remove('is-drawing'); lay.hidden = true; } };
// the light that runs along the hairlines in Passing light
function streak(of, wait, len = 2) { if (reduced) return; for (const l of lines) if (l.o === 'h' && l.of === of) { const b = document.createElement('b'), w = section.clientWidth; b.style.top = l.e.style.top; lay.hidden = false; lay.append(b); for (const i of lay.querySelectorAll('i')) i.style.visibility = section.classList.contains('is-drawing') ? '' : 'hidden'; const m = new Move(0); m.to(1, len * beat(), T, SCRUB, wait * beat()); runs.push({ m, f: (v) => { b.style.opacity = v > 0 && v < 1 ? Math.min(1, v * 6, (1 - v) * 6) : 0; b.style.transform = `translateX(${mix(-.34 * w, w, v)}px)`; if (v >= 1) b.remove(); } }); } }
let runs = [];

// ---- words fade in place, never rise
[...title.childNodes].forEach((n) => { if (n.nodeType === 3 && n.textContent.trim()) { const s = document.createElement('span'); s.textContent = n.textContent.trim(); n.replaceWith(s); } });
const letters = [...title.children].map((e) => ({ e, m: new Move(1) })); for (const c of cards) c.w = c.words.map((e) => ({ e, m: new Move(1) }));
const drawWords = () => { for (const w of [...letters, ...cards.flatMap((c) => c.w)]) w.e.style.opacity = w.m.v >= 1 ? '' : w.m.v; };

// ---- arrivals. A thing is told to arrive once, when enough of it is in view; one already above the screen is simply there
const seen = new Set(); let auto = 0;
const show = (w, wait, len = O.rule.arrive * .75) => w.m.to(1, len * beat(), T, OUT, wait * beat());
const ARRIVE = {
  none: { before() {}, title() {}, card() {} },
  lines: {
    before() { if (reduced) return; section.classList.add('is-drawing'); lay.hidden = false; for (const l of lines) l.m.set(0); for (const l of letters) l.m.set(0); for (const c of cards) { c.a.set(-1); c.o.set(0); for (const w of c.w) w.m.set(0); } },
    title() { const g = O.rule.gap; lines.filter((l) => l.of === 'title').forEach((l) => l.m.to(1, 2 * beat(), T, OUT)); letters.forEach((l, i) => show(l, g * (i + 1))); },
    card(c, n) { const g = O.rule.gap, at = g * n; for (const l of lines) if (l.of === c.i || (l.of === c.i + 1 && (c.i === 2 || lines.across)) || (l.of === 'foot' && c.i === 0)) l.m.to(1, 2 * beat(), T, OUT, (at + (l.of === 'foot' ? 2 * g : l.of ? g : 0)) * beat());
      c.a.to(0, O.rule.arrive * beat(), T, OUT, (at + g) * beat()); c.o.to(1, .75 * beat(), T, OUT, (at + g) * beat()); c.w.forEach((w, i) => show(w, at + g * (1 + i * .5))); } },
  light: {
    before() { if (reduced) return; for (const l of letters) l.m.set(.16); },
    title() { letters.forEach((l, i) => show(l, .2 * i, .8)); streak('title', 0); },
    card(c, n) { const at = .7 + n * .5; if (!n) { streak(lines.across ? 0 : c.i, .4, lines.across ? 2.4 : 1.6); if (lines.across) streak('foot', .5, 2.4); }
      later(at, () => { if (real) return; c.auto = true; auto++; turn(c); later(1, () => { if (c.auto) { c.auto = false; auto--; turn(c); } }); }); } },
  open: { before() { if (reduced) return; section.classList.add('is-drawing'); lay.hidden = false; scrub(); }, title() {}, card() {} },
};
// Opens up: how far each thing is open is how far it has come into view, and scrolling back closes it
function scrub() { if (O.arrive !== 'open' || reduced) return; const vh = innerHeight, at = (r, i = 0, n = 1) => { const mid = r.top + r.height / 2, v = clamp((vh - mid) / (vh * .34)); return SCRUB(clamp((v - .09 * i) / (1 - .09 * (n - 1)))); };
  const across = lines.across, t = !O.title ? 1 : clock.title ? clock.title.v : at(title.getBoundingClientRect()); for (const c of cards) { const r = c.el.getBoundingClientRect(); c.q = clock[c.i] ? clock[c.i].v : at(r, across ? c.i : 0, across ? 3 : 1); c.a.set(c.q - 1); const w = clamp((c.q - .3) / .5); c.w.forEach((x) => x.m.set(.0 + w)); } letters.forEach((l, i) => l.m.set(clamp((t - .12 * i) / .6)));
  for (const l of lines) l.m.set(l.of === 'title' ? t : clamp(1.7 * (l.of === 'foot' ? cards[1].q : cards[Math.min(2, l.of || 0)].q))); if (lines.some((l) => l.m.v < 1)) { section.classList.add('is-drawing'); lay.hidden = false; } }
// on a tall window some of the section is in view before anyone scrolls; that part opens by itself, over the usual arrival
let clock = {}, opening = false; const lapOpen = () => { if (O.arrive === 'open') for (const c of cards) if (!seen.has(c) && c.q > .7) { seen.add(c); ARRIVE.open.card(c, 0); } }; const tall1 = (el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 + scrollY < innerHeight * .96; };
function byItself() { clock = {}; if (O.arrive !== 'open' || reduced) return; if (O.title && tall1(title)) clock.title = new Move(0); for (const c of cards) if (tall1(c.el)) clock[c.i] = new Move(0); }
const openUp = () => { if (O.arrive !== 'open') return; clock.title?.to(1, O.rule.arrive * beat(), T, SCRUB); cards.forEach((c) => clock[c.i]?.to(1, O.rule.arrive * 1.25 * beat(), T, SCRUB, O.rule.gap * (1 + (lines.across ? c.i : 0)) * beat())); kick(); };
function check() { const vh = innerHeight; if (O.turn !== 'still' && !reduced) kick(); if (O.arrive === 'open' && !reduced) { openUp(); scrub(); kick(); }
  const tr = title.getBoundingClientRect(); if (!seen.has('title') && tr.top < vh * .92) { seen.add('title'); ARRIVE[O.arrive].title(); kick(); }
  let n = 0; const tall = square.el.offsetHeight; for (const c of cards) { if (seen.has(c)) continue; const r = c.el.getBoundingClientRect(); if (r.bottom < 0) { seen.add(c); settle(c); } else if (O.arrive === 'open' ? c.q > .7 : r.top + tall * .42 < vh) { seen.add(c); ARRIVE[O.arrive].card(c, n++); kick(); } } }
const settle = (c) => { c.a.set(0); c.o.set(1); c.q = 1; c.w.forEach((w) => w.m.set(1)); for (const l of lines) if (l.of === c.i || l.of === 'foot' || l.of === 3) l.m.set(1); kick(); };
function reset() { for (const id of waits) clearTimeout(id); waits.clear(); runs = []; lay.querySelectorAll('b').forEach((b) => b.remove()); section.classList.remove('is-drawing'); auto = 0; seen.clear(); for (const c of cards) { c.auto = false; c.a.set(0); c.o.set(1); c.q = 1; c.w.forEach((w) => w.m.set(1)); turn(c, true); } letters.forEach((l) => l.m.set(1)); lines.forEach((l) => l.m.set(1)); measure(); anchor(); for (const c of cards) { c.turn.set(0); c.met = false; c.want = c.off = 0; } round = pushed = fling = 0; drift = null; way = 1; lastY = scrollY; drawnAs = phoneAs = ''; byItself(); ARRIVE[O.arrive].before(); kick(); }

// ---- the mouse. Colour, turn and size start together and turn back from wherever they are
let real = null;
function turn(c, now) { const on = c.over || c.auto || c.focus; c.el.classList.toggle('is-hover', !!(c.over || c.auto)); if (reduced) return; if (now) c.h.set(on ? 1 : 0); else c.h.to(on ? 1 : 0, beat(), T, OUT); kick(); }
for (const c of cards) {
  c.el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; real = c; for (const k of cards) if (k.auto) { k.auto = false; if (k !== c) turn(k); } c.over = true; turn(c); });
  c.el.addEventListener('pointerleave', () => { if (!c.over) return; c.over = false; real = null; turn(c); });
  c.el.addEventListener('focus', () => { if (!c.el.matches(':focus-visible')) return; c.focus = true; turn(c); }); c.el.addEventListener('blur', () => { if (!c.focus) return; c.focus = false; turn(c); });
}

// ---- one loop for everything. It stops by itself the moment nothing moves
function frame(at) {
  raf = 0; const dt = Math.min(1000, Math.max(0, performance.now() - last)); last = performance.now(); T += dt * O.rate; stats.frames++;
  let busy = false; const tick = (m) => { if (m.tick(T)) busy = true; }; for (const c of cards) { tick(c.h); tick(c.a); tick(c.o); c.w.forEach((w) => tick(w.m)); } letters.forEach((l) => tick(l.m)); lines.forEach((l) => tick(l.m));
  for (const r of runs) { const on = r.m.tick(T); busy ||= on; r.f(r.m.v); } runs = runs.filter((r) => r.m.on); if (!runs.length && !lay.hidden && !section.classList.contains('is-drawing')) lay.hidden = true;
  const going = turning(dt * O.rate / 1000); busy ||= going; let by = false; for (const m of Object.values(clock)) by = m.tick(T) || by; if (by || opening) { scrub(); lapOpen(); } opening = by; busy ||= by; drawWords(); drawLines(); drawSquare(); drawPhone();
  // a slow computer gets fewer pixels first, and no smoothing. The timing never changes
  if (busy) { gaps.push(dt); if (gaps.length > 7) { const mean = gaps.slice(1).reduce((a, b) => a + b, 0) / (gaps.length - 1); gaps = []; if (mean > 34 && slow < 2 && !stats.film) { slow++; well = 0; } else if (slow && tries < 3 && mean < 21) { if (++well > 12) { slow--; well = 0; tries++; } } else well = 0; stats.slow = slow; } /* a slow moment while loading is not a slow computer: after a second and a half of keeping up it gets its pixels back, three times at most */ } else gaps = [];
  if (lap.on) drawLaptop(busy);
  if (busy) raf = requestAnimationFrame(frame); else if (!sharp && L) { drawnAs = ''; drawLaptop(false); }
  stats.busy = busy; stats.dial = cards.map(dial);
}
stats.cards = cards; stats.own = own; stats.dt = 0; stats.laptop = () => L; stats.canvas = cv; stats.later = waits; stats.lines = () => lines; stats.size = size;

// ---- the settings, from the page around this one
function set(m) {
  let again = false; if (m.rule) { O.rule = { ...RULE, ...m.rule }; } if (m.rate) O.rate = m.rate; section.style.setProperty('--wg-fade', O.rule.beat / O.rate + 'ms');
  if (m.move) { O.move = m.move; drawnAs = phoneAs = ''; } if (m.laptop) { O.laptop = clean(m.laptop); drawnAs = ''; if (L) stand(); }
  if (m.who) O.who = m.who; if (m.title !== undefined && (!!m.title !== O.title || !stats.set)) { O.title = !!m.title; again = true; } section.classList.toggle('no-title', !O.title); if (m.turn && TURNS[m.turn] && m.turn !== O.turn) { O.turn = m.turn; round = pushed = 0; for (const c of cards) { c.turn.set(0); c.off = c.want = 0; } if (L) stand(); }
  // another scroll behaviour takes over from exactly where the objects are: nothing jumps and the page stays put
  if (m.scroll && SCROLL[m.scroll] && m.scroll !== O.scroll) { O.scroll = m.scroll; pushed = fling = 0; drift = null; for (const c of cards) { c.off = c.turn.t - (round - c.i * O.rule.behind); c.off -= Math.round(c.off); c.want = alone() ? 0 : SCROLL[O.scroll].at(inView(c), c.start, O.rule); } }
  if (m.arrive && ARRIVE[m.arrive] && (m.arrive !== O.arrive || !stats.set)) { O.arrive = m.arrive; again = true; }
  stats.set = true; stats.look = (stats.look || 0) + 1; if (again) { reset(); settleAll(); } kick();
}
function settleAll() { const vh = innerHeight; if (O.arrive === 'open' && !reduced) { for (const m of Object.values(clock)) m.set(1); scrub(); } else { section.classList.remove('is-drawing'); letters.forEach((l) => l.m.set(1)); lines.forEach((l) => l.m.set(1)); cards.forEach((c) => { c.a.set(0); c.o.set(1); c.w.forEach((w) => w.m.set(1)); }); } seen.add('title'); cards.forEach((c) => seen.add(c)); kick(); }
// Play it: go back above the section and scroll down into it, as a visitor would
// the cards in the middle of the window, or the top of the section when they do not fit
const middle = () => { const g = grid.getBoundingClientRect(); return !O.title && g.height < innerHeight ? g.top + scrollY - (innerHeight - g.height) / 2 : section.getBoundingClientRect().top + scrollY; };
let ride = 0; const lenis = () => window.__hm?.lenis, jump = (y) => (lenis() ? lenis().scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }));
function play() { cancelAnimationFrame(ride); const s = section.getBoundingClientRect().top + scrollY, g = grid.getBoundingClientRect(), vh = innerHeight, from = Math.max(0, s - vh * 1.02), one = g.height < vh * 1.25, to = one ? (O.title ? Math.min(s, (g.top + g.bottom) / 2 + scrollY - vh * .58) : middle()) : g.bottom + scrollY - vh * .88; jump(from); reset(); const ms = (one ? 3400 : 7500) / O.rate; let t0 = 0;
  const go = (t) => { t0 ||= t; const k = clamp((t - t0 - 250) / ms); jump(mix(from, to, SCRUB(k))); check(); if (k < 1) ride = requestAnimationFrame(go); else tell({ played: 1 }); }; ride = requestAnimationFrame(go); }
for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(e, () => cancelAnimationFrame(ride), { passive: true, capture: true });
addEventListener('message', (e) => { if (e.source !== parent || !e.data?.work) return; if (e.data.set) set(e.data.set); if (e.data.play) play(); if (e.data.look) { const m = (c) => { const r = c.el.getBoundingClientRect(); return r.top + r.height / 2; }, near = cards.map(m).sort((a, b) => Math.abs(a - innerHeight / 2) - Math.abs(b - innerHeight / 2))[0]; cancelAnimationFrame(ride); jump(at_() + near - e.data.look / 2); } /* the card nearest the middle goes to the middle of what the controls leave free */ if (e.data.home) { cancelAnimationFrame(ride); jump(middle()); } }); Object.assign(stats, { set1: set, play, reset, check, settleAll });
addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && (a.getAttribute('href') || '#') === '#') { e.preventDefault(); e.stopPropagation(); } }, true); // this copy is one page
addEventListener('keydown', (e) => { if (/^([a-cf]|Escape)$/i.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) tell({ key: e.key }); });
// everything above the cards changes height with the width, so a new width would push them out of view: keep them where they were in the window
let tw = innerWidth, th = innerHeight, place = null; const from = () => { const g = grid.getBoundingClientRect(); return (g.top + g.height / 2) / innerHeight - .5; }, note = () => { if (tw === innerWidth && th === innerHeight) place = from(); };
const stay = () => { if (tw === innerWidth && th === innerHeight) return; tw = innerWidth; th = innerHeight; if (place !== null && Math.abs(place) < .9) { cancelAnimationFrame(ride); window.__hm?.lenis?.resize(); jump(at_() + (from() - place) * innerHeight); } };
const again = () => { fit(); measure(); drawnAs = phoneAs = ''; drawLines(); check(); kick(); }; addEventListener('scroll', note, { passive: true }); addEventListener('resize', stay); const ro = new ResizeObserver(again); CARDS.forEach((c) => ro.observe(c)); ro.observe(title); addEventListener('scroll', check, { passive: true }); addEventListener('resize', again); document.fonts?.ready.then(again);

const pic = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
(async () => {
  try { const [a, o, t] = await Promise.all([art, onyx, terrazzo].map(pic)); renderer(); L = new FreeLaptop(data, a, { onyx: o, terrazzo: t }); L.update(clean({})); Laptop.setToday(L, TODAY); stand(); measure(); } catch (e) { cv.remove(); lap.el.querySelector('.wg-card__media').classList.remove('has-device'); stats.failed = String(e); }
  const wait = () => { D = window.__workDevices?.find((d) => d.kind === 'phone'); if (D?.ready) { new ResizeObserver(() => { phoneAs = ''; kick(); }).observe(D.media); phoneAs = ''; stats.phoneReady = true; kick(); } else setTimeout(wait, 120); }; wait();
  if (!stats.set) set({ arrive: O.arrive }); stats.ready = true; kick(); tell({ ready: 1, reduced, mouse });
})();
