// Tuner for the Mondai drift versions, proposal page only (never shipped). Uses the shared edit panel
// (site/dev/preview/edit-panel.js). Each control's key is a key of MONDAI in home-b.js (haven is PARALLAX.haven),
// so Copy values pastes straight back there. Picking a version loads its values; the sliders then fine tune it.
(() => {
  const HB = window.HomeB;
  if (!HB || window.__RENDER__) return;
  const VERSIONS = HB.versions;
  const START = { version: "a", ...VERSIONS.a, haven: true };
  let group = null, ready = false;
  const push = (_, __, v) => HB.apply({ from: v.from, to: v.to, size: v.size, ends: v.ends, version: v.version, haven: v.haven });
  const pickVersion = (value, key, v) => {
    const preset = VERSIONS[value];
    const g = group || (window.EditPanel && window.EditPanel.group("home-b-mondai"));
    // A saved version replayed on load keeps his saved sliders; a fresh pick loads the version's values.
    if (ready && preset && g && !same(v, preset)) { g.set(preset); return; }
    push(value, key, v);
  };
  const same = (v, p) => Object.keys(p).every((k) => v[k] === p[k]);
  const still = !!HB.reduced;

  const def = {
    id: "home-b-mondai", title: "Mondai drift", tab: "Motion",
    note: still
      ? "Your system asks for reduced motion, so nothing moves here; size still applies."
      : "A: tucks under the frame's top and lands as drawn as it leaves. B: the same, but lands when the frame is mid screen and holds. C: smaller swing either side of as drawn. Today: the first proposal.",
    controls: [
      { key: "version", label: "Version", type: "select", value: START.version,
        options: [["a", "A, tuck in and land"], ["b", "B, land mid screen and hold"], ["c", "C, small swing"], ["today", "Today's proposal"]], onInput: pickVersion },
      { key: "from", label: "Starts at", min: -25, max: 10, step: 0.5, unit: "%", value: START.from, hint: "Of the frame's height from where it is drawn; below 0 the laptop's top hides under the frame's top", onInput: push },
      { key: "to", label: "Ends at", min: -10, max: 25, step: 0.5, unit: "%", value: START.to, hint: "0 is exactly as drawn; above 0 it ends lower", onInput: push },
      { key: "size", label: "Size", min: 1, max: 1.25, step: 0.01, unit: "x", value: START.size, hint: "Laptop and chair, grown from the laptop's top edge", onInput: push },
      { key: "ends", label: "Drift ends when", type: "select", value: START.ends,
        options: [["top", "the frame leaves the top"], ["middle", "the frame reaches mid screen"]], onInput: push },
      { key: "haven", label: "Haven parallax", type: "toggle", value: START.haven, hint: "Off holds Haven still, so you feel Mondai alone", onInput: push },
    ],
    actions: [{ label: "Start values", onClick: (g) => g.reset() }],
  };
  // The panel replays saved values inside register; only picks after that load a version's values.
  if (window.EditPanel) group = window.EditPanel.register(def);
  else (window.EditPanelQueue ||= []).push(def);
  setTimeout(() => { ready = true; }, 0);
})();
