# Gates: CS3 handoff to a new lead, 19 Dec

OWNS: reference/design-system-cs/**

Scope: everything this work has lived through reaches a new lead session, it proves it understood before acting, then it finalises the written part of "The system I designed" and waits for him on layout.

- [ ] G1: both chats are in the repo as readable transcripts: every message of his and every final reply, in order
  CHECK: node reference/design-system-cs/handoff-2026-12-19/check-handoff.mjs transcripts
  EXPECT: TRANSCRIPTS_OK
  EVIDENCE: pending

- [ ] G2: the takeover brief exists and names the canvas, the block, his approval, the hand edit, the task, the stop point and every open item
  CHECK: node reference/design-system-cs/handoff-2026-12-19/check-handoff.mjs brief
  EXPECT: BRIEF_OK
  EVIDENCE: pending

- [ ] G3: his 19 Dec approval is written into A4 in his words
  CHECK: node reference/design-system-cs/handoff-2026-12-19/check-handoff.mjs approved
  EXPECT: APPROVED_OK
  EVIDENCE: pending

- [x] G4: the new lead's read back answers every question in the answer key correctly before it changes anything
  EVIDENCE: read back from session_01NtNprqFj8G5h6SdViHMawu, 19 Dec 04:56: 10 of 10 against the key; it also found the
  retired canvas link in WORKING_LOOP on main and the stale tactics walk note. "Go" sent 04:57.

- [x] G5: the earlier thin lead (session_01NtNprtRzbFuzMDftDvG3ZR) is told to stand down, so one lead holds CS3
  EVIDENCE: send_message delivered 19 Dec 04:54; new lead session_01NtNprqFj8G5h6SdViHMawu started from BRIEF.md.

- [ ] G6: everything is committed and pushed to claude/busy-hawking-pf14c4
  CHECK: node reference/design-system-cs/handoff-2026-12-19/check-handoff.mjs pushed
  EXPECT: PUSHED_OK
  EVIDENCE: pending
