// Three other ways to draw F's screen and broken corner. Same card, pose, camera, lights and hover as the site.
import { STYLES, THREE, V3, rad, S, GREEN, hash, smooth, noise, plate, slab, skin, rbox, ribbon, inMark, MARK_W, mat, mesh, many, mix, lidAt } from './lib.js';

const W = 3.3, D = 2.2, H = 2.2, CASE = '#4fe3c1', FADE = '#3f6df0', INK = '#0b0b12';
const col = (h) => new THREE.Color(h), lerp = (a, b, t) => a + (b - a) * t;
// one colour field for the whole case: a block asks where it is, never who it is
const caseAt = (() => { const a = col('#6ff0c4'), b = col('#46c6d8'), c = col('#3f6df0'), o = new THREE.Color(); return (x, y) => { const t = smooth(-0.9, 0.95, x / W * 1.7 + y * 0.35); return t < 0.5 ? o.copy(a).lerp(b, t * 2) : o.copy(b).lerp(c, t * 2 - 1); }; })();
// the screen in three flat tones laid out as large shapes, yellow in the light and teal in the shade
const TONES = ['#a9f75a', '#3af146', '#12c95a'].map(col);
const toneAt = (x, y) => { const v = (x / W) * 0.9 - (y / H - 0.5) * 0.8 + noise(x * 0.9, y * 0.9, 2) * 0.10; return v < -0.34 ? 0 : v < 0.2 ? 1 : 2; };

// ------------------------------------------------ shared: colours with a glow, and pieces that lift off together
function skinMat(o = {}) {
  const m = mat('#ffffff', { vertexColors: true, roughness: 0.5, ...o }); m.userData.k = { value: 0 };
  m.onBeforeCompile = (s) => { s.uniforms.uK = m.userData.k;
    s.vertexShader = 'attribute float glow; attribute vec4 off; attribute vec3 mid; uniform float uK; varying float vG;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vG = glow; vec3 transformed = mid + (position - mid) * (1. - off.w * uK) + off.xyz * uK;');
    s.fragmentShader = 'varying float vG;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor * vG;'); };
  return m;
}
function depthMat(k) { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { s.uniforms.uK = k; s.vertexShader = 'attribute vec4 off; attribute vec3 mid; uniform float uK;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = mid + (position - mid) * (1. - off.w * uK) + off.xyz * uK;'); }; return m; }
function geo(o) { const g = new THREE.BufferGeometry(), n = o.p.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3));
  g.setAttribute('glow', new THREE.Float32BufferAttribute(o.g || new Array(n).fill(0), 1)); g.setAttribute('off', new THREE.Float32BufferAttribute(o.off || new Array(n * 4).fill(0), 4)); g.setAttribute('mid', new THREE.Float32BufferAttribute(o.mid || new Array(n * 3).fill(0), 3)); if (o.i) g.setIndex(o.i); return g; }

