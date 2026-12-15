# Gates: home page to his "updated hero" frame (15 Dec)

OWNS: site/dev/home-update/**, reports/home-update-2026-12-15/**

Scope: his "updated hero" frame (Desktop 1 MVP file 5RO0m4bYYrTvbiaOgaU3tI, page CS, 6364:28896) built as a staged
overlay of the live site (site/dev/home-update/overlay/, served over site/ by serve.mjs here): the new navbar and
placeholder hero, the work section with the 3D laptop and phone kept and its spacing fixed, the cat heads as a
marquee band, the new About section as the scroll accordion whose end panel is the footer at the row's height, Neutral/675
lines, and every Regular text on the site moved to Medium. The live site is untouched until his yes (the site review
gate); shipping is copying the overlay over site/.

- [x] G1: at 1440 the navbar reads WRK, ABT, CNTCT with the down arrow, Bold 14 capitals at the right with 32 between, and the hero is his placeholder picture at the frame's box (189.3, 237.7, 1047.8 by 345.5) in a 710 tall hero
  CHECK: node reports/home-update-2026-12-15/check.mjs top
  EXPECT: top check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=1264587477942e4affea974a37edccbd492e61d8f577b0b4a484b1d6d2d5e30d; output-bytes=17

- [x] G2: at 1440 the work section has 106 above the WRK band and 106 under the cards, the card names and second lines are Medium (500), every second line starts 22 under its name as in the frame (title row 18 plus 4), the Framework and Haven cards still draw the 3D laptop and phone and the Design system card keeps its square
  CHECK: node reports/home-update-2026-12-15/check.mjs work
  EXPECT: work check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=e260debe62e98019dedb51bc22d5507ac75ce1dd2fa9d9644dece5d586bb801a; output-bytes=309

- [x] G3: the cat band sits under the work cards, 76.7 tall at 1440 with a Neutral/675 line on top, shows his two cat pictures alternating with each head at its own turn from the frame, moves sideways on its own and loops without a jump, and stands still with reduced motion
  CHECK: node reports/home-update-2026-12-15/check.mjs cats
  EXPECT: cats check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=b670cde5c854f2d4486f25587a9ee1ddb82ef9a0e04e0b1fd1b33c24f31f3b82; output-bytes=18

- [x] G4: the About section at 1440 by 900 opens with the DSGNR column (117) and the open DSGNR panel (1283) carrying his copy, picture and badges, with the next panel showing as a 40 px strip at the right; scrolling pins it, the panel closes while its words fade, and the footer panel slides in and fills to the right edge; at the end the footer panel fills everything right of the DSGNR column, and it draws in the same frame Lenis moves the page
  CHECK: node reports/home-update-2026-12-15/check.mjs about
  EXPECT: about check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=4e6d429222d4ce156eff3461e65b736fe19f7f427372b352ad00b0fb392ab4f4; output-bytes=19

- [x] G5: the footer panel is exactly the row's height, its top block (Back to top, About, Selected works, Contact, the email, the button, the portraits) at the top and its bottom row and CHDWCK wordmark at the bottom with the space between them, no Home link, the bottom row in Label/12 C
  CHECK: node reports/home-update-2026-12-15/check.mjs footer
  EXPECT: footer check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=5533e9ec33436c5b2c99456b471690df3e730d15999c186eb32f890306d9b4e5; output-bytes=20

- [x] G6: every line on the home page (work band, card grid, cat band, About column and panel) is Neutral/675
  CHECK: node reports/home-update-2026-12-15/check.mjs lines
  EXPECT: lines check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=342e44653094013fa8058b968e541b3d490b671f440dffe8517d5bfdade98ee3; output-bytes=19

- [x] G7: no visible text on the home, Haven, framework and Mondai collection pages is drawn at weight 400 (all Regular is Medium now), checked against a control that finds the 400 text on the live site
  CHECK: node reports/home-update-2026-12-15/check.mjs weights
  EXPECT: weights check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=1832347565c51f283d1c66ca6c02c6e9ca8a6e3158772413ed8f103899b9c821; output-bytes=69

- [x] G8: the overlay home has no sideways scroll, failed request or console error at 390, 768, 1024, 1280, 1440 and 1920, and below 1200 the About section stacks with the footer under it
  CHECK: node reports/home-update-2026-12-15/check.mjs health
  EXPECT: health check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=98ec17a72535/16 entries; EXPECT=matched; output-sha256=46e1953ac346a75b625ebab8b34565a5e518b9675899fcfffa1d779860158445; output-bytes=20

- [ ] G9: his yes on the preview, then the overlay is copied over site/ and the site checks pass
  EVIDENCE: pending

## Run log
- 15 Dec: G1 to G8 recorded through gate-check (run with `--cwd .` from the repo root); G9 waits on his yes.
- Review preview published as "Home update review" (claude.ai artifact Xhx7kLfuiNa4iMccZwwTXE), built with `scripts/review-preview/build.mjs .` then `preview-overlay.mjs site/dev/home-update/overlay <out>`. The artifact host refuses .glb, so the preview carries the two device models as base64 .txt files and its own copy of work-devices.js decodes them; the overlay and site files are unchanged.
