// Draws the laptop from its settings with three.js, using the site card's own camera, light and pose
// (site/js/work-devices.js), so the starting laptop sits where the real one does.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TILE } from './settings.js';
import { base, keys, wears, lid, letters, sizes, PIC } from './shape.js';
const rad = THREE.MathUtils.degToRad, AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);
// measured from the real model: its middle and its size decide the camera
export const CAMERA = { fov: 24, dist: 28.39 * 4, up: 17.7, mid: [0, 4.37, 12.6] };
export const CARD = { w: 480, h: 507, laptop: 272.4, foot: 385.4 }; // card pixels: width of today's laptop, and where it stands
let gl, env;
export function renderer() {
  if (gl) return gl;
  gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  gl.setClearColor(0, 0); gl.toneMapping = THREE.NeutralToneMapping; gl.outputColorSpace = THREE.SRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.setPixelRatio(1);
  env = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), .04).texture; return gl;
}
// the screen as a lamp: how much of it a point can see and which part of the picture is nearest. The haze round the
// screen, the light on the card and the light on the laptop all ask here. Points are in the lid's own space.
const LAMP = `uniform sampler2D uScreen; uniform vec4 uRect; uniform vec2 uUv; uniform vec3 uGlow, uGlowC; uniform float uGlowOwn;
vec3 lampEdge(vec3 a, vec3 b){ float x = dot(a, b), y = abs(x), v = (.8543985 + (.4965155 + .0145206 * y) * y) / (3.417594 + (4.1616724 + y) * y); return cross(a, b) * (x > 0. ? v : .5 * inversesqrt(max(1. - x * x, 1e-7)) - v); }
vec3 lampColour(vec2 h, float away){ vec2 s = uRect.zw * .5; return mix(uGlowC, textureLod(uScreen, .5 + clamp(h, -s * .92, s * .92) * uUv, log2(max(1., (away * 1.6 + 2.) * uUv.x * 2048.))).rgb, uGlowOwn); }
float lampSeen(vec3 p, vec3 n){ if (p.z <= .001) return 0.; vec2 s = uRect.zw * .5; vec3 a = normalize(vec3(-s, 0.) - p), b = normalize(vec3(s.x, -s.y, 0.) - p), c = normalize(vec3(s, 0.) - p), d = normalize(vec3(-s.x, s.y, 0.) - p);
  vec3 f = lampEdge(a, b) + lampEdge(b, c) + lampEdge(c, d) + lampEdge(d, a); if (f.z > 0.) f = -f; float l = length(f), e = max((l * l + dot(f, n)) / (l + 1.), 0.); return pow(e * 5., uGlow.y) * .2; }
`;
const SKY = `varying vec3 vL; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vL = position; gl_Position = projectionMatrix * viewMatrix * w; }`;
const OUT = `vec3 s8(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); } float d8(vec2 p){ return (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 160.; }
`;
// the light in the air. For every line of sight, walk through the space in front of the laptop and at each stop ask twelve
// spots on the screen: can your light get here, or is the laptop's body in the way? A spot only shines forwards, so there is
// nothing behind the lid, and nothing under the base but its shadow. Drawn small, then smoothed, because light in air is soft.
const BEAM = `varying vec2 vN; uniform mat4 uBack, uToL, uToB; uniform vec3 uEye, uBox, uSpot[12], uSpotC[12], uMid; uniform float uLen, uCell;
float hash(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){ vec4 q = uBack * vec4(vN, 1., 1.); vec3 rd = normalize(q.xyz / q.w - uEye), sum = vec3(0.); float mid = dot(uMid - uEye, rd), dt = 130. / 30., t = mid - 65. + dt * hash(gl_FragCoord.xy);
  for (int i = 0; i < 30; i++, t += dt) { vec3 w = uEye + rd * t; float z = (uToL * vec4(w, 1.)).z - .012; if (z <= 0.) continue; vec3 b = (uToB * vec4(w, 1.)).xyz;
    for (int k = 0; k < 12; k++) { vec3 d = uSpot[k] - b; float r2 = dot(d, d), r = sqrt(r2); vec3 u = 1. / (d + vec3(1e-4)), l = (vec3(-uBox.xy, 0.) - b) * u, h = (uBox - b) * u, n = min(l, h), f = max(l, h); float a = max(max(n.x, n.y), max(n.z, 0.)), c = min(min(f.x, f.y), min(f.z, .97)); if (c > a) continue;
      sum += uSpotC[k] * z / (r * (r2 + uCell)) * exp(-r / uLen); } }
  gl_FragColor = vec4(sum * uCell * dt * .06, 1.); }`;
const AIR = OUT + `varying vec2 vN; uniform sampler2D uBeam; uniform vec3 uGlow, uGlowC; uniform float uGlowOwn, uRoom; uniform vec2 uStep;
void main(){ vec2 v = vN * .5 + .5; vec3 c = texture2D(uBeam, v).rgb * .2; for (int i = 0; i < 8; i++) { float a = float(i) * .785398; vec2 o = vec2(cos(a), sin(a)) * uStep; c += texture2D(uBeam, v + o * 1.5).rgb * .06 + texture2D(uBeam, v + o * 3.2).rgb * .04; }
  c *= mix(uGlowC, vec3(1.), uGlowOwn) * uGlow.x * .4 * uRoom; float m = max(max(c.r, c.g), max(c.b, 1e-5)), a = 1. - exp(-m * .4); a = clamp(a + d8(gl_FragCoord.xy) * step(.002, a), 0., .92); gl_FragColor = vec4(s8(c / m) * a, a); }`;
