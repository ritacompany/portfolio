// Tuner for the Selected works parallax, proposal page only (never shipped). Uses the shared edit panel
// (site/dev/preview/edit-panel.js). Every value maps to PARALLAX in home-b.js; Copy values pastes back there.
(() => {
  const HB = window.HomeB;
  // Reduced motion: nothing moves, so nothing to tune. The renderer films the page without the tuner.
  if (!HB || window.__RENDER__) return;
  const SPEC = { on: true, travel: 19, zoomFollows: true, scale: 1.19, start: 100, end: 0, scrub: 0, lift: 20 };

  let queued = null;
  const push = (v) => {
    queued = v;
    requestAnimationFrame(() => {
      if (!queued) return;
      const x = queued; queued = null;
      HB.apply({ on: x.on, travel: x.travel, scale: x.zoomFollows ? null : x.scale, start: x.start, end: x.end, scrub: x.scrub });
    });
  };
  const onInput = (_, __, values) => push(values);

  const parallax = {
    id: "home-b-parallax", title: "Picture parallax", tab: "Motion",
    note: "Starts at the spec (swipe parallax-images). Haven is still the current picture: the expanded one swaps in with no code change; until then about 8 percent is cropped on each side.",
    controls: [
      { key: "on", label: "Parallax", type: "toggle", value: SPEC.on, hint: "Off shows the pictures still, to compare", onInput },
      { key: "travel", label: "Travel", min: 0, max: 30, step: 0.5, unit: "%", value: SPEC.travel, hint: "How far each picture drifts inside its frame, in percent of the frame's height", enabledWhen: (v) => v.on, onInput },
      { key: "zoomFollows", label: "Haven zoom follows travel", type: "toggle", value: SPEC.zoomFollows, hint: "Zoom stays at 1 plus travel, so the frame never shows an edge", enabledWhen: (v) => v.on, onInput },
      { key: "scale", label: "Haven zoom", min: 1, max: 1.5, step: 0.005, unit: "x", value: SPEC.scale, hint: "Less than 1 plus travel shows the frame's edge", enabledWhen: (v) => v.on && !v.zoomFollows, onInput },
      { key: "start", label: "Starts when the frame's top reaches", min: 0, max: 100, step: 1, unit: "%", value: SPEC.start, hint: "100 is the bottom of the screen", enabledWhen: (v) => v.on, onInput },
      { key: "end", label: "Ends when the frame's bottom reaches", min: 0, max: 100, step: 1, unit: "%", value: SPEC.end, hint: "0 is the top of the screen", enabledWhen: (v) => v.on, onInput },
      { key: "lift", label: "Mondai lift", min: 0, max: 40, step: 1, unit: "%", value: SPEC.lift, hint: "Raises the laptop and chair in its frame, in percent of the frame's height. 0 is the Figma frame", onInput: (v) => { const m = document.querySelector(".wk-media-mondai"); if (m) m.style.setProperty("--mondai-lift", v); window.ScrollTrigger && window.ScrollTrigger.refresh(); } },
      { key: "scrub", label: "Catch up", min: 0, max: 1.5, step: 0.05, unit: "s", value: SPEC.scrub, hint: "0 follows the scroll exactly; more lets the picture trail behind", enabledWhen: (v) => v.on, onInput },
    ],
    actions: [{ label: "Spec values", onClick: (g) => g.reset() }],
  };

  const lenis = HB.lenis;
  const setLenis = (v) => {
    if (!lenis) return;
    lenis.options.lerp = v.lerp;
    lenis.options.wheelMultiplier = v.wheel;
    if (lenis.virtualScroll) lenis.virtualScroll.options.wheelMultiplier = v.wheel;
  };
  const scroll = {
    id: "home-b-scroll", title: "Scroll feel", tab: "Scroll",
    note: "The whole page's smooth scroll, which carries the parallax. Branch 2 runs 0.1 and 1; your pick of 0.075 and 0.9 for every page (commit 0682a22) is not on this branch yet.",
    controls: [
      { key: "lerp", label: "Smoothing", min: 0.02, max: 0.2, step: 0.005, value: 0.1, hint: "Lower glides longer", onInput: (_, __, v) => setLenis(v) },
      { key: "wheel", label: "Wheel speed", min: 0.5, max: 1.5, step: 0.05, value: 1, hint: "Distance per wheel step", onInput: (_, __, v) => setLenis(v) },
    ],
    actions: [
      { label: "Branch 2 now", onClick: (g) => g.set({ lerp: 0.1, wheel: 1 }) },
      { label: "Your every page pick", onClick: (g) => g.set({ lerp: 0.075, wheel: 0.9 }) },
    ],
  };

  for (const def of lenis ? [parallax, scroll] : [parallax]) {
    window.EditPanel ? window.EditPanel.register(def) : (window.EditPanelQueue ||= []).push(def);
  }
})();
