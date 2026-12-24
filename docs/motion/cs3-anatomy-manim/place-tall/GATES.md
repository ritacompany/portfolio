# Gates: taller cards on the filled harness page

His ask, 24 Dec 2026: "i like the older one better but can u add more height to the crds that each thing is sitting on?"
The filled look is the one he picked. The line version in ../place-lines stays as a test.

Then, the same day: "the titles here should be the original we can give the nicknames for clarity in their individual sections".

- [x] T1: all ten rooms draw through their whole move, wide and narrow
  CHECK: node $PLACE/check.mjs rooms
  EXPECT: ROOMS_OK
  EVIDENCE: ROOMS_OK on the final build, 24 Dec.
- [x] T2: plays, replays, links and has no sideways scroll at 390, 768, 1024 and 1440
  CHECK: node $PLACE/check.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: PAGE_OK on the final build, 24 Dec.
- [x] T3: the ten cards and the menu carry the canvas's original names and no nickname, each section shows its original name with its nickname, every other word is unchanged and no card title runs off its card
  CHECK: node check.mjs
  EXPECT: NAMES_OK
  EVIDENCE: NAMES_OK on the final build, 24 Dec.
- [x] T4: every card reads as a tall block, nothing is cropped at rest, no title sits under or over an object and no faded neighbour shows through its sides
  EVIDENCE: the overview wide, tablet and phone, all ten rooms wide and four on a phone, and three section headings looked at. Card height 24, was 5. Memory architecture moved to the back of its card, where the music stands no longer cover it. Not played on a real phone.
