// The 3D laptop (Framework card) and phone (Haven card) in the home page's work section. Ported from his merged
// prototype, prototypes/device-tilt/work-grid/page/js/devices-grid.js, with his final values of 14 Dec baked in
// (page/js/defaults.js) and every part of the tuning panel left out. Loaded by js/work-grid.js once the section nears the screen.
//
// Placement (his ask, 10 Dec): each device stands where the card's square is. Its drawn bottom sits on the square's
// bottom edge, so the gap to the tags is the square's gap at every width and while it turns or grows on hover. At
// size 1 its longer side equals the square's side; bigger sizes grow upward. Parts hidden behind the body (the
// laptop's feet) are measured out from the drawn pixels.
// Hover (his calls, 11 and 12 Dec): the device turns to a set pose and grows while the card is hovered, on the card's
// own colour transition, so colour and motion start, run, reverse and stop together. Touch and reduced motion: no
// hover motion.
import * as THREE from '../vendor/three-0.170/three.module.min.js';
import { GLTFLoader } from '../vendor/three-0.170/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from '../vendor/three-0.170/addons/environments/RoomEnvironment.js';

// paths from this file, so the page works wherever it is served from (the site, or a review preview)
const at = (f) => new URL(`../assets/work/${f}`, import.meta.url).href;
const MODELS = { laptop: at('laptop.glb'), phone: at('phone.glb') };
// the screens are his own pictures (his 15 Dec Send back): the green Mondai mark on the laptop (MKDAF.png) and
// the Haven welcome screen on the phone (hvn.png), since 2 Jan without the notch that was painted in it
const SCREENS = { laptop: at('laptop-screen.webp'), phone: at('phone-screen-haven.webp') };
const MODEL_CASE = { laptop: '#3e3b3f', phone: '#cdcdcd' };
// his final values (page/js/defaults.js, 14 Dec); the hover timing is css/work-grid.css --wg-fade
const S = {
  lapSize: 1.14, lapY: 12, lapOpen: 103.2, lapTurn: -25, lapTip: -2.5, lapLean: 4.6, lapCase: '#39363a',
  lapLift: 1.135, lapGrow: 14, lapSide: 9.4, lapUpdown: 15, lapRise: 0, lapShift: 0, lapHoverTip: 0, lapHoverLean: 0, lapHoverLid: 0,
  phoneSize: 0.85, phoneY: 21, phoneTurn: 0, phoneTip: -21.7, phoneLean: 0.4, phoneCase: '#5d4fc4',
  phoneLift: 1.194, phoneGrow: 0, phoneSide: 0, phoneUpdown: 13.1, phoneRise: -10, phoneShift: 0, phoneHoverTip: -14.4, phoneHoverLean: 0,
  size: 1.1, sit: 16, fade: 668, camHeight: 17.7, shine: 0.33, light: 0.9, screen: 1,
};
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rad = THREE.MathUtils.degToRad;
const qHover = new THREE.Quaternion(), qRest = new THREE.Quaternion(), qa = new THREE.Quaternion(), eu = new THREE.Euler();
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);
const hv = (d, k) => S[(d.kind === 'laptop' ? 'lap' : 'phone') + k];
// the card's easing (--ease-quart-out) as a function, for a move that has no card transition to follow
const bezier = (x1, y1, x2, y2) => {
  const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 30; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; } return f(y1, y2, t); };
};
const EASE = bezier(0.25, 1, 0.5, 1);
const keys = (kind) => kind === 'laptop' ? ['lapTurn', 'lapTip', 'lapLean'] : ['phoneTurn', 'phoneTip', 'phoneLean'];
const devices = [];

