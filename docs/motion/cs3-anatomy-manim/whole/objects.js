// Ten objects, one for each part of the harness. Each is the thing its name says and makes one move that says what the part does.
// u runs 0 to 1 over the move. k is height: 0 is the object seen flat from above, 1 is the whole object.
// Drawn about 0,0 on a floor at z 0, inside about 76 by 60, far side first (small x, small y).
function Ob(P0, at = [0, 0, 0], k = 1) {
  const o = iso(at, P0), P = { ...P0, origin: o }, K = Kin(P), q = (p) => [p[0], p[1], (p[2] || 0) * k];
  return { P, K, k, box: (x, y, w, d, z, h, r, c, s) => K.box(x, y, w, d, z * k, Math.max(.05, h * k), r, c, s), can: (x, y, r, z, h, c, s) => K.can(x, y, r, z * k, Math.max(.05, h * k), c, s),
    flat: (x, y, w, d, r, z, c, s) => K.flat(x, y, w, d, r, z * k + .02, c, s), disc: (x, y, r, z, c, s) => K.disc(x, y, r, z * k + .02, c, s), icon: (n, x, y, z, s, c) => K.icon(n, x, y, z * k + .02, s, c),
    text: (t, x, y, z, s, c, a) => K.text(t, x, y, z * k + .02, s, c, a), line: (p, c, s) => K.line(p.map(q), c, s), face: (p, c, s) => K.face(p.map(q), c, s), g: (op, s) => op <= 0 ? '' : `<g opacity="${clamp(op).toFixed(3)}">${s}</g>` };
}
const wheel = (o, x, y, z, r, cls) => o.face([...Array(28)].map((_, i) => [x + Math.cos(i / 28 * 6.2832) * r, y, z + Math.sin(i / 28 * 6.2832) * r]), cls);
const drop = (t) => t < .55 ? 1 - (t / .55) ** 2 : t < .8 ? .12 * Math.sin((t - .55) / .25 * Math.PI) : 0;
// one of the animator's cards lying down, its lines drawn in up to `done`
const sheet = (o, x, y, w, d, z, h, { on = 0, bars = 3, done = 1, cls = 'card', icon } = {}) => { const s = [o.box(x, y, w, d, z, h, 2.4, cls)]; if (on > 0) s.push(o.g(on, o.box(x, y, w, d, z, h, 2.4, 'card mine')));
  if (icon) s.push(o.icon(icon, x + 3, y + 3, z + h, Math.min(11, w * .45), on > .5 ? 'dk' : ''));
  for (let i = 0; i < bars; i++) { const a = clamp(done * bars - i); if (a > 0) s.push(o.flat(x + 3.5, y + (icon ? 17 : 5) + i * 5, Math.max(1.6, (w - 7) * [.9, .62, .78][i % 3] * a), 2.2, 1.1, z + h, on > .5 ? 'bar on' : 'bar lo')); } return s.join(''); };

