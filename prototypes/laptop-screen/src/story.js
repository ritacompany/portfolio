// What happens on the laptop's screen, as one pure function of time: ask for any moment and it is drawn, nothing is remembered.
// The M turns into a desktop, someone opens Mondai and marks their active action item as complete. Everything is drawn in units:
// the screen is always 1000 wide. What the product does here was looked up in ritacompany/mondai (see README.md).
import { spring, track, clamp, lerp, range, cubicBezier, rng, UI, TYPE, HEAVY } from '../../../site/lib/motion.js';
import line from './line.json';
export const DEFAULTS = { into: 'line', open: 'click', bg: 'blocks', bright: 120, colour: 100, hue: 0, soft: 0, zoom: 110, side: 50, move: 0, wait: 1.2, speed: 100, push: 180, pointer: 110, hold: 2.5, slow: 50 };
export const LIMITS = { bright: [20, 200], colour: [0, 200], hue: [-180, 180], soft: [0, 100], zoom: [100, 300], side: [0, 100], move: [0, 100], wait: [.3, 5], speed: [40, 200], push: [100, 220], pointer: [60, 200], hold: [1, 10], slow: [0, 90] };
export const INTOS = ['line', 'dock', 'signal', 'part'], BGS = ['blocks', 'streaks', 'bands', 'own'];
export const tidy = (s = {}) => { const o = { ...DEFAULTS }; for (const k in LIMITS) if (Number.isFinite(+s[k]) && s[k] !== null && s[k] !== '') o[k] = clamp(+s[k], ...LIMITS[k]); if (INTOS.includes(s.into)) o.into = s.into; if (BGS.includes(s.bg)) o.bg = s.bg; if (/^(click|already)$/.test(s.open)) o.open = s.open; return o; };
const GREEN = '#3af146', LIT = '#39f145', PAGE = '#070707', EDGE = '#383a3a', INK = '#f1f3ef', DIM = '#8f938d', BAR = '#3b3d3c';
const PW = 2048, PH = 1330, SANS = '"LS Heebo",sans-serif', MONO = '"LS Plex",monospace';
const SOFT = cubicBezier(.65, 0, .35, 1), OUT = cubicBezier(.25, 1, .5, 1);
const reach = (p) => { p = clamp(p); return p * p * p * (10 + p * (6 * p - 15)); }; // how a hand moves: minimum jerk

// ---- when things happen, in story seconds
const LONG = { line: 2.5, dock: 1.2, signal: 1.9, part: 2.1 };
export function plan(S) {
  const p = { m: S.wait }; p.desk = p.m + LONG[S.into]; const click = S.open === 'click';
  p.hand = p.desk + (click ? -.12 : .35); p.dock = click ? p.hand + .85 : -1; p.open = click ? p.dock + .42 : S.into === 'dock' ? p.desk - .1 : -9; p.page = click || S.into === 'dock' ? p.open + .3 : -9;
  p.go = Math.max(p.page + .9, p.hand); p.ring = p.go + .95; p.menu = p.ring + .1; p.mark = p.menu + .78; p.tick = p.mark + .1; p.list = p.tick + .75; p.out = p.list + 1.2; p.done = p.out + .9;
  p.shut = p.done + S.hold; p.back = p.shut + .3; p.end = p.back + 1.1; return p;
}
// how fast the story runs at this moment. The waits are in real seconds, so the speed leaves them alone
export const pace = (t, S, p = plan(S)) => (t < p.m || (t >= p.done && t < p.shut) ? 1 : S.speed / 100);
// what is true in the product at this moment; the checks read this
export const facts = (t, S, p = plan(S)) => ({ count: t < p.tick + .2 || t >= p.back + .5 ? '2/4' : '3/4', active: t < p.list ? 'Conduct usability testing sessions' : 'Synthesize usability findings', menu: t >= p.menu && t < p.mark ? 'Mark as complete' : '', pace: 'Aug 28', browser: t >= p.open && t < p.back });

