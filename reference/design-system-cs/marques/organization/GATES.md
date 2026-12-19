# Gates: Marques organization and editor controls

OWNS: reference/design-system-cs/marques/organization/**

Scope: read nayaramarques.com/design-system as a visual storytelling language (not a case study shape), measure its visual system, write ORGANIZATION.md, CONTROLS.md and controls.json for the Editor session, and publish a private page with screenshots. Reframed 18 Dec after Chadwick's note that the reference is for visual storytelling, never for CS3's structure.

- [x] G1: controls.json and CONTROLS.md hold every required group with valid ranges, units and her defaults, and agree with each other
  CHECK: node check.mjs controls-only
  EXPECT: ORGANIZATION CHECK OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/organization; path=620ecdf8a148/16 entries; EXPECT=matched; output-sha256=ab2bcf25958eebcba01c3ccb0c11af7be35baa2934a81059cf9548fc61d78684; output-bytes=48

- [x] G2: ORGANIZATION.md has the model, the measured system, the CS3 mapping with fits and misfits and the measured versus inferred split, and the folder holds no image, dash or double hyphen
  CHECK: node check.mjs
  EXPECT: ORGANIZATION CHECK OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/organization; path=620ecdf8a148/16 entries; EXPECT=matched; output-sha256=ab2bcf25958eebcba01c3ccb0c11af7be35baa2934a81059cf9548fc61d78684; output-bytes=48

- [x] G3: the checker fails on a planted bad default, a planted em dash and a planted double hyphen (positive control, run by hand on a scratch copy)
  EVIDENCE: 18 Dec, scratch copy with canvasWidth default 99999, one em dash and one double hyphen planted: check.mjs printed all three failures and exited 1; rerun after every checker change.

- [x] G4: CONTROLS.md and controls.json are pushed on claude/cs3-marques-organization before the rest is polished
  EVIDENCE: commit e46340c pushed first, holding controls.json, CONTROLS.md, their build script, the checker and GATES.md; ORGANIZATION.md came in the next commit.

- [x] G5: a private Artifact page shows the organization map with screenshots, and no screenshot is committed
  EVIDENCE: https://claude.ai/artifact/QMuE2pqwrd5syX7ZgAMsD5 (private), built on the tool-defaults starter, tool-check passed at five widths; screenshots live only inside that page; check.mjs fails on any image file in this folder and passes.

- [x] G6: a draft pull request is open and the parent session has one short message with the page link and branch
  EVIDENCE: draft PR https://github.com/ritacompany/portfolio/pull/122 (base claude/cs3-visual-library); send_message to the parent returned delivered with the page link, branch and PR.

- [x] G7: the private page is updated in place to the visual language reading, with no CS3 structure mapping left on it
  EVIDENCE: version 2 of https://claude.ai/artifact/QMuE2pqwrd5syX7ZgAMsD5; its source holds no "setting it up" or "maps onto" text (grep count 0); tool-check passed at five widths.

- [x] G8: the parent session has a short correction that the structure mapping is withdrawn and the controls gained a story devices group
  EVIDENCE: send_message to the parent returned delivered, with his 18 Dec words verbatim and the request that the Editor and Motion sessions drop the mapping.
