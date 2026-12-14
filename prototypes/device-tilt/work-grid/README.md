# Work grid with 3D devices: the tuner

The work grid, version D: his "new work section" frame in the Desktop 1 MVP Figma file, CS page (node 6640:27637),
built in `page/css/d.css` on top of version A's `work-grid.css` and the dark layer from PR 102. It replaced
version C here on 10 Dec. It opens in Dark, the frame's own colours; Light is the same layout in the light tokens. With the live 3D laptop in the Framework card and the
phone in the Haven card, inside a tuner built from the tool-defaults starter kit (claude-harness `skills/tool-defaults/starter/`) with the
Swipe taste library's product UI defaults. Nothing under `site/` is changed.

- `page/tool.css`, `page/tool.js`, `page/fonts/`: the starter's chrome, copied unchanged. Do not restyle them;
  take a newer copy from the harness instead.
- `page/index.html`, `page/js/tuner.js`: the tuner's own content on that chrome. Top bar: Light or Dark,
  Desktop, Tablet or Phone preview width, Send back (the moved values and notes in words). Right panel: Devices
  and Notes tabs, drag its left edge to resize (double click for the default width), hide it to a rail, groups
  fold open and shut. Sliders and number fields are continuous; drag a field's label sideways to scrub it, Shift
  for ten times finer. At phone width the panel stacks under the preview.
- `page/grid.html`: version D's HTML and CSS with `page/js/devices-grid.js` and the site cursor. It runs in
  the tuner's preview frame at a real width, scaled down to fit when the stage is narrower.
- `page/js/defaults.js`: the starting values, shared by both.
- Everything saves on its own in localStorage (`wg3d-tuner-v2`).

Responsive (his ask, 11 Dec): every size in `css/d.css` is the frame's 1440 number scaled with the window, up to
1920 where it stops growing, with a floor for small screens. Three across from 768, one per row below. The tag row
stacks when a card is too narrow for it (a container query). The tuner's Fit view shows the page at the stage's
own width, so resizing the window or the panel shows it respond.

Laptop lid (his ask, 11 Dec): the Resting pose group has a Laptop lid slider, 0 closed to 180 lying flat; the lid
turns on a hinge fitted to the model (see setLid in devices-grid.js).

