// How the Haven phone looks: material, shine, colours, light, reflections and screen, from one plain settings object.
// It dresses the phone that js/work-devices.js has already loaded and never touches its size, place or turning.
//
//   import { dress, HAVEN } from './phone-look.js';      // this file sits beside work-devices.js
//   const look = await dress({ ...HAVEN, cFrame: '#d9d6e6' });   // waits for the phone, then changes it
//   look.set({ ...HAVEN, frameShine: .8 });              // as often as you like. Every key is optional
//
// dress(settings, { device, screen, draw }): device is the phone out of window.__workDevices, screen the address of the
// repaired screen picture, draw what to call after a change (the phone's own draw when left out).
// Reads and writes nothing but materials, lights, the picture on the screen and one small black plate in the speaker slot.
import * as THREE from '../vendor/three-0.170/three.module.min.js';

const PICTURE = '../assets/work/phone-screen-haven.webp'; // seen from this file

// today's phone, value for value (js/work-devices.js, S). top: 'old' keeps the notch, the grey rings and the blue slot
export const TODAY = {
  top: 'old',
  frameMat: 'soft', cFrame: '#5d4fc4', frameShine: .33, frameMetal: .918, framePolish: 0, frameShift: 0, framePat: .5, frameSize: 1, cFrame2: '#ffffff',
  backMat: 'frosted', cBack: '#5d4fc4', backShine: .33, backMetal: 0, backPolish: 0, backShift: 0, backPat: .5, backSize: 1, cBack2: '#ffffff',
  cButtons: '', cBump: '', bumpShine: '', cRings: '', ringShine: .33, // an empty colour follows the frame, for the logo the glass behind it and for the line round the cameras the thin lines
  cLens: '#1b1c2a', lensShine: .33, lensShift: 0, cLines: '#9d9d9d', cCamLine: '', camLineShine: .33, cPorts: '#e7e7e7', cFlash: '#fff9c8', logo: true, cLogo: '', logoSize: 1, logoUp: 0 /* logo: true the Apple logo, 'wk' Chadwick's own mark, false none. Size and height (millimetres) are the mark's */, cBorder: '#000000', borderShine: .33,
  light: .9, key: 1.2, keyTurn: -26.57, keyUp: 33.86, cKey: '#ffffff', room: 'room', roomTurn: 0, reflect: 1, edge: 0, cEdge: '#b06cff',
  screen: 1, screenColour: 1, glass: 0, glassSharp: .9,
};
// the same phone with only the top put right. This is where everything starts
export const HAVEN = { ...TODAY, top: 'right' };
// the phone Chadwick settled on, 2 January 2027 (picks/2027-01-02-glossy-wk.json). This is the one for the site
export const PICKED = { top: 'right', frameMat: 'ceramic', cFrame: '#260c6e', frameShine: 0.17, frameMetal: 0, framePolish: 1, frameShift: 0, framePat: 0.5, frameSize: 1, cFrame2: '#ffffff', backMat: 'velvet', cBack: '#180e3f', backShine: 0.16, backMetal: 0, backPolish: 0, backShift: 0, backPat: 0.92, backSize: 0.4, cBack2: '#17171b', cButtons: '', cBump: '#2c2371', bumpShine: '', cRings: '#9996b0', ringShine: 0.22, cLens: '#59595f', lensShine: 0.22, lensShift: 0.5, cLines: '#1d1551', cCamLine: '#260c6e', camLineShine: 0.2, cPorts: '#e7e7e7', cFlash: '#fff9c8', logo: 'wk', cLogo: '#d1c8ea', cBorder: '#000000', borderShine: 0.26, light: 1.1, key: 1.2, keyTurn: -26.57, keyUp: 33.86, cKey: '#ffffff', room: 'studio', roomTurn: 0, reflect: 1, edge: 0.25, cEdge: '#b06cff', screen: 1.32, screenColour: 1, glass: 0.1, glassSharp: 0.9 };

