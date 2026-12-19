# Fix: round 7 boards ignored their references' layouts

Status: not verified

## Evidence
Bad output: the first round 7 (kept in docs/rebus/canvas/round7-v1/). Board 51 "Bands" was eleven flat colour bands, one tag each with a pink tile, and nothing else. The GASS reference has label rows with small text and a rule, a light rule on top of each band, caps sitting flush on the band bottom, tiles cut by the frame, a header strip and a floating object. All nine boards were the same template (a tag, a placeholder, left aligned, one size).
His words, 18 Dec: "u took no influence from the layouts whatsoever which is a primary thing ur supposed to be doing here ... the black section with lines on top, the spacing on top and bottom of red section, the pattern with the small text ... none of it is here."
Expected: each board adapts its reference's structure, alignment, rules, label rows, small text, spacing, letter spacing and balance of white space, with his tags and pictures in place of the reference's words and images.

## Chain
Input: yes. All nine screenshots were opened full size and measured before drawing (type size, empty share).
Instruction: BRIEF.md said "one board per reference" and listed the round 3 method, but it named only type scale and white space as what to take from a reference.
Loaded: yes, BRIEF.md was read and its checks were run.
Conflict: BRIEF.md's rules ("first line on a grid column", "picture between every two tags", "no chips") are all things the boards must do; nothing said what of the reference they must keep beyond scale. The quality check rewarded the template.
Enforcement: check-round7.mjs measured words, placeholders between tags, pictures in the line, grid, height and spills. None of them looked at the reference.
Check: nothing compared a board with its reference. The only comparison was my own glance at the board alone.

## Causes
- Cause 1: no step compared the board with its reference item by item | For: no side by side image or anatomy list existed; v1 passed every check | Against: none found.
- Cause 2: the checks measured only his constraints, so the cheapest board that passed them was a template | For: all nine v1 boards share one structure and all passed | Against: the checks were never meant to measure fidelity, so this is the same gap seen from the check side.
- Cause 3: his rules (whole words, no new text, all caps, medium) made some reference traits impossible | For: GASS run-off words and label text could not be copied as is | Against: v1 also dropped traits those rules allow (rules, label rows, header strip, alignment).
History: fixes/2026-12-18-rebus-round4-regression.md (references dropped in round 4) and 2026-12-18-rebus-chips-and-case-came-back.md. This is the third fix in the same area, so the setup changes rather than a rule.
Chosen cause: 1, with 2 as its mechanism.

## Layer
Layer: 4
Why not earlier layers: the review runs outside the drawing agent, with layer 2 support (anatomy list, side by side tool, balance check). 1, nothing conflicting to delete; 2, the source fix (anatomy list, side by side tool, balance check) is in, but a list the drawer checks alone is self review; 3, moving the step does not stop it being skipped.
Replaces: n/a

## Check
Check: `node scripts/rebus/check-balance.mjs` (empty share and main type against each reference) and `node scripts/rebus/check-review.mjs` (a reviewer who did not draw the board says yes to every anatomy bullet in docs/rebus/ROUND7-REDO.md; verdict newer than the board).
Result on bad output: FAIL. check-balance on v1: "Bands.dc.html: main type 104px is more than 25% from the reference's 140px", "Pills.dc.html: empty 54% is more than 12 points from the reference's 73%", "Swap.dc.html: empty 43% ...", "Things.dc.html: empty 39% ...", "Editorial.dc.html: empty 52% ...". check-review: "Bands: no review" for all nine.

## Change
Files changed: docs/rebus/ROUND7-REDO.md (anatomy per reference and the method), scripts/rebus/sbs.py, scripts/rebus/check-balance.mjs, scripts/rebus/check-review.mjs, scripts/rebus/check-round7.mjs (data-label small text, text-only spill), docs/rebus/GATES-round7-redo.md, the nine boards.
Instruction lines: +38 / -0
Net growth reason: the anatomy lists are the per reference spec the drawer and the reviewer both work from; there was none.

## Verification
Fresh run: not done. The redraw was made in this same session (not a fresh context), and the independent review could not run this turn because the session's sub-agent cap was used up by a failed launch.
Before: v1 boards (round7-v1/), check-balance FAIL as above.
After: nine redrawn boards; check-balance prints "balance ok"; check-round7 words, between, flow, brief, grid, tall, render all ok.
Check result after: check-review FAIL ("no review") until the reviewers run.
Second case: none yet.
Enforcement test: check-review fails on a missing verdict and on a board edited after its verdict (mtime rule); not yet shown on a "no" verdict.

## Report
Unverified: the reviewer pass (G5 in GATES-round7-redo.md) and his own review. The next turn runs the nine reviewers, fixes every "no" and re-runs check-review.
