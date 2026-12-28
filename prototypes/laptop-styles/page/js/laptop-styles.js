// Six live 3D styles for the Framework card's laptop, all modelled in code (no model file to download).
// mount(media, id, params) draws one in a card's art area with the site's own placement, pose, camera and hover
// values (site/js/work-devices.js), so only the style changes. Each style is a build(p) that returns a root, a lid
// and optionally: post (low resolution pass), lights and hover(h).
import * as THREE from '../vendor/three-0.170/three.module.min.js';
import { RoomEnvironment } from '../vendor/three-0.170/addons/environments/RoomEnvironment.js';
import { mergeVertices } from '../vendor/three-0.170/addons/utils/BufferGeometryUtils.js';

const V3 = THREE.Vector3, rad = THREE.MathUtils.degToRad;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// his values on the site, 15 Dec
const S = { size: 1.1, lapSize: 1.14, lapY: 12, open: 103.2, turn: -25, tip: -2.5, lean: 4.6, side: 9.4, updown: 15, lift: 1.135, grow: 14, fade: 668, cam: 17.7 };
const GREEN = '#3af146';

// ---------------------------------------------------------------- shapes
const hash = (x, y = 0, z = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, h = z - k;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h), l = (a, b, t) => a + (b - a) * t;
  return l(l(l(hash(i, j, k), hash(i + 1, j, k), u), l(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v),
    l(l(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), l(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w) * 2 - 1;
}
function rrect(w, h, r, n = 8, Ctor = THREE.Shape) { // own points, none doubled: doubled points dent the bevel
  r = Math.max(0.001, Math.min(r, w / 2 - 0.001, h / 2 - 0.001)); const P = [];
  [[1, -1, -0.5], [1, 1, 0], [-1, 1, 0.5], [-1, -1, 1]].forEach(([x, y, a]) => { for (let i = 0; i <= n; i++) { const t = (a + i / n / 2) * Math.PI; P.push(new THREE.Vector2(x * (w / 2 - r) + Math.cos(t) * r, y * (h / 2 - r) + Math.sin(t) * r)); } });
  return new Ctor(P);
}
// a rounded plate facing +z, centred: w by h, t thick, corner radius r, edge bevel b; hole [w, h, r, y] cuts a window
function plate(w, h, t, r, b, { seg = 5, curve = 8, hole } = {}) {
  b = Math.min(b, t / 2 - 0.001);
  const s = rrect(w - 2 * b, h - 2 * b, r - b, curve);
  if (hole) { const q = rrect(hole[0] + 2 * b, hole[1] + 2 * b, hole[2] + b, curve, THREE.Path); s.holes.push(q); }
  const g = new THREE.ExtrudeGeometry(s, { depth: t - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: seg, curveSegments: curve });
  g.translate(0, 0, -(t - 2 * b) / 2); return g;
}
const slab = (w, d, t, r, b, o) => plate(w, d, t, r, b, o).rotateX(-Math.PI / 2); // the same plate lying down
// one soft skin: shared corners and averaged normals
function skin(g) { g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-4); g.computeVertexNormals(); return g; }
// split every edge longer than L at its middle; neighbours split the same edge at the same point, so nothing cracks
function divide(g, L) {
  g = g.index ? g.toNonIndexed() : g; const src = g.attributes.position.array, out = [], L2 = L * L;
  const st = []; for (let i = 0; i < src.length; i += 9) st.push(Array.from(src.subarray(i, i + 9)));
  while (st.length) {
    const t = st.pop(), d = (a, b) => (t[a] - t[b]) ** 2 + (t[a + 1] - t[b + 1]) ** 2 + (t[a + 2] - t[b + 2]) ** 2;
    const e = [d(0, 3), d(3, 6), d(6, 0)], m = Math.max(...e);
    if (m <= L2) { out.push(...t); continue; }
    const k = e.indexOf(m), A = k * 3, B = ((k + 1) % 3) * 3, C = ((k + 2) % 3) * 3;
    const a = t.slice(A, A + 3), b = t.slice(B, B + 3), c = t.slice(C, C + 3), q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    st.push([...a, ...q, ...c], [...q, ...b, ...c]);
  }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); return r;
}
const each = (g, f) => { const a = g.attributes.position, v = new V3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); f(v, i); a.setXYZ(i, v.x, v.y, v.z); } return g; };
function facets(g, L, amt, seed = 0) { // irregular flat facets
  g = divide(g, L); const q = (n) => Math.round(n / 0.3); // near corners move together, so thin edges stay clean
  each(g, (v) => { const x = q(v.x), y = q(v.y), z = q(v.z); v.x += (hash(x + seed, y, z) - 0.5) * amt; v.y += (hash(y, z + seed, x) - 0.5) * amt; v.z += (hash(z, x, y + seed) - 0.5) * amt; });
  g.computeVertexNormals(); return g;
}
function handmade(g, L, amt, f = 1.7, seed = 0) { // a pressed, uneven surface
  g = skin(divide(g, L)); const n = g.attributes.normal, a = [];
  each(g, (v, i) => { const k = noise(v.x * f + seed, v.y * f, v.z * f) * amt + noise(v.x * f * 3, v.y * f * 3 + seed, v.z * f * 3) * amt * 0.3; v.x += n.getX(i) * k; v.y += n.getY(i) * k; v.z += n.getZ(i) * k; });
  g.computeVertexNormals(); return g;
}
function rbox(w, h, d, r, seg = 2) {
  const n = seg * 2 + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n).toNonIndexed(); r = Math.min(r, w / 2, h / 2, d / 2);
  const p = g.attributes.position, m = g.attributes.normal, B = new V3(w / 2 - r, h / 2 - r, d / 2 - r), half = 0.5 / n, v = new V3(), q = new V3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); q.set(v.x - Math.sign(v.x) * half, v.y - Math.sign(v.y) * half, v.z - Math.sign(v.z) * half).normalize();
    p.setXYZ(i, B.x * Math.sign(v.x) + q.x * r, B.y * Math.sign(v.y) + q.y * r, B.z * Math.sign(v.z) + q.z * r); m.setXYZ(i, q.x, q.y, q.z);
  }
  return g;
}