// what a material sets. The sliders go on from there
const M = (name, metal, shine, polish = 0, shift = 0, pat = '', amount = .5, size = 1, second = '', sheen = 0) => ({ name, metal, shine, polish, shift, pat, amount, size, second, sheen });
export const MATERIALS = {
  soft: M('Soft aluminium', .918, .33), frosted: M('Frosted glass', 0, .33), satin: M('Satin aluminium', 1, .7), steel: M('Polished steel', 1, .97),
  titanium: M('Brushed titanium', .82, .62, 0, 0, 'brushed', .6), glass: M('Glossy glass', .4, .95, 1), ribbed: M('Ribbed glass', .15, .92, 0, 0, 'ribs', .6),
  ceramic: M('Ceramic', 0, .62, 1), rubber: M('Soft rubber', 0, .1, 0, 0, 'grain', .5), leather: M('Leather', 0, .42, 0, 0, 'leather', .6),
  pearl: M('Pearl', .35, .82, .7, .9), carbon: M('Carbon fibre', .2, .72, 1, 0, 'carbon', .7, 1, '#17171b'), marble: M('Marble', 0, .85, 1, 0, 'marble', .75, 1, '#ffffff'), flecks: M('Recycled plastic', 0, .4, 0, 0, 'flecks', .6, 1, '#ffffff'),
  paper: M('Matte grain', 0, 0, 0, 0, 'paper', .5), velvet: M('Velvet', 0, 0, 0, 0, 'velvet', .6, 1, '', .9), suede: M('Suede', 0, 0, 0, 0, 'suede', .55),
};
export const FOR = { frame: ['soft', 'satin', 'steel', 'titanium', 'ceramic', 'rubber', 'velvet', 'suede', 'pearl', 'carbon', 'flecks'], back: ['frosted', 'paper', 'velvet', 'suede', 'glass', 'ribbed', 'ceramic', 'satin', 'titanium', 'leather', 'rubber', 'pearl', 'carbon', 'marble', 'flecks'] };
// the settings a material brings for the frame or the back
export const wear = (part, id) => { const m = MATERIALS[id]; return { [part + 'Mat']: id, [part + 'Metal']: m.metal, [part + 'Shine']: m.shine, [part + 'Polish']: m.polish, [part + 'Shift']: m.shift, [part + 'Pat']: m.amount, [part + 'Size']: m.size, ...(m.second ? { ['c' + (part === 'frame' ? 'Frame' : 'Back') + '2']: m.second } : {}) }; };
const PATS = ['', 'brushed', 'grain', 'leather', 'carbon', 'marble', 'ribs', 'flecks', 'paper', 'velvet', 'suede'];
export const ROOMS = { room: 'Room', studio: 'Studio', strips: 'Light strips', window: 'Window', sunset: 'Sunset', neon: 'Pink and blue' };

