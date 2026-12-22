# The checks that already existed, run 22 Dec 2026

`check-existing.mjs` runs each one again and compares it with the result written here. A FAIL recorded here is a finding, not a pass.

| Check | Result | Why |
|---|---|---|
| handoff transcripts | FAIL | The child transcript stops at 04:49 on 19 Dec and lacks three later messages (05:01, 05:06, 05:08), which hold the layout direction. |
| handoff brief | PASS | The brief is well formed. That does not make it current. |
| handoff approved | FAIL | It looks for the old version board of the system I designed, which left the canvas when the block moved into the Master. The approved text and the hand edit are in the live Master. |
| tactics already-built | PASS | |
| tactics the-system-i-designed | PASS | |
| copy Main | PASS | The live Master's words. |
| copy built-c | FAIL | One false alarm: it reads the board title "Already built" as a person's name. The page's own words pass. |
| guard cases | PASS | The canvas guard's own test cases. |

Also run once: `check-handoff.mjs pushed` failed only because this folder was not committed yet, so it is not compared. Setting it up and the hero have no walk file in `versions/`, so no tactics check covers them. The GitHub API gives the repository's visibility as public.