// ---- pictures at two sizes: full for the screen, tiny for the light it throws
const canvas = (w, h, cpu) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); c.g = c.getContext('2d', { willReadFrequently: !!cpu }); c.g.imageSmoothingQuality = 'high'; return c; };
const cover = (g, im, W, H, zoom = 1, side = .5) => { const k = Math.max(W / im.width, H / im.height) * zoom, w = im.width * k, h = im.height * k; g.drawImage(im, (W - w) * side, (H - h) / 2, w, h); };
export function wallpaper(im, S, aspect, w = 1100) { // his picture with his own changes, worked out once
  const h = Math.round(w / aspect), c = canvas(w, h, true); if (S.soft > 0) { const k = Math.pow(1 - S.soft / 100, 2) * .5 + .012, s = canvas(w * k, h * k, true); cover(s.g, im, s.width, s.height, S.zoom / 100, S.side / 100); let a = s; while (a.width * 2 < w) { const b = canvas(a.width * 2, a.height * 2, true); b.g.drawImage(a, 0, 0, b.width, b.height); a = b; } c.g.drawImage(a, 0, 0, w, h); } else cover(c.g, im, w, h, S.zoom / 100, S.side / 100);
  const b = S.bright / 100, s = S.colour / 100, r = S.hue * Math.PI / 180; if (b === 1 && s === 1 && !r) return c; const px = c.g.getImageData(0, 0, w, h), d = px.data, C = Math.cos(r), N = Math.sin(r);
  const m = [.213 + C * .787 - N * .213, .715 - C * .715 - N * .715, .072 - C * .072 + N * .928, .213 - C * .213 + N * .143, .715 + C * .285 + N * .14, .072 - C * .072 - N * .283, .213 - C * .213 - N * .787, .715 - C * .715 + N * .715, .072 + C * .928 + N * .072];
  for (let i = 0; i < d.length; i += 4) { const x = d[i], y = d[i + 1], z = d[i + 2], q = m[0] * x + m[1] * y + m[2] * z, v = m[3] * x + m[4] * y + m[5] * z, n = m[6] * x + m[7] * y + m[8] * z, l = .213 * q + .715 * v + .072 * n; d[i] = (l + (q - l) * s) * b; d[i + 1] = (l + (v - l) * s) * b; d[i + 2] = (l + (n - l) * s) * b; } c.g.putImageData(px, 0, 0); return c;
}
const COLS = 25;
export function kit(art, bg, tiny) { const w = tiny ? 128 : 1024, a = canvas(w, w * PH / PW, tiny); a.g.drawImage(art, 0, 0, w, a.height); const b = tiny ? canvas(64, 64 * bg.height / bg.width, true) : bg; if (tiny) b.g.drawImage(bg, 0, 0, b.width, b.height);
  // the same picture in four steps from coarse to fine, for Signal. Blocks are twice as wide as they are tall, like the ones in his pictures
  const steps = [1, 2, 4, 8].map((n) => { const c = canvas(COLS * n, Math.round(COLS * 2 * bg.height / bg.width) * n, true); c.g.drawImage(bg, 0, 0, c.width, c.height); return c; }); return { art: a, bg: b, steps, tiny, whole: art }; }

// ---- small drawing helpers
const box = (g, x, y, w, h, r = 0) => { g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2))); };
const fill = (g, c, x, y, w, h, r) => { g.fillStyle = c; box(g, x, y, w, h, r); g.fill(); };
const edge = (g, c, lw, x, y, w, h, r) => { g.strokeStyle = c; g.lineWidth = lw; box(g, x + lw / 2, y + lw / 2, w - lw, h - lw, r - lw / 2); g.stroke(); };
const blend = (a, b, t) => { const f = (c, i) => parseInt(c.slice(i, i + 2), 16); return `rgb(${[1, 3, 5].map((i) => Math.round(lerp(f(a, i), f(b, i), clamp(t)))).join()})`; };
let K; const say = (g, s, x, y, size, c, { w = 400, mono, gap = 0, align = 'left', outline } = {}) => { if (K.tiny) return; g.font = `${w} ${size}px ${mono ? MONO : SANS}`; g.letterSpacing = gap + 'px'; g.textAlign = align; g.textBaseline = 'alphabetic'; if (outline) { g.strokeStyle = c; g.lineWidth = outline; g.strokeText(s, x, y); } else { g.fillStyle = c; g.fillText(s, x, y); } g.letterSpacing = '0px'; };
const faded = (g, a, f) => { if (a <= .003) return; const was = g.globalAlpha; g.globalAlpha = was * clamp(a); f(); g.globalAlpha = was; };
const check = (g, x, y, s, p, c, lw) => { if (p <= 0) return; const a = [-.5, .02], b = [-.13, .38], d = [.52, -.36], l1 = .52, k = clamp(p); g.strokeStyle = c; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x + a[0] * s, y + a[1] * s); const q = Math.min(1, k / .36); g.lineTo(x + lerp(a[0], b[0], q) * s, y + lerp(a[1], b[1], q) * s); if (k > .36) g.lineTo(x + lerp(b[0], d[0], (k - .36) / .64) * s, y + lerp(b[1], d[1], (k - .36) / .64) * s); g.stroke(); };