// ---- patterns, worked out from where on the phone a point is, in millimetres. Finer than the screen can show, they fade away
const VERT = ['#include <begin_vertex>', '#include <begin_vertex>\nvMm = position * 1000.; vOn = normal;'];
const FUNCS = `
varying vec3 vMm; varying vec3 vOn; uniform int uPat; uniform float uAmt, uSize, uRef, uPanel; uniform vec3 uC2; vec3 patN = vec3(0.); vec4 patAt = vec4(0.);
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.; a *= .5; } return s; }
// grain that is always about as fine as the screen can show, near by and far away. It sits on the phone and does not swim when that turns
float grain(vec2 q, float w, float most) { float l = clamp(log2(1. / max(w * 1.7, 1e-4)), -2., log2(most)), a = floor(l), k = exp2(a); return mix(vn(q * k + 3.7), vn(q * k * 2. + 3.7), l - a) - .5; }
// small on the site's card the eye needs more contrast to see the same cloth: 0 up close, 1 as small as on the card
float small(float w) { return smoothstep(.09, .34, w); }
// how near the edge of the back glass, so velvet rolls off there
float rim(vec2 p) { if (uPanel < .5) return 0.; vec2 d = vec2(32.1 - abs(p.x), 48.6 - abs(p.y + 22.6)); float r = 9.; vec2 c = max(r - d, 0.); return smoothstep(r, 0., d.x < r && d.y < r ? r - length(c) : min(d.x, d.y)); }
// x: height in mm, y: how much of the second colour, z: lighter or darker, w: rougher
vec4 pattern(vec2 q, float w) {
  float s1 = small(w);
  if (uPat == 1) { q /= uSize; float f1 = clamp(1.5 - w / uSize * 5., 0., 1.), f2 = clamp(1.5 - w / uSize * 1.4, 0., 1.), n = (vn(vec2(q.x * 15., q.y * .035)) - .5) * clamp(1.5 - w / uSize * 10., 0., 1.) + .8 * (vn(vec2(q.x * 6. + 5., q.y * .02)) - .5) * f1 + mix(.35, .6, s1) * (vn(vec2(q.x * 1.3 + 9., q.y * .012)) - .5) * f2; return vec4(n * .008, 0., n * mix(.5, 1.25, s1), n * .35); }
  if (uPat == 2) { q /= uSize; float n = grain(q, w / uSize * 1.25, 6.) + .6 * grain(q + 21., w / uSize * .8, 9.); return vec4(n * .16, 0., n * mix(.5, 1., s1), 0.); }
  if (uPat == 3) { q /= 1.9 * uSize; vec2 i = floor(q), f = fract(q); float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), o = vec2(h21(i + g), h21(i + g + 71.)) * .85, r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } float e = smoothstep(0., .28, sqrt(b) - sqrt(a)) , k = clamp(1.6 - w / uSize * .8, 0., 1.); return vec4(e * .34 * uSize * k, 0., (e - .8) * .7 * k, (1. - e) * .3 * k); }
  if (uPat == 4) { q /= 2.4 * uSize; vec2 i = floor(q), f = fract(q) - .5; bool up = mod(i.x + i.y, 4.) < 2.; float t = up ? f.x : f.y, l = up ? f.y : f.x, k = clamp(1.8 - w / uSize * .9, 0., 1.), b = 1. - 4. * t * t, fine = (vn((up ? vec2(q.x * 14., q.y) : vec2(q.y * 14., q.x)) * 1.) - .5) * clamp(1.4 - w / uSize * 6., 0., 1.); return vec4(b * .1 * k, mix(.5, (up ? 1. : 0.), k) * .85, (b - .6) * .5 * k + fine * .35 + l * .15 * k, 0.); }
  if (uPat == 5) { q /= 22. * uSize; vec2 r = vec2(fbm(q * 1.6 + 3.), fbm(q * 1.6 + 31.)); float n = abs(fbm(q * 1.3 + r * 2.2) - .47), v = smoothstep(.055, 0., n) * .9 + smoothstep(.02, 0., abs(fbm(q * 2.7 + r * 1.5 + 9.) - .5)) * .45; return vec4(0., clamp(v + .25 * smoothstep(.45, .75, fbm(q + r)), 0., 1.), 0., 0.); }
  if (uPat == 6) { float s = 3. * uSize, c = q.x / s, k = clamp(1.7 - w / s * 2.2, 0., 1.), t = fract(c) * 2. - 1.; return vec4(sqrt(max(0., 1. - t * t * .92)) * .42 * s * k, 0., -pow(abs(t), 6.) * .55 * k, 0.); }
  if (uPat == 7) { q /= 1.5 * uSize; vec2 i = floor(q), f = fract(q); float a = 9., id = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), r = g + vec2(h21(i + g), h21(i + g + 71.)) - f; float d = abs(r.x) * (1. + h21(i + g + 5.)) + abs(r.y) * (1. + h21(i + g + 8.)); if (d < a) { a = d; id = h21(i + g + 13.); } } float on = step(.52, id) * smoothstep(.62 * id, .62 * id - .1 - w, a); return vec4(0., on, 0., 0.); }
  if (uPat == 8) { q /= uSize; w /= uSize; float n = grain(q, w * .8, 12.) + .35 * grain(q.yx + 40., w * 1.9, 5.), m = fbm(q * .09 + 5.) - .48; return vec4(n * .012, 0., n * mix(.6, 1.15, s1) + m * mix(.34, .6, s1), 0.); }
  if (uPat == 9) { q /= uSize; w /= uSize; float n = grain(vec2(q.x, q.y * .55), w, 8.), m = smoothstep(.3, .68, fbm(vec2(q.x * .05 + q.y * .018, q.y * .02) + 1.5 * vn(q * .026 + 4.) + 2.)) - .45, e = rim(q * uSize); return vec4(n * .02, 0., n * mix(.5, .8, s1) + m * mix(.65, 1.1, s1) + e * e * mix(.9, 1.7, s1), 0.); }
  if (uPat == 10) { q /= uSize; w /= uSize; float n = grain(q, w * 1.15, 7.) + .6 * grain(q * vec2(1., .4) + 9., w * 2.2, 3.), m = smoothstep(.2, .8, fbm(vec2(q.x * .13 + q.y * .03, q.y * .035) + 1.2 * vn(q * .045 + 8.))) - .5; return vec4(n * .05, 0., n * mix(.85, 1.9, s1) + m * mix(.5, .8, s1), 0.); }
  return vec4(0.);
}
void patternHere() {
  if (uPat == 0) return; vec3 n = abs(normalize(vOn)); vec2 q = n.z > .72 ? vMm.xy : n.x > n.y ? vMm.zy : vMm.zx; vec2 dx = dFdx(q), dy = dFdy(q); if (dot(dx, dx) > 25. || dot(dy, dy) > 25.) { dx = vec2(0.); dy = vec2(0.); }
  float w = max(length(dx), length(dy)), soft = n.z > .72 ? smoothstep(.72, .93, n.z) : smoothstep(.72, .45, n.z); patAt = pattern(q, w); patN = vec3(vec2(pattern(q + dx, w).x - patAt.x, pattern(q + dy, w).x - patAt.x) * soft, 1.) * vec3(uAmt * .001, uAmt * .001, 1.); patAt.zw *= soft; // no ragged seams where the pattern goes round an edge
}`;
const FRAG = [
  ['#include <common>', '#include <common>\n' + FUNCS],
  ['#include <color_fragment>', '#include <color_fragment>\npatternHere(); if (uPat > 0) { diffuseColor.rgb = mix(diffuseColor.rgb, uC2, patAt.y * uAmt); diffuseColor.rgb *= max(0., 1. + patAt.z * uAmt); if (uPat > 7 || uPat == 1 || uPat == 2) { float top = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)); diffuseColor.rgb += max(0., patAt.z + .42) * uAmt * pow(1. - min(top, 1.), 3.) * mix(vec3(.05), diffuseColor.rgb / max(top, .004) * .17, smoothstep(.004, .05, top)); } }'],
  ['#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (uPat > 0) roughnessFactor = clamp(roughnessFactor + patAt.w * uAmt, .02, 1.);'],
  ['#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (uPat > 0 && patN.z > .5) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection; normal = normalize(abs(det) * normal - sign(det) * (patN.x * r1 + patN.y * r2)); }\nif (uPat == 9) { float away = 1. - abs(dot(normal, normalize(vViewPosition))); diffuseColor.rgb *= mix(1., .8 + 2. * pow(away, 1.3), uAmt); }'], // velvet: dark where you look straight into it, light where it turns away
  ['#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectSpecular *= uRef;\n#ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect *= uRef;\n#endif'], // how strong the reflections are, which three no longer has a setting for per part
];
const patterned = (m) => {
  m.userData.u = { uPat: { value: 0 }, uAmt: { value: 0 }, uSize: { value: 1 }, uRef: { value: 1 }, uPanel: { value: 0 }, uC2: { value: new THREE.Color('#ffffff') } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, m.userData.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMm; varying vec3 vOn;').replace(...VERT); for (const [a, b] of FRAG) s.fragmentShader = s.fragmentShader.replace(a, () => b); };
  m.customProgramCacheKey = () => 'haven-pattern'; return m;
};

// ---- what the phone reflects. Each is a small lit room, made once: width, height, place, brightness, colour and slant of its lights.
// The last ones stand behind the camera, so flat glass that faces you has something to reflect
const ROOM = {
  studio: [.07, [[4, 7, -7, 1, 2, 5], [4, 7, 7, 1, 1, 2.6], [9, 3, 0, 8, 0, 4.2], [4.6, 16, -3.4, .5, 9, 1.7, '#ffffff', 24]]],
  strips: [.06, [[.45, 13, -6, 0, 5, 12], [.45, 13, 6, 0, 5, 12], [.4, 13, 0, 0, -8, 10], [10, .5, 0, 7, 0, 10], [.35, 16, -1.1, 0, 9, 4, '#ffffff', 22], [.15, 16, .1, 0, 9, 4, '#ffffff', 22]]],
  window: [.09, [[2.6, 3.4, -7, 3.6, 3.4, 8], [2.6, 3.4, -7, 0, 3.4, 8], [2.6, 3.4, -7, 3.6, .4, 8], [2.6, 3.4, -7, 0, .4, 8], [8, 5, 6, -1, -6, 1.6], [2, 2.6, -1.7, 1.9, 9, 5, '#ffffff', 8], [2, 2.6, .5, 1.6, 9, 5, '#ffffff', 8], [2, 2.6, -1.3, -.9, 9, 5, '#ffffff', 8], [2, 2.6, .9, -1.2, 9, 5, '#ffffff', 8]]],
  sunset: [.12, [[20, 3, 0, -1, 8, 9, '#ff7a2e'], [20, 3, 0, 2, 8, 5, '#ff4d8b'], [20, 5, 0, 7, 5, 3, '#6b4dff'], [20, 3, 0, -1, -8, 6, '#ff9c4a'], [4, 12, -9, 2, 0, 4, '#ff5a6e'], [4, 12, 9, 2, 0, 3, '#5a6bff'], [9, 2.2, -1, 1.2, 9, 3.4, '#ff8a4a', 14], [9, 1.6, -1, -.9, 9, 2.2, '#ff4d8b', 14]]],
  neon: [.07, [[2.2, 12, -7, 0, 2, 9, '#ff2bd6'], [2.2, 12, 7, 0, 2, 12, '#2b6bff'], [10, 2, 0, 8, 0, 5, '#b06cff'], [3, 9, -5, 0, -7, 7, '#2b6bff'], [3, 9, 5, 0, -7, 7, '#ff2bd6'], [1.6, 16, -1.9, 0, 9, 4.5, '#ff2bd6', 20], [1.6, 16, 1.9, 0, 9, 5, '#2b6bff', 20]]],
};
function buildRoom(renderer, id) {
  const [dim, boxes] = ROOM[id], s = new THREE.Scene(), made = [], add = (g, m) => { made.push(g, m); const o = new THREE.Mesh(g, m); s.add(o); return o; };
  add(new THREE.SphereGeometry(16, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(dim), side: THREE.BackSide }));
  for (const [w, h, x, y, z, k, c = '#ffffff', slant = 0] of boxes) { const o = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); o.position.set(x, y, z); o.lookAt(0, 0, 0); o.rotateZ(rad(slant)); }
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .012).texture; p.dispose(); made.forEach((q) => q.dispose()); return t;
}

