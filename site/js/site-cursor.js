// Site cursor (docs/motion/site-cursor/), on every page. Moved from the preview on his yes, 22 Nov.
//
// Copied from the reference, cursors.framer.wiki "Simple Replace": its own component code (framer-DyGFw)
// and the live page, read 21 Nov. A 24 px dot with a 0 12 24 drop shadow at 20 percent black, drawn exactly
// on the pointer and unchanged over ordinary links; every change runs on one spring (stiffness 400,
// damping 30, mass 1); pressed shrinks it to 20 px. Colour is Neutral/100 (his call 21 Nov, to match the
// button) instead of the reference's white.
// States: hidden, dot, dot pressed (any click), button (over either work card's media, the Learn more small
// button in its outline look), button pressed (his pick 21 Nov: white ripples out from the pointer, scale
// 0.98; the card link takes the click). Text fields keep the text cursor. Reduced motion: no motion.
(function siteCursor() {
  if (window.SiteCursor) return;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wide = matchMedia("(min-width: 1200px)");
  const O = { lerp: 1, dot: 24, dotPress: 20, stiffness: 400, damping: 30, mass: 1, pressScale: 0.98, pressDur: 140 };
  const BUTTON = '[data-cursor="button"], .work-card .work-card__media';
  const TEXT = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable=""], [contenteditable="true"]';
  let root, shape, label, ink, inkLabel, probe, held = 0, on = false, x = 0, y = 0, tx = 0, ty = 0, raf = 0, last = 0, shown = false, state = "";

  // The reference's spring as a CSS easing: sample the damped spring until it settles within 0.1 percent,
  // then hand CSS a linear() curve and that duration, so CSS transitions move exactly like Framer's spring.
  const spring = () => {
    const w0 = Math.sqrt(O.stiffness / O.mass), z = O.damping / (2 * Math.sqrt(O.stiffness * O.mass));
    const x = (t) => {
      if (z < 1) { const wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t)); }
      return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    };
    let T = 0.05; while (T < 3 && (Math.abs(1 - x(T)) > 0.001 || Math.abs(1 - x(T + 0.05)) > 0.001)) T += 0.01;
    const n = 40, pts = [];
    for (let i = 0; i <= n; i++) pts.push(+x((T * i) / n).toFixed(4));
    pts[n] = 1;
    return { ease: `linear(${pts.join(", ")})`, ms: Math.round(T * 1000) };
  };
  const vars = () => {
    if (!root) return;
    const s = root.style, sp = spring();
    s.setProperty("--cur-dot", O.dot + "px");
    s.setProperty("--cur-dot-press", O.dotPress + "px");
    s.setProperty("--cur-spring", sp.ease);
    s.setProperty("--cur-morph", sp.ms + "ms");
    s.setProperty("--cur-press", O.pressScale);
    s.setProperty("--cur-press-dur", O.pressDur + "ms");
  };
  const build = () => {
    root = document.createElement("div");
    root.className = "site-cursor";
    root.setAttribute("aria-hidden", "true");
    root.setAttribute("data-bleed", ""); // decorative, drawn over everything on purpose: layout checks skip it
    root.innerHTML = '<span class="site-cursor__shape"><span class="site-cursor__label">Learn more</span>'
      + '<span class="site-cursor__ink"><span class="site-cursor__label">Learn more</span></span></span>'
      + '<span class="site-cursor__probe">Learn more</span>';
    shape = root.firstChild; label = shape.firstChild; ink = shape.lastChild; inkLabel = ink.firstChild; probe = root.lastChild;
    vars();
    document.body.append(root);
  };
  const paint = () => { root.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
  // The reference sits on the pointer (lerp 1). Kept as a control in case he wants a trail later.
  const tick = (now) => {
    if (!root) { raf = 0; return; }
    const dt = last ? Math.min(64, now - last) : 1000 / 60; last = now;
    const k = reduce.matches ? 1 : 1 - Math.pow(1 - O.lerp, dt / (1000 / 60));
    x += (tx - x) * k; y += (ty - y) * k;
    if (Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1) { x = tx; y = ty; raf = 0; last = 0; paint(); return; }
    paint(); raf = requestAnimationFrame(tick);
  };
  // The pill is redrawn whenever the element under it changes, not only when the state does: going straight from one
  // card to the next is pill to pill, and the label used to stay the first card's (his catch, 12 Dec: Coming soon
  // over Mondai Framework).
  let stateEl = null;
  const setState = (next, el) => {
    if (next === state && (next !== "pill" || el === stateEl)) return;
    state = next; stateEl = next === "pill" ? el : null;
    if (next === "pill") {
      const text = el.getAttribute("data-cursor-label") || "Learn more";
      // An optional icon after the label (data-cursor-icon: arrow), and a solid page colour inside the
      // outline (data-cursor-fill) where the cursor crosses a busy screenshot (the Mondai collection).
      const icon = el.getAttribute("data-cursor-icon");
      label.textContent = inkLabel.textContent = probe.textContent = text;
      if (icon === "arrow") for (const n of [label, inkLabel, probe]) n.insertAdjacentHTML("beforeend", '<i class="site-cursor__icon site-cursor__icon-arrow"></i>');
      root.toggleAttribute("data-fill", el.hasAttribute("data-cursor-fill"));
      const r = probe.getBoundingClientRect();
      root.style.setProperty("--cur-pill-w", r.width + "px");
      root.style.setProperty("--cur-pill-h", r.height + "px");
    }
    if (next === "hidden") root.classList.remove("is-pressed");
    root.dataset.state = next;
  };
  const resolve = (el) => {
    if (held) return; // A2: a clicked Learn more stays put and white until the page changes
    if (!el || !el.closest) return setState("dot");
    if (el.closest(TEXT)) return setState("hidden");
    let btn = el.closest(BUTTON);
    // Under 1200 the work cards carry their own Learn more link (his call, 23 Nov), so the cursor stays a dot.
    if (btn && !wide.matches && btn.closest(".work-card")) btn = null;
    setState(btn ? "pill" : "dot", btn);
  };
  const move = (e) => {
    if (e.pointerType === "touch") return;
    tx = e.clientX; ty = e.clientY;
    if (!shown) { shown = true; x = tx; y = ty; root.classList.add("is-shown"); paint(); }
    resolve(e.target);
    if (!raf) raf = requestAnimationFrame(tick);
  };
  // Pressed on any click, as the reference does; the button's own press look comes from the same class.
  const down = (e) => { if (e.button === 0 && state !== "hidden" && e.pointerType !== "touch") root.classList.add("is-pressed"); };
  const up = () => root && root.classList.remove("is-pressed");
  // A2 (his note, 2 Dec): a click on Learn more turns it white and it stays white until the next page shows,
  // instead of flashing back to the outline on release. Only a plain click that will change the page holds
  // it (not a new tab click or a prevented one). Released on return through back or forward (bfcache), and
  // after 5 s in case the page never changes.
  const release = () => { if (!held) return; clearTimeout(held); held = 0; root && root.classList.remove("is-held"); };
  const click = (e) => {
    if (state !== "pill" || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    root.classList.add("is-held");
    held = setTimeout(release, 5000);
  };
  // His note, 3 Dec: a click that changes page dropped him back to the system arrow. The browser shows its
  // own cursor while a page changes and until the new page knows where the pointer is, and the new page's
  // script only learnt that on the next mouse move. So the pointer's spot travels with the page change
  // (sessionStorage, read once on arrival, ignored after 10 s), the new page draws the cursor there at
  // once, and the cursor rides the page fade as its own layer (view-transition-name, components.css).
  const KEY = "site-cursor-at";
  const carry = () => { if (!shown) return; try { sessionStorage.setItem(KEY, JSON.stringify({ x: tx, y: ty, t: Date.now() })); } catch {} };
  const arrive = () => {
    let at = null;
    try { at = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch {}
    if (!at || !(Date.now() - at.t < 10000) || !Number.isFinite(at.x) || !Number.isFinite(at.y)) return;
    tx = x = Math.min(innerWidth - 1, Math.max(0, at.x)); ty = y = Math.min(innerHeight - 1, Math.max(0, at.y));
    shown = true; root.classList.add("is-shown"); paint();
    resolve(document.elementFromPoint(tx, ty));
  };
  const out = (e) => { if (!e.relatedTarget) { shown = false; root.classList.remove("is-shown"); up(); } };
  // Scrolling moves the page under a still pointer, so look again at what is under it.
  // At most every 100 ms while the page moves, plus once after it stops: a hit test every frame cost more than the
  // cursor gains from it (17 Dec).
  let looked = 0, lookT = 0;
  const look = () => { lookT = 0; if (!shown) return; looked = performance.now(); resolve(document.elementFromPoint(tx, ty)); };
  const scroll = () => { if (shown && !lookT) lookT = setTimeout(look, Math.max(0, 100 - (performance.now() - looked))); };
  const motion = () => root && root.classList.toggle("is-reduced", reduce.matches);

  const start = () => {
    if (on || !fine.matches) return;
    on = true;
    if (!root) build();
    motion();
    document.documentElement.classList.add("has-site-cursor");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    addEventListener("blur", up);
    addEventListener("click", click);
    addEventListener("pageshow", release);
    document.addEventListener("pointerout", out, { passive: true });
    addEventListener("scroll", scroll, { passive: true, capture: true });
    addEventListener("pagehide", carry);
    arrive();
  };
  const stop = () => {
    if (!on) return;
    on = false; shown = false;
    document.documentElement.classList.remove("has-site-cursor");
    removeEventListener("pointermove", move); removeEventListener("pointerdown", down);
    removeEventListener("pointerup", up); removeEventListener("blur", up);
    removeEventListener("click", click); removeEventListener("pageshow", release); release();
    document.removeEventListener("pointerout", out);
    removeEventListener("scroll", scroll, { capture: true });
    removeEventListener("pagehide", carry);
    if (root) { root.remove(); root = null; state = ""; }
  };
  const sync = () => (fine.matches ? start() : stop());
  fine.addEventListener("change", sync);
  reduce.addEventListener("change", motion);
  window.SiteCursor = {
    options: O,
    set(next) { Object.assign(O, next); vars(); },
    get element() { return root; },
    get state() { return state; },
  };
  if (document.body) sync(); else addEventListener("DOMContentLoaded", sync);
})();
