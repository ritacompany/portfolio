# Works section motion

Ideas for how the objects in the works section turn in space, on a copy of the real home page. Chadwick's words, 29 December: "the work section animations were for the object itself nott he screen i already have plans for the screen. i am talking about things like the laptop automatically rotating on its x axis in a circle fr instance but then this also has to do with scrolling behavior as well potentialy." The first round, about the screen, is in git history. The turntable is their favourite so far, and the page opens on it live, without the big title, to compare the three scroll behaviours by hand.

Live page: https://claude.ai/artifact/B9U3RZYiujhdCp25X1sVXH (private to Chadwick).

Nothing under `site/` or `prototypes/laptop-designer/` is changed. The shared rule is in `docs/motion/work-section/MOVEMENT.md`.

## Parked, 29 December

Chadwick: "thanks we will keep these for later i actually currently liek wht i have". The live site keeps what it has, and nothing new starts here until they come back to it.

- Favourite so far: the turntable.
- Still to be felt by hand: Pushes it, Drives it and Brings it to rest. The page opens ready for that, without the big title and with the site's smooth scrolling. It opens on Fill, their ask the same day: the live page takes all the room at its real size and follows the window. Full screen works as in the mouse tool: a small bar at the bottom, and Controls opens the sliders on top of the page.
- Then: tune the one they pick and only after their yes take it to `site/`.
- Known: Brings it to rest does most of its turning at the edge of the window, so it can look almost still. Drives it can stop on a back.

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
    for i in push drive settle; do node checks/film.cjs scroll $i 30; done
    for i in lines light open; do node checks/film.cjs arrive $i 30; done

`page/` is not in git. Serve it over http, because the home copy stays empty when opened as a file.

## Good to know

- Any laptop from the designer works: pick a preset, paste a Send back or open its settings file. `data/saved.json` holds the ones Chadwick had saved on 29 December; newer ones have to be pasted or read again.
- A flickering glow is held still here, so the page can rest.
- On a slow computer the laptop is drawn with fewer pixels while it moves. The timing stays the same.
- Mid gray and Preset 4 are the same laptop as Slim, fixed top but for a hair, so only that one is listed.
