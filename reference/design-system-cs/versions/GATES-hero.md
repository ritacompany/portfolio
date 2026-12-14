# Gates: hero block, round 1

OWNS: reference/design-system-cs/versions/**, reference/design-system-cs/reader-check/hero-r1/**, reference/design-system-cs/draft/HANDOFF.md

Scope: the hero block run through the case-study-canvas skill: points, versions A B C beside an empty Master, checks, pushed.

- [x] G1: Points A to E saved before any version, each with its decision, what was weighed and its source; three versions each with a Covers line naming every point.
  CHECK: node reference/design-system-cs/versions/check-hero.mjs points
  EXPECT: HERO-PASS
  EVIDENCE: HERO-PASS, 14 Dec
- [ ] G2: Reader check, three Sonnet runs on the current text, every version PASS.
  CHECK: node reference/design-system-cs/versions/check-hero.mjs reader
  EXPECT: HERO-PASS
  EVIDENCE: pending. First draft failed 3 of 3 (r1/); fixed text not yet rechecked (six sub agent turn limit).
- [x] G3: Canvas holds only the Master (empty black page) and Hero · A, B, C to its left; the three old structures removed. Canvas guard and copy guard passed on publish.
  EVIDENCE: publish of 14 Dec accepted by the guard; canvas files now Main, hero-a, hero-b, hero-c and the index.
- [x] G4: Round committed and pushed to claude/busy-hawking-pf14c4; HANDOFF names the round and the next action.
  EVIDENCE: commit below, pushed 14 Dec
