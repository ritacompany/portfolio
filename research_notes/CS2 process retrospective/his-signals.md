# His signals on CS2: dated log, rounds to approval, edit load

Scope: 26 Oct to 28 Nov 2026, with the 10 to 22 Oct pre restart record as contrast. Labels: CONFIRMED is his own words as a record quotes them; PARAPHRASE is a session summarising him; INFERENCE is mine. Every entry has a pointer (commit hash, file and line, or collection and doc id). All paths are in /home/user/portfolio.

## Limits of this evidence (read first)

1. The canvas notes could not be read. Artifact MVBwcVxzgtZvVmdsWE9C37 is not in this account's artifact list (205 artifacts checked across both pages of `list scope all`). ArtifactData `list` on collection `notes` failed twice: first a classifier lookup 404, then "db read failed (invalid_argument): no such artifact, collection, or document (or no access)". So his A B C sticky notes are not in this file. The canvas is probably owned by the other account. INFERENCE.
2. Only fragments of those notes survive in git. One is in `.cs2-canvas/spec.md:173` (first committed in 182566e, 28 Oct), a `notes:` line under a draft block: "why does my personal experience and life and thoughts come into play ever? no no no. this is stupidly written." Authorship is INFERENCE (the field is the canvas note slot). The rest of his canvas judgments appear only as session paraphrases in `reference/cs2/versions/*.md` and HANDOFF history.
3. Direct praise is rare in the repo. Records favour corrections because fix records are written on failure. The positive signal is mostly behavioural (first show yes, batch approvals), so the "best experience" claim rests on INFERENCE from rounds and approval pace, not on his quotes.
4. His tactics and review page marks live in ArtifactData collections (`marks`, ids `tz-*`, `tw-*`, `he-*`) on other artifacts. Not read (not asked, and some pages were not listable). The count of accepts and rejects on the 71 finding review of 7 Nov is therefore unknown.

## A. Positive signals

| Date | Signal | Label | Pointer |
|---|---|---|---|
| 26 Oct | Action Hub block approved after an A and B pick; handed straight to the next block. | PARAPHRASE | 49a0c33, d6b4977 |
| 26 Oct | Calendar setup: B picked, short paragraphs. | PARAPHRASE | ee6ed75 |
| 27 Oct | Scheduled times move into the schedule view block, "approved" (the same merged block was rejected next day, see B). | PARAPHRASE | 17690d7; HANDOFF at c1e8082 |
| 3 Nov | Buffer flow approved in 3 rounds, pasted into his frame himself. His reply: "Great, section complete". | CONFIRMED (quote) | `reference/cs2/versions/buffer-flow.md:3`; `fixes/2026-11-03-start-of-week-repeated-rollover.md:18` |
| 3 Nov | Start of week approved at round 7 with the headline he picked, over his own column text. | PARAPHRASE | 8984e55; `versions/start-of-week.md:3` |
| 4 Nov | He kept his own rail paragraph; "he said it was fine". He also switched the voice pass to humanizer ("closer to his tone"). | PARAPHRASE | `versions/action-hub.md:44`; `versions/pathway-page.md:90`; HANDOFF at 58a8317 |
| 4 Nov | Action Hub round 5 kept almost whole. His edit: keeps paragraphs 1 and 2, moves one sentence, deletes the rest of paragraph 3, edits in Figma himself. | PARAPHRASE | `versions/action-hub.md:72-74`; b6862b4 |
| 5 Nov | Falling behind round 7 "He approved it"; then round 8b "going with B" after three versions (his comment: B too detailed, headline slightly long). | PARAPHRASE | HANDOFF at 58a8317; `versions/falling-behind.md:26-31`; 35bd1ac |
| 5 Nov | Action Item page: "he thinks what he has is fine"; leave it. | PARAPHRASE | HANDOFF at 58a8317 |
| 8 Nov | Tactics pass: yes to all nine proposals plus cards 03 and 04, then yes to all 16 round 3 items, then two cut only proposals accepted. First show approvals each time. | PARAPHRASE | `review-2026-11-07/final-copy.md:3`; HANDOFF at a7a7d52 and c59cb1e; 1dc70ad |
| 9 Nov | Hero and ending as blocks: picked at the first show (hero A, ending C). | PARAPHRASE | 5ddc08c |
| 11 Nov | His audit of the built page: both sources lines cut, several motion items settled with picks (Foundation wipe, curtain A). | PARAPHRASE | 0253bd6; HANDOFF at 5b6559d |
| 12 to 16 Nov | Picks taken at first show: ending A (12 Nov), curtain A, Foundation rows, capacity cursor demo option A (16 Nov). | PARAPHRASE | 121d909; 9084a83; 857261a; 76c1c9f |
| 20 Nov | His yes on the example results ending (asked 14 Nov). | PARAPHRASE | 2022028 |
| 27 Nov | Review board batch: PRs #24, #35, #36, #37 merged "his approval on the review board", #38 "approval with changes", #56 yes. 28 Nov: "everything approved onto main (his yes)". | PARAPHRASE | 87bd640, 4edc2af, db5724c, 173f01b, 09eb968, 40eaca5, 50b1455 |

