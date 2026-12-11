# Gates: Darkfolios source

OWNS: prototypes/device-tilt/sources/found/darkfolios*

Scope: every Darkfolios page rendered for links, every link through the 3D check, every flagged site looked at, every candidate sent to Chadwick and written to found/darkfolios.md.

- [x] G1: links collected from all 61 pages, every page yielding links, with a count per page
  CHECK: node darkfolios-check.mjs pages
  EXPECT: pages check passed
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=37d28ea7b932/16 entries; EXPECT=matched; output-sha256=7dea628d39d9eb66cf4faaca1bc0e82251074a1dff4750c79c051ff89ab0847d; output-bytes=409

- [x] G2: every collected link has a 3D check result
  CHECK: node darkfolios-check.mjs probed
  EXPECT: probed check passed
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=37d28ea7b932/16 entries; EXPECT=matched; output-sha256=a346a83107a1465c9e566678efc6227b45118ce2e6e9283da996250ecc6e03c0; output-bytes=78

- [x] G3: every site the check flagged 3d was opened and looked at, with what was seen
  CHECK: node darkfolios-check.mjs looked
  EXPECT: looked check passed
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=37d28ea7b932/16 entries; EXPECT=matched; output-sha256=6c524ff50b5556acc04ac3bbf1c49414974064d4cec250b8a179092b0bfa69b1; output-bytes=42

- [x] G4: every candidate was sent to Chadwick and is written in darkfolios.md
  CHECK: node darkfolios-check.mjs recorded
  EXPECT: recorded check passed
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=37d28ea7b932/16 entries; EXPECT=matched; output-sha256=9fa7ef7c92ecf550b7344878da69aaee27d9d292e8c6597b8cf8f85a0ad78a90; output-bytes=58

- [x] G5: the 3D check passes its controls before its results are trusted
  CHECK: node darkfolios-check.mjs selftest
  EXPECT: selftest passed
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=37d28ea7b932/16 entries; EXPECT=matched; output-sha256=b171f46210ee3d4e7204bffcb571a0269c73f1c29cc2a602a265c5a498ffb674; output-bytes=87
