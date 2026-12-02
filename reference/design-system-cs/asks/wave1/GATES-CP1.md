# Gates: core idea revised from his checkpoint 1 notes (2 Dec)

His notes: `../source/2026-12-02-checkpoint1-notes.md`.

- [ ] G1 CORE-2 passes its check after the revision.
  CHECK: node check.mjs core
  EXPECT: CORE_OK
- [ ] G2 "AI product" is gone from the why (his note: confusing, not the subject).
  CHECK: node -e "const t=require('fs').readFileSync('CORE-2.md','utf8').split('## Asks covered')[0];process.exit(/AI product/i.test(t)?1:0)" && echo NO_AI_PRODUCT
  EXPECT: NO_AI_PRODUCT
- [ ] G3 Lack of people is not a driver; the driver is a startup using the resources it has and building its own system (manual: the judge reads it against his words).
- [ ] G4 Tight timeline is not a main point and nothing implies the team worked too slowly; "this was the time to do it" is carried (manual: the judge).
- [ ] G5 A fresh judge that did not write the revision reads it against his notes and writes JUDGE-CP1.md ending "## Verdict" with ready or not.
  CHECK: node -e "const t=require('fs').readFileSync('JUDGE-CP1.md','utf8');process.exit(/## Verdict[\s\S]*\bready\b/i.test(t)?0:1)" && echo JUDGED
  EXPECT: JUDGED
