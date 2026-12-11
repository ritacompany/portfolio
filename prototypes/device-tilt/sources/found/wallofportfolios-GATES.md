# Gates: Wall of Portfolios source

OWNS: prototypes/device-tilt/sources/found/wallofportfolios*, prototypes/device-tilt/sources/wallofportfolios-check.mjs

Scope: every designer on the 3D, Spline and Three.js skill tag pages has their own site found and run through the 3D check, every flagged site is looked at and recorded with a verdict in found/wallofportfolios.md, every match is sent to Chadwick, and found/ is pushed.

- [x] G1: every page of the 3D, Spline and Three.js tags is walked and every designer on them is in found/wallofportfolios-sites.tsv
  CHECK: node ../wallofportfolios-check.mjs tags
  EXPECT: tags check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=81f89bad436f/16 entries; EXPECT=matched; output-sha256=45fe067e805bdde6025c520d43ff002b08e5e57c38762bad000deceb81fd195b; output-bytes=97

- [x] G2: every designer has a site link and a 3D check result
  CHECK: node ../wallofportfolios-check.mjs probe
  EXPECT: probe check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=81f89bad436f/16 entries; EXPECT=matched; output-sha256=74b91789b544339a477c4ba5d9c31d71afb69941362a16e420e6b753d0da2177; output-bytes=51

- [x] G3: every site the check flagged (3d, maybe or unreachable) has a row with a verdict, and every match carries his answer or waiting
  CHECK: node ../wallofportfolios-check.mjs record
  EXPECT: record check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=81f89bad436f/16 entries; EXPECT=matched; output-sha256=00f7c55e40ec53c3aff7a911ed3950ccd60c828bf95717493e55e5dd8f2396dd; output-bytes=66

- [x] G4: every match was sent to Chadwick as a screenshot with link and one line
  EVIDENCE: 16 candidates sent with SendUserFile on 11 Dec, one file each (file uuids in the session); all 16 files are in wallofportfolios-shots/

- [x] G5: found/ and the checker are committed and pushed
  CHECK: node ../wallofportfolios-check.mjs pushed
  EXPECT: pushed check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/device-tilt/sources/found; path=81f89bad436f/16 entries; EXPECT=matched; output-sha256=320a671d9aa3cf30fed040025bab553ae674eb327337efe1bea186063bdbca30; output-bytes=20
