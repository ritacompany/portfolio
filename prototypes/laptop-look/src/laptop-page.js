// Runs inside the copy of the home page. Everything on it is set as Chadwick has it in the works section, the laptop wears the look the tool
// sends and the phone is in Glossy. Both can be taken by hand on their own card, held and turned on, and the laptop can be looked at up close.
(async function () {
  const NOW = 'WORKS', $ = (s) => document.querySelector(s), html = document.documentElement, W = window.__work, tell = (m) => parent.postMessage({ laptop: 1, ...m }, '*'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = async (f, ms) => { const t = performance.now(); for (;;) { const v = f(); if (v) return v; if (performance.now() - t > ms) throw new Error('it did not load'); await new Promise((r) => setTimeout(r, 60)); } };
  if (!W) return tell({ failed: 'the turning objects did not load' });
  const lap = $('[data-card=framework]'), phone = $('[data-card=haven]'), grid = $('.wg__grid'), rule = NOW.work.rule, A = window.__laptop = { frames: 0, draws: 0 }; html.style.scrollBehavior = 'auto';
  const O = A.O = { view: calm ? 'front' : 'turn', close: false, light: false, speed: 1, set: {}, other: null, peek: false, left: 0, right: 0, foot: 0 };
  // ---- as in the works section: the mouse, the words, the colours of the cards, the scroll and how the objects turn
  for (const f of [() => SiteCursor.set({ ...NOW.mouse, shapes: {} }), () => CardText.set(NOW.words), () => CardGround.set(NOW.ground), () => CardWait.set(NOW.wait), () => { const l = window.__hm?.lenis; if (l) PageScroll(l, NOW.scroll).set(NOW.scroll); }]) try { f(); } catch (e) { console.warn('a part of the page did not start', e); }
  W.set1(NOW.work);

  // ---- which side you see. On the card both objects stand the same way, so the two can be compared: [laptop round, tipped, phone round, tipped]
  const SITE = { front: [0, 0, 0, 0], side: [58, 0, 58, 0], back: [205, 4, 206, 10], above: [-24, 34, 0, 0] };
  // up close: round, tipped, how near, and the point of the laptop that comes to the middle (from its width, depth and height)
  const NEAR = { front: [-16, 2, 1], lid: [204, 6, 1], keys: [-18, 36, 1.9, (d) => [0, d.ky, d.T]], pad: [-12, 40, 2.6, (d) => [0, -d.D / 2 + 5, d.T]], edge: [-34, 8, 2.8, (d) => [-d.W / 2 + 6, -d.D / 2 + 2.5, d.T / 2]], side: [72, 2, 1], above: [0, 58, 1.1] };
  let L = null, yaw = -16, tip = 2, near = 1, own = 1, t = 0, last = 0, raf = 0, dirty = true, focus = null; const goal = { yaw: -16, tip: 2, near: 1, focus: null }, rad = (d) => d * Math.PI / 180, face = (v) => 360 * v - .3 * 57.3 * Math.sin(2 * Math.PI * v);
  const stage = document.createElement('div'); stage.className = 'll-close'; const pics = [0, 1].map(() => { const c = document.createElement('canvas'); stage.append(c); return c; }), names = [0, 1].map(() => { const s = document.createElement('span'); s.className = 'll-name'; stage.append(s); return s; }); document.body.append(stage);
  const spot = (d, f) => { const [x, y, z] = f(d), m = L.root.matrix, e = m.elements; return L.mid.clone().set(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]); };
  let free = false, wide = 1, foot = 0;
  function shot(cv, look, w, h) { // the laptop by itself in its part of the window, from the same camera the card has
    const S = { ...W.O.laptop, turn: 0, tip: 0, lean: 0, hoverTurn: 0, hoverSize: 100, ...(O.light ? { glowHaze: 0, glowRoom: 0 } : {}) }, k = Math.min(devicePixelRatio, 2) * (raf ? 1 : devicePixelRatio > 1.5 ? 1 : 1.5), pw = Math.round(w * k), ph = Math.round(h * k); if (pw < 2 || ph < 2) return; L.dressed = W.dressed; W.dressed.set(look, true); wide = w / h; foot = O.foot / h; free = true;
    try { L.update(S); L.root.updateMatrix(); L.own = { rx: 0, ry: yaw, up: 0, tilt: tip, back: 0 }; const out = L.render(S, pw, ph, { fine: k / Math.min(devicePixelRatio, 2) }); if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; } const g = cv.getContext('2d'); g.clearRect(0, 0, pw, ph); g.drawImage(out, 0, 0); } finally { free = false; }
  }
  function aimCamera() { const was = L.frame; L.frame = function (...a) { const f = was.apply(L, a); if (!free) return f; const cam = L.camera; cam.aspect = wide; cam.zoom = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); const at = L.mid.clone(); if (focus) at.lerp(focus, Math.min(1, Math.max(0, (near - 1) / .5))); at.multiplyScalar(f.sc).applyQuaternion(f.q).add(L.pivot.position).project(cam);
    const zoom = Math.min(1.02 * (1 - foot), .8 * wide) * near * own; return { ...f, zoom, x: -zoom * at.x, y: -zoom * at.y + foot }; }; }
  function draw() { dirty = false; const two = !!O.other, full = innerWidth - O.left - O.right, h = innerHeight, w = two ? full / 2 : full; stage.classList.toggle('is-two', two); pics.forEach((c, i) => { c.style.left = O.left + i * w + 'px'; c.style.width = w + 'px'; c.style.display = i && !two ? 'none' : ''; names[i].style.left = O.left + (i + .5) * w + 'px'; }); shot(pics[0], O.set, w, h); if (two) shot(pics[1], O.other, w, h); W.dressed.set(O.set, true); A.draws++; }
  function frame() {
    raf = 0; if (!O.close || !L) return; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; A.frames++; let busy = false; const k = 1 - Math.exp(-dt / .17), to = (a, b, e) => { if (Math.abs(b - a) < e) return b; busy = true; return a + (b - a) * k; };
    if (O.view === 'turn') { t += dt / rule.lap * .6 * O.speed; goal.yaw = face(t) - 16; const d = goal.yaw - yaw; yaw = Math.abs(d) > 2 ? yaw + d * k : goal.yaw; busy = true; } else yaw = to(yaw, goal.yaw, .01); tip = to(tip, goal.tip, .01); near = to(near, goal.near, 1e-3); if (L.play(dt, { on: true, lit: O.light, away: 0, still: calm })) busy = true;
    if (busy || dirty) { if (busy) raf = -1; draw(); } raf = 0; if (busy && !document.hidden) raf = requestAnimationFrame(frame); else if (sharpen !== 'done') { sharpen = 'done'; draw(); }
  }
  let sharpen = ''; function kick() { if (!O.close) return; dirty = true; sharpen = ''; if (raf) return; last = performance.now() - 16; raf = requestAnimationFrame(frame); }
  function aim(jump) { // where to look from, for the view that is on
    if (!L) return; if (!O.close) { if (O.view === 'turn') { W.pause(false); return; } W.pause(true); const v = SITE[O.view]; if (v) { W.aim(lap, v[0], v[1], jump); W.aim(phone, v[2], v[3], jump); } return; }
    const v = NEAR[O.view]; own = 1; if (v) { goal.yaw = v[0] + 360 * Math.round((yaw - v[0]) / 360); goal.tip = v[1]; goal.near = v[2]; if (v[3]) { L.root.updateMatrix(); focus = spot(L.sizes(W.O.laptop), v[3]); } } else if (O.view === 'turn') { let lo = (yaw + 16) / 360 - .5, hi = lo + 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; face(m) < yaw + 16 ? lo = m : hi = m; } t = lo; goal.tip = 2; goal.near = 1; } if (jump) { yaw = O.view === 'turn' ? yaw : goal.yaw; tip = goal.tip; near = goal.near; } kick();
  }
  const held = () => { O.view = 'hand'; if (!O.close) W.pause(true); goal.yaw = yaw; goal.tip = tip; goal.near = near; put(); }, put = () => { let h; if (O.close) h = [yaw, tip]; else { const a = W.at(lap), b = W.at(phone); h = [a.base + a.ry, a.tip, b.base + b.ry, b.tip]; } tell({ view: 'hand', hand: h }); };
  const wearIt = () => { const s = !O.close && O.peek && O.other ? O.other : O.set; W.dressed?.set(s, O.close); kick(); };

  // ---- by hand, on the card of the laptop and of the phone. Less than four pixels is a click, whatever time it took
  let dragged = false; for (const c of [lap, phone, $('[data-card=design-system]')]) { let d = null;
    c.addEventListener('pointerdown', (e) => { if (e.button || !e.isPrimary) return; dragged = false; d = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, far: false }; c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => { if (!d || !e.isPrimary) return; if (!d.far) { if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 4) return; d.far = dragged = true; d.x = e.clientX; d.y = e.clientY; held(); return; } W.hand(c, (e.clientX - d.x) * .6, (e.clientY - d.y) * .5); d.x = e.clientX; d.y = e.clientY; });
    for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, (e) => { if (!d || !e.isPrimary) return; if (d.far) put(); d = null; }); c.addEventListener('dragstart', (e) => e.preventDefault()); }
  addEventListener('click', (e) => { const a = e.target.closest?.('a'); if (!a) return; e.preventDefault(); e.stopPropagation(); if (e.isTrusted && !dragged && a.classList.contains('wg-card')) tell({ note: 'On your site this opens the case study' }); }, true);
  // ---- and up close, with the wheel or two fingers to come nearer
  const zoomTo = (z) => { own = Math.max(.6, Math.min(8 / near, z)); kick(); }, fingers = new Map(); let hold = null, pinch = 0;
  stage.addEventListener('pointerdown', (e) => { if (e.button) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); stage.setPointerCapture(e.pointerId); if (fingers.size === 2) { const [a, b] = [...fingers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]) / own; hold = null; } else hold = { x: e.clientX, y: e.clientY, far: false }; });
  stage.addEventListener('pointermove', (e) => { if (!fingers.has(e.pointerId)) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2 && pinch) { const [a, b] = [...fingers.values()]; return zoomTo(Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch); } if (!hold) return; const dx = e.clientX - hold.x, dy = e.clientY - hold.y; if (!hold.far) { if (Math.hypot(dx, dy) < 4) return; held(); hold = { x: e.clientX, y: e.clientY, far: true, yaw, tip }; return; } const f = .4 / Math.sqrt(near * own); yaw = goal.yaw = hold.yaw + dx * f; tip = goal.tip = Math.max(-88, Math.min(88, hold.tip + dy * f)); kick(); });
  for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, (e) => { fingers.delete(e.pointerId); pinch = 0; if (hold?.far) put(); hold = null; });
  addEventListener('wheel', (e) => { if (!O.close) return; e.preventDefault(); e.stopPropagation(); zoomTo(own * Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0025))); }, { passive: false, capture: true });

  // ---- the page stays where someone scrolled it. Only a change to the laptop brings the cards back into view
  const lenis = () => window.__hm?.lenis, jump = (y) => { lenis() ? lenis().scrollTo(Math.max(0, y), { immediate: true, force: true }) : scrollTo({ top: Math.max(0, y), behavior: 'instant' }); W.moved?.(); }; let theirs = false;
  const home = () => { const g = grid.getBoundingClientRect(), r = g.height <= innerHeight ? g : lap.getBoundingClientRect(); jump(scrollY + r.top + r.height / 2 - innerHeight / 2); };
  for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, (q) => { if (q.isTrusted && !O.close && (e !== 'keydown' || /^(Arrow|Page|Home|End|Tab)/.test(q.key))) theirs = true; }, { passive: true, capture: true }); new ResizeObserver(() => { if (!theirs && !O.close) home(); }).observe(document.body); let wide1 = innerWidth, late = []; addEventListener('resize', () => { if (innerWidth !== wide1) { wide1 = innerWidth; theirs = false; late.forEach(clearTimeout); late = [450, 900].map((ms) => setTimeout(() => { if (!theirs && !O.close) home(); }, ms)); } /* another width puts the cards somewhere else, and the turning code keeps the middle of the page in place a moment longer */ if (!theirs && !O.close) home(); kick(); });
  const paint = () => { stage.classList.toggle('is-white', O.light); for (const c of W.cards) if (c.el === lap || c.el === phone) { if (!!c.lit !== O.light) { c.lit = O.light; W.answer(c); } } kick(); };
  addEventListener('message', (e) => {
    if (e.source !== parent || !e.data?.laptop) return; const m = e.data;
    if (m.close !== undefined && m.close !== O.close) { O.close = m.close; html.classList.toggle('ll-near', O.close); W.closed = O.close; if (O.close) { lenis()?.stop(); } else { lenis()?.start(); if (L) { L.own = null; L.dressed = null; } wearIt(); W.set1({}); requestAnimationFrame(home); } if (O.view === 'hand') { if (O.close) { const a = W.at?.(lap); if (a) { yaw = goal.yaw = a.base + a.ry; tip = goal.tip = a.tip + 2; near = goal.near = 1; focus = null; } } else { W.pause(true); W.aim(lap, yaw, Math.max(-60, Math.min(60, tip - 2)), true); } kick(); } else aim(true); }
    if (m.room) { [O.left, O.right, O.foot = 0] = m.room; kick(); } if (m.light !== undefined) { O.light = m.light; paint(); }
    if (m.other !== undefined) { O.other = m.other; O.peek = !!m.peek; names[0].textContent = 'Yours'; names[1].textContent = m.otherName || ''; wearIt(); }
    if (m.set) { O.set = m.set; wearIt(); if (m.bring && !O.close && (() => { const r = lap.getBoundingClientRect(); return r.top < -r.height * .3 || r.bottom > innerHeight + r.height * .3; })()) { theirs = false; home(); } }
    if (m.speed) { O.speed = m.speed; W.set1({ rule: { ...rule, lap: rule.lap / m.speed } }); } if (m.view && (m.view !== O.view || own !== 1)) { O.view = m.view; aim(); } if (m.zoom) zoomTo(own * m.zoom); if (m.pause) held();
    if (m.hand) { O.view = 'hand'; if (O.close) { yaw = goal.yaw = m.hand[0]; tip = goal.tip = m.hand[1]; near = goal.near = 1; kick(); } else { W.pause(true); W.aim(lap, m.hand[0], Math.max(-60, Math.min(60, m.hand[1])), true); if (m.hand.length > 3) W.aim(phone, m.hand[2], m.hand[3], true); } }
  });
  addEventListener('keydown', (e) => { if (!e.isTrusted) return; const z = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z'; if (z) { e.preventDefault(); return tell({ key: e.shiftKey ? 'redo' : 'undo' }); } if (e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); return tell({ key: 'space' }); } if (e.key === 'Escape' || e.key.toLowerCase() === 'f') tell({ key: e.key === 'Escape' ? 'Escape' : 'f' }); });
  document.addEventListener('visibilitychange', kick);

  Object.assign(A, { draw, home, kick, aim, shot, NEAR, SITE, jumpTo: (y, p = 0, n = 1) => { O.view = 'hand'; yaw = goal.yaw = y; tip = goal.tip = p; near = goal.near = n; own = 1; }, state: () => ({ yaw, tip, near, own, card: W.at(lap), phone: W.at(phone), paused: !!W.O.pause }) });

  try {
    await wait(() => W.ready && (W.dressed || W.failed), 60000); if (W.failed) throw new Error(W.failed); L = W.laptop(); aimCamera(); A.L = L; W.canvas.addEventListener('webglcontextlost', () => tell({ lost: 1 })); wearIt(); if (calm) aim(true); home(); { const S = W.O.laptop; tell({ ready: 1, calm, colors: { cLid: S.cBack, cLidEdge: S.cRim, cFrame: S.cFrame, cBase: S.cCase, cBaseEdge: S.cSides, cPad: S.cPad, cKeys: S.cKeys, ...Object.fromEntries(['cKeysMod', 'cKeysTop', 'cKeysSpace'].map((k) => [k, S.keyLayout === 'one' ? '' : S[k]])), cBed: S.cBed, cLetters: S.cLetters } }); }
    const { dress, PICKED } = await import('./phone-look.js'); A.phone = await dress(PICKED, { draw: () => W.set1({}) }); await wait(() => W.phoneReady, 60000); W.set1({}); A.phoneReady = true; if (!theirs && !O.close) home(); tell({ phone: 1 });
  } catch (e) { if (!L) tell({ failed: String(e) }); else { console.error(e); tell({ note: 'The phone did not load. Reload the page to see it beside the laptop.' }); } }
})();
