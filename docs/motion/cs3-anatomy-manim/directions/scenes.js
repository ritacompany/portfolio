// ---------- A. Tip it up: the flat check picture is the gauge bench seen from above ----------
const A = (() => {
  const G = { x: -255, y: -105, w: 510, d: 210, r: 5 }, PI = 40, X0 = -228, TW = 33, TOP = 5;
  const F = [[4, 22, 25, 8], [21, -31, 9, 9], [4, -18, 25, 14], [4, 11, 11, 7], [18, 11, 11, 7], [12, 22, 21, 8]].map(([x, y, w, d], i) => ({ x: X0 + i * PI + x, y, w, d }));
  const R = { x: 42, w: 104 }, CALL = { x: 186, y: -24, w: 48, d: 48 }, RISE = 6, REST = TOP + 1.6;
  const mid = F.map((f) => f.x + f.w / 2), KEY = [[3, -243], [4, mid[0]], [5, mid[1]], [5.8, mid[2]], [6.4, mid[3]], [7, mid[4]], [7.6, mid[5]], [9.2, 60], [10.9, 162]];
  const SL = KEY.map((p, i) => { if (!i || i === KEY.length - 1) return 0; const a = (p[1] - KEY[i - 1][1]) / (p[0] - KEY[i - 1][0]), b = (KEY[i + 1][1] - p[1]) / (KEY[i + 1][0] - p[0]); return 2 * a * b / (a + b); });
  const place = (t) => { if (t <= KEY[0][0]) return KEY[0][1]; for (let i = 1; i < KEY.length; i++) if (t <= KEY[i][0]) { const [t0, a] = KEY[i - 1], [t1, b] = KEY[i], h = t1 - t0, u = (t - t0) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h * SL[i - 1] + (3 * u2 - 2 * u3) * b + (u3 - u2) * h * SL[i]; } return KEY[KEY.length - 1][1]; };
  const lift = (x) => { let m = 0; for (const f of F) { const d = Math.max(0, f.x - (x + 2.5), (x - 2.5) - (f.x + f.w)); if (d < 6) m = Math.max(m, RISE - (6 - Math.sqrt(36 - d * d))); } return m; };
  const caught = F.map((f) => { for (let t = 2; t < 12; t += 1 / 120) if (place(t) + 2.5 >= f.x) return t; return 99; });
  const tipAt = (t) => sine(seg(t, 1.3, 3)) * (1 - sine(seg(t, 11.4, 13.1)));
  function draw(t, W, H, force) {
    const tip = force ?? tipAt(t), P = tipped(tip, [0, 0], [W / 2, H / 2 + 26 * tip], W * .85 / 510, W * .83 / 510), K = Kin(P), o = [], x = place(t), up = lift(x) * 1, vis = clamp(tip * 2.4 - .3), up1 = clamp(tip * 1.6);
    const blk = (i) => { const f = F[i], h = 1.2 + (RISE + .4) * up1; return K.solid(slabOf({ ...f, r: 2.6 }, TOP, h, P, 6), 'pl', `--t:${hue('#2a2c29', '#eefae8', up1)};--s:${hue('#2a2c29', '#a4aea3', up1)};--d:${hue('#2a2c29', '#767c74', up1)}`); };
    o.push(K.box(G.x, G.y, G.w, G.d, -13, 13, G.r, 'ground'));
    if (vis > 0) o.push(`<g opacity="${vis}">`, ...[-46].map((y) => K.box(-250, y - 2.5, 424, 5, 0, 3.4, 1, 'part')), '</g>');
    // links, as in the flat pictures
    o.push(K.line([[X0 + 6 * PI - 7, 0, 0], [R.x, 0, 0]]), K.line([[R.x + R.w, 0, 0], [CALL.x, 0, 0]]));
    F.forEach((_, i) => { const q = spring(t - caught[i]), X = X0 + i * PI + 5, a = q * Math.PI / 2; o.push(K.disc(X, -60, 3.4, .2, 'hole'));
      if (t > caught[i]) o.push(K.disc(X, -60, 2.3, .4, 'flag', `opacity:${clamp(q)}`));
      if (vis > 0 && q > .02) { const c = Math.cos(a), s = Math.sin(a), Q = (u, v) => [X + u * c - v * s, -60, 1 + u * s + v * c]; o.push(`<g opacity="${vis}">`, K.face([Q(29, 0), Q(15, 0), Q(15, -18 * q), Q(29, -18 * q)], 'flag'), K.line([Q(0, 0), Q(30, 0)], 'pole'), '</g>'); } });
    const gx = (s) => `<g opacity="${vis}" transform="${translateAlong(P, [x, 0, 0])}">${s}</g>`;
    const leg = (y) => K.box(-11, y - 6, 22, 12, 2, 7, 2, 'part') + K.can(0, y, 3.6, 9, 45, 'part') + K.can(0, y, 5, 50, 4, 'part');
    if (vis > 0) o.push(gx(leg(-46)));
    F.forEach((f, i) => { const X = X0 + i * PI; o.push(K.box(X, -36, TW, 70, 0, TOP, 3.4, 'card'));
      [[4, -31, 12, 3], [21, -31, 9, 9], [4, -18, 25, 14], [4, 1, 20, 2.6], [4, 5.6, 15, 2.6], [4, 11, 11, 7], [18, 11, 11, 7], [4, 22, 25, 8]].forEach(([a, b, w, d]) => { const p = [f.x - X, f.y, f.w, f.d]; if (a < p[0] + p[2] && p[0] < a + w && b < p[1] + p[3] && p[1] < b + d) return; o.push(K.flat(X + a, b, w, d, 2, TOP)); }); });
    o.push(K.box(R.x, -36, R.w, 70, 0, TOP, 3.4, 'card'), K.flat(R.x + 5, -31, 18, 60, 2.4, TOP), K.flat(R.x + 28, -31, 28, 3.4, 1.6, TOP));
    for (let i = 0; i < 3; i++) o.push(K.flat(R.x + 28 + i * 24, -22, 21, 18, 2.4, TOP), K.flat(R.x + 28, 2 + i * 6, 46 - i * 8, 2.6, 1.3, TOP));
    o.push(K.flat(R.x + 74, 21, 25, 8, 2.6, TOP));
    const front = (f) => f.x > x + 2.5; F.forEach((f, i) => { if (!front(f)) o.push(blk(i)); });
    // the line that reads the screens is the edge of the blade
    if (vis < 1) o.push(`<g opacity="${(1 - vis) * (1 - seg(t, 12.9, 13.4))}">`, K.face([[x - 9, -44, TOP + 2], [x, -44, TOP + 2], [x, 44, TOP + 2], [x - 9, 44, TOP + 2]], 'band'), K.line([[x, -44, TOP + 2], [x, 44, TOP + 2]], 'sw'), '</g>');
    if (vis > 0) o.push(`<g opacity="${vis}" transform="${translateAlong(P, [x, 0, up])}">`, K.box(-2.5, -40, 5, 80, REST, 8, 1, 'part'), K.line([[2.5, -39.5, REST + .6], [2.5, 40, REST + .6]], 'sw'), ...[-28, 28].map((y) => K.can(0, y, 2, REST + 8, 34, 'part')), '</g>');
    F.forEach((f, i) => { if (front(f)) o.push(blk(i)); });
    o.push(K.card({ ...CALL, h: 8, icon: 'eye', bars: 2, on: sine(seg(t, 13, 13.6)) }), K.person(CALL.x + CALL.w - 1, CALL.y + 1, 8, out(seg(t, 12.7, 13.2))));
    if (vis > 0) { o.push(`<g opacity="${vis}">`, K.box(-250, 43.5, 424, 5, 0, 3.4, 1, 'part'), '</g>');
      const a = (-.13 + lift(x) / RISE * .36) * Math.PI * 2, Z = 70, tk = radialTicks(0, 0, 19, 30, 5, Z, [1.6, 3.4], P);
      o.push(gx(leg(46) + K.box(-7, -54, 14, 108, 54, 8, 2.4, 'part') + K.can(0, 0, 23, 62, 8, 'part') + `<path class="dialface" d="${ring(0, 0, 21, Z, P, 60)}"/>` + K.line([[0, 0, 0], [0, 0, 0]], 'ln q') + `<path class="ln q" d="${tk.minor}"/><path class="ln" d="${tk.major}"/>` + K.line([[-Math.sin(a) * 5, Math.cos(a) * 5, Z], [Math.sin(a) * 16, -Math.cos(a) * 16, Z]], 'needle') + K.can(0, 0, 2.2, Z, 1, 'part'))); }
    o.push(K.text('MISTAKES PLANTED ON PURPOSE', X0, 65, 0, 7.6), K.text('A REAL SCREEN', R.x, 65, 0, 7.6), K.text('MY CALL', CALL.x, CALL.y + CALL.d + 13, 0, 7.6, t > 13.2 ? 'hi' : ''));
    return o.join('');
  }
  return { draw, dur: 15.6, tipAt };
})();

