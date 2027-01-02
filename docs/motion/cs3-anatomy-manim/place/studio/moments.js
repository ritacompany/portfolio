// The animation as a list of moments, and what the drawing looks like at any point of the scroll. Nothing here keeps time.
// V holds every value he can change, under flat keys such as "board.size" or "objs.net.turn". at(y) takes a place on the page in screens.
const Moments = (() => {
  const { mid, grid, fit, block, draw } = Place.kit, SET = Place.SET, N = ROOMS.length, STORY = 5.7, V = {};
  const OPEN = [["tip", "Tips up"], ["work", "Work goes round"], ["open", "Pause on the board"]];
  const PART = [["in", "Zoom in"], ["move", "Object moves"], ["lie", "Lies flat"], ["draw", "Picture draws"], ["rest", "Pause on the picture"], ["rise", "Stands back up"], ["out", "Zoom out"], ["wide", "Pause on the board"]];
  const L = { W: 1440, H: 900 }, ease = (t) => mix(clamp(t), sine(t), V["feel.soft"] / 100);
  // section 0 is the opening, 1 to 10 the parts. Every length is in screens of scroll
  const len = (k) => V["scroll." + k] * V["scroll.all"] / 100, list = (s) => (s ? PART : OPEN).map(([k]) => k), size = (s) => list(s).reduce((a, k) => a + len(k), 0), start = (s) => s ? size(0) + (s - 1) * size(1) : 0, total = () => start(N) + size(1);
  const span = (s, k) => { let a = start(s); for (const q of list(s)) { if (q === k) return [a, a + len(q)]; a += len(q); } return [a, a]; };
  const find = (y) => { y = Math.max(0, Math.min(total() - 1e-6, y)); let s = y < size(0) ? 0 : Math.min(N, 1 + Math.floor((y - size(0)) / size(1))), a = start(s); for (const k of list(s)) { if (y < a + len(k)) return { s, k, f: (y - a) / len(k) }; a += len(k); } return { s, k: list(s).at(-1), f: 1 }; };
  // moments run into each other a little, so the camera never stops dead between two of them
  const run = (y, s, k) => { const q = list(s), i = q.indexOf(k), b = V["feel.blend"] / 200, d = len(k), [a, z] = span(s, k), before = i ? len(q[i - 1]) : s ? len(s > 1 ? "wide" : "open") : 0, after = i < q.length - 1 ? len(q[i + 1]) : 0; return clamp((y - (a - b * Math.min(d, before))) / (z + b * Math.min(d, after) - a + b * Math.min(d, before) || 1)); };
  function at(y) { const { s, k } = find(y); let i = s - 1; if (k === (s ? "wide" : "open")) { const [a, z] = span(s, k); if (y > (a + z) / 2 && s < N) i = s; }
    if (i < 0) { const tip = run(y, 0, "tip"), work = run(y, 0, "work"); return { i: -1, tip: ease(tip), now: tip < 1 && !work ? 2.5 * tip : 2.5 + 7.1 * work, q: 0, p: 0, u: 1, T: 0, green: 0, dim: 0, side: 0 }; }
    const s1 = i + 1, g = (n) => run(y, s1, n), go = g("in"), back = g("out"), mv = g("move"), flat = ease(g("lie")) * (1 - ease(g("rise"))), q = ease(go) * (1 - ease(back));
    return { i, tip: 1, now: 99, q, p: flat, u: mv > 0 ? mv : 1 - sine(seg(go, .05, .5)), green: sine(seg(go, .1, .5)) * (1 - sine(seg(back, .4, 1))), T: STORY * clamp(g("draw") * 1.02), dim: sine(seg(q, .1, .45)), side: back > 0 ? 1 : 0 }; }
  // size and place of the board, a room or the picture, with whatever he has set for everything on top
  const zoom = (g) => V[g + ".size"] * V["all.size"] / 1e4, spot = (g) => [L.W * (V[g + ".x"] + V["all.x"]) / 100, L.H * (V[g + ".y"] + V["all.y"]) / 100];
  const vw = () => { const w = L.W * V["pic.w"] / 100, h = L.H * V["pic.h"] / 100, z = zoom("pic"), [x, y] = spot("pic"); return { w: w * z, h: h * z, x, y }; };
  function views() { const all = ROOMS.flatMap((_, i) => block(...grid(i), 40)), P = vw(), n = !V["pic.wide"], px = n ? Math.min(P.h / 520, P.w / 400) * 400 / 110 : Math.min(P.w / 224, P.h / (560 / 1360 * 224)), z = zoom("board"), r = zoom("room"), B = spot("board"), R = spot("room");
    const board = { ...fit(all, SET.turn, SET.tilt, L.W * .567 * z, L.H * .875 * z, 1), o: B }, plan = { ...fit(all, 90, 90, L.W * .567 * z, L.H * .875 * z, 0), o: B };
    const near = (i) => { const v = fit(block(0, 0, 46), SET.turn - 2, SET.tilt - 7, L.W * .52 * r, L.H * .74 * r, 1), m = mid(i); return { ...v, c: [v.c[0] + m[0], v.c[1] + m[1], 0], o: R }; };
    return { n, px, P, board, plan, near, floor: [P.w / px, P.h / px, V["pic.radius"] / px], flat: (i) => ({ px, az: 90, el: 90, c: [...mid(i), 0], k: 0, o: [P.x, P.y] }) }; }
  const blend = (a, b, e) => ({ px: Math.exp(mix(Math.log(a.px), Math.log(b.px), e)), az: mix(a.az, b.az, e), el: mix(a.el, b.el, e), c: a.c.map((v, i) => mix(v, b.c[i], e)), k: mix(a.k, b.k, e), o: a.o.map((v, i) => mix(v, b.o[i], e)) });
  // the farthest point between two parts: the whole board, or closer in if he asks for less pulling out
  const far = (W, a, b) => a < 0 || b >= N ? W.board : blend(blend(W.near(a), W.near(b), .5), W.board, V["out.far"] / 100);
  function eye(y) { const m = at(y), W = views(); let v = m.i < 0 ? blend(W.plan, W.board, m.tip) : blend(m.side ? far(W, m.i, m.i + 1) : far(W, m.i - 1, m.i), W.near(m.i), m.q);
    if (m.i < 0 && m.tip < 1 && m.tip > 0) { const all = ROOMS.flatMap((_, i) => block(...grid(i), 40 * m.tip)), z = zoom("board"), f = fit(all, v.az, v.el, L.W * .567 * z, L.H * .875 * z, m.tip); v = { ...f, o: v.o }; }
    if (m.p > 0) { v = blend(v, W.flat(m.i), m.p); const g = sine(seg(m.p, .13, 1)), w = Place.kit.W0 * SET.room / 200, d = Place.kit.D0 * SET.room / 200, hw = mix(w, W.floor[0] / 2, g), hd = mix(d, W.floor[1] / 2, g), q = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].flatMap(([a, b]) => [[a, b, 0], [a, b, -SET.card]]), big = mix(Math.max(1, V["room.size"] / V["pic.size"]), 1, m.p), f = fit(q, v.az, v.el, W.P.w * big, W.P.h * big, 1), a = Math.log(v.px), b = Math.log(f.px), soft = -Math.log(Math.exp(-8 * a) + Math.exp(-8 * b)) / 8, e = sine(seg(m.p, 0, .6)), c = mid(m.i); v = { ...v, px: Math.exp(mix(a, soft, Math.sin(Math.PI * m.p) ** .7)), c: [mix(v.c[0], f.c[0] + c[0], e), mix(v.c[1], f.c[1] + c[1], e), 0] }; }
    return { P: camera(v.px, v.az, v.el, v.c, v.o), k: v.k, px: v.px, W, m }; }
  function paint(y) { const E = eye(y), { P, k, W, m } = E; return { svg: draw(P, k, m.now, W.n, { focus: m.i, dim: m.dim, flat: sine(seg(m.p, .47, 1)), grow: sine(seg(m.p, .13, 1)), u: m.u, green: m.green, T: m.T, floor: W.floor, size: V["style.label"] / Math.max(.5, W.board.px) }), ...E }; }
  // which way the page moves a thing that sits on the floor: turns a drag on screen into steps along the floor
  const floorStep = (P, dx, dy) => { const o = iso([0, 0, 0], P), u = iso([1, 0, 0], P), v = iso([0, 1, 0], P), a = u[0] - o[0], b = u[1] - o[1], c = v[0] - o[0], d = v[1] - o[1], D = a * d - b * c; return [(dx * d - dy * c) / D, (a * dy - b * dx) / D]; };
  return { V, L, OPEN, PART, N, STORY, list, len, size, start, total, span, find, at, eye, paint, floorStep };
})();
