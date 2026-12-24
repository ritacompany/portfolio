// One board that never leaves. The card being read lifts out of its slot, flies to the side, turns flat into its picture and goes home.
// Every value moves on a spring, so a change of direction half way just bends the path. update() moves the clock, board() and fly() draw.
const Flow = (() => {
  const { W0, D0, mid, fit, ST } = Place.kit, SET = Place.SET, DUR = 9.6, STORY = 5.7, sp = (x = 0) => ({ x, v: 0, to: x });
  const S = { now: 0, zone: sp(0), above: sp(0), quiet: sp(0), sway: sp(0), green: sp(1), active: -1, ended: false }, R = ROOMS.map(() => ({ lift: sp(0), fly: sp(0), v: 9, T: 0 }));
  const move = (a, w, dt) => { for (let n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; n > 0; n--) { a.v += (w * w * (a.to - a.x) - 2 * w * a.v) * h; a.x += a.v * h; } if (Math.abs(a.to - a.x) < 6e-4 && Math.abs(a.v) < 4e-3) { a.x = a.to; a.v = 0; return false; } return true; };
  // the card's object winds back, then makes its move
  const move01 = (v) => v < .35 ? 1 - sine(v / .35) : seg(v, .35, 1.95);
  function update(step) { const dt = Math.max(0, step || 0); let busy = false; const go = (a, w) => { if (move(a, w, dt)) busy = true; }; const on = S.active;
    if (S.now < DUR) { S.now = Math.min(DUR, S.now + dt * (on >= 0 ? 3 : 1)); busy = true; } S.zone.to = on >= 0 ? 1 : 0; S.quiet.to = on >= 0 ? 1 : 0; S.green.to = on >= 0 ? 0 : 1; S.sway.to = on >= 0 ? mid(on)[0] / 186 * -16 : 0; go(S.zone, 4.6); go(S.quiet, 6); go(S.green, 5); go(S.sway, 3.4); go(S.above, 5);
    R.forEach((r, i) => { const me = i === on; if (me) { if (!r.lift.to && r.lift.x < .05) { r.v = 0; r.T = 0; } r.lift.to = 1; if (r.v < 9) { r.v += dt; busy = true; } if (r.v > 1.15) r.fly.to = 1; if (r.fly.x > .86 && r.T < STORY) { r.T = Math.min(STORY, r.T + dt * 1.1); busy = true; } } else { r.fly.to = 0; if (r.fly.x < .12) r.lift.to = 0; } go(r.fly, me ? 5.2 : 6.4); go(r.lift, 8); if (!me && r.lift.to !== 0) busy = true; }); return busy; }
  // where things sit. L is measured by the page: { W, H, stack, top } with top the bottom edge of the opening words
  function place(L) { const { W, H, stack } = L, z = S.zone.x, m = (a, b) => mix(a, b, z), size = SET.size / 100, open = Math.max(180, H - L.top - (stack ? 28 : 62));
    const big = { x: W / 2, y: H - open / 2 - (stack ? 6 : 18), w: W * (stack ? .97 : .82), h: open }, side = stack ? { x: W / 2, y: H * .32, w: W * .95, h: H * .5 } : { x: W * .497, y: H * .53, w: W * .54 * size, h: H * .84 * size }, ph = stack ? Math.min(H * .57, W * .92 * 1.3, 640) : Math.min(H * .68, Math.max(W * .262, 334) * 1.3, 580), pw = ph / 1.3;
    return { box: { x: m(big.x, side.x), y: m(big.y, side.y), w: m(big.w, side.w), h: m(big.h, side.h) }, panel: { x: stack ? W / 2 : W - 40 - pw / 2, y: stack ? 66 + ph / 2 : H * .53, w: pw, h: ph } }; }
  const tip = () => sine(seg(S.now, .9, 2.6)) * (1 - clamp(S.above.x));
  function eye(L) { const { box } = place(L), e = tip(), all = ROOMS.flatMap((_, i) => Place.kit.block(...mid(i), 40 * e)), v = fit(all, mix(90, SET.turn, e), mix(90, SET.tilt, e), box.w, box.h, e); return { P: camera(v.px, v.az, v.el, v.c, [box.x, box.y]), v, e, size: clamp(10.4 / v.px, 6.4, 9.8), box }; }
  const nameOf = (o, i, size) => i === 4 || i === 9 ? o.text(ROOMS[i][0], W0 / 2 - 7, i === 4 ? -D0 / 2 + 10 : D0 / 2 - 6, 0, size, 'lm', 'end') : o.text(ROOMS[i][0], -W0 / 2 + 7, D0 / 2 - 6, 0, size, 'lm');
  const UP = () => SET.lift, onTop = (r) => r.lift.x > .68 || r.fly.x > .002;
  // one card on the board, or lifted straight up from it
  const card = (P, i, e, size, z, u, green) => { const [x, y] = mid(i), o = Ob(P, [x, y, z], Math.max(.001, e * SET.obj / 100)); return Ob(P, [x, y, z], 1).box(-W0 / 2, -D0 / 2, W0, D0, -SET.card, SET.card, 5, 'ground') + `<g transform="${translateAlong(P, [0, -5, 0])}">${rest(green, OBJ[ROOMS[i][1]](o, u))}</g>` + (size ? nameOf(o, i, size) : ''); };
  // The board comes back as separate pieces, each with a key. A piece is only drawn again when its key changes, so one card moving
  // costs one card. Dimming is an opacity on the piece, and the small drift is a shift of the whole layer.
  function pieces(L) { const E = eye(L), { P, e, size } = E, now = S.now, nm = L.stack && L.W < 600 ? 0 : size, cam = [...P.origin, P.scale, P.azimuth, P.elevation, e, nm, SET.card, SET.obj, SET.screen, SET.gap].join(), fade = 1 - .32 * clamp(S.quiet.x), list = [];
    const room = (i) => { const r = R[i], [x, y] = mid(i), out = r.lift.x > .004 || r.fly.x > .002, gone = out && onTop(r), z = r.lift.x * UP(), u = out ? move01(r.v) : clamp((now - ST(i)) / 1.6), gr = out ? clamp(r.lift.x * 2) : seg(now, ST(i) - .1, ST(i) + .2) * (1 - seg(now, ST(i) + 1.1, ST(i) + 1.6));
      list.push({ id: 'r' + i, op: out ? 1 : fade, key: gone ? cam + '|slot' : [cam, out ? z : 0, u, gr].join('|'), draw: () => (out ? Ob(P, [x, y, 0], 1).flat(-W0 / 2 + 1, -D0 / 2 + 1, W0 - 2, D0 - 2, 5, -SET.card, 'slotline') : '') + (gone ? '' : card(P, i, e, nm, out ? z : 0, u, gr)) }); };
    const all = seg(now, 8.4, 9.1) * clamp(S.green.x), m = ROOMS.reduce((a, _, i) => a + seg(now, ST(i) + 1, ST(i) + 1.5), 0);
    const desk = () => list.push({ id: 'desk', op: mix(1, .74, clamp(S.quiet.x)), key: [cam, all, m].join('|'), draw: () => { const o = Ob(P, [0, 0, 0], e), w = 2 * W0 + SET.gap, h = SET.screen, a = [Ob(P, [0, 0, 0], 1).box(-w / 2, -D0 / 2, w, D0, -SET.card, SET.card, 5, 'ground'), o.box(-80, -37, 160, 64, 0, h, 6, 'card'), o.g(all, o.box(-80, -37, 160, 64, 0, h, 6, 'card mine'))];
      [[-72, -29, 42, 4], [-72, -21, 30, 4], [-72, -12, 42, 31], [-23, -29, 46, 22], [-23, -2, 21, 21], [2, -2, 21, 21], [30, -29, 42, 4], [30, -21, 34, 4], [30, -13, 40, 4], [30, 5, 42, 14]].forEach(([x, y, w1, d], i) => { const v = clamp(m - i); if (v > 0) a.push(o.g(v, o.flat(x, y, w1, d, 2, h + (1 - v) * 14, all > .5 ? 'bar on' : 'bar lo'))); }); if (nm) a.push(o.text('AI DRAWS THE SCREEN HERE', -w / 2 + 7, D0 / 2 - 6, 0, nm, 'lm')); return a.join(''); } });
    [0, 1, 2, 3, 9, -1, 4, 8, 7, 6, 5].forEach((i) => i < 0 ? desk() : room(i));
    const live = e > .5 && now > 3 && now < 9; list.push({ id: 'dots', op: 1, key: live ? cam + now : '', draw: () => !live ? '' : ROOMS.map((_, i) => { const q = seg(now, ST(i) + .7, ST(i) + 1.15); if (q <= 0 || q >= 1) return ''; const [x, y] = mid(i), t = sine(q); return Ob(P).disc(mix(x, clamp(x, -50, 50), t), mix(y, 0, t), 4, (SET.screen + 6) * e * Math.sin(q * Math.PI) + 1, 'dot'); }).join('') });
    return list; }
  function fly(L) { const list = R.map((r, i) => [r, i]).filter(([r]) => (r.lift.x > .004 || r.fly.x > .002) && onTop(r)); if (!list.length) return ''; const { P, v, e, size } = eye(L), { panel } = place(L);
    return list.sort((a, b) => (a[1] === S.active) - (b[1] === S.active)).map(([r, i]) => { const t = clamp(r.fly.x), [x, y] = mid(i), from = iso([x, y, r.lift.x * UP()], P).map((c, n) => n ? c : c + S.sway.x), px = Math.exp(mix(Math.log(v.px), Math.log(panel.h / 520 * 400 / 110), t)), o = [mix(from[0], panel.x, t), mix(from[1], panel.y, t) - Math.sin(Math.PI * t) * 46], F = camera(px, mix(v.az, 90, t), mix(v.el, 90, t), [0, 0, 0], o);
      const flat = sine(seg(t, .62, .97)), d = mix(D0, 143, sine(seg(t, .3, 1))), k = Math.max(.001, e * (1 - sine(seg(t, .15, .95))) * SET.obj / 100), O = Ob(F, [0, 0, 0], k), a = [O.box(-W0 / 2, -d / 2, W0, d, 0, 0, 5, 'ground')], h = SET.card * (1 - t); a[0] = Ob(F, [0, 0, 0], 1).box(-W0 / 2, -d / 2, W0, d, -h, h, 5, 'ground');
      if (flat > 0) { const pic = Flat(F, 0, 0, true); FLATS[ROOMS[i][1]](pic, r.T); a.push(O.g(flat, pic.out.join(''))); }
      if (flat < 1) a.push(O.g(1 - flat, `<g transform="${translateAlong(F, [0, -5, 0])}">${rest(clamp(r.lift.x * 2), OBJ[ROOMS[i][1]](O, move01(r.v)))}</g>`), O.g(1 - flat, L.stack && L.W < 600 && t < .2 ? '' : nameOf(O, i, mix(size, 6.4, t)))); return a.join(''); }).join(''); }
  const spots = (L) => { const { P } = eye(L); return ROOMS.map(([name, key], i) => { const [x, y] = mid(i); return { key, name, i, d: 'M' + [[-55, -46], [55, -46], [55, 46], [-55, 46]].map(([a, b]) => iso([x + a, y + b, 0], P).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z' }; }); };
  const drift = () => S.sway.x;
  return { S, R, update, place, pieces, fly, spots, drift, STORY, DUR };
})();
const FLOW_CSS = `.wl{}.slotline{fill:#050506;stroke:#3a3f39;stroke-width:1px;stroke-dasharray:4 5}`;
