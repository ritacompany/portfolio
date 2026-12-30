# Works section motion

Ideas for how the objects in the works section turn in space, on a copy of the real home page. Chadwick's words, 29 December: "the work section animations were for the object itself nott he screen i already have plans for the screen. i am talking about things like the laptop automatically rotating on its x axis in a circle fr instance but then this also has to do with scrolling behavior as well potentialy." The first round, about the screen, is in git history. The turntable is their favourite so far, and the page opens on it live, without the big title, to compare the three scroll behaviours by hand.

Live page: https://claude.ai/artifact/B9U3RZYiujhdCp25X1sVXH (private to Chadwick).

Nothing under `site/` or `prototypes/laptop-designer/` is changed. The shared rule is in `docs/motion/work-section/MOVEMENT.md`.

## Where it stands, 29 December

Parked in the afternoon and taken up again in the evening. The live site keeps what it has until Chadwick says yes.

- Direction: the turntable with Flick. It turns softly by itself, slower in the middle of the window, and scrolling spins it by its speed.
- The page opens on that, live, on Fill, without the big title and with the site's smooth scrolling. Five sliders; the rest is folded away. Full screen works as in the mouse tool.
- Chadwick felt it: "honestly this is really good". The laptop starts already open, with no opening move.
- Next: the picture on the laptop's screen, in its own session (branch `claude/laptop-screen`, folder `prototypes/laptop-screen/`). It joins here when it is ready. Only after Chadwick's yes does any of it go to `site/`.

## What is here

- `src/turns.js`: the kinds of turn, what scrolling does to them and the spring that keeps every move smooth.
- `src/rule.js`: the shared numbers and curves.
- `src/laptop.js`: the designer's own laptop, able to go round its middle and small enough to do so between the words.
- `src/home.js`: runs in the copy of the home page. The three objects, the mouse, the arrivals and one loop that stops when nothing moves or nothing is in view.
- `src/app.js`, `src/page.html`: the page around it.
- `src/make-laptops.mjs`: makes the list of laptops from `data/saved.json` (read from the designer's store) and the designer's own presets.
- `checks/`: `GATES.md` says what each one proves. `strip.cjs` makes frame strips, `film.cjs` makes the films.

## Running it

    node build.mjs
    for i in tumble spin sway; do node checks/film.cjs turn $i 30; done
    for i in flick push drive settle; do node checks/film.cjs scroll $i 30; done
    for i in lines light open; do node checks/film.cjs arrive $i 30; done

`page/` is not in git. Serve it over http, because the home copy stays empty when opened as a file.

## Good to know

- Any laptop from the designer works: pick a preset, paste a Send back or open its settings file. `data/saved.json` holds the ones Chadwick had saved on 29 December; newer ones have to be pasted or read again.
- A flickering glow is held still here, so the page can rest.
- On a slow computer the laptop is drawn with fewer pixels while it moves. The timing stays the same.
- Mid gray and Preset 4 are the same laptop as Slim, fixed top but for a hair, so only that one is listed.
