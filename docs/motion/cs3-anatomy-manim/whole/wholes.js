// Three ways the ten objects make one harness.
const camMix = (a, b, e, o) => camera(Math.exp(mix(Math.log(a.px), Math.log(b.px), e)), mix(a.az, b.az, e), mix(a.el, b.el, e), a.c.map((v, i) => mix(v, b.c[i], e)), o);
// a camera path: [time, camera] keys, eased between
const path = (keys, t, o) => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [t0, a] = keys[i], [t1, b] = keys[i + 1]; return [camMix(a, b, sine(seg(t, t0, t1)), o), mix(a.k ?? 1, b.k ?? 1, sine(seg(t, t0, t1)))]; };

// The animator's flat pictures for the three written parts, on a floor 110 by 88, all lying at z 0.
const FLATS = {
  gate(o, u) { const s = [], C = (x, y, w, d, icon, bars, lab, on = 0, inside) => s.push(o.box(x, y, w, d, 0, .05, 1.6, 'card') + (on ? o.g(on, o.box(x, y, w, d, 0, .05, 1.6, 'card mine')) : '') + o.icon(icon, x + 2, y + 2, .1, 4.4, on > .5 ? 'dk' : '') + [...Array(bars)].map((_, i) => o.flat(x + 2.4, y + 8.2 + i * 2.4, (w - 5) * [.7, 1, .6, .85, .7][i], 1, .5, .1, on > .5 ? 'bar on' : 'bar lo')).join('') + (inside ? o.text(inside, x + 2.4, y + 10.6, .1, 2.5) : '') + (lab ? o.text(lab, x, y + d + 4, .1, 2.6, on > .5 ? 'hi' : '') : ''));
    const L = (p) => s.push(o.line(p.map(([x, y]) => [x, y, 0]))), ys = [-20, -2.5, 15];
    L([[-26, -9], [-19, -9]]); L([[-26, 17], [-19, 17]]); L([[-19, -13], [-19, 22]]); ys.forEach((y) => L([[-19, y + 7], [-12, y + 7]])); L([[19, -13], [19, 22]]); ys.forEach((y) => L([[12, y + 7], [19, y + 7]])); L([[19, 4.5], [26, 4.5]]);
    C(-50, -23, 24, 28, 'layout', 5, 'SCREEN'); C(-50, 11, 24, 13, 'grid', 1, 'BUTTON'); [['COMPONENTS'], ['SPACING'], ['TYPE']].forEach(([n], i) => C(-12, ys[i], 24, 14, 'check', 0, '', 0, n)); C(26, -3, 24, 15, 'checks', 2, 'MOVES ON', sine(seg(u, .6, .8)));
    const p = seg(u, .1, .55); if (p > 0 && p < 1) { const q = [[-26, -9], [-19, -9], [-19, 4.5], [-12, 4.5], [12, 4.5], [26, 4.5]], j = p * 5, i = Math.min(4, Math.floor(j)); s.push(o.disc(mix(q[i][0], q[i + 1][0], j - i), mix(q[i][1], q[i + 1][1], j - i), 1.1, .2, 'dot')); } return s.join(''); },
};

