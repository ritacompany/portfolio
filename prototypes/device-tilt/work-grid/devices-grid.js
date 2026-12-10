// Preview only: the live 3D laptop and phone in the work grid (version C, PR 102), in the Framework and
// Haven squares. Tilt toward the cursor, drift back to a resting pose, drag to twist the pose, sizes on sliders.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MODELS = { laptop: '/_blob/3b53e39ed7b3e15d4e35937ac5e1c08e', phone: '/_blob/a9be4326d7c3b2379477944d92d8cfe5' };
const local = location.hostname === 'localhost';
// starting values: his last settings on the Device tilt test page
const S = {
  side: 21, updown: 10, follow: 0.1, lift: 1.04, leave: 'back', back: 0.02,
  lapTurn: 28, lapTip: 40, lapLean: -6, phoneTurn: -2, phoneTip: -5, phoneLean: 8,
  size: 1, lapSize: 1, phoneSize: 1, square: 'off', theme: localStorage.getItem('wg3d-theme') === 'dark' ? 'dark' : 'light',
  camHeight: 10, shine: 0.2, light: 0.8, screen: 1,
};
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rad = THREE.MathUtils.degToRad;
const qHover = new THREE.Quaternion(), qRest = new THREE.Quaternion(), qa = new THREE.Quaternion(), eu = new THREE.Euler();
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);
const keys = (kind) => kind === 'laptop' ? ['lapTurn', 'lapTip', 'lapLean'] : ['phoneTurn', 'phoneTip', 'phoneLean'];
const devices = [];

const css = document.createElement('style');
css.textContent = `
  .wg-card__media.dev3d { position: relative; cursor: grab; touch-action: pan-y; }
  .wg-card__media.dev3d.dragging { cursor: grabbing; }
  .dev3d canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
  html[data-dev-square="off"] .dev3d .wg-card__ph { visibility: hidden; }
  /* The site cursor hides the system pointer everywhere and draws its own under the panel, so over the
     panel the pointer vanished. The panel gets the system pointer back. */
  html.has-site-cursor .ep, html.has-site-cursor .ep * { cursor: auto !important; }
  html.has-site-cursor .ep :is(button, select, [role="tab"], summary) { cursor: pointer !important; }
  html.has-site-cursor .ep input[type="range"] { cursor: ew-resize !important; }
  html.has-site-cursor .ep :is(input[type="text"], textarea) { cursor: text !important; }
  html.has-site-cursor body:has(.ep:hover) .site-cursor { opacity: 0 !important; }
  /* the light and dark versions, switched from a tab bar at the top */
  .wg-tabs { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 2147483050;
    display: flex; gap: 2px; padding: 3px; border-radius: 999px; background: #17171a; box-shadow: 0 0 0 1px #2a2a2e, 0 8px 24px rgb(0 0 0 / 0.18);
    font: 500 13px/1 Satoshi, system-ui, sans-serif; letter-spacing: 0.01em; }
  .wg-tabs button { appearance: none; border: 0; border-radius: 999px; padding: 9px 16px; background: transparent; color: #9a9aa3; font: inherit; }
  .wg-tabs button:hover { color: #f2f1f8; }
  .wg-tabs button[aria-selected="true"] { background: #f2f1f8; color: #040405; }
  .wg-tabs button:focus-visible { outline: 2px solid #f2f1f8; outline-offset: 2px; }
  html.has-site-cursor .wg-tabs, html.has-site-cursor .wg-tabs * { cursor: pointer !important; }
  html.has-site-cursor body:has(.wg-tabs:hover) .site-cursor { opacity: 0 !important; }
`;
document.head.append(css);

