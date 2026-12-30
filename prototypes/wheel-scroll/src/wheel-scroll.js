// Wheel scroll: gives a mouse wheel a top speed and a soft start on the page's own Lenis (1.1.20). Nothing else changes:
// a trackpad, touch, links, the menu lock and reduced motion stay exactly as Lenis runs them.
//
// Why: Lenis moves about a tenth of what is left on every frame. A flick of a wheel leaves thousands of pixels at once, so
// the page, and every animation tied to it, runs at thousands of pixels a second.
//
//   Top speed  the page never moves faster than `top` screens a second under a wheel, however hard the flick.
//   Glide      how long one notch takes to come to rest, in seconds. It starts from still, so notches join up.
//   Turning    a notch the other way answers at once: what was left of the flick is dropped.
//
// How the top speed holds without a brake: the page follows its target on a critically damped spring, whose speed can never
// pass (rate x distance / 2). So the target is simply never let further ahead than 2 x top / rate.
//
//   const wheel = WheelScroll(lenis, { top: 3, glide: 0.6 });   wheel.set({ top: 2.5 });
(function () {
  const DEFAULTS = { on: true, top: 3, glide: 0.6, device: 'auto' };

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
    let next = false, spring = false, v = 0, kind = null;
    const rate = () => 6.64 / Math.max(0.1, o.glide);                      // 6.64: where a critically damped move is 99 percent done
    const lead = () => (2 * o.top * window.innerHeight) / rate();          // how far ahead the target may be

    lenis.options.virtualScroll = function (d) {
      if (before && before(d) === false) return false;
      const e = d.event;
      if (e.type !== 'wheel' || e.ctrlKey || !d.deltaY) return true;
      const read = sort(e);
      kind = o.device === 'auto' ? read : o.device;
      if (!o.on || kind !== 'wheel') return true;
      const at = lenis.animatedScroll, left = lenis.targetScroll - at, turned = left * d.deltaY < 0;
      const want = (turned ? 0 : left) + d.deltaY, max = lead();
      const to = at + Math.max(-max, Math.min(max, want));
      // already moving (a link, a trackpad glide, a turn and back): keep only the speed that comes to rest at the target
      if (v * (to - at) > 0 && Math.abs(v) > rate() * Math.abs(to - at)) v = rate() * (to - at);
      // never exactly 0: Lenis hands an empty event back to the browser, which would then scroll by itself
      d.deltaY = to - lenis.targetScroll || 0.001 * Math.sign(e.deltaY);
      next = true; queueMicrotask(() => { next = false; });                // Lenis starts the move in this same task
      return true;
    };

    // The spring runs only for a move a wheel started. Any other move (a link, a trackpad) is Lenis's own.
    A.fromTo = function (...a) { spring = next; next = false; return fromTo.apply(this, a); };
    A.advance = function (dt) {
      if (!this.isRunning) { v = 0; return; }
      const from = this.value;
      if (!spring) { advance.call(this, dt); v = dt > 0 ? (this.value - from) / dt : v; return; }
      if (!(dt > 0)) return;
      const w = rate(), d = from - this.to, k = v + w * d, f = Math.exp(-w * dt);
      let x = this.to + (d + k * dt) * f, done = false;
      v = (v - w * k * dt) * f;
      if ((d < 0 && x > this.to) || (d > 0 && x < this.to) || (Math.abs(x - this.to) < 0.5 && Math.abs(v) < 20)) { x = this.to; done = true; }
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