// ---------- the harness picture, flat or tipped ----------
const PARTS = [['THE', 'SAFETY NET', 'grid'], ['THE', 'CYCLE', 'loop'], ['THE', 'BRIEFING', 'doc'], ['THE', 'TOOLBOX', 'code'], ['THE', 'NOTEBOOK', 'list'], ['THE', 'CONDUCTOR', 'dots'], ['THE', 'CHECKPOINT', 'check'], ['THE', 'TEST DRIVE', 'checks'], ['THE', 'FINAL SAY', 'chat'], ['THE', 'DASHBOARD', 'eye']];
function hub(tip, W, H) {
  const P = tipped(tip, [0, 0], [W / 2, H / 2 + 14], W * .92 / 1360 * 2.6, W * .84 / 1360 * 2.6), K = Kin(P), o = [], u = 1 / 2.6;
  const N = PARTS.map((p, i) => { const a = (-90 + 36 * i) * Math.PI / 180; return { p, x: Math.cos(a) * 580 * u, y: Math.sin(a) * 250 * u, top: Math.sin(a) < -.35 }; });
  N.forEach((n) => o.push(K.line([[0, 0, 0], [n.x, n.y, 0]])));
  const card = (n) => K.card({ x: n.x - 24, y: n.y - 16, w: 48, d: 32, h: 9, icon: n.p[2], bars: 2, is: 10 }) + K.flat(n.x - 27, n.y + 19.5, 54, tip < .5 ? 0.01 : 7.5, 1, .1, 'gap') + K.text(n.p[0] + ' ' + n.p[1], n.x, n.top && tip < .5 ? n.y - 20 : n.y + 25, 0, 4.8, '', 'middle');
  const all = [...N.map((n) => [depthOf([n.x, n.y, 0], P), card(n)]), [depthOf([0, 0, 0], P), K.card({ x: -38, y: -20, w: 76, d: 40, h: 26, icon: 'layers', on: 1, inside: 'THE HARNESS' })]];
  return o.join('') + all.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('');
}

