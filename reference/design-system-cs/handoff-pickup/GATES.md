# Gates: CS3 pickup, knowing where the case study stands (22 Dec 2026)

OWNS: reference/design-system-cs/handoff-pickup/**

Scope: prove the current state of CS3 and the chain behind every decision, from Chadwick's own words, git and the live canvas, before anything on the canvas, in the copy or in the rules changes. All checks run from the repo root.

- [ ] G1: every Chadwick message in the sources is in the message index, none skipped, numbered in time order
  CHECK: node reference/design-system-cs/handoff-pickup/index.mjs check
  EXPECT: INDEX_PASS
  EVIDENCE: pending

- [ ] G2: every ledger row has a message id, its quotes are verbatim in Chadwick's words, and no row is called current while a later message on its topic is missing from it
  CHECK: node reference/design-system-cs/handoff-pickup/check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: pending

- [ ] G3: the ledger check itself catches planted mistakes (missing id, altered quote, hidden later message, dropped index entry, wrong quiz answer)
  CHECK: node reference/design-system-cs/handoff-pickup/plant-tests.mjs
  EXPECT: PLANTS_PASS
  EVIDENCE: pending

- [ ] G4: the supersession sweep names its search terms for every row, and a separate agent given only the index and the ledger found nothing left unanswered
  CHECK: node reference/design-system-cs/handoff-pickup/check-sweep.mjs
  EXPECT: SWEEP_PASS
  EVIDENCE: pending

- [ ] G5: STATE.md, PROCESS-NOW.md and OPEN.md cite a ledger row or an existing file on every line, and STATE.md matches the live canvas copy that was read
  CHECK: node reference/design-system-cs/handoff-pickup/check-state.mjs
  EXPECT: STATE_PASS
  EVIDENCE: pending

- [ ] G6: the blind quiz, written by an agent that never saw the ledger, is answered from the ledger and state files alone at 15 out of 15
  CHECK: node reference/design-system-cs/handoff-pickup/score-quiz.mjs
  EXPECT: QUIZ_PASS 15/15
  EVIDENCE: pending

- [ ] G7: the gates that already existed were run and their results are recorded, failures included
  CHECK: node reference/design-system-cs/handoff-pickup/check-existing.mjs
  EXPECT: EXISTING_RECORDED
  EVIDENCE: pending

- [ ] G8: nothing outside this folder changed on the branch, apart from the words log the prompt hook writes
  CHECK: node reference/design-system-cs/handoff-pickup/check-untouched.mjs
  EXPECT: UNTOUCHED_PASS
  EVIDENCE: pending
