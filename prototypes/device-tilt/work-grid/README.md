# Work grid with 3D devices: the tuner

The work grid, version C (PR 102, `site/dev/work-grid/c/`), with the live 3D laptop in the Framework card and the
phone in the Haven card, inside a tuner built to the tool-defaults skill and the Swipe taste library's product UI
defaults. Nothing under `site/` is changed.

- `page/index.html`, `page/css/tuner.css`, `page/js/tuner.js`: the tuner. Top bar: Light or Dark, Desktop,
  Tablet or Phone preview width, Copy values, hide or show the controls. Right panel: drag its left edge to
  resize (double click for the default width), groups fold open and shut. Sliders and number fields are
  continuous; drag a number field sideways to scrub it, Shift for ten times finer.
- `page/grid.html`: version C's own HTML and CSS with `page/js/devices-grid.js` and the site cursor. It runs in
  the tuner's preview frame at a real width, scaled down to fit when the stage is narrower.
- `page/js/defaults.js`: the starting values, shared by both.
- Everything saves on its own in localStorage (`wg3d-tuner-v1`).

Placement (his ask, 10 Dec): each device stands where the grey square is. Its drawn bottom sits on the square's
bottom edge, so the gap to the text below is always the square's gap, at every width and while it turns or grows
on hover. At size 1 the device's longer side equals the square's side; bigger sizes grow upward and stop at the
top of the art area. Parts hidden behind the body (the laptop's feet) are measured out from the drawn pixels.

Models are not in git: copy `laptop.glb` and `phone.glb` (made with `../export.py`) into `page/dev3d/` to run it
locally. The published preview loads them from assets uploaded to the artifact.

Checks: `GATES.md`, run with `node check-ui.cjs <resize|collapse|sliders|taste|state|gap|toolcheck>`.
