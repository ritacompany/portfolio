# Gates: already built, round 1

OWNS: reference/design-system-cs/**

Scope: three versions of the new section between "The system I designed" and "Setting it up", built on a passing tactics walk and sourced points, checked, on the canvas left of the Master with notes, recorded and pushed.

- [ ] G1: the tactics walk for the section and its headline passes the tactics checker
  CHECK: node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-already-built.md
  EXPECT: TACTICS OK
  EVIDENCE: pending

- [ ] G2: the round's copy passes the copy check
  CHECK: node reference/cs2/check-copy.mjs reference/design-system-cs/reader-check/built-r1/copy-check.md
  EXPECT: CS2COPY_PASS
  EVIDENCE: pending

- [ ] G3: every point carries a source and a mark, and every version has a Covers line naming all five points
  EVIDENCE: pending

- [ ] G4: the reader check ran three Sonnet runs, aggregated, and every flag given by two runs is fixed or recorded
  EVIDENCE: pending

- [ ] G5: the canvas holds the Master unchanged plus "Already built" A, B and C to its left, with a title note, a note above each version and one above the Master, and the canvas guard passed on publish
  EVIDENCE: pending

- [ ] G6: his ask is written into A4 in his words, and the round is committed and pushed
  CHECK: node -e "const t=require('fs').readFileSync('reference/design-system-cs/asks/APPROVED.md','utf8');if(!t.includes('even though it wasn')) process.exit(1);console.log('A4_OK')"
  EXPECT: A4_OK
  EVIDENCE: pending