// ---------------------------------------------------------------- his Mondai mark, traced from laptop-screen.webp
const MARK = (() => {
  const p = new THREE.CurvePath(), v = (x, y) => new THREE.Vector2((x - 1024) / 2048, (665 - y) / 2048), c = (...a) => p.add(new THREE.CubicBezierCurve(...a));
  c(v(226, 886), v(380, 645), v(470, 484), v(594, 484)); c(v(594, 484), v(750, 484), v(860, 816), v(1024, 816));
  c(v(1024, 816), v(1188, 816), v(1298, 484), v(1454, 484)); c(v(1454, 484), v(1578, 484), v(1668, 645), v(1822, 886));
  return p;
})();
const MARK_W = 178 / 2048, MARK_PTS = MARK.getPoints(24);
const inMark = (x, y, k = 1) => MARK_PTS.some((p) => (p.x - x) ** 2 + (p.y - y) ** 2 < (MARK_W / 2 * k) ** 2); // x and y in screen widths from the centre
function ribbon(w, depth, n, b, seg = 1) { // the mark as a solid, w wide
  const L = [], R = []; for (let i = 0; i <= n; i++) { const t = i / n, p = MARK.getPoint(t), d = MARK.getTangent(t), h = MARK_W / 2; L.push(new THREE.Vector2((p.x - d.y * h) * w, (p.y + d.x * h) * w)); R.push(new THREE.Vector2((p.x + d.y * h) * w, (p.y - d.x * h) * w)); }
  return new THREE.ExtrudeGeometry(new THREE.Shape([...L, ...R.reverse()]), { depth, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: seg });
}
function screenTexture(w, h, paint, near) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (near) { t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; } return t;
}
function drawMark(g, w, h, color = '#040405') {
  g.save(); g.translate(w / 2, h / 2); g.scale(w, -w); g.lineWidth = MARK_W; g.strokeStyle = color; g.beginPath();
  MARK.getPoints(24).forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.stroke(); g.restore();
}

// ---------------------------------------------------------------- materials
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...o });
const glow = (color, k = 0.55, o = {}) => mat(color, { emissive: color, emissiveIntensity: k, roughness: 0.8, ...o });
function mesh(g, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; }
function many(g, m, list) { // list of { p: [x, y, z], s: [x, y, z], c }
  const o = new THREE.InstancedMesh(g, m, list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), C = new THREE.Color();
  list.forEach((b, i) => { o.setMatrixAt(i, M.compose(new V3(...b.p), q, new V3(...(b.s || [1, 1, 1])))); o.setColorAt(i, C.set(b.c || '#fff')); });
  o.castShadow = o.receiveShadow = true; return o;
}
const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
function lidAt(root, y, z) { const l = new THREE.Group(); l.position.set(0, y, z); l.rotation.x = -rad(S.open - 90); root.add(l); return l; }

// ================================================================ A. Soft low-poly
function lowPoly(p) {
  const root = new THREE.Group(), T = 0.22 + p.chunk * 0.3, W = 3.3, D = 2.15, H = 2.2, f = p.facets * 0.09;
  const M = (c, o) => mat(c, { flatShading: true, roughness: 0.62, ...o });
  const body = M(p.case), dark = M(mix(p.case, '#1a0f3a', 0.72)), pale = M(mix(p.case, '#ffffff', 0.5)), keyM = M('#ffffff');
  const o1 = { seg: 1, curve: 2 };
  root.add(mesh(facets(slab(W, D, T, 0.32, 0.11, o1), 0.62, f), body, 0, T / 2, 0));
  root.add(mesh(facets(slab(W - 0.42, 1.06, 0.08, 0.12, 0.03, o1), 0.6, f * 0.4, 3), dark, 0, T + 0.005, -0.4));
  const keys = [], cols = 10, rows = 4, kw = (W - 0.62) / cols, kd = 0.235;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const accent = r === 0 && c === cols - 1 ? '#f85620' : r === 2 && c === cols - 1 ? '#dcfe62' : null;
    if (r === 3 && c > 2 && c < 7) { if (c === 3) keys.push({ p: [0, T + 0.09, -0.4 + (r - 1.5) * kd], s: [kw * 3.86, 0.13, kd * 0.82], c: mix(p.case, '#ffffff', 0.35) }); continue; }
    keys.push({ p: [(c - (cols - 1) / 2) * kw, T + 0.09 + hash(r, c) * 0.02 * p.facets, -0.4 + (r - 1.5) * kd], s: [kw * 0.84, 0.13, kd * 0.82], c: accent || mix(mix(p.case, '#1a0f3a', 0.45), p.case, hash(c, r, 2) * 0.35) });
  }
  const kg = new THREE.CylinderGeometry(0.56, 0.71, 1, 4, 1).rotateY(Math.PI / 4).toNonIndexed(); kg.computeVertexNormals();
  root.add(many(kg, keyM, keys));
  root.add(mesh(facets(slab(0.98, 0.52, 0.06, 0.1, 0.025, o1), 0.5, f * 0.4, 5), pale, 0, T + 0.01, 0.56));
  root.add(mesh(new THREE.BoxGeometry(0.2, 0.05, 0.1), M('#f85620'), 1.3, T + 0.02, 0.7), mesh(new THREE.BoxGeometry(0.2, 0.05, 0.1), M('#dcfe62'), 1.3, T + 0.02, 0.86));
  const lt = 0.13 + p.chunk * 0.13, lid = lidAt(root, T + 0.04, -D / 2 + 0.1);
  lid.add(mesh(facets(plate(W - 0.06, H, lt, 0.32, 0.09, { ...o1, hole: [W - 0.5, H - 0.46, 0.1] }), 0.62, f, 9), body, 0, H / 2 + 0.06, 0));
  lid.add(mesh(facets(plate(W - 0.2, H - 0.16, 0.05, 0.25, 0.02, o1), 0.9, f * 0.5, 4), dark, 0, H / 2 + 0.06, -lt / 2 + 0.02));
  const sw = W - 0.46, sh = H - 0.42;
  lid.add(mesh(facets(new THREE.PlaneGeometry(sw, sh), 0.75, f * 0.75, 7), glow(mix(p.screen, '#000000', 0.35), 0.75, { flatShading: true }), 0, H / 2 + 0.06, -lt / 2 + 0.09));
  lid.add(mesh(facets(ribbon(sw * 0.98, 0.09, 14, 0.015), 0.5, f * 0.25, 2), M('#121016', { roughness: 0.5 }), 0, H / 2 + 0.06, -lt / 2 + 0.09));
  lid.add(mesh(facets(slab(0.62, lt + 0.08, 0.2, 0.05, 0.05, o1), 0.4, f * 0.5, 8), body, 0, H + 0.12, 0), mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6).rotateX(Math.PI / 2), M('#121016'), 0, H + 0.12, lt / 2 + 0.05));
  for (const x of [-0.95, 0.95]) root.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.5, 7).rotateZ(Math.PI / 2), pale, x, T + 0.05, -D / 2 + 0.12));
  return { root, lid, lights: { env: 0.36, key: ['#fff1e0', 2.2], rim: ['#7a7bff', 2.6] } };
}

