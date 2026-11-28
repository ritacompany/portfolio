# Gates: CS3 case study process, built on what worked in CS2

OWNS: reports/cs3-process/**

Scope: answer whether a CS2 process review was ever done, dig into how building CS2 with AI went, and propose the process CS3 is written with, checked and pushed, changing nothing else.

- [ ] G1: the punctuation check catches planted dashes and Oxford commas and passes clean text
  CHECK: node reports/cs3-process/check.mjs control
  EXPECT: CONTROL_OK
  EVIDENCE: pending

- [ ] G2: every deliverable file exists
  CHECK: node reports/cs3-process/check.mjs files
  EXPECT: FILES_OK
  EVIDENCE: pending

- [ ] G3: his first question gets a plain answer tied to the git record
  CHECK: node reports/cs3-process/check.mjs answer
  EXPECT: ANSWER_OK
  EVIDENCE: pending

- [ ] G4: the deep dig rests on his own words, each with a pointer, and covers what worked, what went wrong, why and the evidence limits
  CHECK: node reports/cs3-process/check.mjs his-words
  EXPECT: HIS_WORDS_OK
  EVIDENCE: pending

- [ ] G5: the process covers choosing, drafting, showing, judging and settling, the roles, the existing material and the first session
  CHECK: node reports/cs3-process/check.mjs process
  EXPECT: PROCESS_OK
  EVIDENCE: pending

- [ ] G6: nothing outside the new folder changed (no hook, CLAUDE.md line or process file)
  CHECK: node reports/cs3-process/check.mjs scope
  EXPECT: SCOPE_OK
  EVIDENCE: pending

- [ ] G7: an independent agent checked the load bearing claims and every miss is fixed
  CHECK: node reports/cs3-process/check.mjs claims
  EXPECT: CLAIMS_OK
  EVIDENCE: pending

- [ ] G8: the humanizer full pass (draft, audit, final) ran on the process document
  CHECK: node reports/cs3-process/check.mjs humanizer
  EXPECT: HUMANIZER_OK
  EVIDENCE: pending

- [ ] G9: no dashes or Oxford commas in any deliverable
  CHECK: node reports/cs3-process/check.mjs punct
  EXPECT: PUNCT_OK
  EVIDENCE: pending

- [ ] G10: every sentence of his ask maps to where it is met
  CHECK: node reports/cs3-process/check.mjs ask
  EXPECT: ASK_OK
  EVIDENCE: pending

- [ ] G11: the branch is pushed
  CHECK: node reports/cs3-process/check.mjs pushed
  EXPECT: PUSHED_OK
  EVIDENCE: pending

- [ ] G12: the process reads as a way of building a case study with him, not a to do list for the design system work (judged by rereading against his correction of 28 Nov)
  EVIDENCE: pending