Pattern in the positives (INFERENCE): yes comes at first or second show when (a) he has already set the block's job in one sentence, (b) the session worked from his own wording or frame, (c) the artifact is one he can mark per item (review page with marks, review board with before and after) and (d) change is small and local.

## B. Negative signals and repeated corrections

| Date | Signal | Label | Pointer |
|---|---|---|---|
| 13 to 14 Oct (pre restart) | Fix records open on repeated misses: "each fix has been another rule"; "too much text, eyebrows missing again". | PARAPHRASE | `fixes/2026-10-13-cs2-writing-process.md:1`; `fixes/2026-10-14-cs2-blocks-and-eyebrows.md:9` |
| 21 Oct | A claim ("7 to 8 percent") passed review twice and was wrong; audience framing rejected as not his words. | PARAPHRASE | `fixes/2026-10-21-cs2-process-rebuild.md:6-20` |
| 24 to 28 Oct | Canvas note: "this is stupidly written." | CONFIRMED (author INFERENCE) | `.cs2-canvas/spec.md:173` |
| 26 Oct | Calendar block "thin and not tied to the framework"; he restated three rules: headline at least three lines, no research cited inline, headline never opens with the eyebrow's words. | PARAPHRASE | HANDOFF at 78816a1 and c1e8082 |
| 28 Oct | Merged schedule view block rejected (assumed a card opens, repeated moving a time, sold dimming). Three new versions rejected the same day (must explain one way sync and pay off earlier setup). | PARAPHRASE | HANDOFF at c1e8082; `fixes/2026-10-28-schedule-view-thin-content.md:15-18` |
| 29 Oct | Round 3 "failed his review": points split across A B C so each lost reasoning, text read as AI, he could not see where decisions went. Round 4 rejected: too little content, repeated the setup block, rewrote his approved Scheduled times copy. Rollover section dropped. | PARAPHRASE | HANDOFF at 2279b4d and af6ef2d; eea4415 |
| 3 Nov | Falling behind cards "over-explain, read like searching for something to say and lack logic". | PARAPHRASE | `fixes/2026-11-03-falling-behind-padded-cards.md:9`; `versions/falling-behind.md:128` |
| 3 Nov | Connections sketch drawn at wrong scale twice; "explaining the options not taken could confuse the reader". | PARAPHRASE | `fixes/2026-11-03-connections-sketch-wrong-scale.md`; `versions/falling-behind.md:149` |
| 4 Nov | Pathway page: round 2 "failed his note", round 3 approval withdrawn, round 4 still wrong (said what lives on the page, not what the page is). Five rounds. | PARAPHRASE | `versions/pathway-page.md:73,88,105`; 2dac326 |
| 4 Nov | Growth Journey image: hover tour too long, link line "ugly and offered as the only option"; paused as "pointless for now". Invented motion details he never specified. | PARAPHRASE | HANDOFF at 58a8317; `fixes/2026-11-04-falling-behind-invented-motion.md` |
| 5 Nov | Round 1 intro and ending "rushed and generic, think each block through"; Falling behind round 7 text "not good writing"; ending round 2 "these are stories, not an ending". | PARAPHRASE | `versions/falling-behind.md:43-46`; `versions/ending.md:59`; HANDOFF at 58a8317 |
| 5 Nov | Process corrections: a reader flag on an unclear line means reword, never cut; send whole blocks to paste, never fragments; keep his voice and change only what is broken. | PARAPHRASE | HANDOFF at 58a8317 |
| 9 Nov | "you don't just create a video of how something works... it needs to be built and tested and fine tuned." Edit tool: "this lets me change like nothing wth?" (both truncated in the records; build phase, not copy). | CONFIRMED | `fixes/2026-11-09-button-motion-skipped-studio.md`; `fixes/2026-11-09-edit-controls-narrowed-to-five-sliders.md` |
| 10 Nov | "this is probably the fourth or fifth maybe even sixth time I've said this" (card hover; the preview showed only one proposal). Build phase. | CONFIRMED | `fixes/2026-11-10-card-hover-never-reached-him.md` |
| 11 Nov | Ending version C "awful as an idea". | PARAPHRASE | `versions/ending.md:3` |
| 12 Nov | Filled in ending: "a wall of text", Haven's ending is two or three lines high, the point is to show the numbers, no research into how case studies end. | PARAPHRASE | `fixes/2026-11-12-ending-wall-of-text.md:5-9` |
| 12 to 13 Nov | Start of week carousel "still bad"; Haven tablet review found 12 issues the audit missed. | PARAPHRASE | HANDOFF at 5b6559d; `fixes/2026-11-13-haven-tablet-review-misses.md` |
| 26 Nov | "show a video, then build it so he can feel it": a page fade shipped on a written plan with no clip. | PARAPHRASE | 615b6e3 |

