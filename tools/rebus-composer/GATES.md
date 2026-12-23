# Gates: rebus composer

OWNS: tools/rebus-composer/**, docs/rebus/canvas/project/**

Scope: a free transform tool for the rebus boards that meets every row of ASKS.md, checked in a real browser and published as one page.

- [x] G1: every canvas board, and 58 with one tag per line, opens in the tool looking the way it does at its source (A1, A24)
  CHECK: node check/fidelity.mjs
  EXPECT: fidelity ok: 57 boards
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=6400672f92fe/16 entries; EXPECT=matched; output-sha256=199c2517d8fb50031adc79bb744977c742fd6ee50870c0b4eaedcd9cee432f5e; output-bytes=286

- [x] G2: every ask A2 to A30 works by hand in a browser, one test each (test names G2 to G27 in check/asks.mjs)
  CHECK: node check/asks.mjs
  EXPECT: asks ok: 25 of 25
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=6400672f92fe/16 entries; EXPECT=matched; output-sha256=57cad47a03367162cd90bb06a567065e299e3478a8f3674fbe0ab06bfaf886e7; output-bytes=260

- [x] G3: the tests can fail: one planted mistake per test, all noticed (A20)
  CHECK: node check/asks.mjs --plant
  EXPECT: plants ok: all 25 planted mistakes were caught
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=6400672f92fe/16 entries; EXPECT=matched; output-sha256=e283f68339d4db45236ba546e0863f12c858c43499e6c83035be32fb66867fd1; output-bytes=1645

- [x] G4: looked at by eye at phone, tablet, laptop and wide widths, with words, a picture and a loose piece selected
  EVIDENCE: looked at 51, 52b and 58 at 390, 820, 1100, 1440 and 2200 wide, whole board, a cutout and a loose piece selected, all six interactions in full screen

- [x] G5: published as a private page that saves to his account, with the tool defaults checker passing on the same file (A19)
  EVIDENCE: version 1797993227-d989 of the private page is this build; tool-check passed on the same file

- [x] G6: the tool still opens his saved boards from the account copy, unchanged, and the three new boards sit beside them (A24)
  EVIDENCE: node check/saved.mjs on the account copy read 23 Dec: 6 boards, 42 versions unchanged; 51, 52b and 58 listed first
