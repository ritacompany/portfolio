# Gates: the clear computer

OWNS: prototypes/clear-computer/**

- [x] G1: The screen shows the card's own picture in its own green and black, at the laptop's screen shape
  CHECK: "${PYTHON:-python3}" check.py pictures/front.webp
  EXPECT: screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/clear-computer; path=6246f2f77401/16 entries; EXPECT=matched; output-sha256=17dd50ac4d58a4b7afbb055743668d7b5f0f6c1ef240d6ceb384657453f4ef1b; output-bytes=130
- [x] G2: Side by side with the photo, the shape, camera angle, clear plastic, keys, colours and studio match by eye
  EVIDENCE: looked at beside the photo again on 28 December after the inside was rebuilt in black, smoked, chrome and clear parts with open space between. Different on purpose: a bigger screen with the card's picture, no side panel, no brand name, a slightly brighter backdrop. Still short of it: the drive on the left of the base is plainer, and the photo has more melted folds where the two halves meet.
