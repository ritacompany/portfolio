// What happens on the laptop's screen, as one pure function of time: ask for any moment and it is drawn, nothing is remembered.
// The M shrinks into the dock, Mondai's week opens out of it, someone presses the active Action Item, marks it complete and the next one
// lights up. Told in shapes: no words, no zoom, tight corners (Chadwick, 30 December). The window is look B of
// ../../../work-animations/screen-options/looks.mjs. What the product does was looked up in ritacompany/mondai: a press on an item opens a
// small panel with three choices, only the active item can be completed, a done item turns dim and the system makes the next one active.
// Everything is in units: the screen is always 1000 wide.
import { spring, clamp, lerp, range, cubicBezier, rng, UI, TYPE } from '../../../../site/lib/motion.js';
export const DEFAULTS = { on: true, bg: 'gradient', c1: '#39f145', c2: '#0c7a3c', c3: '#04150b', angle: 123, mid: 45, noise: 45, grain: 2, size: 100, round: 11, line: 100, bars: 100, accent: '#39f145', event: '#c044f0', page: '#070807', wait: .3, speed: 100, hold: 2.5, end: 'stay', hand: 100 };
const LIMITS = { angle: [0, 360], mid: [5, 95], noise: [0, 100], grain: [1, 8], size: [60, 108], round: [0, 48], line: [40, 260], bars: [40, 220], wait: [0, 3], speed: [40, 250], hold: [.5, 10], hand: [0, 200] };
export const tidy = (s = {}) => { const o = { ...DEFAULTS }; for (const k in LIMITS) if (s[k] !== null && s[k] !== '' && Number.isFinite(+s[k])) o[k] = clamp(+s[k], ...LIMITS[k]); for (const k of ['c1', 'c2', 'c3', 'accent', 'event', 'page']) if (/^#[0-9a-f]{6}$/i.test(s[k])) o[k] = s[k]; if (/^(flat|gradient)$/.test(s.bg)) o.bg = s.bg; if (/^(stay|again)$/.test(s.end)) o.end = s.end; if (s.on !== undefined) o.on = !!s.on; return o; };
const SOFT = cubicBezier(.65, 0, .35, 1), OUT = cubicBezier(.25, 1, .5, 1), GREEN = '#3af146', PW = 2048, PH = 1330;
const reach = (p) => { p = clamp(p); return p * p * p * (10 + p * (6 * p - 15)); }; // how a hand moves

// ---- when things happen, in story seconds
export function plan(S) {
  const p = { m: S.wait }; p.open = p.m + .62; p.desk = p.m + .85; p.page = p.open + .2; p.hand = p.page + .5; p.ring = p.hand + .75; p.menu = p.ring + .06; p.mark = p.menu + .72; p.tick = p.mark + .08; p.next = p.tick + .55; p.done = p.next + .6; p.shut = p.done + S.hold; p.back = p.shut + .22; p.end = p.back + .8; return p;
}
// how fast the story runs at this moment. The waits are in real seconds, so the speed leaves them alone
export const pace = (t, S, p = plan(S)) => (t < p.m || (t >= p.done && t < p.shut) ? 1 : S.speed / 100);
// what is true in the product at this moment; the checks read this
export const facts = (t, S, p = plan(S)) => ({ window: t >= p.open && t < p.back, panel: t >= p.menu && t < p.mark + .15, done: t >= p.tick && t < p.back, active: t < p.tick ? 'tuesday' : t < p.next ? '' : 'thursday' });
export const name = (t, S, p = plan(S), c = t) => (!S.on || t <= p.m || t >= p.end ? 'm' : t >= p.done + .4 && t < p.shut ? 'done' : t.toFixed(4) + (c === t ? '' : ' ' + c.toFixed(4))); // the same picture has the same name, so nothing is drawn twice

// ---- the background: one colour or a gradient, with noise on either
const canvas = (w, h, cpu) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); c.g = c.getContext('2d', { willReadFrequently: !!cpu }); c.g.imageSmoothingQuality = 'high'; return c; };
export function wallpaper(S, aspect, w = 1024) {
  const h = Math.round(w / aspect), c = canvas(w, h), g = c.g; if (S.bg === 'flat') g.fillStyle = S.c1; else { const a = S.angle * Math.PI / 180, x = Math.sin(a), y = -Math.cos(a), l = (Math.abs(w * x) + Math.abs(h * y)) / 2, q = g.createLinearGradient(w / 2 - x * l, h / 2 - y * l, w / 2 + x * l, h / 2 + y * l); q.addColorStop(0, S.c1); q.addColorStop(S.mid / 100, S.c2); q.addColorStop(1, S.c3); g.fillStyle = q; } g.fillRect(0, 0, w, h);
  if (S.noise > 0) { const n = canvas(w / S.grain, h / S.grain, true), px = n.g.createImageData(n.width, n.height), d = px.data, R = rng(7), a = S.noise * 1.27; for (let i = 0; i < d.length; i += 4) { const v = 128 + (R() + R() - 1) * a; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } n.g.putImageData(px, 0, 0); g.globalCompositeOperation = 'overlay'; g.imageSmoothingEnabled = S.grain < 2; g.drawImage(n, 0, 0, w, h); g.globalCompositeOperation = 'source-over'; } return c;
}
export function kit(art, bg, tiny) { const w = tiny ? 128 : 1024, a = canvas(w, w * PH / PW, tiny); a.g.drawImage(art, 0, 0, w, a.height); let b = bg; if (tiny) { b = canvas(64, 64 * bg.height / bg.width, true); b.g.drawImage(bg, 0, 0, b.width, b.height); } return { art: a, bg: b, tiny }; }

