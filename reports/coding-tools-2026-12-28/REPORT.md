# Coding tools that find faults before he does

28 Dec 2026. The page he reads is built from `page/tool.html` and `results.json` with `build-page.mjs`. This file holds the detail behind it.

## The pick

1. Two cold testers before any tool reaches him. Fresh Claudes that never saw the code use it in a real browser: one does a designer's jobs and judges the picture, one uses everything in odd orders. Prompts: `trial/prompts/tester-doing-jobs.md` and `trial/prompts/tester.md`.
2. The built in `/code-review high` before them, on the change.

Where it would live: one step in the "Before he sees it" check of the tool-defaults skill in claude-harness, with the two prompts beside it. It replaces the builder checking its own work as the final proof. Scripted checks stay, to keep a fixed fault fixed. Nothing is adopted until he says yes.

What would change it: he still finds a serious fault first on each of the next three tools.

## Results

Versions: A is bc6a549, B is d242d99, C is 6977450, today is 56a773a. Each known fault was first repeated by hand on the versions listed in `results.json` (`trial/reproduce.txt`, `trial/claims.txt`).

| Way of looking | Known faults found | Hit the cause only | Time a run | Asks of him |
| --- | --- | --- | --- | --- |
| Cold tester, his jobs (4 runs) | align (2 of 3 runs), white sides (1 of 1) | none | 13 to 24 min | nothing |
| Cold tester, odd orders (5 runs) | lost work, grid | grid, in one more run | 14 to 27 min | nothing |
| Second reader, `/code-review high` (3 runs) | grid | lost work | about 2 min | nothing |
| Random use, fast-check 5.0.1 (4 runs) | lost work | lost work, in A | 4 to 5 min, after 45 min of setup that ran out of time | nothing |
| Crash finder, Bombadil 0.9.0 (4 runs) | none | grid, in B and C | 1.5 min | nothing |
| TypeScript 7.1.2 and ESLint 10.17.0 (3 runs) | none | none | seconds | nothing |
| Playwright picture compare (3 runs) | none | none | under 1 min | nothing |

No way of looking found the wrong board or the missing margins.

How the credits were judged:
- Grid: the testers and the reader reached it by deleting the board, not by grouping it. The same thing goes wrong: the bar loses the board and the columns stay.
- White sides: the tester met it at a smaller window, where the words ran off the edge. Same cause, a board that does not follow the window.
- Bombadil's own settings never got past the page loading, because it kept reloading. It was run again with reloads off and clicks and common keys on the drawing (`trial/crash-finder.ts`). Those keys were chosen after the faults were known, so its result is flattering.

False alarms:
- Testers: 12 findings repeated by hand, 12 real. The change of lettering that several reported came from my copies missing his typeface. With the typeface in, the font warning does not appear.
- Reader: 9 claims tried, 8 real. The one not seen: emptying the name margin moves the names to the edge. One more could not be tried.
- Random use: most of what it reported was the bar covering the editor's own buttons, which is true and minor. Not every report was checked.
- TypeScript and ESLint: 40 to 49 complaints a version, none of them a fault he would see.
- Picture compare: four of four pictures flagged in every later version, all for changes he had asked for.

The random check already in `flat/check.mjs` was also run on B and C. It showed lost work in two of the three number seeds that ran to the end on C and in both on B, and never the stuck grid.

## The diagnosis, tested

Claim: the same session wrote the code and the checks, so only paths it had thought of were tried. It holds for the grid, align and the lost work: fresh eyes or random moves found all three. It does not explain the wrong board or the margins, which are about what he wanted. A written list of his jobs before the build is the only thing here that would cover those.

A second cause sits in the code: the bar recognises a box by its name, so renaming and duplicating each break it.

## Still in today's version

Repeated by hand on a copy, see lines starting 7104 and 7204 in `trial/claims.txt`: namesback, page2, undofull, dropinto, duplicate, renamebox, addshape, sliderundo, emptyfield, rangeenter, jump, overflow, smallfull, nudge, untouched, gridwidth. `trial/claims.mjs` holds the exact steps.

Bombadil also hit errors in the editor under the bar when file tabs are closed or switched ("Cannot pass deleted object as a pointer of type Paragraph"). What he would see was not worked out.

## Limits

- One tool, one day. The designer tester's prompt was improved after the first round missed align, so its result is partly fitted to these faults.
- The random test's writer was stopped at 45 minutes, before its own final pass.
- Testers were kept away from the code by instruction. Their logs were searched afterwards for the source files and none had opened them.

## Tools read about, not tried

`claims.md` holds each claim, its source and an independent check. Seven of the 19 were corrected by that check, and the page uses the corrected versions.

Swipe was searched in full on main: captures, SEEN.md, prompts, sources, skills, taste, layouts and code. Only two saved posts are about coding, both already known: one on constant refreshing and leftover old code, one on website security.
