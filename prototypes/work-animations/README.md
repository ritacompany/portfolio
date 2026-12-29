# Works section motion

Ideas for how the works section on the home page moves, on a copy of the real page. Chadwick's words, 29 December: "start to work on more animations on the works section. including things like things that change within this laptop frame and a consistent movement behavior."

Live page: https://claude.ai/artifact/B9U3RZYiujhdCp25X1sVXH (private to Chadwick).

Nothing under `site/` or `prototypes/laptop-designer/` is changed. The shared rule is in `docs/motion/work-section/MOVEMENT.md`.

## What is here

- `src/rule.js`: the shared numbers and curves. Everything that moves reads them.
- `src/screens.js`: the four ideas for the laptop's screen. Each is told when the card arrives and when the mouse comes, moves and goes, and draws the screen for that moment out of the real picture.
- `src/laptop.js`: the designer's own laptop with a screen that can change. The same picture lights the keys.
- `src/home.js`: runs in the copy of the home page. The three cards, the three arrivals, the mouse, one loop that stops when nothing moves.
- `src/app.js`, `src/page.html`: the page around it.
- `src/crop-screens.py`, `src/make-line.py`, `src/make-laptops.mjs`: make the product crops, the squiggle's middle line and the list of laptops.
- `checks/`: `GATES.md` says what each one proves. `strip.cjs` makes frame strips, `film.cjs` makes the films.

## Running it

    node build.mjs
    for i in line inside colour pluck; do node checks/film.cjs screen $i 30; done
    for i in lines light open; do node checks/film.cjs arrive $i 30; done

`page/` is not in git. Serve it over http, because the home copy stays empty when opened as a file.

## Good to know

- Any laptop from the designer works: pick a preset, paste a Send back or open its settings file. `data/saved.json` holds the ones Chadwick had saved on 29 December; newer ones have to be pasted or read again.
- A flickering glow is held still here, so the page can rest.
- On a slow computer the laptop is drawn with fewer pixels while it moves, then every other screen picture is skipped. The timing stays the same.
- Mid gray and Preset 4 are the same laptop as Slim, fixed top but for a hair, so only that one is listed.