// ---- small drawing helpers
const box = (g, x, y, w, h, r = 0) => { g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2))); };
const fill = (g, c, x, y, w, h, r) => { g.fillStyle = c; box(g, x, y, w, h, r); g.fill(); }, edge = (g, c, lw, x, y, w, h, r) => { g.strokeStyle = c; g.lineWidth = lw; box(g, x, y, w, h, r); g.stroke(); };
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], clamp(t))).toString(16).padStart(2, '0')).join(''); };
const faded = (g, a, f) => { if (a <= .003) return; const was = g.globalAlpha; g.globalAlpha = was * clamp(a); f(); g.globalAlpha = was; };
const check = (g, x, y, s, p, c, lw) => { if (p <= 0) return; const a = [-.5, .04], b = [-.12, .4], d = [.54, -.36], k = clamp(p), q = Math.min(1, k / .36), l = clamp((k - .36) / .64); g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(x + a[0] * s, y + a[1] * s); g.lineTo(x + lerp(a[0], b[0], q) * s, y + lerp(a[1], b[1], q) * s); if (l) g.lineTo(x + lerp(b[0], d[0], l) * s, y + lerp(b[1], d[1], l) * s); g.stroke(); };
// the colours of the window, all worked out from three of them, so a light window works too
const look = (S) => { const [r, q, b] = hex(S.page), light = .299 * r + .587 * q + .114 * b > 140, ink = light ? '#0d0f0d' : '#eef2ec', m = (t) => mix(S.page, ink, light ? Math.min(1, t * 1.35) : t); /* thin grey needs more on white */ return { page: S.page, ink, bar: m(.07), field: m(.16), rim: m(.58), line: m(.24), grid: m(.11), today: m(.05), spot: m(.1), low: m(.23), dim: m(.45), mid: m(.57), box: m(.5), lit: S.accent, deep: mix(S.page, S.accent, .17), past: mix(S.page, S.accent, light ? .6 : .34), pastdot: mix(S.page, S.accent, light ? .8 : .55), event: S.event }; };

