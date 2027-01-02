// The laptop as numbers in, triangles out. No 3D library here on purpose: blender/laptop_from_settings.py is the same
// file written in Python, and checks/same-shape.mjs proves the two agree. Everything is in centimetres.
// Base: x right, y towards the screen, z up, resting on z = 0. Lid: x right, y up the lid, z out of the screen.
import PLANS from './plans.json' with { type: 'json' };
import PARTS from './parts.json' with { type: 'json' };
const HALF = Math.PI / 2, CORNERS = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
export const PIC = 2048 / 1330;

// ---- repeatable noise, identical in both languages
function hash(x, y, z, s) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683) + Math.imul(s, 1274126177) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
function noise(x, y, z, s) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = x - i, b = y - j, c = z - k;
  a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  const f = (q, r) => mix(hash(i, j + q, k + r, s), hash(i + 1, j + q, k + r, s), a);
  return mix(mix(f(0, 0), f(1, 0), b), mix(f(0, 1), f(1, 1), b), c) * 2 - 1;
}
const field = (p, k, s) => [noise(p[0] * k, p[1] * k, p[2] * k, s), noise(p[0] * k, p[1] * k, p[2] * k, s + 1), noise(p[0] * k, p[1] * k, p[2] * k, s + 2)];

// ---- outlines: four corners, each a list of points; at(i) is the same outline pulled in by i
const stairCuts = (m) => { const c = []; for (let k = 0; k < m; k++) c.push(Math.floor(m - Math.sqrt(m * m - (m - k - .5) ** 2) + .5)); return c; };
function outline(w, h, r, n, o = {}) {
  const cx = o.cx || 0, cy = o.cy || 0, u = o.step || 0; r = Math.min(r, w / 2 - .001, h / 2 - .001);
  let stairs = null;
  if (u) {
    const m = clamp(Math.round(r / u), 2, 12), cut = stairCuts(m); stairs = [];
    let K = cut.findIndex((c) => c <= 0); if (K < 0) K = m;
    stairs.push([0, K]);
    for (let k = K - 1; k >= 0; k--) for (const p of [[cut[k], k + 1], [cut[k], k]]) { const q = stairs[stairs.length - 1]; if (p[0] !== q[0] || p[1] !== q[1]) stairs.push(p); }
    const lim = Math.min(u, Math.min(w, h) / 2 / (m + 1)); stairs = stairs.map((p) => [p[0] * lim, p[1] * lim]);
  }
  const at = (i) => {
    const X = w / 2 - i, Y = h / 2 - i, rr = Math.max(r - i, 0), out = [];
    CORNERS.forEach(([sx, sy], q) => {
      const c = [];
      if (stairs) for (const p of q % 2 ? [...stairs].reverse() : stairs) c.push([cx + sx * (X - p[0]), cy + sy * (Y - p[1])]);
      else for (let j = 0; j <= n; j++) { const a = HALF * (q + j / n); c.push([cx + sx * (X - rr) + rr * Math.cos(a), cy + sy * (Y - rr) + rr * Math.sin(a)]); }
      out.push(c);
      if (o.mid !== undefined && (q === 1 || q === 3)) out.push([[cx + sx * X, o.mid]]);
    });
    return out;
  };
  const normals = []; CORNERS.forEach((c, q) => { for (let j = 0; j <= n; j++) { const a = HALF * (q + j / n); normals.push([Math.cos(a), Math.sin(a)]); } if (o.mid !== undefined && (q === 1 || q === 3)) normals.push([c[0], 0]); });
  return { at, normals: stairs ? null : normals };
}

