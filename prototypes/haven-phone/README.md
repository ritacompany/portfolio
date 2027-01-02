# The Haven phone

A tool for how the phone on the Haven card looks: material, shininess, colours, light, reflections and the screen, live on a copy of the real home page. The camera area at the top is put right in it. It stays the same iPhone, as big and in the same place. Nothing under `site/` is changed.

Live page: https://claude.ai/artifact/KozyD5Dm8M4ZyEmJ1QAmFa (private to Chadwick). It keeps `phone/state`, `phone/sent` and `presets/`.

## What was wrong at the top

Two kinds of iPhone were mixed. The 3D phone has the pill of the newer phones, and the picture on its screen had the wide notch of the older ones painted in. There was more: the plates round the sensor and the lens showed as grey rings, the border round the screen was grey beside the black pill, and the speaker slot was open, so a strip of the purple frame showed over the screen.

- `look/make-screen.py` takes the notch out of the picture and fills it with the purple around it. It writes `look/phone-screen.webp`.
- `look/phone-look.js` makes the plates and the border black and closes the slot. The pill itself is where the site already painted it: the lens is in the middle of its round end.

## Taking the look over: one import

`look/phone-look.js` is the whole look. It dresses the phone `js/work-devices.js` has loaded and never touches its size, place or turning.

1. Copy `look/phone-look.js` into the page's `js/`, beside `work-devices.js` (it loads three from `../vendor/three-0.170/`), and `look/phone-screen.webp` to `assets/work/phone-screen-haven.webp`.
2. Then:

        const { dress, PICKED } = await import('./js/phone-look.js');
        const look = await dress(PICKED);                            // the chosen phone. Waits for it by itself
        look.set({ ...PICKED, frameShine: .8 });                     // any time after

- The settings are one plain object. `PICKED` is the phone Chadwick settled on, Glossy with their own mark on the back. `HAVEN` is today's phone with the top repaired, `TODAY` is today's phone to the pixel. What a Send back holds under `settings` goes in as it is.
- `dress(settings, { draw })`: what to call after a change. The works section draws the phone itself and skips a frame when nothing moved, so there it is `{ draw: () => { __work.look++; } }`. `checks/takeover.cjs` does exactly this on a copy of that page.
- `wear('frame', 'steel')` and `wear('back', 'marble')` give the settings a material brings. `MATERIALS`, `FOR` and `ROOMS` are the lists for a panel.

## Putting it on the site, after Chadwick says yes

The two files above, and one line in `js/work-devices.js` after `showScreen(d)` for the phone: `import('./phone-look.js').then((m) => m.dress(PICKED, { device: d }))`. Only the top, without the tool's looks, is the same with `HAVEN`.

## What is here

- `src/settings.js`: every control, the looks to start from, and what makes settings from a file safe.
- `src/app.js`, `src/page.html`, `src/look.css`: the tool. The chrome is the tool starter, with the look it shares with the laptop designer and the mouse tool (`../mouse-tool/src/look.css`, read when building).
- `src/haven-page.js`, `src/haven-page.css`: run in the copy of the home page. They turn the phone, show it up close, let a mouse drag it and draw two of them to compare.
- `GATES.md`, `checks/`: what was checked and how to check it again.

        node build.mjs && node release.mjs <next number>   # what goes on the live page
        node build.mjs                 # page/, not in git. Serve it over http
        node checks/top.cjs            # and same-phone, controls 0, controls 1, tool 1, tool 2, takeover, defaults, untouched
        node checks/look.cjs shots looks,close,tool     # pictures to look at

## Good to know

- three 0.170 no longer lets one part have stronger reflections than another (`envMapIntensity` does nothing when the light comes from the scene). So the site's `shine` never changed the reflections, only the roughness. The module does it in the shader (`uRef`).
- The frame, the buttons and the camera bump are one piece in the model. `parts()` tells them apart by where they are.
- Shininess at 33 percent is exactly the site's. From there it runs on to a mirror, which the site's own setting cannot reach.
- Shininess at 0 takes every reflection away, those of the glossy layer and of metal too, so any material can be matte.
- Matte grain, velvet and suede (1 January) keep their grain about as fine as the screen can show, near by and far away. On a black phone they add a little light, or nothing would show.
- Small on the card a cloth needs more contrast to be seen as the same cloth, so the patterns get stronger as the phone gets smaller (`small` in the shader, 2 January). The settings stay the same.
- `picks/` holds what Chadwick sent back. `2027-01-02-glossy-wk.json` is the one they settled on: Glossy with their own mark.
- The light line round the cameras (`cCamLine`) is one piece with the thin lines in the model. It follows their colour until it gets its own.
- The patterns (brushed, leather, carbon, marble, ribs, flecks) are worked out from the place on the phone, in millimetres, and fade away when they are finer than the screen can show.
- The turning here is a plain one, once round in 16 seconds. How the phone turns and answers a scroll belongs to `../works-section`.
- In full screen the controls start on the left, because the Haven card is on the right.
- The logo on the back (`logo`): `true` the Apple logo, `'wk'` Chadwick's own mark from `look/wk-mark.svg`, `false` none. `logoSize` and `logoUp` place the mark. It lies flat on the back where the Apple logo is.
