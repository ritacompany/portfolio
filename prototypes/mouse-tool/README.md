# Mouse tool

A page where Chadwick plays with every setting of the site cursor and the label that opens over a work card, on a copy of the real home page. Their words, 29 December: "create a detailed mouse tool where i can play with the mouse settings but at the same time is a tool that allows me to customize the hover effect where the learn more or view case study or whatever the text is ... pops up", "i should be able to update the shape as well. with the option to add more svg shapes later."

Live page: https://claude.ai/artifact/2iMhorpfpkAx3FCVyjtG99 (private to Chadwick).

Nothing under `site/` is changed. It uses the laptop designer's look and way of working instead of the shared edit panel in `site/dev/preview/edit-panel.js`, because Chadwick asked for a detailed tool of its own.

## What is here

- `engine/site-cursor.js` and `engine/site-cursor.css`: the cursor. This is the next version of `site/js/site-cursor.js` and of the "Site cursor" part of `site/css/components.css`. With nothing set it is today's cursor: `node checks/same-as-site.cjs` compares the two at 680 moments, in numbers and pixels. The tool and the page inside it both run this same file.
- `src/settings.js`: every control with its name, range and today's value, the looks to start from, and `toCursor()`, which turns them into the cursor's own settings.
- `src/shapes.js`: the shapes that come with it, and the search for clear space inside a shape where words fit.
- `pack/make-pack.mjs`: made the big set of abstract shapes out of a Figma export. The shapes are not in this repo, which is public: they are in the private swipe repo, `resources/abstract-shapes/`, and `build.mjs` copies them to `page/pack.js` (not in git). Without that repo beside this one the tool still works, with its own shapes only.
- `src/svg.js`: reads a pasted SVG. Only numbers come out of it, never any of the file itself.
- `src/home-page.js`: runs in the copy of the home page. It moves a pretend pointer when no real one is there, so a change shows while the real pointer is on a slider, and on a phone.
- `src/app.js`, `src/page.html`, `src/look.css`: the page. `vendor/kit/` is the tool starter from the harness repo.
- `GATES.md` and `checks/`: what was checked and how to check it again. `node checks/strips.cjs ticket,badge` writes frame strips to `shots/`.

## Building it

    node build-home.mjs     # the copy of the home page, made fresh from site/ into page/home/ (not in git)
    node build.mjs          # page/index.html

Serve `page/` over http. Online, `page/index.html`, `page/pack.js` and everything in `page/home/` go up together.

## Putting a chosen cursor on the site, after Chadwick says yes

1. The Send back text ends in a settings line. `toCursor()` turns it into the cursor's settings.
2. Put `engine/site-cursor.js` and the css in place of the site's own (`build-home.mjs` shows exactly which lines they replace), with those settings as the defaults. Only the shapes it uses need to go along.
3. The words belong in the page: `data-cursor-label` and `data-cursor-icon` on each card.

## Good to know

- Circle, pill, rounded and square are drawn with CSS, as today. Any other shape turns both the dot and the label into a path in the same box, on the same spring, so one grows into the other.
- A label's size is worked out from its words. Each shape carries a few clear boxes found inside it, and the smallest shape that holds the words wins. Middle keeps both ends of a shape and stretches what is between, all stretches the whole of it up to a limit, own keeps its proportion.
- A bouncy spring that shrinks a big label into a small dot would swing it down to nothing, so that swing is held to a quarter of the dot's size. Today's spring is untouched by this.
- A removed shape leaves the lists but is kept, so a preset that uses it still looks the same.
- The shadow is made of layers: a tight dark one near the edge and fainter, wider ones further out, each a share of the strength, distance and softness on the sliders (Tobias Ahlin's layered shadows, `taste/entries/layered-shadows.md` in swipe). One big blur, which the site has today, is still there as "Your site today". A shape that is not a circle or a box casts it from blurred copies of its own outline.
- Settings saved before the layers existed open with layers when their shadow had been changed, and as today's when it had not.
- Turning redraws the shape on every frame while the mouse is on it. It stops when the cursor hides and with less motion.
- The mouse and what it turns into each have their own shape list, and each list has its own switch between simple and abstract shapes. The two drawings with edges to drag for size were taken out on 29 December: the picture zoomed back when let go, so nothing seemed to happen, and the size slider does the same.
- Chadwick's sent settings are kept in `docs/motion/mouse-tool/picks/`, one file a date.
- Changes save in the browser at once and in the page's own store: `tool/state`, `tool/sent`, `presets/` and `shapes/`.
- "Moves with the cards" is the works section's shared way of moving, from `docs/motion/work-section/MOVEMENT.md` on `claude/work-animations`. It was still a proposal on 29 December. If that page changes, change the `cards` look in `src/settings.js`.
