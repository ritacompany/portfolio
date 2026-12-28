# FLORA plan for the rebus objects

Written 2026-12-19, after the anchor run that should not have happened. Nothing else runs in FLORA until Chadwick approves this plan.

## What went wrong in the first run

- I ran Stage A from the pasted prompt without talking to you first.
- I used round 1's chrome toy prompt from `playbook.json`. The styles you defined today live in the gallery artifact's `context/` folder (STATUS, DECISIONS, STYLES-METHOD, TASTE-NOTES and your inputs). That gallery belongs to your other account, so this account gets "not found" on it. I should have stopped there and told you. I carried on instead.
- I also missed `incoming/RESEARCH-ROUND-2.md`. It sits on branch `claude/kind-gauss-jvevrv`, not on main, and it rewrites how route 1 prompts should be built.
- The result: 24 images (padlock, lightbulb and key, 4 takes each, in Nano Banana 3 and GPT Image 2.6 Sunburst) on the FLORA canvas "Rebus round A: anchors". They are not 3D and not angle studies. Each one is a separate roll of the same prompt, which is why they look like copies. None of them is a keeper. They stay on the canvas untouched until you say otherwise.

## The rule for every stage from here

Nothing gets generated until the step before it has your yes. Each stage ends with a lineup sheet, my scores against the written rules and a short pick list. You approve, then the next stage runs.

## Stage 0: get today's style work into this session (blocked on you)

Everything below depends on the styles you defined today and the models you liked. I cannot reach them from this account. Ways to fix that, best first:

1. On the other account, have a session commit the gallery's `context/` files into `research_notes/Personal branding rebus/context/` in this repo and push. Then every session on either account reads the same files.
2. Share the gallery artifact so this account can open it.
3. Paste the files into this chat.

## Stage 1: turn the styles into rules (no generation)

For each style you defined:

- **Model shortlist.** The models you said you liked come first. Nano Banana 3 and GPT Image 2.6 Sunburst only stay in if your notes back them.
- **Rig block, written once.** Round 2's format from FLORA's own set rules: reference contract, the subject line (the only line that changes), the rig (camera, lights, ground, framing), then a FAIL IF list that names visible defects, such as "FAIL IF the red edge appears on the left".
- **Scoring rules.** Round 1's 16 point rubric (reads as the word, legible small, material, light, camera, scale, isolation, originality), with the material, light and camera rows rewritten from your style definitions. A keeper scores 13 or more with no zero on the first two rows.
- **Good and bad examples.** Your liked and rejected images become the yardstick I score against. Board pins stay out of every generation call, as your rules say.

You review this page of rules before anything runs.

## Stage 2: anchors, small

- One object (padlock) per style, two takes per shortlisted model, from the approved rig block.
- I score every image against the Stage 1 rules and run FLORA's Brand Consistency Audit method (rules written first, the set read as a contact sheet, findings graded Reject, Fix or Flag).
- Anything under 13 gets one named fix through an edit with a keep clause, not a reroll. A defect that survives a real prompt change counts as a model limit, and that model drops.
- You get one lineup per style plus my top picks. Only after your picks do lightbulb and key run.

## Stage 3: the style routes

Round 2's order, all of it from your approved anchors:

1. Route 1: rig block plus anchors as references.
2. Route 3: Recraft Style Creator (1 to 10 anchors, Precise) feeding Recraft V4 Styles Pro, with your hex colors passed in.
3. Route 4: Krea 2 LoRA, only once 10 or more keepers exist.
4. Route 2 (Element) and route 5 (3D) are off unless you ask for them.

Each route runs on the anchors plus two unseen objects (stapler and snail), so we test whether the style transfers rather than copies.

## Stage 4: package the winner

Our own Technique built in Technique Builder: the object word as a text input, the anchors as fixed images, the rig block and FAIL IF list inside, an outer Batch node for the word list, then the audit.

## FLORA templates worth using, and where

From round 2's live read of your workspace:

| Template | Where it helps | When |
| --- | --- | --- |
| Icon Pack | Six words in one look on one sheet, from one style reference | Once anchors exist; a cheap look test, not production |
| Develop an Object | Description plus up to 4 reference images, one object out; closest built-in match to route 1 | Stage 3, tested once against our own setup |
| Texture Match | Pushes a drifted object back to the anchor's material | Fixing near misses in Stage 2 and 3 |
| Color Transfer, Image Recolor | Pulls a render back to the palette | Fixing near misses |
| Background Remover, Bria Guided Remove Background | Cutouts for Recraft output, which has no transparency | After route 3 |
| Technique Builder plus Batch | Packaging the winner | Stage 4 |

Left out on purpose: Relighting (cannot be steered to a set rig), Studio Shot (never returns 1:1), 3 Angle Shoot and Character Lock (angles, which nobody asked for).

## Research still owed

- Your style definitions and model picks from the gallery (Stage 0).
- Round 2's own open items: every route is untested on these objects, and Recraft's photoreal behavior is unknown.
- One correction: the archive README says cloud sessions cannot see FLORA. The connector works here; this session used it.
