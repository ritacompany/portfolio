// Runs inside the copy of the home page. It turns the phone on the real Haven card, shows it up close, and dresses it with
// ../look/phone-look.js in the settings the tool sends. The size and the place on the card are worked out by the site's own code.
import * as THREE from '../vendor/three-0.170/three.module.min.js';
import { dress } from './phone-look.js';
const $ = (s) => document.querySelector(s), html = document.documentElement, card = $('[data-card=haven]'), media = card.querySelector('.wg-card__media'), tell = (m) => parent.postMessage({ haven: 1, ...m }, '*');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, rad = THREE.MathUtils.degToRad, LAP = 16, LINGER = .4;
card.removeAttribute('data-cursor-label'); card.removeAttribute('data-cursor'); // the words on the mouse would lie over the phone
const O = { set: {}, other: null, otherName: '', left: 0, right: 0, foot: 0, view: calm ? 'front' : 'turn', close: false, light: false, lap: LAP, speed: 1 }, A = window.__haven = { O, frames: 0 };
// yaw, pitch, how much closer, and the point of the phone (in metres) that comes to the middle
const VIEW = { front: [0, 0, 1], top: [0, 0, 3.1, [0, .064, .003]], side: [66, 0, 1], back: [206, 15, 1], camera: [158, 6, 2.1, [.006, .049, -.006]], bottom: [0, -66, 1.9, [0, -.072, 0]] };
let D = null, look = null, yaw = 0, pitch = 0, near = 1, focus = new THREE.Vector3(), t = 0, h = 0, over = false, last = 0, raf = 0, lifted = 0, dirty = true, REST = null, HOLD = null, own = 1, drag = null;
const goal = { yaw: 0, pitch: 0, near: 1, focus: new THREE.Vector3() }, face = (t) => 360 * t - LINGER * 57.3 * Math.sin(2 * Math.PI * t); // softest while it faces you
const aim = (jump) => { const v = VIEW[O.view]; if (v) { goal.yaw = v[0] + 360 * Math.round((yaw - v[0]) / 360); goal.pitch = v[1]; goal.near = (O.close ? v[2] : 1); goal.focus.set(...(O.close && v[3] || [0, 0, 0])); own = 1; } if (O.view === 'turn') { let lo = Math.floor(yaw / 360), hi = lo + 1; const base = lo; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; face(m) < yaw ? lo = m : hi = m; } t = Number.isFinite(lo) ? lo : base; goal.pitch = 0; goal.near = 1; goal.focus.set(0, 0, 0); own = 1; } if (jump) { yaw = goal.yaw; pitch = goal.pitch; near = goal.near; focus.copy(goal.focus); } kick(); };

