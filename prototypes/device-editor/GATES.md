# Gates, the laptop and phone editor

Written before the build, 2 January 2027. Each one is a thing Chadwick would notice.

- [ ] G1 Every laptop saved in the two old tools looks the same here as it did there: the nine presets and the last state of the designer, the last state of Laptop look and the designer's other starting laptops, each from the front, the side, above and behind.
  CHECK: node checks/same-as-before.cjs
  EXPECT: same-as-before passed
- [ ] G2 The laptop and the phone are on the home page together and both stay live. Clicking one, or the switch, decides which one the controls change, and a change to one never touches the other. Turning by hand, pause, speed and the white card work on both.
  CHECK: node checks/together.cjs
  EXPECT: together passed
- [ ] G3 Every control changes what it says it changes, and only shape controls build the laptop again: no color, gloss, material or light does.
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
- [ ] G4 The tool as a person uses it: undo across both, autosave, presets, compare on the page and up close, finishes that leave shape, size, colors and glow alone, full screen with the page at full size, Show both, menus and notices, Send back and opening it again, at desktop and phone width.
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
- [ ] G5 The laptop and the phone can each go into the works section alone, with one import each.
  CHECK: node checks/takeover.cjs
  EXPECT: takeover passed
- [ ] G6 Nothing outside this folder is changed on this branch.
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
- [ ] G7 The organizing plan in the page holds at laptop and phone size, and the look checker finds nothing.
  CHECK: node checks/defaults.mjs
  EXPECT: defaults passed
- [ ] G8 Two fresh testers who did not build it each did a real job with it, and every real fault is fixed and run again.
  EVIDENCE: pending
