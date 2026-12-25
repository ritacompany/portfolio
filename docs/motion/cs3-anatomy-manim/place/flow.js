// One harness for the whole page. It uses the rooms' own transitions, joined end to end: the room that is flat tips back up, the camera
// pulls out to the whole board and goes into the next room, the object makes its move and the room lies flat as its picture.
// A stop is a view the page rests on: 0 the opening, 1 to 10 the parts, 11 the closing. S.a to S.b is the move being made, S.s how far.
const Flow = (() => {
  const { mid, fit, block, draw } = Place.kit, SET = Place.SET, DUR = 9.6, STORY = 5.7, LAST = ROOMS.length + 1, S = { now: 0, a: 0, b: 1, s: 0, v: 0, T: ROOMS.map(() => 0), above: 0, up: 0 }, room = (j) => j > 0 && j < LAST ? j - 1 : -1;
  const at = () => S.s <= 0 ? S.a : S.s >= 1 ? S.b : null;
  // goal is where the scroll wants to be, like 3.4: part three, on the way to four
  function update(dt, goal) { dt = Math.max(0, dt || 0); let busy = false, want; if (S.now < DUR) { S.now = Math.min(DUR, S.now + dt * (S.a || S.s > .02 ? 4 : 1)); busy = true; }
    const lo = Math.min(S.a, S.b), hi = Math.max(S.a, S.b), next = hi - lo === 1 && goal >= lo && goal <= hi;
    if (next) want = S.b > S.a ? goal - S.a : S.a - goal; else { const end = S.s <= 0 && Math.abs(goal - S.a) > 1e-4 ? S.a : S.s >= 1 ? S.b : null; if (end !== null) { const to = Math.abs(goal - end) <= 1 ? end + Math.sign(goal - end) : Math.round(goal); if (to !== end) { S.a = end; S.b = Math.max(0, Math.min(LAST, to)); S.s = 0; S.v = 0; } want = Math.abs(goal - S.a) <= 1 && Math.abs(S.b - S.a) === 1 ? Math.abs(goal - S.a) : 1; } else want = Math.abs(goal - S.b) <= Math.abs(goal - S.a) ? 1 : 0; }
    const gap = want - S.s; if (Math.abs(gap) > 4e-4 || Math.abs(S.v) > 1e-3) { const v = Math.max(-.78, Math.min(.78, gap * 9)); S.v += (v - S.v) * (1 - Math.exp(-dt * 11)); S.s += S.v * dt; if (Math.abs(want - S.s) < 1e-3 && Math.abs(S.v) < .03 || (want === 1 && S.s >= 1) || (want === 0 && S.s <= 0)) { S.s = want; S.v = 0; } busy = true; }
    S.s = Math.max(0, Math.min(1, S.s)); const m = moment(); if (m.i >= 0 && m.p > .86) { if (S.T[m.i] < STORY) { S.T[m.i] = Math.min(STORY, S.T[m.i] + dt * 1.1); busy = true; } } S.T.forEach((t, i) => { if (t && !(i === m.i && m.p > .4)) S.T[i] = 0; });
    const up = S.above ? 1 : 0; if (Math.abs(up - S.up) > 1e-3) { S.up += (up - S.up) * (1 - Math.exp(-dt * 7)); busy = true; } else S.up = up; return busy; }
  // what the drawing is doing right now. t is the glide from one room to the next, p how flat the room in view is, w how far out the camera is
  function moment() { const { a, b, s } = S, A = room(a), B = room(b), t = sine(seg(s, .16, .7)), first = t < .5, i = first ? A : B, p = first ? (A < 0 ? 0 : 1 - seg(s, 0, .24)) : (B < 0 ? 0 : seg(s, .77, 1));
    return { A, B, t, first, i, p, w: Math.sin(Math.PI * t) ** 1.3, dim: first ? (A < 0 ? 0 : 1 - sine(seg(t, .06, .36))) : (B < 0 ? 0 : sine(seg(t, .62, .92))), u: first ? 1 : t < .7 ? 1 - sine(seg(t, .5, .66)) : seg(s, .6, .78), green: first ? 1 - sine(seg(t, .16, .46)) : sine(seg(t, .54, .74)) }; }
  // L comes from the page: W, H and the band under the words, { x, y, w, h }, that the picture may use
  const narrow = (L) => L.pic.w < 900;
  function views(L) { const all = ROOMS.flatMap((_, i) => block(...mid(i), 40)), q = L.pic, z = SET.size / 100, n = narrow(L), px = n ? Math.min(q.h / 520, q.w / 400) * 400 / 110 : Math.min(q.w / 224, q.h / (560 / 1360 * 224)), c = [q.x + q.w / 2, q.y + q.h / 2];
    return { n, px, floor: [q.w / px, q.h / px, 16 / px], full: { ...fit(all, SET.turn, SET.tilt, Math.min(L.W * .9, 1240) * z, L.H * .8 * z, 1), o: [L.W / 2, L.H * .52] }, band: { ...fit(all, SET.turn, SET.tilt, L.band.w * (n ? 1 : .86) * z, L.band.h * z, 1), o: [L.band.x + L.band.w / 2, L.band.y + L.band.h / 2] },
      near: (i) => { const v = fit(block(0, 0, 46), SET.turn - 2, SET.tilt - 7, q.w * .92, q.h * .9, 1), m = mid(i); return { ...v, c: [v.c[0] + m[0], v.c[1] + m[1], 0], o: c }; }, flat: (i) => ({ px, az: 90, el: 90, c: [...mid(i), 0], k: 0, o: c }) }; }
  const blend = (a, b, e) => ({ px: Math.exp(mix(Math.log(a.px), Math.log(b.px), e)), az: mix(a.az, b.az, e), el: mix(a.el, b.el, e), c: a.c.map((v, i) => mix(v, b.c[i], e)), k: mix(a.k, b.k, e), o: a.o.map((v, i) => mix(v, b.o[i], e)) });
  function eye(L) { const V = views(L), m = moment(), end = (i) => i < 0 ? V.band : V.near(i); let v = blend(blend(end(m.A), end(m.B), m.t), V.full, m.w); if (m.p > 0) { v = blend(v, V.flat(m.i), sine(m.p));
      // while it turns, the room stays inside the space it is turning in, so a corner never swings into the words
      const g = sine(seg(m.p, .13, 1)), hw = mix(55, V.floor[0] / 2, g), hd = mix(46, V.floor[1] / 2, g), q = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].flatMap(([x, y]) => [[x, y, 0], [x, y, -SET.card]]).concat([[-34, -30], [34, -30], [34, 25], [-34, 25]].map(([x, y]) => [x, y, 46 * v.k * SET.obj / 100])), f = fit(q, v.az, v.el, L.pic.w, L.pic.h * mix(1, .9, Math.sin(Math.PI * m.p)), 1), e = sine(seg(m.p, 0, .3)) * (1 - m.w), c = mid(m.i); v = { ...v, px: Math.min(v.px, f.px), c: [mix(v.c[0], f.c[0] + c[0], e), mix(v.c[1], f.c[1] + c[1], e), 0] }; }
    // the opening starts flat, seen from above, and tips up. The switch in the sliders panel does the same by hand
    const open = Math.max(m.i < 0 ? 1 - sine(seg(S.now, .9, 2.6)) : 0, (1 - m.p) * (m.dim < .5 ? sine(S.up) : 0)); if (open > 0) { const all = ROOMS.flatMap((_, i) => block(...mid(i), 40 * (1 - open))), az = mix(v.az, 90, open), el = mix(v.el, 90, open), b = L.band, f = fit(all, az, el, b.w * (V.n ? 1 : .86), b.h, 1 - open); v = { ...f, px: m.w > .01 ? Math.min(v.px, f.px) : f.px, o: v.o }; }
    return { P: camera(v.px, v.az, v.el, v.c, v.o), k: v.k, px: v.px, V, m }; }
  function paint(L) { const { P, k, px, V, m } = eye(L), small = L.W < 700; return draw(P, k, m.i < 0 && S.a === 0 ? S.now : 99, V.n, { focus: m.i, dim: m.dim, flat: sine(seg(m.p, .47, 1)), grow: sine(seg(m.p, .13, 1)), u: m.u, green: m.green, T: m.i < 0 ? 0 : S.T[m.i], floor: V.floor, size: clamp(10.4 / V.full.px, 6.4, 9.8), names: small ? (m.i < 0 ? 0 : sine(seg(m.dim, .5, 1))) : 1 }); }
  const spots = (L) => { const { P } = eye(L); return ROOMS.map(([name, key], i) => { const [x, y] = mid(i); return { key, name, d: 'M' + [[-55, -46], [55, -46], [55, 46], [-55, 46]].map(([a, b]) => iso([x + a, y + b, 0], P).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z' }; }); };
  // which words are on: the ones being left go before anything moves, the next ones come once their room has the stage
  const words = () => S.s < .05 ? S.a : S.s > .74 ? S.b : -1;
  return { S, update, moment, eye, paint, spots, words, at, narrow, STORY, DUR, LAST };
})();
