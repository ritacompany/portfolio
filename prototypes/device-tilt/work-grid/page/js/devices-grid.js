// Preview only: the live 3D laptop and phone in the work grid (version D, his Figma "new work section"), in the Framework and
// Haven squares. Tilt toward the cursor, drift back to a resting pose, drag to twist the pose. Runs inside the
// tuner's preview frame (../index.html, js/tuner.js): values arrive as messages and saved values are read at start.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MODELS = { laptop: '/_blob/3b53e39ed7b3e15d4e35937ac5e1c08e', phone: '/_blob/a9be4326d7c3b2379477944d92d8cfe5' };
const local = location.hostname === 'localhost';
const { DEFAULTS, KEY, MODEL_CASE } = globalThis.WG3D;
// the Haven phone's own screen: the welcome screen (his ask, 11 Dec), drawn from screens/haven-welcome.html
const WELCOME = 'assets/screens/haven-welcome.webp';
// the Mondai laptop's screen: his own picture (MKDAF.png, the green Mondai mark), saved from his tuner 14 Dec
const LAPTOP = 'assets/screens/laptop-screen.webp';
// the Haven phone's screen: his own picture (hvn.png), his 15 Dec Send back
const PHONE = 'assets/screens/phone-screen.webp';
const mark = {};
const TO = location.origin === 'null' ? '*' : location.origin;
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}').values || {}; } catch { return {}; } })();
const S = { ...DEFAULTS };
for (const k in saved) if (k in DEFAULTS && typeof saved[k] === typeof DEFAULTS[k]) S[k] = saved[k];
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rad = THREE.MathUtils.degToRad;
const qHover = new THREE.Quaternion(), qRest = new THREE.Quaternion(), qa = new THREE.Quaternion(), eu = new THREE.Euler();
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);
// a device's own hover setting: hv(d, 'Lift') is lapLift or phoneLift
const hv = (d, k) => S[(d.kind === 'laptop' ? 'lap' : 'phone') + k];
// The card's easing (--ease-quart-out, cubic-bezier(0.25, 1, 0.5, 1)) as a function, so the devices move on the same
// curve and the same duration (Hover timing) as the card's colour (his call, 12 Dec: one timing, in and out).
const bezier = (x1, y1, x2, y2) => {
  const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 30; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; } return f(y1, y2, t); };
};
const EASE = bezier(0.25, 1, 0.5, 1);
const keys = (kind) => kind === 'laptop' ? ['lapTurn', 'lapTip', 'lapLean'] : ['phoneTurn', 'phoneTip', 'phoneLean'];
const devices = [];
const LAY = { cardH: '--lay-card-h', padX: '--lay-pad-x', padY: '--lay-pad-y', kindGap: '--lay-kind-gap', arrow: '--lay-arrow',
  tagGap: '--lay-tag-gap', tagsUp: '--lay-tags-up', sqRound: '--lay-sq-r', titleY: '--lay-title-y', titleX: '--lay-title-x',
  secTop: '--lay-top', secBottom: '--lay-bottom', rule: '--lay-rule', fade: '--lay-fade' };

const css = document.createElement('style');
css.textContent = `
  .wg-card__media.dev3d { position: relative; cursor: grab; touch-action: pan-y; }
  .wg-card__media.dev3d.dragging { cursor: grabbing; }
  .dev3d canvas { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; display: block; pointer-events: none; }
  html[data-dev-square="off"] .dev3d .wg-card__ph { visibility: hidden; }
  /* Spacing, from the tuner: square size and square moved up or down (version D numbers) */
  /* square size and offset move only the hidden anchor square that places a device; a card with no device (Design
     system) keeps the Figma frame's square, his call 14 Dec: the layout is exactly the frame */
  .wg-page .dev3d .wg-card__ph { width: calc(46.82% * var(--sq-size, 1)); position: relative; top: calc(var(--sq-y, 0) * var(--k, 1px)); /* frame px, scaled with the window like the rest of the page */ }
`;
document.head.append(css);