// ---- triangles
class Mesh {
  constructor() { this.p = []; this.n = []; }
  tri(a, b, c, na, nb, nc) {
    const x = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), y = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (x * x + y * y + z * z < 1e-14) return;
    this.p.push(a, b, c); this.n.push(na, nb, nc);
  }
  quad(a, b, c, d, na, nb, nc, nd) { this.tri(a, b, c, na, nb, nc); this.tri(a, c, d, na, nc, nd); }
}
// walls between rings [pull in, height, tilt of the surface]; flip faces them inwards, for holes, whose rings run downwards
function loft(m, line, rings, flip) {
  const L = rings.map(([i, z]) => line.at(i).flat().map((p) => [p[0], p[1], z])), N = L[0].length;
  for (let r = 0; r + 1 < rings.length; r++) for (let j = 0; j < N; j++) {
    const k = (j + 1) % N, A = L[r], B = L[r + 1]; let na, nb;
    if (line.normals) { na = line.normals[j]; nb = line.normals[k]; }
    else { const a = L[0][j], b = L[0][k], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; na = nb = [dy / l, -dx / l]; }
    const s = flip ? -1 : 1, v = (q, t) => [s * q[0] * Math.cos(t), s * q[1] * Math.cos(t), Math.sin(t)], ta = rings[r][2], tb = rings[r + 1][2];
    m.quad(A[j], A[k], B[k], B[j], v(na, ta), v(nb, ta), v(nb, tb), v(na, tb));
  }
}
function fan(m, pts, z, up = 1) {
  let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; } const c = [x / pts.length, y / pts.length, z], n = [0, 0, up];
  pts.forEach((p, j) => { const q = pts[(j + 1) % pts.length], a = [p[0], p[1], z], b = [q[0], q[1], z]; if (up > 0) m.tri(c, a, b, n, n, n); else m.tri(c, b, a, n, n, n); });
}
// a flat face between an outline and a hole: every outline point reaches for the nearest point on the hole
function ringFace(m, A, B, z) {
  const P = A.flat(), Q = B.flat().filter((p, i, l) => { const q = l[(i + l.length - 1) % l.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6; }), N = Q.length, n = [0, 0, 1], v = (p) => [p[0], p[1], z];
  const on = (t) => { const i = Math.floor(t), f = t - i, a = Q[i % N], b = Q[(i + 1) % N]; return [mix(a[0], b[0], f), mix(a[1], b[1], f)]; };
  const near = P.map((p) => { let best = 1e18, t = 0; for (let i = 0; i < N; i++) { const a = Q[i], b = Q[(i + 1) % N], x = b[0] - a[0], y = b[1] - a[1], f = clamp(((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y), 0, 1), d = (a[0] + x * f - p[0]) ** 2 + (a[1] + y * f - p[1]) ** 2; if (d < best - 1e-9) { best = d; t = i + f; } } return t; });
  for (let j = 0; j < P.length; j++) {
    const k = (j + 1) % P.length, t = near[j]; let e = near[k]; if (e < t) e = t - e > N / 2 ? e + N : t;
    const stops = [t]; for (let i = Math.floor(t) + 1; i < e - 1e-9; i++) stops.push(i); stops.push(e);
    // the outline's edge meets the hole at the stop closest to it; each end takes the stops on its own side
    const R = stops.map(on), a = P[j], c = P[k], gap = (q) => (c[0] - a[0]) * (q[1] - a[1]) - (c[1] - a[1]) * (q[0] - a[0]); let w = 0; R.forEach((q, i) => { if (gap(q) < gap(R[w]) - 1e-9) w = i; });
    R.forEach((q, i) => { if (i) m.tri(v(i <= w ? a : c), v(q), v(R[i - 1]), n, n, n); }); m.tri(v(a), v(c), v(R[w]), n, n, n);
  }
}
const roundTop = (i0, z1, b, seg, tilt = 0) => { const r = []; for (let k = 0; k <= seg; k++) { const t = mix(tilt, HALF, k / seg), e = b * k / seg; r.push(seg === 1 ? [i0 + e, z1 - b + e, t] : [i0 + b * (1 - Math.cos(HALF * k / seg)), z1 - b + b * Math.sin(HALF * k / seg), t]); } return r; };
const roundBottom = (i0, z0, b, seg) => roundTop(i0, 0, b, seg).reverse().map(([i, z, t]) => [i, z0 - z, -t]);
function plate(m, line, z0, z1, b, seg, o = {}) {
  const inset = o.inset || 0, t = o.taper || 0; let rings;
  b = Math.min(b, (z1 - z0) * .49);
  if (t) { const tilt = Math.atan2(t, z1 - z0); rings = [[inset, z0, tilt], ...(b > 0 ? roundTop(inset + t, z1, b, seg, tilt) : [[inset + t, z1, tilt]])]; }
  else rings = [...(b > 0 && !o.flatFoot ? roundBottom(inset, z0, b, seg) : [[inset, z0, 0]]), ...(b > 0 ? roundTop(inset, z1, b, seg) : [[inset, z1, 0]])];
  const cut = o.sides ? rings.length - 1 - (b > 0 ? seg : 0) : 0; if (cut) loft(o.sides, line, rings.slice(0, cut + 1)); loft(m, line, rings.slice(cut)); const top = rings[rings.length - 1][0], foot = rings[0][0];
  if (!o.open) fan(m, line.at(top).flat(), z1, 1); if (!o.flatFoot) fan(m, line.at(foot).flat(), z0, -1);
  return top;
}

// ---- cut big faces up, then push the points about
function subdivide(m, cut) {
  const L = cut * cut, d = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2, h = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  for (let pass = 0; pass < 7; pass++) {
    const o = new Mesh(); let more = false;
    for (let i = 0; i < m.p.length; i += 3) {
      const [a, b, c] = [m.p[i], m.p[i + 1], m.p[i + 2]], [x, y, z] = [m.n[i], m.n[i + 1], m.n[i + 2]], P = [a, b, c], N = [x, y, z], s = [d(a, b) > L, d(b, c) > L, d(c, a) > L], n = s[0] + s[1] + s[2];
      if (!n) { o.p.push(a, b, c); o.n.push(x, y, z); continue; }
      more = true; const e = (q) => h(P[q], P[(q + 1) % 3]), f = (q) => h(N[q], N[(q + 1) % 3]);
      const put = (...t) => { for (const [p, q] of t) { o.p.push(p); o.n.push(q); } }, V = (q) => [P[q % 3], N[q % 3]], E = (q) => [e(q % 3), f(q % 3)];
      if (n === 3) put(V(0), E(0), E(2), E(0), V(1), E(1), E(2), E(1), V(2), E(0), E(1), E(2));
      else if (n === 1) { const q = s.indexOf(true); put(V(q), E(q), V(q + 2), E(q), V(q + 1), V(q + 2)); }
      else { const q = s.indexOf(false); put(V(q + 2), E(q + 2), E(q + 1), E(q + 2), V(q), V(q + 1), E(q + 2), V(q + 1), E(q + 1)); }
    }
    m.p = o.p; m.n = o.n; if (!more) break;
  }
}
// the same noise with its slope: [value, along x, along y, along z]
function slope(x, y, z, s) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = x - i, v = y - j, w = z - k, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), c = w * w * (3 - 2 * w), da = 6 * u * (1 - u), db = 6 * v * (1 - v), dc = 6 * w * (1 - w);
  const p = hash(i, j, k, s), q = hash(i + 1, j, k, s), r = hash(i, j + 1, k, s), t = hash(i + 1, j + 1, k, s), P = hash(i, j, k + 1, s), Q = hash(i + 1, j, k + 1, s), R = hash(i, j + 1, k + 1, s), Z = hash(i + 1, j + 1, k + 1, s);
  const f0 = mix(p, q, a), f1 = mix(r, t, a), g0 = mix(P, Q, a), g1 = mix(R, Z, a), lo = mix(f0, f1, b), hi = mix(g0, g1, b);
  return [mix(lo, hi, c) * 2 - 1, 2 * da * mix(mix(q - p, t - r, b), mix(Q - P, Z - R, b), c), 2 * db * mix(f1 - f0, g1 - g0, c), 2 * dc * (hi - lo)];
}
function uneven(m, amount) {        // soft lumps, as if pressed by hand
  const k = .23, at = (p) => { const x = p[0] * k, y = p[1] * k, z = p[2] * k; return [slope(x, y, z, 11), slope(x, y, z, 12), slope(x, y, z, 13)]; };
  for (let i = 0; i < m.p.length; i++) {
    const p = m.p[i], n = m.n[i], f = at(p), e = amount * 1.7 * k, v = [0, 1, 2].map((a) => n[a] - (f[0][a + 1] * n[0] + f[1][a + 1] * n[1] + f[2][a + 1] * n[2]) * e), l = Math.hypot(v[0], v[1], v[2]) || 1;
    m.n[i] = [v[0] / l, v[1] / l, v[2] / l]; m.p[i] = [p[0] + f[0][0] * amount, p[1] + f[1][0] * amount, p[2] + f[2][0] * amount];
  }
}
function facet(m, amount, seed, top) {
  m.p = m.p.map((p) => { const f = field(p, .68, seed); return [p[0] + f[0] * amount * 1.4, p[1] + f[1] * amount * 1.4, Math.min(top, p[2] + f[2] * amount)]; });
}
function flatten(m, k) {
  for (let i = 0; i < m.p.length; i += 3) {
    const [a, b, c] = [m.p[i], m.p[i + 1], m.p[i + 2]], x = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), y = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), l = Math.hypot(x, y, z) || 1;
    for (let j = 0; j < 3; j++) { const n = m.n[i + j], v = [mix(n[0], x / l, k), mix(n[1], y / l, k), mix(n[2], z / l, k)], q = Math.hypot(...v) || 1; m.n[i + j] = v.map((w) => w / q); }
  }
}

