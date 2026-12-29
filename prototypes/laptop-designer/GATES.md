# Gates: laptop designer

OWNS: prototypes/laptop-designer/**

Scope: one page where Chadwick controls everything about how the laptop looks, starting from his real one, plus the Blender script that renders the same laptop from its settings file.

- [x] G1: The starting laptop sits on top of the one on the site: same outline at rest and hovered, close in colour
  CHECK: node checks/like-the-site.cjs
  EXPECT: like the site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=ad6f4cba63a61a9d9208ed0f7196ef58778ab863cd3ae855bbf75eea1cb858bc; output-bytes=124

- [x] G2: Every control, moved on the real page to both ends, changes the drawn picture and its reset works (even half)
  CHECK: node checks/controls.cjs 0 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=22df67cc0c20b3bc89eddceb830af02d36dd0cc55d1bda25ead32bb9a7d63da7; output-bytes=3387

- [x] G3: The same for the other half of the controls
  CHECK: node checks/controls.cjs 1 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=c9d431107d21dc1e1edc913cfbe539802ee186a7497982b0e4b558368d1c8f3b; output-bytes=3345

- [x] G4: Using it on a desktop: turn, undo, typed numbers, versions, compare, reload, send back, both downloads, folding sides, quick rebuilds
  CHECK: node checks/flow.cjs 1440 900
  EXPECT: flow passed at 1440
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=28f44b75f7b5c9d5edcc184067ae04f6ea9074f8a88e294997f07cc66e1c38a2; output-bytes=122

- [x] G5: The same on a tablet
  CHECK: node checks/flow.cjs 768 1024
  EXPECT: flow passed at 768
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=b963e0cb1729cc7a11bd4284a84fc213d136b113359527ad06b7f82692d15030; output-bytes=123

- [x] G6: The same on a phone, with the laptop staying in view while sliders move
  CHECK: node checks/flow.cjs 390 844
  EXPECT: flow passed at 390
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=cb46846b4eb7660ccce15deb616d4c3d1c4b1fb8ae3d7b775ef085679433b5bf; output-bytes=122

- [x] G7: The Blender script builds the very same shape as the page for every starting look, nine random laptops and every key style and colour pattern
  CHECK: node checks/same-shape.mjs
  EXPECT: same shape passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=86e9cf9ee439f178de448596bb4ff9cd4fb4f3f3a3a940ea8218ce76f8e059d7; output-bytes=3218

- [x] G8: Nothing under site/ changed
  CHECK: node checks/site-untouched.mjs
  EXPECT: site untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=7435c3451d9d6748050ffdbe749b1a09f39c0bcf7d0f60601ecb82ab810cb3ab; output-bytes=22

- [x] G9: Looked at by eye: every slider at both ends on four looks for broken shapes, Blender beside the page, the page at three widths, plain words with no dashes or Oxford commas
  EVIDENCE: 28 December, looked at contact sheets of every shape and surface slider at both ends on today, low-poly, soft, clay and blocks: no broken shapes left. Blender beside the page for all seven looks: outline shared 99.8 percent or more, colour 3 to 7 of 255 apart. Page seen at 390, 768, 1280 and 1440. Tool check passed. 1,500 random settings: 96 still show a small sliver, nearly all with stepped corners.

- [x] G10: The thin line round the screen is whole at the furthest zoom on normal and sharp screens, has its own colour and width, no lid back shows from the front, and older saves keep their look
  CHECK: node checks/lid-edge.cjs
  EXPECT: lid edge passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=85c4c27de70c3048959a751a5459f543d1eeb12366acee337bc6e34188f49c61; output-bytes=252

- [x] G11: Any colour can be copied and pasted onto others, one undo each, on a desktop and a phone, with nothing cut off
  CHECK: node checks/copy-colour.cjs
  EXPECT: copy colour passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=530cb7582d0d2122b635995176b34cd77d860cb973ba8ce420830fb206d9dbdc; output-bytes=19

- [x] G12: The top row, the outer keys, the spacebar and the letter keys each take their own colour and print colour, with the right keys in each group, and older saves keep one colour for all
  CHECK: node checks/key-colours.cjs
  EXPECT: key colours passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=96c862a246fbbc9930d1d79288f071ea82c5f336f3a484fc78be78136b2d31b4; output-bytes=459

- [x] G13: Each material changes the case and not the screen or keys, reflections appear only on the shiny ones, going back to plain brings the old look back exactly, and the Blender script draws the same materials
  CHECK: node checks/materials.cjs
  EXPECT: materials passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=52f359be9cae4c15697b416887ce1e86be33607c822f52ca0ed3471527c81850; output-bytes=377

- [x] G14: With the screen glow on, the keys, deck and card round the laptop pick up the screen's own colour, the picture on the screen does not change by a single pixel, every glow setting does something, off is exactly the old look, older saves open with it off, nothing in it reads as a floor under the laptop, and the Blender script draws it too
  CHECK: node checks/glow.cjs
  EXPECT: glow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=e2541587d9ee9c8a6311d18013c3baacf9cc33b47c306d226b474d3358ba94bc; output-bytes=679

- [x] G15: The glow is light leaving the screen in 3D: turned either way it is bright in front of the screen and dark behind the lid, the body blocks it underneath, and the keys by the screen get at least three times the light of the space bar row
  CHECK: node checks/glow-3d.cjs
  EXPECT: glow 3d passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=0d744259eb027c3d0c9bf2e5060745eedd490bd366b9e22948340804c84108b9; output-bytes=203

- [x] G16: Each colour pattern colours the keys Keychron colours, using only his four key colours, swap flips it, each key style has its own real shape with print that sits on it, laptop keys bring the old look back exactly, one undo each, and his 28 December pick is kept as a starting look
  CHECK: node checks/key-styles.cjs
  EXPECT: key styles passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=6602b47b43d62de9d4749caa5c64ccaf7e028f346fa605e44692152cad7f44bc; output-bytes=1053

- [x] G17: The right panel is four top tabs that look unlike the tabs under them, each opening its own lower tabs, with every control in exactly one obvious place, the open tab remembered, tabs with changes marked and arrow keys working; one colour pattern makes every key the same colour; each side panel folds and opens without touching the other at 1440, 768 and 390 and stays that way after a reload
  CHECK: node checks/tabs.cjs
  EXPECT: tabs passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=d0ee01d2399f77cb65f142fd889e8f40ef14ee8b4386fa6190b3b60c3052947b; output-bytes=455

- [x] G18: The page starts from his laptop of 28 December, resets go back to it, and someone already in the page keeps their work; one matte to glossy slider in Material goes from a flat case to a near mirror in steady steps, passes exactly through his current look, never touches the screen or the keys, undoes in one step and works on every material
  CHECK: node checks/gloss.cjs
  EXPECT: gloss passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=e593d103c27f1f670307e8f4be692e0e247dba612e7abc04afe5948738ffa258; output-bytes=598

- [x] G19: One click saves the laptop as a named preset, changes to a preset can be saved back or saved as new, his own laptops are in the list already and can be renamed or deleted for good, and a row of presets switches between them in both views
  CHECK: node checks/presets.cjs
  EXPECT: presets passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=dcd1c5b8bcd5596ac2164c708d7b857396316e00a54b63917a8f94e7332fd644; output-bytes=458

- [x] G20: The Your site view shows his real home page at phone, tablet and desktop width with the chosen preset on the Framework card, in the same place and size as in the designer, turning and growing on hover, changing at once with every slider, while the rest of the page and the site's own files stay as they are
  CHECK: node checks/on-site.cjs
  EXPECT: on site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=d6eb31f77596c1b394377916458960777dbc91ca07011a7f40bea0552f369b8e; output-bytes=288

- [x] G21: Everything about the top half sits in one tab: a drawing whose edges drag, one click screen shapes and one even border slider, each doing only what it says, with one undo each, on a computer and a phone
  CHECK: node checks/top-screen.cjs
  EXPECT: top screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=658bc165cf62c6c029e283792f1829d6405a32b9d97c9dd1027dca57750b6472; output-bytes=18

- [x] G22: The six old laptop presets each carry the parts of their own laptop, each differs from the others, and they sit on the card properly
  CHECK: node checks/old-laptops.cjs
  EXPECT: old laptops passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=a1be4b616ee6eace23b4e91f0d142f5dd5a2ca818277f3487a88958652800193; output-bytes=462

- [x] G23: Measured against numbers taken from his six pictures, each preset's case, keys, trackpad and bezel are the picture's colours as they land on the card, its proportions are the picture's, and its keyboard has the picture's rows; the presets he turned down on 29 December fail this same check
  CHECK: node checks/likeness.cjs
  EXPECT: likeness passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=7fe306f75fce0fcbed5802e16491301b5101971092c2a75fc14428592369abda; output-bytes=1222

- [x] G24: The six in his page change to the new ones, once, while any of them he changed, renamed or deleted and every preset he made himself stay exactly as they are
  CHECK: node checks/refresh.cjs
  EXPECT: refresh passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=977299c12f45/16 entries; EXPECT=matched; output-sha256=c2ae876ce6a77d9077eb511cd5cadb1196f8a24643d918379bbdede731b261b0; output-bytes=458

- [x] G25: Someone who did not build them, shown only the pictures and the drawings with no names, pairs all six correctly and calls the far right one a replica of its picture
  EVIDENCE: 29 December, three rounds, each with a fresh reviewer who saw only shuffled pictures and drawings. All three paired all six. The replica was turned down twice (5.5 then 6 out of 10: too white, pad drawn as lines then shaded like a dome, no lid for the disc drive, plain side) and accepted in the third round at 7.5 for the size it is used, "yes, narrowly", with the note that it would not pass at large size. Its last points (darker silver, darker keys and gaps, softer lines) were made after that round and not reviewed again.
