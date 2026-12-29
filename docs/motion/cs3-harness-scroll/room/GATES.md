# Gates: one finished room you can scroll

His "sure", 28 Dec 2026, to taking the three trip version into the finished room. Loop engineering, in full colour, with the slide in from Reliability and out to Context engineering. He tunes it; nothing is copied to the other rooms before his yes.
Standing from before: desktop first, his smooth scroll, the drawing moves only when the page does, no word over the drawing, nothing moves under words, words are the canvas's own, only the controls that matter for one room.

- [x] R1: the drawing moves only with the scroll, the same place always shows the same picture, no lurch at a steady scroll, and nothing moves while words are fully up
  CHECK: node check.mjs move
  EXPECT: MOVE_OK
  EVIDENCE: 28 Dec, MOVE_OK
- [x] R2: every word of the room is there, word for word, clear of the drawing at 1280, 1440 and 1920, and each hold is longer the more there is to read
  CHECK: node check.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: 28 Dec, WORDS_OK
- [x] R3: every slider changes what he sees or feels, survives a reload, resets and copies back; the panel hides; reduced motion shows each stop at rest
  CHECK: node check.mjs tune
  EXPECT: TUNE_OK
  EVIDENCE: 28 Dec, TUNE_OK
- [x] R4: his tool rules
  CHECK: node check.mjs rules
  EXPECT: RULES_OK
  EVIDENCE: 28 Dec, RULES_OK. The shared check reads names on the drawing before scaling; on screen the smallest is 12.8 px at 1440
- [ ] R5: filmed from a real wheel scroll, looked at, and a fresh reviewer finds no P0
  EVIDENCE: three rounds. The last found one P0, fixed after it and checked in stills by the lead, so no fresh reviewer has passed the final version
- [ ] R6: he scrolled it, tuned it and said it feels right
  EVIDENCE: he scrolled it on 28 Dec and said "kind of": the whole board was missing from it. Answered by the three versions in `../board/`

Page: https://claude.ai/artifact/DgkzcMoBvMGEL4veuQaF7P
The drawing kit comes from the built harness page (https://claude.ai/artifact/QPKeds2rTjRV1TSYJs6r1Y): save its index.html and pass it to build.mjs.