const cam = new THREE.PerspectiveCamera(24, 1, .01, 100), Q = new THREE.Quaternion(), q1 = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3();
// the camera the site's own code set for the phone at rest. Only the phone turns, so its size and place are the site's
function hold() { if (!D?.ready || O.close) return; D.h = 0; D.pivot.quaternion.copy(REST); D.pivot.scale.setScalar(1); A.site(); HOLD = D.camera.projectionMatrix.clone(); }
function pose() {
  Q.copy(REST); Q.multiply(q1.setFromAxisAngle(Y, rad(yaw))); if (h) Q.premultiply(q1.setFromAxisAngle(X, rad(window.__siteValues.phoneHoverTip * h))); if (pitch) Q.premultiply(q1.setFromAxisAngle(X, rad(pitch)));
  D.pivot.quaternion.copy(Q); D.pivot.scale.setScalar(1 + (window.__siteValues.phoneLift - 1) * h); D.pivot.updateMatrixWorld(true);
}
function shot(w, hh, x) { // one phone in its part of the picture
  const r = D.renderer, foot = O.close ? O.foot / hh : 0; r.setScissor(x, 0, w, hh); r.setViewport(x, 0, w, hh); // foot: it stands clear of the bar at the bottom
  if (!O.close) { D.camera.projectionMatrix.copy(HOLD); D.camera.projectionMatrixInverse.copy(HOLD).invert(); return r.render(D.scene, D.camera); }
  cam.position.copy(D.camera.position); cam.quaternion.copy(D.camera.quaternion); cam.aspect = w / hh; cam.near = D.radius * 1.5; cam.far = D.radius * 8; const tall = 2 * D.radius * 4 * Math.tan(rad(12)); cam.zoom = Math.min(tall * (1 - foot) / (.152 / (O.other ? .66 : .74)), tall * cam.aspect / (.084 / .84)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  // closer: everything grows round the point it looks at, and that point comes to the middle
  const k = near * own, p = v3.copy(focus).applyMatrix4(D.pivot.matrixWorld).project(cam), m = cam.projectionMatrix.elements, s = Math.min(1, Math.max(0, (near - 1) / .8)); m[0] *= k; m[4] *= k; m[8] = m[8] * k + p.x * k * s; m[5] *= k; m[9] = m[9] * k + p.y * k * s - (O.other ? .03 : 0) - foot; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); r.render(D.scene, cam);
}
function draw() {
  if (!D?.ready || !look || (!HOLD && !O.close)) return; dirty = false; pose(); const r = D.renderer, full = D.w, hh = D.hgt, x = O.close ? O.left : 0, w = O.close ? full - O.left - O.right : full; r.setScissorTest(false); r.setViewport(0, 0, full, hh); r.clear(); r.setScissorTest(true); r.autoClear = true;
  if (O.close && O.other) { look.set(O.set, true); shot(w / 2, hh, x); look.set(O.other, true); shot(w / 2, hh, x + w / 2); look.set(O.set, true); } else shot(w, hh, x); r.setScissorTest(false); r.setViewport(0, 0, full, hh); A.draws = (A.draws || 0) + 1;
}
const seen = () => { const r = card.getBoundingClientRect(); return O.close || (r.bottom > 0 && r.top < innerHeight && r.height > 0); };
function frame() {
  raf = 0; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; A.frames++; if (!D) return; let busy = false; const k = 1 - Math.exp(-dt / .17), to = (a, b, e = 1e-3) => { if (Math.abs(b - a) < e) return b; busy = true; return a + (b - a) * k; };
  const lit = over && !O.close; h = to(h, lit && !calm ? (O.view === 'turn' ? 1 : O.view === 'hand' ? lifted : 0) : 0); // taken by hand under the mouse it stays as big as it was
  if (O.view === 'turn') { if (lit) { goal.yaw = 360 * Math.round(yaw / 360); yaw = to(yaw, goal.yaw, .01); } else if (!drag) { t += dt / O.lap * O.speed; goal.yaw = face(t); const d = goal.yaw - yaw; yaw = Math.abs(d) > 2 ? yaw + d * k : goal.yaw; busy = true; } } else yaw = to(yaw, goal.yaw, .01);
  pitch = to(pitch, goal.pitch, .01); near = to(near, goal.near); if (focus.distanceTo(goal.focus) > 1e-5) { focus.lerp(goal.focus, k); busy = true; } const there = seen(); if ((busy || dirty) && there) draw(); if (busy && there && !document.hidden) raf = requestAnimationFrame(frame); // off screen nothing runs, and a scroll starts it again
}
function kick() { dirty = true; if (raf) return; last = performance.now() - 16; raf = requestAnimationFrame(frame); }

// ---- the card: white under a mouse as on the site, or held white from the tool
const paint = () => card.classList.toggle('is-hover', O.close ? O.light : O.light || over);
card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; over = true; if (!O.close && O.view === 'turn') { goal.yaw = 360 * Math.round(yaw / 360); } paint(); kick(); }); card.addEventListener('pointerleave', () => { if (over && O.view === 'turn') { over = false; aim(); } over = false; lifted = 0; paint(); kick(); });
// ---- drag to turn it, on the site's card and up close. Held by hand it stays where it was put until something else is chosen
const held = () => { goal.near = near; goal.focus.copy(focus); goal.yaw = yaw; goal.pitch = pitch; lifted = h > .02 ? h : 0; O.view = 'hand'; put(); }, put = () => tell({ view: 'hand', hand: [yaw, pitch] }); let dragged = false;
// ---- up close, scroll or pinch to come nearer
const zoomTo = (z) => { own = Math.max(.6, Math.min(6 / near, z)); tell({ zoom: own * near }); kick(); };
const fingers = new Map(); let pinch = 0;
card.addEventListener('pointerdown', (e) => { if (e.button) return; dragged = false; fingers.set(e.pointerId, [e.clientX, e.clientY]); card.setPointerCapture(e.pointerId); if (fingers.size === 2 && O.close) { const [a, b] = [...fingers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]) / own; drag = null; } else drag = { x: e.clientX, y: e.clientY, yaw, pitch, far: false }; });
card.addEventListener('pointermove', (e) => { if (!fingers.has(e.pointerId)) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2 && pinch) { const [a, b] = [...fingers.values()]; return zoomTo(Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch); } if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.far && Math.hypot(dx, dy) < 4) return; if (!drag.far) { drag.far = true; drag.yaw = yaw; drag.pitch = pitch; drag.x = e.clientX; drag.y = e.clientY; held(); return; } dragged = true; const f = (O.close ? .45 : .8) / Math.sqrt(near * own); yaw = goal.yaw = drag.yaw + dx * f; pitch = goal.pitch = Math.max(-88, Math.min(88, drag.pitch + dy * f)); kick(); });
for (const n of ['pointerup', 'pointercancel']) card.addEventListener(n, (e) => { fingers.delete(e.pointerId); pinch = 0; if (drag?.far) put(); drag = null; });
addEventListener('wheel', (e) => { if (!O.close) return; e.preventDefault(); e.stopPropagation(); zoomTo(own * Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0025))); }, { passive: false, capture: true });
addEventListener('click', (e) => { const a = e.target.closest?.('a'); if (!a) return; e.preventDefault(); e.stopPropagation(); if (e.isTrusted && !dragged && a.classList.contains('wg-card') && !O.close) tell({ note: 'On your site this opens the case study' }); }, true); card.addEventListener('dragstart', (e) => e.preventDefault());