// ------------------------------------------------ 1. Carved: one voxel volume, only its outside faces drawn
// solid(i,j,k) says what is filled; paint(x,y,z,i,j,k,face) gives [colour, glow]; piece(i,j,k) gives a loose piece or null
const FACES = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
function carve(n, s, org, solid, paint, piece) {
  const o = { p: [], n: [], c: [], g: [], off: [], mid: [], i: [] }, at = (q) => q[0] >= 0 && q[1] >= 0 && q[2] >= 0 && q[0] < n[0] && q[1] < n[1] && q[2] < n[2] && solid(q[0], q[1], q[2]);
  const SH = [0.5, 0.7, 0.86, 1];
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++) {
    if (!solid(i, j, k)) continue; const me = piece?.(i, j, k) || null;
    for (const [ax, sg] of FACES) {
      const q = [i, j, k]; q[ax] += sg; const nb = at(q); if (nb && (piece?.(...q) || null) === me) continue; // same body: no wall between them
      const u = (ax + 1) % 3, v = (ax + 2) % 3, base = o.p.length / 3, ao = [];
      for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        const P = [i, j, k]; P[ax] += sg > 0 ? 1 : 0; P[u] += a; P[v] += b; const w = P.map((t, d) => org[d] + t * s);
        const e1 = [...q], e2 = [...q], e3 = [...q]; e1[u] += a ? 1 : -1; e2[v] += b ? 1 : -1; e3[u] += a ? 1 : -1; e3[v] += b ? 1 : -1;
        const x = at(e1), y = at(e2), A = nb ? 3 : x && y ? 0 : 3 - (x + y + at(e3)); ao.push(A);
        const [c, gl] = paint(w[0], w[1], w[2], i, j, k, [ax, sg]); o.p.push(...w); o.n.push(ax === 0 ? sg : 0, ax === 1 ? sg : 0, ax === 2 ? sg : 0); o.c.push(c.r * SH[A], c.g * SH[A], c.b * SH[A]); o.g.push(gl);
        o.off.push(...(me ? me.off : [0, 0, 0, 0])); o.mid.push(...(me ? me.mid : [0, 0, 0]));
      }
      const t = ao[0] + ao[2] > ao[1] + ao[3] ? [0, 1, 2, 0, 2, 3] : [1, 2, 3, 1, 3, 0]; if (sg < 0) t.reverse(); o.i.push(...t.map((z) => base + z)); // turn the split so the shade stays even
    }
  }
  return geo(o);
}
function carved() {
  const root = new THREE.Group(), s = 0.055, nx = 60, nz = 40, ny = 5, K = [];
  const corner = (i, j, a, b, r) => { const x = Math.max(r - i, i - (a - 1 - r), 0), y = Math.max(r - j, j - (b - 1 - r), 0); return x * x + y * y <= (r + 0.4) ** 2; };
  const dark = col('#16324a'), pad = col('#7fe9d6'), kA = col('#3aa6b4'), kB = col('#2f59b8'), tmp = new THREE.Color();
  // keyboard: raised three block pads cut from the same volume as the deck
  const key = (i, k) => { const a = i - 4, b = k - 5; if (a < 0 || b < 0 || a >= 52 || b >= 20) return 0; const r = Math.floor(b / 4), c = Math.floor(a / 4); if (b % 4 === 3) return 0; if (r === 4 && c > 3 && c < 9) return a === 35 ? 0 : 2; return a % 4 === 3 ? 0 : 1; };
  const well = (i, k) => i >= 3 && i < 57 && k >= 4 && k < 25;
  const base = carve([nx, ny, nz], s, [-W / 2, 0, -D / 2], (i, j, k) => corner(i, k, nx, nz, 3) && (j < 4 ? !(j === 3 && well(i, k) && !key(i, k)) : false),
    (x, y, z, i, j, k, f) => { const w = well(i, k), q = key(i, k); if (w && j === 3 && q) return [tmp.copy(q === 2 ? pad : kA).lerp(kB, q === 2 ? 0 : smooth(-1.4, 1.5, x)), 0]; if (w && j === 2 && f[0] === 1 && f[1] > 0) return [dark, 0]; if (f[0] === 1 && f[1] > 0 && k > 27 && k < 37 && i > 20 && i < 40) return [tmp.copy(caseAt(x, 0)).lerp(col('#ffffff'), 0.22), 0]; return [caseAt(x, 0), 0]; });
  const bm = skinMat(); root.add(mesh(base, bm));
  const lid = lidAt(root, 4 * s + 0.02, -D / 2 + 0.07), N = [60, 40, 4];
  // the broken corner: one slow field decides what comes away, and it comes away in clusters of joined blocks, never one by one
  const field = (i, j) => { const x = i / 60 - 1, y = j / 40 - 1; return 0.36 - Math.hypot(x * 1.15, y * 0.85) + noise(i * 0.11, j * 0.11, 7) * 0.08; };
  const seeds = []; for (let a = 0; a < 60; a += 6) for (let b = 0; b < 40; b += 6) { const i = a + hash(a, b) * 5, j = b + hash(b, a, 3) * 5, f = field(i, j); if (f > 0) { seeds.push([i, j, f]); if (f > 0.22) seeds.push([i + 2.6, j - 1.8, f + 0.03]); } }
  const pieces = seeds.map(([i, j, f], n) => { const t = Math.min(1, f / 0.34), d = t ** 1.7, r = hash(n, 4); const ex = Math.max(0, i / 60 - 0.72), ey = Math.max(0, j / 40 - 0.62); return { off: [0.03 + ex * 1.5 * (0.8 + r * 0.4) * d + ex * 0.25, 0.04 + ey * 1.15 * (0.8 + hash(n, 9) * 0.4) * d + ey * 0.22, d * (r - 0.4) * 0.35, 0], mid: [0, 0, 0], n }; }), cell = new Map();
  const piece = (i, j) => { const id = i * 100 + j; if (cell.has(id)) return cell.get(id); let m = null; if (field(i, j) > 0.02 && seeds.length) { let bd = 1e9; seeds.forEach((q, n) => { const e = Math.max(Math.abs(q[0] - i), Math.abs(q[1] - j)) + 0.35 * Math.min(Math.abs(q[0] - i), Math.abs(q[1] - j)); if (e < bd) { bd = e; m = pieces[n]; } }); } cell.set(id, m); return m; };
  const isScreen = (i, j) => i >= 3 && i < 57 && j >= 3 && j < 37, on = (i, j) => isScreen(i, j) && inMark(((i + 0.5) - 30) / 54, ((j + 0.5) - 20) / 54, 1.05), glowC = col(INK);
  const make = (pc) => carve(N, s, [-W / 2, 0, -2 * s], (i, j, k) => corner(i, j, 60, 40, 3) && (k < 2 || (k === 2 && (!isScreen(i, j) || on(i, j)))),
    (x, y, z, i, j, k, f) => { if (on(i, j) && k >= 2) return [glowC, 0]; if (isScreen(i, j) && k === 1 && f[0] === 2 && f[1] > 0) return [TONES[toneAt(-W / 2 + (Math.floor(i / 2) * 2 + 1) * s, (Math.floor(j / 2) * 2 + 1) * s)], 0.42]; return [caseAt(x, y / H * 0.5), 0]; }, pc), g = make(piece), whole = make(null); // closed, it is one body with no walls inside
  const lm = skinMat({ shadowSide: THREE.FrontSide }), l = mesh(g, lm); l.customDepthMaterial = depthMat(lm.userData.k); lid.add(l);
  root.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, W - 0.9, 16).rotateZ(Math.PI / 2), mat('#23528f'), 0, 4 * s, -D / 2 + 0.06));
  return { root, lid, hover: (h) => { lm.userData.k.value = 1 - h; l.geometry = h > 0.985 ? whole : g; }, unit: s, lights: { env: 0.5, key: ['#fff6e8', 2.4], rim: ['#5a5af4', 2.4] } };
}