// ---------- B. One machine: ten parts that dock into the harness ----------
const B = (() => {
  const G = { x: -190, y: -112, w: 380, d: 224, r: 9 }, PW = 60, BX = (i) => -165 + (i % 5) * 67.5;
  // The top row runs left to right and the bottom row back again, so the parts go round.
  const pos = (i) => i < 5 ? [BX(i), -92] : [BX(9 - i), 36];
  const land = (i) => 1 + i * .5;
  function draw(t, W, H, o1 = {}) {
    const { up = -1, amount = 1, px = W * .72 / 420, az = 52, el = 40, dy = 2, still } = o1;
    const P = camera(px, az, el, [0, 0], [W / 2, H / 2 + dy]), K = Kin(P), o = [], power = still ? 1 : sine(seg(t, 6.3, 7));
    const byD = (a) => a.sort((p, q) => depthOf([...p, 0], P) - depthOf([...q, 0], P));
    byD(corners(G, 20)).forEach(([x, y]) => o.push(K.can(x, y, 8, -20, 6, 'part')));
    o.push(K.box(G.x, G.y, G.w, G.d, -14, 14, G.r, 'ground'));
    const sc = corners(G, 9); sc.forEach(([x, y]) => o.push(K.disc(x, y, 2, .1, 'hole')));
    for (let i = 0; i < 10; i++) { const [x, y] = pos(i); o.push(K.flat(x - 2, y - 2, PW + 4, 60, 5, .1, 'hole')); [18, 30, 42].forEach((d) => o.push(K.disc(x + d, y < 0 ? y + 53 : y + 3, 1.6, .2, 'dot', `opacity:${(still ? 1 : seg(t, land(i) + .45, land(i) + .6))}`))); }
    const cart = (i) => { const [x, y] = pos(i), q = still ? 1 : seg(t, land(i), land(i) + .55); if (q <= 0) return ''; const pull = i === up ? amount : 0, z = (1 - out(q)) * 60 + pull * 44;
      const s = K.card({ x, y, w: PW, d: 56, z, h: 14, icon: PARTS[i][2], inside: PARTS[i].slice(0, 2), is: 17, ls: 7 }); return `<g opacity="${clamp(q * 3)}">${pull > .02 ? K.flat(x, y, PW, 56, 4, .3, 'hole') : ''}${s}</g>`; };
    const grab = still ? up : (t > 7.6 ? 6 : -1);
    const rows = (a) => a.map((i) => [pos(i)[0], i]).sort((p, q) => p[0] - q[0]).map(([, i]) => i);
    const C = { x: -165, y: -26, w: 330, d: 52, h: 24 };
    for (const i of rows([0, 1, 2, 3, 4])) o.push(cart(i));
    o.push(K.card({ ...C, icon: 'layers', on: power, is: 19 }), K.text('THE HARNESS', C.x + 32, 3, C.h, 9.4, power > .5 ? 'dk' : ''));
    [90, 106, 122, 138].forEach((x) => o.push(K.box(x, -14, 8, 28, C.h, 3, 2, power > .5 ? 'mine' : 'part')));
    for (const i of rows([5, 6, 7, 8, 9])) o.push(cart(i));
    return o.join('');
  }
  const play = (t, W, H) => draw(t, W, H, { up: 6, amount: out(seg(t, 7.8, 8.6)) });
  return { draw, play, dur: 11 };
})();

