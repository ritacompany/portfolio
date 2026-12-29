# Gates: laptop designer

OWNS: prototypes/laptop-designer/**

Scope: one page where Chadwick controls everything about how the laptop looks, starting from his real one, plus the Blender script that renders the same laptop from its settings file.

- [x] G1: The starting laptop sits on top of the one on the site: same outline at rest and hovered, close in colour
  CHECK: node checks/like-the-site.cjs
  EXPECT: like the site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=ad6f4cba63a61a9d9208ed0f7196ef58778ab863cd3ae855bbf75eea1cb858bc; output-bytes=124

- [x] G2: Every control, moved on the real page to both ends, changes the drawn picture and its reset works (even half)
  CHECK: node checks/controls.cjs 0 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=983b21d0b43b9903b15e504b208b272d2ab6f6375969542b05d6ee9affa91b34; output-bytes=3028

- [x] G3: The same for the other half of the controls
  CHECK: node checks/controls.cjs 1 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=bc288aeed662265f76d2078eb9f95f8936ee99e1aa92392874f849e5860b11f5; output-bytes=3035

- [x] G4: Using it on a desktop: turn, undo, typed numbers, versions, compare, reload, send back, both downloads, folding sides, quick rebuilds
  CHECK: node checks/flow.cjs 1440 900
  EXPECT: flow passed at 1440
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=31cb755843f47d2cb1cddd174fe8459039c91f6a12adc351f7e6465a8ba909f6; output-bytes=122

- [x] G5: The same on a tablet
  CHECK: node checks/flow.cjs 768 1024
  EXPECT: flow passed at 768
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=6aea83139afb4025d35200dc61bb318d8c6ab6414300c29a74fcc32fc964f0cb; output-bytes=122

- [x] G6: The same on a phone, with the laptop staying in view while sliders move
  CHECK: node checks/flow.cjs 390 844
  EXPECT: flow passed at 390
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=6c02da99b4d44c0974ac260cce9ce489b36b9292205debe036f2763a96820020; output-bytes=121

- [x] G7: The Blender script builds the very same shape as the page for every starting look, nine random laptops and every key style and colour pattern
  CHECK: node checks/same-shape.mjs
  EXPECT: same shape passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=de07ca68be14a25da1a977bd4336a46bb819ed6d939ded6bd2d2895c8be0bef9; output-bytes=3052

- [x] G8: Nothing under site/ changed
  CHECK: node checks/site-untouched.mjs
  EXPECT: site untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=7435c3451d9d6748050ffdbe749b1a09f39c0bcf7d0f60601ecb82ab810cb3ab; output-bytes=22

- [x] G9: Looked at by eye: every slider at both ends on four looks for broken shapes, Blender beside the page, the page at three widths, plain words with no dashes or Oxford commas
  EVIDENCE: 28 December, looked at contact sheets of every shape and surface slider at both ends on today, low-poly, soft, clay and blocks: no broken shapes left. Blender beside the page for all seven looks: outline shared 99.8 percent or more, colour 3 to 7 of 255 apart. Page seen at 390, 768, 1280 and 1440. Tool check passed. 1,500 random settings: 96 still show a small sliver, nearly all with stepped corners.

- [x] G10: The thin line round the screen is whole at the furthest zoom on normal and sharp screens, has its own colour and width, no lid back shows from the front, and older saves keep their look
  CHECK: node checks/lid-edge.cjs
  EXPECT: lid edge passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=85c4c27de70c3048959a751a5459f543d1eeb12366acee337bc6e34188f49c61; output-bytes=252

- [x] G11: Any colour can be copied and pasted onto others, one undo each, on a desktop and a phone, with nothing cut off
  CHECK: node checks/copy-colour.cjs
  EXPECT: copy colour passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=530cb7582d0d2122b635995176b34cd77d860cb973ba8ce420830fb206d9dbdc; output-bytes=19

- [x] G12: The top row, the outer keys, the spacebar and the letter keys each take their own colour and print colour, with the right keys in each group, and older saves keep one colour for all
  CHECK: node checks/key-colours.cjs
  EXPECT: key colours passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=6406298518daf87455947245cac8e3470a2f11c7c036c3e22395a549788f6f4e; output-bytes=460

- [x] G13: Each material changes the case and not the screen or keys, reflections appear only on the shiny ones, going back to plain brings the old look back exactly, and the Blender script draws the same materials
  CHECK: node checks/materials.cjs
  EXPECT: materials passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=de25c8e1abf27d507e9a1479efb1226d1e3e14f145369fe24b412bfe7d02eb12; output-bytes=377

- [x] G14: With the screen glow on, the keys, deck and card round the laptop pick up the screen's own colour, the picture on the screen does not change by a single pixel, every glow setting does something, off is exactly the old look, older saves open with it off, nothing in it reads as a floor under the laptop, and the Blender script draws it too
  CHECK: node checks/glow.cjs
  EXPECT: glow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=e2541587d9ee9c8a6311d18013c3baacf9cc33b47c306d226b474d3358ba94bc; output-bytes=679

- [x] G15: The glow is light leaving the screen in 3D: turned either way it is bright in front of the screen and dark behind the lid, the body blocks it underneath, and the keys by the screen get at least three times the light of the space bar row
  CHECK: node checks/glow-3d.cjs
  EXPECT: glow 3d passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=0d744259eb027c3d0c9bf2e5060745eedd490bd366b9e22948340804c84108b9; output-bytes=203

- [x] G16: Each colour pattern colours the keys Keychron colours, using only his four key colours, swap flips it, each key style has its own real shape with print that sits on it, laptop keys bring the old look back exactly, one undo each, and his 28 December pick is kept as a starting look
  CHECK: node checks/key-styles.cjs
  EXPECT: key styles passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=adeb069a2192de05811205b144483a0f2e9c4bb4f6f3a88db852f7faa571684a; output-bytes=1054

- [x] G17: The right panel is four top tabs that look unlike the tabs under them, each opening its own lower tabs, with every control in exactly one obvious place, the open tab remembered, tabs with changes marked and arrow keys working; one colour pattern makes every key the same colour; each side panel folds and opens without touching the other at 1440, 768 and 390 and stays that way after a reload
  CHECK: node checks/tabs.cjs
  EXPECT: tabs passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=388fd5d360cb0e6ddba8b10c84ca6e9b5f62d18fdf6cf1475b225ac11164cb2c; output-bytes=456

- [x] G18: The page starts from his laptop of 28 December, resets go back to it, and someone already in the page keeps their work; one matte to glossy slider in Material goes from a flat case to a near mirror in steady steps, passes exactly through his current look, never touches the screen or the keys, undoes in one step and works on every material
  CHECK: node checks/gloss.cjs
  EXPECT: gloss passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=8a6fbd21ba4b23e7d6858b8704c3642d37bee1a87728e2f59a39cbf7941e939b; output-bytes=599

- [x] G19: One click saves the laptop as a named preset, changes to a preset can be saved back or saved as new, his own laptops are in the list already and can be renamed or deleted for good, and a row of presets switches between them in both views
  CHECK: node checks/presets.cjs
  EXPECT: presets passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=7739949c90568c5b79bf0dc8a1afdbf41a1694ba3f10667f68b7d3f873abb2db; output-bytes=459

- [x] G20: The Your site view shows his real home page at phone, tablet and desktop width with the chosen preset on the Framework card, in the same place and size as in the designer, turning and growing on hover, changing at once with every slider, while the rest of the page and the site's own files stay as they are
  CHECK: node checks/on-site.cjs
  EXPECT: on site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=ba5fdfb9dcd54d97320573e035c5b0020cd8a8fdd58139ccb916a4370c36169b; output-bytes=288

- [x] G21: Everything about the top half sits in one tab: a drawing whose edges drag, one click screen shapes and one even border slider, each doing only what it says, with one undo each, on a computer and a phone
  CHECK: node checks/top-screen.cjs
  EXPECT: top screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=658bc165cf62c6c029e283792f1829d6405a32b9d97c9dd1027dca57750b6472; output-bytes=18

- [x] G22: Six presets, one for each of his pictures, each different from the others, each with the parts that make that laptop recognisable, joining his presets without touching the ones he made
  CHECK: node checks/old-laptops.cjs
  EXPECT: old laptops passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=52fb07c0de4d/16 entries; EXPECT=matched; output-sha256=b4b78a31041aa43dee9663529ea3814f5ba5a24dbd71d964305e0304ae57504d; output-bytes=463

- [x] G23: Each of the six was drawn and looked at beside its picture, and what was off was put right
  EVIDENCE: 29 December, three rounds of contact sheets with his picture beside the same laptop from two angles, then on the card at rest and hovered, then on the home page at tablet width. Put right on the way: all six were too small on the card, the pale ones were overexposed, trackballs and button pads were too small and had a box around them that the real ones do not have, the titanium one's speaker holes did not show and its trackpad was too orange, the grey one crowded the heading on hover, and tall ones ran into the heading at tablet width.
