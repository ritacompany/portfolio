# Gates: the harness as a place, drawn in lines

His ask, 24 Dec 2026: "try one more version that uses lines more than color to define shape ... less gray ... a bit more mondai in that way".
Same rooms, motion and words as the filled version at claude/cs3-anatomy-manim-examples, commit 1fdd41c6. Only the drawing changes.

- [x] L1: all ten rooms draw through their whole move, wide and narrow, and the page plays, replays and links at 390, 768, 1024 and 1440
  CHECK: node check.mjs
  EXPECT: LINES_OK
  EVIDENCE: LINES_OK, 24 Dec. Runs the filled version's own rooms and page checks on this page, plus the switch at three widths.
- [x] L2: in the line look no solid shape is filled with a grey: every fill is black, green, or one of the two signal colours
  CHECK: node check.mjs fills
  EXPECT: FILLS_OK
  EVIDENCE: FILLS_OK on 7476 shapes; the same scan finds greys in the filled look, so it can fail.
- [x] L3: every room looked at in its object, turning and flat states, wide and narrow, with edges readable and nothing see through that should not be
  EVIDENCE: all ten objects and all ten flat pictures viewed wide; ten objects and nine flat pictures viewed narrow; turning states for six rooms. Fixed: tick over the card lines, faint flat lines, green hatching on rooms at rest. Not played on a real phone.