function pose(d) {
  const [t, p, l] = keys(d.kind).map((k) => S[k]);
  qRest.setFromAxisAngle(AY, rad(t));
  qa.setFromAxisAngle(AX, rad(p)); qRest.premultiply(qa);
  qa.setFromAxisAngle(AZ, rad(l)); qRest.premultiply(qa);
  // hovered: the turn toward the pointer or the set pose, plus his extra tip and lean while hovered (d.h is 0 to 1)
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
  // the lid at rest, opened or closed further while hovered (Lid on hover)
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
  const [t, p, l] = keys(d.kind).map((k) => S[k]);
  qRest.setFromAxisAngle(AY, rad(t)); qa.setFromAxisAngle(AX, rad(p)); qRest.premultiply(qa); qa.setFromAxisAngle(AZ, rad(l)); qRest.premultiply(qa);
  const x = extents(d, qRest, 1);
  const wpx = (x.x1 - x.x0) / 2 * d.w, hpx = (x.y1 - x.y0) / 2 * d.hgt;
  // the square's exact place in the media, not offsetTop's whole pixels (a 0.1 px change in the headings tipped the
  // rounding); taken from its centre, which the hover's scale leaves where it is, and its unscaled width
  const pr = ph.getBoundingClientRect(), mr = d.media.getBoundingClientRect(), side = parseFloat(getComputedStyle(ph).width) || ph.offsetWidth;
  const bottom = (pr.top + pr.bottom) / 2 - mr.top + side / 2, centre = (pr.left + pr.right) / 2 - mr.left;
  const own = d.kind === 'laptop' ? S.lapSize : S.phoneSize;
  // never taller than the room above the square's bottom, never wider than the card
  d.zoom = Math.min(side * S.size * own / Math.max(wpx, hpx), bottom / hpx, d.w / wpx);
  d.cx = (x.x0 + x.x1) / 2;
  d.ax = (centre / d.w) * 2 - 1; d.by = 1 - (bottom / d.hgt) * 2; d.occl = 0; d.sitN = 0;
  // each device's own height (his ask, 11 Dec): plus raises it, in px, on top of the square and the rise in it
  const own_y = d.kind === 'laptop' ? S.lapY : S.phoneY; d.ownN = 0; // set after the bottom is measured
  // Parts hidden behind the body (the feet, when the laptop tips toward us) count in the vertex measure but are
  // never drawn, so the drawn bottom can sit higher than the measured one. Draw once, read the lowest drawn row
  // and carry the difference, so the visible bottom lands on the square's bottom edge.
  d.measuring = true; pose(d); place(d); d.renderer.render(d.scene, cam); d.measuring = false; // measured in the pose it is drawn in, without the hover's rise, shift and grow
  const gl = d.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let row = -1;
  for (let r = 0; r < h && row < 0; r++) for (let x = 0, i = r * w * 4 + 3; x < w; x++, i += 4) if (px[i] > 40) { row = r; break; }
  if (row >= 0) d.occl = (row / h) * 2 - 1 - d.by;
  let top = -1;
  for (let r = h - 1; r >= 0 && top < 0; r--) for (let x = 0, i = r * w * 4 + 3; x < w; x++, i += 4) if (px[i] > 40) { top = r; break; }
  // Spacing: a device smaller than the square can rise inside it (0 on the bottom edge, 50 centred, 100 at the
  // top). One bigger than the square stays on the bottom edge, so it never runs down into the text.
  const drawnH = row >= 0 && top >= row ? (top - row + 1) * d.hgt / h : 0;
  const rise = Math.min(1, Math.max(0, S.sit / 100)) * Math.max(0, side - drawnH);
  d.sitN = rise / d.hgt * 2;
  d.ownN = own_y / d.hgt * 2;
  // the gaps he sees: card heading to the drawn top, drawn bottom to the first line of text
  const text = (el) => { if (!el) return null; const rg = document.createRange(); rg.selectNodeContents(el); return rg.getBoundingClientRect(); };
  const mt = d.media.getBoundingClientRect().top, card = d.card;
  const head = text(card.querySelector('.wg-card__kind')) || text(card.querySelector('.wg-card__head'));
  const lines = [card.querySelector('.wg-card__desc'), card.querySelector('.wg-card__tags')].map(text).filter(Boolean);
  const drawnBottom = mt + bottom - rise - own_y, drawnTop = drawnBottom - drawnH;
  if (head && lines.length) d.gaps = { above: Math.round(drawnTop - head.bottom), below: Math.round(Math.min(...lines.map((r) => r.top)) - drawnBottom) };
  reportGaps();
}
let gapsQueued = 0;
function reportGaps() {
  if (gapsQueued || parent === window) return;
  gapsQueued = setTimeout(() => { gapsQueued = 0; parent.postMessage({ type: 'wg3d:gaps', gaps: Object.fromEntries(devices.filter((d) => d.gaps).map((d) => [d.kind, d.gaps])) }, TO); }, 60);
}
function place(d) {
  const cam = d.camera, sc = d.pivot.scale.x, e = extents(d, d.pivot.quaternion, sc), y0 = e.y0;
  // Grow from (his ask, 12 Dec): by default the bottom holds while it zooms, so it grows upward; 50 grows from the
  // middle, 100 holds the top and grows down. Rise and Move sideways shift it while hovered, in px.
  let grow = 0;
  if (sc !== 1 && hv(d, 'Grow') && !d.measuring) { const e1 = extents(d, d.pivot.quaternion, 1); grow = ((e.y1 - e.y0) - (e1.y1 - e1.y0)) * hv(d, 'Grow') / 100; }
  const h = d.measuring ? 0 : d.h || 0, riseN = h * hv(d, 'Rise') / d.hgt * 2, shiftN = h * hv(d, 'Shift') / d.w * 2;
  cam.zoom = d.zoom; cam.updateProjectionMatrix();
  const m = cam.projectionMatrix.elements;
  m[8] -= d.ax - d.zoom * d.cx + shiftN;
  m[9] -= d.by - d.occl - d.zoom * y0 + (d.sitN || 0) + (d.ownN || 0) + riseN - d.zoom * grow;
}

