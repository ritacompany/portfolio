# Gates: lead session for the final pass

OWNS: reports/final-pass-2026-11-28/**

Scope: one lead session, started with a brief complete enough that it can plan the final audit, review, fix and animation pass and set up its own child sessions without him explaining the project.

- [x] G1: the brief carries every section the lead needs and no dash punctuation
  CHECK: node reports/final-pass-2026-11-28/check-brief.mjs
  EXPECT: BRIEF_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=45b83b0df882/16 entries; EXPECT=matched; output-sha256=3c0db96c98c79787549c627e80338545e901759048d8b73ef8c1acffa9f334b8; output-bytes=9

- [x] G2: the lead session exists, carries the brief as its first message, and is working on it (read back from its events)
  EVIDENCE: session_01NtNprqanrDvV7rCrpQQrEx created 28 Nov 23:25 UTC on main with the brief as its prompt; its first tool call at 23:25:49 fetched main and read portfolio-rules.md and the go live report, as the brief's read first list says

- [x] G3: he is told the lead session's title and link
  EVIDENCE: in the reply of 28 Nov: "Portfolio: final audit and animation pass (lead)", https://claude.ai/code/session_01NtNprqanrDvV7rCrpQQrEx
