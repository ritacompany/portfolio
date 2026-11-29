# Gates: rulings and unfinished work, 29 Nov

- [ ] G1: Every kept portfolio session, including any found before 25 Sep, has a chat file that says reached the start: yes
  CHECK: node reports/rulings-2026-11-29/scripts/check.mjs chats
  EXPECT: GATE_PASS chats
- [ ] G2: RULINGS.md has the ledger table with statuses, the board section, the audits section, and COVERAGE.md exists
  CHECK: node reports/rulings-2026-11-29/scripts/check.mjs rulings
  EXPECT: GATE_PASS rulings
- [ ] G3: No em or en dashes or doubled hyphens in RULINGS.md or COVERAGE.md outside his quotes
  CHECK: node reports/rulings-2026-11-29/scripts/check.mjs dashes
  EXPECT: GATE_PASS dashes
- [ ] G4: Nothing under site/ changed on this branch
  CHECK: node reports/rulings-2026-11-29/scripts/check.mjs site
  EXPECT: GATE_PASS site
- [ ] G5: Draft PR "Rulings and unfinished work, 29 Nov" open into main and the lead told by send_message (manual)