// ================================================================ B. Soft voxel
function softVoxel(p) {
  const root = new THREE.Group(), W = 3.3, s = W / Math.round(W / p.block), nx = Math.round(W / s), nz = Math.round(2.2 / s), ny = Math.max(1, Math.round(0.3 / s)), nh = Math.round(2.2 / s);
  const r = s * 0.5 * p.round, unit = rbox(s, s, s, r, 3), m = mat('#ffffff', { roughness: 0.6 }), ms = mat('#ffffff', { roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0 });
  const tone = (a, b, c) => mix(p.case, hash(a, b, c) > 0.5 ? '#ffffff' : '#000000', hash(c, a, b) * 0.09);
  const deck = [], top = ny * s, X = (i) => (i - (nx - 1) / 2) * s, Z = (k) => (k - (nz - 1) / 2) * s;
  const kz0 = Math.round(nz * 0.14), kz1 = Math.round(nz * 0.62), kx0 = Math.max(1, Math.round(nx * 0.07));
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) {
    if (j < ny - 1 && i > 0 && i < nx - 1 && k > 0 && k < nz - 1) continue;
    deck.push({ p: [X(i), (j + 0.5) * s, Z(k)], c: tone(i, j, k) });
  }
  root.add(many(unit, m, deck));
  // keys: soft pillows two blocks wide, one bar for the space key
  const ink = mix(p.case, '#0c0c14', 0.74), kw = s * 2, cols = Math.floor((nx - 2 * kx0) / 2), rows = Math.max(2, Math.floor((kz1 - kz0) * s / 0.27)), kd = (kz1 - kz0) * s / rows;
  const kg = rbox(kw * 0.86, s * 0.95, kd * 0.84, Math.min(s * 0.42, kd * 0.4) * (0.4 + p.round * 0.6), 3), keys = [];
  const kz = (q) => Z(kz0) - s / 2 + (q + 0.5) * kd;
  for (let q = 0; q < rows; q++) for (let c = 0; c < cols; c++) {
    if (q === rows - 1 && Math.abs(c - (cols - 1) / 2) < cols * 0.24) continue;
    keys.push({ p: [(c - (cols - 1) / 2) * kw, top + s * 0.3, kz(q)], c: q === 0 && c === cols - 1 ? p.screen : mix(ink, '#ffffff', hash(q, c) * 0.07) });
  }
  root.add(many(kg, m, keys));
  const barW = [...Array(cols).keys()].filter((c) => Math.abs(c - (cols - 1) / 2) < cols * 0.24).length * kw;
  root.add(mesh(rbox(barW * 0.96, s * 0.95, kd * 0.84, s * 0.42, 4), mat(ink, { roughness: 0.6 }), 0, top + s * 0.3, kz(rows - 1)));
  root.add(mesh(rbox(1.15, s * 0.8, 0.5, s * 0.4, 4), mat(mix(p.case, '#ffffff', 0.4), { roughness: 0.55 }), 0, top + s * 0.12, 0.72));
  const lid = lidAt(root, top + s * 0.45, Z(0)), lb = [], scr = [], b = Math.max(1, Math.round(0.17 / s)), sw = (nx - 2 * b) * s;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nh; j++) {
    const inside = i >= b && i < nx - b && j >= b && j < nh - b, x = X(i), y = (j + 0.5) * s;
    if (!inside) { lb.push({ p: [x, y, 0], c: tone(i, j, 7) }); continue; }
    const has = (a, c) => inMark(X(a) / sw, ((c + 0.5) * s - nh * s / 2) / sw, 1.06), on = has(i, j) && (has(i - 1, j) || has(i + 1, j) || has(i, j + 1)); // no lone block on top of a curve
    scr.push({ p: [x, y, on ? s * 0.2 : -s * 0.22], c: on ? '#17171c' : mix(mix(p.screen, '#000000', 0.14), hash(i, j) > 0.6 ? '#ffffff' : '#06a01c', hash(j, i) * 0.2) });
  }
  lid.add(many(unit, m, lb), many(unit, ms, scr), mesh(new THREE.BoxGeometry(W - 3 * s, nh * s - 3 * s, 0.02), mat(p.case), 0, nh * s / 2, -s * 0.5));
  for (const x of [-0.85, 0.85]) root.add(mesh(rbox(0.6, s * 1.15, s * 1.15, s * 0.55, 4), mat(mix(p.case, '#ffffff', 0.28), { roughness: 0.55 }), x, top + s * 0.3, Z(0) + s * 0.15));
  return { root, lid, lights: { env: 0.55, key: ['#ffffff', 2.3], rim: ['#a9b4ff', 1.6] } };
}

// ================================================================ C. Dithered 3D
function dithered(p) {
  const root = new THREE.Group(), W = 3.3, D = 2.2, H = 2.12, T = 0.2, m = mat('#e4e4ea', { roughness: 0.55 }), k = mat('#1c1c22', { roughness: 0.6 });
  root.add(mesh(skin(slab(W, D, T, 0.24, 0.08, { seg: 6, curve: 12 })), m, 0, T / 2, 0));
  root.add(mesh(skin(slab(W - 0.4, 1.02, 0.03, 0.06, 0.01)), k, 0, T, -0.36));
  const keys = [], cols = 11, rows = 4, kw = (W - 0.52) / cols, kd = 0.235;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (r === 3 && c > 2 && c < 8) { if (c === 5) keys.push({ p: [0, T + 0.03, -0.36 + 1.5 * kd], s: [5.15, 1, 1], c: '#c9c9d4' }); continue; }
    keys.push({ p: [(c - 5) * kw, T + 0.03, -0.36 + (r - 1.5) * kd], c: '#c9c9d4' });
  }
  root.add(many(rbox(kw * 0.8, 0.07, kd * 0.76, 0.03), mat('#ffffff', { roughness: 0.55 }), keys));
  root.add(mesh(skin(slab(1.1, 0.56, 0.02, 0.07, 0.008)), mat('#b9b9c4', { roughness: 0.4 }), 0, T + 0.006, 0.66));
  const lid = lidAt(root, T + 0.02, -D / 2 + 0.05);
  lid.add(mesh(skin(plate(W, H, 0.12, 0.2, 0.05, { seg: 6, curve: 12 })), m, 0, H / 2 + 0.03, -0.02), mesh(skin(plate(W - 0.08, H - 0.08, 0.02, 0.16, 0.008)), mat('#050507', { roughness: 0.4 }), 0, H / 2 + 0.03, 0.045));
  // the screen is a wide gradient, since the dots only show where a colour fades
  const tx = screenTexture(1024, 665, (g, w, h) => {
    g.fillStyle = p.screen; g.fillRect(0, 0, w, h);
    const a = g.createRadialGradient(w * 0.16, h * 0.05, 0, w * 0.16, h * 0.05, w * 0.72); a.addColorStop(0, '#f4ffe0'); a.addColorStop(0.45, p.screen); a.addColorStop(1, p.screen + '00'); g.fillStyle = a; g.fillRect(0, 0, w, h);
    const b = g.createLinearGradient(w * 0.35, h * 0.3, w, h * 1.05); b.addColorStop(0, p.right + '00'); b.addColorStop(1, p.right); g.fillStyle = b; g.fillRect(0, 0, w, h);
    drawMark(g, w, h);
  });
  lid.add(mesh(new THREE.PlaneGeometry(W - 0.2, (W - 0.2) * 0.6), new THREE.MeshBasicMaterial({ map: tx }), 0, H / 2 + 0.04, 0.06));
  root.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, W - 0.7, 20).rotateZ(Math.PI / 2), k, 0, T, -D / 2 + 0.06));
  return { root, lid, lights: { env: 0.05, key: ['#ffffff', 0.55], rim: ['#ffffff', 0], left: [p.left, 34], right: [p.right, 40] }, post: { px: p.dot, levels: p.levels, dither: 1 } };
}

