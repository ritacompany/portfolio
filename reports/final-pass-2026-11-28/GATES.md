# Gates: lead session for the final pass

OWNS: reports/final-pass-2026-11-28/**

Scope: one lead session, started with a brief complete enough that it can plan the final audit, review, fix and animation pass and set up its own child sessions without him explaining the project.

- [x] G1: the brief carries every section the lead needs and no dash punctuation
  CHECK: node reports/final-pass-2026-11-28/check-brief.mjs
  EXPECT: BRIEF_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=45b83b0df882/16 entries; EXPECT=matched; output-sha256=3c0db96c98c79787549c627e80338545e901759048d8b73ef8c1acffa9f334b8; output-bytes=9

- [ ] G2: the lead session exists, carries the brief as its first message, and is working on it (read back from its events)
  EVIDENCE: pending

- [ ] G3: he is told the lead session's title and link
  EVIDENCE: pending
