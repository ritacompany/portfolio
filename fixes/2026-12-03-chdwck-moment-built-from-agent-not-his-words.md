# Fix: the CHDWCK moment was filmed from a helper agent's direction, not from his words

Status: not verified

## Evidence
Bad output: docs/motion/home-chdwck-moment/state_list.md row "0 to 0.30 | The hero holds still. The lede fades and lifts 16 px, then the city, then the move line" and style_guide.md "The text above leaves first, in reading order". The clip showed the two text blocks leaving on their own before CHDWCK did anything.
Expected: his words, 3 Dec: "something to happen with the CHDWIC or WCK and like the text above". His correction, 3 Dec: "I've never asked you to make the two separate text sections above that disappear first. I kind of imagine it like going up or something like floating out of view or like disintegrating... and then I think select work should be parallax and like stay in place and go behind the imagery".

## Chain
Input: yes. His message was in context.
Instruction: motion-rules.md says write style_guide.md "from a reference"; it does not say his own words are the spec.
Loaded: yes, motion-rules.md and the code-motion skill were read before building.
Conflict: reports/swipe-review-2026-12-03/TRANSITION.md direction B ("the text above leaves first") was written by a helper agent and read as if it were the brief.
Enforcement: nothing ties a state row to anything he said.
Check: none. The review round asked whether the clip matched the state list, and the state list was the thing that was wrong.

## Causes
- Cause 1: the style guide had no slot for his verbatim words, so the helper's paraphrase became the spec | For: style_guide.md "His ask" line is a paraphrase; the "Take" list adds the reading-order fade with no source | Against: his sentence was quoted in the TRANSITION brief.
- Cause 2: the review compares the clip with the state list, never with his words | For: review_log.md round 1 found no problem with the text fade | Against: a fresh eyes reviewer would also have seen only the state list.
History: fixes/2026-11-26-page-fade-built-before-clip.md (clip first rule); a different failure (order of build), not this one.
Chosen cause: 1, with 2 making it invisible. The state list is the spec the review trusts, and nothing tied it to him.

## Layer
Layer: 3
Why not earlier layers: 1, no two sources conflict on file, the helper report is not a rule; 2, the template for style guides is the source, and that is this change.
Replaces: n/a

## Check
Check: node scripts/motion-check-source.mjs docs/motion/<piece>/state_list.md fails unless the state table has a "From his words" column filled on every row with a quote in his words or the word "added" (an addition he has to OK).
Result on bad output: FAIL (the old state list has no such column).

## Change
Files changed: docs/motion/home-chdwck-moment/style_guide.md, docs/motion/home-chdwck-moment/state_list.md (rewritten for his correction), scripts/motion-check-source.mjs (new)
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not run. This session hit its limit on helper agents, and a new session could not be started from it.
Before: "The lede fades and lifts 16 px, then the city, then the move line"
After: the new state list, every row sourced to his words or marked added
Check result after: PASS on the new state list (see the check output in the commit)
Second case: not run
Enforcement test: n/a, the check is run by the session, not a hook; it is not wired into motion-check yet.

## Report
Unverified: a fresh session building a new motion piece from his words has not been run against the check, and the check is not called by the site hook. He decides whether to wire it into motion-check.