function makeDevice(card, kind) {
  const media = card.querySelector('.wg-card__media');
  media.classList.add('dev3d');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  media.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(-2, 3, 4); scene.add(key);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.01, 100);
  const pivot = new THREE.Group(); scene.add(pivot);
  const d = { kind, card, media, renderer, scene, camera, pivot, key, radius: 1, screens: [], body: [], cases: [],
              tx: 0, ty: 0, x: 0, y: 0, hover: 0, h: 0, raf: 0, ready: false, leaving: false, w: 0, hgt: 0 };
  // The device sits where the grey square is: its bottom on the square's bottom edge, so the gap to the text
  // below is always the square's gap, and centred on the square. Size 1 makes its larger side the square's side;
  // a bigger size grows it upward, never down into the text. The bottom is held while it turns and lifts.
  const draw = () => { if (!d.ready) return; place(d); renderer.render(scene, camera); };
  const resize = () => {
    const r = media.getBoundingClientRect(); if (!r.width) return;
    if (r.width !== d.w || r.height !== d.hgt) { d.w = r.width; d.hgt = r.height; renderer.setSize(r.width, r.height, false); }
    frame();
  };
  const frame = () => { if (d.w && d.ready) layout(d); };
  d.frame = frame; d.draw = draw;
  new ResizeObserver(() => { resize(); draw(); }).observe(media);

  new GLTFLoader().load(local ? `/dev3d/${kind}.glb` : MODELS[kind], (gltf) => {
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
        // the case: the laptop's space black aluminium shell (every part in that one colour), the phone's
        // aluminium sides and back glass. The bezel, keys, ports and lenses keep their own colour.
        const c = m.color, shell = kind === 'laptop'
          ? m.metalness === 1 && Math.abs(c.r - 0.048) < 0.002 && Math.abs(c.g - 0.044) < 0.002 && Math.abs(c.b - 0.05) < 0.002
          : ['Aluminum', 'Tint_back_glass', 'Frosted_glass'].includes(m.name);
        if (shell && !d.cases.includes(m)) { m.userData.base = c.clone(); d.cases.push(m); }
      }
    });
    if (kind === 'laptop') {
      // The lid opens on a hinge (his ask, 11 Dec): 0 closed on the keyboard, 180 lying flat behind it. The lid is
      // its own group in the model; it is hung on a pivot at the hinge line, found by fitting the closed lid onto
      // the keyboard deck (model units: the hinge runs along x at y -11.88, z -0.25; as modelled it is open 110.4).
      const lid = model.getObjectByName('ctmNimOYaZdxEUt');
      if (lid) {
        const hinge = new THREE.Group(); hinge.position.set(0, -11.88, -0.25);
        lid.parent.add(hinge); hinge.add(lid); lid.position.set(0, 11.88, 0.25);
        d.hinge = hinge;
      }
      // a bounding box shell in the model draws nothing but would count in the measure; leave it out
      const shell = model.getObjectByName('hGqoleCIyMRvmMk'); if (shell) shell.visible = false;
    }
    pivot.updateMatrixWorld(true);
    const meshes = []; let total = 0;
    model.traverse((o) => { if (o.isMesh && o.visible && o.material && o.material.opacity !== 0) { meshes.push(o); total += o.geometry.attributes.position.count; } });
    d.sampled = meshes; d.stride = Math.max(1, Math.ceil(total / 4000));
    sample(d);
    d.ready = true; resize(); schedule();
    showScreen(d);
  });

  if (canHover && !still) {
    // On hover (his call, 11 Dec): by default the device does not follow the pointer; it turns to a set pose
    // (Turn sideways) and grows, then drifts back when the pointer leaves. Follows the pointer is still an option.
    card.addEventListener('pointerenter', () => {
      d.hover = 1; d.leaving = false;
      if (S.hoverMode === 'pose') { d.tx = 1; d.ty = 0; }
      retarget(d, true);
    });
    card.addEventListener('pointermove', (e) => {
      if (S.hoverMode === 'pose') return;
      const r = media.getBoundingClientRect();
      d.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      d.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      retarget(d);
    });
    card.addEventListener('pointerleave', () => {
      d.hover = 0; if (S.leave === 'back' || S.hoverMode === 'pose') { d.tx = 0; d.ty = 0; d.leaving = true; } retarget(d, true);
    });
  }
  // drag the device to twist its resting pose; Shift leans it. A drag never opens the card's link.
  let drag = null, moved = false;
  media.addEventListener('pointerdown', (e) => {
    if (!d.ready || e.button !== 0) return;
    const [t, p, l] = keys(kind);
    drag = { x: e.clientX, y: e.clientY, t: S[t], p: S[p], l: S[l] }; moved = false;
    media.setPointerCapture(e.pointerId); media.classList.add('dragging'); e.preventDefault();
  });
  media.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const [t, p, l] = keys(kind), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
    const c = (v, m) => Math.max(-m, Math.min(m, Math.round(v * 10) / 10));
    if (e.shiftKey) S[l] = c(drag.l + dx * 0.3, 60);
    else { S[t] = c(drag.t + dx * 0.4, 180); S[p] = c(drag.p + dy * 0.3, 70); }
    layout(d); pose(d); draw();
  });
  const end = () => {
    if (!drag) return; drag = null; media.classList.remove('dragging');
    const [t, p, l] = keys(kind);
    if (parent !== window) parent.postMessage({ type: 'wg3d:pose', values: { [t]: S[t], [p]: S[p], [l]: S[l] } }, TO);
  };
  media.addEventListener('pointerup', end); media.addEventListener('pointercancel', end);
  card.addEventListener('click', (e) => { e.preventDefault(); moved = false; }, true); // preview: cards go nowhere
  card.addEventListener('dragstart', (e) => e.preventDefault());
  devices.push(d);
}