// ================================================================ D. Retro 3D
function retro(p) {
  const root = new THREE.Group(), W = 3.1, D = 2.45, T = 0.5, H = 2.1, res = Math.round(p.tex);
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = hash(i, 1) > 0.5 ? `rgba(255,250,225,${a})` : `rgba(40,30,10,${a})`; g.fillRect(Math.floor(hash(i, 2) * w), Math.floor(hash(i, 3) * h), 1, 1); } };
  const plastic = (base, detail) => { // a small worn texture, stretched big
    const t = screenTexture(res, res, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = noise(x / w * 6, y / h * 6, 3) * 0.09 + (hash(x, y) - 0.5) * 0.07; g.fillStyle = n > 0 ? `rgba(255,248,220,${n * 1.6})` : `rgba(50,40,15,${-n * 1.8})`; g.fillRect(x, y, 1, 1); }
      detail?.(g, w, h); }, true); return t; };
  const P = (map, o = {}) => { const m = new THREE.MeshLambertMaterial({ map, flatShading: true, ...o }); m.onBeforeCompile = (s) => { s.uniforms.uSnap = m.userData.snap = { value: 0 };
    s.vertexShader = 'uniform float uSnap;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n if (uSnap > 0.) { vec2 q = gl_Position.xy / gl_Position.w * uSnap; gl_Position.xy = floor(q + .5) / uSnap * gl_Position.w; }'); }; mats.push(m); return m; };
  const mats = [];
  const box = (w, h, d, x, y, z, m, bev = 0.06) => mesh(uvBox(chamfer(w, h, d, bev)), m, x, y, z);
  const caseM = P(plastic(p.case)), dkM = P(plastic(mix('#4b4a4c', p.case, 0.12)));
  root.add(box(W, T, D, 0, T / 2, 0, caseM, 0.08), box(W - 0.1, 0.06, D * 0.99, 0, 0.05, 0, dkM, 0.01));
  root.add(box(W - 0.06, 0.09, 0.62, 0, T + 0.02, -D / 2 + 0.36, dkM, 0.03)); // the grey strip behind the keys
  const vent = P(screenTexture(16, 8, (g) => { g.fillStyle = '#3a393b'; g.fillRect(0, 0, 16, 8); g.fillStyle = '#17171a'; for (let i = 1; i < 16; i += 2) g.fillRect(i, 1, 1, 6); }, true));
  root.add(mesh(new THREE.PlaneGeometry(0.7, 0.26).rotateX(-Math.PI / 2), vent, -1.0, T + 0.071, -D / 2 + 0.36));
  const led = new THREE.MeshBasicMaterial({ color: p.screen }); root.add(mesh(new THREE.BoxGeometry(0.1, 0.03, 0.05), led, 1.25, T + 0.08, -D / 2 + 0.3), mesh(new THREE.BoxGeometry(0.1, 0.03, 0.05), new THREE.MeshBasicMaterial({ color: '#f85620' }), 1.05, T + 0.08, -D / 2 + 0.3));
  const cap = P(plastic(mix(p.case, '#ffffff', 0.22))), cap2 = P(plastic(mix(p.case, '#6a6350', 0.55))), a = [], b = [], cols = 11, kw = (W - 0.36) / cols, kd = 0.27, z0 = -0.36;
  root.add(box(W - 0.24, 0.03, 1.36, 0, T + 0.01, 0.05, P(plastic('#2c2a29')), 0.01));
  for (let r = 0; r < 4; r++) for (let c = 0; c < cols; c++) {
    if (r === 3 && c > 2 && c < 8) { if (c === 3) a.push({ p: [0, T + 0.08, z0 + r * kd], s: [5.15, 1, 1] }); continue; }
    (c === 0 || c === cols - 1 || r === 0 ? b : a).push({ p: [(c - 5) * kw + (hash(r, c) - 0.5) * 0.018, T + 0.08 + hash(c, r) * 0.025, z0 + r * kd] });
  }
  const kg = uvBox(taper(kw * 0.84, 0.15, kd * 0.8, 0.78)); root.add(many(kg, cap, a), many(kg, cap2, b));
  root.add(box(0.9, 0.03, 0.36, 0, T + 0.01, 0.98, cap2, 0.01), mesh(new THREE.IcosahedronGeometry(0.15, 1), P(plastic('#4b4a4c')), 0, T + 0.05, 0.96));
  const lid = lidAt(root, T + 0.05, -D / 2 + 0.12), lt = 0.24;
  lid.add(box(W, H, lt, 0, H / 2 + 0.05, -0.06, caseM, 0.07), box(W - 0.14, H - 0.14, 0.06, 0, H / 2 + 0.05, lt / 2 - 0.05, dkM, 0.02));
  const sw = W - 0.62, sh = sw * 0.62, tw = Math.max(16, Math.round(res * 0.75)), th = Math.round(tw * 0.62);
  const tx = screenTexture(tw, th, (g, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const on = inMark((x + 0.5) / w - 0.5, (h / 2 - y - 0.5) / w); g.fillStyle = on ? '#0a120a' : mix(p.screen, '#0b4a12', (y % 2 ? 0.2 : 0) + smooth(0.35, 0.75, Math.hypot(x / w - 0.42, y / h - 0.4)) * 0.4); g.fillRect(x, y, 1, 1); } }, true);
  const sm = P(tx, { emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0.75 });
  lid.add(mesh(new THREE.PlaneGeometry(sw, sh, 4, 3), sm, 0.06, H / 2 + 0.1, lt / 2 + 0.03));
  lid.add(box(0.12, 0.5, 0.04, -W / 2 + 0.19, H / 2 + 0.35, lt / 2, cap2, 0.01), box(0.3, 0.05, 0.03, 0.95, 0.2, lt / 2 + 0.01, cap, 0.01));
  for (const x of [-1.1, 1.1]) root.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 6).rotateZ(Math.PI / 2), dkM, x, T + 0.06, -D / 2 + 0.12));
  return { root, lid, lights: { env: 0, amb: 1.15, key: ['#fff3d6', 2.7], rim: ['#8fa4ff', 1.1] }, post: { px: p.pixel, levels: 32, dither: 0.7 }, resize: (w) => mats.forEach((m) => { if (m.userData.snap) m.userData.snap.value = w / 2 / (1 + p.wobble * 5) * (p.wobble > 0 ? 1 : 0); }) };
}
function chamfer(w, h, d, b) { const g = divide(plate(w, h, d, b, b, { seg: 1, curve: 1 }), 1.1); g.computeVertexNormals(); return g; }
function taper(w, h, d, k) { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); each(g, (v) => { if (v.y > 0) { v.x *= k; v.z *= k; } }); g.computeVertexNormals(); return g; }
function uvBox(g) { // flat mapping per face, one texture tile about 1.6 units wide
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const a = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], m = a.indexOf(Math.max(...a)); uv[i * 2] = (m === 0 ? p.getZ(i) : p.getX(i)) / 3.3 + 0.5; uv[i * 2 + 1] = (m === 1 ? p.getZ(i) : p.getY(i)) / 3.3 + 0.5; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}

