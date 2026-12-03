# Fix: hero sketches keep coming back robotic, flat and stiff

Status: not verified

## Evidence
Bad output: every hero round from v3 (17 Nov) to the cartoon round (27 Nov). The pipe is a front-on technical drawing, stems leave three grips as near straight lines in a fan, every bloom faces the camera, puffs sit on ruler straight sticks, and the flowers sit next to the hardware instead of growing out of it.
His words, 25 Nov: "this is like drawn like a blueprint too much". 27 Nov: "the swooping of like the noodles ... They don't seem natural at all." 3 Dec: "things were just figured like robotic and like straight lines ... it didn't look like natural in terms of the layout. And it didn't really follow that biomechanical look".
Expected: one cartoon sketch where stems grow like plants, cables turn into stems and wrap things, blooms tilt and overlap, and the whole top reads as one living cluster, as in his two sources (Sync Next 23 and Cable flower).

## Chain
Input: yes. Both source images and all his notes were available every round.
Instruction: no line anywhere said what the picture should feel like. HANDOFF.md holds 60 part decisions and no description of the whole.
Loaded: the cartoon round read his 27 Nov feedback and turned "the swooping ... don't seem natural" into "stems nearly straight, one gentle bend only" (cartoon scene.js, bloom()).
Conflict: HANDOFF.md on main still lists the thin precious coral as his pick; he dropped it on 25 Nov. The 25 and 27 Nov work lived only in a side session notes folder outside the repo, so main never learned it.
Enforcement: gates checked parts, counts and containment. The look was one "by eye" gate marked by the agent that drew it.
Check: cartoon GATES G7 required puff stems to deviate under 6 percent from a straight line and flower stems under 20 percent with no S bend. The check enforced the robotic look and passed it.

## Causes
- Cause 1: the layout was never redrawn. Since v3 every round kept the same stem roots, grip positions and pipe, and only swapped what sat on top | For: his 25 Nov "Why are you still sticking so strictly though to the way things were laid out before? You're like not even moving the stems"; v6, collage and cartoon rounds share the same three grip positions | Against: the 27 Nov 3D round did move stems, and he still found it over the top
- Cause 2: feedback was translated into its literal opposite fix. "Unnatural swoops" became "straight", "3D" became photoreal 3D, "cartoony" became stiff | For: the code comment "one gentle bend only" and check G7 | Against: none found
- Cause 3: gates measured inventory, never the look. Nothing could fail a stiff picture | For: all 11 cartoon gates passed on the picture he now calls robotic | Against: G10 was a look gate, but the maker marked it
- Cause 4: state lived outside the repo, so each session started from a stale handoff | For: fix-2026-11-25-concepts-from-stale-notes.md, the precious coral conflict | Against: none
History: fixes/2026-11-17 (cables outside the pipe) and fixes/2026-11-18 (flowers drawn not photographed) both fixed a symptom in one round and were never run fresh.
Chosen cause: all four. 1 and 2 made the picture stiff, 3 let it through, 4 lets it happen again.

## Layer
Layer: 2 (checks that fail the look) plus 1 (one brief replaces the stale "Next" in HANDOFF.md).
Why not earlier layers: there is no rule to delete; the missing piece is a description of the whole picture and a check for it.

## Check
Check: rounds/2026-12-03-round8/check.mjs measures stem shape (natural curve, no ruler lines, no kinks), variety (no parallel fans, varied tilts and heights), fusion (cables that become stems, wires that wrap) and depth (overlaps, something behind the pipe). An independent reviewer who did not draw the picture answers the look questions in BRIEF.md.
Result on bad output: run `node check.mjs control`; it must fail the 27 Nov cartoon round on natural stems, variety and fusion.

## Change
Files changed: prototypes/hero-sketch-reference/BRIEF.md (new, the one place for what the picture must be), rounds/ (the 25 and 27 Nov work copied into the repo), rounds/2026-12-03-round8/ (new round, checks and gates), HANDOFF.md (points to BRIEF.md).

## Verification
Fresh run: not done. Round 8 is drawn by the session that wrote the checks.
Before: cartoon round, his verdict robotic.
After: pending his look at round 8.

## Report
Unverified until he reacts to round 8, and until a fresh session draws a round from BRIEF.md alone.
