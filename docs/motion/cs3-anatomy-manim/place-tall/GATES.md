# Gates: taller cards on the filled harness page

His ask, 24 Dec 2026: "i like the older one better but can u add more height to the crds that each thing is sitting on?"
The filled look is the one he picked. The line version in ../place-lines stays as a test.

- [x] T1: all ten rooms draw through their whole move, wide and narrow
  CHECK: node $PLACE/check.mjs rooms
  EXPECT: ROOMS_OK
- [x] T2: the words are unchanged
  CHECK: node $PLACE/check.mjs words
  EXPECT: WORDS_OK
- [x] T3: plays, replays, links and has no sideways scroll at 390, 768, 1024 and 1440
  CHECK: node $PLACE/check.mjs page
  EXPECT: PAGE_OK
- [x] T4: every card reads as a tall block, nothing is cropped at rest and no faded neighbour shows through its sides
  EVIDENCE: overview and all ten rooms viewed wide, five rooms and the page viewed narrow, 24 Dec. Card height 24, was 5.
