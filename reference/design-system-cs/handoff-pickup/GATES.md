# Gates: CS3 pickup, knowing where the case study stands (22 Dec 2026)

OWNS: reference/design-system-cs/handoff-pickup/**

Scope: prove the current state of CS3 and the chain behind every decision, from Chadwick's own words, git and the live canvas, before anything on the canvas, in the copy or in the rules changes. All checks run from this folder.

- [x] G1: every Chadwick message in the sources is in the message index, none skipped, numbered in time order
  CHECK: node index.mjs check
  EXPECT: INDEX_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=269fd2e30829ca030c0a6e799e1f375640b24c857caa070156af8bb8e32eeef8; output-bytes=48

- [x] G2: every ledger row has a message id, its quotes are verbatim in Chadwick's words, and no row is called current while a later message on its topic is missing from it
  CHECK: node check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=b8d61acd91303f2b0b3fdddbf5cce1ff23db995e9076622eb1a7374641b070e8; output-bytes=32

- [x] G3: the ledger check itself catches planted mistakes (missing id, altered quote, hidden later message, dropped index entry, wrong quiz answer)
  CHECK: node plant-tests.mjs
  EXPECT: PLANTS_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=3108b4d3a1cf240332dda4cfdb6a7788c0e96e1912dada4b0149d0a4436ab59d; output-bytes=39

- [x] G4: the supersession sweep names its search terms for every row, and a separate agent given only the index and the ledger found nothing left unanswered
  CHECK: node check-sweep.mjs
  EXPECT: SWEEP_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=c6b6548f3ab9c4bbb230b458577142570ad38aaff310513e1dc8d74aa2560500; output-bytes=41

- [x] G5: STATE.md, PROCESS-NOW.md and OPEN.md cite a ledger row or an existing file on every line, and STATE.md matches the live canvas copy that was read
  CHECK: node check-state.mjs
  EXPECT: STATE_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=680fbcdba396d85acea575a1206dbc4c6fed0852dc4035df310bbb06e96bdd3c; output-bytes=28

- [x] G6: the blind quiz, written by an agent that never saw the ledger, is answered from the ledger and state files alone at 15 out of 15
  CHECK: node score-quiz.mjs
  EXPECT: QUIZ_PASS 15/15
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=7862ac84234e3761cd23ea678f760183a023fb8b2aae22250363c2a4535f17f5; output-bytes=16

- [x] G7: the gates that already existed were run and their results are recorded, failures included
  CHECK: node check-existing.mjs
  EXPECT: EXISTING_RECORDED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=e09e254cc80e07a43b2686578b911529eb09109042479b5585c78b88697dc9ee; output-bytes=203

- [x] G8: nothing outside this folder changed on the branch, apart from the words log the prompt hook writes, the 22 Dec messages and the harness points
  CHECK: node check-untouched.mjs
  EXPECT: UNTOUCHED_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=ca16ae0f864c80bd3dc4c448f51b314f3fe69f185e06cf4b8f3b263f7501a625; output-bytes=50

- [x] G9: the visual plan gives every section of the page a verdict, and the tactics check covers every part that has a pick on record
  CHECK: node check-plan.mjs
  EXPECT: PLAN_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=038c5578039adb5879c336a4df2f17152d419b2033ce8c09ba8c84c7da94b15a; output-bytes=38

- [x] G10: the narrative sets out the problems, what was done about each, where each lives and why each section leads to the next, with every quote verbatim where it is cited and every finding of an independent reading answered
  CHECK: node check-narrative.mjs
  EXPECT: NARRATIVE_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=18664952943af941cfefb05bb9d9d930faae4082e3b2055889c1fbcb04474083; output-bytes=75

- [x] G11: Chadwick's 22 Dec messages and card answers are in the index and the ledger, and every section with pictures has one leading picture, with each animated one naming a concept that is really in the animator
  CHECK: node check-ledger.mjs && node index.mjs check && node check-plan.mjs
  EXPECT: PLAN_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=3b990dec6305667ae02fcf73c33fef338698fbfbbe7c87b15746a14f0622808a; output-bytes=118

- [x] G12: the harness section's points show all ten parts as Chadwick's slide names them, each tied to a real Mondai file, with every quote verbatim in its source
  CHECK: node check-harness.mjs
  EXPECT: HARNESS_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5be4609ee741/16 entries; EXPECT=matched; output-sha256=c99ef2f0acc5d9856db77d4e4fe453a899ba725460866b602fd4cd1f1717374c; output-bytes=34

Note, 22 Dec: G8 held while the pickup was being built and it met. Drafting started that evening, so files outside this folder change from here on and G8 no longer applies. Its evidence is left as it was recorded.
