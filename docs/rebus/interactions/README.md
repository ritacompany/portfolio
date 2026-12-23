# Rebus interactions

Behaviours for boards 51, 52b, 58, 58.5 and 59, made for Chadwick to feel before one is built. Made 22 Dec 2026.

- `alternatives.json`: names, triggers, what a click means, 21st.dev source and the pick per board.
- `moves.js`: the behaviours in plain JavaScript. Nothing from 21st is installed; each behaviour was read from the component's code and written for the board.
- `page.html` and `build.mjs`: the review page. The boards are pulled from `../canvas/project/` at build time, so change them there. `node build.mjs <harness>/skills/tool-defaults/starter <out>/index.html`
- `check.mjs`: `data`, `rest` (still matches the canvas), `use` (mouse, touch and less motion), `smooth`, `keep`, `shots`. Add a board number to run one board.
- `GATES.md`: what was proven.

The phone layouts were made here, because the boards only exist at 1440. "Each" was read as the current boards that came from a moving reference; he has not confirmed that.

23 Dec: 51 D and E are Chadwick's own idea (a band recolours after you leave it, in the direction you left). They have no 21st source. D is now the pick for 51.

51 F (23 Dec): `cutouts/` holds 15 magazine cutouts. Twelve were made in Krea 3 through FLORA (private project "Rebus 51 magazine cutouts", 12 images at $0.063 and 12 background removals at $0.002). The scoop is Chadwick's own Krea 3 image from his "Portfolio items" canvas and the two cats are the cutouts on his home page. `cutouts/cut.py` adds the white paper edge. The subjects come from that canvas, his site and his hero notes; nothing copies a brand from his references.

51 G (23 Dec) is his second note: bands start in the site green #077938 with white text and turn black for good once left.

51 H (23 Dec) is F and G in one, after his yes. It is the pick for 51.

Board 58 (23 Dec, his ask "one thing per line"): the page builds from `boards/ThingsLines.dc.html`, with one tag and one picture on each of 11 lines. The earlier layout is untouched in `../canvas/project/Things.dc.html`; to bring it back, set `b58` to `Things` in `build.mjs` and `check.mjs`.