function restPose(d) {
  const [t, p, l] = keys(d.kind).map((k) => S[k]);
  qRest.setFromAxisAngle(AY, rad(t));
  qa.setFromAxisAngle(AX, rad(p)); qRest.premultiply(qa);
  qa.setFromAxisAngle(AZ, rad(l)); qRest.premultiply(qa);
}
function pose(d) {
  restPose(d);
  // hovered: the set turn plus the extra tip and lean while hovered (d.h runs 0 to 1)
  qHover.setFromEuler(eu.set(rad(d.y * hv(d, 'Updown') + d.h * hv(d, 'HoverTip')), rad(d.x * hv(d, 'Side')), rad(d.h * hv(d, 'HoverLean'))));
  d.pivot.quaternion.copy(qRest).premultiply(qHover);
}

// the points that measure the device, in the pivot's own space; taken again whenever the lid moves
function sample(d) {
  d.pivot.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(d.pivot.matrixWorld).invert(), pts = [], v = new THREE.Vector3();
  for (const o of d.sampled) {
    const a = o.geometry.attributes.position;
    for (let i = 0; i < a.count; i += d.stride) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv); pts.push(v.x, v.y, v.z); }
  }
  d.pts = new Float32Array(pts);
}
const LID_AS_MODELLED = 110.4;
function setLid(d) {
  const open = Math.max(0, Math.min(180, S.lapOpen + (d.h || 0) * S.lapHoverLid));
  if (!d.hinge || d.lidAt === open) return;
  d.lidAt = open;
  d.hinge.rotation.x = rad(LID_AS_MODELLED - open);
  sample(d);
}

const vp = new THREE.Matrix4(), pv = new THREE.Vector3();
// extents of the device on screen, in clip units at zoom 1, for a given turn and scale
function extents(d, q, sc) {
  const cam = d.camera; cam.zoom = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; const P = d.pts;
  for (let i = 0; i < P.length; i += 3) {
    pv.set(P[i], P[i + 1], P[i + 2]).applyQuaternion(q).multiplyScalar(sc).applyMatrix4(vp);
    if (pv.x < x0) x0 = pv.x; if (pv.x > x1) x1 = pv.x; if (pv.y < y0) y0 = pv.y; if (pv.y > y1) y1 = pv.y;
  }
  return { x0, x1, y0, y1 };
}
function layout(d) {
  const cam = d.camera, ph = d.media.querySelector('.wg-card__ph');
  cam.aspect = d.w / Math.max(1, d.hgt);
  const dist = d.radius * 4, e = rad(S.camHeight);
  cam.position.set(0, Math.sin(e) * dist, Math.cos(e) * dist); cam.lookAt(0, 0, 0);
  restPose(d);
  const x = extents(d, qRest, 1);
  const wpx = (x.x1 - x.x0) / 2 * d.w, hpx = (x.y1 - x.y0) / 2 * d.hgt;
  // the square's exact place in the media, from its centre (which the hover's scale leaves where it is) and its
  // unscaled width
  const pr = ph.getBoundingClientRect(), mr = d.media.getBoundingClientRect(), side = parseFloat(getComputedStyle(ph).width) || ph.offsetWidth;
  const bottom = (pr.top + pr.bottom) / 2 - mr.top + side / 2, centre = (pr.left + pr.right) / 2 - mr.left;
  const own = d.kind === 'laptop' ? S.lapSize : S.phoneSize;
  // never taller than the room above the square's bottom, never wider than the card
  d.zoom = Math.min(side * S.size * own / Math.max(wpx, hpx), bottom / hpx, d.w / wpx);
  d.cx = (x.x0 + x.x1) / 2;
  d.ax = (centre / d.w) * 2 - 1; d.by = 1 - (bottom / d.hgt) * 2; d.occl = 0; d.sitN = 0; d.ownN = 0;
  // Draw once in the resting pose and read the lowest and highest drawn rows: parts hidden behind the body count in
  // the vertex measure but never draw, so the visible bottom is put on the square's bottom edge from the pixels.
  d.measuring = true; pose(d); place(d); d.renderer.render(d.scene, cam); d.measuring = false;
  const gl = d.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let row = -1;
  for (let r = 0; r < h && row < 0; r++) for (let c = 0, i = r * w * 4 + 3; c < w; c++, i += 4) if (px[i] > 40) { row = r; break; }
  if (row >= 0) d.occl = (row / h) * 2 - 1 - d.by;
  let top = -1;
  for (let r = h - 1; r >= 0 && top < 0; r--) for (let c = 0, i = r * w * 4 + 3; c < w; c++, i += 4) if (px[i] > 40) { top = r; break; }
  // a device smaller than the square rises in it by his "sit" share; one bigger stays on the bottom edge
  const drawnH = row >= 0 && top >= row ? (top - row + 1) * d.hgt / h : 0;
  const rise = Math.min(1, Math.max(0, S.sit / 100)) * Math.max(0, side - drawnH);
  d.sitN = rise / d.hgt * 2;
  d.ownN = (d.kind === 'laptop' ? S.lapY : S.phoneY) / d.hgt * 2; // each device's own height, plus raises it
  d.rest = { bottom: mr.top + bottom - rise - (d.kind === 'laptop' ? S.lapY : S.phoneY), drawnH, squareBottom: mr.top + bottom };
}
function place(d) {
  const cam = d.camera, sc = d.pivot.scale.x, e = extents(d, d.pivot.quaternion, sc), y0 = e.y0;
  // Grow from: 0 holds the bottom while it zooms, so it grows upward. Rise and Move sideways shift it while hovered.
  let grow = 0;
  if (sc !== 1 && hv(d, 'Grow') && !d.measuring) { const e1 = extents(d, d.pivot.quaternion, 1); grow = ((e.y1 - e.y0) - (e1.y1 - e1.y0)) * hv(d, 'Grow') / 100; }
  const h = d.measuring ? 0 : d.h || 0, riseN = h * hv(d, 'Rise') / d.hgt * 2, shiftN = h * hv(d, 'Shift') / d.w * 2;
  cam.zoom = d.zoom; cam.updateProjectionMatrix();
  const m = cam.projectionMatrix.elements;
  m[8] -= d.ax - d.zoom * d.cx + shiftN;
  m[9] -= d.by - d.occl - d.zoom * y0 + (d.sitN || 0) + (d.ownN || 0) + riseN - d.zoom * grow;
}

