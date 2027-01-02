# The laptop's screen

What happens on the screen of the laptop in the Mondai Framework card: the M turns into a desktop, someone opens Mondai and marks their active Action Item as complete. There are four ways out of the M and three backgrounds to choose from. Nothing here is on the live site.

Chadwick, 29 December (spoken, so "Monday" means Mondai): "we're gonna need to figure out like some kind of loading or transition from the M to the next thing [...] we can use one of the backgrounds. I don't care which one. Maybe give me the option to like switch it and see which one looks better or just like give me the option to like customize it or like actually do both but basically what I want is like the M to like kind of like transition into like a desktop with someone having Monday open or maybe opening a browser and then like they have Monday open on the browser like on their action items or on that action hub and they'd be like click something like or just like do something kind of interaction right that would be like realistic for the product but obviously be a smaller version".

## What is here

- `src/story.js`: the whole story as one function of time. Ask for any moment and it draws it.
- `src/player.js`: when the story runs while the laptop turns.
- `src/laptop.js`: the turntable's laptop with this screen on it. The light on the keys follows the picture.
- `src/load.js`, `src/img/`: the pictures and typefaces.
- `src/app.js`, `src/page.html`: the page Chadwick opens.
- `plug.mjs`: the exact lines that put it into the turntable.
- `checks/`: `GATES.md` says what each one proves. `moments.cjs`, `card.cjs` and `run.cjs` make sheets to look at.

## Running it

    node build.mjs
    node checks/moments.cjs out.png '{"into":"dock"}' 0:14:0.5
    node checks/run.cjs out.png '{}' 1.7 24

`page/` is not in git. Serve it over http. `page/home-files.txt` lists the files the home copy needs.

## Plugging it into the turntable

`plug.mjs` holds seven small replacements for `prototypes/work-animations/src/home.js`. The build makes them on a copy and stops if that file has changed. To plug it in for good, make the same seven edits there and import the laptop from this folder. `L.setScreen({ into, open, bg, ... })` takes the settings from a Send back.

One of the seven changes the turn itself: all three objects turn at half speed until the story is told. At full speed the laptop had turned away before the click.

## What the product does here

Looked up in ritacompany/mondai (`mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md` and its Action Hub list view picture), and not copied here:

- Only the active item can be completed. Its ring opens a small menu with "Mark as complete".
- The system then makes the next item active.
- The Pathway pace moves once a week, never with a finished item, so it stays the same.

The list has two items done, one active and one not started, so 2/4 adds up. The picture on the framework page says 2/4 and shows three open items.

## Resources

- 21st.dev, for structure only. [Datamosh Transition](https://21st.dev/@rama/components/fancy-datamosh-transition) (MIT): colours taken from the picture underneath, used in Breaks into blocks. [Stroke Interlock Logo Preloader](https://21st.dev/@kedhareswer/components/stroke-interlock-logo-preloader): a logo that is its own loader. [Safari](https://21st.dev/@dillionverma/components/safari) and [macOS Dock](https://21st.dev/@dhmnpunit/components/mac-os-dock): which parts a browser and a dock need. No code was copied.
- The swipe repo: mask transition, pixel block transition, letter portal, line draw and origin aware animation.
- [Stageshow](https://github.com/benjitaylor/skills) by Benji Taylor (MIT on its page): rules for small product demos. Read, not installed. Taken from it: real words only where the story is, every move has a cause and going back happens out of sight.
- [Product Launch Motion](https://github.com/AbubakrChan/product-launch-motion) (MIT): zooming by equal steps and the small press of the pointer. Read, not installed.
- How a hand moves: the [minimum jerk](https://arxiv.org/pdf/2002.11596) curve for the pointer.
- The backgrounds are the originals from Chadwick's Figma, made smaller: klfsa-057 (Blocks), T2 (Streaks) and klfsa-052 (Bands).

## Good to know

- On a tablet the laptop is about 100 pixels wide. The words cannot be read there; the green tick carries it.
- With less motion the screen rests on the finished week.
- On a slow computer the turntable draws the laptop with fewer pixels, and dark dots show across the screen. They are there without this screen too.
