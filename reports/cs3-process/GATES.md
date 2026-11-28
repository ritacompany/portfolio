# Gates: CS3 case study process, built on what worked in CS2

OWNS: reports/cs3-process/**

Scope: answer whether a CS2 process review was ever done, dig into how building CS2 with AI went and propose the process CS3 is written with, checked and pushed, changing nothing else.

- [x] G1: the punctuation check catches planted dashes and Oxford commas and passes clean text
  CHECK: node reports/cs3-process/check.mjs control
  EXPECT: CONTROL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=a3edbeefa2baf0b31bb3f3bac43864166ac6f2c1e4e7eeb93bb883ab9091ff2b; output-bytes=11

- [x] G2: every deliverable file exists
  CHECK: node reports/cs3-process/check.mjs files
  EXPECT: FILES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=192dc14e4c404a7a0b383894be0e00edfa11032b7c2b6385c93ad34ab93cad77; output-bytes=9

- [x] G3: his first question gets a plain answer tied to the git record
  CHECK: node reports/cs3-process/check.mjs answer
  EXPECT: ANSWER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=1566499d97cff60430a92c20e9ec59823649a59829bf6a7a71c8bcde8b5b56ca; output-bytes=10

- [x] G4: the deep dig rests on his own words, each with a pointer. It covers what worked, what went wrong, why and the evidence limits
  CHECK: node reports/cs3-process/check.mjs his-words
  EXPECT: HIS_WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=d9c166db4e5251caaa49f16a6d308019b185936a4ed64e5f0435c8c50ffeaccd; output-bytes=16

- [x] G5: the process covers choosing, drafting, showing, judging and settling, the roles, the existing material and the first session
  CHECK: node reports/cs3-process/check.mjs process
  EXPECT: PROCESS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=935d1bd8d46a65758a898145c0ff93c3efd773e033c22962dba438a67e5f49a3; output-bytes=11

- [x] G6: nothing outside the new folder changed (no hook, CLAUDE.md line or process file)
  CHECK: node reports/cs3-process/check.mjs scope
  EXPECT: SCOPE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=a093868fca5a7f021676858c5f41775f6963a6641532e37947ceff6418ad1223; output-bytes=11

- [x] G7: an independent agent checked the load bearing claims and every miss is fixed
  CHECK: node reports/cs3-process/check.mjs claims
  EXPECT: CLAIMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=00ad0879e8d35e6f90e8b3c594e5de0db597dd7b696dd211bf95bc078cb25aee; output-bytes=13

- [x] G8: the humanizer full pass (draft, audit, final) ran on the process document
  CHECK: node reports/cs3-process/check.mjs humanizer
  EXPECT: HUMANIZER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=806d21e7ddf96b5fe2a855160e8d3b404f19af5f8a6b049bc4c057d0a6a19267; output-bytes=13

- [x] G9: no dashes or Oxford commas in any deliverable
  CHECK: node reports/cs3-process/check.mjs punct
  EXPECT: PUNCT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=ad15810a9b86a4bedb6baf443f984f658a2b4fde83b72053957ef60d205ae3fb; output-bytes=9

- [x] G10: every sentence of his ask maps to where it is met
  CHECK: node reports/cs3-process/check.mjs ask
  EXPECT: ASK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=49e4f50d8cf68817fb5aadca4c6214e74a7266e003d79dcbcb153f65c710e9ea; output-bytes=10

- [x] G11: the branch is pushed
  CHECK: node reports/cs3-process/check.mjs pushed
  EXPECT: PUSHED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f074f059db7f/16 entries; EXPECT=matched; output-sha256=e495d43a6efbc67041a8c877da1066334801d1f74ebf999085b82e6be0d3bd52; output-bytes=10

- [x] G12: the process reads as a way of building a case study with him, not a to do list for the design system work (judged by rereading against his correction of 28 Nov)
  EVIDENCE: manual 28 Nov, reread PROCESS.md against his correction: steps, roles, showing and settling are about how the case study is built with him; design system content appears only in the inputs table and first session list
