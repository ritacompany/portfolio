# Works section, all in one tool

The mouse, the turning objects, the laptop's screen and the words on the cards, live together on a copy of the real home page. It replaces the label that opened on the mouse with words on the card itself, under the arrow. Chadwick, 30 December: "i think we just need to combine these sessions somehow like instead of like keeping them divided". Everything they asked for is in `reports/work-section-2026-12-30/CHECKLIST.md`.

Live page: https://claude.ai/artifact/8NoTHdBaX3vXXcaVqnFp5D (private to Chadwick). It keeps `tool/state`, `tool/sent`, `presets/` and `shapes/`.

Nothing under `site/` is changed, nor the three tools it grew out of.

## What has to be there every time

Agreed with Chadwick by 30 December. Nothing here changes unless they ask for that change.

1. The laptop, the placeholder and the phone turn softly by themselves, once round in 14 seconds while you look at them and quicker at the top and bottom of the window. 14 seconds is what the turntable had from its first day until Flick halved it. Speed is the first control under Objects and is in the bar in full screen: 100% is that speed.
2. In view a scroll leaves that soft turn alone. As the cards come in and leave, the scroll's own speed spins them up and they ease back, always the same way round. Their words: "rotate softly", "if you scroll in or out, then you get that like driven by speed moment". Chosen in version 11 from what they wrote; whether it feels right is theirs to say. Every scroll spinning them is one choice away: Objects, Turning, When the scroll speeds them up.
3. A card the mouse is on turns white, its object comes round to face you and stays there, and the words load in under the arrow. The object comes round at once, also while the page still scrolls under a resting mouse. The white and the words wait (7).
4. The laptop stands a bit off, as it does on the site: 4.6 degrees higher on one side, tipped 2.5 and turned 15.6 from straight under the mouse, with the lid at 99. Laptop, Position has that, halfway and level as one tap, and a slider for each part. It has one light at every angle. The halo lies round the screen as you see it: even on both sides, weaker from the side and gone from behind. It fades with the card, so nothing glows on a white one.
5. The laptop rests on the M. The week plays while its card is lit and stays until the mouse leaves.
6. A trackpad keeps today's scroll to the pixel. A mouse wheel has weight: top speed 2, weight 5.
7. Scrolling past lights no card, however slow the scroll. The one under the mouse lights up when the page settles.
8. The tool never moves the page once someone has scrolled it: not a tab, not full screen. Only moving a control brings the cards back into view, because the change is there. No new sliders.

`checks/live.cjs` holds all of it on the version that goes live, opened with the settings and the old files a returning browser has.

## Putting a new version on the live page

    node build.mjs && node release.mjs <next number>   # its own folder, so old and new files never mix
    node checks/live.cjs

Send everything in `release/v<number>/`. The number shows in the tool, beside Saves by itself. Version 9 is the first one made this way.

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
- `audit/`: the whole tool gone through on 30 December, with a check for every control, menu and place.
- `versions/`: the exact old versions beside each other.
- `GATES.md` and `checks/`: what was checked and how to check it again.

## Building it

    node build.mjs                                     # page/, not in git. Serve it over http
    node checks/strips.cjs bar,flicker shots           # frame strips
    ESBUILD=/path/to/esbuild                           # optional, skips npx

The abstract shapes come from the private swipe repo when it is beside this one. They never go into this repo.

## Where it starts

- Mouse: Chadwick's own of 30 December (`docs/motion/mouse-tool/picks/2026-12-30-mouse-only.txt`).
- Turning: what they sent on 29 December, with the scroll speeding them up only as they come in and leave. Turntable with Flick, once round in 14 seconds in view, the card's colour in 717 ms, Slim, fixed top, without the big title.
- Words: Loading bar, with the arrow flickering.
- Scroll: the mouse wheel at top speed 2 and weight 5, which moves like the trackpad in Chadwick's video of 30 December. The trackpad and what a scroll does to the objects are left alone: `checks/feel.cjs` holds both to the version they liked.
- The laptop itself: Slim, fixed top, standing a bit off. Position, colours and glow are under Laptop. Another laptop brings its own.
- One steady speed for all three, .04 of a turn apart. "Slows down when it faces you" is at 0, under Objects, Speed. What a scroll adds has its own tab, Scroll, and the page scrolls by itself after each change there, because nothing of it shows on a still page.
- Pause (or P) stops all three and each can be dragged round. Double click or Straighten puts them back. The settings still act, and turning them on again brings each to how it is set to stand first. What a hand does is never saved. "Rest like this" and "Highlight like this" keep what the hand made of it.
- Each object has its own size, height, stand at rest and stand while highlighted: the laptop under Laptop, Position, the square and the phone under Objects. Moving a slider shows the object in the state it belongs to and the Highlighted button says which. The laptop turns to where Chadwick's picture of 1 January has it: -0.9, -7.1 and 28.6 degrees. After the mouse has held one it goes round to its place in one move, within about three seconds.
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

## Getting a change to Chadwick quickly

A few small edits take minutes, not an hour. In this order: make the change, `node build.mjs`, `node checks/quick.mjs` (two minutes, stops itself at three), put the version up and say so. Only then the long checks, and only those for what changed. Problems found on the way that Chadwick did not ask about go on a list for the next version; they do not hold this one up.

## Where the controls are

Nothing of the tool lies on the page. Each control sits with what it acts on: the whole file on the top row (undo, Compare with Yours and Today beside it, Files, Send back), what the preview does on the row under it (Pause, Play, slow motion; At rest or Highlighted; width and full screen), and what an object or a card is in the panel on the right. What only matters on a pause (Straighten, Keep for rest, Keep for highlighted) is there only then, in the place of Play and Width, so the row keeps its height. Full screen is the page alone: H brings all of it in one panel and takes it off again. A new button goes with what it acts on, never over the page. `audit/bar.cjs` fails when something lies on it.

## The screen of the laptop

A bar runs along the top of it, as on a MacBook, and the camera sits in that bar: everything else is drawn under it, the M too (Chadwick, 2 January). Its lowest height is just more than the deepest camera of the laptops here. The window has its own width, height and place, or fills all of the screen under the bar. Wider or higher it is laid out again, never stretched. `src/screen/story.js`, `place`. The bar can be see through (`sGlass`): what is behind it shows blurred, the M first and then the wallpaper. Behind the window goes one colour, a gradient or an uploaded image (`sBack`, `sPic`), which is stored through the page's `assets` capability and sent to the laptop as pixels.
