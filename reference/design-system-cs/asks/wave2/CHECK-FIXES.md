# Wave 2 check fixes

Line numbers are the lines before the change. Nothing in the spine, order or meaning changed.

| File | Line | Before | After | Check |
| --- | --- | --- | --- | --- |
| structure-a.md | 26 | a blank line between the two hero Body paragraphs | removed, so the second paragraph wraps onto Body (as structure-c.md already does) | structures: "Hero: line 27 is not one of the format's fields" |
| structure-a.md | 41 | Pressure: none (the part opens on the principle the layers follow) | Pressure: none | structures: "Pressure is none plus more words" and "every section carries a pressure" |
| structure-b.md | 26 | a blank line between the two hero Body paragraphs | removed, so the second paragraph wraps onto Body | structures: "Hero: line 27 is not one of the format's fields" |
| structure-b.md | 34 | Pressure: none (the part opens on what the system is) | Pressure: none | structures: "Pressure is none plus more words" and "every section carries a pressure" |
| structure-b.md | 62 | Pressure: none (the part opens on a principle) | Pressure: none | structures: "Pressure is none plus more words" |

structure-c.md needed no change.

## Checks that look wrong for this job (not edited)

1. loop/check.mjs structures: the format allows a hero Body of "one or two short paragraphs", but the parser ends a field at a blank line, so a real second paragraph fails as "not one of the format's fields". The fix above keeps both paragraphs' words but loses the paragraph break in the file. The check should accept a continuation paragraph inside Body.
2. reference/cs2/check-copy.mjs run with no flag on canvas-copy.txt prints CS2COPY_FAIL with two faults, both structural and CS2 only: no "Section: N" header and no "## " blocks. A file of one copy line each cannot carry either. Its word rules (dashes, Oxford commas, quotes, names, dates, AI vocabulary, two by two) pass: with --fragments, the mode the script provides for loose text, it prints CS2COPY_PASS. On a scratch copy wrapped into CS2 blocks, the only further faults were 23 bodies over CS2's 70 word limit (71 to 142 words); CS3's format asks for one short paragraph with no word cap, so those bodies were not cut.

## Second pass, on the revised structures

No structure file changed in this pass. On the files as they now stand, `check.mjs structures` printed STRUCTURES OK and `check.mjs frozen` printed FROZEN OK before any edit.

canvas-copy.txt was rewritten from the current files: 78 lines, one per Title, Meta row, Statement, Body, Eyebrow and Headline, with each hero Body's second paragraph joined onto its Body line so no copy is dropped. The previous file was stale (it held older hero, headline and meta row wording).

check-copy.mjs on it: with no flag, CS2COPY_FAIL with the same two structural faults noted above (no "Section: N" header, no "## " blocks), which a one line per copy file cannot carry; with --fragments, CS2COPY_PASS. On a scratch copy wrapped into CS2 blocks, the only faults were 17 bodies over CS2's 70 word limit; every word rule passed. Not cut, for the reason in item 2 above.