// Chadwick's own mark (look/wk-mark.svg, 381 by 125), for the back in place of the Apple logo. 30 millimetres wide at size 1
const MARK = ['M97.8047 79.6498C87.0436 80.1055 81.4808 107.519 67.2864 116.189C48.8301 127.647 30.0231 119.595 18.6654 104.732C10.5034 93.5845 4.04568 79.1664 1.47971 66.0272C-0.823874 54.2331 0.101431 51.3439 0.692518 41.6407C1.95755 29.4876 21.7562 21.7399 32.8625 26.3913C48.8301 33.5147 47.4132 53.0205 46.7034 66.0272C47.0569 70.0516 47.0569 74.0759 47.0569 78.103C49.8355 87.7952 57.5445 91.5958 65.1568 83.0555C77.9315 69.7422 77.2216 40.6022 95.3216 31.932C103.47 28.054 108.138 30.3521 113.422 35.8818C123.357 49.5072 120.517 74.3853 135.778 83.6769C143.669 88.8393 148.348 85.2044 154.941 80.89C169.138 65.4057 161.33 34.1334 183.333 23.295C197.883 16.1743 219.886 26.3913 219.176 41.5634C218.11 67.8833 180.14 117.117 150.329 123.619C142.876 125.169 134.714 123.929 127.969 121.142C109.162 113.712 105.456 80.7574 97.8047 79.6498Z', 'M271.017 72.1485C278.116 69.0522 283.792 63.7876 289.471 59.1418C304.021 46.4472 317.152 30.0349 336.672 22.6049C355.125 15.4815 378.191 25.0825 364.351 43.9696C354.915 57.2719 309.971 63.1965 330.993 73.3859C347.317 78.9597 380.677 83.6056 380.321 103.111C380.321 106.829 379.611 110.235 377.482 113.331C371.096 122.62 357.255 121.383 347.673 117.046C328.154 108.376 322.475 87.0112 296.569 87.0112C289.471 87.0112 282.728 89.4888 277.049 93.2038C263.565 102.802 244.402 136.245 222.399 119.833C214.944 114.569 214.59 105.898 217.073 98.159C222.399 81.7467 232.69 67.1933 236.947 50.1622C239.786 37.4677 236.24 23.533 241.206 11.4571C244.402 3.71501 252.564 0 261.789 0C273.147 0 280.245 8.97954 278.469 18.2684C277.406 23.533 274.566 28.1788 271.727 32.8219C265.504 43.9282 245.012 78.9542 271.017 72.1485Z'], MARK_W = 30;
function mark() {
  const k = MARK_W / 381 / 1000, X = (x) => (x - 190.5) * k, Y = (y) => (62.5 - y) * k;
  return new THREE.ShapeGeometry(MARK.map((d) => { const n = d.match(/-?[\d.]+/g).map(Number), s = new THREE.Shape(); s.moveTo(X(n[0]), Y(n[1])); for (let i = 2; i < n.length; i += 6) s.bezierCurveTo(X(n[i]), Y(n[i + 1]), X(n[i + 2]), Y(n[i + 3]), X(n[i + 4]), Y(n[i + 5])); return s; }), 20);
}