// ================================================================ E. Grainy clay render
function clay(p) {
  const root = new THREE.Group(), f = p.puff, W = 3.1, D = 2.1, T = 0.34 + f * 0.3, H = 2.15, hand = 0.026;
  const C = (c, k = 1) => { // matte clay: grain in the colour and in the surface
    const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.92, sheen: 0.5, sheenRoughness: 0.7, sheenColor: new THREE.Color(mix(c, '#ffffff', 0.6)) });
    m.onBeforeCompile = (s) => { s.uniforms.uG = { value: p.grain * k };
      s.vertexShader = 'varying vec3 vO;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vO = position;');
      s.fragmentShader = 'varying vec3 vO; uniform float uG;\nfloat h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\n' + s.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\n vec3 gc = floor(vO * 62.), gd = floor(vO * 26.); float g1 = h3(gc) - .5, g2 = h3(gd + 9.) - .5; diffuseColor.rgb *= 1. + uG * (g1 * .5 + g2 * .16); vec3 sp = vO * 30.; diffuseColor.rgb *= 1. - .4 * step(1. - uG * .05, h3(floor(sp) + 31.)) * smoothstep(.42, .25, length(fract(sp) - .5));')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(normal + uG * .42 * (vec3(h3(gc + 3.), h3(gc + 5.), h3(gc + 7.)) - .5));'); };
    return m; };
  const body = C(p.case), edge = 0.1 + f * 0.16, O = { seg: 7, curve: 12 };
  root.add(mesh(handmade(slab(W, D, T, 0.5, Math.min(edge, T / 2 - 0.01), O), 0.17, hand), body, 0, T / 2, 0));
  const keyM = C(p.keys), kw = 0.4, r = Math.min(0.15, 0.06 + f * 0.09);
  for (let q = 0; q < 2; q++) for (let c = 0; c < 6; c++) {
    const g = handmade(rbox(kw * 0.9, 0.2 + f * 0.06, 0.36, r, 4), 0.12, 0.012, 3, q * 7 + c), o = mesh(g, keyM, (c - 2.5) * kw * 1.04, T + 0.05, -0.42 + q * 0.4);
    o.rotation.y = (hash(q, c) - 0.5) * 0.09; root.add(o);
  }
  root.add(mesh(handmade(slab(0.98, 0.42, 0.18, 0.2, 0.085, O), 0.14, 0.012, 2, 4), C('#f0a9ad'), 0, T + 0.02, 0.5));
  const lid = lidAt(root, T - 0.02, -D / 2 + 0.24), lt = 0.24 + f * 0.2, e = Math.min(lt / 2 - 0.01, 0.07 + f * 0.08), rim = 0.3 + f * 0.05;
  lid.add(mesh(handmade(plate(W - 0.04, H, lt, 0.46, e, { ...O, hole: [W - rim * 2, H - rim * 2, 0.2] }), 0.15, hand, 1.7, 5), body, 0, H / 2 + 0.05, 0));
  lid.add(mesh(handmade(plate(W - 0.3, H - 0.26, 0.12, 0.34, 0.05, O), 0.3, 0.01, 1.5, 2), body, 0, H / 2 + 0.05, -lt / 2 + 0.1));
  const sw = W - rim * 1.8, sh = H - rim * 1.8, z = -lt / 2 + 0.2;
  lid.add(mesh(handmade(plate(sw, sh, 0.14, 0.24, 0.06, O), 0.16, 0.014, 2, 11), C(mix(p.screen, '#0a8a20', 0.12), 0.8), 0, H / 2 + 0.05, z));
  // the mark is a rolled coil pressed on by hand
  const P3 = MARK.getPoints(7).map((q) => new V3(q.x * sw * 0.94, q.y * sw * 0.94, 0)), path = new THREE.CatmullRomCurve3(P3), tr = MARK_W * sw * 0.5;
  const coil = new THREE.Group(), cm = C('#26222b'); coil.add(mesh(handmade(new THREE.TubeGeometry(path, 64, tr, 14), 0.2, 0.016, 3, 6), cm));
  for (const q of [P3[0], P3[P3.length - 1]]) coil.add(mesh(new THREE.SphereGeometry(tr * 1.005, 16, 12), cm, q.x, q.y, 0));
  coil.scale.z = 0.72; coil.position.set(0, H / 2 + 0.05, z + 0.1); lid.add(coil);
  return { root, lid, lights: { env: 0.34, key: ['#fff4e6', 2.3], rim: ['#ffd3e6', 1.2], soft: 7 } };
}

