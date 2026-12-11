# Gates: launch the five source sessions

OWNS: prototypes/device-tilt/sources/**

Scope: the plan and the 3D check are on GitHub so new sessions can use them, and five cloud sessions are running, one per source (Framer gallery, Wall of Portfolios, dark.design, Darkfolios, Semplice), each briefed with its own plan from PLAN.md.

- [ ] G1: the 3D check passes its positive and negative controls
  CHECK: node probe.mjs --selftest
  EXPECT: selftest passed
  EVIDENCE: pending

- [ ] G2: PLAN.md and probe.mjs on the pushed branch match the local files
  CHECK: node check.mjs pushed
  EXPECT: pushed check passed
  EVIDENCE: pending

- [ ] G3: five sessions are recorded, one per source, each with a session id
  CHECK: node check.mjs sessions
  EXPECT: sessions check passed
  EVIDENCE: pending
