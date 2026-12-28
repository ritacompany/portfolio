# He landed on a home screen and his board was replaced

Status: not verified

## Evidence
His words, 28 Dec: "i was put into some weird home screen i ddint even know existed yet and i think somehow the work got deleted".
The copy beside the page at 21:50 UTC held his board, 3061 tall with his safety net copy beside it. The one at 22:01 held an old squeezed board, 900 tall with the boxes above the top edge.

## Cause
The editor underneath has file tabs, a home screen and a list of recent files. The page saved whichever file was in front. An old copy opened from the home screen carries the same ids, so it was saved over his board. How he got to the home screen is inferred: the house icon sat at the top left.
The only copy beside the page was the latest one, so a bad save replaced the good one.

## Change
Layer: fix the source. The tabs are hidden, the page holds on to his one file and goes back to it by itself, and an older copy is kept beside the page every five minutes. Claude can put a copy back, once, and what was there is kept.
Files changed: flat/board.js, flat/keep.js, flat/check.mjs
Instruction lines: +0 / -0

## Verification
Check: `node check.mjs BUILD_DIR home` prints HOME_OK. It sends the page to the home screen, a new tab and a closed file.
Not verified until he opens the page and says his board is back.
