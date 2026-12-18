# Gates: rebus web reference hunt

OWNS: docs/rebus/references-web/**, scripts/rebus/check-refs.mjs

Scope: a ranked source plan (background colour ignored, per his correction 18 Dec), then 30 or more web rebus references deduped by layout move, on a page he can open, committed on a claude/ branch with a draft PR against claude/home-rebus.

- [x] G1: source plan with examples per source and blocked sources sent to Chadwick, and step 2 held for his go
  EVIDENCE: plan reply sent 18 Dec; waiting on his answer before any fan out

- [ ] G2: at least 30 finds recorded
  CHECK: node scripts/rebus/check-refs.mjs count
  EXPECT: REFS CHECK PASSED
  EVIDENCE: pending

- [ ] G3: every find has url, screenshot on disk, move, group, why and source
  CHECK: node scripts/rebus/check-refs.mjs fields
  EXPECT: REFS CHECK PASSED
  EVIDENCE: pending

- [ ] G4: no two finds share a layout move and there are at least 5 move groups
  CHECK: node scripts/rebus/check-refs.mjs moves
  EXPECT: REFS CHECK PASSED
  EVIDENCE: pending

- [ ] G6: no em or en dashes or dash hyphen pairs in the list or page
  CHECK: node scripts/rebus/check-refs.mjs copy
  EXPECT: REFS CHECK PASSED
  EVIDENCE: pending

- [ ] G7: page published as an artifact, and each screenshot checked by eye as a real rebus move (not a blank, a cookie wall or a login page)
  EVIDENCE: pending

- [ ] G8: branch pushed, draft PR open against claude/home-rebus, rebus session sent the link and branch
  EVIDENCE: pending