const BACKDROP = `varying vec2 vN; uniform float uDeep; void main(){ vN = position.xy * 2.; gl_Position = vec4(vN, uDeep, 1.); }`;
// the soft light in the air round the screen; it starts at the picture's edge and never crosses it
const HAZE = LAMP + OUT + `varying vec3 vL; varying vec3 vW; uniform float uHaze, uRound; uniform vec4 uLid; uniform float uBend;
void main(){ vec2 h = vL.xy - uRect.xy, k = abs(h) - uRect.zw * .5 + uRound; float d = length(max(k, 0.)) + min(max(k.x, k.y), 0.) - uRound; if (d < .1) discard; vec3 c = (hazeTo * vec4(cameraPosition, 1.)).xyz; float face = smoothstep(.02, .45, normalize(c - vL).z);
  vec2 o = abs(vL.xy - uLid.xy) - uLid.zw + uBend; float on = mix(.4, 1., smoothstep(-.3, .5, length(max(o, 0.)) + min(max(o.x, o.y), 0.) - uBend)); /* fainter over the lid, so its frame still reads */ float wide = 1.2 + 3. * uGlow.z, a = on * uHaze * min(1., uGlow.x * .12) * (.55 * exp(-d / 1.1) + .5 * exp(-d / wide)) * face * (1. - smoothstep(22., 38., d)); a = clamp(a + d8(gl_FragCoord.xy) * step(.002, a), 0., .9); gl_FragColor = vec4(s8(lampColour(h, d)) * a, a); }`.replace('uniform float uHaze', 'uniform mat4 hazeTo; uniform float uHaze');
