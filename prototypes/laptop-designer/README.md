# Laptop designer

A page where Chadwick controls everything about how the laptop on the Framework card looks. His words, 28 December: "i need something created for me in a new session where i can have full control over the appearance of the laptop. i should have sliders that let me control all dimensions of the design."

Live page: https://claude.ai/artifact/VskoVF2AppiRc8e5a8STpF (private to him). Nothing under `site/` is changed.

It starts as the laptop on his site today, drawn from sliders, and lies over the real one with 99 percent of the outline shared. The picture on the screen never changes with the style: a bigger screen shows more green around the mark.

## What is here

- `src/settings.js`: every control with its name, range and starting value, plus the starting looks (the ones marked `own` are his laptops of 28 December: they are put in his presets once, and the first is what the page opens with).
- `src/shape.js`: settings in, triangles out, in centimetres. It uses no 3D library.
- `src/laptop3d.js`: draws it with three.js, using the camera, light and pose of `site/js/work-devices.js`.
- `src/app.js` and `src/page.html`: the page. `vendor/kit/` is the tool starter from the harness repo.
- `src/make-data.py`: writes `src/data.json`, the 78 real keys and the letter shapes.
- `blender/laptop_from_settings.py`: renders a settings file in Blender. `blender/room.hdr` is the page's own soft light.
- `build.mjs`: makes `page/index.html`, one file with everything inside.
- `GATES.md` and `checks/`: what was checked and how to check it again.

## Rendering a settings file

    pip install bpy
    python blender/laptop_from_settings.py settings.json out.png 48 1014

Add `hover` for the hovered pose and `blend` to keep the Blender file. The settings file comes from Files, Download the settings, or from the last line of a Send back.

## Good to know

- Shape, pose and colours are the same in both. Grain and worn texture have the same look in Blender with a different random pattern, and Blender's shadows are a little softer in the corners.
- The 3D file holds the shape, colours, letters and screen. Grain, worn texture, dots and the edge light are drawn live by the page and are not in it. On the live page it downloads inside a zip, because the page may not hand over a bare 3D file.
- Changes save in his browser at once and in the page's own store: `designer/state`, `designer/sent` and `versions/`.
- The keys have four colours: letters, numbers and symbols; tab, shift, arrows and the rest of the edge; the top row; the spacebar. `keyGroup` in `shape.js` says which key is where. The accents, when on, win over them.
- Materials: picking one sets shine, metal look and screen reflection, and those sliders still work after. Onyx and terrazzo are pictures from ambientCG (Onyx 013 and Terrazzo 018, both CC0) laid on the case. The reflection is worked out in `laptop3d.js` by following each line of sight to the screen. In Blender the pattern is the same picture but the veins fall in slightly different places. The 3D file does not hold the patterns or the reflection.
- The lid has three colours: Lid back (the flat panel behind), Lid edge (its sides and the thin line round the screen, with its own width) and Screen frame. The page draws at twice the size it shows, so that line stays whole when it is about a pixel wide.
- `shape.js` and the Blender script must change together. `node checks/same-shape.mjs` fails if they drift.
- With stepped corners at their strongest on a very round case, a corner can show a small extra sliver.
- Your site: `node build-home.mjs` copies the real home page from `site/` into `page/home/` (not in git, made again each time) with its own laptop left out. `src/home-card.js` runs in that copy and tells the designer how big the Framework card is; the designer draws the laptop and sends the picture over. Put `page/home/` online next to `page/index.html`. `site/` itself is never changed. To see it on this computer, serve `page/` over http; opened as a file the home page stays empty.
- The top: one tab, `screen`. The drawing (`drag` in `app.js`) and the made controls `shape` and `border` in `settings.js` only move `width`, `lidHeight` and the four `frame` settings; the borders never change by themselves.
- Old laptop parts: hinges, screen surrounds, decks, fronts and trackpads are lists of shapes in `src/parts.json`, placed by names such as `R` (right edge) and `kt` (top of the keyboard) so they follow the sliders. `fit` in `shape.js` builds them and the Blender file has the same function. The old keyboards are in `src/plans.json`. Six presets use them, one for each picture he sent on 29 December: `beige`, `toshiba`, `duo`, `titanium`, `powerbook` and `letsnote`. The pictures are not in the repo; what was measured from them is at the top of `checks/likeness.cjs`.
- `back` and `rear` in `parts.json` dress the back of the lid and the back edge of the base, for when the laptop turns round. His pictures only show fronts, so those are made up to suit each laptop.
- The first drawings of those six were turned down. `FIRST` in `app.js` recognises them, so a copy he never touched is swapped for the new one and a changed or renamed copy stays.
- Presets: kept in the browser and in the page's own store. `slim`, `mine` and `pick1228` are added once, then they are his to rename or delete.
- The panel's two rows of tabs: `TABS` in `settings.js` is the top row and each group in `GROUPS` names its top tab, so moving a group is one word. A setting lives in one group only. A dot marks every tab with a change in it. Each side panel folds on its own at every width; under 900 pixels it folds to a bar.
- Key styles and colour patterns: `KEYSTYLES` in `settings.js` sets the sliders, `dish` and `keys` in `shape.js` make the shape. The patterns (`wears` in `shape.js`) were read off Keychron's best sellers on keychron.com, 28 December: escape only (K3 Max), escape and return (K2 HE, K10 HE), an outer edge with F5 to F8 (Q1 Max, Q6 Max), bright ends and spacebar (their retro keycap sets), escape, return and arrows (their Cherry sets), a striped edge and a fade. They take which keys are coloured, never the colours: everything is drawn in his own four key colours.
- Screen glow: the screen is treated as a lamp. `LAMP` in `laptop3d.js` works out how much of it each point on the laptop can see and which part of the picture is nearest, so the light takes the picture's own colour. The haze starts at the picture's edge and never crosses it. What is close to the screen gets far more light than what is far from it. The light in the air (`BEAM`) is worked out in 3D too: it only leaves the front of the screen and the laptop's body blocks it, so it is dark behind the lid and under the base, whichever way the laptop is turned. The laptop floats, so nothing here may suggest a floor, and the shadow under it is off while the glow is on. It can flicker, but not for people who ask their computer for less motion. The Blender script draws a still glow. The 3D file does not hold it.

## Paused on 30 December 2026

Chadwick is settling on a style, maybe one of these, and wants to pick this up later. Nothing here is on the live site.

- Everything is on the branch `claude/laptop-designer` (draft pull request 146). Do not delete the branch. The page is https://claude.ai/artifact/VskoVF2AppiRc8e5a8STpF.
- `saved/presets-2026-12-30.json` is a copy of the presets in the page on that day, Chadwick's own included.
- `tools/` holds the scripts used to draw the laptops beside pictures and to match their colours. Set `NODE_PATH` to where Playwright is.
- The turning laptop is on `claude/work-animations` and the mouse on `claude/mouse-tool`.

### Doing the same for a phone

They would like something similar for the iPhone. What carries over as it is: the materials, light, glow, tone and shade in `laptop3d.js`, the page with its presets, undo, compare and Your site view, and the parts list idea in `parts.json` (shapes placed by names and built by `fit`). What has to be new: the shape itself, one rounded slab with a screen, a frame, side buttons and a camera group in place of `base`, `keys` and `lid`, its Python twin and its own names for `fit`. The real phone card on the site is in `site/js/work-devices.js`; start from its size and pose, as this page did with the laptop.

What made the old laptops work, after a first set was turned down: study the picture at full size, write the check so it fails on the bad version first, measure colours off the picture, then have someone who did not build it compare the two.
