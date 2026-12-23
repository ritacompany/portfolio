# Gates: rebus composer

OWNS: tools/rebus-composer/**, docs/rebus/canvas/project/**

Scope: a free transform tool for the rebus boards that meets every row of ASKS.md, checked in a real browser and published as one page.

- [x] G1: every canvas board, and 58 with one tag per line, opens in the tool looking the way it does at its source (A1, A24)
  CHECK: node check/fidelity.mjs
  EXPECT: fidelity ok: 57 boards
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=b325d347a453/16 entries; EXPECT=matched; output-sha256=199c2517d8fb50031adc79bb744977c742fd6ee50870c0b4eaedcd9cee432f5e; output-bytes=286

- [x] G2: every ask A2 to A35 works by hand in a browser, one test each (test names G2 to G30 in check/asks.mjs)
  CHECK: node check/asks.mjs
  EXPECT: asks ok: 28 of 28
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=b325d347a453/16 entries; EXPECT=matched; output-sha256=da829a516ef9f3d433e7d820292a7f542a999199d955eb2f531e34c5dbd8632c; output-bytes=290

- [x] G3: the tests can fail: one planted mistake per test, all noticed (A20)
  CHECK: node check/asks.mjs --plant
  EXPECT: plants ok: all 28 planted mistakes were caught
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=b325d347a453/16 entries; EXPECT=matched; output-sha256=c3592c830789dc4365080351b77d108d4d079620ec3e11b24b680ae10dce34a3; output-bytes=2069

- [x] G4: looked at by eye at phone, tablet, laptop and wide widths, with words, a picture and a loose piece selected
  EVIDENCE: looked at 51, 52b and 58 at 390, 820, 1100, 1440 and 2200 wide, whole board, a cutout and a loose piece selected, all six interactions in full screen

- [x] G5: published as a private page that saves to his account, with the tool defaults checker passing on the same file (A19)
  EVIDENCE: version 1797996959-3c1e of the private page is this build; tool-check passed on the same file

- [x] G6: the tool still opens his saved boards from the account copy, unchanged, and the three new boards sit beside them (A24)
  EVIDENCE: node check/saved.mjs on the account copy read 23 Dec: 8 boards, 56 versions unchanged, his 51 among them; 51, 52b and 58 listed first