const HEAD = LAMP + `uniform mat3 normalMatrix; varying vec3 vP; varying vec3 vO;
uniform float uGrain, uWorn, uDots, uDotPx, uEdge, uFine; uniform vec3 uEdgeC;
uniform float uPat, uTile, uMix, uMir; uniform float uOpen, uSkin, uShade; uniform vec2 uDeep; uniform vec4 uLidBox; uniform sampler2D uTex; uniform mat4 uTo;
float h31(vec3 p){ p = fract(p * vec3(.1031, .11369, .13787)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float bayer(vec2 p){ float v = 0.; for (int i = 0; i < 3; i++) { vec2 q = mod(floor(p / exp2(float(i))), 2.); v = v * 1. + (q.x == q.y ? (q.x == 0. ? 0. : 1.) : (q.x == 1. ? 2. : 3.)) * exp2(float(4 - 2 * i)); } return (v + .5) / 64. - .5; }
`;
const COLOUR = `
float skinFar = 1. - smoothstep(.03, .16, length(fwidth(vP))); // the finest marks fade before they get smaller than a dot of the picture
if (uSkin == 1.) { diffuseColor.rgb *= 1. + (n3(vP * 1.1) - .5) * .025 + (n3(vP * 17.) - .5) * .14 * skinFar; } // moulded plastic: a fine pebble
if (uSkin == 2.) { diffuseColor.rgb *= 1. + (h31(floor(vP * 26.)) - .5) * .08 * skinFar + (n3(vP * 1.3) - .5) * .04; } // silver paint: tiny flakes
if (uSkin == 3.) { float s = n3(vec3(vP.x * .5, vP.y * 15., vP.z * 15.)) * .6 + n3(vec3(vP.x * .9 + 9., vP.y * 34., vP.z * 34.)) * .4; diffuseColor.rgb *= 1. + (s - .5) * (.01 + .045 * skinFar); } // brushed: long scratches from side to side
if (uPat > 0.) { vec3 w = pow(abs(normalize(vO)), vec3(8.)); w /= w.x + w.y + w.z; vec3 q = vP / uTile; vec3 c = texture2D(uTex, q.yz).rgb * w.x + texture2D(uTex, q.xz).rgb * w.y + texture2D(uTex, q.xy).rgb * w.z; diffuseColor.rgb = mix(c, c * diffuseColor.rgb * 2.2, uMix); }
if (uWorn > 0.) { vec3 c = floor((vP - normalize(vO) * .04) * 4.2) + 7.; float a = (n3(c * .13 + 3.) - .5) * .9 + (h31(c) - .5) * .8 - (h31(c + 91.) > .985 ? .5 : 0.); diffuseColor.rgb *= max(0., 1. + a * uWorn * .75); }
if (uGrain > 0.) { float g = n3(vP * 7.) * .6 + n3(vP * 14.) * .4 - .5; diffuseColor.rgb *= max(0., 1. + g * uGrain * .75); }
`;
const NORMAL = `
if (uSkin == 1.) { vec3 q = vP * 15.; float a = n3(q); normal = normalize(normal - normalMatrix * vec3(n3(q + vec3(.4,0,0)) - a, n3(q + vec3(0,.4,0)) - a, n3(q + vec3(0,0,.4)) - a) * .16 * skinFar); }
if (uGrain > 0.) { vec3 q = vP * 6.; float a = n3(q); vec3 g = vec3(n3(q + vec3(.35,0,0)) - a, n3(q + vec3(0,.35,0)) - a, n3(q + vec3(0,0,.35)) - a); normal = normalize(normal - normalMatrix * g * uGrain * .9); }
`;
// the screen seen in the case: follow the reflected line to the screen and read the picture there, softer the rougher the case
const MIRROR = `
if (uMir > 0.) { vec3 V = normalize(vViewPosition), R = reflect(-V, normal), o = (uTo * vec4(-vViewPosition, 1.)).xyz, d = mat3(uTo) * R; float t = -o.z / min(d.z, -1e-4);
  if (o.z > 0. && d.z < 0.) { vec2 h = o.xy + d.xy * t - uRect.xy; float soft = roughnessFactor * roughnessFactor * t * .85 + .03; vec2 e = smoothstep(vec2(-soft), vec2(soft), uRect.zw * .5 - abs(h)); float f = pow(1. - clamp(dot(normal, V), 0., 1.), 5.);
    vec3 F = mix(vec3(.04 + .96 * f), diffuseColor.rgb + (1. - diffuseColor.rgb) * f, metalnessFactor); float on = e.x * e.y * uMir; outgoingLight -= reflectedLight.indirectSpecular * on; outgoingLight += textureLod(uScreen, .5 + h * uUv, log2(max(1., soft * 2. * uUv.x * 2048.))).rgb * F * on; } }
`;
// the light of the room that the laptop keeps from itself: the lid from the keyboard, the keyboard from the lid, and each key from the gap beside it
const SHADE = `
if (uShade > 0.) { vec3 p = (uTo * vec4(-vViewPosition, 1.)).xyz, n = normalize(mat3(uTo) * normal); float e = 0.; if (p.z > .3) { vec3 q = p - vec3(uLidBox.xy, 0.), a = normalize(vec3(-uLidBox.zw, 0.) - q), b = normalize(vec3(uLidBox.z, -uLidBox.w, 0.) - q), c = normalize(vec3(uLidBox.zw, 0.) - q), d = normalize(vec3(-uLidBox.z, uLidBox.w, 0.) - q);
    vec3 f = lampEdge(a, b) + lampEdge(b, c) + lampEdge(c, d) + lampEdge(d, a); if (f.z > 0.) f = -f; float l = length(f); e = max((l * l + dot(f, n)) / (l + 1.), 0.); } else if (n.z > .3) { float y = max(p.y - uLidBox.y + uLidBox.w, 0.); e = .5 * (1. - y / sqrt(y * y + 90.)); }
  float k = 1. - uShade * .8 * e; if (uDeep.y > uDeep.x) k *= mix(1., mix(.3, 1., smoothstep(0., 1., (vP.z - uDeep.x) / (uDeep.y - uDeep.x))), uShade); outgoingLight *= k; }
`;
// the screen's light on the laptop itself
const LIT = `
if (uGlow.x > 0.) { vec3 p = (uTo * vec4(-vViewPosition, 1.)).xyz - vec3(uRect.xy, .012), n = normalize(mat3(uTo) * normal); float e = lampSeen(p, n) * uGlow.x * uOpen; outgoingLight += lampColour(p.xy, p.z) * e * (diffuseColor.rgb + .08);
  vec3 V = normalize(vViewPosition), d = mat3(uTo) * reflect(-V, normal); d = normalize(d); if (p.z > 0. && d.z < 0.) { /* and its sheen: a soft smear of the screen that slides over the case as the laptop turns */ float t = -p.z / min(d.z, -1e-3); vec2 h = p.xy + d.xy * t; float soft = 1.2 + t * (.12 + .5 * roughnessFactor); vec2 g = smoothstep(vec2(-soft), vec2(soft), uRect.zw * .5 - abs(h)); float f = pow(1. - clamp(dot(normal, V), 0., 1.), 5.); outgoingLight += lampColour(h, soft * .8) * g.x * g.y * (.03 + .7 * f) * exp(-t / (5. + 26. * uGlow.z)) * min(uGlow.x, 8.) * .3 * uOpen * (1. - uMir); } }
`;
const LAST = `
if (uEdge > 0.) { float f = pow(1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.), 3.2) * smoothstep(-.2, .9, normalize(vNormal).x * .8 + normalize(vNormal).y * .5); gl_FragColor.rgb = mix(gl_FragColor.rgb, uEdgeC, clamp(f * uEdge * 1.3, 0., .92)); }
if (uDots > 0.) { vec2 c = floor(gl_FragCoord.xy / uDotPx); float st = 1. / mix(9., 4., uDots); gl_FragColor.rgb = mix(gl_FragColor.rgb, clamp(floor(gl_FragColor.rgb / st + bayer(c) + .5) * st, 0., 1.), min(1., uDots * 2.)); }
if (uGrain > 0.) gl_FragColor.rgb += (h31(vec3(floor(gl_FragCoord.xy / uFine), 3.)) - .5) * uGrain * .09;
`;
const PARTS = { case: 'cCase', sides: 'cSides', lidBack: 'cBack', lidRim: 'cRim', frame: 'cFrame', keys: 'cKeys', keysMod: 'cKeysMod', keysTop: 'cKeysTop', keysSpace: 'cKeysSpace', keyRing: 'cRing', stick: 'cStick', ball: 'cBall', accent1: 'cAcc1', accent2: 'cAcc2', accent3: 'cAcc3', pad: 'cPad', deck: 'cDeck', bed: 'cBed', hole: '', blue: '', groove: '', soft: '' }, FIXED = { hole: '#17171a', blue: '#2f4fb0' }, TONE = { groove: .19, soft: .62 }; // grooves are the case's own colour, in shade
// how much of the metal look and shine each part takes, so frame and keys stay quieter than the case, as on the real one
const METAL = { case: 1, sides: 1, lidBack: 1, lidRim: 1, pad: 1, deck: 1 }, RING = { metal: .95, rough: .28 }, DARK = { frame: .9, bed: .9, hole: .9, blue: .9, groove: .9, soft: .9 };
const SKIN = { plastic: 1, paint: 2, brushed: 3 }, fast = (v) => JSON.stringify(v), pick = (s, ks) => ks.map((k) => s[k]);
const BASE = 'width depth baseThick corner edge thumb steps facets clay kbW kbH kbX kbY keySink padW padH padX padY padRound padDepth padStyle hinge front rear deck bow wedge grille'.split(' ');
const KEYS = 'kbPlan deck width depth baseThick edge kbW kbH kbX kbY gapX gapY keyHeight keyRound keyEdge keyTaper keySink keyStyle keyLayout keySwap stick accentKeys facets clay'.split(' ');
const LETTERS = KEYS.concat('letterPlace letterLean letters letterSize letterSpace letterWeight'.split(' '));
const LID = 'width lidHeight lidThick corner edge rim steps facets clay frameL frameR frameT frameB screenRound screenDepth notch notchW notchH latch grille bezel back hinge arch screenSlope baseThick depth'.split(' ');

