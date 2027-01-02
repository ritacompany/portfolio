# Laptop styles for the Framework card

Six live 3D laptops to compare with the one on the site: A soft low-poly, B soft voxel, C dithered 3D, D retro 3D,
E grainy clay render, F hybrid voxel. From two screenshots he sent on 27 Dec. Nothing under `site/` is changed.

- `page/js/laptop-styles.js`: all six models, made in code, with the site's placement, pose, camera and hover values.
  `mount(media, id, params)` draws one in a card, so a pick can move to `site/js/work-devices.js`.
- `page/js/section.js`, `page/section.html`: the work section around it. Its markup and styles are read from `site/` at build.
- `page/js/app.js`, `page/index.html`: the page's own list, controls, notes and Send back, on the tool-defaults starter.
- `page/frames/`: the current laptop and the phone as eleven pictures each, recorded from the site's code by `capture.mjs`.
- `node build.mjs <out>` puts the page together. `node check.cjs <draw|fit|hover|controls|state|tool|site>` are the checks in `GATES.md`.

Live page: https://claude.ai/artifact/LZnBtNW4gC1QZgHnWoUo52 (private to him).
