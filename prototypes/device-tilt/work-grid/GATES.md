# Gates: work grid 3D tuner, cleaner interface

OWNS: prototypes/device-tilt/work-grid/**

Scope: the work grid preview with the 3D laptop and phone gets its own tuner, built from the tool-defaults starter kit (his dark rounded Aspekta look, the starter's chrome kept as it is) and the Swipe taste library's product UI defaults: a right panel he can drag wider or narrower and collapse, sliders that move continuously with no preset points, the Light and Dark switch and the preview width in a top bar, everything saved on its own and the device placement rule kept.

Running list (his words, 10 Dec): drag and resize the right side panel; sliders smooth, no preset points, edit as much as he wants; clean the UI up using the strategy in Swipe (the taste library, not the builder); keep the Light and Dark tabs at the top; keep the gap between the device and the text.

- [x] G1: dragging the panel's left edge changes the panel width and the preview area follows; the width survives a reload; double click on the edge restores the starter's default 360 px
  CHECK: node check-ui.cjs resize
  EXPECT: resize check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=def831518d5ca99496b937e0b6b432475f2aae4379a744197e1354d38a0f8b1f; output-bytes=66

- [x] G2: the panel hides from a button in the top bar and comes back, the preview takes the room, and the state survives a reload; at phone width the panel stacks under the preview inside the screen, as the starter does
  CHECK: node check-ui.cjs collapse
  EXPECT: collapse check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=15137f2f5654b9f488d35678bf988a205cd8b6222d769d98f14e23c80083cd9e; output-bytes=114

- [x] G3: sliders are continuous: a 200 pixel drag in 1 pixel moves gives at least 190 distinct values with no jump bigger than three times the average step, a typed value is kept exactly, and dragging the value field scrubs it
  CHECK: node check-ui.cjs sliders
  EXPECT: sliders check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=026ffa2e456c083602fa60f24641433ce8a10ac9964455a248fe96f3e4b0ddf0; output-bytes=103

- [x] G4: taste library product UI defaults hold in the tuner chrome: every control hit area at least 24 px (touch-target), panel text at least 4.5:1 (improve-text-contrast), values in tabular figures (tabular-numbers), chrome transitions at most 300 ms (fast-ui-animations), hover styles in the tool's own styles only inside a hover media query (hover-only-on-pointer; the starter's tool.css is his kit and is not judged), the selected option carries two cues and aria state (obvious-selected-states)
  CHECK: node check-ui.cjs taste
  EXPECT: taste check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=8948d54a31f8a0da00e9a6aa0e34b9909c81d7a1b8a5c79ae0fe6d187a3e176a; output-bytes=87

- [x] G5: Light and Dark and Desktop, Tablet and Phone switch the preview, values reach the devices, a reload keeps every value and Send back lists the moved values in words
  CHECK: node check-ui.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=ae3d8f87a79d2d8dcc386ace229ee9e3758dce192063baa3523d89089ce4e03c; output-bytes=204

- [x] G6: the drawn device bottom sits within 1.5 px of the grey square's bottom edge in Light and Dark at desktop, tablet and phone preview widths, and no page errors at 390, 1000 and 1440 browser widths
  CHECK: node check-ui.cjs gap
  EXPECT: gap check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=c26999ffd1e33691842e05767314f70918ae43e283eb06bde468e784a246fb49; output-bytes=999

- [x] G7: the tool-defaults checker reports no failure on the tuner page inlined with the starter's inline.mjs
  CHECK: node check-ui.cjs toolcheck
  EXPECT: toolcheck check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=d27b55bb3ad7/16 entries; EXPECT=matched; output-sha256=6eb4fb352374281919d5f8a411bf2bf85fecdc98226038cdb3d276af1f729154; output-bytes=74

- [x] G9: a Spacing group changes the square's size and moves it up or down with the device staying on its bottom edge, a device smaller than the square centres in it at 50, and the panel shows the live gaps above and below each device
  CHECK: node check-ui.cjs spacing
  EXPECT: spacing check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=48f09557bf15/16 entries; EXPECT=matched; output-sha256=cee8f0f83f08550dd4140feebce9c3bc175d53df130cd7f4e897f94a2d4340d7; output-bytes=224

- [x] G10: the preview is the "new work section" frame (Desktop 1 MVP file, CS page, node 6640:27637) at 1440: title, card, heading, square and tag row within 2 px of the frame's positions, opening in Dark
  CHECK: node check-ui.cjs figma
  EXPECT: figma check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=6b31db598985/16 entries; EXPECT=matched; output-sha256=94aac5dfbec2e6561bb9000394ee2b6370c15b0e13ca9394aeca80bd8c186c8e; output-bytes=448

- [x] G11: fully responsive (his ask, 11 Dec): from 320 to 2560 wide nothing spills sideways, every card keeps heading, square and tags inside it and in order, a tag row never wraps, sizes follow the window and are the Figma sizes at 1440; the tuner's Fit view shows the page at the stage's own width and follows a panel resize
  CHECK: node check-ui.cjs responsive
  EXPECT: responsive check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=4dde8270c012/16 entries; EXPECT=matched; output-sha256=b3ee03e0997c1b560ca07da1eaff9c1e713c987864aa802cd3821d613522e49c; output-bytes=324

- [x] G12: a Laptop lid slider opens the lid from closed (0) to lying flat (180) about the hinge, and at every angle the laptop's drawn bottom stays on the square's bottom edge
  CHECK: node check-ui.cjs lid
  EXPECT: lid check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=4ade4147c714/16 entries; EXPECT=matched; output-sha256=09942294509be0892211091df32282055f688fa4eeeb7c426aa6041de51a9524; output-bytes=221

- [x] G8: screenshots at phone and desktop width looked at against the running list and the starter: the starter's dark rounded Aspekta chrome, nothing cramped, nothing spilling, field, slider and options on one right edge
  EVIDENCE: manual, 10 Dec, starter rebuild: tuner at 1440 and 390 looked at beside the starter. First pass: number fields stopped short of the slider and the options because the hidden reset kept its own column; fixed by putting the reset inside the field, so field, slider and options share one right edge and controls sit 18 px apart with the hint hugging its slider. Second pass: the starter's top bar, tabs, groups and fields unchanged, Aspekta throughout, nothing cut or spilling; at 390 the top bar wraps as the starter does and the panel follows the preview. Spacing group added later the same day: looked at in the panel at 1440, same field and slider pattern, live gaps line reads at the top of the group (Laptop 63 above, 60 below at rest). Version D from his Figma frame (same day): grid looked at at 1440 Dark and Light, 1000 and 390 beside the Figma render; matches the frame, tags stack centred at tablet width where the row does not fit, phone keeps the row. Fully responsive pass (11 Dec): screenshots at 1440, 1280, 1000 and 768 looked at; at 768 the three cards are tight (square about 100 px) but nothing touches or spills; the tag rows stack once a card is too narrow. No casing (his call, 11 Dec): the preview fills the stage edge to edge with no padding, border or corners, opens on Fit, and the stage ends where the page ends; looked at at 1000 with the panel shut and open and at 390. Lid (11 Dec): side view at 0, 30, 60, 90, 110, 140 and 180 looked at: closed sits on the keyboard, 90 stands straight, 180 lies level with the base, no part passes through the base.
