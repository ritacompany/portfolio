// The laptop on the Framework card, whole: what shape it has, what it is made of, how glossy it is, its colors, its light and what it reflects.
// The shape is drawn by the laptop designer's own code; this puts the finish on it. For a page that turns the laptop as the works section does:
//
//   import { dress, put, LAPTOP } from '…/device-editor/look/laptop.js';
//   stats.dressed = dress(L, LAPTOP, { renderer: renderer(), draw: () => { drawnAs = ''; kick(); } });   // right after the laptop is made
//   put(window.__work, { ...LAPTOP, lidGloss: .5 });     // any time after: the model is only built again when its shape changed
//
// What a Send back holds under `laptop.settings` goes in as it is. Every setting and where it came from: laptop-settings.js and ../README.md.
import * as THREE from 'three';
import { TILE } from '../../laptop-designer/src/settings.js';
import { LAPTOP, MATERIALS, PARTS as MADE, clean, laptopOf, shapeKey, at } from './laptop-settings.js';
export * from './laptop-settings.js';

// the parts, and which of the laptop's own materials each one is
const PARTS = { lid: ['lidBack'], base: ['case', 'deck'], edges: ['sides', 'lidRim'], keys: ['keys', 'keysMod', 'keysTop', 'keysSpace', 'accent1', 'accent2', 'accent3'], pad: ['pad'], frame: ['frame'] };
const AS_IS = .2; // on the scale this works with, 20 percent is the shine the laptop came with. Under it goes to fully matte, over it to a mirror
const PATS = ['', 'brushed', 'grain', 'leather', 'carbon', 'velvet'];

