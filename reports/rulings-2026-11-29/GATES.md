# Gates: rulings and unfinished work, 29 Nov

- [ ] G1: Every kept portfolio session, including any found before 25 Sep, has a chat file that says reached the start: yes
  CHECK: node scripts/check.mjs chats
  EXPECT: GATE_PASS chats
- [x] G2: RULINGS.md has the ledger table with statuses, the board section, the audits section, and COVERAGE.md exists
  CHECK: node scripts/check.mjs rulings
  EXPECT: GATE_PASS rulings
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/rulings-2026-11-29; path=6f5af7cd464d/16 entries; EXPECT=matched; output-sha256=eb37a3c12f1e5b8fd897e612a248956f8c0fc2ad8389d2fabbe5eb9bfbab500e; output-bytes=27
- [x] G3: No em or en dashes or doubled hyphens in RULINGS.md or COVERAGE.md outside his quotes
  CHECK: node scripts/check.mjs dashes
  EXPECT: GATE_PASS dashes
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/rulings-2026-11-29; path=6f5af7cd464d/16 entries; EXPECT=matched; output-sha256=0d93673f5f479d3becb23290bc9c5196622d7440ed8734fcb4886b2213f205f6; output-bytes=18
- [x] G4: Nothing under site/ changed on this branch
  CHECK: node scripts/check.mjs site
  EXPECT: GATE_PASS site
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/rulings-2026-11-29; path=6f5af7cd464d/16 entries; EXPECT=matched; output-sha256=bf5e080cf54d5ad4482eb4fe345bfdb2f6f03ce3b0b5d5d840f95f9c08e12109; output-bytes=16
- [x] G5: Draft PR "Rulings and unfinished work, 29 Nov" open into main and the lead told by send_message (manual). Evidence: PR #65 opened as draft, unsubscribed; send_message to the lead returned delivered.

ABANDON: G1 Setup: tool defaults skill from past sessions (session_01NtNprrGGQZvczYNVSW4CDA) cannot be paged to its start in one run: its last hours hold hundreds of pages of parallel reader transcripts. Read from 19 Nov 03:45 back to 02:59 UTC; listed as a gap in COVERAGE.md with the cursor to continue. 95 of 96 kept sessions reached the start.
