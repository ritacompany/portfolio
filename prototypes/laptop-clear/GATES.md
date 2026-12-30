# Gates: the laptop in clear acrylic

OWNS: prototypes/laptop-clear/**

Scope: Chadwick's laptop as a see-through object with its parts showing, from their photo, plus a straight answer on how to combine Blender and AI for it.

- [x] G1: The screen in both pictures is the card's own picture, in place and in colour
  CHECK: "${PYTHON:-python3}" check.py pictures/clear-studio.webp pictures/clear-dark.webp
  EXPECT: screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-clear; path=0b58e245006a/16 entries; EXPECT=matched; output-sha256=99691b81125948efd1f5e3a2b9003f91e5d1d86c7b7acecc3853816a76833286; output-bytes=250

- [x] G2: Looked at large by eye: it reads as clear plastic with real parts inside, the letters are right and nothing is broken
  EVIDENCE: looked at large and close in, on grey and black, 28 December. The first version was thrown out for toy proportions.

- [x] G3: The live 3D page works: seven different materials, the case changes with the background, the screen never does, turning, the lid, the parts and likes work, and it fits a phone
  CHECK: node live.cjs
  EXPECT: LIVE PAGE PROVED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-clear; path=0b58e245006a/16 entries; EXPECT=matched; output-sha256=88512466b2099f6073a44e6b47daf02143804b22aa8d54caa4b4e6d1aa5d267d; output-bytes=913

- [x] G4: The page passes the standing tool check
  CHECK: node ../../../ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs page/index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-clear; path=0b58e245006a/16 entries; EXPECT=matched; output-sha256=d2e264be695349117cb09c41bd91c05aa01319cbde5d58d2a3be538c08e5abd2; output-bytes=93

- [x] G5: Looked at every material by eye on black and on white, close in and from behind: it reads as the saved material, the letters are right and nothing is broken
  EVIDENCE: looked at all seven on both, 28 December, and at four other angles. Fixed on the way: the lid opening backwards, a grey veil over the glass on black, half filled R, B and P, invisible bubbles.
