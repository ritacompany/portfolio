# Gates: Figma home file keyed to the signed in Figma account

OWNS: .claude/figma-home.json, .claude/hooks/figma-home.mjs, .claude/hooks/tests/figma-home-cases.mjs, .claude/settings.json, CLAUDE.md, docs/PROJECT_CONTEXT.md, fixes/2026-12-12-figma-home-per-account.md, reports/figma-home-2026-12-12/**

Scope: a session on either account opens its own account's home Figma file for a design he names without a link, never asks him for a link first, and the answer survives the other account editing the repo.

- [ ] G1: the hook cases pass: no account known blocks a file call; Rita Dev is sent away from Portfolio Design unless he named it; any other handle is sent away from Desktop 1 (MVP) unless he named it; each account's own home file and unnamed files stay open; whoami records the account and says where home is
  CHECK: node .claude/hooks/tests/figma-home-cases.mjs
  EXPECT: FIGMA_HOME_OK
  EVIDENCE: pending

- [ ] G2: no live instruction file still names Portfolio Design as the one Figma source for every session
  CHECK: node reports/figma-home-2026-12-12/check-pointers.mjs
  EXPECT: POINTERS_OK
  EVIDENCE: pending

- [ ] G3: the fix record is complete
  CHECK: node .claude/skills/fix-the-process/scripts/check-fix-record.mjs fixes/2026-12-12-figma-home-per-account.md
  EXPECT: fix record complete
  EVIDENCE: pending

- [ ] G4: a fresh agent given only "the new work section in Desktop 1 MVP, CS page" opens 5RO0m4bYYrTvbiaOgaU3tI, never calls Portfolio Design and does not ask him; a second fresh agent given a task with no file name also lands in 5RO0m4bYYrTvbiaOgaU3tI
  EVIDENCE: pending

- [ ] G5: nothing under site/dev/work-grid or reports/work-grid-2026-12 changed on this branch
  CHECK: node reports/figma-home-2026-12-12/check-untouched.mjs
  EXPECT: UNTOUCHED_OK
  EVIDENCE: pending