// Screen pictures: his own upload (from the tuner) or the starting one: the Mondai screen on the laptop, the Haven
// welcome screen on the phone. A picture is drawn the way the model's own is (no flip, sRGB), and the tuner has
// already cropped it to the screen's shape, so nothing stretches.
const uploads = {}, welcome = { tex: null, wait: null };
// The phone's Dynamic Island: the model has only the sensor ring and the camera lens over the screen, so on a light
// or coloured picture they showed as an outline and a dot (his catch, 11 Dec). Like the real phone, the picture
// gets a black pill behind them: placed from the lens position on the screen (u 0.609, v 0.039) and the ring's span
// as drawn, in screen UV (0 at the top left).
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
  if (!d.ready) return;
  let tex = d.modelScreen;
  if (uploads[d.kind]) tex = uploads[d.kind];
  else if (d.kind === 'laptop') {
    mark.wait ||= fetch(LAPTOP).then((r) => r.blob()).then((b) => texFrom(b, 'laptop')).then((t) => (mark.tex = t)).catch(() => null);
    tex = (await mark.wait) || d.modelScreen;
    if (uploads[d.kind]) tex = uploads[d.kind];
  } else if (d.kind === 'phone') {
    welcome.wait ||= fetch(PHONE).then((r) => r.blob()).then((b) => texFrom(b, 'phone')).then((t) => (welcome.tex = t)).catch(() => null);
    tex = (await welcome.wait) || d.modelScreen;
    if (uploads[d.kind]) tex = uploads[d.kind];
  }
  const o = d.modelScreen;
  tex.wrapS = o.wrapS; tex.wrapT = o.wrapT; tex.anisotropy = o.anisotropy;
  for (const m of d.screens) if (m.map !== tex) { m.map = tex; m.needsUpdate = true; }
  d.screenIs = uploads[d.kind] ? 'upload' : d.kind === 'phone' && tex === welcome.tex ? 'welcome' : d.kind === 'laptop' && tex === mark.tex ? 'mark' : 'model';
  d.draw();
}

