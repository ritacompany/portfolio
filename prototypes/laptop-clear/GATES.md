# Gates: the laptop in clear acrylic

OWNS: prototypes/laptop-clear/**

Scope: Chadwick's laptop as a see-through object with its parts showing, from their photo, plus a straight answer on how to combine Blender and AI for it.

- [x] G1: The screen in both pictures is the card's own picture, in place and in colour
  CHECK: "${PYTHON:-python3}" check.py pictures/clear-studio.webp pictures/clear-dark.webp
  EXPECT: screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-clear; path=0b58e245006a/16 entries; EXPECT=matched; output-sha256=99691b81125948efd1f5e3a2b9003f91e5d1d86c7b7acecc3853816a76833286; output-bytes=250

- [x] G2: Looked at large by eye: it reads as clear plastic with real parts inside, the letters are right and nothing is broken
  EVIDENCE: looked at large and close in, on grey and black, 28 December. The first version was thrown out for toy proportions.
