# Works section, all in one tool

The mouse, the turning objects, the laptop's screen and the words on the cards, live together on a copy of the real home page. It replaces the label that opened on the mouse with words on the card itself, under the arrow. Chadwick, 30 December: "i think we just need to combine these sessions somehow like instead of like keeping them divided". Everything they asked for is in `reports/work-section-2026-12-30/CHECKLIST.md`.

Live page: https://claude.ai/artifact/8NoTHdBaX3vXXcaVqnFp5D (private to Chadwick). It keeps `tool/state`, `tool/sent`, `presets/` and `shapes/`.

Nothing under `site/` is changed, nor the three tools it grew out of.

## What is here

- `engine/card-text.js`, `engine/card-text.css`: the words. This is what would ship: about 7 KB over the wire, no library. The comment at the top says how it works.
- `src/settings.js`: every setting of all parts, today's values, where the tool starts and the looks to start from. The mouse's settings come from `../mouse-tool/src/settings.js`.
- `src/home-page.js`: runs in the copy of the page. Hands the settings on and moves a pretend mouse when no real one is there.
- `src/screen/`: the laptop's screen. `story.js` draws any moment of it, `player.js` says when it runs, `laptop.js` puts it on the turning laptop and `plug.mjs` holds the few lines that change in a copy of the turning code.
- `engine/page-scroll.js`: a mouse wheel gets weight (`../wheel-scroll/src/wheel-scroll.js`, top speed 2, weight 5). A trackpad keeps exactly the scroll it always had. Not a setting in the tool.
- `engine/card-wait.js`: a card does not light up while the page scrolls under a still mouse. It waits until the page settles. Loads before the scripts that light the cards.
- `engine/cats.css`: the cat banner, even above and below.
- `src/app.js`, `src/page.html`, `src/look.css`: the tool. Grown from the mouse tool's.
- Used from the other folders as they are: the mouse (`../mouse-tool/engine`), the turning (`../work-animations/src/home.js`) and the list of laptops.
- `GATES.md` and `checks/`: what was checked and how to check it again.

## Building it

    node build.mjs                                     # page/, not in git. Serve it over http
    node checks/strips.cjs bar,flicker shots           # frame strips
    ESBUILD=/path/to/esbuild                           # optional, skips npx

The abstract shapes come from the private swipe repo when it is beside this one. They never go into this repo.

## Where it starts

- Mouse: Chadwick's own of 30 December (`docs/motion/mouse-tool/picks/2026-12-30-mouse-only.txt`).
- Turning: what they sent on 29 December. Turntable with Flick, once round in 16 seconds, the card's colour in 717 ms, Slim, fixed top, without the big title.
- Words: Loading bar, with the arrow flickering.
- Scroll: the mouse wheel at top speed 2 and weight 5, which moves like the trackpad in Chadwick's video of 30 December. The trackpad and what a scroll does to the objects are left alone: `checks/feel.cjs` holds both to the version they liked.
- Laptop: look B, Action Hub's week on the green gradient with noise. Chadwick, 30 December: "2 kind of looks cool i mean B".

Left behind from the older tools: the label over a card and all that was set on it (abstract shape 294, 189 px, black), the arrivals and films of the works section tool, and pasting a laptop from the designer (none was saved there).

## Putting it on the site, after Chadwick says yes

1. `engine/card-text.css` goes at the end of `site/css/work-grid.css`, `engine/card-text.js` into `site/js/`, with the chosen values as `TODAY`.
2. The words can live in the page as `data-go="View case study"` on each card; without it the card's `data-cursor-label` is used.
3. `engine/page-scroll.js` and `../wheel-scroll/src/wheel-scroll.js` load after Lenis, and `home-motion.js` calls `PageScroll(lenis, …)` with the numbers. `engine/cats.css` goes after the cats in `home-mvp.css`.
4. The mouse gets `card: 'dot'`, and the turning goes in as its own README says, with the lines of `src/screen/plug.mjs` made in it for good.

## Good to know

- Every letter has one number, 0 to 1, that only ever moves on from where it is. That is why turning back halfway cannot jump.
- The words lie over the card and take no room, so nothing on it can move.
- A screen reader gets the words once per card, whole, from a hidden line. What flickers is hidden from it.
- The laptop rests on the M. The week plays while its card is highlighted and closes back into the M after. On a phone nothing can be highlighted, so there it plays while the card is in the middle of the window.
- In the tool the pretend mouse keeps the card highlighted while the laptop is in hand. The Highlighted button lets go of it.
