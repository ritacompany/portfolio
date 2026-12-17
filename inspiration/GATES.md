# Gates: bookmark inspiration database

OWNS: inspiration/**, scripts/inspiration/**

Scope: every portfolio detail bookmark in Chadwick's 14 Dec export sorted into one browsable
database, with each saved website picked apart into its elements and his own notes kept.

- [x] G1: Every one of the export's bookmarks gets exactly one class (site, element, source or out).
  CHECK: python3 -I scripts/inspiration/classify.py /root/.claude/uploads/1818b40b-32ab-5374-b9d9-0c1690644815/f2c36e37-bmk.html inspiration/data/candidates.json
  EXPECT: CLASSIFIED 1473/1473
  EVIDENCE: CLASSIFIED 1473/1473 (115 sites, 215 elements, 103 sources, 1037 out, 3 duplicates), 14 Dec.

- [x] G2: Every bookmark whose title is his own note shows that note in the database.
  CHECK: node scripts/inspiration/check-data.mjs notes
  EXPECT: NOTES OK
  EVIDENCE: 67 notes kept verbatim, NOTES OK, 14 Dec.

- [x] G3: Every element bookmark carries at least one element type from the fixed list.
  CHECK: node scripts/inspiration/check-data.mjs elements
  EXPECT: ELEMENTS OK
  EVIDENCE: 215 elements tagged, ELEMENTS OK, 14 Dec.

- [x] G4: Every saved website was captured (screens plus hover tests) or is marked unreachable with the reason.
  CHECK: node scripts/inspiration/check-data.mjs capture
  EXPECT: CAPTURE OK
  EVIDENCE: 115 sites: 91 captured with screens and hover tests, 24 marked unreachable with the reason (dead address, error page, bot check or a page with nothing on it). CAPTURE OK, 14 Dec.

- [x] G5: Every captured website has a breakdown of at least four elements, each with a type, what it does, how to use it and where it was seen.
  CHECK: node scripts/inspiration/check-data.mjs breakdowns
  EXPECT: BREAKDOWNS OK
  EVIDENCE: 91 breakdowns of 4 to 8 elements, 9 sites the page itself blocked. BREAKDOWNS OK, 14 Dec.

- [x] G6: No dash or Oxford comma in any visible copy of the data or the page.
  CHECK: node scripts/inspiration/check-data.mjs copy
  EXPECT: COPY OK
  EVIDENCE: 4210 strings clean, including site titles and descriptions. COPY OK, 14 Dec.

- [x] G7: The page passes his tool checker at five widths.
  CHECK: node scripts/inspiration/run-toolcheck.mjs inspiration/index.html
  EXPECT: tool-check passed
  EVIDENCE: tool-check passed on the inlined page, 14 Dec.

- [x] G8: Every view, filter, search, detail panel and collapse works at desktop and phone width with no script errors.
  CHECK: node scripts/inspiration/check-ui.mjs inspiration/index.html
  EXPECT: UI OK
  EVIDENCE: UI OK at 1440 and 390 after fixing the phone sheet scroll and its hidden close button, 14 Dec.

- [x] G9: Screenshots of the page at phone and desktop width reviewed by eye against his tool look.
  EVIDENCE: Reviewed elements grid and site detail at 1440, list and detail sheet at 390. Fixed hover crops filling tiles as zoomed text; they now sit whole in the tile. 14 Dec.

- [x] G10: The work is committed and pushed to claude/vibrant-darwin-s0l7ip.
  CHECK: node scripts/inspiration/check-pushed.mjs
  EXPECT: PUSHED OK
  EVIDENCE: PUSHED OK at commit c25d9cb, 14 Dec.
