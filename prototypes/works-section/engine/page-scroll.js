// Page scroll: the mouse wheel's weight (../../wheel-scroll/src/wheel-scroll.js, as it is) on the page's own Lenis, and nothing for a trackpad.
// A trackpad already moves the page well, so it gets exactly the scroll it always had. Chrome says for sure which of the two it is at the
// start of a gesture: a trackpad's wheelDelta is three times its whole pixels. Elsewhere the sorter in wheel-scroll.js decides.
//   PageScroll(lenis, { top: 2, weight: 5 });
(function () {
  window.PageScroll = function (lenis, options) {
    const wheel = window.WheelScroll(lenis, options), before = lenis.options.virtualScroll, chrome = /Chrome\//.test(navigator.userAgent); let last = -1e9;
    lenis.options.virtualScroll = function (d) { const e = d.event; if (chrome && e.type === 'wheel') { if (e.timeStamp - last > 200) wheel.set({ device: Number.isInteger(e.deltaY) && Math.abs(e.wheelDeltaY) === 3 * Math.abs(e.deltaY) && e.deltaY ? 'pad' : 'auto' }); last = e.timeStamp; } return before(d); };
    return wheel;
  };
})();