// A picture drawn the way the model's own screen is (no flip, sRGB). The phone's model has only the sensor ring and
// lens over the screen, so the picture gets a black Dynamic Island pill behind them (his catch, 11 Dec), in screen UV.
const ISLAND = { u0: 0.338, u1: 0.662, v0: 0.015, v1: 0.063 };
async function texFrom(blob, kind) {
  const bmp = await createImageBitmap(blob, { imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  let src = bmp;
  if (kind === 'phone') {
    const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height;
    const g = cv.getContext('2d'), W = cv.width, H = cv.height;
    g.drawImage(bmp, 0, 0);
    const x = ISLAND.u0 * W, y = ISLAND.v0 * H, w = (ISLAND.u1 - ISLAND.u0) * W, h = (ISLAND.v1 - ISLAND.v0) * H;
    g.fillStyle = '#000'; g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill();
    src = cv;
  }
  const t = src === bmp ? new THREE.Texture(bmp) : new THREE.CanvasTexture(src);
  t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
async function showScreen(d) {
  if (!SCREENS[d.kind]) { d.screenIs = 'model'; return; }
  const tex = await fetch(SCREENS[d.kind]).then((r) => (r.ok ? r.blob() : null)).then((b) => b && texFrom(b, d.kind)).catch(() => null);
  if (!tex) return; // keeps the model's own screen
  const o = d.modelScreen;
  tex.wrapS = o.wrapS; tex.wrapT = o.wrapT; tex.anisotropy = o.anisotropy;
  for (const m of d.screens) { m.map = tex; m.needsUpdate = true; }
  d.screenIs = 'his';
  d.draw();
}

// The look: light, shine, case colour (the picked colour over the model's own, per part) and screen brightness.
function finish(d) {
  d.scene.environmentIntensity = S.light; d.key.intensity = 1.2 * S.light;
  for (const m of d.screens) m.color.setScalar(S.screen);
  for (const m of d.body) { m.roughness = 1 - (1 - m.userData.rough) * S.shine; m.envMapIntensity = 0.35 + 0.65 * S.shine; }
  const pick = new THREE.Color(d.kind === 'laptop' ? S.lapCase : S.phoneCase), ref = new THREE.Color(MODEL_CASE[d.kind]);
  for (const m of d.cases) {
    const b = m.userData.base, k = (p, r) => (r > 1e-4 ? p / r : 1);
    m.color.setRGB(Math.min(1, b.r * k(pick.r, ref.r)), Math.min(1, b.g * k(pick.g, ref.g)), Math.min(1, b.b * k(pick.b, ref.b)));
  }
}

function makeDevice(card, kind) {
  const media = card.querySelector('.wg-card__media');
  media.classList.add('has-device');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(-2, 3, 4); scene.add(key);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.01, 100);
  const pivot = new THREE.Group(); scene.add(pivot);
  const d = { kind, card, media, renderer, scene, camera, pivot, key, radius: 1, screens: [], body: [], cases: [],
              x: 0, y: 0, hover: 0, h: 0, raf: 0, ready: false, w: 0, hgt: 0 };
  const draw = () => { if (!d.ready) return; place(d); renderer.render(scene, camera); };
  const frame = () => { if (d.w && d.ready) layout(d); };
  const resize = () => {
    const r = media.getBoundingClientRect(); if (!r.width) return;
    if (r.width !== d.w || r.height !== d.hgt) { d.w = r.width; d.hgt = r.height; renderer.setSize(r.width, r.height, false); }
    frame();
  };
  d.frame = frame; d.draw = draw; d.resize = resize;

  new GLTFLoader().load(MODELS[kind], (gltf) => {
    const model = gltf.scene, box = new THREE.Box3().setFromObject(model);
    model.position.sub(box.getCenter(new THREE.Vector3())); pivot.add(model);
    d.radius = box.getSize(new THREE.Vector3()).length() / 2;
    model.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const m = o.material;
      if (m.name === 'screen') {
        const tex = m.emissiveMap; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const flat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: m.side });
        flat.name = 'screen'; o.material = flat; d.screens.push(flat); d.modelScreen = tex;
      } else if (m.transmission > 0 || m.name === 'Glass') {
        m.transmission = 0; m.transparent = true; m.opacity = 0; m.depthWrite = false;
      } else {
        m.userData.rough = m.roughness ?? 0.5; d.body.push(m);
        // the case: the laptop's space black aluminium shell, the phone's aluminium sides and back glass
        const c = m.color, shell = kind === 'laptop'
          ? m.metalness === 1 && Math.abs(c.r - 0.048) < 0.002 && Math.abs(c.g - 0.044) < 0.002 && Math.abs(c.b - 0.05) < 0.002
          : ['Aluminum', 'Tint_back_glass', 'Frosted_glass'].includes(m.name);
        if (shell && !d.cases.includes(m)) { m.userData.base = c.clone(); d.cases.push(m); }
      }
    });
    if (kind === 'laptop') {
      // the lid hangs on a pivot at the hinge line, fitted to the model (it is modelled open 110.4)
      const lid = model.getObjectByName('ctmNimOYaZdxEUt');
      if (lid) {
        const hinge = new THREE.Group(); hinge.position.set(0, -11.88, -0.25);
        lid.parent.add(hinge); hinge.add(lid); lid.position.set(0, 11.88, 0.25);
        d.hinge = hinge;
      }
      // a bounding box shell in the model draws nothing but would count in the measure
      const shell = model.getObjectByName('hGqoleCIyMRvmMk'); if (shell) shell.visible = false;
    }
    pivot.updateMatrixWorld(true);
    const meshes = []; let total = 0;
    model.traverse((o) => { if (o.isMesh && o.visible && o.material && o.material.opacity !== 0) { meshes.push(o); total += o.geometry.attributes.position.count; } });
    d.sampled = meshes; d.stride = Math.max(1, Math.ceil(total / 4000));
    sample(d);
    finish(d);
    if (kind === 'laptop') setLid(d);
    if (kind === 'phone') renderer.domElement.style.visibility = 'hidden'; // until it is dressed, so its old look never flashes
    media.prepend(renderer.domElement);
    d.ready = true; resize(); pose(d); draw();
    new ResizeObserver(() => { resize(); draw(); }).observe(media);
    const shown = showScreen(d);
    // the phone's look (the pick "Glossy", 2 Jan): js/phone-look.js. If it fails, the phone shows as it was
    if (kind === 'phone') shown.then(() => import('./phone-look.js')).then((m) => m.dress(m.PICKED, { device: d, screen: SCREENS.phone }))
      .catch(() => {}).then(() => { renderer.domElement.style.visibility = ''; });
  }, undefined, () => { renderer.dispose(); media.classList.remove('has-device'); }); // the frame's square comes back

  if (canHover && !still) {
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      d.hover = 1; retarget(d, true);
    });
    card.addEventListener('pointerleave', () => { d.hover = 0; retarget(d, true); });
  }
  devices.push(d);
}

