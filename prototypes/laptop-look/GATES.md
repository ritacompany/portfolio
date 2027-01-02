# Gates, the laptop look tool

Written before the build, 2 January 2027. Each one is a thing Chadwick would notice.

- [x] G1 It opens with the laptop exactly as the works section shows it now: same picture with the look on and today's values, from the front, the side and behind.
  CHECK: node checks/same-laptop.cjs
  EXPECT: same-laptop passed
- [x] G2 No start, material or reset changes its shape, size, colour settings or glow: the outline stays the same whatever is put on.
  CHECK: node checks/same-laptop.cjs
  EXPECT: same-laptop passed
- [x] G3 Every control and every material changes the laptop visibly at the size it has on the card, and a little more gloss is a little more, all the way up.
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
- [x] G4 On the home page the laptop and the phone are in view together, the phone in Glossy. The laptop can be held and turned on its white card, paused and sped up, and a drag never counts as a click.
  CHECK: node checks/hand.cjs
  EXPECT: hand passed
- [x] G5 The tool: saving, undo, presets, compare on the page and up close, full screen, send back, at phone and desktop width.
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
- [x] G6 The works section can take the look over with one import.
  CHECK: node checks/takeover.cjs
  EXPECT: takeover passed
- [x] G7 Nothing outside this folder is changed on this branch.
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
- [x] G8 The tool defaults checker finds nothing.
  CHECK: node checks/defaults.mjs
  EXPECT: tool-check passed
- [x] G9 A tester who has not seen it used it in a browser, and every real fault found is fixed.
  EVIDENCE: 2 January 2027, two testers on copies of their own. Five faults, all fixed and held by checks/tool.cjs: Send back named the wrong start after a preset was deleted, a notice lay over the Files menu, Escape left that menu open, a change could not be seen while the other look was on the card, and the phone width opened with the laptop out of view.

Run on the version that went live, 2 January 2027: same-laptop 48, controls 229 and 75, hand 19, tool 23, 25 and 7, takeover 4, untouched and the defaults checker, all passed. G1: a few dozen dots on the seams differ, out of a picture of some hundred thousand; where two faces lie on each other, which one is drawn first hangs on the order the materials were made in. Not measured: how smooth it is on a real Mac, because the checks run without a graphics card.

## Round 2, 2 January 2027: full screen at full size

- [x] R1 In full screen the page keeps its full size when the controls come or go, and they lie over it. One button, Show both, makes the page smaller so neither card is covered, and the same button brings the full size back.
  CHECK: node checks/tool.cjs 4
  EXPECT: tool passed

## Round 3, 2 January 2027: colors

- [x] C1 Every part of the laptop has a color that can be changed: lid, lid edges, screen frame, base, base edges, trackpad, keys by group, letters and the gaps between the keys. One color for all of it too. Each shows at card size.
  CHECK: node checks/controls.cjs 1
  EXPECT: controls passed
- [x] C2 With no color set the laptop is still as it was, and a start leaves the colors alone.
  CHECK: node checks/tool.cjs 1
  EXPECT: tool passed
