# Gates: site fixes round 1, coordinator

OWNS: reports/site-fixes-2026-12-02/**

Scope: every ask in ASKS.md is owned by one session gate, built, merged and confirmed by him on pages.dev.

- [ ] G1: every ask id in ASKS.md is a gate in exactly one session ledger (GATES-<session>.md in this folder)
  CHECK: node reports/site-fixes-2026-12-02/check-asks.mjs
  EXPECT: ALL_ASKS_OWNED 21
  EVIDENCE: pending

- [ ] G2: each session's plan was approved by him before it built (his yes quoted in its ledger)
  EVIDENCE: pending

- [ ] G3: every session ledger shows all its gates met after merge to main, each with the pages.dev link he was given
  EVIDENCE: pending

- [ ] G4: he confirms each changed page on pages.dev
  EVIDENCE: pending
