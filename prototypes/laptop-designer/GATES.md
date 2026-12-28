# Gates: laptop designer

OWNS: prototypes/laptop-designer/**

Scope: one page where Chadwick controls everything about how the laptop looks, starting from his real one, plus the Blender script that renders the same laptop from its settings file.

- [x] G1: The starting laptop sits on top of the one on the site: same outline at rest and hovered, close in colour
  CHECK: node checks/like-the-site.cjs
  EXPECT: like the site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=dbbd6f2ba45ca7a269e49e803cc6688d2dbfda218dab62609311b65d6e9fe616; output-bytes=124

- [x] G2: Every control, moved on the real page to both ends, changes the drawn picture and its reset works (even half)
  CHECK: node checks/controls.cjs 0 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=30e158a3c843cc81fe248ec6610f74d937cb560c1e2e47d2654b6bc9d974d685; output-bytes=2123

- [x] G3: The same for the other half of the controls
  CHECK: node checks/controls.cjs 1 2
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=307956dbc7646678e0fb88ac89637ddb9ea511bd798be81728a1db5b9e49e912; output-bytes=2102

- [x] G4: Using it on a desktop: turn, undo, typed numbers, versions, compare, reload, send back, both downloads, folding sides, quick rebuilds
  CHECK: node checks/flow.cjs 1440 900
  EXPECT: flow passed at 1440
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=dfdbacb125f7774823356648304b53de1d098161d9745933537fd37254d852c6; output-bytes=89

- [x] G5: The same on a tablet
  CHECK: node checks/flow.cjs 768 1024
  EXPECT: flow passed at 768
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=8db47da5c69bfaa98db69e968ef5be1f7042cce7f83d25d1ea79b0b113c86e25; output-bytes=87

- [x] G6: The same on a phone, with the laptop staying in view while sliders move
  CHECK: node checks/flow.cjs 390 844
  EXPECT: flow passed at 390
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=fe08d651a195abcd0f77980b6c5e52f9564bb7ab83715f98815ffb59cc2f932b; output-bytes=85

- [x] G7: The Blender script builds the very same shape as the page for all seven looks and nine random laptops
  CHECK: node checks/same-shape.mjs
  EXPECT: same shape passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=2016621dc52b85978ff082e3ae41583c755646c0a230811fc557c3d57cf7e4df; output-bytes=1317

- [x] G8: Nothing under site/ changed
  CHECK: node checks/site-untouched.mjs
  EXPECT: site untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-designer; path=42e3097c1084/16 entries; EXPECT=matched; output-sha256=7435c3451d9d6748050ffdbe749b1a09f39c0bcf7d0f60601ecb82ab810cb3ab; output-bytes=22

- [x] G9: Looked at by eye: every slider at both ends on four looks for broken shapes, Blender beside the page, the page at three widths, plain words with no dashes or Oxford commas
  EVIDENCE: 28 December, looked at contact sheets of every shape and surface slider at both ends on today, low-poly, soft, clay and blocks: no broken shapes left. Blender beside the page for all seven looks: outline shared 99.8 percent or more, colour 3 to 7 of 255 apart. Page seen at 390, 768, 1280 and 1440. Tool check passed. 1,500 random settings: 96 still show a small sliver, nearly all with stepped corners.