// ---------- 1. A place: ten rooms around the desk where AI works. From above it is a floor plan, which is the flat picture. ----------
const Place = (() => {
  const GX = 116, GY = 98, W0 = 110, D0 = 92, cell = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [2, 2], [1, 2], [0, 2], [0, 1]], mid = (i) => [(cell[i][0] - 1.5) * GX, (cell[i][1] - 1) * GY];
  const ST = (i) => 3.4 + i * .55, FULL = { px: 1600 / 640, az: 90, el: 90, c: [0, 0, 0], k: 0 }, ISO = { px: 1600 / 690, az: 58, el: 41, c: [0, 0, 8], k: 1 };
  const inRoom = (i, m) => ({ ...m, c: [mid(i)[0] + (m.c ? m.c[0] : 0), mid(i)[1] + (m.c ? m.c[1] : 0), m.c ? m.c[2] : 0] });
  // hx: which room the camera is in; o1.now: every move finished
  function draw(P, k, t, { focus = -1, dim = 0, flat = 0, u: uf, green = 1, done = 0 } = {}) {
    const s = [], vis = (i) => i === focus ? 1 : 1 - dim, room = (i) => { const [x, y] = mid(i), o = Ob(P, [x, y, 0], k), [n, name, key] = TEN[i], u = i === focus && uf !== undefined ? uf : done ? 1 : clamp((t - ST(i)) / 1.7), lit = seg(u, .02, .12), a = [];
      a.push(o.box(-W0 / 2, -D0 / 2, W0, D0, -5, 5, 5, 'ground'));
      if (i === focus && flat > 0) a.push(o.g(flat, FLATS[key](Ob(P, [x, y, 0], 0), done ? 1 : clamp((t - 17.4) / 2.4)))); const fo = i === focus ? 1 - flat : 1;
      a.push(o.g(fo, `<g transform="${translateAlong(P, [0, -5, 0])}">${rest(i === focus ? green : done ? 0 : seg(t, ST(i) - .1, ST(i) + .2) * (1 - seg(t, ST(i) + 1.15, ST(i) + 1.7)), OBJ[key](o, u))}</g>`), o.g(fo, i === 4 || i === 9 ? o.text(n + '. ' + name, W0 / 2 - 7, i === 4 ? -D0 / 2 + 10 : D0 / 2 - 6, 0, 6.2, 'lm', 'end') : o.text(n + '. ' + name, -W0 / 2 + 7, D0 / 2 - 6, 0, 6.2, 'lm'))); return o.g(vis(i), a.join('')); };
    const desk = () => { const o = Ob(P, [0, 0, 0], k), w = GX + W0, all = done ? 1 : seg(t, 9.6, 10.4), n = done ? 10 : TEN.reduce((a, _, i) => a + seg(t, ST(i) + 1.1, ST(i) + 1.6), 0), a = [o.box(-w / 2, -D0 / 2, w, D0, -5, 5, 5, 'ground')];
      a.push(o.box(-70, -32, 140, 58, 0, 14, 5, 'part'), o.box(-58, -25, 116, 44, 14, 3, 3.4, 'card'), o.g(all, o.box(-58, -25, 116, 44, 14, 3, 3.4, 'card mine')));
      const B = [[-53, -20, 30, 3], [-53, -14, 22, 3], [-53, -7, 30, 21], [-18, -20, 34, 15], [-18, -1, 15, 15], [1, -1, 15, 15], [21, -20, 32, 3], [21, -14, 26, 3], [21, -8, 30, 3], [21, 4, 32, 10]]; B.forEach(([x, y, w, d], i) => { const v = clamp(n - i); if (v > 0) a.push(o.g(v, o.flat(x, y, w, d, 1.6, 17 + (1 - v) * 14, all > .5 ? 'bar on' : 'bar lo'))); });
      a.push(o.text('AI DRAWS THE SCREEN HERE', -w / 2 + 7, D0 / 2 - 6, 0, 6.2, 'lm')); return o.g(1 - dim, a.join('')); };
    // a pulse from each room to the desk as its part goes in
    const pulse = TEN.map((_, i) => { const q = done ? 0 : seg(t, ST(i) + .8, ST(i) + 1.25); if (q <= 0 || q >= 1) return ''; const [x, y] = mid(i), e = sine(q), tx = clamp(x, -50, 50), ty = 0; return Ob(P).disc(mix(x, tx, e), mix(y, ty, e), 4, 18 * k * Math.sin(q * Math.PI) + 1, 'dot'); }).join('');
    const R = (r) => cell.map((c, i) => [c, i]).filter(([c]) => c[1] === r).sort((a, b) => a[0][0] - b[0][0]).map(([, i]) => i);
    R(0).forEach((i) => s.push(room(i))); s.push(room(9), desk(), room(4)); R(2).forEach((i) => s.push(room(i))); s.push(pulse); return s.join('');
  }
  const CLOSE = inRoom(6, { px: 1600 / 185, az: 56, el: 34, c: [0, 0, 12], k: 1 }), PLAN = inRoom(6, { px: 1600 / 176, az: 90, el: 90, c: [0, 0, 0], k: 0 });
  const KEYS = [[0, FULL], [1.3, FULL], [3.2, ISO], [11, ISO], [12.9, CLOSE], [15.6, CLOSE], [17.4, PLAN], [21, PLAN], [23.6, ISO], [25, ISO]];
  const play = (t, W, H) => { const [P, k] = path(KEYS, t, [W / 2, H / 2]), dim = sine(seg(t, 11.4, 12.7)) * (1 - sine(seg(t, 21.6, 23))), flat = sine(seg(t, 16.2, 17.3)) * (1 - sine(seg(t, 21.2, 22.2)));
    return draw(P, k, t, { focus: t > 11.2 ? 6 : -1, dim: dim * .93, flat, green: seg(t, 11.4, 12.2) * (1 - seg(t, 21.2, 21.8)), u: t > 11.2 && t < 22.4 ? (t < 12.4 ? 1 - seg(t, 11.4, 12.3) : clamp((t - 12.6) / 2.6)) : undefined }); };
  const whole = (W, H, m = {}) => draw(camera(W / (m.w || 690), m.az || 58, m.el || 41, [0, 0, 8], [W / 2, H / 2]), m.k ?? 1, 99, { done: 1 });
  const plan = (W, H) => draw(camera(W / 640, 90, 90, [0, 0, 0], [W / 2, H / 2]), 0, 99, { done: 1 });
  const close = (i, u, W, H, w = 185, dim = .93) => { const [x, y] = mid(i); return draw(camera(W / w, 56, 34, [x, y, 12], [W / 2, H / 2]), 1, 99, { done: 1, focus: i, u, dim }); };
  return { play, whole, plan, close };
})();

