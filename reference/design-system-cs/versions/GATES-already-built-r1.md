# Gates: already built, round 1

OWNS: reference/design-system-cs/**

Scope: three versions of the new section between "The system I designed" and "Setting it up", built on a passing tactics walk and sourced points, checked, on the canvas left of the Master with notes, recorded and pushed.

- [x] G1: the tactics walk for the section and its headline passes the tactics checker
  CHECK: node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-already-built.md
  EXPECT: TACTICS OK
  EVIDENCE: TACTICS OK, node docs/tactics/tactics.mjs check, 19 Dec

- [x] G2: the round's copy passes the copy check
  CHECK: node reference/cs2/check-copy.mjs reference/design-system-cs/reader-check/built-r1/copy-check.md
  EXPECT: CS2COPY_PASS
  EVIDENCE: CS2COPY_PASS on reader-check/built-r1/copy-check.md after the fixes, 19 Dec

- [x] G3: every point carries a source and a mark, and every version has a Covers line naming all five points
  EVIDENCE: versions/already-built.md: P1 to P5 each with a mark and source; A, B and C each list Covers: P1, P2, P3, P4, P5

- [x] G4: the reader check ran three Sonnet runs, aggregated, and every flag given by two runs is fixed or recorded
  EVIDENCE: reader-check/built-r1/run1 to run3 and aggregate.txt; flags from two runs fixed or recorded in versions/already-built.md (Q1 recorded as structural)

- [x] G5: the canvas holds the Master unchanged plus "Already built" A, B and C to its left, with a title note, a note above each version and one above the Master, and the canvas guard passed on publish
  EVIDENCE: canvas version 1797657000-dc89: Master unchanged, built-a, b and c at y 2440 with title, version and Master notes; guard passed on publish

- [x] G6: his ask is written into A4 in his words, and the round is committed and pushed
  CHECK: node -e "const t=require('fs').readFileSync('reference/design-system-cs/asks/APPROVED.md','utf8');if(!t.includes('even though it wasn')) process.exit(1);console.log('A4_OK')"
  EXPECT: A4_OK
  EVIDENCE: A4_OK; commits 54bab96 and 45eb11b pushed to claude/busy-hawking-pf14c4
