# Gates: set up for AI, round 2

OWNS: reference/design-system-cs/**

Scope: round 2 of the set up for AI block on the CS3 canvas, three versions written plainly with no checks and no reversal lines, saved and pushed.

- [ ] G1: the three versions pass the copy check, every headline runs three lines and no line uses "check"; round 2 is in the versions file
  CHECK: node reference/design-system-cs/versions/gates/verify-setup-r2.mjs
  EXPECT: SETUP_R2_OK
  EVIDENCE: pending

- [ ] G2: the round is pushed to the branch
  CHECK: test "$(git rev-parse HEAD)" = "$(git rev-parse origin/claude/busy-hawking-pf14c4)" && echo PUSHED_OK
  EXPECT: PUSHED_OK
  EVIDENCE: pending

- [ ] G3: the canvas holds round 2 (version 55, published 18 Dec, notes above each version and the Master)
  EVIDENCE: Artifact publish result, version 55 (1797614683-c8df), files canvas.json and setup-a/b/c sent.

- [ ] G4: reader check run, three Sonnet runs, shared flags fixed or ruled
  EVIDENCE: reader-check/setup-r2/result.txt; A image order and C three flags handled in versions file. Fixed text not rechecked.

- [ ] G5: independent Sonnet humanizer review run on round 2
  EVIDENCE: pending

ABANDON: G5 the session's agent hook refuses any further sub-agent this turn ("Six sub-agents already ran this turn. More waits for him."); it runs on his next message.
