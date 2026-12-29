# The harness pictures as line art

`out/board.svg` is the whole board and `out/pictures/` holds each picture on its own, as named, grouped layers. Lettering on the objects is Satoshi, turned into shapes. His board in the Flat editor and the scroll page are untouched until he says so.

- `iso.mjs`: the drawing kit. One isometric angle, solid black shapes, a heavy outline and thin lines. The line weights are in `WEIGHT`.
- `pictures.mjs`: the eleven pictures, plus the plotter as an alternative for the middle one.
- `his-now.mjs`: reads his board from `../flat/his-board-now.fig`, so boxes, names and words come from his save.
- `page.html`, `build.mjs`, `check.mjs`, `GATES.md`: the page he reviews on, its build and its checks.

To build: install paper, opentype.js, kiwi-schema, fzstd and pako in a scratch folder and point `KIT_MODULES` at it. Run `node his-now.mjs NOW.json`, then `node build.mjs OUT NOW.json STARTER`, where STARTER is the starter folder of the tool-defaults skill.