// ---- sizes worked out from the settings, kept sensible whatever the sliders say
export function sizes(S) {
  const T = S.baseThick, W = S.width, D = S.depth, flat = S.facets > 0, d = { T, W, D, flat };
  d.n = flat ? Math.round(mix(4, 1, Math.min(1, S.facets * 2))) : S.clay > 0 ? 6 : 8; d.seg = flat ? 1 : S.clay > 0 ? 3 : 6; d.step = S.steps > 0 ? .25 + S.steps * .9 : 0;
  d.edge = Math.min(S.edge, T * .49);
  const m = d.step ? clamp(Math.round(S.corner / d.step), 2, 12) : 0, C = m ? m * d.step : S.corner, bite = m ? Math.max(...stairCuts(m).map((c, k) => Math.min(c, k + 1))) * d.step : .293 * C, cutIn = Math.max(0, bite - .3), straight = D / 2 - C - .1; // very round corners eat into the deck
  const lim = (v, size, room) => clamp(v, -(room / 2 - size / 2), room / 2 - size / 2), trim = 2 * d.edge + .7 + (S.deck === 'inset' ? 2 * Math.min(.95, W * .021) : 0), roomX = W - trim, roomY = D - trim, front = -roomY / 2 + cutIn;
  d.margin = S.deck === 'strip' ? .1 : .28; d.frame = Math.min(.95, W * .021); const wide = roomX - 2 * cutIn; d.kw = Math.min(S.kbW, wide - 2 * d.margin); d.kh = Math.min(S.kbH, roomY - 2 * cutIn - 2 * d.margin - 1.6, roomY / 2 - cutIn + straight - 2 * d.margin - .15);
  d.kx = lim(S.kbX, d.kw + 2 * d.margin, wide); d.ky = clamp(S.kbY, Math.max(front + 1.5, .15 - straight) + d.margin + d.kh / 2, roomY / 2 - d.kh / 2 - d.margin - cutIn);
  d.sink = clamp(S.keySink, .02, T - .12);
  const back = d.ky - d.kh / 2 - d.margin - .15, room = Math.max(.6, back - front);
  d.pw = Math.min(S.padW, wide - .1); d.ph = Math.min(S.padH, room - .1); d.px = lim(S.padX, d.pw + .1, wide); d.py = clamp(S.padY, front + d.ph / 2 + .05, back - d.ph / 2 - .05);
  d.padTop = T - Math.min(S.padDepth, T - .25); d.split = d.py + d.ph / 2 + .05 + (d.ky - d.kh / 2 - d.margin - d.py - d.ph / 2 - .05) / 2; d.split = clamp(d.split, -straight, straight);
  d.hingeY = D / 2 - .52; d.hingeZ = T - .07; d.lift = -.72; d.low = -clamp(T - .25 - .23 * S.lidThick, 0, .6); d.LH = S.lidHeight; d.LT = S.lidThick;
  d.fl = Math.min(S.frameL, W * .45); d.fr = Math.min(S.frameR, W * .45); d.ft = Math.min(S.frameT, d.LH * .45); d.fb = Math.min(S.frameB, d.LH * .45);
  d.sw = W - d.fl - d.fr; d.sh = d.LH - d.ft - d.fb; d.sx = (d.fl - d.fr) / 2; d.sy = d.low + d.fb + d.sh / 2; d.face = .012 + S.screenDepth;
  d.rim = Math.min(S.rim, d.fl * .6, d.fr * .6, d.ft * .6, d.fb * .6);
  const lip = Math.min(d.fl, d.fr, d.ft, d.fb) - d.rim; d.sr = Math.min(Math.max(S.screenRound, 3.42 * (bite - lip + 1.8 * Math.min(S.edge * .6, d.face * .7, lip * .3)) + .05), d.sw / 2, d.sh / 2); // the picture's corners never poke out of the lid's
  return d;
}
export const keysOf = (S, data) => PLANS[S.kbPlan] || data.keys;
const REF = { x0: -13.614, x1: 13.614, y0: -1.23, y1: 9.63, gx: .249, gy: .25 };
export function keyRects(S, data, d = sizes(S)) {
  const kx = d.kw / (REF.x1 - REF.x0 + REF.gx), ky = d.kh / (REF.y1 - REF.y0 + REF.gy), mx = (REF.x0 + REF.x1) / 2, my = (REF.y0 + REF.y1) / 2;
  const fx = (d.kw + S.gapX) / (REF.x1 - REF.x0 + REF.gx), fy = (d.kh + S.gapY) / (REF.y1 - REF.y0 + REF.gy);
  return keysOf(S, data).map(([x0, x1, y0, y1, label], i) => {
    const half = S.kbPlan === 'laptop' && y1 - y0 < 1, gy = half ? S.gapY * .32 : S.gapY, hy = half ? .08 : REF.gy; // the arrow keys are half as tall
    let w = Math.max(.12, (x1 - x0 + REF.gx) * fx - S.gapX), h = Math.max(.12, (y1 - y0 + hy) * fy - gy), x = d.kx + ((x0 + x1) / 2 - mx) * fx, y = d.ky + ((y0 + y1) / 2 - my) * fy, a = 0;
    if (S.clay > 0) { x += noise(i * 1.7, .5, .5, 31) * .1 * S.clay; y += noise(i * 1.7, 5.5, .5, 31) * .1 * S.clay; a = noise(i * 1.7, 9.5, .5, 31) * .09 * S.clay; }
    return { i, x, y, w, h, a, label };
  });
}
// the four groups of keys: 0 letters, numbers and symbols, 1 tab, shift, arrows and the rest of the edge, 2 the top row, 3 the spacebar
export const keyGroup = (i) => (i < 14 ? 2 : i === 72 ? 3 : i === 27 || i === 28 || i === 42 || i === 54 || i === 55 || i > 65 ? 1 : 0);
// a pattern shares his own key colours out differently: 0 wears the letter keys' colour, 1 the outer keys', 2 the top row's.
// Read off Keychron's best sellers: which keys are coloured there, not which colours they are
export function wears(S, i) {
  const P = PLANS[S.kbPlan], l = P && P[i][4], m = S.keyLayout, g = P ? P[i][5] : keyGroup(i), end = P ? l === '<esc' || /^[<>](enter|return)$/.test(l) : i === 0 || i === 54, space = P ? g === 3 : i === 72, arrow = P ? l[0] === '*' && l.length > 2 : i === 67 || i > 74, edge = P ? g === 1 && !arrow || P[i][5] === 2 && i > 4 && i < 9 : (g === 1 && !arrow) || (i > 4 && i < 9) || i === 13; let w = 0;
  if (m === 'one') w = 0;
  else if (m === 'own') w = g;
  else if (m === 'esc') w = i === 0 ? 1 : 0;
  else if (m === 'pair') w = end ? 1 : 0;
  else if (m === 'trio') w = end || space ? 1 : 0;
  else if (m === 'arrows') w = end || arrow ? 1 : 0;
  else if (m === 'edge') w = edge ? 1 : 0;
  else if (m === 'pop') w = end ? 2 : edge ? 1 : 0;
  else if (m === 'popspace') w = end || space ? 2 : edge ? 1 : 0;
  else if (P) { const row = Math.round(P[i][3] * 10), n = new Set(P.slice(0, i + 1).map((k) => Math.round(k[3] * 10))).size; if (m === 'stripe') w = end || (g === 1 && !arrow) ? 1 + n % 2 : 0; else { const R = P.filter((k) => Math.round(k[3] * 10) === row), t = R.indexOf(P[i]) / (R.length - 1) + (hash(i, 3, 0, 61) - .5) * .14; w = t < .3 ? 0 : t < .64 ? 2 : 1; } }
  else if (m === 'stripe') w = i === 0 || i === 13 || (g === 1 && !arrow) ? 1 + [0, 14, 28, 42, 55, 68].filter((q) => i >= q).length % 2 : 0;
  else { const at = [0, 14, 28, 42, 55, 68, 999], r = at.findIndex((q) => i < q) - 1, n = Math.min(at[r + 1], 78) - at[r], t = (i - at[r]) / (n - 1) + (hash(i, 3, 0, 61) - .5) * .14; w = t < .3 ? 0 : t < .64 ? 2 : 1; }
  return S.keySwap && w < 2 ? 1 - w : w;
}
// which colour each key takes: 1 to 3 are the accents, which win; 0 and 4 to 6 are the four colours above
export const keyColour = (S, k, i) => accent(S, k, i) || (wears(S, i) ? 3 + wears(S, i) : 0);
// the top of a styled key: how far each point on it sits above or below a flat one, with its slope: [up, along x, along y]
function dish(S, d, k, x, y) {
  const m = S.keyStyle, H = S.keyHeight, t = clamp((k.y - d.ky) / (d.kh / 2), -1, 1), in_ = S.keyTaper * .25 * Math.min(k.w, k.h), X = k.w / 2 - in_, Y = k.h / 2 - in_, s = Math.min(X, Y), a = clamp(x / X, -1, 1), b = clamp(y / Y, -1, 1), A = 1 - a * a, B = 1 - b * b;
  const lift = m === 'round' ? .22 * H * (t + 1) / 2 : m === 'low' ? 0 : .12 * H * t * t, lean = m === 'desk' ? .16 * t : m === 'tall' ? .22 * t : 0, e = m === 'low' ? .07 * s : m === 'desk' ? -.13 * s : -.2 * s;
  if (m === 'desk') return [lift + lean * y + e * A, -2 * e * a / X, lean];
  return [lift + lean * y + e * A * B, -2 * e * a * B / X, lean - 2 * e * b * A / Y];
}
function accent(S, k, i) {
  const m = S.accentKeys;
  if (m === 'few') return i === 0 ? 2 : /^[<>](enter|return)$/.test(k.label) || (PLANS[S.kbPlan] ? PLANS[S.kbPlan][i][5] === 3 : i === 72) ? 1 : 0;
  if (m === 'arrows') return Array.isArray(k.label) || k.label[0] !== '*' || k.label.length < 3 ? 0 : 1;
  if (m === 'words') return !Array.isArray(k.label) && /^[<>]./.test(k.label) ? 1 : 0;
  if (m === 'top') return (PLANS[S.kbPlan] ? PLANS[S.kbPlan][i][5] === 2 : i < 14) ? 1 : 0;
  if (m === 'sweep') { const t = (k.x - sizes(S).kx) / sizes(S).kw + .5 + noise(i * 1.3, .5, .5, 57) * .12; return 1 + clamp(Math.floor(t * 3), 0, 2); }
  return 0;
}
// every letter's place: { c, x, y, size, a, ox, oy } in the base's own space, plus the arrows as triangles
export function letters(S, data, rects) {
  const out = [], tris = [], t = (S.letterWeight - 100) / 800, adv = (c) => mix(data.thin[c][0], data.heavy[c][0], t), z = S.letterSize;
  const word = (k, s, size, x, y, align) => {
    const gap = S.letterSpace * size, w = [...s].reduce((q, c) => q + adv(c) * size, 0) + gap * (s.length - 1); let p = align === 0 ? -w / 2 : align < 0 ? 0 : -w;
    for (const c of s) { out.push({ c, size, ox: k.x, oy: k.y, a: k.a, x: x + p, y }); p += adv(c) * size + gap; }
  };
  for (const k of rects) {
    const l = k.label, e = .17, cap = .711;
    if (S.letterPlace === 'corner' && !(l[0] === '*' && l.length > 2 && !Array.isArray(l))) { // printed at the top left, the way old keyboards were
      const x = -k.tw / 2 + z * .16, top = k.th / 2 - z * .12, put = (s, size, y) => word(k, s, size, x, y, -1);
      if (Array.isArray(l)) { const s = Math.min(z * .72, k.th * .42); put(l[0], s, top - s * cap); put(l[1], s, top - s * cap * 2 - s * .22); }
      else if (l.length > 1) { const s = Math.min(z * .62, k.th * .6); put(l.slice(1), s, top - s * cap); } else if (l) put(l, z, top - z * cap);
      continue;
    }
    if (Array.isArray(l)) { const s = z * .86, g = s * .2 * (1 + S.letterSpace * 4), H = 2 * s * cap + g; word(k, l[0], s, 0, H / 2 - s * cap, 0); word(k, l[1], s, 0, -H / 2, 0); }
    else if (l[0] === '*' && l.length > 2) { const r = z * .36, a = { up: 1, left: 2, down: 3, right: 0 }[l.slice(1)] * HALF; tris.push({ ox: k.x, oy: k.y, a: k.a, pts: [0, 1, 2].map((q) => { const b = a + q * Math.PI * 2 / 3; return [r * Math.cos(b), r * Math.sin(b)]; }) }); }
    else if ('<>'.includes(l[0]) && l.length > 1) { const s = z * .66, left = l[0] === '<'; word(k, l.slice(1), s, left ? -k.w / 2 + e : k.w / 2 - e, -k.h / 2 + e + s * .12, left ? -1 : 1); }
    else if (l[0] === '^' && l.length > 1) word(k, l.slice(1), z * .66, 0, -k.h / 2 + e + z * .08, 0);
    else if (l) word(k, l, z, 0, -z * cap / 2, 0);
  }
  return { glyphs: out, tris };
}

