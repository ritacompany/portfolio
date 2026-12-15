# Gates: home page to his "updated hero" frame (15 Dec)

OWNS: site/dev/home-update/**, reports/home-update-2026-12-15/**

Scope: his "updated hero" frame (Desktop 1 MVP file 5RO0m4bYYrTvbiaOgaU3tI, page CS, 6364:28896) built as a staged
overlay of the live site (site/dev/home-update/overlay/, served over site/ by serve.mjs here): the new navbar and
placeholder hero, the work section with the 3D laptop and phone kept and its spacing fixed, the cat heads as a
marquee band, the new About section as the scroll accordion whose end panel is the footer at the row's height, Neutral/675
lines, and every Regular text on the site moved to Medium. The live site is untouched until his yes (the site review
gate); shipping is copying the overlay over site/.

- [ ] G1: at 1440 the navbar reads WRK, ABT, CNTCT with the down arrow, Bold 14 capitals at the right with 32 between, and the hero is his placeholder picture at the frame's box (189.3, 237.7, 1047.8 by 345.5) in a 710 tall hero
  CHECK: node reports/home-update-2026-12-15/check.mjs top
  EXPECT: top check passed
  EVIDENCE: pending

- [ ] G2: at 1440 the work section has 106 above the WRK band and 106 under the cards, the card names and second lines are Medium (500), every second line starts 22 under its name as in the frame (title row 18 plus 4), the Framework and Haven cards still draw the 3D laptop and phone and the Design system card keeps its square
  CHECK: node reports/home-update-2026-12-15/check.mjs work
  EXPECT: work check passed
  EVIDENCE: pending

- [ ] G3: the cat band sits under the work cards, 76.7 tall at 1440 with a Neutral/675 line on top, shows his two cat pictures alternating with each head at its own turn from the frame, moves sideways on its own and loops without a jump, and stands still with reduced motion
  CHECK: node reports/home-update-2026-12-15/check.mjs cats
  EXPECT: cats check passed
  EVIDENCE: pending

- [ ] G4: the About section at 1440 by 900 opens with the DSGNR column (117) and the open DSGNR panel (1283) carrying his copy, picture and badges, with the next panel showing as a 40 px strip at the right; scrolling pins it, the panel closes while its words fade, and the footer panel slides in and fills to the right edge; at the end the footer panel fills everything right of the DSGNR column, and it draws in the same frame Lenis moves the page
  CHECK: node reports/home-update-2026-12-15/check.mjs about
  EXPECT: about check passed
  EVIDENCE: pending

- [ ] G5: the footer panel is exactly the row's height, its top block (Back to top, About, Selected works, Contact, the email, the button, the portraits) at the top and its bottom row and CHDWCK wordmark at the bottom with the space between them, no Home link, the bottom row in Label/12 C
  CHECK: node reports/home-update-2026-12-15/check.mjs footer
  EXPECT: footer check passed
  EVIDENCE: pending

- [ ] G6: every line on the home page (work band, card grid, cat band, About column and panel) is Neutral/675
  CHECK: node reports/home-update-2026-12-15/check.mjs lines
  EXPECT: lines check passed
  EVIDENCE: pending

- [ ] G7: no visible text on the home, Haven, framework and Mondai collection pages is drawn at weight 400 (all Regular is Medium now), checked against a control that finds the 400 text on the live site
  CHECK: node reports/home-update-2026-12-15/check.mjs weights
  EXPECT: weights check passed
  EVIDENCE: pending

- [ ] G8: the overlay home has no sideways scroll, failed request or console error at 390, 768, 1024, 1280, 1440 and 1920, and below 1200 the About section stacks with the footer under it
  CHECK: node reports/home-update-2026-12-15/check.mjs health
  EXPECT: health check passed
  EVIDENCE: pending

- [ ] G9: his yes on the preview, then the overlay is copied over site/ and the site checks pass
  EVIDENCE: pending

## Run log
- 15 Dec, 22:10 UTC: `check.mjs` run by hand for top, work, cats, about, footer, lines, weights and health; each printed its passed line. Not yet recorded through gate-check (its oracles need his approval first), so EVIDENCE above stays pending.
- Review preview published as "Home update review" (claude.ai artifact Xhx7kLfuiNa4iMccZwwTXE), built with `scripts/review-preview/build.mjs .` then `preview-overlay.mjs site/dev/home-update/overlay <out>`. The artifact host refuses .glb, so the preview carries the two device models as base64 .txt files and its own copy of work-devices.js decodes them; the overlay and site files are unchanged.