// ---- the reflections come from a room of their own, so another room never changes the colours or the light on the matte parts. Automatic: what is
// as dull as today reflects today's room. That one is bright all round, which turns a shiny black case gray, so what is glossier sees a dark room with bars of light
const RADIANCE = (() => { const c = THREE.ShaderChunk.envmap_physical_pars_fragment, at = c.indexOf('vec3 getIBLRadiance'), a = c.slice(0, at); let b = c.slice(at); const n = b.length; b = b.replace('envMapRotation * reflectVec', 'uRoomTurn * reflectVec').replace('textureCubeUV( envMap, ', 'textureCubeUV( uRoomMap, ').replace('return envMapColor.rgb * envMapIntensity', 'if (uRoomAuto > 0.) envMapColor = mix(envMapColor, textureCubeUV( uGlints, uRoomTurn * reflectVec, roughness ), uRoomAuto * (1. - smoothstep(.15, .52, roughness)));\n\t\t\treturn envMapColor.rgb * uRoomK'); if (at < 0 || b.length === n || !b.includes('uRoomMap') || !b.includes('uRoomK') || !b.includes('uRoomTurn')) throw new Error('three changed how it reads a room, so look at look/laptop.js again'); return 'uniform sampler2D uRoomMap, uGlints; uniform float uRoomAuto; uniform mat3 uRoomTurn; uniform float uRoomK;\n' + a + b; })();
const PARS = `
uniform float uRef, uGain, uCoatMir; uniform int uKind; uniform float uAmt, uSz; vec3 lkN = vec3(0.); vec4 lkAt = vec4(0.);
float lkH(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float lkV(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(lkH(i), lkH(i + vec2(1, 0)), f.x), mix(lkH(i + vec2(0, 1)), lkH(i + vec2(1, 1)), f.x), f.y); }
float lkF(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * lkV(p); p = p * 2.03 + 17.; a *= .5; } return s; }
// grain that is always about as fine as the picture can show, near by and far away
float lkG(vec2 q, float w, float most) { float l = clamp(log2(1. / max(w * 1.7, 1e-4)), -2., log2(most)), a = floor(l), k = exp2(a); return mix(lkV(q * k + 3.7), lkV(q * k * 2. + 3.7), l - a) - .5; }
// x: height, y: how much darker and deeper, z: lighter or darker, w: rougher. w is how much of the pattern one pixel covers: the smaller the laptop, the stronger the pattern
vec4 lkPattern(vec2 q, float w) {
  q /= uSz; w /= uSz; float s1 = smoothstep(.09, .34, w);
  if (uKind == 1) { float f1 = clamp(1.5 - w * 5., 0., 1.), f2 = clamp(1.5 - w * 1.4, 0., 1.), n = (lkV(vec2(q.x * 15., q.y * .035)) - .5) * clamp(1.5 - w * 10., 0., 1.) + .8 * (lkV(vec2(q.x * 6. + 5., q.y * .02)) - .5) * f1 + mix(.5, 1., s1) * (lkV(vec2(q.x * 1.1 + 9., q.y * .012)) - .5) * f2; return vec4(n * .01, 0., n * mix(.8, 1.9, s1), n * .45); }
  if (uKind == 2) { float n = lkG(q, w * 1.25, 6.) + .6 * lkG(q + 21., w * .8, 9.); return vec4(n * .16, 0., n * mix(.6, 1.3, s1), 0.); }
  if (uKind == 3) { q /= 1.9; vec2 i = floor(q), f = fract(q); float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), o = vec2(lkH(i + g), lkH(i + g + 71.)) * .85, r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } float e = smoothstep(0., .28, sqrt(b) - sqrt(a)), k = clamp(1.6 - w * .7, 0., 1.); return vec4(e * .34 * k, 0., (e - .8) * .9 * k, (1. - e) * .3 * k); }
  if (uKind == 4) { q /= 2.4; vec2 i = floor(q), f = fract(q) - .5; bool up = mod(i.x + i.y, 4.) < 2.; float t = up ? f.x : f.y, k = clamp(1.8 - w * .8, 0., 1.), b = 1. - 4. * t * t; return vec4(b * .1 * k, (up ? 0. : .8) * k, (up ? .9 : -.2) * k + (b - .6) * .5 * k, 0.); }
  if (uKind == 5) { float n = lkG(vec2(q.x, q.y * .55), w, 8.), m = smoothstep(.3, .68, lkF(vec2(q.x * .05 + q.y * .018, q.y * .02) + 1.5 * lkV(q * .026 + 4.) + 2.)) - .45; return vec4(n * .02, 0., n * mix(.5, .9, s1) + m * mix(.8, 1.4, s1), 0.); }
  return vec4(0.);
}
void lkHere() { if (uKind == 0) return; vec3 n = abs(normalize(vO)), p = vP * 2.9; vec2 q = n.z > .72 ? p.yx : n.x > n.y ? p.zy : p.zx, dx = dFdx(q), dy = dFdy(q); if (dot(dx, dx) > 25. || dot(dy, dy) > 25.) { dx = vec2(0.); dy = vec2(0.); }
  float w = max(length(dx), length(dy)); lkAt = lkPattern(q, w); lkN = vec3((lkPattern(q + dx, w).x - lkAt.x) * uAmt * .345, (lkPattern(q + dy, w).x - lkAt.x) * uAmt * .345, 1.); }
`;
const EDITS = [
  ['#include <envmap_physical_pars_fragment>', RADIANCE],
  ['#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>\n' + PARS],
  // a nearly black case has nothing to make lighter, so a pattern on it adds a little light of its own
  ['#include <color_fragment>', '#include <color_fragment>\nlkHere(); if (uKind > 0) { float top = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)); diffuseColor.rgb *= max(0., 1. + lkAt.z * uAmt) * (1. - lkAt.y * uAmt); diffuseColor.rgb += max(0., lkAt.z + .25) * uAmt * pow(1. - min(top, 1.), 3.) * mix(vec3(.03), diffuseColor.rgb / max(top, .004) * .05, smoothstep(.004, .05, top)); }'],
  ['#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (uKind > 0) roughnessFactor = clamp(roughnessFactor + lkAt.w * uAmt, .02, 1.);'],
  ['#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (uKind > 0 && lkN.z > .5) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection; normal = normalize(abs(det) * normal - sign(det) * (lkN.x * r1 + lkN.y * r2)); }\nif (uKind == 5) { float off = 1. - abs(dot(normal, normalize(vViewPosition))); diffuseColor.rgb *= mix(1., .8 + 2. * pow(off, 1.3), uAmt); }'],
  ['#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectSpecular *= uRef; reflectedLight.directSpecular *= uRef;\n#ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect *= uRef; clearcoatSpecularDirect *= uRef;\n#endif'],
  // the lit screen seen in the glossy layer, sharp, over the softer one the case has of itself
  ['#include <opaque_fragment>', `
#ifdef USE_CLEARCOAT
if (uCoatMir > 0.) { vec3 V = normalize(vViewPosition), N = clearcoatNormal, R = reflect(-V, N), o = (uTo * vec4(-vViewPosition, 1.)).xyz, d = mat3(uTo) * R; float t = -o.z / min(d.z, -1e-4);
  if (o.z > 0. && d.z < 0.) { vec2 h = o.xy + d.xy * t - uRect.xy; float soft = material.clearcoatRoughness * material.clearcoatRoughness * t * .85 + .03; vec2 e = smoothstep(vec2(-soft), vec2(soft), uRect.zw * .5 - abs(h)); float F = .04 + .96 * pow(1. - clamp(dot(N, V), 0., 1.), 5.), on = e.x * e.y;
    outgoingLight += (textureLod(uScreen, .5 + h * uUv, log2(max(1., soft * 2. * uUv.x * 2048.))).rgb * F * uCoatMir - clearcoatSpecularIndirect * min(1., uCoatMir)) * material.clearcoat * on; } }
#endif
#include <opaque_fragment>`],
];