// ---- the parts. The frame, its buttons and the camera bump are one piece in the model, told apart by where they are
function parts(d) {
  const P = {}, by = {}; d.pivot.traverse((o) => { if (o.isMesh && o.material) (by[o.material.name] ||= []).push(o); });
  const made = (from, more = {}) => { const m = patterned(new THREE.MeshPhysicalMaterial({ color: from.color, metalness: from.metalness, roughness: from.userData.rough ?? from.roughness, transparent: from.transparent, opacity: from.opacity, side: from.side, depthWrite: from.depthWrite, ...more })); m.name = from.name; m.userData.rough = from.userData.rough ?? from.roughness; m.userData.metal = from.userData.metal ?? from.metalness; m.userData.base = (from.userData.base || from.color).clone(); return m; };
  const box = (o) => { o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; return [b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z].map((v) => v * 1000); }, near = (a, b, e = .6) => Math.abs(a - b) < e;
  const put = (name, list, more) => { P[name] = made(list[0].material, more); for (const o of list) o.material = P[name]; };
  // splits one piece into groups of triangles, each with a material of its own
  const split = (o, kind, mats) => {
    const g = o.geometry, ix = g.index.array, a = g.attributes.position, sets = mats.map(() => []);
    for (let i = 0; i < ix.length; i += 3) { const p = [0, 1, 2].map((k) => [a.getX(ix[i + k]) * 1000, a.getY(ix[i + k]) * 1000, a.getZ(ix[i + k]) * 1000]); sets[kind(p, i / 3)].push(ix[i], ix[i + 1], ix[i + 2]); }
    const out = new ix.constructor(ix.length); let at = 0; g.clearGroups(); sets.forEach((s, k) => { out.set(s, at); if (s.length) g.addGroup(at, s.length, k); at += s.length; }); g.setIndex(new THREE.BufferAttribute(out, 1)); o.material = mats;
  };
  // which connected piece each triangle belongs to, by the box round that piece
  const pieces = (o) => {
    const g = o.geometry, ix = g.index.array, a = g.attributes.position, id = new Map(), at = new Int32Array(a.count), up = []; const root = (x) => { while (up[x] !== x) x = up[x] = up[up[x]]; return x; };
    for (let i = 0; i < a.count; i++) { const k = [a.getX(i), a.getY(i), a.getZ(i)].map((v) => Math.round(v * 1e5)).join(); if (!id.has(k)) { id.set(k, up.length); up.push(up.length); } at[i] = id.get(k); }
    for (let i = 0; i < ix.length; i += 3) { const r = root(at[ix[i]]); up[root(at[ix[i + 1]])] = r; up[root(at[ix[i + 2]])] = r; }
    const low = new Map(); for (let i = 0; i < a.count; i++) { const r = root(at[i]), b = low.get(r) || [9e9, 9e9, 9e9]; low.set(r, [Math.min(b[0], a.getX(i) * 1000), Math.min(b[1], a.getY(i) * 1000), Math.min(b[2], a.getZ(i) * 1000)]); }
    return (tri) => low.get(root(at[ix[tri * 3]]));
  };
  const al = by.Aluminum, body = al.find((o) => box(o)[3] > 70 && box(o)[2] < -70), rings = al.filter((o) => o !== body);
  P.frame = made(body.material); P.buttons = made(body.material); P.bump = made(body.material);
  { const low = pieces(body); split(body, (p, t) => (low(t)[1] > 20 ? 2 : Math.max(...p.map((q) => Math.abs(q[0]))) > 35.97 ? 1 : 0), [P.frame, P.buttons, P.bump]); }
  put('rings', rings); const tint = by.Tint_back_glass, control = tint.find((o) => box(o)[0] > 30); put('back2', tint.filter((o) => o !== control)); put('back', by.Frosted_glass); P.control = made(control.material); control.material = P.control;
  const metal = by.Metal_Screw, ring = metal.find((o) => box(o)[0] > 30); P.controlRing = made(ring.material); ring.material = P.controlRing; put('ports', metal.filter((o) => o !== ring)); put('lines', by.Plastic_antena); P.camLine = made(P.lines); { const o = by.Plastic_antena[0], low = pieces(o); split(o, (p, t) => (low(t)[1] > 20 && p.every((q) => Math.abs(q[0]) < 32.9 && q[2] < -3.9) ? 1 : 0), [P.lines, P.camLine]); } put('flash', by.material); put('led', by.Plastic_LED);
  const frames = by.Frame, front = frames.find((o) => box(o)[1] > 30); P.border = made(front.material); P.island = made(front.material, { specularIntensity: 1 });
  { const low = pieces(front); split(front, (p, t) => (low(t)[1] > 50 ? 1 : 0), [P.border, P.island]); } put('barrel', frames.filter((o) => o !== front));
  const lens = by.Lens, selfie = lens.find((o) => box(o)[4] > 0 && near(box(o)[4], 3, 1) && box(o)[2] > 60); P.selfie = made(selfie.material); selfie.material = P.selfie; put('lens', lens.filter((o) => o !== selfie)); put('sapphire', by.Sapphire_miror); put('mirror', by.Mirror_filter); put('filter', by.Camera_filter);
  const glass = by.Glass, cover = glass.find((o) => box(o)[1] > 30), logo = glass.find((o) => o !== cover);
  P.cover = patterned(new THREE.MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: .1, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide })); cover.material = P.cover; cover.renderOrder = 5;
  P.logo = made(logo.material, { transparent: false, opacity: 1, depthWrite: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); P.logo.userData.rough = .1; logo.material = P.logo; logo.renderOrder = 2; P.logoMesh = logo;
  { const q = box(logo); P.markY = (q[2] + q[3]) / 2; P.mark = new THREE.Mesh(mark(), P.logo); P.mark.name = 'wk mark'; P.mark.rotation.y = Math.PI; P.mark.position.set(0, P.markY / 1000, q[4] / 1000); P.mark.renderOrder = 2; P.mark.visible = false; logo.parent.add(P.mark); } // flat on the back, where the Apple logo is
  // the speaker slot over the screen: the model leaves it open, so the coloured frame shows through. A black plate just under the glass
  const w = 14.35, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 72.7, 3.44, w, 72.7, 3.44, w, 74.08, 3.44, -w, 74.08, 3.44].map((v) => v / 1000), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  P.slot = new THREE.Mesh(g, P.border); P.slot.name = 'speaker slot'; front.parent.add(P.slot);
  return P;
}

