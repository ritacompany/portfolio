// Page scroll: one place for how the page answers a mouse wheel and a trackpad, on the page's own Lenis (1.1.20).
// The mouse wheel's weight is ../../wheel-scroll/src/wheel-scroll.js, as it is. This adds a top speed for a trackpad: a gentle or normal
// swipe never reaches it and stays exactly as it was, a hard one takes a little longer and still goes as far. Links, the keyboard and a
// finger on glass are left alone.
//   const page = PageScroll(lenis, { on: true, top: 1.8, weight: 6, distance: 1, pad: 2.5 });   page.set({ top: 2 });   pad 0 is no limit
(function () {
  window.PageScroll = function (lenis, options) {
    const o = { pad: 0, ...options }, wheel = window.WheelScroll(lenis, options), A = lenis.animate, advance = A.advance, fromTo = A.fromTo, before = lenis.options.virtualScroll; let next = false, pad = false;
    lenis.options.virtualScroll = function (d) { const go = before(d); if (go !== false && d.event.type === 'wheel' && !d.event.ctrlKey && wheel.kind === 'pad') { next = true; queueMicrotask(() => { next = false; }); } return go; };
    A.fromTo = function (...a) { pad = next; next = false; return fromTo.apply(this, a); };
    A.advance = function (dt) {
      if (!pad || !o.pad || !this.isRunning) return advance.call(this, dt);
      const from = this.value, tell = this.onUpdate; let done = false; this.onUpdate = (v, end) => { done = end; }; advance.call(this, dt); this.onUpdate = tell;
      const most = o.pad * window.innerHeight * Math.min(dt, .25), by = this.value - from; if (Math.abs(by) > most) { this.value = from + Math.sign(by) * most; this.isRunning = true; done = false; } if (tell) tell(this.value, done);
    };
    return { set: (p) => { Object.assign(o, p); wheel.set(p); }, get options() { return { ...wheel.options, ...o }; }, get kind() { return wheel.kind; } };
  };
})();
