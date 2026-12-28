# Gates: laptop designer

OWNS: prototypes/laptop-designer/**

Scope: one page where Chadwick controls everything about how the laptop looks, starting from his real one, plus the Blender script that renders the same laptop from its settings file.

- [x] G1: The starting laptop sits on top of the one on the site: same outline at rest and hovered, close in colour
  CHECK: node checks/like-the-site.cjs
  EXPECT: like the site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=ad6f4cba63a61a9d9208ed0f7196ef58778ab863cd3ae855bbf75eea1cb858bc; output-bytes=124

- [x] G2: Every control, moved on the real page to both ends, changes the drawn picture and its reset works (even half)
  CHECK: node checks/controls.cjs 0 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=69f76f780ea4f4e97cf6b23020cda6bda1b7c4dcc16cbfba1e196427840ea550; output-bytes=2886

- [x] G3: The same for the other half of the controls
  CHECK: node checks/controls.cjs 1 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=0477e807fe8d6bcb3d7d4f682f2f499cb7fa65f715ece14fd39981f576f5bd74; output-bytes=2778

- [x] G4: Using it on a desktop: turn, undo, typed numbers, versions, compare, reload, send back, both downloads, folding sides, quick rebuilds
  CHECK: node checks/flow.cjs 1440 900
  EXPECT: flow passed at 1440
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=1efda68bd090c236b1c7a1864cd63bfe93e86ad78a90ced5ec840319dfa1e441; output-bytes=123

- [x] G5: The same on a tablet
  CHECK: node checks/flow.cjs 768 1024
  EXPECT: flow passed at 768
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=c462f06a6a8ac22d959786b830f5f789dc4cfbe1c21f3e3036f2037eb0536785; output-bytes=124

- [x] G6: The same on a phone, with the laptop staying in view while sliders move
  CHECK: node checks/flow.cjs 390 844
  EXPECT: flow passed at 390
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=e4c4cb5eb6489754a3c3cb33d4530fe9030b7abd944fbb6b3c17e5cb643eadad; output-bytes=123

- [x] G7: The Blender script builds the very same shape as the page for every starting look, nine random laptops and every key style and colour pattern
  CHECK: node checks/same-shape.mjs
  EXPECT: same shape passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=7d4912c03971811990fcc33352cf58dfb91109fdafc3206766ee5ca383a5f447; output-bytes=2338

- [x] G8: Nothing under site/ changed
  CHECK: node checks/site-untouched.mjs
  EXPECT: site untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=7435c3451d9d6748050ffdbe749b1a09f39c0bcf7d0f60601ecb82ab810cb3ab; output-bytes=22

- [x] G9: Looked at by eye: every slider at both ends on four looks for broken shapes, Blender beside the page, the page at three widths, plain words with no dashes or Oxford commas
  EVIDENCE: 28 December, looked at contact sheets of every shape and surface slider at both ends on today, low-poly, soft, clay and blocks: no broken shapes left. Blender beside the page for all seven looks: outline shared 99.8 percent or more, colour 3 to 7 of 255 apart. Page seen at 390, 768, 1280 and 1440. Tool check passed. 1,500 random settings: 96 still show a small sliver, nearly all with stepped corners.

- [x] G10: The thin line round the screen is whole at the furthest zoom on normal and sharp screens, has its own colour and width, no lid back shows from the front, and older saves keep their look
  CHECK: node checks/lid-edge.cjs
  EXPECT: lid edge passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=85c4c27de70c3048959a751a5459f543d1eeb12366acee337bc6e34188f49c61; output-bytes=252

- [x] G11: Any colour can be copied and pasted onto others, one undo each, on a desktop and a phone, with nothing cut off
  CHECK: node checks/copy-colour.cjs
  EXPECT: copy colour passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=530cb7582d0d2122b635995176b34cd77d860cb973ba8ce420830fb206d9dbdc; output-bytes=19

- [x] G12: The top row, the outer keys, the spacebar and the letter keys each take their own colour and print colour, with the right keys in each group, and older saves keep one colour for all
  CHECK: node checks/key-colours.cjs
  EXPECT: key colours passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=612e64dc68d09e58d0a4c5041f86c1973c4ea8fcf6c9171e135bb2732102960c; output-bytes=460

- [x] G13: Each material changes the case and not the screen or keys, reflections appear only on the shiny ones, going back to plain brings the old look back exactly, and the Blender script draws the same materials
  CHECK: node checks/materials.cjs
  EXPECT: materials passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=de25c8e1abf27d507e9a1479efb1226d1e3e14f145369fe24b412bfe7d02eb12; output-bytes=377

- [x] G14: With the screen glow on, the keys, deck and card round the laptop pick up the screen's own colour, the picture on the screen does not change by a single pixel, every glow setting does something, off is exactly the old look, older saves open with it off, nothing in it reads as a floor under the laptop, and the Blender script draws it too
  CHECK: node checks/glow.cjs
  EXPECT: glow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=e2541587d9ee9c8a6311d18013c3baacf9cc33b47c306d226b474d3358ba94bc; output-bytes=679

- [x] G15: The glow is light leaving the screen in 3D: turned either way it is bright in front of the screen and dark behind the lid, the body blocks it underneath, and the keys by the screen get at least three times the light of the space bar row
  CHECK: node checks/glow-3d.cjs
  EXPECT: glow 3d passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=0d744259eb027c3d0c9bf2e5060745eedd490bd366b9e22948340804c84108b9; output-bytes=203

- [x] G16: Each colour pattern colours the keys Keychron colours, using only his four key colours, swap flips it, each key style has its own real shape with print that sits on it, laptop keys bring the old look back exactly, one undo each, and his 28 December pick is kept as a starting look
  CHECK: node checks/key-styles.cjs
  EXPECT: key styles passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=7bfeb51c93b30abd1e7221ccabff9fa4b46f6380e7aa0184a6e68f89328a0368; output-bytes=1054

- [x] G17: The right panel is four top tabs that look unlike the tabs under them, each opening its own lower tabs, with every control in exactly one obvious place, the open tab remembered, tabs with changes marked and arrow keys working; one colour pattern makes every key the same colour; each side panel folds and opens without touching the other at 1440, 768 and 390 and stays that way after a reload
  CHECK: node checks/tabs.cjs
  EXPECT: tabs passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=5580ac2b1a672fe5b11f82d3294017241db655c220399a3757080b6692d0bc9f; output-bytes=456

- [x] G18: The page starts from his laptop of 28 December, resets go back to it, and someone already in the page keeps their work; one matte to glossy slider in Material goes from a flat case to a near mirror in steady steps, passes exactly through his current look, never touches the screen or the keys, undoes in one step and works on every material
  CHECK: node checks/gloss.cjs
  EXPECT: gloss passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=bafbdf64eb748d5882a772ab4212af4652130d539ba7bd5e9090e30069e75a14; output-bytes=599

- [x] G19: One click saves the laptop as a named preset, changes to a preset can be saved back or saved as new, his own laptops are in the list already and can be renamed or deleted for good, and a row of presets switches between them in both views
  CHECK: node checks/presets.cjs
  EXPECT: presets passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=512b1f579053d0908a8a56a4c13045514bd328fa9531326e7d12e631c03c07cf; output-bytes=459

- [x] G20: The Your site view shows his real home page at phone, tablet and desktop width with the chosen preset on the Framework card, in the same place and size as in the designer, turning and growing on hover, changing at once with every slider, while the rest of the page and the site's own files stay as they are
  CHECK: node checks/on-site.cjs
  EXPECT: on site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=11e0f4e2a64c/16 entries; EXPECT=matched; output-sha256=3760d7ee9a1eb04881a79994cb1ef6fc055000b422767a84829e89a9621fc795; output-bytes=288
