# Gates: CS3 pickup, knowing where the case study stands (22 Dec 2026)

OWNS: reference/design-system-cs/handoff-pickup/**

Scope: prove the current state of CS3 and the chain behind every decision, from Chadwick's own words, git and the live canvas, before anything on the canvas, in the copy or in the rules changes. All checks run from this folder.

- [x] G1: every Chadwick message in the sources is in the message index, none skipped, numbered in time order
  CHECK: node index.mjs check
  EXPECT: INDEX_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=095a02fad1d3f3cd72cb5ee296095719ed8e8993c669011884c5466945ed25db; output-bytes=48

- [x] G2: every ledger row has a message id, its quotes are verbatim in Chadwick's words, and no row is called current while a later message on its topic is missing from it
  CHECK: node check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=9717decbc65490c2f75538e40fa09e7737f865426a152cec7af6b9191594df3d; output-bytes=32

- [x] G3: the ledger check itself catches planted mistakes (missing id, altered quote, hidden later message, dropped index entry, wrong quiz answer)
  CHECK: node plant-tests.mjs
  EXPECT: PLANTS_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=9d7eaca47b1d1ec7a073218afa8908dde1475c406bcbf638b7f76e8d791eacdd; output-bytes=38

- [x] G4: the supersession sweep names its search terms for every row, and a separate agent given only the index and the ledger found nothing left unanswered
  CHECK: node check-sweep.mjs
  EXPECT: SWEEP_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=d4c855dc47cb843dcfd4be26c1ecf4ffd0466a7a55551d0beba42c8a8efd6147; output-bytes=41

- [x] G5: STATE.md, PROCESS-NOW.md and OPEN.md cite a ledger row or an existing file on every line, and STATE.md matches the live canvas copy that was read
  CHECK: node check-state.mjs
  EXPECT: STATE_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=8f566babf960d552f9c825c775be678f795dadbb7c0b9ef1743f0ab683ae4356; output-bytes=28

- [x] G6: the blind quiz, written by an agent that never saw the ledger, is answered from the ledger and state files alone at 15 out of 15
  CHECK: node score-quiz.mjs
  EXPECT: QUIZ_PASS 15/15
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=7862ac84234e3761cd23ea678f760183a023fb8b2aae22250363c2a4535f17f5; output-bytes=16

- [x] G7: the gates that already existed were run and their results are recorded, failures included
  CHECK: node check-existing.mjs
  EXPECT: EXISTING_RECORDED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=e09e254cc80e07a43b2686578b911529eb09109042479b5585c78b88697dc9ee; output-bytes=203

- [x] G8: nothing outside this folder changed on the branch, apart from the words log the prompt hook writes
  CHECK: node check-untouched.mjs
  EXPECT: UNTOUCHED_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=f9fe954489af/16 entries; EXPECT=matched; output-sha256=b75d34373a722e49e8568a6b3bcfb6dea856c58e096d48f2afa7461163324eeb; output-bytes=50

- [x] G9: the visual plan gives every section of the page a verdict, and the tactics check covers every part that has a pick on record
  CHECK: node check-plan.mjs
  EXPECT: PLAN_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5399eedac7e6/16 entries; EXPECT=matched; output-sha256=038c5578039adb5879c336a4df2f17152d419b2033ce8c09ba8c84c7da94b15a; output-bytes=38

- [x] G10: the narrative sets out the problems, what was done about each, where each lives and why each section leads to the next, with every quote verbatim where it is cited and every finding of an independent reading answered
  CHECK: node check-narrative.mjs
  EXPECT: NARRATIVE_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5399eedac7e6/16 entries; EXPECT=matched; output-sha256=911a7f8f33f7d7326b6f2bc187170010cb3e54e653f478afe2504ffbdbfbd6fa; output-bytes=75

- [x] G11: Chadwick's 22 Dec messages and card answers are in the index and the ledger, and every section with pictures has one leading picture, with each animated one naming a concept that is really in the animator
  CHECK: node check-ledger.mjs && node index.mjs check && node check-plan.mjs
  EXPECT: PLAN_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/handoff-pickup; path=5399eedac7e6/16 entries; EXPECT=matched; output-sha256=6d6e463928486a29b205c1089a5c8416434a48b71c7af29e5c9cbfba1b1ef386; output-bytes=118