function pose(d) {
  const [t, p, l] = keys(d.kind).map((k) => S[k]);
  qRest.setFromAxisAngle(AY, rad(t));
  qa.setFromAxisAngle(AX, rad(p)); qRest.premultiply(qa);
  qa.setFromAxisAngle(AZ, rad(l)); qRest.premultiply(qa);
  qHover.setFromEuler(eu.set(rad(d.y * S.updown), rad(d.x * S.side), 0));
  d.pivot.quaternion.copy(qRest).premultiply(qHover);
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
  const side = ph.offsetWidth, bottom = ph.offsetTop + ph.offsetHeight, centre = ph.offsetLeft + side / 2;
  const own = d.kind === 'laptop' ? S.lapSize : S.phoneSize;
  // never taller than the room above the square's bottom, never wider than the card
  d.zoom = Math.min(side * S.size * own / Math.max(wpx, hpx), bottom / hpx, d.w / wpx);
  d.cx = (x.x0 + x.x1) / 2;
  d.ax = (centre / d.w) * 2 - 1; d.by = 1 - (bottom / d.hgt) * 2;
}
function place(d) {
  const cam = d.camera, y0 = extents(d, d.pivot.quaternion, d.pivot.scale.x).y0;
  cam.zoom = d.zoom; cam.updateProjectionMatrix();
  const m = cam.projectionMatrix.elements;
  m[8] -= d.ax - d.zoom * d.cx; m[9] -= d.by - d.zoom * y0;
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
  const d = { kind, card, media, renderer, scene, camera, pivot, key, radius: 1, screens: [], body: [],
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
        flat.name = 'screen'; o.material = flat; d.screens.push(flat);
      } else if (m.transmission > 0 || m.name === 'Glass') {
        m.transmission = 0; m.transparent = true; m.opacity = 0; m.depthWrite = false;
      } else { m.userData.rough = m.roughness ?? 0.5; d.body.push(m); }
    });
    pivot.updateMatrixWorld(true);
    const meshes = []; let total = 0;
    model.traverse((o) => { if (o.isMesh && o.material && o.material.opacity !== 0) { meshes.push(o); total += o.geometry.attributes.position.count; } });
    const stride = Math.max(1, Math.ceil(total / 4000)), pts = [], v = new THREE.Vector3();
    for (const o of meshes) {
      const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i += stride) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); pts.push(v.x, v.y, v.z); }
    }
    d.pts = new Float32Array(pts);
    d.ready = true; resize(); schedule();
  });

  if (canHover && !still) {
    card.addEventListener('pointerenter', () => { d.hover = 1; d.leaving = false; kick(d); });
    card.addEventListener('pointermove', (e) => {
      const r = media.getBoundingClientRect();
      d.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      d.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick(d);
    });
    card.addEventListener('pointerleave', () => {
      d.hover = 0; if (S.leave === 'back') { d.tx = 0; d.ty = 0; d.leaving = true; } kick(d);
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
    const [t, p, l] = keys(kind), g = window.EditPanel && window.EditPanel.group('device-grid');
    if (g) g.set({ [t]: S[t], [p]: S[p], [l]: S[l] });
  };
  media.addEventListener('pointerup', end); media.addEventListener('pointercancel', end);
  card.addEventListener('click', (e) => { e.preventDefault(); moved = false; }, true); // preview: cards go nowhere
  card.addEventListener('dragstart', (e) => e.preventDefault());
  devices.push(d);
}

function step(d) {
  const k = d.leaving ? S.back : S.follow;
  d.x += (d.tx - d.x) * k; d.y += (d.ty - d.y) * k; d.h += (d.hover - d.h) * S.follow;
  pose(d); d.pivot.scale.setScalar(1 + (S.lift - 1) * d.h); d.draw();
  const moving = Math.abs(d.tx - d.x) > 0.0005 || Math.abs(d.ty - d.y) > 0.0005 || Math.abs(d.hover - d.h) > 0.0005;
  d.raf = moving ? requestAnimationFrame(() => step(d)) : 0;
}
function kick(d) { if (d.ready && !d.raf) d.raf = requestAnimationFrame(() => step(d)); }

// slider changes are drawn once per frame, however fast the slider fires
let pending = 0;
function schedule() { if (!pending) pending = requestAnimationFrame(() => { pending = 0; apply(); }); }
function apply() {
  const root = document.documentElement;
  root.dataset.devSquare = S.square;
  document.querySelector('.wg-page')?.classList.toggle('wg-dark', S.theme === 'dark');
  for (const b of tabs.querySelectorAll('button')) b.setAttribute('aria-selected', String(b.dataset.theme === S.theme));
  for (const d of devices) {
    d.scene.environmentIntensity = S.light; d.key.intensity = 1.2 * S.light;
    for (const m of d.screens) m.color.setScalar(S.screen);
    for (const m of d.body) { m.roughness = 1 - (1 - m.userData.rough) * S.shine; m.envMapIntensity = 0.35 + 0.65 * S.shine; }
    if (d.ready) { d.frame(); pose(d); d.draw(); }
  }
}

const tabs = document.createElement('div');
tabs.className = 'wg-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Version');
tabs.innerHTML = '<button type="button" role="tab" data-theme="light">Light</button><button type="button" role="tab" data-theme="dark">Dark</button>';
document.body.prepend(tabs);
tabs.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  S.theme = b.dataset.theme; localStorage.setItem('wg3d-theme', S.theme); schedule();
});
tabs.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  S.theme = S.theme === 'light' ? 'dark' : 'light'; localStorage.setItem('wg3d-theme', S.theme); apply();
  tabs.querySelector(`[data-theme="${S.theme}"]`).focus();
});