// ---- the rooms: width, height, place, brightness, colour and slant of their lights. The same ones the phone has, with the glints added and the window lower, where a lid catches it
const ROOM = {
  // bars all round, so a lid that turns catches one after the other. The two behind lie on the base beside the screen, the low one draws the front edge
  sweep: [.035, [...[[8, 1.7, 4.6, 16], [64, .7, 8, 10], [298, .9, 7, -12], [163, .75, 7, 6], [197, .75, 7, -6], [128, 1.4, 3, 12], [238, 1.4, 3, -12]].map(([a, w, k, slant]) => [w, 24, 9 * Math.sin(a * Math.PI / 180), 0, 9 * Math.cos(a * Math.PI / 180), k, '#ffffff', slant]), [6, 1.6, -1, 8, 1.5, 2.6, '#ffffff', 24], [17, 1.3, 0, -1.3, 9.4, 3]]],
  studio: [.07, [[4, 7, -7, 1, 2, 5], [4, 7, 7, 1, 1, 2.6], [9, 3, 0, 8, 0, 4.2], [4.6, 16, -3.4, .5, 9, 1.7, '#ffffff', 24]]],
  strips: [.06, [[.45, 13, -6, 0, 5, 12], [.45, 13, 6, 0, 5, 12], [.4, 13, 0, 0, -8, 10], [10, .5, 0, 7, 0, 10], [.35, 16, -1.1, 0, 9, 4, '#ffffff', 22], [.15, 16, .1, 0, 9, 4, '#ffffff', 22]]],
  window: [.09, [[2.6, 3.4, -7, 3.6, 3.4, 8], [2.6, 3.4, -7, 0, 3.4, 8], [2.6, 3.4, -7, 3.6, .4, 8], [2.6, 3.4, -7, 0, .4, 8], [8, 5, 6, -1, -6, 1.6], [2, 2.6, -1.7, -1.5, 9, 4, '#ffffff', 8], [2, 2.6, .5, -1.8, 9, 4, '#ffffff', 8], [2, 2.6, -1.3, -4.3, 9, 4, '#ffffff', 8], [2, 2.6, .9, -4.6, 9, 4, '#ffffff', 8]]],
  sunset: [.12, [[20, 3, 0, -1, 8, 9, '#ff7a2e'], [20, 3, 0, 2, 8, 5, '#ff4d8b'], [20, 5, 0, 7, 5, 3, '#6b4dff'], [20, 3, 0, -1, -8, 6, '#ff9c4a'], [4, 12, -9, 2, 0, 4, '#ff5a6e'], [4, 12, 9, 2, 0, 3, '#5a6bff'], [9, 2.2, -1, 1.2, 9, 3.4, '#ff8a4a', 14], [9, 1.6, -1, -.9, 9, 2.2, '#ff4d8b', 14]]],
  neon: [.07, [[2.2, 12, -7, 0, 2, 9, '#ff2bd6'], [2.2, 12, 7, 0, 2, 12, '#2b6bff'], [10, 2, 0, 8, 0, 5, '#b06cff'], [3, 9, -5, 0, -7, 7, '#2b6bff'], [3, 9, 5, 0, -7, 7, '#ff2bd6'], [1.6, 16, -1.9, 0, 9, 4.5, '#ff2bd6', 20], [1.6, 16, 1.9, 0, 9, 5, '#2b6bff', 20]]],
};
const rad = THREE.MathUtils.degToRad, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function buildRoom(renderer, id) {
  const [dim, boxes] = ROOM[id], s = new THREE.Scene(), made = [], add = (g, m) => { made.push(g, m); const o = new THREE.Mesh(g, m); s.add(o); return o; };
  add(new THREE.SphereGeometry(16, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(dim), side: THREE.BackSide }));
  for (const [w, h, x, y, z, k, c = '#ffffff', slant = 0] of boxes) { const o = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); o.position.set(x, y, z); o.lookAt(0, 0, 0); o.rotateZ(rad(slant)); }
  const was = renderer.getRenderTarget(), p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .012).texture; p.dispose(); renderer.setRenderTarget(was); made.forEach((q) => q.dispose()); return t;
}