// a round cap standing on z: the trackball, the pointing stick, speaker holes
function dome(m, r, h, x, y, z, coarse) { const t = new Mesh(), n = coarse ? 1 : 5, k = coarse ? 1 : 6, L = outline(2 * r, 2 * r, r, n), rings = []; for (let i = 0; i <= k; i++) { const a = HALF * i / k * .96; rings.push([r * (1 - Math.cos(a)), z + h * Math.sin(a), a]); } loft(t, L, rings); fan(t, L.at(rings[k][0]).flat(), rings[k][1], 1); for (const p of t.p) m.p.push([p[0] + x, p[1] + y, p[2]]); m.n.push(...t.n); }
// ---- the copied details: parts.json says what sits where, in lengths named after the laptop (R its right edge, F its front,
// kt the top of the keyboard, pw the trackpad's width, and so on), so they follow every slider
const deckNames = (S, d, T) => ({ W: d.W, D: d.D, T, c: S.corner, R: d.W / 2, F: -d.D / 2, B: d.D / 2, kx: d.kx, kl: d.kx - d.kw / 2 - d.margin, kr: d.kx + d.kw / 2 + d.margin, kb: d.ky - d.kh / 2 - d.margin, kt: d.ky + d.kh / 2 + d.margin, px: d.px, py: d.py, pw: d.pw, ph: d.ph, pm: Math.min(d.pw, d.ph), pc: Math.min(d.pw, d.ph * .68), pe: Math.min(d.pw, d.ph * 1.4), pl: d.px - d.pw / 2, pr: d.px + d.pw / 2, pb: d.py - d.ph / 2, pt: d.py + d.ph / 2, pround: Math.min(S.padRound, d.ph / 2, d.pw / 2) });
const lidNames = (S, d) => ({ W: d.W, LH: d.LH, c: S.corner, R: d.W / 2, top: d.low + d.LH, bot: d.low, sl: d.sx - d.sw / 2, sr: d.sx + d.sw / 2, sb: d.sy - d.sh / 2, st: d.sy + d.sh / 2 });
function len(e, names) { if (typeof e === 'number') return e; let v = 0; for (const [, s, n, k] of e.matchAll(/([+-]?)(\d*\.?\d*)([A-Za-z]*)/g)) if (n || k) v += (s === '-' ? -1 : 1) * (n ? +n : 1) * (k ? names[k] : 1); return v; }
function band(m, r0, r1, a0, a1, z0, z1, b = 0) { // part of a ring, lying flat
  const n = Math.max(2, Math.ceil((a1 - a0) / 9)), up = [0, 0, 1], P = (r, j, z) => { const a = (a0 + (a1 - a0) * j / n) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a), z]; }, N = (j, s) => { const a = (a0 + (a1 - a0) * j / n) * Math.PI / 180; return [s * Math.cos(a), s * Math.sin(a), 0]; };
  const top = z1, U = (j, s) => { const v = N(j, s); return [v[0] * .7071, v[1] * .7071, .7071]; }, A = r0, B = r1; if (b) { z1 -= b; for (let j = 0; j < n; j++) { const k = j + 1; m.quad(P(B, j, z1), P(B, k, z1), P(B - b, k, top), P(B - b, j, top), N(j, 1), N(k, 1), U(k, 1), U(j, 1)); m.quad(P(A, k, z1), P(A, j, z1), P(A + b, j, top), P(A + b, k, top), N(k, -1), N(j, -1), U(j, -1), U(k, -1)); } for (const [j, s] of a1 - a0 > 359 ? [] : [[0, -1], [n, 1]]) { const a = (a0 + (a1 - a0) * j / n) * Math.PI / 180, e = [-s * Math.sin(a), s * Math.cos(a), 0], q = [P(A, j, z0), P(B, j, z0), P(B, j, z1), P(B - b, j, top), P(A + b, j, top), P(A, j, z1)]; for (let i = 1; i < 5; i++) s < 0 ? m.tri(q[0], q[i], q[i + 1], e, e, e) : m.tri(q[0], q[i + 1], q[i], e, e, e); } }
  for (let j = 0; j < n; j++) { const k = j + 1; m.quad(P(r0 + b, j, top), P(r1 - b, j, top), P(r1 - b, k, top), P(r0 + b, k, top), up, up, up, up); m.quad(P(r1, j, z0), P(r1, k, z0), P(r1, k, z1), P(r1, j, z1), N(j, 1), N(k, 1), N(k, 1), N(j, 1)); m.quad(P(r0, k, z0), P(r0, j, z0), P(r0, j, z1), P(r0, k, z1), N(k, -1), N(j, -1), N(j, -1), N(k, -1)); }
}
function rod(m, x0, x1, y, z, r, e, n) { // a round bar lying across, its ends eased off
  const H = [[x0, r - Math.min(e, r * .8), -1]]; const k = e > .3 ? 5 : 1; for (let i = 1; i <= k; i++) { const a = HALF * i / k; H.push([x0 + e * (k > 1 ? 1 - Math.cos(a) : 1), k > 1 ? r - Math.min(e, r * .8) * (1 - Math.sin(a)) : r, k > 1 ? -Math.cos(a) : 0]); } const all = [...H, ...H.slice().reverse().map(([x, q, t]) => [x0 + x1 - x, q, -t])];
  const c = (j) => { const a = j / n * HALF * 4; return [Math.cos(a), Math.sin(a)]; }, P = ([x, q], j) => { const u = c(j); return [x, y + q * u[0], z + q * u[1]]; }, N = (t, j) => { const u = c(j), w = Math.sqrt(1 - t * t); return [t, w * u[0], w * u[1]]; };
  for (let i = 0; i + 1 < all.length; i++) for (let j = 0; j < n; j++) { const a = all[i], b = all[i + 1], ta = k > 1 ? a[2] : 0, tb = k > 1 ? b[2] : 0; m.quad(P(a, j + 1), P(b, j + 1), P(b, j), P(a, j), N(ta, j + 1), N(tb, j + 1), N(tb, j), N(ta, j)); }
  for (let j = 0; j < n; j++) { m.tri([x1, y, z], P(all[all.length - 1], j), P(all[all.length - 1], j + 1), [1, 0, 0], [1, 0, 0], [1, 0, 0]); m.tri([x0, y, z], P(all[0], j + 1), P(all[0], j), [-1, 0, 0], [-1, 0, 0], [-1, 0, 0]); }
}
function fit(out, list, names, S, d, edge) {
  const onLid = !!edge, seg = d.flat ? 1 : 3, put = (name, mat, t, map) => { let m = out.find((q) => q.name === name && q.mat === mat && q.copied); if (!m) { m = new Mesh(); m.name = name; m.mat = mat; m.copied = true; out.push(m); } for (let i = 0; i < t.p.length; i++) { m.p.push(map.p(t.p[i])); m.n.push(map.n(t.n[i])); } };
  for (const q of list) {
    const on = q.k === 'bar' ? 'deck' : q.on; if ((on === 'lid' || on === 'back') !== onLid) continue; const L = (e) => len(e, names), M = [0, 1].slice(0, q.mirror ? 2 : 1), sides = q.mirrorSide ? ['right', 'left'] : [on];
    for (const side of sides) for (const flip of M) {
      const x = L(q.x || 0) * (flip ? -1 : 1), y = L(q.y || 0), [z0, z1] = Array.isArray(q.z) ? q.z : [0, 0], w = q.w !== undefined ? L(q.w) : q.d !== undefined ? L(q.d) : 0, h = q.h !== undefined ? L(q.h) : w, r = q.k === 'disc' ? w / 2 : q.r !== undefined ? L(q.r) : 0, shapes = [];
      const map = side === 'deck' ? { p: (p) => [x + p[0], y + p[1], d.T + p[2]], n: (n) => n } : side === 'lid' ? { p: (p) => [x + p[0], y + p[1], d.face + p[2]], n: (n) => n } : side === 'back' ? { p: (p) => [x - p[0], y + p[1], -d.LT - p[2]], n: (n) => [-n[0], n[1], -n[2]] } : side === 'rear' ? { p: (p) => [x - p[0], d.D / 2 + p[2], y + p[1]], n: (n) => [-n[0], n[2], n[1]] } : side === 'front' ? { p: (p) => [x + p[0], -d.D / 2 - p[2], y + p[1]], n: (n) => [n[0], -n[2], n[1]] } : side === 'right' ? { p: (p) => [d.W / 2 + p[2], x + p[0], y + p[1]], n: (n) => [n[2], n[0], n[1]] } : { p: (p) => [-d.W / 2 - p[2], x - p[0], y + p[1]], n: (n) => [-n[2], -n[0], n[1]] };
      if (q.k === 'plate' || q.k === 'disc') { if (w < .02 || h < .02) continue; const round = d.flat ? 2 : q.k === 'disc' ? 8 : 4, make = (g, a, b, e, mat) => { const m = new Mesh(); plate(m, outline(w + 2 * g, h + 2 * g, Math.max(r + g, .01), round), a, b, e, seg, { flatFoot: true }); if (q.bend) { subdivide(m, w / 6); m.p = m.p.map((p) => [p[0], p[1] - q.bend * (2 * p[0] / w) ** 2, p[2]]); } shapes.push([mat, m]); }; const low = Math.max(.012, Math.min(z1 * .4, z0 + .02)); if (q.seam) { make(q.seam * 2.1, Math.min(z0, -.01), low - .004, 0, 'soft'); make(q.seam, Math.min(z0, -.01), low, 0, 'groove'); } if (q.m === 'groove' && Math.min(w, h) < .1) make(.045, z0, z1 - .004, 0, 'soft'); make(0, z0, z1, q.b || 0, q.m); }
      else if (q.k === 'ring' || q.k === 'edge') { const m = new Mesh(), line = q.k === 'edge' ? edge : outline(w, h, Math.max(r, .01), d.flat ? 2 : 6), i = q.i || 0, b = q.b || 0, t = q.t, top = b ? roundTop(i, z1, b, seg) : [[i, z1, 0]]; loft(m, line, [[i, z0, 0], ...top]); ringFace(m, line.at(i + b), line.at(i + t - b), z1); loft(m, line, [...(b ? roundTop(0, z1, b, seg).reverse().map(([a, z, u]) => [i + t - a, z, u]) : [[i + t, z1, 0]]), [i + t, z0, 0]], true); if (q.k === 'edge') m.p = m.p.map((p) => [p[0] - x, p[1] - y, p[2]]); shapes.push([q.m, m]); }
      else if (q.k === 'arc') { const m = new Mesh(); band(m, L(q.r0), L(q.r1), q.a0, q.a1, z0, z1, q.b || 0); shapes.push([q.m, m]); }
      else if (q.k === 'bowl') { const m = new Mesh(), L_ = outline(2 * r, 2 * r, r, 8), R_ = []; for (let i = 0; i < 7; i++) { const f = 1 - i / 7; R_.push([r * (1 - f), q.z + (q.floor ? .01 : 0) - q.h * (1 - f * f) * (q.floor ? 0 : 1), HALF + Math.atan(2 * q.h * f / r * 2.2)]); } loft(m, L_, R_); fan(m, L_.at(R_[6][0]).flat(), R_[6][1]); shapes.push([q.m, m]); } // hollowed: shaded as a dish, without cutting into the case
      else if (q.k === 'dome') { const m = new Mesh(); dome(m, r, L(q.h), 0, 0, q.z, d.flat); shapes.push([q.m, m]); }
      else if (q.k === 'dots') { const m = new Mesh(); for (let i = 0; i < q.nx; i++) for (let j = 0; j < q.ny; j++) dome(m, q.s, .006, (i - (q.nx - 1) / 2) * q.d, (j - (q.ny - 1) / 2) * q.d, q.z || 0, d.flat || q.s < .15); shapes.push([q.m, m]); }
      else if (q.k === 'bar') { const m = new Mesh(); rod(m, -w / 2, w / 2, 0, q.z, q.r, q.e, d.flat ? 8 : 22); shapes.push([q.m, m]); }
      for (const [mat, m] of shapes) put(q.n && mat === q.m ? q.n : (onLid ? 'lid part ' : 'part ') + mat, mat, m, map);
    }
  }
}
// pushes an edge out in the middle and leaves its ends where they are; nothing moves before y0, all of it by y1
function bulge(m, amount, W, y0, y1) {
  const s = Math.sign(y1 - y0);
  for (let i = 0; i < m.p.length; i++) { const [x, y, z] = m.p[i], u = clamp(2 * x / W, -1, 1), t = clamp((y - y0) / (y1 - y0), 0, 1), k = s * amount * (1 - u * u), fx = -s * amount * t * 4 * u / W, fy = t > 0 && t < 1 ? k / (y1 - y0) : 0, n = m.n[i], a = n[1] / (1 + fy), v = [n[0] - fx * a, a, n[2]], l = Math.hypot(...v) || 1; m.p[i] = [x, y + k * t, z]; m.n[i] = [v[0] / l, v[1] / l, v[2] / l]; }
  for (let i = 0; i < m.p.length; i += 3) { // the thinnest slivers can turn over on the way: turn them back
    const [a, b, c] = [m.p[i], m.p[i + 1], m.p[i + 2]], n = m.n[i]; if (((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1])) * n[0] + ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) * n[1] + ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) * n[2] < -1e-9) for (const l of [m.p, m.n]) [l[i + 1], l[i + 2]] = [l[i + 2], l[i + 1]];
  }
}
// ---- the three pieces, each a list of { name, mat, p, n } with p and n as lists of points
export function base(S) {
  const d = sizes(S), { T, W, D } = d, out = [], add = (name, mat) => { const m = new Mesh(); m.name = name; m.mat = mat; out.push(m); return m; };
  const body = add('body', 'case'), sides = add('edges', 'sides'), line = outline(W, D, S.corner, d.n, { step: d.step, mid: d.split }), top = plate(body, line, 0, T, d.edge, d.seg, { open: true, sides });
  let panel = body; const A = line.at(top), well = outline(d.kw + 2 * d.margin, d.kh + 2 * d.margin, .3, d.flat ? 1 : 4, { cx: d.kx, cy: d.ky }), pr = Math.min(S.padRound, d.ph / 2, d.pw / 2), seam = S.padStyle === 'flat' ? .1 : 0, slot = outline(d.pw + seam, d.ph + seam, pr + seam / 2, d.flat ? 2 : 8, { cx: d.px, cy: d.py });
  // the loop is: corner, corner, left middle, corner, corner, right middle
  let E = A; if (S.deck === 'inset') { const f = line.at(top + d.frame); panel = add('panel', 'deck'); ringFace(body, A, f, T); E = f; }
  ringFace(panel, [E[0], E[1], E[2], E[5]], well.at(0), T); ringFace(panel, [E[5], E[2], E[3], E[4]], slot.at(0), T);
  const kind = S.padStyle, bed = add('bed', 'bed'); loft(bed, well, [[0, T, 0], [0, T - d.sink, 0]], true); fan(bed, well.at(-.2).flat(), T - d.sink);
  if (kind === 'flat') { const slotDepth = T - Math.min(d.padTop, T) + .1, up = Math.max(0, d.padTop - T); loft(body, slot, [[0, T, 0], [0, T - slotDepth, 0]], true); fan(add('slot', 'bed'), slot.at(-.1).flat(), T - slotDepth); plate(add('trackpad', 'pad'), outline(d.pw, d.ph, pr, d.flat ? 2 : 8, { cx: d.px, cy: d.py }), T - slotDepth, d.padTop, Math.min(up * .85, S.edge * .4), d.seg, { flatFoot: true }); }
  else fan(panel, slot.at(0).flat(), T); // the other kinds are built on top of an unbroken deck
  const names = deckNames(S, d, T); if (kind !== 'flat') fit(out, PARTS.pad[kind], names, S, d); for (const k of ['deck', 'hinge', 'front', 'rear']) if (PARTS[k][S[k]]) fit(out, PARTS[k][S[k]], names, S, d);
  if (S.grille === 'deck') { const m = add('grille', 'hole'), room = (W - d.kw) / 2 - d.margin - d.edge - Math.abs(d.kx) - .3, n = Math.min(4, Math.floor(room / .34)); for (const q of [-1, 1]) for (let i = 0; i < n; i++) for (let j = 0; j < 14; j++) dome(m, .1, .006, d.kx + q * (d.kw / 2 + d.margin + .3 + (i + .5) * .34), d.ky + d.kh / 2 - .2 - j * .34, T, true); }
  if (S.thumb > .2) { // the opening notch: a strip that hugs the front edge
    const m = add('thumb', 'case'), w = Math.min(S.thumb, W - 2 * Math.max(S.corner, 5 * d.step) - .4) / 2, e = .008, R = [[0, Math.min(Math.max(d.edge, T - .62), T - d.edge), 0], ...roundTop(0, T, Math.max(d.edge, .001), d.seg), [d.edge + .28, T, HALF]].map(([i, z, t]) => [-D / 2 + i - e * Math.cos(t), z + e * Math.sin(t), t]);
    if (w > .1) for (let j = 0; j + 1 < R.length; j++) { const [a, b] = [R[j], R[j + 1]], na = [0, -Math.cos(a[2]), Math.sin(a[2])], nb = [0, -Math.cos(b[2]), Math.sin(b[2])]; m.quad([-w, a[0], a[1]], [w, a[0], a[1]], [w, b[0], b[1]], [-w, b[0], b[1]], na, na, nb, nb); }
  }
  const bar = add('hinge', 'frame'), r = .3, len = W * .392, n = d.flat ? 8 : 20;
  for (let j = 0; j < n; j++) {
    const v = (q) => { const a = q / n * HALF * 4; return [0, Math.cos(a), Math.sin(a)]; }, a = v(j), b = v(j + 1), P = (x, q) => [x, d.hingeY + r * q[1], d.hingeZ + r * q[2]];
    bar.quad(P(-len, b), P(len, b), P(len, a), P(-len, a), b, b, a, a); bar.tri([len, d.hingeY, d.hingeZ], P(len, a), P(len, b), [1, 0, 0], [1, 0, 0], [1, 0, 0]); bar.tri([-len, d.hingeY, d.hingeZ], P(-len, b), P(-len, a), [-1, 0, 0], [-1, 0, 0], [-1, 0, 0]);
  }
  if (S.bow > 0) for (const m of out) if (m.name !== 'hinge') { subdivide(m, 2.0137); bulge(m, S.bow, W, -D / 2 + 1.4, -D / 2 + .7); } // the front edge swells towards you
  if (S.wedge > 0) for (const m of out) m.p = m.p.map((p) => [p[0], p[1], p[2] + S.wedge * T * clamp(1 - p[2] / T, 0, 1) * clamp((D / 2 - p[1]) / D, 0, 1)]); // thinner at the front
  if (S.facets > 0) for (const m of [body, sides]) { subdivide(m, 7); facet(m, S.facets * .42, 3, T); }
  if (S.clay > 0) for (const m of out) if (m.name !== 'hinge') { subdivide(m, 3); uneven(m, S.clay * .3); }
  if (d.flat) for (const m of out) flatten(m, Math.min(1, S.facets * 5));
  return out;
}
export function keys(S, data) {
  const d = sizes(S), out = ['keys', 'accent1', 'accent2', 'accent3', 'keysMod', 'keysTop', 'keysSpace', 'keyRing', 'stick'].map((mat) => { const m = new Mesh(); m.name = mat; m.mat = mat; return m; }), z0 = d.T - d.sink, z1 = z0 + S.keyHeight, tops = [];
  keyRects(S, data, d).forEach((k, i) => {
    const m = new Mesh(), s = Math.min(k.w, k.h), taper = S.keyTaper * .25 * s, b = Math.min(S.keyEdge, s * .22);
    const R = Math.min(S.keyRound, s * .48), rim = new Mesh(), stem = new Mesh(); let up = 0;
    if (S.keyStyle === 'round') { // a cap on a stem, held in a metal rim
      const r = Math.min(.12, s * .1), T = Math.min(.34, S.keyHeight * .45), n = d.flat ? 2 : 5, e = r / 2; k.rim = r;
      plate(stem, outline(s * .36, s * .36, s * .17, 2), z0, z1 - T, 0, 1, { flatFoot: true, open: true });
      plate(m, outline(k.w - 2 * r, k.h - 2 * r, Math.max(.02, R - r), n), z1 - T, z1, Math.min(b, .05), d.flat ? 1 : 3);
      loft(rim, outline(k.w, k.h, R, n), [[0, z1 - T, 0], ...roundTop(0, z1 + .05, e, d.flat ? 1 : 3), [r * .85, z1 + .05 - e * .4, HALF * 1.5], [r, z1 - .1, HALF * 2]]);
    } else plate(m, outline(k.w, k.h, R, d.flat ? 1 : 4), z0, z1, b, d.flat ? 1 : 3, { flatFoot: true, taper });
    if (S.keyStyle !== 'flat') {
      subdivide(m, Math.max(.4, s * .4)); m.p.push(...stem.p); m.n.push(...stem.n); up = dish(S, d, k, 0, 0)[0]; k.bend = (x, y) => dish(S, d, k, x, y)[0] - up;
      for (const q of [m, rim]) for (let j = 0; j < q.p.length; j++) { const p = q.p[j], v = q.n[j], f = clamp((p[2] - z0) / (z1 - z0), 0, 1), g = dish(S, d, k, p[0], p[1]), w = [v[0] - f * g[1] * v[2], v[1] - f * g[2] * v[2], v[2]], l = Math.hypot(...w) || 1; q.p[j] = [p[0], p[1], p[2] + f * g[0]]; q.n[j] = [w[0] / l, w[1] / l, w[2] / l]; }
    }
    let lift = 0; if (S.clay > 0) { const f = field([k.x, k.y, d.T], .23, 11); lift = f[2] * S.clay * .3; k.x += f[0] * S.clay * .3; k.y += f[1] * S.clay * .3; }
    const c = Math.cos(k.a), q = Math.sin(k.a); if (d.flat) for (const w of [m, rim]) flatten(w, Math.min(1, S.facets * 5));
    for (const [m_, o] of [[m, out[keyColour(S, k, i)]], [rim, out[7]]]) { for (const p of m_.p) o.p.push([k.x + p[0] * c - p[1] * q, k.y + p[0] * q + p[1] * c, p[2] + lift]); for (const v of m_.n) o.n.push([v[0] * c - v[1] * q, v[0] * q + v[1] * c, v[2]]); }
    k.z = z1 + lift + up; const edge = taper + b * .6 + (k.rim || 0); k.tw = k.w - 2 * edge; k.th = k.h - 2 * edge; tops.push(k);
  });
  if (S.stick) { const [g, h, b] = ['G', 'H', 'B'].map((l) => tops.find((k) => k.label === l)), x = (g.x + h.x) / 2, y = (g.y + b.y) / 2, r = .3; plate(out[8], outline(2 * r, 2 * r, r, d.flat ? 1 : 5, { cx: x, cy: y }), z0, g.z + .04, 0, 1, { flatFoot: true, open: true }); dome(out[8], r, .16, x, y, g.z + .04, d.flat); }
  return { parts: out.filter((m) => m.p.length), tops };
}
export function lid(S) {
  const d = sizes(S), out = [], add = (name, mat) => { const m = new Mesh(); m.name = name; m.mat = mat; out.push(m); return m; };
  const at = { cy: d.low + d.LH / 2, step: d.step }, line = outline(d.W, d.LH, S.corner, d.n, at), shell = add('lid', 'lidBack'), side = add('lidEdge', 'lidRim'), e = Math.min(S.edge, d.LT * .45);
  // the back is only the flat panel, so its colour never shows from the front; the sides and the thin line round the screen are the lid's edge
  const under = e > 0 ? roundBottom(0, -d.LT, e, d.seg) : [[0, -d.LT, 0]], even = clamp((.4 - e) / .2, 0, 1), over = e > 0 ? roundTop(0, 0, e, d.seg).map(([i, z, t], k) => [i, z, k ? mix(t, HALF, even) : t]) : [[0, 0, 0]]; // a thin edge is shaded as one flat line, so it is as bright on every side
  fan(shell, line.at(under[0][0]).flat(), -d.LT, -1); loft(side, line, [...under, ...over]); fan(side, line.at(over[over.length - 1][0]).flat(), 0, 1);
  for (const m of [shell, side]) {
    if (S.facets > 0) { subdivide(m, 7); facet(m, S.facets * .42, 8, 0); }
    if (S.clay > 0) { subdivide(m, 3); uneven(m, S.clay * .3); for (const p of m.p) p[2] = Math.min(p[2], -.004); }
  }
  const frame = add('frame', 'frame'), thin = Math.min(d.fl, d.fr, d.ft, d.fb) - d.rim, b = Math.min(S.edge * .6, d.face * .7, thin * .3), hr = d.sr, hole = outline(d.sw, d.sh, hr, d.flat ? 3 : 8, { cx: d.sx, cy: d.sy });
  const top = plate(frame, line, -.02, d.face, b, d.seg, { inset: d.rim, open: true, flatFoot: true }), hb = b * .8, sl = Math.min(S.screenSlope, thin * .75), tilt = Math.atan2(sl, d.face), H = sl > .02 ? [[-sl, d.face, tilt]] : [[-hb, d.face, HALF]];
  if (sl > .02) H.push([0, 0, tilt]); else { if (hb > .002) for (let k = d.seg - 1; k >= 0; k--) H.push([-hb * (1 - Math.cos(HALF * k / d.seg)), d.face - hb + hb * Math.sin(HALF * k / d.seg), HALF * k / d.seg]);
  H.push([0, 0, 0]); } ringFace(frame, line.at(top), hole.at(sl > .02 ? -sl : -hb), d.face); loft(frame, hole, H, true);
  if (S.clay > 0) { subdivide(frame, 3); const f = S.clay * .22; for (let i = 0; i < frame.p.length; i++) { const p = frame.p[i], w = noise(p[0] * .3, p[1] * .3, 2.5, 77) * f * .35; if (p[2] > .02) frame.p[i] = [p[0], p[1], Math.max(.02, p[2] + w * Math.min(1, p[2] / .3))]; } }
  if (S.notch) {
    const nw = Math.min(S.notchW, d.sw * .8), nh = Math.min(S.notchH, d.sh * .5), m = add('notch', 'frame');
    plate(m, outline(nw, nh + .2, Math.min(.22, nw / 2, nh / 2), d.flat ? 1 : 5, { cx: d.sx, cy: d.sy + d.sh / 2 - nh / 2 + .1 }), .013, Math.max(.02, d.face - hb * .5), 0, 1, { flatFoot: true });
  }
  if (S.latch) { const m = add('latch', 'lidRim'), w = Math.min(3.6, d.W * .2), h = Math.min(.7, Math.max(.3, d.ft * .45)); plate(m, outline(w, h, .12, d.flat ? 1 : 4, { cx: 0, cy: d.low + d.LH - h / 2 - .06 }), d.face - .01, d.face + .16, .05, d.flat ? 1 : 3, { flatFoot: true }); }
  if (S.grille === 'lid') { const m = add('lidGrille', 'hole'), u = .4, up = S.hinge === 'plain' ? .5 : 1.5, nx = clamp(Math.floor((d.fl - .5) / u) + 1, 3, 9), ny = Math.min(9, Math.floor((d.fb - .2 - up) / u) + 1); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) dome(m, .12, .006, -d.W / 2 + .6 + (i + .5) * u, d.low + up + (j + .5) * u, d.face, true); }
  if (PARTS.bezel[S.bezel] || PARTS.hinge[S.hinge] || PARTS.back[S.back]) { const names = lidNames(S, d); for (const k of ['bezel', 'hinge', 'back']) if (PARTS[k][S[k]]) fit(out, PARTS[k][S[k]], names, S, d, line); }
  if (S.arch > 0) { const y1 = d.low + d.LH, y0 = y1 - d.ft; for (const m of out) { subdivide(m, 2.0137); bulge(m, S.arch, d.W, y0 + d.ft * .1, y1 - d.ft * .45); } } // the top edge rises in the middle
  if (d.flat) for (const m of out) flatten(m, Math.min(1, S.facets * 5));
  const s = add('screen', 'screen'); fan(s, outline(d.sw + .12, d.sh + .12, hr + .06, 8, { cx: d.sx, cy: d.sy }).at(0).flat(), .012);
  const k = Math.min(d.sw / PIC, d.sh); s.uv = s.p.map((p) => [.5 + (p[0] - d.sx) / (k * PIC), .5 + (p[1] - d.sy) / k]);
  return out;
}
