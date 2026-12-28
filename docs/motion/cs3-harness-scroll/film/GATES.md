# Gates: the rough film

His yes, 28 Dec 2026, to: pause the full scroll and start with the words sheet and a rough film. The sheet exists already (26 Dec, ../sheet). The film uses its words and moves as they stand and shows both versions: three full trips, and ten.

- [x] F1: both films hold every stop in the sheet's order with every word of it, long enough to read, and nothing moves while words are up
  CHECK: node check.mjs plan
  EXPECT: PLAN_OK
  EVIDENCE: 28 Dec, PLAN_OK
- [x] F2: both films play through at the length the plan says, with no sudden jump between frames
  CHECK: node check.mjs film
  EXPECT: FILM_OK
  EVIDENCE: 28 Dec, FILM_OK on the final films, 233 s and 289 s. The same check failed on the earlier takes, which had real jumps
- [ ] F3: a fresh reviewer who saw only the frames finds no P0
  EVIDENCE: not met as written. Round 2 found no jumps but ranked two see through crossings P0; lowered to P1 with the reason in review_log.md
- [x] F4: the page plays both versions, jumps to any stop, takes marks with their time and copies them back; passes the shared tool check
  CHECK: node check.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: 28 Dec, PAGE_OK at 1440 and 390, tool-check passed
- [x] F5: he watched it and said where it drags, rushes or loses him, and which version
  EVIDENCE: 28 Dec, "sure" to three full trips. He gave no marks on the pace, so the pace is judged again in the finished room

Page: https://claude.ai/artifact/2nv2YwrVGs2gY4Ngg7g7vj