// One clock with the card (his call, 12 Dec): entering or leaving, the device's move follows the card's own colour
// transition as it plays, its eased progress. Without one (it has not started, or the timing is 0) the move runs the
// hover timing on the card's curve.
function cardFade(d) {
  return d.card.getAnimations().find((a) => a.transitionProperty === 'background-color' && a.playState === 'running') || null;
}
function retarget(d, withCard = false) {
  d.move = { t0: performance.now(), from: { h: d.h }, to: { h: d.hover }, anim: withCard ? cardFade(d) : null };
  kick(d);
}
function progress(m) {
  if (m.anim) return m.anim.playState === 'running' ? m.anim.effect.getComputedTiming().progress ?? 0 : 1;
  return S.fade > 0 ? EASE(Math.min(1, (performance.now() - m.t0) / S.fade)) : 1;
}
function step(d) {
  const m = d.move; let done = true;
  if (m) {
    const e = progress(m); done = e >= 1 && (!m.anim || m.anim.playState !== 'running');
    d.h = done ? m.to.h : m.from.h + (m.to.h - m.from.h) * e;
    d.x = d.h; // the set pose: turned fully sideways at full hover
  }
  if (d.kind === 'laptop') setLid(d);
  pose(d); d.pivot.scale.setScalar(1 + (hv(d, 'Lift') - 1) * d.h); d.draw();
  d.raf = done ? 0 : requestAnimationFrame(() => step(d));
}
function kick(d) { if (d.ready && !d.raf) d.raf = requestAnimationFrame(() => step(d)); }

export function start(section) {
  const cards = [...section.querySelectorAll('.wg-card')];
  const framework = cards.find((c) => c.dataset.card === 'framework');
  const haven = cards.find((c) => c.dataset.card === 'haven');
  try {
    if (framework) makeDevice(framework, 'laptop');
    if (haven) makeDevice(haven, 'phone');
  } catch { return; } // no WebGL after all: the squares stay
  // a face that loads late moves the square by a pixel without resizing the media: lay out again when fonts land
  const again = () => devices.forEach((d) => { if (d.ready) { d.frame(); d.draw(); } });
  document.fonts?.ready.then(again); document.fonts?.addEventListener('loadingdone', again);
  window.__workDevices = devices; // read by the section's checks (reports/work-section-2026-12-14/check.mjs)
}
