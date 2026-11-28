# Gates: outline 2 reordered to the 28 Nov frame ruling

OWNS: reference/design-system-cs/outline-2/**

Scope: his 28 Nov yes to Marques's shape, logged in his words, and outline 2 reordered to it (agent test and checks first, craft as evidence, tour later), with the handoff updated.

- [x] G1: The ruling is logged, the sections run in the new order, the old part headings are gone and the handoff no longer lists the frame as open; no dashes or Oxford comma pattern in either file (the check fails on the pre ruling versions from git)
  CHECK: node check-outline.mjs
  EXPECT: OUTLINE CHECK PASSED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/outline-2; path=11ae56a5ba0d/16 entries; EXPECT=matched; output-sha256=6f3edf6747ff77d61bfdd18b415a5988f6b78ced35954f878a6fe42f9d16191a; output-bytes=21

- [x] G2: Branch pushed; no PR watch or schedule set
  EVIDENCE: commit 8e62998 pushed to origin/claude/busy-hawking-pf14c4 (draft PR #47 already open); no subscribe or schedule call made