ICON.layout = '<rect x="4" y="4" width="16" height="16" rx=".5"/><path d="M4 9h16M10 9v11"/>';
// green 1 is the part at work, green 0 is the part at rest once its green has gone into the screen
const rest = (g, s) => g >= 1 ? s : `<g style="--g:${hue('#4a504a', '#39f145', g)};--g2:${hue('#232623', '#09c916', g)};--g3:${hue('#191b19', '#099a15', g)};--e:${hue('#7d857b', '#39f145', g)}">${s}</g>`;
const OBJ = {
  // 01 Work saves itself. A half done screen falls and the net has it.
  net(o, u) { const s = [], X = 33, Y = 25, Z = 24, f = drop(seg(u, .1, .62)), hit = u > .39 ? Math.exp(-7 * (u - .39)) * Math.cos(26 * (u - .39)) : 0, sag = u < .39 ? 3 : 9 + 5 * hit;
    const z = (x, y) => Z - sag * (1 - (x / X) ** 2) * (1 - (y / Y) ** 2), post = (x, y) => o.can(x, y, 2.6, 0, Z + 3, 'part') + o.can(x, y, 3.4, Z + 3, 1.6, 'part');
    s.push(post(-X, -Y), post(X, -Y), post(-X, Y));
    const grid = []; for (let i = -4; i <= 4; i++) { const x = X * i / 4; grid.push(o.line([...Array(13)].map((_, j) => { const y = Y * (j / 6 - 1); return [x, y, z(x, y)]; }), Math.abs(i) === 4 ? 'rope' : 'net')); }
    for (let i = -3; i <= 3; i++) { const y = Y * i / 3; grid.push(o.line([...Array(17)].map((_, j) => { const x = X * (j / 8 - 1); return [x, y, z(x, y)]; }), Math.abs(i) === 3 ? 'rope' : 'net')); }
    s.push(grid.join('')); if (u > .04) s.push(o.g(seg(u, .04, .14), sheet(o, -13, -10, 26, 20, z(0, 0) + f * 44, 3, { on: sine(seg(u, .6, .8)), bars: 3, done: .5 })));
    s.push(post(X, Y)); return s.join(''); },
  // 02 Brief, build, critique, and my review comes round to the front.
  cycle(o, u) { const s = [o.can(0, 0, 33, 0, 5, 'part'), o.disc(0, 0, 29.5, 5, 'ln q')], turn = (sine(seg(u, .05, .4)) + sine(seg(u, .45, .8))) * 90, L = ['doc', 'spark', 'checks', 'eye'];
    const c = L.map((ic, i) => { const a = (i * 90 - 60 - 45 + turn) * Math.PI / 180, x = Math.cos(a) * 20, y = Math.sin(a) * 20; return [x + y, (() => { const on = i === 3 ? sine(seg(u, .75, .95)) : 0; return o.box(x - 8.5, y - 8.5, 17, 17, 5, 8, 2.4, 'card') + (on ? o.g(on, o.box(x - 8.5, y - 8.5, 17, 17, 5, 8, 2.4, 'card mine')) : '') + o.icon(ic, x - 5.5, y - 5.5, 13, 11, on > .5 ? 'dk' : ''); })()]; });
    c.push([0, o.can(0, 0, 4.5, 5, 13, 'part')]); return s.join('') + c.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join(''); },
  // 03 The brief, the sources and the rules clip together into one job.
  clip(o, u) { const s = [o.box(-24, -28, 48, 58, 0, 5, 3.4, 'part')], n = 3; for (let i = 0; i < n; i++) { const a = out(seg(u, .06 + i * .22, .36 + i * .22)); if (a > 0) s.push(o.g(a * 3, sheet(o, -19 + (1 - a) * 34, -22, 38, 47, 5 + i * 2.4 + (1 - a) * 22, 2, { bars: 0 }) + [0, 1, 2, 3, 4].map((j) => o.flat(-14 + (1 - a) * 34, -8 + j * 6, [28, 20, 25, 17, 22][(j + i) % 5], 2.2, 1.1, 7 + i * 2.4 + (1 - a) * 22, i === 2 && j === 0 ? 'dot' : 'bar lo')).join(''))); }
    const d = sine(seg(u, .82, .95)); s.push(o.box(-11, -31, 22, 11, 5 + 7.6 * (.4 + .6 * d) + (1 - d) * 5, 5, 2, 'part'), o.box(-5, -34, 10, 6, 5 + 12.6 * (.6 + .4 * d) + (1 - d) * 4, 4, 2, 'part')); return s.join(''); },
  // 04 The real values, ready to take: a colour, a size and a type style.
  tools(o, u) { const s = [], X = 32, Y = 18, H = 17, r = (i) => mix(-15, 9, out(seg(u, .12 + i * .2, .45 + i * .2)));
    s.push(o.box(-X, -Y, 2 * X, 2 * Y, 0, 2, 2, 'part'), o.box(-X, -Y, 2 * X, 3, 2, H, 1, 'part'), o.box(-X, -Y, 3, 2 * Y, 2, H, 1, 'part'));
    const it = [[-25, 'mine'], [-7, 'card'], [11, 'card']]; it.forEach(([x, c], i) => { const z = Math.max(2, 2 + r(i) + 4); s.push(o.box(x, -9, 14, 14, z, 13, 2, c)); const T = z + 13; if (i === 0) s.push(o.icon('spark', x + 2, -7, T, 10, 'dk')); if (i === 1) [3, 6, 9].forEach((w, j) => s.push(o.flat(x + 2.5, -6 + j * 3.6, w, 2, .6, T, 'bar lo'))); if (i === 2) s.push(o.text('Aa', x + 7, .4, T, 8, 'hi', 'middle')); });
    s.push(o.box(-X, Y - 3, 2 * X, 3, 2, H, 1, 'part'), o.box(X - 3, -Y, 3, 2 * Y, 2, H, 1, 'part'), o.box(-6, Y, 12, 1.6, 9, 6, .6, 'lit'));
    s.push(o.box(-X - 1, -2.5, 3, 5, 12, 30, 1, 'part'), o.box(X - 2, -2.5, 3, 5, 12, 30, 1, 'part'), o.box(-X - 1, -3, 2 * X + 2, 6, 41, 4, 2, 'part')); return s.join(''); },
  // 05 A page turns, and the decision is there with its reason under it.
  book(o, u) { const s = [], W = 33, D = 46, T = 6, a = sine(seg(u, .1, .6)) * Math.PI, L = [24, 17, 21, 13, 23, 18];
    s.push(o.box(-W - 2, -D / 2 - 2, 2 * W + 4, D + 4, 0, 2, 3, 'part'), o.box(-W, -D / 2, W - 1, D, 2, T - 2, 2, 'card'), o.box(1, -D / 2, W - 1, D, 2, T - 2, 2, 'card'));
    L.forEach((w, i) => s.push(o.flat(-W + 4, -18 + i * 6.4, w, 2.2, 1.1, T, 'bar lo'))); const g = seg(u, .55, .85);
    s.push(o.flat(5, -18, 12, 2.2, 1.1, T, 'bar lo')); if (g > 0) s.push(o.flat(5, -11.6, Math.max(1.6, 24 * g), 3.4, 1.4, T, 'dot')); L.slice(2).forEach((w, i) => s.push(o.flat(5, -4 + i * 6.4, w, 2.2, 1.1, T, 'bar lo')));
    if (a > .02 && a < Math.PI - .02) { const c = Math.cos(a), z = Math.sin(a), p = (r, y) => [r * (W - 2) * c, y, T + .5 + r * (W - 2) * z]; s.push(o.face([p(0, -D / 2), p(1, -D / 2), p(1, D / 2), p(0, D / 2)], 'leaf')); [0, 1, 2, 3, 4].forEach((i) => s.push(o.line([p(.15, -16 + i * 7), p([.8, .6, .72, .5, .76][i], -16 + i * 7)], 'net'))); }
    for (let i = 0; i < 6; i++) { const y = -18 + i * 7.2; s.push(o.line([...Array(9)].map((_, j) => { const b = j / 8 * Math.PI; return [Math.cos(b) * 3.4, y, T + Math.sin(b) * 4.4]; }), 'ln')); } return s.join(''); },
  // 06 One lead and three agents, each with its own page.
  baton(o, u) { const s = [];
    [[-25, -4], [2, -22], [28, -8]].forEach(([x, y], i) => { const on = seg(u, .2 + i * .22, .3 + i * .22), w = 11, p = (a, b) => [x + a * w, y + b * 5, 15 + (1 - b) * 8]; s.push(o.can(x, y, 5.5, 0, 2, 'part'), o.can(x, y, 1.5, 2, 13, 'part'), o.face([p(-1, 1), p(1, 1), p(1, -1), p(-1, -1)], 'leaf')); [.55, 0, -.55].forEach((b, j) => { s.push(o.line([p(-.7, -b), p([.6, .2, .45][j], -b)], 'net')); if (on > 0) s.push(o.line([p(-.7, -b), p(mix(-.7, [.6, .2, .45][j], clamp(on * 2 - j * .4)), -b)], 'ln')); }); });
    s.push(o.box(-11, 11, 22, 16, 0, 10, 2.4, 'card mine'), o.icon('dots', -6, 13, 10, 12, 'dk'));
    const g = seg(u, .16, .84), t = [[-25, -4, 19], [2, -22, 19], [28, -8, 19]], j = Math.min(1.999, g * 2), i = Math.floor(j), e = sine(j - i), tip = t[i].map((v, n) => mix(v, t[i + 1][n], e)), a = [0, 19, 16], b = a.map((v, n) => mix(v, tip[n], .42)); s.push(o.line([a, [b[0], b[1], b[2] + 7]], 'stick')); return s.join(''); },
  // 07 The barrier stays down until the checks pass.
  gate(o, u, { car = 1 } = {}) { const s = [o.flat(-38, -7, 76, 26, 2, 0, 'road')], ok = seg(u, .38, .46), a = out(seg(u, .46, .68)) * 1.05, x = mix(-46, -18, out(seg(u, .02, .3))) + sine(seg(u, .6, .95)) * 44, T = 13, c = Math.cos(a), z = Math.sin(a);
    const scr = () => car ? o.g(seg(u, 0, .1), sheet(o, x - 10, -4, 20, 20, 0, 3.4, { on: sine(seg(u, .84, .96)), bars: 3 })) : '';
    s.push(o.box(-9, -28, 18, 16, 0, 28, 2.4, 'part'), o.box(-11, -30, 22, 20, 28, 3, 3, 'part'), o.can(0, -20, 4, 31, 5, ok > .5 ? 'mine' : 'warn'), o.box(-5, -12.6, 10, .8, 13, 9, 1, 'card'));
    if (x < 6) s.push(scr()); s.push(o.box(-3.5, -11, 7, 6, 0, 16, 1.6, 'part'));
    const p = (r, h) => [0, -8 + r * c - h * z, T + r * z + h * c]; for (let i = 0; i < 6; i++) s.push(o.face([p(i * 5.6, -1.8), p((i + 1) * 5.6, -1.8), p((i + 1) * 5.6, 1.8), p(i * 5.6, 1.8)], i % 2 ? 'arm' : ok > .5 ? 'dot' : 'flag'));
    if (x >= 6) s.push(scr()); s.push(o.box(-2.5, 24, 5, 4, 0, 11, 1.4, 'part')); return s.join(''); },
  // 08 A changed rule drives past my old corrections before it goes in.
  car(o, u) { const s = [o.flat(-38, -11, 76, 22, 3, 0, 'road'), ...[-26, -8, 10, 28].map((x) => o.flat(x, -.7, 8, 1.4, .7, .1, 'bar lo'))], x = mix(-22, 17, sine(seg(u, .08, .9))), fl = (X, y) => { const h = seg(x + 10, X - 4, X + 6), up = out(h); return o.can(X, y, 3.4, 0, 1.6, 'part') + o.line([[X, y, 1.6], [X, y, 24]], 'pole') + o.face([[X, y, 24], [X + 11, y, 24], [X + 11, y, 16], [X, y, 16]], up > .5 ? 'arm' : 'flag'); };
    s.push(...[-22, 0, 22].map((X) => fl(X, -20)));
    s.push(wheel(o, x - 10, -8, 4, 4, 'tyre'), wheel(o, x + 10, -8, 4, 4, 'tyre'), o.box(x - 17, -8, 34, 16, 3.4, 7.4, 3.6, 'mine'), o.box(x - 11, -6.6, 19, 13.2, 10.8, 6.6, 3, 'mine'));
    s.push(o.face([[x - 8.6, 6.7, 11.6], [x - 2.4, 6.7, 11.6], [x - 2.4, 6.7, 16], [x - 8, 6.7, 16]], 'glass'), o.face([[x - 1, 6.7, 11.6], [x + 5.4, 6.7, 11.6], [x + 4.8, 6.7, 16], [x - 1, 6.7, 16]], 'glass'), o.face([[x + 8.1, -4, 11.6], [x + 8.1, 4, 11.6], [x + 8.1, 4, 16], [x + 8.1, -4, 16]], 'glass'));
    [-10, 10].forEach((a) => s.push(wheel(o, x + a, 8.2, 4, 4, 'tyre'), wheel(o, x + a, 8.4, 4, 1.7, 'hub'))); return s.join(''); },
  // 09 The options sit side by side and I stamp the one I choose.
  stamp(o, u) { const s = [o.box(-37, -15, 74, 36, 0, 3, 3.4, 'part')], d = u < .5 ? sine(seg(u, .2, .45)) : 1 - sine(seg(u, .56, .85)), on = u > .46 ? 1 : 0, z = 26 - 20 * d - 9 * seg(u, .85, 1);
    [-34, -11, 12].forEach((x, i) => s.push(sheet(o, x, -11, 22, 28, 3, 2.4, { on: i === 1 ? on : 0, bars: 4, done: 1 }))); if (on) s.push(o.icon('check', -7, 1, 5.4, 14, 'dk'));
    s.push(o.box(-10, -8, 20, 14, z, 5, 2.4, 'part'), o.can(0, -1, 3.2, z + 5, 11, 'part'), o.can(0, -1, 6.6, z + 16, 6, 'me'), o.icon('person', -4.6, -5.6, z + 22, 9.2, 'pk')); return s.join(''); },
  // 10 Each sprint leaves a record of how the setup did.
  dials(o, u) { const s = [o.box(-35, -24, 70, 50, 0, 7, 4, 'part')], H = [9, 13, 11, 17, 22];
    H.forEach((h, i) => { const a = out(seg(u, .05 + i * .14, .3 + i * .14)); s.push(o.box(-29 + i * 12.4, -19, 8.6, 9, 7, Math.max(.6, h * a), 1.4, i === 4 ? 'mine' : 'card')); });
    [[-16, 11], [15, 11]].forEach(([x, y], n) => { const a = (-.3 + (n ? .5 : .34) * sine(seg(u, .3, .95)) + .015 * Math.sin(u * 40) * (1 - u)) * Math.PI * 2; s.push(o.can(x, y, 12.4, 7, 4, 'card'), o.disc(x, y, 10.6, 11, 'dialface')); for (let i = 0; i <= 8; i++) { const b = (-.3 + i * .075) * Math.PI * 2; s.push(o.line([[x + Math.sin(b) * 8, y - Math.cos(b) * 8, 11.1], [x + Math.sin(b) * 9.8, y - Math.cos(b) * 9.8, 11.1]], 'net')); } s.push(o.line([[x, y, 11.3], [x + Math.sin(a) * 7.4, y - Math.cos(a) * 7.4, 11.3]], 'hand'), o.can(x, y, 1.6, 11, 1.4, 'lit')); }); return s.join(''); },
};
const TEN = [['01', 'THE SAFETY NET', 'net', 'grid'], ['02', 'THE CYCLE', 'cycle', 'loop'], ['03', 'THE BRIEFING', 'clip', 'doc'], ['04', 'THE TOOLBOX', 'tools', 'code'], ['05', 'THE NOTEBOOK', 'book', 'list'], ['06', 'THE CONDUCTOR', 'baton', 'dots'], ['07', 'THE CHECKPOINT', 'gate', 'check'], ['08', 'THE TEST DRIVE', 'car', 'checks'], ['09', 'THE FINAL SAY', 'stamp', 'chat'], ['10', 'THE DASHBOARD', 'dials', 'eye']];
const OBJ_CSS = `.mine .iso-top,.mine .iso-fill{fill:var(--g,#39f145)}.mine .iso-shade{fill:var(--g2,#09c916)!important}.mine .iso-shade[data-shade="0"],.mine .iso-shade[data-shade="1"]{fill:var(--g3,#099a15)!important}.mine .iso-edge{stroke:var(--e,#39f145)}.dot{fill:var(--e,#39f145)}.bar.on{fill:var(--g2,#09c916)}
.net{fill:none;stroke:#7d857b;stroke-width:1.3px}.rope{fill:none;stroke:#c9cfc6;stroke-width:2.2px}.bar.lo{fill:#4a504a}.bar.lo.x{fill:#2a2c29}.leaf{fill:#191a1c;stroke:#8a9187;stroke-width:1.6px;stroke-linejoin:round}.stick{fill:none;stroke:#eefae8;stroke-width:3.4px;stroke-linecap:round}
.road{fill:#1a1b1d;stroke:none}.arm{fill:#eefae8;stroke:none}.warn .iso-top,.warn .iso-fill{fill:#e7480d}.warn .iso-shade{fill:#8f2b05!important}.warn .iso-edge{stroke:#e7480d}.tyre{fill:#060607;stroke:#5c645b;stroke-width:1.4px}.hub{fill:#c9cfc6;stroke:none}.glass{fill:#071a08;stroke:none}.hand{fill:none;stroke:#eefae8;stroke-width:3px;stroke-linecap:round}
.part .iso-shade[data-shade="2"]{fill:#141517}.wall .iso-top{fill:#26282a}.wall .iso-edge{stroke:#3a3f39}.num{letter-spacing:.06em}`;
// the ten on one sheet
const sheetTen = (t, W, H) => TEN.map(([n, name, k], i) => { const c = i % 5, r = Math.floor(i / 5), P = camera(W * .00172, 58, 34, [0, 0, 12], [W * (.1 + c * .2), H * (.23 + r * .5)]), o = Ob(P), x = W * (.1 + c * .2), y = H * (.45 + r * .5); return `<g>${o.box(-46, -38, 92, 76, -5, 5, 6, 'ground')}${OBJ[k](o, clamp((t - .4 - i * .45) / 2.1))}</g><text class="lb hi" x="${x}" y="${y}" font-size="${W * .0098}" text-anchor="middle">${n}. ${name}</text>`; }).join('');