// ---- the page stays where someone scrolled it. Only a change to the phone brings the card back into view
const lenis = () => window.__hm?.lenis, jump = (y) => (lenis() ? lenis().scrollTo(Math.max(0, y), { immediate: true, force: true }) : scrollTo({ top: Math.max(0, y), behavior: 'instant' }));
const home = () => { const r = card.getBoundingClientRect(); jump(scrollY + r.top + r.height / 2 - innerHeight / 2); }; let theirs = false;
for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, (q) => { if (q.isTrusted && !O.close && (e !== 'keydown' || /^(Arrow|Page|Home|End|Tab)/.test(q.key))) theirs = true; }, { passive: true, capture: true }); html.style.scrollBehavior = 'auto';
new ResizeObserver(() => { if (!theirs && !O.close) home(); }).observe(document.body);
addEventListener('scroll', () => kick(), { passive: true });
const labels = [0, 1].map((i) => { const s = document.createElement('span'); s.className = 'hp-name'; s.style.left = i ? '75%' : '25%'; document.body.append(s); return s; });
addEventListener('message', (e) => {
  if (e.source !== parent || !e.data?.haven) return; const m = e.data;
  if (m.close !== undefined && m.close !== O.close) { O.close = m.close; html.classList.toggle('hp-close', O.close); if (O.close) lenis()?.stop(); else { lenis()?.start(); requestAnimationFrame(home); } own = 1; if (O.view === 'hand') { near = goal.near = 1; focus.set(0, 0, 0); goal.focus.set(0, 0, 0); h = lifted = 0; } paint(); aim(true); }
  if (m.room) { [O.left, O.right, O.foot = 0] = m.room; labels.forEach((l, i) => { l.style.left = `calc(${O.left}px + (100% - ${O.left + O.right}px) * ${i ? .75 : .25})`; }); }
  if (m.light !== undefined) { O.light = m.light; paint(); } if (m.other !== undefined) { O.other = m.other; O.otherName = m.otherName || ''; labels[0].textContent = 'Yours'; labels[1].textContent = O.otherName; html.classList.toggle('hp-two', !!O.other); }
  if (m.set) { O.set = m.set; look?.set(O.set, true); if (m.bring && !O.close && !(() => { const r = card.getBoundingClientRect(); return r.top > -r.height * .3 && r.bottom < innerHeight + r.height * .3; })()) home(); }
  if (m.view && (m.view !== O.view || own !== 1)) { O.view = m.view; aim(); tell({ zoom: near }); } if (m.zoom) zoomTo(own * m.zoom); if (m.speed) O.speed = m.speed; if (m.pause) held(); if (m.hand) { O.view = 'hand'; yaw = goal.yaw = m.hand[0]; pitch = goal.pitch = m.hand[1]; near = goal.near = 1; focus.set(0, 0, 0); goal.focus.set(0, 0, 0); } kick();
});
addEventListener('keydown', (e) => { if (!e.isTrusted) return; const z = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z'; if (z) { e.preventDefault(); return tell({ key: e.shiftKey ? 'redo' : 'undo' }); } if (e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); return tell({ key: 'space' }); } if (e.key === 'Escape' || e.key.toLowerCase() === 'f') tell({ key: e.key === 'Escape' ? 'Escape' : 'f' }); });
document.addEventListener('visibilitychange', kick);

(async () => {
  try {
    look = await dress(O.set, { draw: () => {} }); D = look.d; A.look = look; A.device = D; A.site = D.draw; D.draw = () => { hold(); kick(); }; REST = D.pivot.quaternion.clone(); if (window.__siteValues) window.__siteValues.phoneGrow = 0;
    new ResizeObserver(() => { hold(); dirty = true; draw(); kick(); }).observe(media); hold(); look.set(O.set, true); aim(true); if (!theirs) home(); kick(); tell({ ready: 1, calm });
    D.renderer.domElement.addEventListener('webglcontextlost', () => tell({ lost: 1 }));
  } catch (e) { tell({ failed: String(e) }); }
})();
Object.assign(A, { draw, home, kick, VIEW, jumpTo: (y, p = 0, n = 1, at = [0, 0, 0]) => { O.view = 'hand'; near = goal.near = n; focus.set(...at); goal.focus.set(...at); yaw = goal.yaw = y; pitch = goal.pitch = p; h = 0; draw(); }, state: () => ({ yaw, pitch, near, own, h, over }) });
