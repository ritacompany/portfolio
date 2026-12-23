# Rebus interactions

Behaviours for boards 51, 52b, 58, 58.5 and 59, made for Chadwick to feel before one is built. Made 22 Dec 2026.

- `alternatives.json`: names, triggers, what a click means, 21st.dev source and the pick per board.
- `moves.js`: the behaviours in plain JavaScript. Nothing from 21st is installed; each behaviour was read from the component's code and written for the board.
- `page.html` and `build.mjs`: the review page. The boards are pulled from `../canvas/project/` at build time, so change them there. `node build.mjs <harness>/skills/tool-defaults/starter <out>/index.html`
- `check.mjs`: `data`, `rest` (still matches the canvas), `use` (mouse, touch and less motion), `smooth`, `keep`, `shots`. Add a board number to run one board.
- `GATES.md`: what was proven.

The phone layouts were made here, because the boards only exist at 1440. "Each" was read as the current boards that came from a moving reference; he has not confirmed that.

23 Dec: 51 D and E are Chadwick's own idea (a band recolours after you leave it, in the direction you left). They have no 21st source. D is now the pick for 51.