// ---- the window, in its own 888 by 569
const WW = 888, WH = 569, X = 92, TOP = 72 + 62, CW = 772 / 7, day = (d) => X + d * CW, at = (a) => TOP + 54 + a * 36;
// every block: day, start, length, what it is. The one being completed and the one after it move on by themselves
const WEEK = [[0, 2, 2.4, 'past'], [1, 0, 5.6, 'old'], [2, 0, 4.4, 'event'], [3, 0, 6.4, 'event'], [4, 0, 4.4, 'event'], [5, 0, 6.4, 'event'], [5, 7.6, 2.4, 'event'], [6, 3, 2.4, 'item']], NOW = [2, 5.2, 3], NEXT = [4, 7.2, 2.6];
const PANEL = { x: day(3) + 2, y: at(4.6), w: 196, h: 150 }, ROW = (i) => PANEL.y + 27 + i * 48;
const middle = ([d, a, z]) => [day(d) + CW / 2, at(a) + z * 18];
function week(g, S, t, p) {
  const C = look(S), L = S.line / 100, B = S.bars / 100, q = S.round * .48, up = (i) => spring(t - p.page - i * .03, UI.k, UI.d), bar = (x, y, w, h, c) => fill(g, c, x, y + h / 2 - h * B / 2, w, h * B, Math.min(2, S.round)), frame = (x, y, w, h, c, lw = 3, f) => { if (f) fill(g, f, x, y, w, h, q); edge(g, c, lw * L, x, y, w, h, q); };
  fill(g, C.page, 0, 0, WW, WH, 0); fill(g, C.bar, 0, 0, WW, 48, 0); for (let i = 0; i < 3; i++) fill(g, C.mid, 19.5 + i * 22, 17.5, 13, 13, 6.5); fill(g, C.field, WW / 2 - 150, 11, 300, 26, q);
  frame(16, 64, 50, WH - 80, C.line); for (let i = 0; i < 5; i++) { if (i === 1) fill(g, C.spot, 22, 130, 38, 38, q * .8); fill(g, i === 1 ? C.ink : C.dim, 33, 93 + i * 48, 16, 16, Math.min(3, q)); }
  bar(X, 76, 300, 24, C.ink); frame(X + 622, 72, 146, 34, C.line); fill(g, C.spot, X + 695, 74, 71, 30, q * .8);
  fill(g, C.today, day(2), TOP, CW, WH - TOP - 10, 0); g.fillStyle = C.grid; for (let i = 1; i < 6; i++) g.fillRect(X, TOP + 44 + i * 66 - 1.5 * L, 772, 3 * L); for (let i = 0; i < 7; i++) bar(day(i) + CW / 2 - 15, TOP + 12, 30, 18, i === 2 ? C.ink : i < 2 ? C.low : C.mid); g.fillStyle = C.line; g.fillRect(X, TOP + 42 - 1.5 * L, 772, 3 * L); g.fillStyle = C.lit; g.fillRect(day(2), TOP + 42 - 3 * L, CW, 6 * L);
  // one block: its edge, its bar of a title and its dot. on: how active it is, 0 to 1
  const block = ([d, a, z], line, dot, on = 0, title = C.dim, f = C.page, i = 0) => { const u = up(i); if (u <= .003) return; const x = day(d) + 5, y = at(a), w = CW - 10, h = z * 36; faded(g, u, () => { frame(x, y + (1 - u) * 12, w, h, line, lerp(3, 5, on), f); bar(x + 12, y + 14 + (1 - u) * 12, w - 46, 9, title); g.fillStyle = dot; g.beginPath(); g.arc(x + w - 15, y + 18 + (1 - u) * 12, 5, 0, 7); g.fill(); }); };
  WEEK.forEach(([d, a, z, k], i) => block([d, a, z], { past: C.past, old: C.line, event: C.box, item: C.lit }[k], { past: C.pastdot, item: C.lit }[k] || C.event, 0, C.dim, C.page, i));
  const lit = spring(t - p.next, TYPE.k, TYPE.d); block(NEXT, C.lit, C.lit, lit, mix(C.dim, C.ink, lit), mix(C.page, C.deep, lit), 6);
  // the active one: filled with green as it is completed, then as dim as everything that is done
  const full = clamp((t - p.tick) / .14), cool = SOFT(range(t, p.tick + .42, p.tick + .85)), over = t > p.ring - .16 && t < p.menu ? .5 : 0, press = Math.exp(-(((t - p.ring) / .07) ** 2)), [mx, my] = middle(NOW); g.save(); g.translate(mx, my); g.scale(1 - .04 * press, 1 - .04 * press); g.translate(-mx, -my);
  block(NOW, mix(C.lit, C.past, cool), full ? mix(C.page, C.lit, lerp(.1, .55, cool)) : C.lit, 1 - cool, full ? mix(C.page, C.dim, cool) : C.ink, mix(mix(C.deep, C.lit, Math.max(full, over * .25)), C.page, cool), 5); check(g, mx, my + 16, 40, (t - p.tick - .04) / .26, mix(C.page, C.pastdot, cool), 9); g.restore();
  // the small panel: three choices, the one with the tick is pressed
  const o = spring(t - p.menu, UI.k * 1.7, UI.d * 1.35), gone = clamp((t - p.mark - .08) / .1); if (o > .003 && gone < 1) faded(g, Math.min(1, o * 1.5) * (1 - gone), () => { const s = lerp(.88, 1, o), { x, y, w, h } = PANEL; g.save(); g.translate(x, y + h / 2); g.scale(s, s); g.translate(-x, -y - h / 2); frame(x, y, w, h, C.rim, 3, C.bar); const h1 = clamp((t - p.mark + .2) / .1); if (h1) faded(g, h1, () => fill(g, mix(C.bar, C.lit, t > p.mark ? .42 : .2), x + 5, ROW(1) - 21, w - 10, 42, q * .8)); [92, 116, 80].forEach((l, i) => { bar(x + 18, ROW(i) - 5, l, 10, i === 1 ? C.ink : C.mid); if (i === 1) check(g, x + w - 30, ROW(1), 22, 1, C.lit, 5); else fill(g, C.dim, x + w - 37, ROW(i) - 7, 14, 14, Math.min(3, q)); }); g.restore(); });
}
const place = (h, S) => { const k = Math.min(1, (h - 78) / WH) * S.size / 100; return { k, x: 500 - WW * k / 2, y: h / 2 - WH * k / 2 }; };
// ---- the dock, there only while the M goes in and the window comes out
const ICON = 60, dockAt = (h, i = 2) => [500 - 2.5 * ICON - 28 + i * (ICON + 14), h - 24 - ICON];
const mark = (g, K, x, y, w, h, r) => { g.save(); box(g, x, y, w, h, r); g.clip(); g.fillStyle = GREEN; g.fillRect(x, y, w, h); const s = Math.min(w / PW, h / PH), k = w > 900 ? s : lerp(s * .92, s, range(w, ICON, 1000)); g.drawImage(K.art, x + (w - PW * k) / 2, y + (h - PH * k) / 2, PW * k, PH * k); g.restore(); };
function dock(g, K, h, S, down, noMark) { const [x] = dockAt(h, 0), y = h - 24 - ICON, q = Math.min(16, 5 + S.round * .5); g.save(); g.translate(0, down * (ICON + 60)); fill(g, 'rgba(8,10,9,.78)', x - 12, y - 12, 5 * ICON + 80, ICON + 24, q + 6); for (let i = 0; i < 5; i++) { const [a] = dockAt(h, i); if (i !== 2) { fill(g, '#2b2f2c', a, y, ICON, ICON, q); fill(g, '#7f867f', a + 19, y + 19, 22, 22, Math.min(4, q)); } else if (!noMark) mark(g, K, a, y, ICON, ICON, q); } g.restore(); }
function windowAt(g, h, t, p, S, W, c1) {
  const o = spring(t - p.open, 170, 23.5), c = OUT(clamp((t - p.shut) / .26)); if (o <= .002 || c >= 1) return; const to = place(h, S), [ix, iy] = dockAt(h), s = to.k * lerp(.07, 1, o) * lerp(1, .92, c), cx = lerp(ix + ICON / 2, 500, o), cy = lerp(iy + ICON / 2, h / 2, o);
  faded(g, Math.min(1, o * 4) * (1 - c), () => { g.save(); g.translate(cx, cy); g.scale(s, s); g.translate(-WW / 2, -WH / 2); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30 * W / 1000; g.shadowOffsetY = 10 * W / 1000; fill(g, S.page, 0, 0, WW, WH, S.round); g.shadowColor = 'transparent'; g.save(); box(g, 0, 0, WW, WH, S.round); g.clip(); week(g, S, c1, p); g.restore(); edge(g, look(S).rim, 3.5 * S.line / 100, 0, 0, WW, WH, S.round); g.restore(); });
}
// the pointer: in from the lower right, to the item, to the choice with the tick, then away
const ARROW = [[0, 0], [0, 58], [14.5, 45], [24, 67], [36, 62], [26.5, 40.5], [46, 40.5]];
export function hand(h, t, p, S) { const w = place(h, S), on = ([x, y]) => [w.x + x * w.k, w.y + y * w.k], legs = [[p.hand, p.ring - .06, on([middle(NOW)[0] + 4, middle(NOW)[1] + 2])], [p.menu + .22, p.mark - .08, on([PANEL.x + PANEL.w - 58, ROW(1) + 4])], [p.mark + .14, p.mark + .8, on([day(6) + 40, at(7)])]]; let q = [on([WW, 0])[0] - 40, h * .97]; for (const [a, b, to] of legs) { if (t <= a) break; const k = reach((t - a) / (b - a)), dx = to[0] - q[0], dy = to[1] - q[1], bow = Math.sin(Math.PI * k) * .07; q = [q[0] + dx * k - dy * bow, q[1] + dy * k + dx * bow]; } return q; }
function pointer(g, h, t, p, S) { const a = clamp((t - p.hand) / .16) * (1 - clamp((t - p.mark - .75) / .25)); if (a <= 0 || !S.hand) return; const [x, y] = hand(h, t, p, S), press = [p.ring, p.mark].reduce((n, c) => n + Math.exp(-(((t - c) / .07) ** 2)), 0), s = .95 * S.hand / 100 * (1 - .16 * press) * place(h, S).k; faded(g, a, () => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); ARROW.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.lineJoin = 'miter'; g.strokeStyle = '#050505'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#fff'; g.fill(); g.restore(); }); }

// draw the screen at story time t on a canvas W by H. now is what the week itself shows: when the mouse leaves halfway, the window closes and the week in it stays as it was
export function draw(g, W, H, t, S, K, now = t) {
  const p = plan(S), h = H / W * 1000; g.save(); g.scale(W / 1000, W / 1000); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; const still = !S.on || t <= p.m || t >= p.end;
  if (still) { const k = Math.min(1000 / PW, h / PH); g.fillStyle = GREEN; g.fillRect(0, 0, 1000, h); g.drawImage(K.art, (1000 - k * PW) / 2, (h - k * PH) / 2, k * PW, k * PH); g.restore(); return; }
  g.drawImage(K.bg, 0, 0, 1000, h);
  // e: how far the M has gone into the dock. Going back it comes out of it again
  const e = t < p.back ? SOFT(range(t, p.m, p.desk - .05)) : 1 - SOFT(range(t, p.back, p.end)), down = t < p.back ? SOFT(range(t, p.open + .12, p.open + .5)) - SOFT(range(t, p.shut, p.shut + .22)) : 0; if (down < 1) dock(g, K, h, S, down, e < 1);
  if (e < 1) { const [ix, iy] = dockAt(h), w = 1000 * Math.pow(ICON / 1000, e), hh = h * Math.pow(ICON / h, e), q = (1000 - w) / (1000 - ICON); mark(g, K, ix * q, iy * Math.pow(q, 1.2), w, hh, lerp(0, Math.min(16, 5 + S.round * .5), e)); }
  windowAt(g, h, t, p, S, W, now); if (now === t) pointer(g, h, t, p, S); else faded(g, 1 - clamp((t - p.shut) / .12), () => pointer(g, h, now, p, S)); g.restore();
}
