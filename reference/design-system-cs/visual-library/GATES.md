# Gates: CS3 visual library

OWNS: reference/design-system-cs/visual-library/**

Scope: a library of how strong design system case studies show things visually, with screenshots, categories, a mapping to the CS3 sections and a private gallery page, pushed with a draft PR and reported to the parent session.

- [x] G1: at least 15 case studies are in the library (both image studies merged), with at least 50 solid or strong categorised visuals
  CHECK: node build/verify.mjs count
  EXPECT: COUNT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/visual-library; path=3b6fb0286b77/16 entries; EXPECT=matched; output-sha256=0104335c362a8713660262a33d06c37f9a6a1a895daedc2fbd2450ee89bf314f; output-bytes=32

- [x] G2: every visual has a description, composition and image path, every useful visual and every study appears in LIBRARY.md with its page link, and no screenshot is in this public repo
  CHECK: node build/verify.mjs shots
  EXPECT: SHOTS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/visual-library; path=3b6fb0286b77/16 entries; EXPECT=matched; output-sha256=e98ebc7e9ace2450e5b073ba7967113a33a525e266244ccb23754ed67efd40ed; output-bytes=13

- [x] G3: LIBRARY.md opens with the page link and maps every CS3 section in the current order, with the kit beside today and the tinted neutrals covered for the system I designed
  CHECK: node build/verify.mjs map
  EXPECT: MAP_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/visual-library; path=3b6fb0286b77/16 entries; EXPECT=matched; output-sha256=6af0c4a492a2d3a0f64b8f73933697b73ba552b0ae08a69fcba92a9d0c94c73e; output-bytes=16

- [x] G4: no em or en dashes, double hyphens, Oxford commas or he/his for Chadwick in the library, page source or page data (controls: each regex caught a planted dash, double hyphen and Oxford comma on 18 Dec)
  CHECK: node build/verify.mjs copy
  EXPECT: COPY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/visual-library; path=3b6fb0286b77/16 entries; EXPECT=matched; output-sha256=aa6d66fad540f8b3cf478980bc06e51efcda4234fc154e64a9c60ed047bb0d57; output-bytes=8

- [x] G5: the gallery page passes the tool-defaults checker and a click test (three views, strong filter, jump links, image viewer with arrow keys) at desktop and phone with no script errors or broken images
  EVIDENCE: 18 Dec, after the merge: tool-check passed at 390, 768, 1280, 1440 and 1920; click test printed 270 annotated tiles, 0 broken images, no errors at 1440 and 390; screenshots looked at. Page version 4 at https://claude.ai/artifact/X3ozAY9wEukp9KpQvN5RUt holds 458 files (186 from 18 Dec, 271 from 25 Nov, the page)

- [x] G6: the branch is pushed and a draft PR is open
  CHECK: node -e "const {execSync:x}=require('child_process');const l=x('git rev-parse HEAD').toString().trim();const r=x('git ls-remote origin refs/heads/claude/cs3-visual-library').toString().split('\t')[0];const p=JSON.parse(x('gh api repos/ritacompany/portfolio/pulls/121').toString());if(l===r&&p.draft&&p.state==='open')console.log('PUSHED_OK');else process.exit(1)"
  EXPECT: PUSHED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/visual-library; path=3b6fb0286b77/16 entries; EXPECT=matched; output-sha256=e495d43a6efbc67041a8c877da1066334801d1f74ebf999085b82e6be0d3bd52; output-bytes=10

- [x] G7: the parent session got one short message with the page link and the branch
  EVIDENCE: 18 Dec, send_message to @parent returned delivered; message carried the page link, branch and PR link.
