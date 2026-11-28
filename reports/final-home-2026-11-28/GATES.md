# Gates: final-home audit (wave 1)

OWNS: reports/final-home-2026-11-28/**, site/dev/final-home/**

Scope: an audit of the home piece that reports only; no edits under site/ outside site/dev/final-home/.
Copied from the lead's `gates/leaf-home.md`. G3's check moved into a script, `site/dev/final-home/check-untouched.mjs`,
because the dash hook blocks the doubled hyphen in the git flag when it is written in Markdown; it runs the same test
and also counts files not yet committed.

- [x] G1: FINDINGS.md in reports/final-home-2026-11-28/ lists every finding with page, width, element, what is wrong, what it should be and its source (Figma node id or written rule); each finding has a before picture
  EVIDENCE: FINDINGS.md holds F01 to F11, each with page and width, element, what is wrong, what it should be and a
  source (Figma node id, his approved build or a quoted rule). 11 before pictures plus 9 after mocks and 3 references in
  img/ (31 files), named by finding.

- [x] G2: the four standing checks still pass on the branch
  CHECK: npm run check; node scripts/check-images.mjs all; node scripts/verify-responsive.mjs health all; node scripts/verify-hover-still.mjs site
  EXPECT: site check OK, IMAGES_OK 221, RESPONSIVE_HEALTH_OK 20, HOVER_STILL_OK 50
  EVIDENCE: run on claude/final-home 28 Nov: "site check OK (21 page(s))", "IMAGES_OK 221 pictures", "RESPONSIVE_HEALTH_OK
  20 page widths", "HOVER_STILL_OK 50 hovers". fit all 20 and overlap all 15, all on framework, the same as main.

- [x] G3: nothing under site/ changed outside site/dev/
  CHECK: node site/dev/final-home/check-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: SITE_UNTOUCHED

- [x] G4: branch claude/final-home pushed with a draft PR into main and the lead told with send_message
  EVIDENCE: pushed 71ea0b7; draft PR #61 into main; not subscribed to its activity; lead messaged with send_message on 28 Nov.

Added for this piece:

- [x] G5: Figma read only, and the call limit reported
  EVIDENCE: one create_session and two read only use_figma scripts (text boxes of the four frames; end bar and navbar
  children). No write calls. The limit was not hit.

- [x] G6: the stale Figma pointers reported with what the home entry should point at now
  EVIDENCE: FINDINGS.md, "Figma pointers that are gone": home 4494:5909 to 6364:28896, with the verify-pages boxes failure
  quoted.
