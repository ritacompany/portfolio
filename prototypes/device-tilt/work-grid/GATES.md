# Gates: work grid 3D tuner, cleaner interface

OWNS: prototypes/device-tilt/work-grid/**

Scope: the work grid preview with the 3D laptop and phone gets its own tuner shell built to the tool-defaults skill and the Swipe taste library's product UI defaults: a right panel he can drag wider or narrower and collapse, sliders that move continuously with no preset points, the Light and Dark switch and the preview width in a top bar, everything saved on its own and the device placement rule kept.

Running list (his words, 10 Dec): drag and resize the right side panel; sliders smooth, no preset points, edit as much as he wants; clean the UI up using the strategy in Swipe (the taste library, not the builder); keep the Light and Dark tabs at the top; keep the gap between the device and the text.

- [x] G1: dragging the panel's left edge changes the panel width and the preview area follows; the width survives a reload; double click on the edge restores the default
  CHECK: node check-ui.cjs resize
  EXPECT: resize check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=190dacadb499f6f733e16af9424c8f8f2f8778aba227a6873ed8eee6135cf73d; output-bytes=66

- [x] G2: the panel hides from a button in the top bar and comes back, the preview takes the room, and the state survives a reload
  CHECK: node check-ui.cjs collapse
  EXPECT: collapse check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=80b9875f2e12fba713a1c98b43a3017c2e6aac38815ea78650a793ec899ff003; output-bytes=80

- [x] G3: sliders are continuous: a 200 pixel drag in 1 pixel moves gives at least 190 distinct values with no jump bigger than three times the average step, a typed value is kept exactly, and dragging the value field scrubs it
  CHECK: node check-ui.cjs sliders
  EXPECT: sliders check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=7ddee654fb0a6d54fa9a54972ca41fbbe82c735a1ae40aa90bc4bec8c15e9c49; output-bytes=103

- [x] G4: taste library product UI defaults hold in the tuner chrome: every control hit area at least 24 px (touch-target), panel text at least 4.5:1 (improve-text-contrast), values in tabular figures (tabular-numbers), chrome transitions at most 300 ms (fast-ui-animations), hover styles only inside a hover media query (hover-only-on-pointer), the selected option carries two cues and aria state (obvious-selected-states)
  CHECK: node check-ui.cjs taste
  EXPECT: taste check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=8948d54a31f8a0da00e9a6aa0e34b9909c81d7a1b8a5c79ae0fe6d187a3e176a; output-bytes=87

- [x] G5: Light and Dark and Desktop, Tablet and Phone switch the preview, values reach the devices, and a reload keeps every value
  CHECK: node check-ui.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=95f16ba7933c14a6d9f9bfe42a937545f7737edce7f33e7773465ad00285a334; output-bytes=112

- [x] G6: the drawn device bottom sits within 1.5 px of the grey square's bottom edge in Light and Dark at desktop, tablet and phone preview widths, and no page errors at 390, 1000 and 1440 browser widths
  CHECK: node check-ui.cjs gap
  EXPECT: gap check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=c26999ffd1e33691842e05767314f70918ae43e283eb06bde468e784a246fb49; output-bytes=999

- [x] G7: the tool-defaults checker reports no failure on the tuner page
  CHECK: node check-ui.cjs toolcheck
  EXPECT: toolcheck check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/work-grid; path=de79c1cea6a0/16 entries; EXPECT=matched; output-sha256=6eb4fb352374281919d5f8a411bf2bf85fecdc98226038cdb3d276af1f729154; output-bytes=74

- [x] G8: screenshots at phone and desktop width looked at against the running list: quiet dark chrome, nothing cramped, nothing spilling
  EVIDENCE: manual, 10 Dec: tuner at 1440 (Light and Dark) and 390 (panel shut and open) looked at. First pass found labels cut off by over wide number fields ("Laptop tip tow...") and hints that read as part of the next row; fixed (fixed 84 px number fields, hint under its label), phone now opens on the Phone preview. Second pass: nothing cut, nothing spilling, chrome dark grey with light lines, no accent colour.