Clearest negative pattern (INFERENCE): the same four failures recur from 26 Oct to 26 Nov. (1) Text restates what an earlier block already taught. (2) Reasoning is thin or padded rather than decision led. (3) A session fills a gap he did not specify and presents it as his direction. (4) Work is called done on the session's own checks, before he has felt or seen the thing. Fix records name each as a self check passing while he rejected the result.

## C. Rounds to approval per block

Rounds counted from commit subjects and versions files; "round" means a draft shown to him that he answered. INFERENCE for all counts.

| Block | Rounds | Outcome | Pointers |
|---|---|---|---|
| Action Hub (26 Oct) | 1 (A and B) | Approved same day. Voice round 4 Nov: 3 rounds then he edited in Figma. | 49a0c33; 0bc3987 to ca8f9b8 |
| Calendar setup | 2 | B picked 26 Oct; finished in his frame text by 5 Nov. | ee6ed75; HANDOFF at 462769c |
| Schedule view | 6 or more (26 to 29 Oct), then 3 more on 5 Nov | Worst block. Approved once, then rejected four times, restructured. Reader check failed on new lines in all 3 rounds of 5 Nov. | HANDOFF at c1e8082, af6ef2d; 08da58b, 0bdf45e, 4ce0058 |
| Rollover (standalone) | 4 | Section deleted 29 Oct. | eea4415 |
| Buffer flow | 3 | Approved 3 Nov. | ccec088 |
| Start of week | 7 in one day | Approved 3 Nov. | 8984e55 |
| Falling behind | 8 plus 8b, then his v4 frame edits | Approved at 7, rejected as bad writing, redone to pick B. | 8219686, e929bbc, 35bd1ac; 8bacdaa |
| Growth Journey text | 2; image 2 rounds then paused | Image paused 4 Nov. | 9b97158; 9e5d5e3 |
| Pathway page | 5 | Approval withdrawn at round 3. | 2dac326, 27a50f0 |
| Action Item page | 3 | Left as his own. | 3eb4c60 |
| Intro and hero | 2 (5 Nov), then 1 block round | Pick B 5 Nov; hero A at first block show 9 Nov. | dfa9e3a; 5ddc08c |
| Ending | 8 or more across 5 to 20 Nov | Slowest after schedule view: rounds 1 and 2 rejected, A picked, C picked, C "awful", A again, wall of text fix, reader check rounds 1 to 4, yes 20 Nov. | 763e9f0, b86698f, df2c038, 5ddc08c, 121d909, 081eb6a, 2022028 |
| Tactics pass | 1 per round, 3 rounds | Yes to all items each time. | `review-2026-11-07/tactics/proposals*.json` (12, 16, 2 items) |
| 7 Nov copy review | 2 rounds, 71 findings | His only recorded comment was order; two findings withdrawn. Accept count unknown. | 58a8317, 0d2bf47 |