// ---------- C. Small objects: one for each idea, all on the same stand ----------
const C = (() => {
  const stand = (K) => corners({ x: -70, y: -70, w: 140, d: 140 }, 16).sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y]) => K.can(x, y, 7, -17, 6, 'part')).join('') + K.box(-70, -70, 140, 140, -11, 11, 9, 'ground');
  const back = (a, P) => a.sort((p, q) => p[0] - q[0]).map((x) => x[1]).join('');
  const cycle = (K, t) => { const o = [K.can(0, 0, 60, 0, 7, 'part'), K.disc(0, 0, 53, 7.1, 'ln q')], turn = sine(seg(t, .3, 1.5)) * 90 + sine(seg(t, 1.7, 2.9)) * 90, L = ['doc', 'spark', 'checks', 'eye'];
    const s = L.map((ic, i) => { const a = (i * 90 - 45 + turn) * Math.PI / 180, x = Math.cos(a) * 37, y = Math.sin(a) * 37, front = i === 3 && turn > 179; return [depthOf([x, y, 0], K.P), K.card({ x: x - 15, y: y - 15, w: 30, d: 30, z: 7, h: 11, icon: ic, is: 18, on: i === 3 ? sine(seg(t, 2.7, 3.1)) : 0 })]; });
    s.push([0, K.can(0, 0, 11, 7, 20, 'part') + K.can(0, 0, 6, 27, 3, 'lit')]);
    o.push(back(s)); return o.join(''); };
  const plate = (K, t) => { const o = [], P = K.P, H = 26, a = out(seg(t, .3, 1)), b = out(seg(t, 1.5, 2.2)), pill = (x, y, z, h, cls) => K.solid(slabOf({ x, y, w: 62, d: 26, r: 13 }, z, h, P, 10), cls);
    corners({ x: -58, y: -52, w: 116, d: 104 }, 6).sort((p, q) => p[0] + p[1] - q[0] - q[1]).forEach(([x, y]) => o.push(K.can(x, y, 4, 0, H, 'part')));
    o.push(K.box(-60, -54, 120, 108, H, 7, 6, 'card'));
    [-40, 14].forEach((y) => o.push(K.solid(slabOf({ x: -31 - 1.5, y: y - 1.5, w: 65, d: 29, r: 14.5 }, H + 7, .1, P, 10), 'slot')));
    // ours drops in and sits flush; the one we never made is too square for the hole and stays up
    if (a > 0) o.push(`<g opacity="${clamp(a * 3)}">${pill(-31, -40, H + 7 + (1 - a) * 46, mix(9, .8, a), 'mine')}${K.flat(-13, -28.4, 26, 3.6, 1.8, H + 7 + (1 - a) * 46 + mix(9, .8, a), 'bar on')}</g>`);
    if (b > 0) o.push(`<g opacity="${clamp(b * 3)}">${K.box(-35, 11, 70, 32, H + 7 + (1 - b) * 46, 10, 2, 'bad')}${K.flat(-13, 25, 26, 3.6, 1.8, H + 17 + (1 - b) * 46, 'bar')}</g>`);
    return o.join(''); };
  const say = (K, t) => { const o = [K.box(-58, -54, 116, 108, 0, 10, 6, 'card')], Y = [-34, 0, 34], T = 10;
    Y.forEach((y, i) => o.push(K.flat(-48, y - 6, i === 2 ? 62 : 96, 12, 6, T + .1, 'hole')));
    const go = [sine(seg(t, .3, 1.2)) * 84, sine(seg(t, .8, 1.7)) * 84, sine(seg(t, 1.3, 2.1)) * 50];
    Y.forEach((y, i) => { if (i < 2) o.push(K.can(-42 + go[i], y, 5, T, 6, 'part')); });
    o.push(K.can(-42 + go[2], 34, 5, T, 6, 'lit'));
    const on = sine(seg(t, 2.1, 2.6)); o.push(K.box(24, 18, 28, 32, T, 8, 4, 'part'), K.can(38, 34, 3, T + 8, 22, 'part'), K.can(38, 34, 9.5, T + 30, 11, 'part'), `<g opacity="${on}">${K.can(38, 34, 9.5, T + 30, 11, 'mine')}</g>`);
    return o.join(''); };
  const gauge = (K, t) => { const P = K.P, x = mix(-46, 30, sine(seg(t, .4, 2.4))), f = { x: -14, y: 12, w: 26, d: 10, r: 3 }, d = Math.max(0, f.x - x - 3, x - 3 - f.x - f.w), up = d < 7 ? Math.max(0, 7 - (7 - Math.sqrt(49 - d * d))) : 0, o = [K.box(-62, -52, 124, 5, 0, 4, 1, 'part')], mv = (s, z = 0) => `<g transform="${translateAlong(P, [x, 0, z])}">${s}</g>`;
    const leg = (y) => K.box(-10, y - 6, 20, 12, 2, 7, 2, 'part') + K.can(0, y, 3.6, 9, 40, 'part');
    o.push(mv(leg(-49.5)), K.box(-26, -38, 50, 76, 0, 6, 4, 'card'), K.flat(-20, -32, 18, 4, 2, 6), K.flat(-20, -23, 38, 18, 3, 6), K.flat(-20, 1, 30, 3, 1.5, 6), K.flat(-20, 24, 38, 8, 3, 6));
    const blk = K.solid(slabOf(f, 6, 8, P, 6), 'lit'), bl = mv(K.box(-3, -42, 6, 84, 8, 8, 1, 'part') + K.line([[3, -42, 8.6], [3, 42, 8.6]], 'sw') + [-26, 26].map((y) => K.can(0, y, 2, 16, 28, 'part')).join(''), up);
    o.push(...(f.x > x + 3 ? [bl, blk] : [blk, bl]), K.box(-62, 47, 124, 5, 0, 4, 1, 'part'));
    const a = (-.13 + up / 7 * .36) * Math.PI * 2, Z = 64, tk = radialTicks(0, 0, 18, 30, 5, Z, [1.6, 3.4], P);
    o.push(mv(leg(49.5) + K.box(-7, -57, 14, 114, 49, 7, 2, 'part') + K.can(0, 0, 22, 56, 8, 'part') + `<path class="dialface" d="${ring(0, 0, 20, Z, P, 60)}"/><path class="ln q" d="${tk.minor}"/><path class="ln" d="${tk.major}"/>` + K.line([[-Math.sin(a) * 5, Math.cos(a) * 5, Z], [Math.sin(a) * 15, -Math.cos(a) * 15, Z]], 'needle')));
    return o.join(''); };
  const LIST = [cycle, plate, say, gauge];
  const one = (i, t, cx, cy, px) => { const K = Kin(camera(px, 45, 34, [0, 0, 18], [cx, cy])); return stand(K) + LIST[i](K, t); };
  const play = (t, W, H) => LIST.map((_, i) => one(i, i === 0 ? t - .3 : t - .3 - i * 3, W * (.125 + i * .25), H * .58, W * .00118)).join('');
  return { one, play, dur: 14 };
})();