// ---------- 2. A line: one screen travels past the ten, in the order the work happens ----------
const Line = (() => {
  // before it draws, while it draws, after it draws, then what the sprint leaves behind
  const ORD = [2, 4, 3, 5, 1, 0, 6, 8, 7, 9], ST = 104, X = (j) => (j - 4.5) * ST;
  const at = (t) => { const j = clamp((t - .8) / 12.2) * 10; const i = Math.min(9, Math.floor(j)), f = j - i; return i + sine(seg(f, .42, 1)) - (0); };
  function draw(P, t, done = 0, only = -1, dim = .9) { const s = [], o = Ob(P), L = ST * 10, p = done ? 9.55 : Math.min(9.55, at(t)), sx = X(p), on = done ? 1 : sine(seg(t, .8 + 1.22 * 7.25, .8 + 1.22 * 7.6)), built = done ? 1 : clamp((p + .4) / 7);
    s.push(o.box(-L / 2 - 14, -46, L + 28, 130, -5, 5, 8, 'ground'));
    ORD.forEach((i, j) => { const q = Ob(P, [X(j), -8, 0]), u = done ? 1 : clamp((t - .8 - j * 1.22 + .1) / 1.05), op = only < 0 || only === j ? 1 : 1 - dim; s.push(q.g(op, rest(done ? (only === j ? 1 : 0) : seg(t, .5 + j * 1.22, .8 + j * 1.22) * (1 - seg(t, .8 + j * 1.22 + 1.1, .8 + j * 1.22 + 1.6)), OBJ[TEN[i][2]](q, u)))); });
    s.push(o.box(-L / 2 - 6, 34, L + 12, 27, 0, 5, 4, 'part')); for (let x = -L / 2 + 6; x < L / 2; x += 13) s.push(o.box(x, 36, 3, 23, 5, 1, 1, 'part'));
    s.push(sheet(o, sx - 13, 37, 26, 21, 6.4, 4, { bars: 3, done: built, on }));
    ORD.forEach((i, j) => s.push(o.g(only < 0 || only === j ? 1 : 1 - dim, o.text(TEN[i][1].replace('THE ', ''), X(j), 76, 0, 7.6, 'lm', 'middle')))); return s.join(''); }
  const WHOLE = { px: 1600 / 1100, az: 76, el: 46, c: [0, 14, 0] }, near = (x) => ({ px: 1600 / 330, az: 70, el: 34, c: [x, 14, 10] });
  const play = (t, W, H) => { const x = X(Math.min(9, Math.max(.35, at(t)))), e = sine(seg(t, 13.2, 15.6)); return draw(camMix(near(x), WHOLE, e, [W / 2, H / 2]), t); };
  const whole = (W, H, w = 1100, el = 46, az = 76) => draw(camera(W / w, az, el, [0, 14, 0], [W / 2, H / 2]), 99, 1), close = (j, t, W, H) => draw(camera(W / 330, 70, 34, [X(j), 14, 10], [W / 2, H / 2]), t);
  return { play, whole, close, ORD, X };
})();

