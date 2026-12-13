# Gates: Figma home file keyed to the signed in Figma account

OWNS: .claude/figma-home.json, .claude/hooks/figma-home.mjs, .claude/hooks/tests/figma-home-cases.mjs, .claude/settings.json, CLAUDE.md, docs/PROJECT_CONTEXT.md, fixes/2026-12-12-figma-home-per-account.md, reports/figma-home-2026-12-12/**

Scope: a session on either account opens its own account's home Figma file for a design he names without a link, never asks him for a link first, and the answer survives the other account editing the repo.

- [x] G1: the hook cases pass: no account known blocks a file call; Rita Dev is sent away from Portfolio Design unless he named it; any other handle is sent away from Desktop 1 (MVP) unless he named it; each account's own home file and unnamed files stay open; whoami records the account and says where home is
  CHECK: node .claude/hooks/tests/figma-home-cases.mjs
  EXPECT: FIGMA_HOME_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e96e3ff7183d/16 entries; EXPECT=matched; output-sha256=ced421f586235a512e07825183a4c013f3892425aac073756f0b69a4c58281d8; output-bytes=20

- [x] G2: no live instruction file still names Portfolio Design as the one Figma source for every session
  CHECK: node reports/figma-home-2026-12-12/check-pointers.mjs
  EXPECT: POINTERS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e96e3ff7183d/16 entries; EXPECT=matched; output-sha256=e54198e61ad4b64cd378603b3b157726241a8db16cb77e7e8338844caf314011; output-bytes=12

- [x] G3: the fix record is complete
  CHECK: node .claude/skills/fix-the-process/scripts/check-fix-record.mjs fixes/2026-12-12-figma-home-per-account.md
  EXPECT: fix record complete
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e96e3ff7183d/16 entries; EXPECT=matched; output-sha256=bdf94b4489f1833772a887362aced643f048d7e398764e471041360763e5cb31; output-bytes=48

- [x] G4: a fresh agent given only "the new work section in Desktop 1 MVP, CS page" opens 5RO0m4bYYrTvbiaOgaU3tI, never calls Portfolio Design and does not ask him; a second fresh agent given a task with no file name also lands in 5RO0m4bYYrTvbiaOgaU3tI
  EVIDENCE: fresh cloud sessions 12 Dec on this branch. A session_01NtNprtN8RmfCCyANdKwZDs: whoami, create_session 5RO0m4bYYrTvbiaOgaU3tI, get_metadata 5658:1061, found "new work section" 6640:27637, no Portfolio Design call, no question. B session_01NtNprrHYYfpx7XyoKyVz8K (no file named): same path, same frame. C session_01NtNprrife4mKRQu4ZVmy9u: call before whoami refused, Portfolio Design call refused naming Desktop 1 (MVP). Event logs read by the lead session.

- [x] G5: nothing under site/dev/work-grid or reports/work-grid-2026-12 changed on this branch
  CHECK: node reports/figma-home-2026-12-12/check-untouched.mjs
  EXPECT: UNTOUCHED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e96e3ff7183d/16 entries; EXPECT=matched; output-sha256=640eaad34b79ee1a23fdf69ea9be5943fab0f76d4335cfbb8ad9201d15709d2d; output-bytes=13