// ------------------------------------------------ 2. Drawn: a smooth model drawn as a small picture with a fixed set of colours
const RAMPS = [ // dark to light, each turning in hue as it lightens
  ['#1b1d5c', '#28469f', '#2f86c0', '#4fd0c4', '#b4f7cf'], // case, left
  ['#1a1650', '#2a2f9a', '#3f62e0', '#5f9df5', '#aee0ff'], // case, right
  ['#0c6b52', '#10a552', '#3af146', '#9bf655', '#e6ff9c'], // screen
  ['#07070d', '#0b0b12', '#0b0b12', '#1b1b2c', '#33335a'], // mark and dark parts
  ['#121a44', '#1f3f7a', '#2f7f9c', '#58c6b8', '#c9fbe0'], // keys
];
const rampTex = (() => { const d = new Uint8Array(5 * RAMPS.length * 4); RAMPS.forEach((r, y) => r.forEach((h, x) => { const n = parseInt(h.slice(1), 16); d.set([n >> 16, (n >> 8) & 255, n & 255, 255], (y * 5 + x) * 4); })); const t = new THREE.DataTexture(d, 5, RAMPS.length); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const BAYER = 'float b2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); } float b4(vec2 a){ return b2(.5 * a) * .25 + b2(a); }\n';
function drawn(p) {
  const root = new THREE.Group(), T = 0.2, U = { uK: { value: 0 }, uOrg: { value: new THREE.Vector2() } }, white = mat('#ffffff', { roughness: 1 }), all = []; let ghost;
  // the corner thins out pixel by pixel on the picture's own grid; on hover it fills back in
  const cut = (s) => { s.uniforms.uK = U.uK; s.uniforms.uOrg = U.uOrg; s.vertexShader = 'varying vec3 vO;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vO = position;');
    s.fragmentShader = 'varying vec3 vO; uniform float uK; uniform vec2 uOrg;\n' + BAYER + 'float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + 1.), f.x), f.y); }\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n CUT'); };
  const field = 'float f = length((vO.xy - vec2(1.65, 1.1)) * vec2(1., 1.05)) + (vn(vO.xy * 3.2) - .5) * .55;';
  const part = (g, id, o = {}) => { const m = mesh(g, white, ...(o.at || [0, 0, 0])), wrap = (M, c) => { if (!c) return M; M.onBeforeCompile = (s) => { cut(s); s.fragmentShader = s.fragmentShader.replace('CUT', c); }; M.customProgramCacheKey = () => c + M.type; return M; };
    m.userData = { id: wrap(new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB((id + 0.5) / 8, o.flat ?? 0, o.fade ? 1 : 0), side: o.side || 0 }), o.cut), lit: wrap(mat('#ffffff', { roughness: 1, side: o.side || 0 }), o.cut), nor: wrap(new THREE.MeshNormalMaterial({ side: o.side || 0 }), o.cut) }; m.material = m.userData.lit; if (o.ghost) { m.castShadow = m.receiveShadow = false; m.scale.setScalar(1e-4); ghost = m; } all.push(m); return m; };
  const body = `${field} if (f < uK * (.42 + .85 * b4(gl_FragCoord.xy - uOrg))) discard;`;
  const dust = `${field} float inside = step(max(vO.x - 1.62, vO.y - 1.07), 0.); vec2 q = floor((gl_FragCoord.xy - uOrg) / 2.); if (inside > .5 || uK < .02 || f > .95 * uK || vn(q * .42) * .62 + b4(q) * .2 + hh(q) * .18 < .47 + f * .36) discard;`;
  root.add(part(skin(slab(W, D, T, 0.2, 0.07, { seg: 4, curve: 8 })), 0, { at: [0, T / 2, 0], fade: 1 }), part(new THREE.PlaneGeometry(W - 0.4, 1.12).rotateX(-Math.PI / 2), 3, { at: [0, T + 0.004, -0.34], flat: 0.22 }));
  const kw = (W - 0.5) / 11, kd = 0.265; for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) { if (r === 3 && c > 2 && c < 8) { if (c === 5) root.add(part(new THREE.BoxGeometry(kw * 4.7, 0.05, kd * 0.66), 4, { at: [0, T + 0.03, -0.34 + 1.5 * kd] })); continue; } root.add(part(new THREE.BoxGeometry(kw * 0.7, 0.05, kd * 0.66), 4, { at: [(c - 5) * kw, T + 0.03, -0.34 + (r - 1.5) * kd] })); }
  root.add(part(new THREE.PlaneGeometry(1.05, 0.46).rotateX(-Math.PI / 2), 4, { at: [0, T + 0.004, 0.66], flat: 0.7 }));
  const lid = lidAt(root, T + 0.02, -D / 2 + 0.06), y = H / 2 + 0.03, two = THREE.DoubleSide;
  lid.add(part(skin(plate(W, H, 0.12, 0.18, 0.045, { seg: 4, curve: 8 })), 0, { at: [0, y, 0], fade: 1, cut: body, side: two }), part(new THREE.PlaneGeometry(W - 0.34, H - 0.34), 2, { at: [0, y, 0.07], flat: -1, cut: body }));
  lid.add(part(ribbon(W - 0.34, 0.001, 40, 0), 3, { at: [0, y, 0.075], flat: 0.3, cut: body, side: two }), part(new THREE.PlaneGeometry(5, 4), 0, { at: [0, y, 0.01], fade: 1, flat: 0.78, cut: dust, side: two, ghost: 1 }));
  const NF = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, transparent: true, uniforms: { a: { value: null }, l: { value: null }, n: { value: null }, z: { value: null }, pal: { value: rampTex }, res: { value: new THREE.Vector2() }, org: U.uOrg },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 vU; uniform sampler2D a, l, n, z, pal; uniform vec2 res, org; ${BAYER}
      vec4 A(vec2 p){ return texture2D(a, (p + .5) / res); } float Z(vec2 p){ return A(p).a < .5 ? 1. : texture2D(z, (p + .5) / res).r; } vec3 N(vec2 p){ return texture2D(n, (p + .5) / res).xyz * 2. - 1.; }
      void main(){ vec2 c = floor(vU * res); vec4 s = A(c); if (s.a < .5) discard; float id = floor(s.r * 8.), fl = s.g;
        vec3 L = texture2D(l, (c + .5) / res).rgb; float v = clamp(pow(dot(L, vec3(.3, .55, .15)), .8) * .72, 0., 1.), d = b4(c - org) - .5;
        vec2 o = (c - org) / res.y;
        float wd = 0.; if (id > 1.5 && id < 2.5) { v = clamp(.66 - o.x * .62 + o.y * .8, .3, .84); wd = .1; }          // the screen lights itself: one slow fade
        else if (fl > .01) v = fl;
        float x = v * 5., e = fract(x); float st = floor(x); if (fl < .01 && wd > 0.) { if (e > 1. - wd && d > .5 - (e - 1. + wd) * .5 / wd) st += 1.; else if (e < wd && d < -.5 + (wd - e) * .5 / wd) st -= 1.; } // dots only where two tones meet
        if (s.b > .5) { float t = o.x * 1.7 + o.y * .3 + .12; if (t + d * .16 > 0.) id = 1.; }
        // edges: lit from upper left, so those rims lighten and the lower right ones darken; no black line all round
        float z0 = Z(c), up = Z(c + vec2(0, 1)) - z0, dn = Z(c - vec2(0, 1)) - z0, lf = Z(c - vec2(1, 0)) - z0, rt = Z(c + vec2(1, 0)) - z0, th = .0009;
        if (fl < .01) { if (id < 1.5) { if (dn > th || rt > th) st -= 1.; else if (up > th || lf > th) st += 1.; else { vec3 n0 = N(c); if (dot(n0, N(c - vec2(0, 1))) < .75 && n0.y > .35) st += 1.; } } }
        gl_FragColor = vec4(texture2D(pal, vec2((clamp(st, 0., 4.) + .5) / 5., (id + .5) / ${RAMPS.length}.)).rgb, 1.); }` })), qs = new THREE.Scene(), qc = new THREE.Camera(), pv = new V3(); quad.frustumCulled = false; qs.add(quad);
  let A, L, N;
  const render = (r, scene, camera, d) => {
    ghost.scale.setScalar(1); ghost.updateMatrixWorld(); // the dust never counts towards the laptop's size
    const cv = r.domElement, k = Math.max(1, Math.round((p.px || 2) * r.getPixelRatio() * Math.max(0.75, d.w / 400))), w = Math.ceil(cv.width / k), h = Math.ceil(cv.height / k); // whole device pixels only
    if (!A || A.width !== w || A.height !== h) { [A, L, N].forEach((t) => t?.dispose()); A = new THREE.WebGLRenderTarget(w, h, NF); A.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); L = new THREE.WebGLRenderTarget(w, h, { ...NF, type: THREE.HalfFloatType }); N = new THREE.WebGLRenderTarget(w, h, { ...NF, type: THREE.HalfFloatType }); }
    pv.set(0, 0, 0).applyMatrix4(d.pivot.matrixWorld).project(camera); U.uOrg.value.set(Math.round((pv.x + 1) / 2 * w), Math.round((pv.y + 1) / 2 * h)); // the dots travel with the laptop
    const tone = r.toneMapping; r.toneMapping = THREE.NoToneMapping; const shadows = r.shadowMap.autoUpdate;
    for (const [t, key] of [[L, 'lit'], [A, 'id'], [N, 'nor']]) { all.forEach((m) => { m.material = m.userData[key]; }); r.setRenderTarget(t); r.clear(); r.render(scene, camera); r.shadowMap.autoUpdate = false; }
    r.shadowMap.autoUpdate = shadows; all.forEach((m) => { m.material = m.userData.lit; }); const u = quad.material.uniforms; u.a.value = A.texture; u.l.value = L.texture; u.n.value = N.texture; u.z.value = A.depthTexture; u.res.value.set(w, h);
    r.setRenderTarget(null); r.clear(); r.setViewport(0, 0, w * k / r.getPixelRatio(), h * k / r.getPixelRatio()); r.render(qs, qc); r.setViewport(0, 0, cv.width / r.getPixelRatio(), cv.height / r.getPixelRatio()); r.toneMapping = tone; d.art = { k, w, h };
  };
  return { root, lid, render, hover: (h) => { U.uK.value = 1 - h; }, lights: { env: 0.16, key: ['#ffffff', 2.1], rim: ['#ffffff', 0.5] } };
}

// ------------------------------------------------ 3. Melted: the same blocks, blurred together and given one skin (surface nets)
function melt(n, s, org, fill, paint, blur) { // fill: Float32Array of 0..1; paint: per sample [r, g, b, glow]
  const [X, Y, Z] = n, id = (i, j, k) => i + X * (j + Y * k); let F = fill;
  const pass = (F, st, len, R) => { const O = new Float32Array(F.length), N = X * Y * Z; for (let q = 0; q < N; q++) { const c = Math.floor(q / st) % len; let v = 0; for (let r = -R; r <= R; r++) { const t = c + r; if (t >= 0 && t < len) v += F[q + r * st]; } O[q] = v / (2 * R + 1); } return O; };
  for (let b = 0; b < 2; b++) { F = pass(F, 1, X, blur); F = pass(F, X, Y, blur); F = pass(F, X * Y, Z, 1); }
  const o = { p: [], n: [], c: [], g: [], i: [] }, V = new Int32Array(X * Y * Z).fill(-1), E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], L = 0.5, v = new Float32Array(8);
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { v[q] = F[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (v[q] > L) m |= 1 << q; } if (!m || m === 255) continue;
    let a = 0, b = 0, c = 0, t = 0; for (const [p, q] of E) { if ((m >> p & 1) === (m >> q & 1)) continue; const w = (L - v[p]) / (v[q] - v[p]); a += (p & 1) + ((q & 1) - (p & 1)) * w; b += (p >> 1 & 1) + ((q >> 1 & 1) - (p >> 1 & 1)) * w; c += (p >> 2) + ((q >> 2) - (p >> 2)) * w; t++; }
    a /= t; b /= t; c /= t; const gx = (v[1] + v[3] + v[5] + v[7]) - (v[0] + v[2] + v[4] + v[6]), gy = (v[2] + v[3] + v[6] + v[7]) - (v[0] + v[1] + v[4] + v[5]), gz = (v[4] + v[5] + v[6] + v[7]) - (v[0] + v[1] + v[2] + v[3]), l = Math.hypot(gx, gy, gz) || 1;
    const x = org[0] + (i + a) * s, y = org[1] + (j + b) * s, z = org[2] + (k + c) * s, C = paint(x, y, z, -gz / l); V[id(i, j, k)] = o.p.length / 3; o.p.push(x, y, z); o.n.push(-gx / l, -gy / l, -gz / l); o.c.push(C[0], C[1], C[2]); o.g.push(C[3]);
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? o.i.push(a, b, c, a, c, d) : o.i.push(a, c, b, a, d, c); };
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) { const h = F[id(i, j, k)] > L;
    if (h !== F[id(i + 1, j, k)] > L) quad(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], h);
    if (h !== F[id(i, j + 1, k)] > L) quad(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], h);
    if (h !== F[id(i, j, k + 1)] > L) quad(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], h); }
  return geo(o);
}
function melted() {
  const root = new THREE.Group(), T = 0.28, B = 0.165, nb = 20, mb = 13, hh = mb * B + 0.06; // blocks about as large as F's
  const shade = (g, f) => { const a = g.attributes.position, c = []; for (let i = 0; i < a.count; i++) { const q = f(a.getX(i)); c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; };
  const gloss = (o) => mat('#ffffff', { vertexColors: true, roughness: 0.36, ...o });
  root.add(mesh(shade(skin(slab(W, D, T, 0.34, 0.13, { seg: 8, curve: 14 })), (x) => caseAt(x, 0)), gloss(), 0, T / 2, 0));
  const kw = 0.29, keys = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) { if (r === 3 && c > 2 && c < 7) continue; keys.push({ p: [(c - 4.5) * kw, T + 0.03, -0.72 + r * 0.265], c: '#' + new THREE.Color('#38b6b8').lerp(col('#3550c4'), c / 9).getHexString() }); }
  root.add(mesh(skin(slab(W - 0.32, 1.16, 0.05, 0.16, 0.02, { seg: 3, curve: 8 })), mat('#173a63', { roughness: 0.5 }), 0, T - 0.012, -0.32), many(rbox(kw * 0.9, 0.12, 0.235, 0.058, 4), mat('#ffffff', { roughness: 0.4 }), keys), mesh(rbox(kw * 3.9, 0.12, 0.235, 0.058, 4), mat('#86f0d2', { roughness: 0.4 }), 0, T + 0.03, -0.72 + 3 * 0.265));
  root.add(mesh(skin(slab(1.0, 0.42, 0.04, 0.12, 0.018, { seg: 3, curve: 8 })), mat('#8fe9e0', { roughness: 0.35 }), 0, T - 0.005, 0.68));
  const lid = lidAt(root, T + 0.03, -D / 2 + 0.12), s = B / 6, n = [140, 104, 22], org = [-W / 2 - 4 * s, -4 * s, -8 * s];
  const blocks = []; for (let i = 0; i < nb; i++) for (let j = 0; j < mb; j++) { const x = (i + 0.5) / nb - 1, y = (j + 0.5) / mb - 1, k = 0.42 - Math.hypot(x * 1.15, y * 0.95) + noise(i * 0.3, j * 0.3, 5) * 0.09; if (k > 0) blocks.push({ i, j, t: Math.min(1, k / 0.38) }); }
  const loose = new Set(blocks.map((b) => b.i + ':' + b.j)), cache = [], STEPS = 10, inner = (x, y) => Math.max(Math.abs(x) - (W / 2 - 0.2), Math.abs(y - hh / 2) - (hh / 2 - 0.2)); // below 0 is screen
  const inkC = col('#0e1018'), out = [0, 0, 0, 0];
  const onMark = (x, y) => inMark(x / (W - 0.36), (y - hh / 2) / (W - 0.36), 1.0);
  const ink = (x, y) => { let v = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) v += onMark(x + a * 0.016, y + b * 0.016); return smooth(0.3, 0.7, v / 25); };
  const paint = (x, y, z, nz) => { let c, g = 0; const q = inner(x, y); if (q < 0 && z > 0.0 && nz > 0.2) { const k = ink(x, y); { const t = smooth(-0.8, 0.8, x / W * 1.1 - (y / hh - 0.5) * 0.9); c = new THREE.Color().copy(TONES[0]).lerp(TONES[1], Math.min(1, t * 2)).lerp(TONES[2], Math.max(0, t * 2 - 1)); g = 0.36 * (1 - k); c.lerp(inkC, k); } } else c = caseAt(x, y / hh * 0.5); out[0] = c.r; out[1] = c.g; out[2] = c.b; out[3] = g; return out; };
  function frame(q) { if (cache[q]) return cache[q]; const k = 1 - q / STEPS, F = new Float32Array(n[0] * n[1] * n[2]);
    const box = (x0, x1, y0, y1, z0, z1) => { const r = (a, o, m) => Math.max(0, Math.min(m, Math.round((a - o) / s))); for (let c = r(z0, org[2], n[2]); c < r(z1, org[2], n[2]); c++) for (let b = r(y0, org[1], n[1]); b < r(y1, org[1], n[1]); b++) for (let a = r(x0, org[0], n[0]); a < r(x1, org[0], n[0]); a++) F[a + n[0] * (b + n[1] * c)] = 1; };
    for (let i = 0; i < nb; i++) for (let j = 0; j < mb; j++) { if (loose.has(i + ':' + j)) continue; box(-W / 2 + i * B, -W / 2 + (i + 1) * B, j * B, (j + 1) * B, -0.1, 0.06); }
    for (const b of blocks) { const d = b.t ** 1.35 * k, r = hash(b.i, b.j), z = d * (0.20 * r - 0.04), h = B / 2 * (1 - 0.42 * d), cx = -W / 2 + (b.i + 0.5) * B + d * (0.26 + r * 0.2), cy = (b.j + 0.5) * B + d * (0.3 + hash(b.j, b.i) * 0.2); box(cx - h, cx + h, cy - h, cy + h, z - 0.1, z + 0.06); }
    // frame lip and mark stand proud of the screen
    for (let c = 0; c < n[2]; c++) { const z = org[2] + (c + 0.5) * s; if (z < 0.05 || z > 0.125) continue; for (let b = 0; b < n[1]; b++) for (let a = 0; a < n[0]; a++) { const x = org[0] + a * s, y = org[1] + b * s, e = a + n[0] * (b + n[1] * c), below = F[a + n[0] * (b + n[1] * 7)]; if (below && ((inner(x, y) > 0 && z < 0.1) || (inner(x, y) < 0 && onMark(x, y)))) F[e] = 1; } }
    return cache[q] = melt(n, s, org, F, paint, 2); }
  const lm = skinMat({ roughness: 0.36 }), l = mesh(frame(STEPS), lm); lid.add(l);
  root.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, W - 0.9, 20).rotateZ(Math.PI / 2), mat('#2a5fb0', { roughness: 0.4 }), 0, T + 0.02, -D / 2 + 0.1));
  return { root, lid, hover: (h) => { l.geometry = frame(Math.round(h * STEPS)); }, unit: B, lights: { env: 0.6, key: ['#fff6e8', 2.3], rim: ['#7a7bff', 2.6] } };
}

export const NEW = [
  { id: 'carved', name: 'Carved', build: carved }, { id: 'drawn', name: 'Drawn', build: drawn }, { id: 'melted', name: 'Melted', build: melted },
];
NEW.forEach((v) => STYLES.push({ ...v, letter: '', what: '', memo: '', controls: [] }));