// ---------- how the two styles match: the same six parts, flat then solid ----------
function match(W, H) {
  const o = [], n = 5, cw = W / n, px = W / 760;
  [[90, 90, H * .27], [60, 38, H * .76]].forEach(([az, el, cy], row) => { for (let i = 0; i < n; i++) { const K = Kin(camera(px, az, el, [0, 0, row ? 6 : 0], [cw * (i + .5), cy])), P = K.P;
    if (i === 0) o.push(K.card({ x: -30, y: -24, w: 60, d: 48, h: 10, icon: 'doc', bars: 2 }));
    if (i === 1) { o.push(K.box(-22, -30, 44, 60, 0, 5, 3.4, 'card')); [[-16, -24, 20, 3], [-16, -16, 32, 14], [-16, 4, 26, 3], [-16, 16, 32, 8]].forEach(([x, y, w, d]) => o.push(K.flat(x, y, w, d, 2, 5)));
      if (!row) o.push(K.face([[-32, -4, 6], [32, -4, 6], [32, 5, 6], [-32, 5, 6]], 'band'), K.line([[-32, 5, 6], [32, 5, 6]], 'sw')); else o.push(K.box(-36, 0, 72, 5, 7, 22, 1, 'part'), K.line([[-35.5, 5, 7.6], [35.5, 5, 7.6]], 'sw')); }
    if (i === 2) { if (!row) o.push(K.card({ x: -30, y: -20, w: 60, d: 40, h: 8 }), K.flat(-25, -6, 50, 12, 1, 8, 'flag'), K.text('NOT OURS', 0, 2.6, 8, 6, 'dk', 'middle')); else { o.push(K.card({ x: -30, y: -20, w: 60, d: 40, h: 8 })); const Q = (x, z) => [x, 0, 8 + z]; o.push(K.disc(-8, 0, 3, 8.1, 'hole'), K.face([Q(-8, 38), Q(18, 38), Q(18, 22), Q(-8, 22)], 'flag'), K.line([Q(-8, 0), Q(-8, 39)], 'pole')); } }
    if (i === 3) o.push(K.card({ x: -30, y: -24, w: 60, d: 48, h: 10, icon: 'eye', bars: 2, on: 1 }), K.person(29, -23, 10));
    if (i === 4) { const c = [[-48, -10], [14, -10]]; o.push(K.line([[-20, 4, 0], [14, 4, 0]])); c.forEach(([x, y]) => o.push(K.card({ x, y, w: 32, d: 28, h: 8, icon: 'layers', is: 12 }))); o.push(K.disc(-3, 4, 2.6, .3, 'dot')); }
  } });
  return o.join('');
}