Fast versus slow (INFERENCE): fast when the block was local and he had named its job (buffer flow, tactics, hero) or when work started from his frame text. Slow when a block depended on blocks around it (schedule view, rollover, falling behind, ending) and a session drafted without the earlier blocks' promises.

## D. Edit load on AI text

1. 22 Oct edit of sections 7, 8 and 11. Diffed `37b194d^:reference/cs2/COPY_SO_FAR.md` against `reference/cs2/draft/COPY_EDITED_BY_CHADWICK_22OCT.md` by word (difflib). Section 7: 316 to 314 words, similarity 0.92. Section 8: 240 to 234, 0.89. Section 11: 114 to 111, 0.92. About 8 to 11 percent of words changed, nearly all phrasing and tidying ("done" to "would be due", "anytime" to "at any time", added "as a choice, without pressuring the person"). No block cut, no point added. His file also adds sections 1 and 2 that the pre edit file lacked. Label: INFERENCE (assumes the file is his edit, as its name and commit 37b194d say).
2. Other edits, all PARAPHRASE: Action Hub, one third of the side text deleted and one sentence moved (`versions/action-hub.md:72`); Start of week, his own column text kept over the draft (`start-of-week.md:3`); calendar setup body replaced with his frame text, only one fragment joined (HANDOFF at 58a8317); Capacity cut to his yes (c69ecb6); both sources lines cut (0253bd6); pasted hero kept his own Background words (5ddc08c).
3. Kinds (INFERENCE, small sample): cuts most common, voice second (his wording restored over the session's), structure rare (block order and layout he sets), facts rare. Nothing in these records shows him correcting a number.

## E. Reader check and the 7 Nov review

- 32 run folders under `reference/cs2/reader-check/runs/`. Block results: Action Hub voice FAIL, FAIL, FAIL, PASS (0bc3987, 1bf6dd3, b497bd2, 0793575); Pathway PASS at r2 and r4 and r5 (68deab6, e50a6f0), r3 FAIL on one question he waived (528064e); calendar FAIL in rounds 1 to 3 (0bdf45e, 4ce0058); ending PASS at round 4 (081eb6a); tactics final 13 of 15 blocks PASS (HANDOFF at a7a7d52).
- Real problems found that he then accepted (INFERENCE): the two tactics flags became cut proposals he accepted (1dc70ad); Action Hub r3 FAIL on two sentences, cut in r4 (b497bd2).
- Reader check missed what he rejected: Pathway r2 PASS but "failed his note"; Falling behind padded cards PASS (`fixes/2026-11-03-falling-behind-padded-cards.md:21`); round 7 PASS then "not good writing". At least three PASS texts rejected. He overrode it on his own text three times (rail paragraph, Aisha example, competitive analysis headline and card 02: `review-2026-11-07/tactics/GATES.md:16`).
- 7 Nov review found real fact problems against the archive (streak, two captions contradicting it, Focus Areas, Foundation order left to his call): `HANDOFF at 0d2bf47`. The streak finding matched his own 24 Oct ruling. He agreed the others in effect (final copy applied "his decisions": be0c413), but per item marks were not read.

## F. What was different at the end (INFERENCE for the retrospective)

By 20 to 27 Nov the work was in his own frame and then a built page, split into one branch per item, each shown as before and after at 390, 768 and 1440 (`docs/REVIEW_PREVIEW.md`, 07e515d, 249b210). He marked each item once and approvals merged the same day (section A, 27 Nov). Copy was already settled (9 Nov to 14 Nov) and the loop was closed with a proof gate before he saw anything. Contrast with 26 to 29 Oct: three versions per block on a canvas, copy drafted from research rather than his frame, and four rejections of one block.