// ---- the desktop
const DOCK = { icon: 46, gap: 12, pad: 9, foot: 10 }, icons = 5;
const dockAt = (h) => { const w = icons * DOCK.icon + (icons - 1) * DOCK.gap + 2 * DOCK.pad, y = h - DOCK.foot - DOCK.icon - 2 * DOCK.pad; return { x: 500 - w / 2, y, w, h: DOCK.icon + 2 * DOCK.pad, at: (i) => [500 - w / 2 + DOCK.pad + i * (DOCK.icon + DOCK.gap), y + DOCK.pad] }; };
const ME = 2; // the M sits in the middle of the dock
const mark = (g, x, y, s, r) => { g.save(); box(g, x, y, s, s, r); g.clip(); g.fillStyle = GREEN; g.fillRect(x, y, s, s); const w = s * .9; g.drawImage(K.art, x + (s - w) / 2, y + (s - w * PH / PW) / 2, w, w * PH / PW); g.restore(); };
const lines = (g, x, y, ...all) => all.forEach((l) => l.forEach((q, i) => (i ? g.lineTo(x + q[0], y + q[1]) : g.moveTo(x + q[0], y + q[1]))));
const RAIL = [(g, x, y) => lines(g, x, y, [[-7, 4], [-5, 2], [-5, -3], [-2, -7], [2, -7], [5, -3], [5, 2], [7, 4], [-7, 4]], [[-2, 7], [2, 7]]), (g, x, y) => { g.moveTo(x - 7, y - 1); lines(g, x, y, [[-7, -1], [0, -8], [7, -1], [7, 8], [2, 8], [2, 2], [-2, 2], [-2, 8], [-7, 8], [-7, -1]]); }, (g, x, y) => { g.roundRect(x - 8, y - 7, 16, 14, 2); lines(g, x, y, [[-8, 0], [8, 0]], [[-3, -7], [-3, 7]], [[3, -7], [3, 7]]); }, (g, x, y) => lines(g, x, y, [[-8, -5], [-3, -7], [3, -5], [8, -7], [8, 5], [3, 7], [-3, 5], [-8, 7], [-8, -5]], [[-3, -7], [-3, 5]], [[3, -5], [3, 7]]), (g, x, y) => { g.arc(x, y - 3.5, 3.6, 0, 7); g.moveTo(x - 7, y + 8); g.quadraticCurveTo(x, y - 1, x + 7, y + 8); }, (g, x, y) => { g.roundRect(x - 8, y - 4, 16, 12, 2); lines(g, x, y, [[-3, -4], [-3, -8], [3, -8], [3, -4]]); }];
const GLYPHS = [ // plain apps, so only the M stands out
  (g, x, y) => { box(g, x - 11, y - 8, 22, 16, 3); g.moveTo(x - 11, y - 3); g.lineTo(x + 11, y - 3); }, (g, x, y) => { box(g, x - 11, y - 8, 22, 16, 3); g.moveTo(x - 10, y - 6); g.lineTo(x, y + 2); g.lineTo(x + 10, y - 6); }, null,
  (g, x, y) => { box(g, x - 10, y - 9, 20, 19, 3); g.moveTo(x - 10, y - 3); g.lineTo(x + 10, y - 3); g.moveTo(x - 4, y - 12); g.lineTo(x - 4, y - 8); g.moveTo(x + 4, y - 12); g.lineTo(x + 4, y - 8); }, (g, x, y) => { box(g, x - 9, y - 11, 18, 22, 3); g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y - 4); g.moveTo(x - 4, y + 1); g.lineTo(x + 4, y + 1); }];
