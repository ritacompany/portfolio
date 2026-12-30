# The harness pictures as line art

Each picture is one 3D object seen by two cameras: straight above for the flat board, and tipped at the scroll page's own angle (turn 58, tilt 41). They are never drawn separately, so the two views always match. Never put a tipped drawing on the flat board.

`out/board-above.svg` and `out/board-tipped.svg` are the whole board both ways. `out/pictures/above/` and `out/pictures/tipped/` hold each picture on its own, as named, grouped layers. Kept plain on purpose: no white areas, words or props. White is only the outer edge of each object; everything inside it and the boxes are one grey. His board in the Flat editor and the scroll page are untouched until he says so.

- `iso.mjs`: the drawing kit and its camera. Solid black shapes, a heavy outline and thin lines. The line weights are in `WEIGHT`.
- `pictures.mjs`: the eleven objects, each on the spot his own picture has on the board.
- `rounds/`: earlier flat pictures. 2 had white areas and more detail, 3 had every line white. The page shows 3 as the last round.
- `frames.mjs`: the board at 25 steps between the two views.
- `his-now.mjs`: reads his board from `../flat/his-board-now.fig`, so boxes, names and words come from his save.
- `page.html`, `build.mjs`, `check.mjs`, `GATES.md`: the page he reviews on, its build and its checks.

To build: install paper, opentype.js, kiwi-schema, fzstd and pako in a scratch folder and point `KIT_MODULES` at it. Run `node his-now.mjs NOW.json`, then `node build.mjs OUT NOW.json STARTER`, where STARTER is the starter folder of the tool-defaults skill.

## The scroll

`scroll/` puts these drawings into a copy of his scroll page, version D. `scroll/build.mjs` reads the built page from `../board` and swaps the objects, the boxes and the opening; the camera, path, pace and words stay that page's own. The page it reads is never changed.

- `scroll/live.js`: the drawing kit without the slow shape joining, so it can redraw on every step of the scroll. `pictures.mjs` draws with either kit. Its `u` is each object's move, and at 0 it is the picture on the board.
- `scroll/check.mjs`: opening, whole, smooth and use.