export function lightDir(S) { const a = rad(S.lightTurn), e = rad(S.lightUp); return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]; }
export function lightColour(S) { const c = new THREE.Color('#ffffff'), t = new THREE.Color(S.warmth > 0 ? '#ffb26b' : '#7fa8ff'); return c.lerp(t, Math.abs(S.warmth)); }

// an old tube: a slow drift, a quick buzz and now and then a dip
export function flicker(t, k) { const w = (f, p) => Math.sin(t * f + p), dip = Math.max(0, w(1.7, 0) * w(2.9, 1) * w(7.3, 2) - .35) * 1.6; return Math.max(.1, 1 - k * (.3 + .16 * w(3.1, .4) + .2 * w(23, 1.3) * w(5.3, 0) + .12 * w(61, 2) + dip * 1.4)); }

export class Laptop {
  static today = .59962; // the zoom at which today's laptop is as wide on the card as it is on the site (setToday works it out)
  constructor(data, picture, patterns = {}) {
    renderer(); this.data = data; this.scene = new THREE.Scene(); this.scene.environment = env;
    this.camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, 5, 600); const e = rad(CAMERA.up); this.camera.position.set(0, Math.sin(e) * CAMERA.dist, Math.cos(e) * CAMERA.dist); this.camera.lookAt(0, 0, 0);
    this.sun = new THREE.DirectionalLight(0xffffff, 1); this.sun.shadow.mapSize.set(2048, 2048); Object.assign(this.sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 260 }); this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .06; this.sun.shadow.radius = 5; this.scene.add(this.sun);
    this.rim = new THREE.DirectionalLight(0xffffff, 0); this.rim.position.set(60, 13, -34); this.scene.add(this.rim);
    this.pivot = new THREE.Group(); this.scene.add(this.pivot); this.root = new THREE.Group(); this.root.rotation.x = -Math.PI / 2; this.root.position.set(0, -CAMERA.mid[2], CAMERA.mid[1]); this.pivot.add(this.root);
    this.lidGroup = new THREE.Group(); this.root.add(this.lidGroup); this.groups = { base: new THREE.Group(), keys: new THREE.Group(), letters: new THREE.Group(), lid: new THREE.Group() };
    this.root.add(this.groups.base, this.groups.keys, this.groups.letters); this.lidGroup.add(this.groups.lid);
    this.u = { uGrain: { value: 0 }, uWorn: { value: 0 }, uDots: { value: 0 }, uDotPx: { value: 2 }, uFine: { value: 1 }, uEdge: { value: 0 }, uEdgeC: { value: new THREE.Color() }, uTile: { value: 24 }, uMix: { value: 0 }, uTex: { value: null }, uScreen: { value: null }, uTo: { value: new THREE.Matrix4() }, uRect: { value: new THREE.Vector4() }, uUv: { value: new THREE.Vector2() }, uGlow: { value: new THREE.Vector3(0, 1, 0) }, uGlowC: { value: new THREE.Color() }, uGlowOwn: { value: 1 }, uShade: { value: 0 }, uLidBox: { value: new THREE.Vector4() } };
    this.patterns = {}; for (const k in patterns) { const t = this.patterns[k] = new THREE.Texture(patterns[k]); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = gl.capabilities.getMaxAnisotropy(); t.needsUpdate = true; }
    this.mats = {}; for (const k in PARTS) { const m = this.mats[k] = new THREE.MeshStandardMaterial(); m.name = k; m.side = THREE.DoubleSide; m.userData.u = { uPat: { value: 0 }, uMir: { value: 0 }, uOpen: { value: 1 }, uSkin: { value: 0 }, uDeep: { value: new THREE.Vector2() } }; m.onBeforeCompile = (s) => this.inject(s, m.userData.u); }
    const tex = this.tex = new THREE.Texture(picture); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = gl.capabilities.getMaxAnisotropy(); tex.needsUpdate = true; this.u.uScreen.value = this.u.uTex.value = tex;
    this.mats.screen = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); this.mats.screen.name = 'screen';
    this.sheet = document.createElement('canvas'); this.sheetTex = new THREE.CanvasTexture(this.sheet); this.sheetTex.colorSpace = THREE.SRGBColorSpace; this.sheetTex.anisotropy = tex.anisotropy;
    this.mats.letters = new THREE.MeshBasicMaterial({ map: this.sheetTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); this.mats.letters.name = 'letters'; for (const n of ['lettersMod', 'lettersTop']) { this.mats[n] = this.mats.letters.clone(); this.mats[n].name = n; }
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0 })); this.floor.position.z = -.02; this.floor.receiveShadow = true; this.root.add(this.floor);
    const air = (fragmentShader, uniforms, order) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: SKY, fragmentShader, uniforms: { uScreen: this.u.uScreen, uRect: this.u.uRect, uUv: this.u.uUv, uGlow: this.u.uGlow, uGlowC: this.u.uGlowC, uGlowOwn: this.u.uGlowOwn, ...uniforms }, side: THREE.DoubleSide, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor })); m.renderOrder = order; m.frustumCulled = false; m.visible = false; return m; };
    this.beam = new THREE.WebGLRenderTarget(240, 254, { type: THREE.HalfFloatType, depthBuffer: false }); const u = { uBeam: { value: this.beam.texture }, uStep: { value: new THREE.Vector2(1 / 240, 1 / 254) } };
    this.air = air(AIR, { ...u, uRoom: { value: 0 }, uDeep: { value: .9999 } }, -1); this.air.material.vertexShader = BACKDROP; this.root.add(this.air);
    const spots = (n) => Array.from({ length: 12 }, () => new THREE.Vector3(n, n, n)); this.march = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: BACKDROP, fragmentShader: BEAM, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { uDeep: { value: 0 }, uBack: { value: new THREE.Matrix4() }, uToL: { value: new THREE.Matrix4() }, uToB: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3() }, uSpot: { value: spots(0) }, uSpotC: { value: spots(1) }, uMid: { value: new THREE.Vector3() }, uLen: { value: 30 }, uCell: { value: 60 } } })); this.march.frustumCulled = false; this.marchScene = new THREE.Scene(); this.marchScene.add(this.march);
    const small = document.createElement('canvas'); small.width = 32; small.height = 24; const q = small.getContext('2d', { willReadFrequently: true }); q.drawImage(picture, 0, 0, picture.width, picture.height * .995, 0, 0, 32, 24); this.small = q.getImageData(0, 0, 32, 24).data;
    this.haze = air(HAZE, { hazeTo: { value: new THREE.Matrix4() }, uHaze: { value: 0 }, uRound: { value: 0 }, uLid: { value: new THREE.Vector4() }, uBend: { value: 0 } }, 9); this.haze.material.depthTest = false; this.groups.lid.add(this.haze);
    this.memo = {}; this.pts = {};
  }
  inject(s, own) {
    Object.assign(s.uniforms, this.u, own);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vO = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <color_fragment>', '#include <color_fragment>' + COLOUR).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + NORMAL).replace('#include <opaque_fragment>', SHADE + MIRROR + LIT + '#include <opaque_fragment>').replace('#include <dithering_fragment>', '#include <dithering_fragment>' + LAST);
  }
  fill(name, parts) {
    const g = this.groups[name]; for (const o of g.children) if (o !== this.haze) o.geometry.dispose(); g.clear(); if (name === 'lid') g.add(this.haze); const pts = [];
    for (const m of parts) {
      const geo = new THREE.BufferGeometry(), N = m.p.length, p = new Float32Array(N * 3), n = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { const a = m.p[i], b = m.n[i], j = i * 3; p[j] = a[0]; p[j + 1] = a[1]; p[j + 2] = a[2]; n[j] = b[0]; n[j + 1] = b[1]; n[j + 2] = b[2]; }
      geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(n, 3)); if (m.uv) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(m.uv.flat()), 2));
      const o = new THREE.Mesh(geo, this.mats[m.mat]); o.name = m.name; o.castShadow = true; o.receiveShadow = m.mat !== 'screen'; g.add(o);
      if (name !== 'keys') { const st = Math.max(1, Math.floor(N / 900)); for (let i = 0; i < N; i += st) pts.push(m.p[i]); }
    }
    this.pts[name] = pts;
  }
  once(name, ks, S, f) { const k = fast(pick(S, ks)); if (this.memo[name] === k) return false; this.memo[name] = k; f(); return true; }
  update(S) {
    this.S = S; let moved = this.once('base', BASE, S, () => this.fill('base', base(S)));
    this.once('keys', KEYS, S, () => { const k = keys(S, this.data); this.tops = k.tops; this.fill('keys', k.parts); });
    this.once('letters', LETTERS, S, () => this.letter(S));
    moved = this.once('lid', LID, S, () => this.fill('lid', lid(S))) || moved;
    const d = sizes(S); moved = this.once('hinge', ['lidAngle', 'baseThick', 'depth'], S, () => { this.lidGroup.position.set(0, d.hingeY, d.hingeZ); this.lidGroup.rotation.x = rad(180 - S.lidAngle); this.groups.lid.position.z = d.lift; }) || moved;
    if (moved) this.measure();
    // a material goes on the case, and on the keys when he asks; the rest keeps the quiet look it has on the starting laptop
    const on = S.material !== 'none', pat = this.patterns[S.material]; this.u.uTile.value = (TILE[S.material] || 24) * S.matSize; this.u.uMix.value = S.matMix; if (pat) this.u.uTex.value = pat;
    const skin = SKIN[S.material] || 0; this.u.uShade.value = S.contact; this.u.uLidBox.value.set(0, d.low + d.LH / 2, d.W / 2, d.LH / 2);
    for (const k in PARTS) { const key = /^(keys|accent)/.test(k), m = this.mats[k], worn = METAL[k] || (skin && k === 'frame') || (S.matKeys && on && /^(keys|accent)/.test(k)), metal = on && !worn ? .3 : S.metal, shine = on && !worn ? .2 : S.shine; m.color.set(S[PARTS[k]] || FIXED[k] || S.cCase).multiplyScalar(TONE[k] || 1); m.metalness = metal * (worn ? 1 : DARK[k] || .2); m.roughness = worn ? 1 - shine * .95 : 1 - shine * .8; m.userData.u.uPat.value = worn && pat ? 1 : 0; m.userData.u.uSkin.value = worn || (key && skin === 1) ? skin : 0; m.userData.u.uDeep.value.set(key ? d.T - d.sink : 0, key ? d.T - d.sink + S.keyHeight * .9 : 0); m.userData.u.uMir.value = worn && k !== 'lidBack' && k !== 'lidRim' && k !== 'frame' ? S.mirror : 0; }
    this.mats.keyRing.metalness = RING.metal; this.mats.keyRing.roughness = RING.rough; const pk = Math.min(d.sw / PIC, d.sh); this.u.uRect.value.set(d.sx, d.sy, d.sw, d.sh); this.u.uUv.value.set(1 / (pk * PIC), 1 / pk);
    this.mats.letters.color.set(S.cLetters); this.mats.lettersMod.color.set(S.cLettersMod); this.mats.lettersTop.color.set(S.cLettersTop); this.groups.letters.visible = S.letters;
    const l = lightDir(S); this.sun.position.set(l[0] * 90, l[1] * 90, l[2] * 90); this.sun.color.copy(lightColour(S)); const lit = S.glowLook !== 'none' && S.glow > 0, room = S.glowLook !== 'none' ? 1 - S.glowDim * .94 : 1; this.sun.intensity = S.light * room; this.scene.environmentIntensity = S.fill * room;
    this.sun.castShadow = S.shadow > 0; this.sun.shadow.intensity = Math.min(1, S.shadow * 1.4); this.floor.material.opacity = S.shadow * .55; this.floor.visible = S.shadow > 0;
    this.rim.color.set(S.cEdge); this.rim.intensity = S.edgeLight * 5 * room; this.u.uEdge.value = S.edgeLight; this.u.uEdgeC.value.copy(new THREE.Color(S.cEdge)).convertLinearToSRGB();
    this.glow = lit ? S.glow ** .75 * 10 : 0; this.u.uGlow.value.set(this.glow, 4.8 - S.glowReach * 3, S.glowReach); this.u.uGlowOwn.value = S.glowOwn ? 1 : 0; this.u.uGlowC.value.set(S.cGlow);
    this.mats.bed.userData.u.uOpen.value = S.gapY / (S.gapY + S.keyHeight * 1.5 + .05); // light has to get down between the keys
    this.air.visible = lit && S.glowRoom > 0; this.air.material.uniforms.uRoom.value = S.glowRoom; this.floor.visible = S.shadow > 0 && !lit && !S.contact; // a shadow under it would give it a floor too
    this.haze.visible = lit && S.glowHaze > 0; this.haze.material.uniforms.uHaze.value = S.glowHaze; this.haze.material.uniforms.uRound.value = d.sr; this.haze.material.uniforms.uLid.value.set(0, d.low + d.LH / 2, d.W / 2, d.LH / 2); this.haze.material.uniforms.uBend.value = Math.min(S.corner, d.W / 2, d.LH / 2); this.once('haze', LID, S, () => { this.haze.geometry.dispose(); this.haze.geometry = new THREE.PlaneGeometry(d.sw + 80, d.sh + 80).translate(d.sx, d.sy, .012); });
    this.u.uGrain.value = S.grain; this.u.uWorn.value = S.worn; this.u.uDots.value = S.dots;
  }
  letter(S) { // the letters are one see-through sheet laid over the key tops
    const g = this.groups.letters; for (const o of g.children) o.geometry.dispose(); g.clear(); if (!S.letters) return;
    const d = sizes(S), W = d.kw + 1, H = d.kh + 1, X = d.kx - W / 2, Y = d.ky - H / 2, k = Math.min(110, 4096 / W, 4096 / H), c = this.sheet, cw = Math.round(W * k), ch = Math.round(H * k);
    if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; this.sheetTex.dispose(); }
    const q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = 'rgba(255,255,255,.004)'; q.clearRect(0, 0, cw, ch); q.fillRect(0, 0, cw, ch); q.fillStyle = '#fff'; const t = (S.letterWeight - 100) / 800, L = letters(S, this.data, this.tops);
    const put = (o) => { const a = Math.cos(o.a), b = Math.sin(o.a); q.setTransform(k * a, -k * b, -k * b, -k * a, (o.ox - X) * k, ch - (o.oy - Y) * k); };
    for (const l of L.glyphs) { put(l); const A = this.data.thin[l.c][1], B = this.data.heavy[l.c][1]; q.beginPath(); A.forEach((s, i) => { s.forEach((p, j) => { const v = (p[1] + (B[i][j][1] - p[1]) * t) * l.size, x = l.x + (p[0] + (B[i][j][0] - p[0]) * t) * l.size + v * S.letterLean, y = l.y + v; j ? q.lineTo(x, y) : q.moveTo(x, y); }); q.closePath(); }); q.fill(); }
    for (const l of L.tris) { put(l); q.beginPath(); l.pts.forEach((p, j) => (j ? q.lineTo(...p) : q.moveTo(...p))); q.closePath(); q.fill(); }
    this.sheetTex.needsUpdate = true; ['letters', 'lettersMod', 'lettersTop'].forEach((name, group) => {
    const p = [], uv = [], n = [];
    for (const o of this.tops) { if (wears(S, o.i) !== group) continue; const a = Math.cos(o.a), b = Math.sin(o.a); if (o.bend) { for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const u = ((x + i) / 3 - 1) * o.tw / 2, w = ((y + j) / 3 - 1) * o.th / 2, X_ = o.x + u * a - w * b, Y_ = o.y + u * b + w * a; p.push(X_, Y_, o.z + o.bend(u, w) + .014); n.push(0, 0, 1); uv.push((X_ - X) / W, (Y_ - Y) / H); } continue; } const v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [o.x + i * o.tw / 2 * a - j * o.th / 2 * b, o.y + i * o.tw / 2 * b + j * o.th / 2 * a, o.z + .004]); for (const i of [0, 1, 2, 0, 2, 3]) { p.push(...v[i]); n.push(0, 0, 1); uv.push((v[i][0] - X) / W, (v[i][1] - Y) / H); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const m = new THREE.Mesh(geo, this.mats[name]); m.name = name; m.receiveShadow = false; g.add(m); });
  }
  measure() {
    const out = [], v = new THREE.Vector3(), q = this.pivot.quaternion.clone(), s = this.pivot.scale.x; this.pivot.quaternion.identity(); this.pivot.scale.setScalar(1); this.pivot.updateMatrixWorld(true);
    for (const k of ['base', 'lid']) for (const p of this.pts[k]) { v.set(...p).applyMatrix4(this.groups[k].matrixWorld); out.push(v.x, v.y, v.z); }
    this.cloud = new Float32Array(out); this.pivot.quaternion.copy(q); this.pivot.scale.setScalar(s);
  }
  pose(S, hover = 0, look = null) {
    const q = new THREE.Quaternion().setFromAxisAngle(AY, rad(S.turn)), a = new THREE.Quaternion(); q.premultiply(a.setFromAxisAngle(AX, rad(S.tip))); q.premultiply(a.setFromAxisAngle(AZ, rad(S.lean))); q.premultiply(a.setFromAxisAngle(AY, rad(S.hoverTurn * hover)));
    if (look) { q.multiply(a.setFromAxisAngle(AY, rad(look.turn))); q.premultiply(a.setFromAxisAngle(AX, rad(look.tip))); } return q;
  }
  extents(q, sc) {
    const cam = this.camera, m = new THREE.Matrix4(), P = this.cloud, v = new THREE.Vector3(); cam.zoom = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (let i = 0; i < P.length; i += 3) { v.set(P[i], P[i + 1], P[i + 2]).applyQuaternion(q).multiplyScalar(sc).applyMatrix4(m); if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x; if (v.y < y0) y0 = v.y; if (v.y > y1) y1 = v.y; } return { x0, x1, y0, y1 };
  }
  // where the laptop lands on a card CARD.w by CARD.h: { zoom, x, y } for the camera, the same sums the site does
  frame(S, hover = 0, look = null, close = 1) {
    this.camera.aspect = CARD.w / CARD.h; const rest = this.pose(S), q = this.pose(S, hover, look), sc = 1 + (S.hoverSize / 100 - 1) * hover;
    const w = Laptop.today * S.size / 100, r = this.extents(rest, 1), room = Math.min(CARD.w * .97 / (w * (r.x1 - r.x0) / 2 * CARD.w), (CARD.foot - 8) / (w * (r.y1 - r.y0) / 2 * CARD.h), 1), zoom = w * room;
    const e = this.extents(q, sc), flat = this.extents(q, 1), grow = ((e.y1 - e.y0) - (flat.y1 - flat.y0)) * .14, foot = 1 - 2 * (CARD.foot - S.height) / CARD.h; let x = -zoom * (r.x0 + r.x1) / 2, y = foot - zoom * e.y0 - zoom * grow;
    if (look) { x = -zoom * (e.x0 + e.x1) / 2; const mid = foot + zoom * (r.y1 - r.y0) / 2; y = mid - zoom * (e.y0 + e.y1) / 2; }
    if (close !== 1) { const cy = foot + zoom * (r.y1 - r.y0) / 2; x *= close; y = (y - cy) * close + cy; }
    return { q, sc, zoom: zoom * close, x, y };
  }
  sizes(S) { return sizes(S); } wears(S, i) { return wears(S, i); }
  where(S, group, p) { const v = new THREE.Vector3(...p).applyMatrix4(this.groups[group].matrixWorld).project(this.camera); return [(v.x + 1) / 2, (1 - v.y) / 2]; } // where a point on the laptop is in the last picture drawn
  tall(S) { const z = this.frame(S).zoom, r = this.extents(this.pose(S), 1); return z * (r.y1 - r.y0) / 2; } // how much of the card's height it takes at rest
  render(S, W, H, o = {}) { // o.fine: how many times bigger than the screen this is drawn, before it is scaled down to smooth thin lines
    const fine = this.u.uFine.value = o.fine || 1;
    if (gl.domElement.width !== W || gl.domElement.height !== H) gl.setSize(W, H, false);
    const f = this.frame(S, o.hover || 0, o.look, o.close || 1), cam = this.camera; this.pivot.quaternion.copy(f.q); this.pivot.scale.setScalar(f.sc);
    cam.zoom = f.zoom; cam.updateProjectionMatrix(); const m = cam.projectionMatrix.elements; m[8] -= f.x + (o.panX || 0); m[9] -= f.y + (o.panY || 0); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    this.u.uGlow.value.x = this.glow * (o.time == null ? 1 : flicker(o.time, S.glowFlicker));
    this.pivot.updateMatrixWorld(true); const back = this.haze.material.uniforms.hazeTo.value.copy(this.groups.lid.matrixWorld).invert(); if (this.glow) this.around(S, back);
    this.u.uTo.value.copy(this.groups.lid.matrixWorld).invert().multiply(cam.matrixWorld); this.u.uDotPx.value = Math.max(1, Math.round(S.dotSize * W / fine / CARD.w)) * fine; gl.render(this.scene, cam); return gl.domElement;
  }
  around(S, back) { // fill the air with light, again only when something moved
    const r = this.u.uRect.value, d = sizes(S), cam = this.camera, u = this.march.material.uniforms, key = [cam.projectionMatrix.elements, this.pivot.quaternion.toArray(), this.pivot.scale.x, r.toArray(), d.T, d.W, d.D, S.lidAngle, S.glowReach, S.glowOwn].join(); if (key === this.airKey) return; this.airKey = key;
    const lid = this.groups.lid.matrixWorld, root = u.uToB.value.copy(this.root.matrixWorld).invert(), at = new THREE.Vector3(), c = new THREE.Color(), uv = this.u.uUv.value; u.uToL.value.copy(back); u.uBack.value.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse).invert(); u.uEye.value.copy(cam.position); u.uBox.value.set(d.W / 2, d.D / 2, d.T); u.uLen.value = 7 + 60 * S.glowReach ** 1.6; u.uCell.value = r.z * r.w / 12; u.uMid.value.set(r.x, r.y, 14).applyMatrix4(lid);
    for (let k = 0; k < 12; k++) { const x = (k % 4 - 1.5) / 4 * r.z, y = ((k / 4 | 0) - 1) / 3 * r.w; u.uSpot.value[k].copy(at.set(r.x + x, r.y + y, .012).applyMatrix4(lid).applyMatrix4(root)); if (!S.glowOwn) { u.uSpotC.value[k].set(1, 1, 1); continue; }
      const t = [0, 0, 0]; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const px = THREE.MathUtils.clamp(Math.floor((.5 + (x + i * r.z / 20) * uv.x) * 32), 0, 31), py = THREE.MathUtils.clamp(Math.floor((.5 - (y + j * r.w / 15) * uv.y) * 24), 0, 23), q = (py * 32 + px) * 4; c.setRGB(this.small[q] / 255, this.small[q + 1] / 255, this.small[q + 2] / 255, THREE.SRGBColorSpace); t[0] += c.r / 25; t[1] += c.g / 25; t[2] += c.b / 25; } u.uSpotC.value[k].set(...t); }
    const was = gl.getRenderTarget(); gl.setRenderTarget(this.beam); gl.render(this.marchScene, cam); gl.setRenderTarget(was);
  }
  // the zoom at which today's laptop is as wide on the card as it is on the site
  static setToday(l, S) { l.camera.aspect = CARD.w / CARD.h; const e = l.extents(l.pose(S), 1); Laptop.today = CARD.laptop / ((e.x1 - e.x0) / 2 * CARD.w); }
}
