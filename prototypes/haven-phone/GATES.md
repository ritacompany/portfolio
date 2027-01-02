# Gates, the Haven phone tool

Written before the build. Each one is a thing Chadwick would notice.

- [x] G1 The top of the phone: no notch left in the picture, one black pill, the lens in the middle of its round end, nothing blue showing in the speaker slot. Front, turned and tipped.
  CHECK: node checks/top.cjs
  EXPECT: top passed
- [x] G2 Size and proportions are the site's own, to the pixel, whatever the settings. With today's values the phone looks as it does on the site apart from the top.
  CHECK: node checks/same-phone.cjs
  EXPECT: same-phone passed
- [x] G3 Every control in the panel visibly changes the phone, and so does every material.
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
- [x] G4 The tool: saving, undo, presets, compare, views, full screen with F and the button, send back, at phone and desktop width.
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
- [x] G5 Nothing under site/ or in the neighbouring tools is changed on this branch.
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
- [x] G6 The works section can take the look over with one import.
  CHECK: node checks/takeover.cjs
  EXPECT: takeover passed
- [x] G7 The tool defaults checker finds nothing.
  CHECK: node checks/defaults.mjs
  EXPECT: tool-check passed
- [x] G8 Two fresh testers used it in a browser, and every real fault they found is fixed.
  EVIDENCE: 30 December, two testers on their own copies. Nine reports, eight different faults: Black steel white from behind, a white band round the screen at full shine, a number box that kept its old number (both testers), the side of the phone forgotten on reload, a preset's old name in Compare, a spoked front lens, the name of an opened file lost, the full screen arrows skipping presets. All fixed, and one seen once on a small screen: the bar over the foot of the phone. checks/tool.cjs holds the ones a script can see.

Run on 30 December before version 1 went live: top 15, same-phone 27, controls 76 and 191, tool 26 and 31, takeover 3, untouched and the defaults checker, all passed. No separate code review ran: the session's limit on helpers was reached, so the code was read through by its own builder.

## Round 2, 1 January: what Chadwick asked after using it

- [x] R1 The light line round the cameras has its own colour and shininess, easy to find under Cameras, and the thin lines in the frame stay as they are.
  CHECK: node checks/round2.cjs
  EXPECT: round2 passed
- [x] R2 Shininess at 0 is matte whatever the material, their own settings of 1 January included: no reflection moves over it when the light turns.
  CHECK: node checks/round2.cjs
  EXPECT: round2 passed
- [x] R3 The back can have the fine matte grain of the blue paper in their picture, seen on the card and up close, subtle and not shiny. Likeness is Chadwick's to judge.
  CHECK: node checks/round2.cjs
  EXPECT: round2 passed
- [x] R4 Velvet and suede, for the frame and the back, that look different from each other and from the rest.
  CHECK: node checks/controls.cjs 1
  EXPECT: controls passed
- [x] R5 Nothing of before is lost: saved settings and presets open as they were, today's phone is still the site's to the pixel, the works section can still take it over.
  CHECK: node checks/same-phone.cjs
  EXPECT: same-phone passed

  Run on 1 January before version 2 went live: round2 20, wide 4, controls 82 and 265, tool 26 and 31, same-phone 27, top 15, takeover 3, untouched and the defaults checker, all passed. One fresh tester: the soft materials could not be seen on a black back, and the raised camera area kept its shine when the back was matte. Both fixed.

## Round 3, 2 January

- [x] T1 On the site's own card the phone can be taken and turned by hand, also while the card is white under the mouse, and it stays where it was put. A plain click still does what it did and a drag never counts as one.
  CHECK: node checks/round3.cjs
  EXPECT: round3 passed
- [x] T2 The turning can be held at any moment and goes on from there, and its speed can be set. The mouse on the card does not undo a pause.
  CHECK: node checks/round3.cjs
  EXPECT: round3 passed
- [x] T3 Velvet, suede and the other cloths can be told from a plain back at the size on the site, in the colour Chadwick picked, without touching a slider. Whether they look like the real thing is Chadwick's to judge.
  CHECK: node checks/round3.cjs
  EXPECT: round3 passed

  One fresh tester before version 3 went live, seven faults: a slow drag counted as a click, the space bar stuck on a clicked button, a speed started a held phone, the held angle lost up close and on a reload, suede like marble, brushed titanium nearly flat and the page left scrolled after full screen. All fixed and held by checks/round3.cjs, except how suede and titanium look, which is for the eye.

- [x] G9 The chosen phone, Glossy: the module carries it key for key, and the tool starts from it.
  CHECK: node checks/picked.cjs
  EXPECT: picked passed
  EVIDENCE: 2 January 2027, picked passed with 3 checked. tool, controls, top, round2, round3, wide, same-phone, takeover, defaults and untouched passed again with this start. The top of the phone was also looked at in Glossy from the front, turned and tipped.

- [x] G10 Chadwick's own mark can go on the back in place of the Apple logo: the file's shape, the right way round, with colour, size and height, kept after a reload and in a handed back file.
  CHECK: node checks/mark.cjs
  EXPECT: mark passed
  EVIDENCE: 2 January 2027, mark passed with 14 checked. The shape shares 96 percent with the file, and 41 percent when mirrored. Looked at from behind, turned and on the card.
