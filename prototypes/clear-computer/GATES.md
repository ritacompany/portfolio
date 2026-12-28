# Gates: the clear computer

OWNS: prototypes/clear-computer/**

- [x] G1: The screen shows the card's own picture in its own green and black, at the laptop's screen shape
  CHECK: "${PYTHON:-python3}" check.py pictures/front.webp
  EXPECT: screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/clear-computer; path=b409c2f580e3/16 entries; EXPECT=matched; output-sha256=98aacf93c6de8668a8c60fcdd2d532a1a94fdb1d73c8fde80d5b05975c276d25; output-bytes=130
- [x] G2: Side by side with the photo, the shape, camera angle, clear plastic, keys, control panel and studio match by eye
  EVIDENCE: looked at beside the photo, 28 December. Shape, angle, keys, panel, plastic and studio match. Different on purpose: screen shape and picture, wider monitor, no brand name. Still short of it: the photo's parts are denser and its plastic has more melted ripples.
