# The laptop look

An editor for what the laptop on the Framework card is made of and how glossy it is, live on a copy of the real home page, with the phone in Glossy on the Haven card beside it. It opens with the laptop exactly as the works section has it now. Its shape, size, place and glow are never touched. Its colors only change where a color is set. Nothing under `site/` is changed.

Live page: https://claude.ai/artifact/ALrekkRdtbBpKNYWUhoeRf (private to Chadwick). It keeps `laptop/state`, `laptop/sent` and `presets/`.

## Taking the look over: one import

`look/laptop-look.js` is the whole look. It dresses the laptop the works section draws and works on top of that laptop's own settings: its shine, metal, light and colors still do what they did.

In `../works-section/src/screen/plug.mjs`, where the laptop is made:

    import { dress, TODAY } from '../../laptop-look/look/laptop-look.js';
    stats.dressed = dress(L, settings, { renderer: renderer(), draw: () => { drawnAs = ''; kick(); } });   // right after L.setScreen(…)
    stats.dressed.set({ ...TODAY, lidGloss: .5 });                                                          // any time after

- The settings are one plain object. What a Send back holds under `settings` goes in as it is. `TODAY` is the laptop as it is now.
- `wear('lid', 'steel')` gives the settings a material brings. `MATERIALS`, `WEARS` and `ROOMS` are the lists for a panel.
- `checks/takeover.cjs` does exactly this on a copy of the works section.

## What is here

- `look/laptop-look.js`: the look. `src/settings.js`: every control, the looks to start from and what makes settings from a file safe.
- `src/app.js`, `src/page.html`, `src/look.css`: the tool, grown from the phone's (`../haven-phone`, on its own branch).
- `src/laptop-page.js`, `src/laptop-page.css`: run in the copy of the home page. They set everything on it as Chadwick has it in the works section, take an object by hand and show the laptop up close.
- `src/plug.mjs`: the few lines that change in a copy of the turning code. The build stops when that code changes.
- `phone/`: the phone's look and its screen picture, copied from `claude/haven-phone`.
- `picks/works-section-now.json`: Chadwick's settings in the works section, read from that page on 2 January 2027. Read them again before a new version: `tool/state` of the works section page.
- `GATES.md`, `checks/`: what was checked and how to check it again.

        node build.mjs && node release.mjs <next number>   # what goes on the live page
        node checks/same-laptop.cjs                        # and controls 0, controls 1, hand, tool 1, tool 2, tool 3, tool 4, takeover, defaults, untouched
        node checks/sheet.cjs looks shots/looks.png        # pictures to look at: looks, mats, gloss, coat, rooms

## Good to know

- Glossiness at 20 percent is the shine the laptop has of itself. Under it every reflection goes, over it the case goes to a mirror.
- An empty color is the one the laptop has of itself. A start brings a finish and leaves the colors alone; only As it is now puts those back too. The side keys, the top row and the space bar follow the letter keys until they get a color of their own.
- The room the laptop has of itself is bright all round, so a shiny black case in it turns gray. "Automatic" lets what is glossy reflect a dark room with bars of light instead: black stays black, and the lid catches one bar after the other as it turns. What is as dull as today still reflects today's room.
- Another room only changes the reflections, never the light on the matte parts. That is done in the shader (`uRoomMap`), because in three 0.170 one room gives both.
- Black plastic reflects a twenty fifth of the light and black metal less, so both get a push as they get glossier (`uRef`), or nothing would show on a laptop this small.
- The thin line in the lid is made of the edges' material. It stays as it is: glossy and thinner than a pixel, it broke into dashes.
- The slider "The screen seen in the case" is the lit screen in the base, sharper as the base gets glossier.
- Checks run without a graphics card. How smooth it is on a real Mac is not measured.