function dock(g, h, t, p, S, noMark) {
  const d = dockAt(h); fill(g, 'rgba(18,18,22,.72)', d.x, d.y, d.w, d.h, 17); edge(g, 'rgba(255,255,255,.16)', 1.5, d.x, d.y, d.w, d.h, 17);
  for (let i = 0; i < icons; i++) { const [x, y] = d.at(i), s = DOCK.icon; if (i === ME) { if (noMark) continue; const since = t - p.dock, hop = S.open === 'click' && since > 0 && since < .42 ? Math.sin(Math.PI * since / .42) * 17 : 0; mark(g, x, y - hop, s, 11); if (t > p.page && p.page > 0 || p.open < 0) fill(g, '#fff', x + s / 2 - 2.2, y + s + 2.4, 4.4, 4.4, 2.2); continue; }
    fill(g, '#26262b', x, y, s, s, 11); if (K.tiny) continue; g.strokeStyle = '#9b9ba3'; g.lineWidth = 2.4; g.lineCap = g.lineJoin = 'round'; GLYPHS[i](g, x + s / 2, y + s / 2); g.stroke(); }
}
// the browser with Mondai's Action Hub in it. Lengths are measured from the window's own corner
const WIN = { x: 62, y: 38, w: 876, bar: 42 }, winH = (h) => h - WIN.y - 78;
const HUB = { x: 92, w: 508, head: 92, count: 158, label: 190, a: 204, card: 82 }; const Y = { b: HUB.a + HUB.card + 40, two: HUB.a + HUB.card + 26 }; Y.done = Y.b + HUB.card + 20; Y.done2 = HUB.a + HUB.card + 20; const UNDER = 48; // the completed row and what sits under it
export const RING = [WIN.x + HUB.x + 29, WIN.y + HUB.a + HUB.card / 2];
const MENU = { x: HUB.x - 1, y: HUB.a + HUB.card / 2 + 24, w: 252, h: 54 };
function item(g, y, title, words, on, off, tick, cool) { // on: how active it is, off: how dimmed, tick: how far the tick is drawn, cool: from the green moment to the resting look
  const x = HUB.x, w = HUB.w, H = HUB.card; fill(g, '#0c0e0c', x, y, w, H, 12); edge(g, blend(EDGE, LIT, on), 2, x, y, w, H, 12); g.fillStyle = blend(EDGE, '#234a27', on); g.fillRect(x + 58, y + 2, 1.6, H - 4);
  const cx = x + 29, cy = y + H / 2, r = 13; g.lineWidth = lerp(2.4, 6, on); g.strokeStyle = blend('#5b5e59', '#0fdc20', on); if (tick <= 0) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); }
  else { const s = 1 + .16 * Math.sin(Math.PI * clamp(tick)); g.fillStyle = blend('#39f145', '#0d2a10', cool); g.beginPath(); g.arc(cx, cy, (r + 3) * s, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = blend('#39f145', '#1f8f2b', cool); g.stroke(); check(g, cx, cy, 17, tick, blend('#041105', '#a9d9ad', cool), 3.4); }
  faded(g, 1 - .52 * off, () => { say(g, title, x + 76, y + 36, 23, INK, { w: 600 }); fill(g, BAR, x + 76, y + 52, words, 9, 4.5); }); if (K.tiny) fill(g, '#777', x + 76, y + 20, 300, 18, 4);
}
function hub(g, W, H, t, p, close) {
  const up = (i) => (p.page < 0 ? 1 : spring(t - p.page - i * .055, TYPE.k, TYPE.d)), rise = (i, f) => faded(g, up(i), () => { g.save(); g.translate(0, (1 - up(i)) * 14); f(); g.restore(); });
  g.fillStyle = blend(PAGE, '#141815', close); g.fillRect(0, 0, W, H); // a black page on a black laptop on a black card would lose the screen
  rise(0, () => { edge(g, EDGE, 1.6, 20, WIN.bar + 16, 46, H - WIN.bar - 32, 12); for (let i = 0; i < 6; i++) { if (i === 1) fill(g, '#1a1d1a', 26, WIN.bar + 68, 34, 34, 8); if (!K.tiny) { g.strokeStyle = i === 1 ? INK : '#7d807b'; g.lineWidth = 2; g.lineCap = g.lineJoin = 'round'; g.beginPath(); RAIL[i](g, 43, WIN.bar + 44 + i * 41); g.stroke(); } } });
  rise(1, () => { say(g, 'Real users. Real answers.', HUB.x, HUB.head, 29, INK, { w: 700 }); fill(g, BAR, HUB.x, HUB.head + 17, 372, 9, 4.5); });
  rise(2, () => { const r = spring(t - p.tick - .2, TYPE.k, TYPE.d), y = HUB.count; g.save(); g.beginPath(); g.rect(HUB.x - 2, y - 27, 64, 35); g.clip(); say(g, '2', HUB.x, y - r * 34, 32, LIT, { w: 700 }); say(g, '3', HUB.x, y + (1 - r) * 34, 32, LIT, { w: 700 }); g.restore(); say(g, '/4', HUB.x + 18, y, 32, LIT, { w: 700 }); say(g, 'WEEKLY ACTION ITEMS COMPLETE', HUB.x + 66, y - 4, 16, INK, { mono: 1, gap: 2 }); if (K.tiny) fill(g, LIT, HUB.x, y - 20, 50, 20, 4); });
  const m = spring(t - p.list, TYPE.k, TYPE.d), lit = spring(t - p.list - .1, TYPE.k, TYPE.d), tick = clamp((t - p.tick) / .3), b = lerp(Y.b, HUB.a, m), done = lerp(Y.done, Y.done2, m), gone = clamp((t - p.tick - .1) / .3);
  rise(3, () => { say(g, 'ACTIVE', HUB.x, HUB.label, 14, LIT, { mono: 1, gap: 2.4 }); g.fillStyle = EDGE; g.fillRect(HUB.x + 74, HUB.label - 5, HUB.w - 74, 1.5); });
  rise(5, () => faded(g, 1 - m * 2.4, () => { const y = Y.two + 4; say(g, 'NOT STARTED', HUB.x, y, 14, '#b9bcb6', { mono: 1, gap: 2.4 }); g.fillStyle = EDGE; g.fillRect(HUB.x + 124, y - 5, HUB.w - 124, 1.5); }));
  rise(6, () => { edge(g, EDGE, 1.6, HUB.x, done, HUB.w, 34, 9); say(g, `COMPLETED ${t < p.tick + .2 ? 2 : 3}`, HUB.x + 15, done + 22, 13, '#b9bcb6', { mono: 1, gap: 2 }); const older = done + UNDER + m * (HUB.card + 12); item(g, older, 'Write a discussion guide', 300, 0, 1, 1, 1); });
  const leave = range(m, 0, .3), land = range(m, .5, .95), first = (y, off, cool) => item(g, y, 'Conduct usability testing sessions', 330, 1 - gone, off, t < p.tick ? 0 : Math.max(.001, tick), cool); // it leaves its place before the next one takes it, and comes back under Completed
  rise(4, () => { faded(g, 1 - leave, () => first(HUB.a, 0, 0)); faded(g, land, () => first(done + UNDER, 1, 1)); });
  rise(5, () => item(g, b, 'Synthesize usability findings', 296, lit, 0, 0, 0));
  // the right side: where the current Pathway stands. The pace moves once a week, never with a finished item, so nothing here changes
  rise(4, () => { const x = 640, w = W - x - 24; say(g, '02', x - 2, 103, 50, '#1fae2c', { w: 600, mono: 1, outline: 1.6 }); say(g, 'Cognition', x + 66, 96, 23, INK, { w: 600 });
    for (const [i, k, v] of [[0, 'TARGET', 'Aug 30'], [1, 'PACE', 'Aug 28']]) { const bw = (w - 12) / 2, bx = x + i * (bw + 12); edge(g, EDGE, 1.6, bx, 124, bw, 74, 9); say(g, k, bx + 12, 148, 12, LIT, { mono: 1, gap: 1.8 }); say(g, v, bx + 12, 178, 20, INK, { w: 600 }); }
    edge(g, EDGE, 1.6, x, 216, w, H - 216 - 24, 12); for (let i = 0; i < 5; i++) { const y = 236 + i * 46; if (y > H - 60) break; if (i) { g.fillStyle = i < 2 ? '#1f8f2b' : EDGE; g.fillRect(x + 32, y - 13, 1.8, 13); } fill(g, i < 2 ? '#0a2b0e' : PAGE, x + 16, y, 34, 33, 7); edge(g, i === 1 ? LIT : i ? '#444' : '#1f8f2b', 1.8, x + 16, y, 34, 33, 7); if (!i) check(g, x + 33, y + 17, 15, 1, '#3bd748', 2.6); else say(g, '0' + (i + 1), x + 33, y + 22, 15, i === 1 ? LIT : '#77797a', { mono: 1, align: 'center' }); fill(g, i === 1 ? '#8f938d' : BAR, x + 64, y + 8, [70, 82, 66, 88, 92][i], 8, 4); fill(g, i === 1 ? '#1fae2c' : '#262629', x + 64, y + 21, [48, 60, 54, 54, 54][i], 6, 3); } });
  // clicking the ring of the active item offers one thing
  const o = spring(t - p.menu, UI.k * 1.6, UI.d * 1.3), shut = clamp((t - p.mark - .06) / .12); if (t > p.menu && shut < 1) faded(g, Math.min(o * 1.4, 1 - shut), () => { const s = lerp(.86, 1, o), { x, y, w, h } = MENU; g.save(); g.translate(x + 30, y); g.scale(s, s); g.translate(-x - 30, -y); fill(g, '#1b1c1b', x, y, w, h, 11); edge(g, '#4a4c49', 1.6, x, y, w, h, 11); const over = range(t, p.mark - .22, p.mark - .1); if (over) fill(g, `rgba(255,255,255,${.09 * over + (t > p.mark ? .08 : 0)})`, x + 4, y + 4, w - 8, h - 8, 8); check(g, x + 27, y + h / 2, 20, 1, LIT, 3.6); say(g, 'Mark as complete', x + 50, y + 35, 23, INK, { w: 600 }); g.restore(); });
}
function browser(g, h, t, p, W0) {
  const o = p.open < 0 ? 1 : spring(t - p.open, 130, 20.5), c = clamp((t - p.shut) / .3), k = OUT(c); if (o <= .001 || c >= 1) return; const H = winH(h), [ix, iy] = dockAt(h).at(ME), s = lerp(.1, 1, o) * lerp(1, .9, k), cx = lerp(ix + DOCK.icon / 2, WIN.x + WIN.w / 2, o), cy = lerp(iy, WIN.y + H / 2, o);
  faded(g, Math.min(1, o * 3) * (1 - k), () => { g.save(); g.translate(cx, cy); g.scale(s, s); g.translate(-WIN.w / 2, -H / 2); if (!K.tiny) { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 34 * W0 / 1000; g.shadowOffsetY = 12 * W0 / 1000; } fill(g, '#131315', 0, 0, WIN.w, H, 17); g.shadowColor = 'transparent'; g.shadowBlur = g.shadowOffsetY = 0;
    g.save(); box(g, 0, 0, WIN.w, H, 17); g.clip(); hub(g, WIN.w, H, t, p, spring(t - p.go - .1, HEAVY.k, HEAVY.d) - spring(t - p.out, HEAVY.k, HEAVY.d)); fill(g, '#161618', 0, 0, WIN.w, WIN.bar); g.fillStyle = '#29292c'; g.fillRect(0, WIN.bar - 1.5, WIN.w, 1.5); for (let i = 0; i < 3; i++) fill(g, '#57575b', 20 + i * 19, 15, 12, 12, 6); fill(g, '#2a2a2d', WIN.w / 2 - 160, 8, 320, 26, 8); say(g, 'mondaibyrita.com', WIN.w / 2, 27, 16.5, '#c9c9ce', { align: 'center' }); g.restore(); edge(g, '#8d8b96', 2.6, 0, 0, WIN.w, H, 17); g.restore(); });
}
// the pointer: from the lower right, to the M in the dock, to the ring, to the menu, then out of the way
const tip = (h, t, p) => { const [ix, iy] = dockAt(h).at(ME), rest = [870, h * .74], icon = [ix + 26, iy + 27], ring = [RING[0] + 3, RING[1] + 3], pick = [WIN.x + MENU.x + 226, WIN.y + MENU.y + 34], off = [WIN.x + HUB.x + HUB.w - 46, WIN.y + HUB.a + 50]; // the empty end of the item that is active next
  const legs = p.dock > 0 ? [[p.hand, p.dock - .08, icon], [p.go, p.ring - .08, ring], [p.menu + .3, p.mark - .1, pick], [p.mark + .16, p.mark + .9, off]] : [[p.go, p.ring - .08, ring], [p.menu + .3, p.mark - .1, pick], [p.mark + .16, p.mark + .9, off]]; let at = rest; for (const [a, b, to] of legs) { if (t <= a) break; const q = reach((t - a) / (b - a)), dx = to[0] - at[0], dy = to[1] - at[1], bow = Math.sin(Math.PI * q) * .07; at = [at[0] + dx * q - dy * bow, at[1] + dy * q + dx * bow]; } return at; };