His values, 11 Dec: his Send back of 11 Dec is now the starting values (`js/defaults.js`). The Spacing group adds
Laptop height and Phone height, each moving only its own device (plus raises it). A Cases and screens group holds a
case colour per device (it starts as the model's own colour and tints only the case: the laptop's space black
shell, the phone's aluminium sides and back glass; the bezel, keys and lenses keep theirs) and an upload per
screen: the picture is cropped to the screen's shape, kept in the browser's IndexedDB and Back to the start
restores the Mondai screen or the Haven welcome screen. The welcome screen is `screens/haven-welcome.html`, drawn by
`node screens/render.cjs` at the phone screen's 1320 by 2868 into `page/assets/screens/haven-welcome.webp` from the
site's Haven wordmark and the hero image's colours. The card hover (Neutral/050 in Dark, ink in Light) runs at
every preview width from the pointer; the site's own stylesheet keeps it to 1200 and up.

Hover, later the same day (his call): by default a device no longer follows the pointer. When the card is hovered it
turns by Turn sideways and grows by Grow on hover, then drifts back when the pointer leaves; Follows the pointer is
kept as an option in the Hover group. The View case study pill is filled white on the hovered card. The phone's
screen picture gets a black Dynamic Island pill behind the model's sensor ring and lens (ISLAND in devices-grid.js).

Placement (his ask, 10 Dec): each device stands where the grey square is. Its drawn bottom sits on the square's
bottom edge, so the gap to the text below is always the square's gap, at every width and while it turns or grows
on hover. At size 1 the device's longer side equals the square's side; bigger sizes grow upward and stop at the
top of the art area. Parts hidden behind the body (the laptop's feet) are measured out from the drawn pixels.

The models are in `page/dev3d/` (made with `../export.py`; free Sketchfab downloads, his word 14 Dec). The published preview loads them from assets uploaded to the artifact.

To publish, inline the chrome with the starter's `inline.mjs page/index.html <out>` and send that file as
`index.html` with the rest of `page/`.

Spacing (his ask, 10 Dec, to play with): square size, square up or down, where a smaller device sits in the square
(0 on the bottom edge, 50 centred) (the room slider went with version D: every card keeps the Figma proportion now). The panel shows the live gaps
from the card heading to each device and from each device to the text.

Checks: `GATES.md`, run with `node check-ui.cjs <resize|collapse|sliders|taste|state|gap|spacing|toolcheck>`.

Panel, later the same day (his call): no top bar. The panel has a Laptop tab and a Phone tab (each device's size,
height, resting pose, case and screen), a Shared tab (size of both, grey square, spacing, hover, light and camera,
and a closed Preview group with the Light or Dark version and the preview width) and Notes. Saved and Send back sit
at the foot of the panel.

His second Send back (11 Dec) is now the starting values, case colours included; the case colour is measured
against each model's own colour (MODEL_CASE in `js/defaults.js`). The welcome screen dropped its Get started button
and the wordmark grew to most of the screen's width (his call). A screen picture he uploads lives in his browser only.

Hover per device (his ask, 12 Dec): the Laptop and Phone tabs each have a Hover group (Zoom on hover, Turn sideways,
Turn up and down, Speed in, Speed back). Shared keeps the hover mode and what happens when the pointer leaves. His
saved values from the old shared hover carry into both devices once.

## 12 Dec: the updated "new work section" frame

He updated the frame on the CS page (node 6640:27637). The grid follows it: the title reads "WRK" (screen readers still hear "Work") at 165.83 with tracking -0.96 px, padded 28 and 40, with a hairline above it, so the title band is 177 tall; the card headings are 20 on 1.32 at -0.4 px; cards, square and tags are unchanged. Two things in the frame were left as they are on the other cards, because they look like slips: the first card's second line uses neutral 050 where the other two use neutral 100, and "iOS app" is Regular where every other tag is Medium.

His square offset ("Square up or down") is now in frame pixels scaled with the window, like every other size, instead of fixed pixels: at 768 to 820 wide the fixed 23 px pushed the square into the second heading line.

## 12 Dec: hover on one clock, cursor label, more zoom controls, Layout tab, bold headings

- The card turned in pieces: the headings and the arrow took their colour from the card while it was still fading,
  which restarted their fade every frame, and on leaving they snapped back at once. Every coloured part now names
  its own colour at rest and turned and fades on one clock (Layout, Colour fade, 400 ms).
- The cursor pill kept the first card's label when the pointer went straight from one card to the next (pill to pill
  never redrew). It now redraws whenever the card under it changes. The site's own `site/js/site-cursor.js` has the
  same early return and is not changed here.
- Each device's Hover group adds Grow from (0 holds the bottom, 100 the top), Rise on hover, Move sideways on hover,
  Tip and Lean on hover, and Lid on hover for the laptop; Zoom on hover now runs 0.8 to 1.8. The zoom and the extras
  come back on Speed back, like the turn.
- A Layout tab sets every element dimension in Figma pixels at 1440: card height, padding, the gap between heading
  lines, arrow, tag gaps, tags up from the bottom, square corners, title padding, space above and below, hairlines.
- The card headings are Satoshi Bold; WRK stays Medium.

## 12 Dec, later: one hover timing, black pill

- The devices now move on the card's own clock: entering or leaving a card, each device reads the card's colour
  transition as it plays, so the zoom, turn, rise and every other hover move start, run, reverse and stop with the
  colour. Speed in and Speed back are gone; one Hover timing in Shared, Hover sets it all (400 ms).
- The cursor pill over a hovered card is black with a white outline and white label; its press keeps the site's
  white flood.
- Mobile and tablet have no hover; his note is that the cards will get a learn more button there instead. Nothing
  built for it yet.

## 14 Dec: the frame again

He updated "new work section" (node 6640:27637). WRK is 164 in Neutral/050 with its own letter spacing (W -3.28,
R -9.84); the band is 176; the card headings are bold white, 4 apart; arrows are 12, 3 in from the right; the squares
are Neutral/050; the bars between tags are Neutral/675; tags centre on their row. Left as the other cards: the first
card's tags are Neutral/200 in the frame where the other two are white, and "iOS app" is Regular. The check runner
now fails on a check name it does not know, instead of passing it.

## 14 Dec: his final values, locked in
His final Send back is now the starting state (`js/defaults.js`, saved under a new key so every browser starts
from it). Two values in it were left out on purpose: the heading gap 8 and arrow 14 were an older saved copy in his
browser, so the 14 Dec frame's 4 and 12 stand. His Space above and below of 108 differ from the frame's 111.5 and
stand, because he set them. His two screen pictures (MKDAF.png, hvn.png) start the screens once they are saved as
`page/assets/screens/laptop-screen.webp` and `phone-screen.webp`; until then each device shows its built in screen.
Before the grid goes on the site the Sketchfab licences of both models still need checking (see `../README.md`).

Screen pictures reach Claude (14 Dec): the Send back only ever carried a picture's name, so his MKDAF.png and hvn.png
stayed in his browser. The published tuner now also saves each uploaded picture to the artifact's asset store,
once, and saves a picture already kept in the browser on the next visit; Claude reads it there with list_assets.
