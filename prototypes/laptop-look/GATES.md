# Gates, the laptop look tool

Written before the build, 2 January 2027. Each one is a thing Chadwick would notice.

- [ ] G1 It opens with the laptop exactly as the works section shows it now: same picture to the pixel with the look on and today's values, from the front, the side and behind.
  CHECK: node checks/same-laptop.cjs
  EXPECT: same-laptop passed
- [ ] G2 No start, material or reset changes its shape, size, colour settings or glow: the outline stays the same whatever is put on.
  CHECK: node checks/same-laptop.cjs
  EXPECT: same-laptop passed
- [ ] G3 Every control and every material changes the laptop visibly at the size it has on the card, and a little more gloss is a little more, all the way up.
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
- [ ] G4 On the home page the laptop and the phone are in view together, the phone in Glossy. The laptop can be held and turned on its white card, paused and sped up, and a drag never counts as a click.
  CHECK: node checks/hand.cjs
  EXPECT: hand passed
- [ ] G5 The tool: saving, undo, presets, compare on the page and up close, full screen, send back, at phone and desktop width.
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
- [ ] G6 The works section can take the look over with one import.
  CHECK: node checks/takeover.cjs
  EXPECT: takeover passed
- [ ] G7 Nothing outside this folder is changed on this branch.
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
- [ ] G8 The tool defaults checker finds nothing.
  CHECK: node checks/defaults.mjs
  EXPECT: tool-check passed
- [ ] G9 A tester who has not seen it used it in a browser, and every real fault found is fixed.