// One clock with the card (his call, 12 Dec): entering or leaving a card, the device's move is driven by the card's
// own colour transition as it plays, its eased progress, so they start, run, reverse and end together at any Hover
// timing. The card's hover class is set before this runs (its listener comes first), so the transition exists.
// Without one (timing 0, or a pointer move in Follows the pointer) the move runs Hover timing on the card's curve.
function cardFade(d) {
  return d.card.getAnimations().find((a) => a.transitionProperty === 'background-color' && a.playState === 'running') || null;
}
function retarget(d, withCard = false) {
  d.move = { t0: performance.now(), from: { x: d.x, y: d.y, h: d.h }, to: { x: d.tx, y: d.ty, h: d.hover }, anim: withCard ? cardFade(d) : null };
  kick(d);
}
function progress(m) {
  if (m.anim) {
    // the eased progress; none yet means the transition has not started its first frame, so the device has not either
    if (m.anim.playState === 'running') return m.anim.effect.getComputedTiming().progress ?? 0;
    return 1; // finished, or replaced by the reverse transition (which arrives with its own retarget)
  }
  const dur = S.fade; return dur > 0 ? EASE(Math.min(1, (performance.now() - m.t0) / dur)) : 1;
}
function step(d) {
  const m = d.move; let done = true;
  if (m) {
    const e = progress(m); done = e >= 1 && (!m.anim || m.anim.playState !== 'running');
    d.x = m.from.x + (m.to.x - m.from.x) * e; d.y = m.from.y + (m.to.y - m.from.y) * e; d.h = m.from.h + (m.to.h - m.from.h) * e;
    if (done) { d.x = m.to.x; d.y = m.to.y; d.h = m.to.h; }
  }
  if (d.kind === 'laptop') setLid(d);
  pose(d); d.pivot.scale.setScalar(1 + (hv(d, 'Lift') - 1) * d.h); d.draw();
  d.raf = done ? 0 : requestAnimationFrame(() => step(d));
}
function kick(d) { if (d.ready && !d.raf) d.raf = requestAnimationFrame(() => step(d)); }

