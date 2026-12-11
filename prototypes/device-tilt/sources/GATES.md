# Gates: launch the five source sessions

OWNS: prototypes/device-tilt/sources/**

Scope: the plan and the 3D check are on GitHub so new sessions can use them, and five cloud sessions are running, one per source (Framer gallery, Wall of Portfolios, dark.design, Darkfolios, Semplice), each briefed with its own plan from PLAN.md.

- [x] G1: the 3D check passes its positive and negative controls
  CHECK: node probe.mjs --selftest
  EXPECT: selftest passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources; path=c19b9bc7a5d5/16 entries; EXPECT=matched; output-sha256=b171f46210ee3d4e7204bffcb571a0269c73f1c29cc2a602a265c5a498ffb674; output-bytes=87

- [x] G2: PLAN.md and probe.mjs on the pushed branch match the local files
  CHECK: node check.mjs pushed
  EXPECT: pushed check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources; path=c19b9bc7a5d5/16 entries; EXPECT=matched; output-sha256=320a671d9aa3cf30fed040025bab553ae674eb327337efe1bea186063bdbca30; output-bytes=20

- [x] G3: five sessions are recorded, one per source, each with a session id
  CHECK: node check.mjs sessions
  EXPECT: sessions check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources; path=c19b9bc7a5d5/16 entries; EXPECT=matched; output-sha256=01333fd7997e85b346876a9851bdaa59063eb07388df9b8daaa6f532e0ee1b8d; output-bytes=22
