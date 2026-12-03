# Fix: flower concepts were built from out of date hero notes and the old drawing

Status: not verified

## Evidence
Bad output: concept sheet version 1 (artifact 7SB2yJUtTjg26objVwZtNd) put pin 4 "Blooms on the coral" on a branch tip circle of v5-top-annotated.png, reopened the settled coral shape as a choice and grouped flowers into sets A, B and C. Chadwick: "I thought they were going to be on the stem, but you're like putting them in the ends" and "those right ones are supposed to be big blooming flowers for sure".
Expected: the newest drawing (v6), small flowers scattered on the coral surface and off the tips, big veined blooms on the right, settled parts left alone and several picks allowed.

## Chain
Input: no. The checkout this session read (branch wip/save-2026-11-20, head c432f34 of 24 Nov) was 11 commits behind origin/main (9cdc474, 25 Nov), which holds the coral, wire spray, noodle puff, box, cord, spring and palette decisions and build_v6.py.
Instruction: the session brief pointed to prototypes/hero-sketch-reference/HANDOFF.md in this folder. A saved memory says to fast forward the main checkout after pushing from a worktree.
Loaded: yes, the old HANDOFF.md was read at the start. The newer one was not read until this fix.
Conflict: the old HANDOFF.md already said "no flowers on the branch tips" and "Right side: nodding hellebore, but veiny", and I still left settled choices out of concepts A and B.
Enforcement: nothing. No step compares the checkout with origin/main.
Check: nothing tested the sheet against the recorded decisions before he saw it.

## Causes
- Cause 1: stale checkout gave old notes and an old drawing | For: 11 commits behind; v6-structure.png already shows sorrel off the tips and two big veined blooms | Against: the tip rule and the veined right side were also in the old notes
- Cause 2: I let the board picks refill every spot, including decided ones, and read a blank overall verdict on petal flowers as less liked | For: sets A and B had no veined big bloom; he had marked parts of petal flowers in detail without an overall verdict | Against: he asked to try concepts, which invites some reopening
History: fixes/2026-11-25-hero-color-on-stale-drawing.md (same day, old drawing used, status not verified, added a HANDOFF line and check_v6.py). That line lives in the newer HANDOFF.md, which this checkout did not have. The memory about fast forwarding the checkout was also not applied.
Chosen cause: both. Cause 1 put the old drawing and old coral on screen. Cause 2 broke up the big blooms.

## Layer
Layer: 2
Why not earlier layers: layer 1 does not apply because the two copies differ by age, not by a choice to resolve.
Replaces: n/a

## Check
Check: check_sheet.py in this session's scratch folder, run as python3 -I check_sheet.py index.html
Result on bad output: FAIL (not the newest drawing; reopens the settled coral shape; fixed sets; missing current picks; does not say where small flowers go; does not allow several picks)

## Change
Files changed: concept sheet rebuilt from origin/main files and published as version 2. No repo files changed because this session was told not to edit the repo.
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done. A fresh context needs a new agent, which he has not asked for.
Before: five spots on the old drawing in three fixed sets.
After: three spots on v6 with current picks marked and several picks allowed.
Check result after: PASS (SHEET_OK), same session
Second case: none
Enforcement test: n/a

## Report
Unverified: no fresh session has shown it reads the newest notes. The main checkout is still behind origin/main. Open for the lead session or Chadwick: bring the checkout up to date, or add a session start warning when it is behind.
