# Gates: rebus web reference hunt

OWNS: docs/rebus/references-web/**, scripts/rebus/check-refs.mjs

Scope: a ranked source plan (background colour ignored, per his correction 18 Dec), then 30 or more web rebus references deduped by layout move, on a page he can open, committed on a claude/ branch with a draft PR against claude/home-rebus.

- [x] G1: source plan with examples per source and blocked sources sent to Chadwick, and step 2 held for his go
  EVIDENCE: plan reply sent 18 Dec; waiting on his answer before any fan out

- [ ] G2: at least 30 finds recorded
  CHECK: node scripts/rebus/check-refs.mjs count
  EXPECT: REFS CHECK PASSED
  EVIDENCE: run by hand 18 Dec, count ok: 49; the unlazy approval run was not used

- [x] G3: every find has url, screenshot on disk, move, group, why and source
  CHECK: node scripts/rebus/check-refs.mjs fields
  EXPECT: REFS CHECK PASSED
  EVIDENCE: run by hand 18 Dec, fields ok, 12 finds after the cut; the unlazy approval run was not used

- [ ] G4: no two finds share a layout move and there are at least 5 move groups
  CHECK: node scripts/rebus/check-refs.mjs moves
  EXPECT: REFS CHECK PASSED
  EVIDENCE: run by hand 18 Dec, 49 distinct moves, 11 groups; the unlazy approval run was not used

- [x] G6: no em or en dashes or dash hyphen pairs in the list or page
  CHECK: node scripts/rebus/check-refs.mjs copy
  EXPECT: REFS CHECK PASSED
  EVIDENCE: run by hand 18 Dec, copy ok on finds.json and index.html; the unlazy approval run was not used

- [x] G7: page published as an artifact, and each screenshot checked by eye as a real rebus move (not a blank, a cookie wall or a login page)
  EVIDENCE: review page version 2 at claude.ai/artifact/XzDHT6WXLVyFkRpgSYkA5f; 12 shots checked by eye against the strict rebus test in fixes/2026-12-18-rebus-web-refs-were-heroes.md

- [ ] G8: branch pushed, draft PR open against claude/home-rebus, rebus session sent the link and branch
  EVIDENCE: branch and draft PR #120 done; message to the rebus session held until Chadwick returns his review (his ask, 18 Dec), then only the ones he marks as usable

ABANDON: G2 he rejected the first 49 as hero sections (18 Dec); under the strict rebus test only 12 pass from every reachable source, and padding to 30 is the failure he flagged
ABANDON: G4 the 12 true rebuses fall into 4 move groups; the five group floor was set for the old, loose definition
