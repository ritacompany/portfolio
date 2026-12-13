# Fix: the final pass board asked him about items he had already ruled on

Status: not verified

## Evidence
Bad output: the 29 Nov board (https://claude.ai/artifact/Jdq9qMyx2ANdgKE2pPdATo, version 1) put 20 items to him as needing his call. His notes on it: "i thought i told another chat to fix this" (end bar labels), "i also thought i aleady settled this?" (tablet Learn more), "I just fixed this too" (testing typos), "figure out what the heck is going on and how you're missing so much".
Expected: only items with no ruling of his on record; settled items carried out without asking; any item where a ruling exists but the work is missing named as such.

## Chain
Input: the rulings that exist in git were reachable (a search of every branch on 29 Nov found them: his 24 Nov phone Learn more rule in site/css/home.css, the 20 Nov ending yes 2022028, the 12 Nov Capacity yes c69ecb6, the 17 Nov Resume call 822b295). The end bar wording and the typo fix are in no branch, no report and not in his Figma frames (read 29 Nov): they were given outside this account's sessions and never reached the repo.
Instruction: the lead brief (LEAD_BRIEF.md step 6) says "Only items that need his call". The child prompts (prompts/*.md) say mark each finding "needs his call" for taste, copy or a change to something he approved. Neither asks anyone to look for an earlier ruling.
Loaded: both were read; the lead and children followed them.
Conflict: none found in LEAD_BRIEF.md, prompts/*.md, CLAUDE.md, portfolio-rules.md.
Enforcement: nothing. "Needs his call" was each child's own label; the lead verified checks and pictures, not history.
Check: a search of the branches for his rulings on each item before the board was built (done after the fact by a subagent in about three minutes).

## Causes
- Cause 1: no step searched his past rulings before an item went on the board | For: the after the fact search found rulings on 6 of 21 items, including one the board contradicted (Learn more alignment) | Against: it would not have found the end bar wording or the typo fix.
- Cause 2: rulings given in his other account or another chat that never land in git | For: end bar wording and typo fix are in no branch, report or Figma frame | Against: covers 2 of his 3 complaints only.
History: 27 Nov fix record (Figma location moves between accounts) is the same shape: state held outside the repo. No earlier fix for asking settled questions.
Chosen cause: both. Cause 1 is ours and fixable here; cause 2 needs his rulings to reach the repo.

## Layer
Layer: 2
Why not earlier layers: 1, nothing conflicts or is stale.
Replaces: n/a

## Check
Check: yes/no for a reviewer given the board and the branch search: does any board item have a ruling of his on record that the board neither cites nor follows?
Result on bad output: FAIL. Version 1 asked about The test ending (his yes 20 Nov), the Figma placeholder (his yes 12 Nov) and tablet Learn more against his 24 Nov rule.

## Change
Files changed: reports/final-pass-2026-11-28/board/index.html (version 2: the two settled items dropped, four items with a clear source moved into the plain fixes batch, the Security item cites the 28 Oct hide). Proposed, not yet applied: the child prompt template carries a "Prior rulings" line per finding that needs his call (quote and commit, or "none found in" the places searched), and the lead runs one branch search for rulings across the whole board before publishing.
Instruction lines: +0 / -0 (proposal not applied)
Net growth reason: n/a

## Verification
Fresh run: not run. The pass is stopped at his word, 29 Nov.
Before: version 1, 21 items, 20 asking him.
After: version 2, 15 items; the subagent search is the evidence for which were removed.
Check result after: not run by a separate reviewer.
Second case: none.
Enforcement test: n/a

## Report
Unverified: the proposed brief change is not applied or tested in a fresh run. Cause 2 cannot be fixed from here: a ruling he gives in another account reaches these sessions only if it lands in the repo or he repeats it.