const ARROW = [[0, 0], [0, 22.5], [5.2, 17.6], [8.7, 25.6], [12.6, 23.9], [9.2, 16.1], [16.4, 15.6]];
function pointer(g, h, t, p, S) { const a = clamp((t - p.hand) / .2) * (1 - clamp((t - p.out - .5) / .3)); /* its work is done, so it goes, as a pointer does while you read */ if (a <= 0 || K.tiny) return; const [x, y] = tip(h, t, p), press = [p.dock, p.ring, p.mark].reduce((n, c) => n + (c > 0 ? Math.exp(-(((t - c) / .07) ** 2)) : 0), 0), s = 1.35 * S.pointer / 100 * (1 - .17 * press); faded(g, a, () => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); ARROW.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#0a0a0a'; g.fill(); g.restore(); }); }
// how close the view is, and what it looks at
export const camera = (h, t, p, S) => { const c = spring(t - p.go - .1, HEAVY.k, HEAVY.d) - spring(t - p.out, HEAVY.k, HEAVY.d), z = Math.exp(Math.log(S.push / 100) * c), half = 500 / z, tall = h / 2 / z, fx = WIN.x + HUB.x + HUB.w / 2, fy = 162 + h / 2 / (S.push / 100); /* the count sits just under the notch and the headline is out of the picture */ return { z, x: clamp(lerp(500, fx, c), half, 1000 - half), y: clamp(lerp(h / 2, fy, c), tall, h - tall) }; };
function desktop(g, h, t, p, S, W, o = {}) {
  const c = camera(h, t, p, S); g.save(); if (c.z > 1.0001) { g.translate(500, h / 2); g.scale(c.z, c.z); g.translate(-c.x, -c.y); }
  const m = S.move / 100, s = 1 + .1 * m; g.drawImage(K.bg, 500 - 500 * s + 48 * m * Math.sin(t * .55), h / 2 - h / 2 * s, 1000 * s, h * s);
  const chrome = o.chrome ?? 1; if (chrome > 0) faded(g, chrome, () => { g.fillStyle = 'rgba(8,8,11,.62)'; g.fillRect(0, 0, 1000, 25); if (!K.tiny) { for (const [x, w] of [[18, 34], [66, 26], [104, 30]]) fill(g, '#a9a9b0', x, 10, w, 5.5, 2.7); for (const [x, w] of [[914, 14], [938, 44]]) fill(g, '#a9a9b0', x, 10, w, 5.5, 2.7); } dock(g, h, t, p, S, o.noMark); browser(g, h, t, p, W); pointer(g, h, t, p, S); }); g.restore();
}

// ---- the M, and four ways out of it. a is the first part, b the loading, c the reveal; going back leaves the loading out
const seat = (h) => { const k = Math.min(1000 / PW, h / PH); return { k, x: (1000 - k * PW) / 2, y: (h - k * PH) / 2 }; };
const whole = (g, h) => { const s = seat(h); g.fillStyle = GREEN; g.fillRect(0, 0, 1000, h); g.drawImage(K.art, s.x, s.y, s.k * PW, s.k * PH); };
const P = line.points, N = P.length, far = (a, b, n) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); return [a[0] + (a[0] - b[0]) / l * n, a[1] + (a[1] - b[1]) / l * n]; };
const LENGTH = P.slice(1).reduce((n, q, i) => n + Math.hypot(q[0] - P[i][0], q[1] - P[i][1]), 0);
const inUnits = (h) => { const s = seat(h); return (q) => [s.x + q[0] * s.k, s.y + q[1] * s.k]; };
const trace = (g, pts) => { pts.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); };
const WAYS = {
  // the M pulls straight into a loading bar. What loads is the desktop itself, seen through the bar, and when it is full the bar opens
  line(g, h, { a, b, c }, desk) {
    const u = inUnits(h), th = line.thick * seat(h).k, e = a, y0 = h / 2, thin = 34, L = 190, R = 810; g.fillStyle = GREEN; g.fillRect(0, 0, 1000, h);
    if (c <= 0) { const pts = P.map((q, i) => { const m = u(q); return [lerp(m[0], lerp(L, R, i / (N - 1)), e), lerp(m[1], y0, e)]; }), w = lerp(th, thin, e); g.strokeStyle = '#050505'; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'butt'; g.beginPath(); trace(g, pts); g.stroke(); const k = range(e, .6, 1), r = w / 2; if (k > 0) { g.fillStyle = '#050505'; for (const [q, n] of [[pts[0], pts[1]], [pts[N - 1], pts[N - 2]]]) { const l = Math.hypot(q[0] - n[0], q[1] - n[1]), dx = (q[0] - n[0]) / l, dy = (q[1] - n[1]) / l; g.beginPath(); g.ellipse(q[0], q[1], r * k, r, Math.atan2(dy, dx), 0, 7); g.fill(); } } }
    const open = SOFT(c), x = lerp(L - thin / 2, 0, open), w = lerp(R - L + thin, 1000, open), hh = lerp(thin, h, open), r = lerp(thin / 2, 0, range(open, .6, 1)) + 26 * Math.sin(Math.PI * open); if (b <= 0 && c <= 0) return; g.save(); box(g, x, y0 - hh / 2, w, hh, r); g.clip(); g.fillStyle = '#050505'; g.fillRect(0, 0, 1000, h); g.beginPath(); g.rect(x, 0, w * clamp(b), h); g.clip(); desk({ chrome: range(c, .7, 1) }); const glow = 1 - range(open, 0, .8); if (glow > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= .8 * glow; g.fillStyle = '#a9c8d8'; g.fillRect(0, 0, 1000, h); } g.restore();
  },
  // the whole picture shrinks and becomes the app in the dock
  dock(g, h, { c }, desk) { desk({ noMark: true }); const [ix, iy] = dockAt(h).at(ME), e = c, w = 1000 * Math.pow(DOCK.icon / 1000, e), hh = h * Math.pow(DOCK.icon / h, e), q = (w - 1000) / (DOCK.icon - 1000), x = ix * q, y = lerp(0, iy, Math.pow(q, 1.25)), r = lerp(0, 11, e) + 60 * Math.sin(Math.PI * e) * (w / 1000); const base = seat(h).k * PW, mw = base * Math.pow(DOCK.icon * .9 / base, e); g.save(); box(g, x, y, w, hh, r); g.clip(); g.fillStyle = GREEN; g.fillRect(x, y, w, hh); g.drawImage(K.art, x + (w - mw) / 2, y + (hh - mw * PH / PW) / 2, mw, mw * PH / PW); g.restore(); },
  // the line breaks up first, the blocks spread from it, and each one sharpens until it is the desktop
  signal(g, h, { c }, desk) {
    const rows = K.steps[0].height, cw = 1000 / COLS, ch = h / rows, u = inUnits(h), near = cells(rows, u, cw, ch, h), s = seat(h), slip = Math.sin(Math.PI * clamp(c * 1.15)), art = K.art; g.fillStyle = GREEN; g.fillRect(0, 0, 1000, h);
    for (let r = 0; r < rows; r++) { const dx = near.slip[r] * slip * 60, y = r * ch; g.save(); g.beginPath(); g.rect(0, y, 1000, ch + .5); g.clip(); g.drawImage(art, s.x + dx, s.y, s.k * PW, s.k * PH); g.restore(); }
    const ready = []; g.imageSmoothingEnabled = false; for (let i = 0; i < near.when.length; i++) { const q = (c - near.when[i] * .62) / .38; if (q <= 0) continue; const x = i % COLS, y = i / COLS | 0; if (q >= .86) { ready.push([x, y]); continue; } const n = Math.min(3, q / .86 * 4 | 0), k = K.steps[n], f = 1 << n, jump = Math.round(near.slip[y] * slip * 3 * (1 - q)); g.drawImage(k, clamp(x + jump, 0, COLS - 1) * f, y * f, f, f, x * cw, y * ch, cw + .6, ch + .6); } g.imageSmoothingEnabled = true;
    if (ready.length) { g.save(); g.beginPath(); for (const [x, y] of ready) g.rect(x * cw - .3, y * ch - .3, cw + .6, ch + .6); g.clip(); desk({ chrome: range(c, .84, 1) }); g.restore(); }
  },
  // the desktop runs through the M like something loading, then the M swells until it is the whole screen
  part(g, h, { b, c }, desk) {
    const u = inUnits(h), pts = P.map(u), k = seat(h).k, th = line.thick * k, go = SOFT(c), path = go ? [far(pts[0], pts[1], go * 700), ...pts, far(pts[N - 1], pts[N - 2], go * 700)] : pts; desk({ chrome: range(c, .72, 1) }); const glow = 1 - range(c, 0, .7); if (glow > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= .42 * glow; g.fillStyle = '#8fd0c0'; g.fillRect(0, 0, 1000, h); g.restore(); }
    if (b < 1) { const len = LENGTH * k; g.save(); g.strokeStyle = '#050505'; g.lineWidth = th + 3; g.lineJoin = 'round'; g.setLineDash([len, len * 3]); g.lineDashOffset = -len * b; g.beginPath(); trace(g, pts); g.stroke(); g.restore(); }
    const y = K.layer(g), q = y.g; q.save(); q.setTransform(g.getTransform()); q.fillStyle = GREEN; q.fillRect(-2, -2, 1004, h + 4); q.globalCompositeOperation = 'destination-out'; q.lineWidth = lerp(th, h * 2.1, go * go); q.lineJoin = 'round'; q.beginPath(); trace(q, path); q.stroke(); q.restore(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(y, 0, 0); g.restore();
  },
};
let had = '', cellsNow; const cells = (rows, u, cw, ch, h) => { const key = rows + ' ' + h; if (key === had) return cellsNow; had = key; const pts = P.filter((_, i) => !(i % 4)).map(u), R = rng(7), when = [], slip = Array.from({ length: rows }, () => (R() < .55 ? 0 : (R() - .5) * 2)); let max = 0; const d = []; for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) { let m = 1e9; for (const q of pts) m = Math.min(m, Math.hypot(q[0] - (x + .5) * cw, q[1] - (y + .5) * ch)); d.push(m); max = Math.max(max, m); } for (const m of d) when.push(clamp(.74 * m / max + .26 * R())); return (cellsNow = { when, slip }); };
const phases = (way, q) => { // q in story seconds since the M let go
  if (way === 'line') return { a: SOFT(range(q, 0, .75)), b: q < .8 ? 0 : clamp(Math.max(track(q, [[.8, 0], [.8, .36], [1.15, .62], [1.42, 1.01]], 90, 19), SOFT(range(q, 1.35, 1.8)))), c: range(q, 1.85, 2.5) };
  if (way === 'part') return { b: q < 0 ? 0 : clamp(Math.max(track(q, [[0, 0], [0, .4], [.45, .66], [.8, 1.004]], 80, 18), SOFT(range(q, .75, 1.22)))), c: range(q, 1.25, 2.1) };
  if (way === 'dock') return { c: SOFT(range(q, .05, 1.1)) }; return { c: range(q, 0, 1.9) };
};
const backwards = (way, q) => { const e = 1 - q; if (way === 'line') return { a: SOFT(range(e, 0, .4)), b: range(e, .4, .55), c: range(e, .5, 1) }; if (way === 'part') return { b: range(e, .02, .3), c: range(e, .22, 1) }; if (way === 'dock') return { c: SOFT(e) }; return { c: e }; };

