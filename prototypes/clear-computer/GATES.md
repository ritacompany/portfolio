# Gates: the clear computer

OWNS: prototypes/clear-computer/**

- [x] G1: The screen shows the card's own picture in its own green and black, at the laptop's screen shape
  CHECK: "${PYTHON:-python3}" check.py pictures/front.webp
  EXPECT: screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/clear-computer; path=6101102b3491/16 entries; EXPECT=matched; output-sha256=17dd50ac4d58a4b7afbb055743668d7b5f0f6c1ef240d6ceb384657453f4ef1b; output-bytes=130
- [x] G2: Side by side with the photo, the shape, camera angle, clear plastic, keys, colours and studio match by eye
  EVIDENCE: looked at beside the photo again on 28 December after the inside was rebuilt in black, smoked, chrome and clear parts with open space between. Different on purpose: a bigger screen with the card's picture, no side panel, no brand name, a slightly brighter backdrop. Still short of it: the drive on the left of the base is plainer, and the photo has more melted folds where the two halves meet.
- [x] G3: The turning page works: all 144 angles load, dragging, arrows and the angle list turn it, the three backgrounds differ, the screen's green holds and it fits a phone
  CHECK: node turn.cjs
  EXPECT: TURN PROVED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/clear-computer; path=6101102b3491/16 entries; EXPECT=matched; output-sha256=ead32a9bea3a36b072598465b821246a62de3f602ae5c8a69d289d9e1b22fe75; output-bytes=501
- [x] G4: The page passes the standing tool check
  CHECK: node ../../../ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs page/index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/clear-computer; path=6101102b3491/16 entries; EXPECT=matched; output-sha256=b2161d3111ac0709bfdfd6ba6a4b89875d9047d45cabd4adc34c2a5aa50bfbc0; output-bytes=95