// ---------- 3. A stack: ten layers in one solid block that opens up; the layer you are reading slides out ----------
const Stack = (() => {
  const W0 = 108, D0 = 88, H0 = 7;
  // gap: distance between layers when open. slide: which layer is out and how far
  function draw(W, H, { open = 1, out: oi = -1, s: sl = 0, u = 0, up = 0, names = 1, px = 1.62, x = 0 }) {
    const P = camera(px * W / 1600, 52, 30, [0, 0, 14], [W * (.5 + x - .17 * open), H / 2]), s = [], pitch = mix(H0 + .6, 33, open), tot = pitch * 9; let front = '';
    for (let i = 9; i >= 0; i--) { const z = tot / 2 - i * pitch, me = i === oi && sl > 0;
      if (me) { const c = iso([0, 0, z], P), q = sine(sl), F = camera(px * W / 1600 * mix(1, 2.7, q), 52, mix(30, 34, q), [0, 0, 0], [mix(c[0], W * .7, q), mix(c[1], H * .56, q)]), o = Ob(F);
        front = o.box(-W0 / 2, -D0 / 2, W0, D0, 0, H0, 6, 'card') + (up > 0 ? o.g(up * 3, OBJ[TEN[i][2]](Ob(F, [0, -4, H0], up), u)) : '') + o.g(q, o.text(TEN[i][0] + '. ' + TEN[i][1], -W0 / 2 + 7, D0 / 2 - 6, H0, 6.2, 'lm')); }
      else { const o = Ob(P, [0, 0, z]); s.push(o.box(-W0 / 2, -D0 / 2, W0, D0, 0, H0, 6, 'card')); }
      if (names > 0) { const e = iso([-W0 / 2 + 2, D0 / 2, z + 3], P); s.push(`<g opacity="${names.toFixed(3)}"><path class="ln ${me ? '' : 'q'}" d="M${e[0] - 10} ${e[1]}H${e[0] - 50}"/><text class="lb ${me ? 'hi' : 'lm'}" x="${e[0] - 62}" y="${e[1] + 6}" font-size="17" text-anchor="end">${TEN[i][0]}. ${TEN[i][1]}</text></g>`); } }
    const o = Ob(P, [0, 0, tot / 2 + mix(H0 + .6, 34, open)]); s.push(o.box(-W0 / 2, -D0 / 2, W0, D0, 0, 12, 6, 'card mine'), o.icon('layers', -46, -36, 12, 22, 'dk'), o.text('THE HARNESS', -44, 32, 12, 9.6, 'dk')); return s.join('') + front; }
  const play = (t, W, H) => { const open = sine(seg(t, 1.2, 3.2)) * (1 - sine(seg(t, 14.4, 16))), three = [[4.2, 1], [7.5, 6], [10.8, 8]]; let oi = -1, a = 0, u = 0, up = 0; for (const [t0, i] of three) if (t >= t0 && t < t0 + 3.2) { oi = i; a = seg(t, t0, t0 + .7) * (1 - seg(t, t0 + 2.6, t0 + 3.2)); up = sine(seg(t, t0 + .4, t0 + .85)) * (1 - sine(seg(t, t0 + 2.45, t0 + 2.8))); u = clamp((t - t0 - .75) / 1.4); }
    return draw(W, H, { open, out: oi, s: a, u, up, names: seg(t, 2.6, 3.4) * (1 - seg(t, 14.2, 14.7)) }); };
  const still = (W, H, oi, m = {}) => draw(W, H, { open: 1, out: oi, s: oi < 0 ? 0 : 1, u: 1, up: 1, ...m });
  return { play, still, draw };
})();
const WL_CSS = `.wl{}.lb.lm{fill:#c9cfc6}`;
