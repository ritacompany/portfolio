# Gates: dark.design Personal sites

OWNS: prototypes/device-tilt/sources/found/darkdesign*

Scope: every one of dark.design's Personal sites is run through the 3D check, every flagged site is looked at by eye, and every candidate is shown to Chadwick and recorded with his answer in found/darkdesign.md.

- [ ] G1: every Personal site live on dark.design is in darkdesign-sites.tsv
  CHECK: node darkdesign-check.mjs collected
  EXPECT: collected check passed
  CWD: prototypes/device-tilt/sources/found
  EVIDENCE: pending

- [ ] G2: every listed site has a 3D check result
  CHECK: node darkdesign-check.mjs probed
  EXPECT: probed check passed
  CWD: prototypes/device-tilt/sources/found
  EVIDENCE: pending

- [ ] G3: every site the check flagged (3d or maybe) is reviewed by eye and noted in darkdesign.md
  CHECK: node darkdesign-check.mjs looked
  EXPECT: looked check passed
  CWD: prototypes/device-tilt/sources/found
  EVIDENCE: pending

- [ ] G4: every candidate was sent to Chadwick and has his yes or no in darkdesign.md
  CHECK: node darkdesign-check.mjs recorded
  EXPECT: recorded check passed
  CWD: prototypes/device-tilt/sources/found
  EVIDENCE: pending
