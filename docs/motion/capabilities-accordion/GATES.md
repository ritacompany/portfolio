# Gates: capabilities accordion, review clip

OWNS: docs/motion/capabilities-accordion/**, site/motion-lab/capabilities-accordion.html, scripts/check-capabilities.mjs, scripts/check-capabilities-live.mjs, scripts/bundle-standalone.mjs, output/motion/capabilities-accordion*

Scope: a motion lab page that plays his Branch 1 About row (ABOUT, DSGN GUY, NORMIE, from the MVP file) with Reform Co's capabilities accordion motion and viewport behaviour, filmed as review clips at 1440 and 390 and reviewed before he sees it. Round 4 and 5 (his calls, 5 Dec): the
About label in normal case, every line Neutral/700, no card in ABOUT, and Reform's end panel: NORMIE closes
too and a blank white panel slides in and fills the row.

- [x] G1: the row moves and sizes itself as Reform's section does, on his Figma geometry, at 1440 by 900 and 700, 1920, 1280 and 1024 (hold, ABOUT, DSGN GUY and NORMIE close in turn with words fading, cards stay, the end panel fills, 200vh section, row on the screen bottom with the label 40 above, scaled with width, never cropping the label); phones and reduced motion do not move; no horizontal overflow
  CHECK: node scripts/check-capabilities.mjs
  EXPECT: CAPABILITIES_GEOMETRY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4357b93d0ec5/16 entries; EXPECT=matched; output-sha256=104643956070e90b02ca3b5529b4449a216419ff350b0d7ffe5841b7fa4cf76f; output-bytes=35

- [x] G2: he can watch the scrub as a 6 s video at desktop (1440 by 900) and phone (390 by 844) size
  CHECK: node -e "const {execSync:x}=require('child_process');for(const f of ['output/motion/capabilities-accordion-1440x900.mp4','output/motion/capabilities-accordion-390x844.mp4']){const d=+x('ffprobe -v error -show_entries format=duration -of csv=p=0 '+f).toString();if(Math.abs(d-6)>0.1)throw new Error(f+' '+d)}console.log('CLIPS_OK')"
  EXPECT: CLIPS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4357b93d0ec5/16 entries; EXPECT=matched; output-sha256=e4543291756688621fb6b61d03da089b559a00890565e641b0d68b66a9359fd1; output-bytes=9

- [x] G5: rounds 4 and 5 hold at every desktop and tablet size: the label reads About in normal case, the lines are Neutral/700, ABOUT has no card, NORMIE's words never reflow, and the ending is a blank white end panel in the row that starts off the screen and fills it at the end, with no separate section
  CHECK: node scripts/check-capabilities.mjs
  EXPECT: ROUND4_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4357b93d0ec5/16 entries; EXPECT=matched; output-sha256=104643956070e90b02ca3b5529b4449a216419ff350b0d7ffe5841b7fa4cf76f; output-bytes=35

- [x] G3: no pop, jump, crop or brief mismatch is left open after an independent reviewer has seen the frames
  CHECK: node scripts/motion-check.mjs log docs/motion/capabilities-accordion/review_log.md
  EXPECT: has no open P0 and a fresh eyes entry
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4357b93d0ec5/16 entries; EXPECT=matched; output-sha256=bc23e5caef83c59ce3b644dde2eaf6d77ec71de3689a89f24c392ba35879e777; output-bytes=102

- [x] G6: scrolled live with a real mouse wheel and smooth scroll on, in the one file he opens, the row stays pinned without jitter, the boxes move in the same frame as the scroll and only with it, no frame jumps, Satoshi loads from the file and nothing errors, at 1440, 1920 and 1024; the phone does not move
  CHECK: node scripts/check-capabilities-live.mjs docs/motion/capabilities-accordion/live.html
  EXPECT: CAPABILITIES_LIVE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4357b93d0ec5/16 entries; EXPECT=matched; output-sha256=e60d2bd3627a587e7ea850f831865a2e914f3fe79f55ab5a4f8c89f3923f359f; output-bytes=405

- [x] G7: the one file (live.html) is current with the source page and holds every font, script and image itself
  CHECK: node -e "const {execFileSync:x}=require('child_process'),fs=require('fs'),o=require('os').tmpdir()+'/cap-live-check.html';x('node',['scripts/bundle-standalone.mjs','site/motion-lab/capabilities-accordion.html',o]);if(!fs.readFileSync(o).equals(fs.readFileSync('docs/motion/capabilities-accordion/live.html')))throw new Error('live.html is stale');console.log('LIVE_FILE_CURRENT')"
  EXPECT: LIVE_FILE_CURRENT
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4357b93d0ec5/16 entries; EXPECT=matched; output-sha256=16385ea6426b513d141c3f718fdf9bb3e734d7dccbba370c823e7b88c6745698; output-bytes=18

- [ ] G4: Chadwick says yes to the clip (video first rule); only then is it built into the site
  EVIDENCE: pending
