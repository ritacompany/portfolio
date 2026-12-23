# Gates: rebus review

Scope: one private page where each rebus board's versions and interactions are compared and decided before the two tools are combined.

- [x] G1: every decision works in a browser: all versions show side by side, a pick, a borrow, a note and an interaction pick save, survive a reload and come out in the send back text, and each live interaction runs
  CHECK: node check.mjs
  EXPECT: review ok: 11 of 11 decisions
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-review; path=6400672f92fe/16 entries; EXPECT=matched; output-sha256=3f71826d48197568bd4da8ee035c03fb62790d16de9c587e5c2d0bba0ff116c6; output-bytes=30

- [x] G2: the check can fail: planted mistakes are caught
  CHECK: node check.mjs --plant
  EXPECT: plants ok: 5 of 5 caught
  CWD: .
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/rebus-review; path=6400672f92fe/16 entries; EXPECT=matched; output-sha256=1597150d5011ec8d5b180904b175b2d9217b18d9879f549dede338f98a50323d; output-bytes=237

- [x] G3: the tool defaults checker passes and the page was looked at on phone, tablet, laptop and wide screens
  EVIDENCE: tool-check passed on the built file. Screenshots looked at 23 Dec at 390, 820, 1100, 1440 and 2200 wide, both steps. Found and fixed: a long name pushed one version out of line, the interaction controls took three rows, and the light copy of 52b had no picture.