// ================================================================ F. Hybrid voxel
function hybrid(p) {
  const root = new THREE.Group(), W = 3.3, D = 2.2, T = 0.26, H = 2.2, s = p.block, B = p.broken;
  const tint = (x, y) => mix(p.case, p.fade, smooth(-0.9, 0.95, x / W * 1.7 + y * 0.35));
  const shade = (g, y0 = 0) => { const a = g.attributes.position, c = new Float32Array(a.count * 3), C = new THREE.Color(); for (let i = 0; i < a.count; i++) { C.set(tint(a.getX(i), y0 + a.getY(i) / H)); C.toArray(c, i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
  // a smooth shell with whole cells cut out of it: the cut cells come back as blocks, stepped and drifting
  const loose = [];
  function shell(g, m, u, v, w, h, corner, parent, put) {
    const nu = Math.ceil(w / s), nv = Math.ceil(h / s), data = new Uint8Array(nu * nv * 4), list = [];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = (i + 0.5) * s - w / 2, b = (j + 0.5) * s - h / 2, dist = Math.hypot((a / w - corner[0]) * 1.25, b / h - corner[1]), k = B * 0.72 - dist + (hash(i, j, corner[0]) - 0.5) * 0.2;
      if (k > 0 && B > 0 && Math.abs(a) < w / 2 - s * 0.2 && Math.abs(b) < h / 2 - s * 0.2) { data[(j * nu + i) * 4] = 255; list.push({ a, b, k: Math.min(1, k / (B * 0.6 + 0.001)), i, j }); }
    }
    const t = new THREE.DataTexture(data, nu, nv); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true;
    m.side = THREE.DoubleSide; m.onBeforeCompile = (o) => { o.uniforms.uCut = { value: t }; o.uniforms.uDim = { value: new THREE.Vector4(w, h, nu * s, nv * s) };
      o.vertexShader = 'varying vec3 vO;\n' + o.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vO = position;');
      o.fragmentShader = 'varying vec3 vO; uniform sampler2D uCut; uniform vec4 uDim;\n' + o.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n vec2 cu = (vec2(vO.${u}, vO.${v}) + uDim.xy * .5) / uDim.zw; if (cu.x > 0. && cu.y > 0. && texture2D(uCut, cu).r > .5) discard;`); };
    m.customProgramCacheKey = () => 'cut' + u + v;
    parent.add(mesh(shade(g), m)); put(list);
  }
  const base = new THREE.Group(); base.position.y = T / 2; root.add(base);
  const VM = () => mat('#ffffff', { vertexColors: true, roughness: 0.42, metalness: 0.1 }), unit = rbox(1, 1, 1, 0.06, 1), blockM = mat('#ffffff', { roughness: 0.45 });
  const add = (parent, items) => { if (!items.length) return; const o = many(unit, blockM, items); parent.add(o); loose.push({ o, items }); };
  const pop = ['#f85620', '#dcfe62', '#dd57fd'];
  shell(skin(divide(slab(W, D, T, 0.2, 0.07), 0.35)), VM(), 'x', 'z', W, D, [-0.5, 0.5], base, (L) => add(base, L.map((c) => {
    const lift = Math.floor(c.k * 3 * hash(c.i, c.j, 5)) * s * 0.5, out = c.k ** 2 * hash(c.j, c.i, 2);
    return { p: [c.a, lift, c.b], s: [s * 0.97, T * (1 - c.k * 0.35), s * 0.97], c: hash(c.i, c.j, 8) > 0.9 ? pop[Math.floor(hash(c.j, c.i, 3) * 3)] : mix(tint(c.a, 0), '#ffffff', hash(c.i, c.j, 1) * 0.14), out: [-out * 0.55, out * 0.3 * hash(c.i, 4), out * 0.5], shrink: out };
  })));
  root.add(mesh(skin(slab(W - 0.36, 1.12, 0.03, 0.06, 0.01)), mat('#0b1522', { roughness: 0.5 }), 0, T, -0.34));
  const keys = [], cols = 13, rows = 5, kw = (W - 0.44) / cols, kd = 0.212;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (r === 4 && c > 3 && c < 9) { if (c === 6) keys.push({ p: [0, T + 0.055, -0.34 + 2 * kd], s: [kw * 4.8, 0.1, kd * 0.82], c: p.accent }); continue; }
    const hot = noise(c * 0.35, r * 0.7, 4) + (hash(c, r) - 0.5) * 0.7, lift = Math.round(hash(r, c, 6) * 3) * 0.022;
    keys.push({ p: [(c - 6) * kw, T + 0.05 + lift / 2, -0.34 + (r - 2) * kd], s: [kw * 0.84, 0.1 + lift, kd * 0.82], c: hot > 0.05 ? mix(p.accent, '#ffd166', hash(c, r, 3) * 0.45) : mix('#2a6f86', p.case, hash(c, r, 2) * 0.8) });
  }
  root.add(many(unit, mat('#ffffff', { roughness: 0.5 }), keys));
  root.add(mesh(rbox(1.0, 0.04, 0.5, 0.02, 1), mat(mix(p.case, '#ffffff', 0.35), { roughness: 0.35 }), 0.1, T + 0.01, 0.7));
  const lid = lidAt(root, T + 0.03, -D / 2 + 0.06), lg = new THREE.Group(); lg.position.set(0, H / 2 + 0.03, 0); lid.add(lg);
  shell(skin(divide(plate(W, H, 0.14, 0.18, 0.05), 0.35)), VM(), 'x', 'y', W, H, [0.5, 0.5], lg, (L) => add(lg, L.map((c) => {
    const out = c.k ** 2 * hash(c.j, c.i, 2), step = Math.floor(hash(c.i, c.j, 5) * 3) * 0.05;
    return { p: [c.a, c.b, step - 0.02], s: [s * 0.97, s * 0.97, 0.14 + step], c: hash(c.i, c.j, 8) > 0.88 ? pop[Math.floor(hash(c.j, c.i, 3) * 3)] : mix(tint(c.a, 0.5), '#ffffff', hash(c.i, c.j, 1) * 0.14), out: [out * 0.6, out * 0.55, out * 0.35 * hash(c.i, 4)], shrink: out };
  })));
  // the screen: every pixel is a small block, the mark stands proud
  const sw = W - 0.36, n = Math.max(12, Math.round(sw / (s * 0.72))), u = sw / n, m = Math.round((H - 0.34) / u), px = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const x = (i + 0.5) * u - sw / 2, y = (j + 0.5) * u - m * u / 2, on = inMark(x / sw, y / sw, 1.05);
    if (B > 0 && B * 0.72 - Math.hypot((x / W - 0.5) * 1.25, y / H - 0.5) > 0.0) continue;
    const st = Math.floor(hash(i, j, 9) * 3) * 0.018, near = !on && inMark(x / sw, y / sw, 1.9);
    px.push({ p: [x, y, 0.07 + (on ? 0.07 : st / 2)], s: [u * 0.95, u * 0.95, on ? 0.14 : 0.04 + st], c: on ? '#0b0b12' : near ? mix(p.screen, '#04561a', 0.35) : mix(p.screen, hash(j, i) > 0.8 ? '#e9ffd0' : '#07a324', hash(i, j) * 0.32) });
  }
  const pm = mat('#ffffff', { roughness: 0.5 }); lg.add(many(unit, pm, px), mesh(new THREE.BoxGeometry(sw - s * 2, m * u - s * 2, 0.02), mat('#07120b'), 0, 0, -0.02));
  root.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, W - 0.9, 16).rotateZ(Math.PI / 2), mat(mix(p.fade, '#0b1522', 0.5)), 0, T + 0.02, -D / 2 + 0.06));
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), a = new V3(), b = new V3();
  // at rest the loose blocks drift off; hovered, they lock back into the laptop
  const hover = (h) => { for (const { o, items } of loose) { items.forEach((it, i) => { const k = 1 - h; a.set(it.p[0] + it.out[0] * k, it.p[1] + it.out[1] * k, it.p[2] + it.out[2] * k); b.set(...it.s).multiplyScalar(1 - it.shrink * 0.5 * k); o.setMatrixAt(i, M.compose(a, q, b)); }); o.instanceMatrix.needsUpdate = true; o.boundingSphere = null; } };
  return { root, lid, hover, lights: { env: 0.5, key: ['#ffffff', 2.5], rim: ['#5a5af4', 3] } };
}

// ---------------------------------------------------------------- the set
const col = (k, name, v) => ({ k, name, type: 'color', v });
const num = (k, name, v, min, max, step, ends) => ({ k, name, v, min, max, step, ends });
export const STYLES = [
  { id: 'low-poly', letter: 'A', name: 'Soft low-poly', build: lowPoly, what: 'Chunky shapes cut into flat facets, with softened corners.', memo: 'The mark is a solid cut shape standing off the screen.',
    controls: [col('case', 'Case', '#c77df2'), col('screen', 'Screen', GREEN), num('facets', 'Facets', 0.6, 0, 1, 0.05, 'smooth to rough cut'), num('chunk', 'Chunkiness', 0.45, 0, 1, 0.05, 'thin to thick')] },
  { id: 'soft-voxel', letter: 'B', name: 'Soft voxel', build: softVoxel, what: 'Built from rounded blocks, like pixels made of soft plastic.', memo: 'The mark is made of blocks that stand out from the screen.',
    controls: [col('case', 'Case', '#9a9cb0'), col('screen', 'Screen', GREEN), num('block', 'Block size', 0.13, 0.08, 0.24, 0.01, 'fine to coarse'), num('round', 'Roundness', 0.65, 0.1, 1, 0.05, 'boxy to beads')] },
  { id: 'dithered', letter: 'C', name: 'Dithered 3D', build: dithered, what: 'A smooth laptop whose light and colour break into dots.', memo: 'The light is pixelated and the shape stays smooth.',
    controls: [col('left', 'Left light', '#dd57fd'), col('right', 'Right light', '#5a5af4'), col('screen', 'Screen', GREEN), num('dot', 'Dot size', 2, 1, 5, 0.25, 'fine to coarse'), num('levels', 'Colour steps', 4, 2, 8, 1, 'few to many')] },
  { id: 'retro', letter: 'D', name: 'Retro 3D', build: retro, what: 'An early console game model: worn, tiny textures on a thick 90s laptop.', memo: 'It jitters as it turns, the way old game models did.',
    controls: [col('case', 'Case', '#cbbf98'), col('screen', 'Screen', GREEN), num('tex', 'Texture size', 64, 12, 128, 4, 'blocky to clear'), num('pixel', 'Pixel size', 1.5, 1, 4, 0.25, 'fine to coarse'), num('wobble', 'Jitter', 0.35, 0, 1, 0.05, 'steady to loose')] },
  { id: 'clay', letter: 'E', name: 'Grainy clay render', build: clay, what: 'Puffy, hand pressed clay with visible grain, shaped like a toy.', memo: 'The mark is a rolled coil of clay pressed onto the screen.',
    controls: [col('case', 'Case', '#f0d9b5'), col('keys', 'Keys', '#a9cbe0'), col('screen', 'Screen', GREEN), num('grain', 'Grain', 0.55, 0, 1, 0.05, 'smooth to gritty'), num('puff', 'Puffiness', 0.6, 0, 1, 0.05, 'flat to plump')] },
  { id: 'hybrid', letter: 'F', name: 'Hybrid voxel', build: hybrid, what: 'A smooth laptop that breaks into stepped blocks at two corners.', memo: 'On hover the loose blocks lock back into place.',
    controls: [col('case', 'Case, left', '#4fe3c1'), col('fade', 'Case, right', '#3f6df0'), col('accent', 'Keys', '#f88a3a'), col('screen', 'Screen', GREEN), num('block', 'Block size', 0.13, 0.08, 0.24, 0.01, 'fine to coarse'), num('broken', 'Broken up', 0.5, 0, 1, 0.05, 'whole to scattered')] },
];
export const defaults = (id) => Object.fromEntries(STYLES.find((s) => s.id === id).controls.map((c) => [c.k, c.v]));

// ---------------------------------------------------------------- low resolution pass: pixels, colour steps, ordered dots
const POST = {
  vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `varying vec2 vU; uniform sampler2D t; uniform vec2 res; uniform float levels, dith;
    float b2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); } float b4(vec2 a){ return b2(.5 * a) * .25 + b2(a); } float b8(vec2 a){ return b4(.5 * a) * .25 + b2(a); }
    void main(){ vec2 c = floor(vU * res); vec4 s = texture2D(t, (c + .5) / res); if (s.a < .5) discard;
      vec3 x = s.rgb / s.a; x = x / (1. + max(0., max(x.r, max(x.g, x.b)) - .9)); x = pow(clamp(x, 0., 1.), vec3(1. / 2.2)); x = max(vec3(0.), x - .05 * dith) / (1. - .05 * dith);
      float n = levels - 1.; x = floor(x * n + mix(.5, b8(c), dith)) / n; gl_FragColor = vec4(x, 1.); }`,
};
const bezier = (x1, y1, x2, y2) => { const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t; return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x; for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; } return f(y1, y2, t); }; };
const EASE = bezier(0.25, 1, 0.5, 1);

export function mount(media, id, params) {
  const style = STYLES.find((s) => s.id === id);
  media.classList.add('has-device');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute('aria-hidden', 'true'); media.prepend(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100), pivot = new THREE.Group(); scene.add(pivot);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  const L = { key: new THREE.DirectionalLight(), rim: new THREE.DirectionalLight(), amb: new THREE.AmbientLight('#ffffff', 0), left: new THREE.PointLight('#fff', 0, 0, 1.6), right: new THREE.PointLight('#fff', 0, 0, 1.6) };
  L.key.position.set(-2.6, 5.2, 4.2); L.rim.position.set(4, 2.4, -2.5); L.left.position.set(-3.4, 1.6, 2.6); L.right.position.set(3.4, 0.8, 2.4); Object.values(L).forEach((l) => scene.add(l));
  L.key.castShadow = true; L.key.shadow.mapSize.set(2048, 2048); L.key.shadow.bias = -0.0006; L.key.shadow.normalBias = 0.018; const sc = L.key.shadow.camera; sc.left = sc.bottom = -3; sc.right = sc.top = 3; sc.near = 1; sc.far = 13;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...POST, uniforms: { t: { value: null }, res: { value: new THREE.Vector2() }, levels: { value: 4 }, dith: { value: 1 } }, depthTest: false })), qs = new THREE.Scene(), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad);
  const d = { id, h: 0, target: 0, w: 0, hgt: 0, look: [0, 0], raf: 0, params: { ...defaults(id), ...params } };
  let model, pts, rt;

  function build() {
    if (model) { pivot.remove(model.root); model.root.traverse((o) => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); }
    model = style.build(d.params); const l = model.lights;
    scene.environmentIntensity = l.env; L.amb.intensity = l.amb || 0; L.key.color.set(l.key[0]); L.key.intensity = l.key[1]; L.rim.color.set(l.rim[0]); L.rim.intensity = l.rim[1]; L.key.shadow.radius = l.soft || 3;
    for (const k of ['left', 'right']) { L[k].color.set(l[k]?.[0] || '#fff'); L[k].intensity = l[k]?.[1] || 0; }
    pivot.quaternion.identity(); pivot.scale.setScalar(1); pivot.add(model.root); model.root.position.set(0, 0, 0); model.hover?.(1); pivot.updateMatrixWorld(true);
    const c = new THREE.Box3().setFromObject(model.root).getCenter(new V3()); model.root.position.copy(c).negate(); pivot.updateMatrixWorld(true);
    // measured on the whole laptop, so blocks that drift off never change its size or place
    const out = [], v = new V3(), M = new THREE.Matrix4();
    model.root.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.attributes.position;
      if (o.isInstancedMesh) { const b = new THREE.Box3().setFromBufferAttribute(a); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); M.premultiply(o.matrixWorld); for (let q = 0; q < 8; q++) { v.set(q & 1 ? b.max.x : b.min.x, q & 2 ? b.max.y : b.min.y, q & 4 ? b.max.z : b.min.z).applyMatrix4(M); out.push(v.x, v.y, v.z); } } }
      else for (let i = 0; i < a.count; i += a.count > 3000 ? 3 : 1) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); out.push(v.x, v.y, v.z); } });
    pts = new Float32Array(out); model.hover?.(d.h);
  }
  const qr = new THREE.Quaternion(), qh = new THREE.Quaternion(), qa = new THREE.Quaternion(), eu = new THREE.Euler(), vp = new THREE.Matrix4(), pv = new V3();
  const AX = new V3(1, 0, 0), AY = new V3(0, 1, 0), AZ = new V3(0, 0, 1);
  function rest() { qr.setFromAxisAngle(AY, rad(S.turn)); qr.premultiply(qa.setFromAxisAngle(AX, rad(S.tip))); qr.premultiply(qa.setFromAxisAngle(AZ, rad(S.lean))); }
  function extents(q, k) {
    camera.zoom = 1; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const e = { x0: 9, x1: -9, y0: 9, y1: -9 };
    for (let i = 0; i < pts.length; i += 3) { pv.set(pts[i], pts[i + 1], pts[i + 2]).applyQuaternion(q).multiplyScalar(k).applyMatrix4(vp); if (pv.x < e.x0) e.x0 = pv.x; if (pv.x > e.x1) e.x1 = pv.x; if (pv.y < e.y0) e.y0 = pv.y; if (pv.y > e.y1) e.y1 = pv.y; }
    return e;
  }
  function layout() {
    const ph = media.querySelector('.wg-card__ph'), pr = ph.getBoundingClientRect(), mr = media.getBoundingClientRect(), side = parseFloat(getComputedStyle(ph).width), a = rad(S.cam), dist = 9.6;
    camera.aspect = d.w / d.hgt; camera.position.set(0, Math.sin(a) * dist, Math.cos(a) * dist); camera.lookAt(0, 0, 0);
    rest(); const e = extents(qr, 1), wpx = (e.x1 - e.x0) / 2 * d.w, hpx = (e.y1 - e.y0) / 2 * d.hgt, bottom = (pr.top + pr.bottom) / 2 - mr.top + side / 2 - S.lapY;
    d.zoom = Math.min(side * S.size * S.lapSize / Math.max(wpx, hpx), (bottom - 4) / hpx, d.w / wpx);
    d.cx = (e.x0 + e.x1) / 2; d.ax = ((pr.left + pr.right) / 2 - mr.left) / d.w * 2 - 1; d.by = 1 - bottom / d.hgt * 2;
  }
  function draw() {
    if (!d.w) return; const h = d.h, k = 1 + (S.lift - 1) * h; rest();
    qh.setFromEuler(eu.set(rad(d.look[1]), rad(h * S.side + d.look[0]), 0)); pivot.quaternion.copy(qr).premultiply(qh); pivot.scale.setScalar(k);
    const e = extents(pivot.quaternion, k), e1 = extents(pivot.quaternion, 1), grow = ((e.y1 - e.y0) - (e1.y1 - e1.y0)) * S.grow / 100;
    camera.zoom = d.zoom; camera.updateProjectionMatrix(); const m = camera.projectionMatrix.elements; m[8] -= d.ax - d.zoom * d.cx; m[9] -= d.by - d.zoom * (e.y0 + grow);
    if (model.post) {
      const px = Math.max(1 / renderer.getPixelRatio(), model.post.px * Math.max(0.6, d.w / 400)), w = Math.round(d.w / px), hh = Math.round(d.hgt / px);
      if (!rt || rt.width !== w || rt.height !== hh) { rt?.dispose(); rt = new THREE.WebGLRenderTarget(w, hh, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); }
      model.resize?.(w); const u = quad.material.uniforms; u.t.value = rt.texture; u.res.value.set(w, hh); u.levels.value = model.post.levels; u.dith.value = model.post.dither;
      renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.clear(); renderer.render(qs, qc);
    } else renderer.render(scene, camera);
    d.draws = (d.draws || 0) + 1;
  }
  function size() { const r = media.getBoundingClientRect(); if (!r.width || !r.height) return; if (r.width !== d.w || r.height !== d.hgt) { d.w = r.width; d.hgt = r.height; renderer.setSize(d.w, d.hgt, false); } layout(); draw(); }
  const step = () => { d.raf = 0; const m = d.move; if (m) { const t = Math.min(1, (performance.now() - m.t0) / S.fade), e = EASE(t); d.h = m.h + (d.target - m.h) * e; if (m.look) d.look = m.look.map((v) => v * (1 - e)); if (t >= 1) d.move = null; model.hover?.(d.h); } draw(); if (d.move) kick(); };
  const kick = () => { if (!d.raf) d.raf = requestAnimationFrame(step); };
  build(); size(); const ro = new ResizeObserver(size); ro.observe(media); document.fonts?.ready.then(size);
  return Object.assign(d, {
    hover(on) { if (still) return; d.target = on ? 1 : 0; d.move = { t0: performance.now(), h: d.h, look: d.look }; kick(); },
    turn(x, y) { d.look = [Math.max(-70, Math.min(70, x)), Math.max(-12, Math.min(40, y))]; if (d.move) d.move.look = null; kick(); },
    release() { d.move = { t0: performance.now(), h: d.h, look: d.look }; kick(); },
    set(p) { d.params = { ...d.params, ...p }; clearTimeout(d.t); d.t = setTimeout(() => { build(); layout(); draw(); }, 16); },
    dispose() { ro.disconnect(); cancelAnimationFrame(d.raf); rt?.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); },
  });
}
