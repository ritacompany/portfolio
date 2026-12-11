# Gates: Wall of Portfolios source

OWNS: prototypes/device-tilt/sources/found/wallofportfolios*, prototypes/device-tilt/sources/wallofportfolios-check.mjs

Scope: every designer on the 3D, Spline and Three.js skill tag pages has their own site found and run through the 3D check, every flagged site is looked at and recorded with a verdict in found/wallofportfolios.md, every match is sent to Chadwick, and found/ is pushed.

- [ ] G1: every page of the 3D, Spline and Three.js tags is walked and every designer on them is in found/wallofportfolios-sites.tsv
  CHECK: node ../wallofportfolios-check.mjs tags
  EXPECT: tags check passed
  EVIDENCE: pending

- [ ] G2: every designer has a site link and a 3D check result
  CHECK: node ../wallofportfolios-check.mjs probe
  EXPECT: probe check passed
  EVIDENCE: pending

- [ ] G3: every site the check flagged (3d, maybe or unreachable) has a row with a verdict, and every match carries his answer or waiting
  CHECK: node ../wallofportfolios-check.mjs record
  EXPECT: record check passed
  EVIDENCE: pending

- [ ] G4: every match was sent to Chadwick as a screenshot with link and one line
  EVIDENCE: pending

- [ ] G5: found/ and the checker are committed and pushed
  CHECK: node ../wallofportfolios-check.mjs pushed
  EXPECT: pushed check passed
  EVIDENCE: pending
