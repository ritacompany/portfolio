// Tuner for the Selected works marquee, proposal page only (never shipped). Uses the shared edit panel
// (site/dev/preview/edit-panel.js). Each control's key is a key of MARQUEE in marquee.js, and Copy values
// lists them by the same names, so his values paste straight back there.
(() => {
  const M = window.Marquee;
  if (!M || window.__RENDER__) return;
  const START = { ...M.values };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onInput = (_, __, values) => M.apply(values);

  const def = {
    id: "home-b-marquee", title: "Selected works marquee", tab: "Motion",
    note: still
      ? "Your system asks for reduced motion, so the band holds still here; spacing still applies."
      : "Speed is in pixels per second at 1440; tablet and phone slow it to match their smaller type. Spacing 65 is today's gap.",
    controls: [
      { key: "on", label: "On", type: "toggle", value: START.on, hint: "Off holds the band still where it sits today, to compare", onInput },
      { key: "speed", label: "Speed", min: 5, max: 200, step: 1, unit: "px/s", value: START.speed, hint: "How fast the words slide, at 1440", enabledWhen: (v) => v.on, onInput },
      { key: "spacing", label: "Spacing", min: 0, max: 240, step: 1, unit: "px", value: START.spacing, hint: "Gap between each word and asterisk, at 1440", onInput },
      { key: "direction", label: "Direction", type: "select", options: [["left", "left"], ["right", "right"]], value: START.direction, hint: "Left moves the words the way they read", enabledWhen: (v) => v.on, onInput },
    ],
    actions: [{ label: "Start values", onClick: (g) => g.reset() }],
  };
  window.EditPanel ? window.EditPanel.register(def) : (window.EditPanelQueue ||= []).push(def);
})();
