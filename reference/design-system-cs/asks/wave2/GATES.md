# Gates: stage 2 (tools and ledgers) and stage 3 (wave 2 structures), 2 Dec

From `../wave1/RUN-LOOP.md` stages 2 and 3, approved at checkpoint 1 (`../APPROVED.md` A3). Run from
`reference/design-system-cs/asks`.

- [ ] G1 Every check mode has caught its planted mistakes and passed a clean copy.
  CHECK: node loop/check.mjs --selftest
  EXPECT: SELFTEST OK
- [ ] G2 His 1 Dec notes are held sentence by sentence in their own ledger.
  CHECK: node /home/user/mondai/ops/asks/check.mjs reference/design-system-cs/asks/STANDING-1DEC.md (from the repo root)
  EXPECT: ASKS OK
- [ ] G3 His later messages and his note before 2 Dec are held sentence by sentence.
  CHECK: node /home/user/mondai/ops/asks/check.mjs reference/design-system-cs/asks/STANDING-LATER.md (from the repo root)
  EXPECT: ASKS OK
- [ ] G4 His checkpoint 1 notes are held sentence by sentence.
  CHECK: node /home/user/mondai/ops/asks/check.mjs reference/design-system-cs/asks/STANDING-CP1.md (from the repo root)
  EXPECT: ASKS OK
- [ ] G5 Each reworked structure is a whole page, carries problems through it, has no verdict spine, no chat quote and no layout field.
  CHECK: node loop/check.mjs structures wave2/structure-a.md wave2/structure-b.md wave2/structure-c.md
  EXPECT: STRUCTURES OK
- [ ] G6 The frozen title and core idea are byte for byte where they were.
  CHECK: node loop/check.mjs frozen
  EXPECT: FROZEN OK
- [ ] G7 The canvas copy passes the copy check (dashes, Oxford commas, quotes, AI vocabulary).
  CHECK: node ../../cs2/check-copy.mjs wave2/canvas-copy.txt --fragments
  EXPECT: CS2COPY_PASS
- [ ] G8 A fresh Opus judge that wrote none of it reads all three against every ledger row and element and says ready.
  CHECK: node loop/check.mjs judge wave2/JUDGE-2.md
  EXPECT: JUDGE OK
- [ ] G9 The canvas guard from main passes on the publish input, checked by hand before publishing (manual: the lead pipes the publish input into the guard and records the exit code).

## Evidence, 3 Dec (lead)

- G1 SELFTEST OK (structures 44 of 44, page 14 of 14, frozen 10 of 10, marks 9 of 9, judge 8 of 8 planted caught).
- G2 to G4 ASKS OK on STANDING-1DEC (D1 to D22), STANDING-LATER (L1 to L13), STANDING-CP1 (C1 to C6); all rows open, since no asks-judge verdict was recorded.
- G5 STRUCTURES OK and G6 FROZEN OK, rerun by the lead after the round 3 fact fixes.
- G7 CS2COPY_PASS on all 81 page copy lines with --fragments, as RUN-LOOP names it.
- G8 UNMET as written: JUDGE-2 and JUDGE-2-round2 both said not ready, so `check.mjs judge` fails both. Round 2 found only fact fixes of a clause each (no element lost); this is the cap in RUN-LOOP (two failed judge rounds on A and B), so it goes to him in one line at checkpoint 2 with our pick. The lead made the named clause fixes without a redraft and a fresh checker found every fix met (FIX-CHECK-2.md, ALL MET).
- G9 the guard from main exited 0 on the publish input; published as canvas version 30.