// draw the screen at story time t on a canvas W by H
export function draw(g, W, H, t, S, kitNow) {
  K = kitNow; K.layer ??= () => { const y = (K._l ??= canvas(g.canvas.width, g.canvas.height, K.tiny)); if (y.width !== g.canvas.width || y.height !== g.canvas.height) { y.width = g.canvas.width; y.height = g.canvas.height; } y.g.setTransform(1, 0, 0, 1, 0, 0); y.g.globalCompositeOperation = 'source-over'; y.g.clearRect(0, 0, y.width, y.height); return y; };
  const p = plan(S), h = H / W * 1000; g.save(); g.scale(W / 1000, W / 1000); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  const desk = (o) => desktop(g, h, t, p, S, W, o); if (t <= p.m || t >= p.end) whole(g, h); else if (t < p.desk) WAYS[S.into](g, h, phases(S.into, t - p.m), desk); else if (t < p.back) desk(); else WAYS[S.into](g, h, backwards(S.into, range(t, p.back, p.end)), desk); g.restore();
}
// the same picture gives the same name, so nothing is drawn twice
export const name = (t, S, p = plan(S)) => (t <= p.m || t >= p.end ? 'm' : t >= p.done + .9 && t < p.shut && !S.move ? 'done' : t.toFixed(4));