// The picture on the screen: the pill is drawn on it, right behind the model's own lens and sensor, as work-devices.js does
export const ISLAND = { u0: .338, u1: .662, v0: .015, v1: .063 };
async function picture(url, like) {
  const r = await fetch(url); if (!r.ok) throw new Error('no picture at ' + url); const b = await createImageBitmap(await r.blob(), { imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), c = document.createElement('canvas'), W = c.width = b.width, H = c.height = b.height, g = c.getContext('2d'), h = (ISLAND.v1 - ISLAND.v0) * H;
  g.drawImage(b, 0, 0); g.fillStyle = '#000'; g.beginPath(); g.roundRect(ISLAND.u0 * W, ISLAND.v0 * H, (ISLAND.u1 - ISLAND.u0) * W, h, h / 2); g.fill();
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = like.wrapS; t.wrapT = like.wrapT; t.anisotropy = like.anisotropy; return t;
}

const REF = new THREE.Color('#cdcdcd'), WHITE = new THREE.Color('#ffffff'), col = new THREE.Color(), num = (v, a, b, or) => (Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : or), rad = THREE.MathUtils.degToRad;
const hex = (v, or) => (/^#[0-9a-f]{6}$/i.test(v) ? v : or);
// Shininess: at 33 percent every part is exactly as dull as on the site. From there it goes all the way to a mirror, and down to 0 every
// reflection goes, those of a glossy layer and of metal too, so 0 is matte whatever the material was
const rough = (own, s) => { const at33 = 1 - (1 - own) * .33; return s <= .33 ? 1 - (1 - at33) * s / .33 : at33 + (Math.min(at33, .03) - at33) * (s - .33) / .67; };

class Look {
  constructor(d, o) { this.d = d; this.P = parts(d); this.rooms = { room: d.scene.environment }; this.back = o.draw || d.draw; this.old = d.screens[0]?.map; this.new = null;
    d.camera.near = d.radius * 2; d.camera.far = d.radius * 7; // a tighter depth range, or the glass flickers through the screen
    this.rims = [-1, 1].map((x) => { const l = new THREE.DirectionalLight(0xffffff, 0); l.position.set(2.6 * x, 1.1, -2.1); d.scene.add(l); return l; });
    this.sat = { value: 1 }; for (const m of d.screens) { m.onBeforeCompile = (s) => { s.uniforms.uSat = this.sat; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSat;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = max(vec3(0.), mix(vec3(dot(diffuseColor.rgb, vec3(.2126, .7152, .0722))), diffuseColor.rgb, uSat));'); }; m.customProgramCacheKey = () => 'haven-screen'; m.needsUpdate = true; }
  }
  set(more = {}, quiet) {
    const s = { ...HAVEN, ...more }, d = this.d, P = this.P, R = num(s.reflect, 0, 3, 1), right = s.top !== 'old'; this.settings = s;
    const paint = (m, c, shine, o = {}) => { // a colour over the part's own, as the site does it
      col.set(c); const b = o.base || m.userData.base; if (o.plain) m.color.copy(col); else m.color.setRGB(Math.min(1, b.r * col.r / REF.r), Math.min(1, b.g * col.g / REF.g), Math.min(1, b.b * col.b / REF.b));
      const sat = Math.min(1, shine / .33), polish = (o.polish || 0) * sat; m.roughness = rough(m.userData.rough, shine); m.metalness = (o.metal ?? m.userData.metal) * sat; m.specularIntensity = sat; m.userData.u.uRef.value = R * (1 + (1 - m.metalness) * (2.4 * Math.max(0, shine - .33) / .67) * (1 - .8 * polish)); /* glass and plastic reflect so little that a polish would hardly show on a phone this small */ m.clearcoat = polish; m.clearcoatRoughness = .04; m.iridescence = o.shift || 0; m.iridescenceIOR = 1.9; m.iridescenceThicknessRange = [260, 260];
      const u = m.userData.u, mat = MATERIALS[o.mat]; m.sheen = mat?.sheen || 0; if (m.sheen) { m.sheenRoughness = .45; m.sheenColor.copy(m.color).lerp(WHITE, .35); } u.uPat.value = o.pat === 0 || !mat ? 0 : Math.max(0, PATS.indexOf(mat.pat)); u.uAmt.value = o.pat || 0; u.uSize.value = o.size || 1; u.uPanel.value = o.panel ? 1 : 0; if (o.second) u.uC2.value.set(o.second);
    };
    const suit = (k) => { const K = k === 'frame' ? 'Frame' : 'Back'; return { mat: MATERIALS[s[k + 'Mat']] ? s[k + 'Mat'] : HAVEN[k + 'Mat'], metal: num(s[k + 'Metal'], 0, 1, 0), polish: num(s[k + 'Polish'], 0, 1, 0), shift: num(s[k + 'Shift'], 0, 1, 0), pat: num(s[k + 'Pat'], 0, 1, .5), size: num(s[k + 'Size'], .3, 5, 1), second: hex(s['c' + K + '2'], '#ffffff') }; };
    const F = suit('frame'), B = { ...suit('back'), panel: true }, fs = num(s.frameShine, 0, 1, .33), bs = num(s.backShine, 0, 1, .33), cF = hex(s.cFrame, HAVEN.cFrame), cB = hex(s.cBack, HAVEN.cBack), plainer = { ...F, pat: 0 };
    paint(P.frame, cF, fs, F); paint(P.buttons, hex(s.cButtons, cF), fs, plainer); paint(P.bump, hex(s.cBump, cF), s.bumpShine === '' ? fs : num(s.bumpShine, 0, 1, fs), F); paint(P.rings, hex(s.cRings, cF), num(s.ringShine, 0, 1, .33), plainer);
    // the camera button on the right is a sheet of glass in a metal ring in the model. Left alone it stays as it is on the site
    if (hex(s.cButtons, '') || s.cFrame !== TODAY.cFrame || s.frameMat !== TODAY.frameMat) { paint(P.control, hex(s.cButtons, cF), fs, { ...plainer, base: P.buttons.userData.base }); paint(P.controlRing, hex(s.cButtons, cF), fs, { ...plainer, base: P.buttons.userData.base }); } else { paint(P.control, cF, fs, { metal: 0 }); paint(P.controlRing, TODAY.cPorts, .33, { plain: true, metal: .94 }); }
    paint(P.back, cB, bs, B); paint(P.back2, cB, bs, { ...B, metal: B.metal }); P.back.opacity = B.mat === 'frosted' ? .9318 : 1;
    paint(P.lines, hex(s.cLines, TODAY.cLines), .33, { plain: true }); paint(P.camLine, hex(s.cCamLine, hex(s.cLines, TODAY.cLines)), num(s.camLineShine, 0, 1, .33), { plain: true, metal: .85 * Math.max(0, num(s.camLineShine, 0, 1, .33) - .33) / .67 }); paint(P.ports, hex(s.cPorts, TODAY.cPorts), .33, { plain: true }); paint(P.flash, hex(s.cFlash, TODAY.cFlash), .33, { plain: true }); paint(P.led, s.cFlash === TODAY.cFlash ? '#ffffff' : hex(s.cFlash, '#ffffff'), .33, { plain: true });
    { const c = hex(s.cLens, TODAY.cLens), own = c.toLowerCase() === TODAY.cLens, ls = num(s.lensShine, 0, 1, .33), sh = num(s.lensShift, 0, 1, 0); for (const [k, by] of [['lens', 1], ['sapphire', .25], ['mirror', .55], ['filter', .3], ['barrel', .12]]) { const m = P[k]; paint(m, c, ls, { plain: true, metal: k === 'barrel' ? .018 : 0, shift: k === 'sapphire' || k === 'lens' ? sh : 0 }); m.userData.u.uRef.value *= ls > .33 ? 1 - .76 * (ls - .33) / .67 : 1; m.iridescenceThicknessRange = [330, 330]; if (own) m.color.copy(m.userData.base); else m.color.multiplyScalar(by); if (k === 'sapphire') m.opacity = own ? .6364 : .4; } paint(P.selfie, '#1b1c2a', .33, { plain: true }); P.selfie.specularIntensity = right ? .35 : 1; if (right) P.selfie.userData.u.uRef.value = .3; /* its facets glitter in a bright room */ }
    // the logo is cut out of the back, so the glass under it shows. A colour fills it, and leaving it out closes it with the back's own glass
    const own = s.logo === 'wk', apple = !!s.logo && !own; P.logoMesh.visible = !apple || !!hex(s.cLogo, ''); P.logoMesh.material = apple ? P.logo : P.back; P.mark.visible = own; P.mark.scale.setScalar(num(s.logoSize, .3, 1.9, 1)); P.mark.position.y = (P.markY + num(s.logoUp, -40, 36, 0)) / 1000;
    paint(P.logo, hex(s.cLogo, own ? '#' + col.set(cB).lerp(WHITE, .22).getHexString() : '#ffffff'), bs, { plain: true, metal: .6 });
    { const c = hex(s.cBorder, '#000000'), b = num(s.borderShine, 0, 1, .33); paint(P.border, c, b, { plain: true }); paint(P.island, right ? '#000000' : c, b, { plain: true }); if (right) { P.island.metalness = 0; P.island.specularIntensity = 0; P.island.roughness = 1; } else P.island.specularIntensity = 1; P.border.specularIntensity = right ? .12 + .1 * b * b : 1; if (right) P.border.userData.u.uRef.value *= 1 - 1.1 * Math.max(0, b - .33); P.slot.visible = right; } // the border is as black as the pill, as on a real phone
    d.scene.environmentIntensity = num(s.light, 0, 4, .9); d.key.intensity = num(s.key, 0, 12, 1.2) * num(s.light, 0, 4, .9); d.key.color.set(hex(s.cKey, '#ffffff')); { const a = rad(num(s.keyTurn, -180, 180, -26.57)), e = rad(num(s.keyUp, -90, 90, 33.86)), r = 5.385; d.key.position.set(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r); }
    for (const l of this.rims) { l.intensity = num(s.edge, 0, 1, 0) * 9; l.visible = l.intensity > 0; l.color.set(hex(s.cEdge, '#b06cff')); }
    const id = ROOM[s.room] ? s.room : 'room'; d.scene.environment = this.rooms[id] ||= buildRoom(d.renderer, id); d.scene.environmentRotation.y = rad(num(s.roomTurn, -180, 180, 0));
    for (const m of d.screens) { m.color.setScalar(num(s.screen, 0, 3, 1)); const t = right ? this.new || this.old : this.old; if (t && m.map !== t) m.map = t; } this.sat.value = num(s.screenColour, 0, 3, 1);
    { const g = num(s.glass, 0, 1, 0); P.cover.visible = g > 0; P.cover.userData.u.uRef.value = g * 9 * R; P.cover.roughness = .02 + (1 - num(s.glassSharp, 0, 1, .9)) * .55; P.cover.specularIntensity = 1; P.cover.opacity = Math.min(1, g * 3); }
    if (!quiet) this.back?.(); return this;
  }
}

const looks = new WeakMap();
export async function dress(settings = {}, { device, screen = new URL(PICTURE, import.meta.url).href, draw } = {}) {
  const wait = (f, ms) => new Promise((ok, no) => { const t0 = performance.now(), go = () => { const v = f(); if (v) ok(v); else if (performance.now() - t0 > ms) no(new Error('the phone did not load')); else setTimeout(go, 60); }; go(); });
  const d = device || (await wait(() => window.__workDevices?.find((q) => q.kind === 'phone'), 120000)); await wait(() => d.ready, 120000); await wait(() => d.screenIs, 15000).catch(() => {}); // the site's own picture first, so it cannot land on top of ours
  let look = looks.get(d); if (!look) { look = new Look(d, { draw }); looks.set(d, look); }
  look.set(settings); if (!look.new) { try { look.new = await picture(screen, d.modelScreen); } catch (e) { console.warn('The repaired screen picture did not load, so the site’s own stays', e); } look.set(look.settings); } return look;
}
