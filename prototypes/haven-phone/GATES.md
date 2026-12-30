# Gates, the Haven phone tool

Written before the build. Each one is a thing Chadwick would notice.

- [ ] G1 The top of the phone: no notch left in the picture, one black pill, the lens in the middle of its round end, nothing blue showing in the speaker slot. Front, turned and tipped.
  CHECK: node checks/top.cjs
  EXPECT: top passed
- [ ] G2 Size and proportions are the site's own, to the pixel, whatever the settings. With today's values the phone looks as it does on the site apart from the top.
  CHECK: node checks/same-phone.cjs
  EXPECT: same-phone passed
- [ ] G3 Every control in the panel visibly changes the phone, and so does every material.
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
- [ ] G4 The tool: saving, undo, presets, compare, views, full screen with F and the button, send back, at phone and desktop width.
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
- [ ] G5 Nothing under site/ or in the neighbouring tools is changed on this branch.
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
- [ ] G6 The works section can take the look over with one import.
  CHECK: node checks/takeover.cjs
  EXPECT: takeover passed
- [ ] G7 The tool defaults checker finds nothing.
  CHECK: node checks/defaults.mjs
  EXPECT: tool-check passed
- [ ] G8 Two fresh testers used it in a browser, and every real fault they found is fixed.
  EVIDENCE: pending
