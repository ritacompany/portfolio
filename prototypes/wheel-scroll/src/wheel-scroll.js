// Wheel scroll: gives a mouse wheel weight on the page's own Lenis (1.1.20). Nothing else changes: a trackpad, touch, links,
// the menu lock and reduced motion stay exactly as Lenis runs them.
//
// Why: Lenis moves about a tenth of what is left on every frame. A flick of a wheel leaves a screen or two at once, so half of
// it is gone in the first fifth of a second and the page, with every animation tied to it, lurches.
//
//   Top speed  the fastest the page moves, in screens a second. It changes how long a flick takes, never how far it goes.
//   Weight     1 is light, 10 is very heavy. Heavier is slower to get going and longer to settle.
//   Distance   how far a flick goes, as a share of what the mouse sent.
//   Turning    a notch the other way answers at once: what was left of the flick is dropped.
//
// How: the page wants to move at a speed that grows with the distance left and levels off at the top speed. Its real speed
// follows that wanted speed with a short lag, which is the soft start. The only distance ever dropped is a pile of flicks more
// than `hold` screens ahead, so the page does not run on by itself for seconds after the hand stops.
//
//   const wheel = WheelScroll(lenis, { top: 2.5, weight: 5 });   wheel.set({ weight: 7 });
(function () {
  const DEFAULTS = { on: true, top: 2.5, weight: 5, distance: 1, hold: 3, device: 'auto' };

  // ---- mouse wheel or trackpad? Settled on the first events of a gesture and kept until 200 ms of quiet.
  // Unsure means trackpad, so the worst case is today's scroll. Sources: docs/motion/wheel-scroll/RESEARCH.md.
  function sorter() {
    let last = -1e9, kind = 'pad', sure = false, prev = null, same = 0;
    return function (e) {
      const t = e.timeStamp, first = t - last > 200, dy = Math.abs(e.deltaY), dx = Math.abs(e.deltaX);
      last = t;
      if (first) { sure = false; kind = 'pad'; prev = null; same = 0; }
      if (sure) return kind;
      const say = (k) => { kind = k; sure = true; return k; };
      if (e.momentum === true || (dx && dy)) return say('pad');            // only a trackpad coasts or moves two ways at once
      if (e.deltaMode === 1) return say('wheel');                          // Firefox counts a wheel in lines
      const wd = Math.abs(e.wheelDeltaY || 0), three = Math.abs(wd - 3 * dy) <= 1.5;
      const zoom = window.devicePixelRatio || 1, notch = (n) => Math.abs(n - 120 * Math.round(n / 120)) <= 0.51 * zoom;
      if (wd >= 20 && !three && (wd % 120 === 0 || notch(wd * zoom))) return say('wheel'); // Chrome: 120 a notch whatever its pixels are, less when zoomed in
      // Safari on a Mac: a wheel's speed comes in steps of 40/65536 px, a trackpad's in whole or half pixels
      const steps = dy * 1638.4, half = Math.abs(dy * 2 - Math.round(dy * 2)) < 1e-6;
      if (dy >= 3.9 && !half && Math.abs(steps - Math.round(steps)) < 1e-3) return say('wheel');
      if (first && dy >= 40 && !(three && half)) return say('wheel');                          // fingers start small, a fast notch does not
      if (three && half && dy && dy < 16) return say('pad');
      same = prev === dy ? same + 1 : 0; prev = dy;
      if (dy >= 16 && same >= 2) return say('wheel');                      // the same step again and again
      return kind;
    };
  }

  window.WheelScroll = function (lenis, options) {
    const o = { ...DEFAULTS, ...options }, sort = sorter(), A = lenis.animate;
    const advance = A.advance, fromTo = A.fromTo, before = lenis.options.virtualScroll;
    let next = false, heavy = false, v = 0, kind = null;
    const pull = () => 6 * Math.pow(1 / 5, (o.weight - 1) / 9);            // 6 a second is Lenis at lerp 0.1
    const lead = () => o.hold * Math.max(1, o.distance) * window.innerHeight;

    lenis.options.virtualScroll = function (d) {
      if (before && before(d) === false) return false;
      const e = d.event;
      if (e.type !== 'wheel' || e.ctrlKey || !d.deltaY) return true;
      const read = sort(e);
      kind = o.device === 'auto' ? read : o.device;
      if (!o.on || kind !== 'wheel') return true;
      const at = lenis.animatedScroll, left = lenis.targetScroll - at, turned = left * d.deltaY < 0;
      const want = (turned ? 0 : left) + d.deltaY * o.distance, max = lead();
      const to = at + Math.max(-max, Math.min(max, want));
      // already moving (a link, a trackpad glide, a turn and back): keep only the speed that comes to rest at the target
      if (v * (to - at) > 0 && Math.abs(v) > 2 * pull() * Math.abs(to - at)) v = 2 * pull() * (to - at);
      // never exactly 0: Lenis hands an empty event back to the browser, which would then scroll by itself
      d.deltaY = to - lenis.targetScroll || 0.001 * Math.sign(e.deltaY);
      next = true; queueMicrotask(() => { next = false; });                // Lenis starts the move in this same task
      return true;
    };

    // The weight applies only for a move a wheel started. Any other move (a link, a trackpad) is Lenis's own.
    A.fromTo = function (...a) { heavy = next; next = false; return fromTo.apply(this, a); };
    A.advance = function (dt) {
      if (!this.isRunning) { v = 0; return; }
      const from = this.value;
      if (!heavy) { advance.call(this, dt); v = dt > 0 ? (this.value - from) / dt : v; return; }
      if (!(dt > 0)) return;
      const k = pull(), max = o.top * window.innerHeight, END = 20;         // END: px a second, so the last pixels do not crawl
      let x = from, done = false;
      for (let left = Math.min(dt, 0.25); left > 1e-6 && !done; left -= 1 / 240) {
        const h = Math.min(left, 1 / 240), d = this.to - x, want = Math.sign(d) * Math.min(max, max * (1 - Math.exp((-k * Math.abs(d)) / max)) + END);
        v += (want - v) * (1 - Math.exp(-4 * k * h));
        x += v * h;
        if ((this.to - x) * d <= 0 || Math.abs(this.to - x) < 0.5) { x = this.to; done = true; }
      }
      const end = lenis.limit;
      if (x < 0 || x > end) { x = Math.max(0, Math.min(end, x)); done = true; } // the page got shorter on the way
      this.value = x;
      if (done) { v = 0; this.stop(); }
      if (this.onUpdate) this.onUpdate(x, done);
    };
    return { set: (p) => Object.assign(o, p), get options() { return { ...o }; }, get kind() { return kind; } };
  };
  window.WheelScroll.DEFAULTS = DEFAULTS;
  window.WheelScroll.sorter = sorter;
})();
