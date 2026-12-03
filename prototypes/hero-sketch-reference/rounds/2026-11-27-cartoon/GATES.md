# Gates: three simpler cartoon versions (written before building)

OWNS: scratchpad cartoon folder

- [x] G1: All 23 feedback points are captured word for word with no stretch of 4 or more words skipped
  CHECK: python3 -I cover.py all
  EXPECT: FEEDBACK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=acdc5c49dd9b096c46e31b83901c172e8baa64e92032c29b9860b350a3f1bbab; output-bytes=22
- [x] G2: That capture check fails when one point is removed
  CHECK: python3 -I cover.py control
  EXPECT: CONTROL_FAILS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=0081174e95403bb072fb6f2f2023c046c2aaeb13074cb7e6843857edeb4bf145; output-bytes=17
- [x] G3: One style: every surface uses cartoon shading or the cartoon glass, with no photo or realistic material
  CHECK: node check.mjs style
  EXPECT: STYLE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=f19931f1414c497da63a437461081bf1f63d40473ae4f347760b8123a9debe5a; output-bytes=9
- [x] G4: Much less going on: each version has under 60 percent as many blooms and parts as the last set
  CHECK: node check.mjs less
  EXPECT: LESS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=2a8a6290240cebeb9495021b29b8ffbcc2c1d0e8bd9ca535f69b17dd46f79c04; output-bytes=84
- [x] G5: Removed things are gone: leaves, white flowers, caterpillar, carnation, blue see-through, cups, orchid, hibiscus, dotted stems, loose threads
  CHECK: node check.mjs removed
  EXPECT: REMOVED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=fdd0ffce6701454c76a66b240abb2c3bf4ad8cf481d672c18ea787906a38db7a; output-bytes=11
- [x] G6: Coral has no flower at any end, only tiny ones along it, plus metal pieces
  CHECK: node check.mjs coral
  EXPECT: CORAL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=ddec480ce89a8a9413b18a3664331879836ec4be4e57ca94091566b05a42a3fd; output-bytes=9
- [x] G7: Puff stems are nearly straight and clearly different heights
  CHECK: node check.mjs stems
  EXPECT: STEMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=892734b963667a8f9b15530ee32cd239e3864ec2156ca811cc25e912faabc57f; output-bytes=9
- [x] G8: Liked things are used: the bigger purple iris and wavy veined blooms or the main veined bloom on the right, starbursts high as well as low
  CHECK: node check.mjs liked
  EXPECT: LIKED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=a96329e5c07f5dfe5a7e6b61086954daa2d3d7dac891960c44ed6e236d2276a8; output-bytes=9
- [x] G9: The bottom of the pipe runs straight left with no twist
  CHECK: node check.mjs pipe
  EXPECT: PIPE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/cartoon; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=a3f72cbf99b9511a3f4b4945221b615afa1cde4b1f8e5345938e10d521dbfe74; output-bytes=8
- [x] G10: By eye on each picture: reads as one cartoon drawing with things in front of and behind each other, calm and not crowded
  EVIDENCE: viewed row.png, a.png and b.png on 27 Nov: flat colour with ink lines on every part, cleanly overlapping, far less crowded. Weak spots: A coral can still read as a cactus or fingers, B plates read a little like fans
- [x] G11: By eye next to his Cable flower image: veins are bold and visible on the big blooms and the main veined bloom resembles it
  EVIDENCE: compared b.png with pieces/660C.jpg: the pink and deep red cupped blooms with separate petals, bold vein nets and dark middles resemble it. A and C use the veined purple blooms, which resemble it less than B