// slider changes are drawn once per frame, however fast the slider fires
let pending = 0;
function schedule() { if (!pending) pending = requestAnimationFrame(() => { pending = 0; apply(); }); }
function apply() {
  const root = document.documentElement;
  root.dataset.devSquare = S.square;
  const pg = document.querySelector('.wg-page');
  pg?.style.setProperty('--sq-size', S.sqSize); pg?.style.setProperty('--sq-y', S.sqY);
  // the Layout tab: each number to its --lay-* variable in css/d.css
  for (const [k, v] of Object.entries(LAY)) pg?.style.setProperty(v, S[k]);
  document.querySelector('.wg-page')?.classList.toggle('wg-dark', S.theme === 'dark');
  for (const d of devices) {
    d.scene.environmentIntensity = S.light; d.key.intensity = 1.2 * S.light;
    for (const m of d.screens) m.color.setScalar(S.screen);
    for (const m of d.body) { m.roughness = 1 - (1 - m.userData.rough) * S.shine; m.envMapIntensity = 0.35 + 0.65 * S.shine; }
    // case colour: the picked colour over the model's own, per part, so the model's own colour leaves it as modelled
    const pick = new THREE.Color(d.kind === 'laptop' ? S.lapCase : S.phoneCase), ref = new THREE.Color(MODEL_CASE[d.kind]);
    for (const m of d.cases) {
      const b = m.userData.base, k = (p, r) => (r > 1e-4 ? p / r : 1);
      m.color.setRGB(Math.min(1, b.r * k(pick.r, ref.r)), Math.min(1, b.g * k(pick.g, ref.g)), Math.min(1, b.b * k(pick.b, ref.b)));
    }
    if (d.ready) { setLid(d); d.frame(); pose(d); d.draw(); }
  }
}

const cards = document.querySelectorAll('.wg-card');
// The card hover (his ask, 11 Dec): the site's stylesheet turns a card over only from 1200 up, so in this preview
// the card takes the same state from the pointer at every width (touch never sets it).
for (const c of cards) {
  c.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') c.classList.add('is-hover'); });
  c.addEventListener('pointerleave', () => c.classList.remove('is-hover'));
}
const framework = [...cards].find((c) => c.dataset.card === 'framework');
const haven = [...cards].find((c) => c.dataset.card === 'haven');
if (framework) makeDevice(framework, 'laptop');
if (haven) makeDevice(haven, 'phone');
apply();
// a face that loads late (the bold headings) moves the square by a pixel without resizing the media, which the
// resize observer does not see: lay the devices out again whenever fonts finish loading
document.fonts?.ready.then(schedule); document.fonts?.addEventListener('loadingdone', schedule);

// values from the tuner, drawn once per frame however fast they arrive
addEventListener('message', (e) => {
  if ((e.source !== parent && e.source !== window) || !e.data || e.data.type !== 'wg3d:set') return;
  for (const [k, v] of Object.entries(e.data.values || {})) if (k in DEFAULTS && typeof v === typeof DEFAULTS[k]) S[k] = v;
  schedule(); devices.forEach(kick);
});
// a screen picture from the tuner (a cropped image), or null for the starting one
addEventListener('message', async (e) => {
  if ((e.source !== parent && e.source !== window) || !e.data || e.data.type !== 'wg3d:screen') return;
  const { kind, blob } = e.data;
  if (!['laptop', 'phone'].includes(kind)) return;
  const old = uploads[kind];
  uploads[kind] = blob ? await texFrom(blob, kind) : null;
  for (const d of devices) if (d.kind === kind) await showScreen(d);
  old?.dispose();
});
// tell the tuner how tall the page is, so the preview frame can show all of it
const report = () => { if (parent !== window) parent.postMessage({ type: 'wg3d:height', h: Math.ceil(document.querySelector('.wg').getBoundingClientRect().bottom + scrollY + parseFloat(getComputedStyle(document.querySelector('.wg-page')).paddingBottom)) }, TO); };
new ResizeObserver(report).observe(document.body); report();
window.__wg3d = { S, devices, uploads, welcome };
