# Wordmark stretch tuner

A tuner for the giant CDWK in Hero option 4 (Figma, Desktop 1 (MVP), page CS, Current version, node `6694:7413`).
The word stretches toward the pointer like a rubber strip pinned at both ends. The reference is the OMSE studio
site from his screenshot. Figma holds no motion on this hero, so every motion value here is a starting point for
him to judge. Nothing under `site/` is touched.

- `engine.js`: the stretch itself, no dependencies. This is the part to reuse when the hero is built.
- `glyphs.js`: C, D, W and K outlines read from the site's own Satoshi files, in Regular, Medium and Bold.
- `tuner.js`, `tuner.css`, `index.html`: the panel and the page preview. `tool.css`, `tool.js` and the Aspekta fonts
  are the tool-defaults starter, copied unchanged.
- `reference/hero-option-4-figma.png`: the Figma frame the resting word is checked against.
- `assets/below-hero.jpg`: the section under the hero, exported from the same Figma page.

Liquify (his ask, 22 Dec): a soft brush bends the letters after the stretch. It runs along the word with the pointer
on its own spring and holds one height unless told to follow the pointer. Bloat or pinch, push, twirl and ripple each
have a slider and mix; the picks above them set one tool alone. The outer ends stay on the side margins unless he
turns that off. Everything is in `liquify`, `brush` and `place` in `engine.js`.

It opens on the values he sent back on 22 Dec (`reference/sent-2026-12-22.json`) with a slight bloat on top. That
bloat's numbers are ours. The other start points keep the first pass values with liquify off.

The OMSE start point follows the sum that site used on 22 Dec 2026: 200 strips weighted by (1 minus distance) to the
power 10, a pointer pulled to the middle by a cube, a slow glide, a sweep that never stops and a word that
flattens on scroll. It is our own code, within 0.8 percent of the word's width at five pointer places.

Side margins (his ask, 22 Dec): both ends of the word sit 14.2 px in, the Figma left margin. The Figma frame has the
K ending 36.6 px in, so the word is 22.4 px wider here at the same height.

Tablet and phone previews are a stand in, since the Figma file has the hero at desktop width only.

Build one file: `node build.mjs <claude-harness>/skills/tool-defaults/starter/inline.mjs <out.html>`.
Check: `node check-ui.cjs <rest|margins|sent|liquify|brush|reference|ends|follow|state|calm|taste>`; gates are in `GATES.md`.
