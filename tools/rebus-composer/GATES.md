# Gates: rebus composer

OWNS: tools/rebus-composer/**, docs/rebus/canvas/project/**

Scope: a free transform tool for the rebus boards that meets every row of ASKS.md, checked in a real browser and published as one page.

- [x] G1: every canvas board opens in the tool looking the way it does on the canvas (A1)
  CHECK: node check/fidelity.mjs
  EXPECT: fidelity ok: 56 boards
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=f4e71b569d8f/16 entries; EXPECT=matched; output-sha256=86d9949dd665e520309c1e3030283b6072741f4815e3abb6eae866dd0995a3b9; output-bytes=285

- [x] G2: every ask A2 to A23 works by hand in a browser, one test each (test names G2 to G22 in check/asks.mjs)
  CHECK: node check/asks.mjs
  EXPECT: asks ok: 20 of 20
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=f4e71b569d8f/16 entries; EXPECT=matched; output-sha256=841ce5c84a53f103a512955d6b4500b0e7816c580052e0dfbb4aa1548a5628ab; output-bytes=210

- [x] G3: the tests can fail: one planted mistake per test, all noticed (A20)
  CHECK: node check/asks.mjs --plant
  EXPECT: plants ok: all 20 planted mistakes were caught
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-composer; path=f4e71b569d8f/16 entries; EXPECT=matched; output-sha256=9072513e578bfcd386b13fbc97553a34bbae6c432215c334204fe5785960b824; output-bytes=1354

- [x] G4: looked at by eye at phone, tablet, laptop and wide widths, with words, a picture and a loose piece selected
  EVIDENCE: screenshots looked at 22 Dec at 390, 820, 1100, 1440 and 2200 wide, with a word, an uploaded picture and a loose word selected, plus the tablet and phone takes of 51, 52, 52b, 58 and 58.5. Found and fixed: top bar buttons overlapping at 1100, the board number running into its name at 2200, 53 chips on 52b.

- [x] G5: published as a private page that saves to his account, with the tool defaults checker passing on the same file (A19)
  EVIDENCE: https://claude.ai/artifact/JfbJUbRAUQtdgmkmwFF92G is private with db and assets declared; the database answers and is empty; tool-check passed on the same file. Saving was tested against a stand-in for the account database (test G19), not in his signed in browser.