const WHITE = new THREE.Color('#ffffff'), built = new WeakMap(); // the rooms, once for each renderer
// from the one scale of every laptop to that of this laptop
const mine = (g, own) => (Math.abs(g - own) < 1e-6 ? AS_IS : g < own ? g / own * AS_IS : AS_IS + (g - own) / (1 - own) * (1 - AS_IS));
// how much of the screen comes back beside what the laptop's own surface says: 1 is what Laptop look had at its start
const back = (m) => (m < .16 ? m / .16 : 1 + (m - .16) / (2 - .16));
export class Look {
  constructor(L, o = {}) {
    this.L = L; this.draw = o.draw; this.gl = o.renderer; this.s = LAPTOP; if (!built.has(this.gl)) built.set(this.gl, { own: L.scene.environment }); this.rooms = built.get(this.gl); this.room = { uRoomMap: { value: L.scene.environment }, uGlints: { value: L.scene.environment }, uRoomAuto: { value: 0 }, uRoomTurn: { value: new THREE.Matrix3() }, uRoomK: { value: 1 } };
    // the laptop's own materials, with a glossy layer and a room to reflect added. Everything the laptop does to them keeps working
    const swap = new Map(); for (const k of Object.values(PARTS).flat()) { const a = L.mats[k]; if (!a) continue; const m = this.make(k, a.side, { ...a.userData.u, uTex: { value: L.tex }, uTile: { value: 24 }, uMix: { value: 0 } }); swap.set(a, m); L.mats[k] = m; if (k === 'sides') this.line = a; } this.was = swap; L.root.traverse((q) => { if (swap.has(q.material)) q.material = swap.get(q.material); });
    const c = this.cover = this.make('cover', THREE.FrontSide, { uPat: { value: 0 }, uMir: { value: 0 }, uOpen: { value: 0 }, uSkin: { value: 0 }, uDeep: { value: new THREE.Vector2() } }); Object.assign(c, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }); c.color.set(0); this.glass = new THREE.Mesh(new THREE.BufferGeometry(), c); this.glass.name = 'glass'; this.glass.renderOrder = 5;
    this.up = L.update.bind(L); L.update = (S) => { this.up(S); this.apply(); };
    // the glow can flicker like an old tube. The page's own clock drives it, and it stands still for who asked for less motion
    this.time = null; if (L.play) { const play = L.play.bind(L), render = L.render.bind(L); L.play = (dt, see) => { const on = !see.still && see.on && this.s.glowFlicker > 0 && this.s.glow > 0 && this.s.glowLook !== 'none'; this.time = on ? (this.time || 0) + dt : null; return play(dt, see) || on; }; L.render = (S, W, H, o = {}) => render(S, W, H, { time: this.time, ...o }); Object.defineProperty(L, 'moment', { get: () => L.shown + (this.time === null ? '' : '|' + this.time.toFixed(3)) }); }
  }
  make(name, side, own) { const L = this.L, room = this.room, m = new THREE.MeshPhysicalMaterial({ side }), u = { uRef: { value: 1 }, uGain: { value: 1 }, uCoatMir: { value: 0 }, uKind: { value: 0 }, uAmt: { value: 0 }, uSz: { value: 1 } }; m.name = name; m.userData = { u: own, look: u }; m.clearcoat = 1e-5; /* never 0, so the first step of the glossy layer does not wait for a new program */
    m.onBeforeCompile = (s) => { L.inject(s, own); Object.assign(s.uniforms, room, u); for (const [a, b] of EDITS) { if (!s.fragmentShader.includes(a)) throw new Error('no place for ' + a); s.fragmentShader = s.fragmentShader.replace(a, () => b); } s.fragmentShader = s.fragmentShader.replace('.rgb * F * on; } }', '.rgb * F * on * uGain; } }'); }; m.customProgramCacheKey = () => 'device-laptop'; return m; }
  set(s, quiet) { this.s = clean(s); if (!quiet) this.draw?.(); return this; }
  // after every update of the laptop: its own roughness and metal are in the materials now, and the finish goes on from those
  apply() {
    const L = this.L, s = this.s, own0 = at(s.shine), soft = 2 ** ((.5 - s.sharp) * 3.2), e = L.scene.environmentIntensity, id = ROOM[s.room] ? s.room : 'own', auto = s.room === 'auto', scr = back(s.mirror), stuff = (p) => MATERIALS[s[p + 'Mat']];
    this.room.uRoomMap.value = this.rooms[id] ||= buildRoom(this.gl, id); this.room.uRoomK.value = e; this.room.uRoomAuto.value = auto ? 1 : 0; if (auto) this.room.uGlints.value = this.rooms.sweep ||= buildRoom(this.gl, 'sweep');
    { const a = rad(s.roomTurn), c = Math.cos(a), q = Math.sin(a); this.room.uRoomTurn.value.set(c, 0, q, 0, 1, 0, -q, 0, c); }
    for (const part in PARTS) { const made = MADE.includes(part) ? part : part === 'frame' ? 'lid' : part === 'pad' || s.matKeys ? 'base' : '', mat = made ? stuff(made) : MATERIALS.own, gloss = mine(s[part + 'Gloss'], own0), coat = s[part + 'Coat'], sat = Math.min(1, gloss / AS_IS), t = Math.max(0, gloss - AS_IS) / (1 - AS_IS), whole = part === made || (part === 'keys' && s.matKeys); // whole: it is made of that material. The trackpad and the frame only take its surface
      for (const k of PARTS[part]) { const m = L.mats[k], U = m.userData.u, u = m.userData.look, mir = U.uMir; if (k === 'sides') { this.line.color.copy(m.color); this.line.roughness = m.roughness; this.line.metalness = m.metalness; } const own = m.roughness;
        m.metalness = clamp(part + 'Metal' in s ? s[part + 'Metal'] : part === 'keys' && s.matKeys ? s.baseMetal : m.metalness) * sat; const r = gloss <= AS_IS ? 1 - (1 - own) * sat : own + (Math.min(own, .03) - own) * (1 - (1 - t) ** 1.35); m.roughness = s.sharp === .5 ? r : clamp(r * soft, .02, 1); m.specularIntensity = sat;
        // plastic reflects a twenty fifth of the light and a nearly black metal less than that, so a polish would hardly show on a laptop this small
        const c = m.color, top = Math.max(c.r, c.g, c.b), plastic = 1 + 1.2 * t, metal = 1 + Math.min(12, .14 / Math.max(top, .008)) * t; u.uRef.value = s.reflect * (plastic + (metal - plastic) * m.metalness);
        m.clearcoat = Math.max(1e-5, coat * sat); m.clearcoatRoughness = clamp(.045 * 2 ** ((.5 - s.sharp) * 7), .012, .6); m.iridescence = (whole && mat.shift || 0) * sat; if (m.iridescence) { m.iridescenceIOR = 1.9; m.iridescenceThicknessRange = [430, 430]; }
        m.sheen = whole && mat.sheen || 0; if (m.sheen) { m.sheenRoughness = .45; m.sheenColor.copy(c).lerp(WHITE, .12); }
        // the designer's own surfaces: a fine pebble, flakes or scratches, and the two stones. Keys only take the pebble, unless they are made of the same
        const stone = part !== 'frame' && (part !== 'keys' || s.matKeys) && mat.tile; U.uSkin.value = part === 'keys' && !s.matKeys ? (stuff('base').skin === 1 ? 1 : 0) : mat.skin || 0; U.uPat.value = stone ? 1 : 0; if (stone) { U.uTex.value = L.patterns[stone] || L.tex; U.uTile.value = TILE[stone] * s[made + 'Size']; U.uMix.value = s[made + 'Mix']; }
        // the lit screen in the case: as much as is asked for, and with more gloss more of it
        const faces = part === 'base' || part === 'pad' || part === 'keys' || k === 'sides', was = mir.value; if (faces) mir.value = Math.min(1, was + (1 - was) * t * scr * (part === 'keys' ? .7 : 1)); u.uGain.value = Math.max(1, s.mirror); u.uCoatMir.value = faces ? scr * s.reflect : 0;
        const pat = whole ? Math.max(0, PATS.indexOf(mat.pat)) : 0; u.uKind.value = pat; u.uAmt.value = pat ? s[made + 'Pat'] : 0; u.uSz.value = pat ? s[made + 'Size'] : 1; } }
    // the thin line in the lid is made of the edges' material. Thinner than a pixel on the card, it would break into dashes when glossy, so it stays as it is
    for (const q of L.groups.lid.children) if (q.material === L.mats.sides) q.material = this.line;
    // the glass over the screen: only what it reflects, added to the picture
    const g = s.glass, scene = g > 0 && L.groups.lid.children.find((q) => q.name === 'screen'), G = this.glass; if (!scene) { G.removeFromParent(); return; } if (G.parent !== scene.parent) scene.parent.add(G); if (G.geometry !== scene.geometry) G.geometry = scene.geometry; G.position.copy(scene.position); G.position.z += .01;
    const m = this.cover, u = m.userData.look; m.roughness = clamp(.06 * 2 ** ((.5 - s.sharp) * 7), .012, .6); m.metalness = 0; u.uRef.value = g * 5 * s.reflect;
  }
}
const looks = new WeakMap();
export function dress(L, settings = LAPTOP, o = {}) { let k = looks.get(L); if (!k) { k = new Look(L, o); looks.set(L, k); } k.set(settings); return k; }
// put a whole laptop on a page that turns it (window.__work of the works section). Another shape is stood on the card again, other clothes are only drawn
export function put(W, settings) { const s = clean(settings), key = shapeKey(s), S = laptopOf(s); if (key !== W.shaped) { W.shaped = key; W.dressed.set(s, true); W.set1({ laptop: S }); } else Object.assign(W.O.laptop, S); W.dressed.set(s); return s; }