const cards = document.querySelectorAll('.wg-card');
const framework = [...cards].find((c) => c.dataset.card === 'framework');
const haven = [...cards].find((c) => c.dataset.card === 'haven');
if (framework) makeDevice(framework, 'laptop');
if (haven) makeDevice(haven, 'phone');
apply();

const on = (k) => (v) => { S[k] = v; schedule(); devices.forEach(kick); };
const C = (key, label, min, max, step, unit, hint) => ({ key, label, min, max, step, unit, value: S[key], hint, onInput: on(key) });
const group = {
  id: 'device-grid', title: '3D devices in the work grid', tab: 'Motion',
  note: 'Drag a device to twist its pose; Shift while dragging leans it',
  controls: [
    C('size', 'Size of both devices', 0.4, 2, 0.001, '×', 'At 1 the longer side of each device matches the grey square; it grows upward, the gap to the text stays'),
    C('lapSize', 'Laptop size', 0.4, 2, 0.001, '×'),
    C('phoneSize', 'Phone size', 0.4, 2, 0.001, '×'),
    { key: 'square', label: 'Grey square behind', type: 'select', options: [['off', 'Hidden'], ['on', 'Shown']], value: S.square, onInput: on('square') },
    C('side', 'Turn left and right', 0, 45, 0.1, '°'),
    C('updown', 'Turn up and down', 0, 30, 0.1, '°'),
    C('follow', 'Follow speed', 0.02, 0.3, 0.001, '', 'Lower trails behind the cursor longer'),
    C('lift', 'Grow on hover', 1, 1.15, 0.001, '×'),
    { key: 'leave', label: 'When the pointer leaves', type: 'select', options: [['back', 'Drifts back to its pose'], ['stay', 'Stays where it is']], value: S.leave, onInput: on('leave') },
    { ...C('back', 'Drift back speed', 0.005, 0.1, 0.001, '', 'Lower drifts back more slowly'), enabledWhen: (v) => v.leave === 'back' },
    C('lapTurn', 'Laptop: turn', -180, 180, 0.1, '°'),
    C('lapTip', 'Laptop: tip toward you', -70, 70, 0.1, '°'),
    C('lapLean', 'Laptop: lean sideways', -60, 60, 0.1, '°'),
    C('phoneTurn', 'Phone: turn', -180, 180, 0.1, '°'),
    C('phoneTip', 'Phone: tip toward you', -70, 70, 0.1, '°'),
    C('phoneLean', 'Phone: lean sideways', -60, 60, 0.1, '°'),
    C('camHeight', 'Camera height', 0, 35, 0.1, '°', 'How far above the device we look from'),
    C('shine', 'Shine on the body', 0, 1, 0.01, '', '0 is fully matte'),
    C('light', 'Light on the body', 0.2, 2.5, 0.01, '×'),
    C('screen', 'Screen brightness', 0.4, 1, 0.01, '×'),
  ],
};
window.EditPanel ? window.EditPanel.register(group) : (window.EditPanelQueue ||= []).push(group);
