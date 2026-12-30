# Gates: what the harness is, round 1

OWNS: reference/design-system-cs/versions/what-the-harness-is/**, reference/design-system-cs/reader-check/what-the-harness-is-r1/**

Scope: versions A, B and C of the full section on one private page, checked, with a pick. Run from the repo root.

- [ ] G1: The page shows the exact words of all three versions, each one under the end of "Setting it up" word for word, with headlines at three lines, no dashes or Oxford commas and nothing spilling at phone, tablet and desktop width; tabs, notes and send back work
  CHECK: node reference/design-system-cs/versions/what-the-harness-is/r1/check.mjs page
  EXPECT: PAGE_PASS
  EVIDENCE: pending
- [ ] G2: Every version carries every point, and no two share more than 70% of their words
  CHECK: node reference/design-system-cs/versions/what-the-harness-is/r1/check.mjs copy
  EXPECT: COPY_PASS
  EVIDENCE: pending
- [ ] G3: Three cold readers passed the exact words on the page, on every version
  CHECK: node reference/design-system-cs/versions/what-the-harness-is/r1/check.mjs readers
  EXPECT: READERS_PASS
  EVIDENCE: pending
- [ ] G4: For each version, a fresh reader who saw only the page down to the end of this section says what a harness is, why it was needed, what it does to a screen and what Chadwick does in it, with no hint, and a separate judge scores every answer right against the points
  EVIDENCE: pending, not run: the sub-agent limit for one turn was reached
- [ ] G5: The canvas, the Flat board and the scroll page are unchanged, nothing ran in FLORA and no Mondai file or passage is in this branch
  EVIDENCE: pending
