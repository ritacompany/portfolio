# Fix: the rebus web reference hunt came back as hero sections, not rebuses

Status: not verified

## Evidence
Bad output: the review page claude.ai/artifact/XzDHT6WXLVyFkRpgSYkA5f, docs/rebus/references-web/finds.json at commit 7556dbf. 49 finds, most a hero with one headline and one picture: "A giant black PA wordmark runs off the right edge and is cut in half by a full-height photo" (Palazzo Monti), "The two words STUDIO and DIGITAL are pushed to the opposite edges of the top row with a distorted 3D phone object" (Nudot), "A portrait tile splits SAMANTHA and HUMPHRY". My own calls marked 20 of them "a rebus". His words: "99% of these are hero sections. It's literally not at all what we're doing. The only one and the one I like is like the gas records one."
Expected: blocks where many words of big type run line after line with several pictures set in the flow between them, as in GASS Records (bands of titles with picture stamps between the words), because his section is 11 tags set as a wall of caps with pictures among them.

## Chain
Input: partly. His 17 references (Rebus.zip) are not in this container; docs/rebus/BRIEF.md and fixes/2026-12-17-rebus-options-method.md describe them ("type that fills the frame, tight leading, cut out objects overlapping the words, letters swapped for pictures"). I did not open them or ask the rebus session for them before writing the hunt brief.
Instruction: the task said "type with images set inline between or inside words, pictures standing in for letters, word stacks with photos interleaved, scattered words and images over a tall scroll". No line said what is NOT a rebus.
Loaded: yes, the task and BRIEF.md were read at the start of this session.
Conflict: my own brief (scratchpad brief.md) turned the examples into eleven "moves" (A to K), several of which a one word hero satisfies: "G split by image: a headline split or broken apart by an image", "B picture for a letter", "C image inside letterforms", "K other". It said nothing about how many words a find needs.
Enforcement: none. Agents self-checked their shots against my move list, which heroes pass.
Check: my contact sheet review asked "is the shot blank or walled", not "is this a rebus", so it passed 49 of 49.

## Causes
- Cause 1: the hunt brief defined a rebus by single moves without a word count or a fail list, so a hero with one word and one picture qualified. | For: 25 of the finds are in groups G, B, C or K with one word or one name; agents cited the group letter as their reason. | Against: none found.
- Cause 2: no look at his own references before writing the brief. | For: the move list was written before any reference was seen; the earlier fix record for this section names the same gap (reference analysis at thumbnail size). | Against: the task text itself listed single word moves ("pictures standing in for letters").
- Cause 3: search seams that surface heroes. | For: every gallery lists sites by their first screen, and agents screenshot at scroll 0. | Against: Possible Monuments and GASS came from the same galleries.
History: fixes/2026-12-17-rebus-options-method.md (references read too small), fixes/2026-12-18-rebus-chips-and-case-came-back.md. Both failures were not reading his references closely; this repeats it at the search stage.
Chosen cause: 1, with 3 feeding it. The brief let heroes pass and the sources serve heroes first.

## Layer
Layer: 2
Why not earlier layers: layer 1 does not apply, nothing contradicts a stricter definition; the fault is in the source brief the agents work from.
Replaces: n/a

## Check
Check: reviewer question for a separate agent, per screenshot: "Are at least four words of big display type and at least two pictures visible, with the pictures sitting in the flow between the words at about the same size, rather than one headline with a picture behind, beside or splitting it?"
Result on bad output: FAIL. 6 of 49 pass on my read of the contact sheets (GASS, Possible Monuments, Replicate, OWO, Maurice Moynihan, Uxerflow); 43 fail as one word heroes or collages. The separate reviewer run was blocked by the per message agent cap and has not run.

## Change
Files changed: scratchpad brief2.md replaces brief.md for the hunt: a three part test, a list of fails, GASS as the model, and an order to scroll past the hero.
Instruction lines: +22 / -20
Net growth reason: the fail list and the test are new; nothing in the old brief covered them.

## Verification
Fresh run: three new hunt agents in fresh contexts with brief2.md only (music and culture, studio about blocks, editorial and foundries). Output to docs/rebus/references-web/raw2/.
Before: 49 finds, about 6 pass.
After: 7 finds from the three fresh agents (6 unique): Editorial Story, Video in Text, ROVE, Geoform, OHAKO, The Rechabite. Each is a run of four or more big words with two or more pictures in the flow.
Check result after: PASS on my read for all 6 unique finds (contact sheet r2.png in the scratchpad). Not yet confirmed by a separate reviewer.
Second case: three different seams (music and culture, studio about blocks, editorial and foundries) each returned only passing finds, 2, 3 and 2.
Enforcement test: n/a

## Report
Unverified: the check after the fix was applied by me, the session that wrote the fix, not by a separate reviewer; the project agent cap blocked a fourth agent this round. His own review of the 12 on the page is the check that counts.
