# Rebus composer

A free transform tool for the rebus boards on the Rebus section canvas. It opens his own boards, lets him change everything that
shapes the composition and keeps a desktop version plus three tablet and three phone takes of each.

- What he asked for, one row each: `ASKS.md`. What proves each row: `GATES.md`.
- `boards.js` is made from the canvas boards in `docs/rebus/canvas/project` by `node import/import.mjs`. Bring those files up to date from the live canvas before running it.
- `engine.js` draws a board, `model.js` changes one, `app.js` is the screen. `tool.css` and `tool.js` are the tool starter, unchanged.
- `now.js` holds the three boards he settled on 23 Dec (51, 52b and 58), made by `node import/now.mjs`. Everything earlier stays in the tool under Earlier rounds.
- `art/` holds his cutouts without a white edge. `edge.js` traces an image so its border can follow the outline: smooth, scissors or torn.
- `play.js` holds the interactions for 52b and 58. They run in full screen on the edited board. On 51 Cat dad is third and flickers, briefly, as it reaches the middle of the screen, to show Occasional idiot behind it, crossed out with jk, unless he picks Still; the others stay still until he picks one. The jk outlines come from Covered By Your Grace (SIL Open Font License).
- Comments use the page's `comments` capability with its own anchors. A comment is named like `51 desktop, "OCCASIONAL IDIOT" [Now51/D/e31]`: board, version and item id. To answer one that asks for a board change, write `boards/<board>` with a newer `t`; an open tool shows it at once, with Undo.
- The live tool: https://claude.ai/artifact/JfbJUbRAUQtdgmkmwFF92G (private). Publish a new build over it with the same slug; saved work lives in its database and stays.
- `node build.mjs` makes the one file to publish, `dist/rebus-composer.html`.

## Checks

Run from this folder. Each finishes in well under a minute.

- `node check/fidelity.mjs`: every board against the canvas board it came from. `--plant` breaks them on purpose.
- `node check/asks.mjs`: one real browser test per ask. Name some to run only those (`G5 G7`). `--plant` breaks the tool one way per test and wants each one noticed.
- `node check/saved.mjs <boards dump> <older build>`: his saved boards still open exactly as he left them.
- The tool defaults checker from the harness repo, on the built file.

## Taking a finished board back to the canvas

Send writes `outbox/<board>` in the page's database: for each version, its size, background, finished HTML and the board data, and the
images used with their asset ids. In the HTML an image source reads `image:<id>`; swap it for the asset. Read the live canvas first, add
the board as a new frame and never overwrite the one it came from unless he says so.

## Worth knowing

- Nothing in the tool mentions or enforces the brief's rules: his call, 22 Dec.
- A tablet or phone take follows the desktop until it is edited, then stands on its own. "Redraw from the desktop" resets one. Words changed in the Tags strip reach every version.
- On boards made of rows or bands, the redrawn takes keep one picture per tag and leave out the small captions, which repeat the tag.
