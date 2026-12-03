# Gates: layered arrangements with real depth (written before building, from his feedback)

OWNS: scratchpad three3d folder

- [x] G1: Space first. In every version the bloom heads spread front to back at least 3 pipe widths, with some in front of the pipe plane and some behind
  CHECK: node check.mjs depth
  EXPECT: DEPTH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=493603c28c295eb3fdaa03929a2583c3fd6f41d874b2178982f19d67f4d8fdb7; output-bytes=9
- [x] G2: Layering. In every version at least 8 pairs of parts overlap on screen while sitting at clearly different depths
  CHECK: node check.mjs layers
  EXPECT: LAYERS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=c75770bae582f611dc144612f0cd0a1b4c96bca99c40e458eac0257941b6f52b; output-bytes=68
- [x] G3: Stems move. Stems differ between versions, and in each version some travel toward the viewer and some away
  CHECK: node check.mjs stems
  EXPECT: STEMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=892734b963667a8f9b15530ee32cd239e3864ec2156ca811cc25e912faabc57f; output-bytes=9
- [x] G4: The three cable ends at the right opening point three clearly different ways in space, at least one forward and one back
  CHECK: node check.mjs grips
  EXPECT: GRIPS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=43973c48fe278f4ef164e383feca8e9c43205fee8cee359840e2604e5ca84467; output-bytes=9
- [x] G5: Three different coral ideas, none of them the thin stick coral
  CHECK: node check.mjs coral
  EXPECT: CORAL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=ddec480ce89a8a9413b18a3664331879836ec4be4e57ca94091566b05a42a3fd; output-bytes=9
- [x] G6: His standing notes: two big veined blooms, left and right differ, no bloom hangs down, starburst sets are not attached to coral, small single blooms come out of the coral, nothing he tapped No on
  CHECK: node check.mjs notes
  EXPECT: NOTES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=7247b6de5e824d8479a7ff0153a7bef3db6c26e3adee1b7c9e87cc45ca568aab; output-bytes=9
- [x] G7: By eye on each picture: reads as having dimension and not as a blueprint or flat stickers. Things sit clearly in front of and behind each other
  EVIDENCE: viewed a.png, b.png, c.png and row.png on 27 Nov: heads overlap and shade each other, stems and cable ends turn in space, far parts dim. Weak spots: the pipe shape reads flatter than the flowers and its rings look like double hoops
- [x] G8: By eye on each picture: each flower reads as a flower, each coral reads as a body with volume and the three pictures look like three different ideas
  EVIDENCE: viewed the same files: three clearly different corals (candy mounds, wavy plates, lumpy arms with cups) and blooms read as flowers. Weak spots: B plates can read as fins or shells, wire spray reads as thin silver stems

- [x] G9: The depth check can fail: it rejects the same scenes with every part pushed flat
  CHECK: node check.mjs control
  EXPECT: CONTROL_FAILS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/three3d; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=0081174e95403bb072fb6f2f2023c046c2aaeb13074cb7e6843857edeb4bf145; output-bytes=17
