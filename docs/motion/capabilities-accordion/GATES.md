# Gates: capabilities accordion, review clip

OWNS: docs/motion/capabilities-accordion/**, site/motion-lab/capabilities-accordion.html, scripts/check-capabilities.mjs, output/motion/capabilities-accordion*

Scope: a motion lab page that plays his Branch 1 About row (ABOUT, DSGN GUY, NORMIE, from the MVP file) with Reform Co's capabilities accordion motion and viewport behaviour, filmed as review clips at 1440 and 390 and reviewed before he sees it.

- [x] G1: the row moves and sizes itself as Reform's section does, on his Figma geometry, at 1440 by 900 and 700, 1920, 1280 and 1024 (hold, ABOUT then DSGN GUY close to their cards with words fading, cards stay, NORMIE fills, row on the screen bottom with the label 40 above, scaled with width, never cropping the label); phones and reduced motion do not move; no horizontal overflow
  CHECK: node scripts/check-capabilities.mjs
  EXPECT: CAPABILITIES_GEOMETRY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0f1572ee46f4/16 entries; EXPECT=matched; output-sha256=5c471fef9e0ad47da84d6b29aa6edc4d38f95d17fcdac881cd66beea10edd3b9; output-bytes=25

- [x] G2: he can watch the scrub as a 4.5 s video at desktop (1440 by 900) and phone (390 by 844) size
  CHECK: node -e "const {execSync:x}=require('child_process');for(const f of ['output/motion/capabilities-accordion-1440x900.mp4','output/motion/capabilities-accordion-390x844.mp4']){const d=+x('ffprobe -v error -show_entries format=duration -of csv=p=0 '+f).toString();if(Math.abs(d-4.5)>0.1)throw new Error(f+' '+d)}console.log('CLIPS_OK')"
  EXPECT: CLIPS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0f1572ee46f4/16 entries; EXPECT=matched; output-sha256=e4543291756688621fb6b61d03da089b559a00890565e641b0d68b66a9359fd1; output-bytes=9

- [x] G3: no pop, jump, crop or brief mismatch is left open after an independent reviewer has seen the frames
  CHECK: node scripts/motion-check.mjs log docs/motion/capabilities-accordion/review_log.md
  EXPECT: has no open P0 and a fresh eyes entry
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0f1572ee46f4/16 entries; EXPECT=matched; output-sha256=b629f1b889b69a570f564380dc60a2f6e7156de8fdb5fa2da28f9560ed0823d7; output-bytes=102

- [ ] G4: Chadwick says yes to the clip (video first rule); only then is it built into the site
  EVIDENCE: pending