// which part of the laptop lies under a point of the last picture drawn: x and y from -1 to 1, as the camera has them. And the same for the phone
const ray = new THREE.Raycaster(), spot = new THREE.Vector2(), IS = { lidBack: 'lid', lidRim: 'edges', sides: 'edges', frame: 'screen', screen: 'screen', 'screen behind': 'screen', case: 'base', deck: 'base', bed: 'keys', pad: 'pad', ball: 'pad', stick: 'keys', keyRing: 'keys' };
export function partAt(L, x, y) { ray.setFromCamera(spot.set(x, y), L.camera); const hit = ray.intersectObjects([L.groups.lid, L.groups.base, L.groups.keys], true).find((q) => q.object.visible && q.object !== L.haze && q.object.name !== 'glass'); return hit ? IS[hit.object.material?.name] || (/^(keys|accent)/.test(hit.object.material?.name) ? 'keys' : 'base') : ''; }
export function phonePartAt(D, P, camera, x, y) { ray.setFromCamera(spot.set(x, y), camera); const hit = ray.intersectObject(D.pivot, true).find((q) => q.object.visible), on = hit?.object.material, m = Array.isArray(on) ? on[hit.face.materialIndex] : on; if (!hit) return ''; if (D.screens.includes(m)) return 'screen'; const k = Object.keys(P).find((q) => P[q] === m) || ''; return /^(back|back2|logo|mark)$/.test(k) ? 'back' : /^(bump|rings|lens|sapphire|mirror|filter|barrel|flash|led|camLine)$/.test(k) ? 'camera' : /^(border|island|cover|slot|selfie)$/.test(k) ? 'screen' : k ? 'frame' : 'whole'; }
