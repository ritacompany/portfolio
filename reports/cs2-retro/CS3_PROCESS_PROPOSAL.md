# CS3 process proposal
> Superseded for the writing process by `CS3_WORKING_LOOP.md` (28 Nov, his correction: the foundation is how the case study gets written, not the state of the design system work). Kept for the branch and hook details only.


For the next lead session on the design system case study (CS3). This is built on `reports/CS2 process retrospective.md` and fits CS3 as `research_notes/CS2 process retrospective/cs3-state.md` found it on 28 Nov. It is a proposal: no hook, CLAUDE.md line or process file has been changed. Shorthand: HAWK is `origin/claude/busy-hawking-pf14c4`, DRAFT is `origin/claude/design-system-cs-draft`, P is `reference/design-system-cs`.

## Where CS3 stands on 28 Nov

Done. Do not redo any of it:

- Outline 2 is reordered to Marques's shape on his yes of 28 Nov (8e62998; HAWK `P/draft/HANDOFF.md:32-34`): 1 opening (written last), 2 the agent test, 3 proving the checks, 4 what the system changed (4a colour, 4b layout and components as evidence), 5 the result, 6 ending (written last).
- 50 reference pages are judged against CS3 (`P/research/examples/COMBINED.md`).
- Numbers N1 to N32 are listed with marks and baselines where they exist (`P/NUMBERS.md`).
- Claim checks ran on colour, the content research and draft 1 (`P/versions/colour-claims.md`, `P/research/claim-check.md`, `P/draft/VERIFY.md`).
- The agent test before run exists: three runs on 22 Oct, in the Mondai repo (`design-system-ai/evidence/AGENT-TEST-BEFORE.md`).

Build nothing on these: colour round 1, rejected on 23 Nov (DRAFT handoff at 4e18840), and draft 1 of 7 Nov, superseded on 21 Nov (`P/outline-2/MATERIAL.md:10-15`).

First moves. They are ours, need no ask and go in this order:

1. Give CS3 one home. Merge draft PR #47 (HAWK into DRAFT), which keeps DRAFT as the one home, as the IMG handoff recorded under Decided on 21 Nov (a session's record, not his quoted words). Where the handoffs conflict, keep HAWK's text and add DRAFT's 23 Nov rejection under Decided. Then merge DRAFT to main, the way CS2 saved, so every session and the browser account read one state. IMG, VIS and CON carry the 7 Nov handoff. Before retiring them, list any file that exists only on those branches (`git diff --name-only`) and carry it over.
2. Write the rejection back in. `P/versions/colour.md:7` still says "His comments on each: none yet". Record his two reasons there: the copy read as AI, and he did not know why the case study had a colour section. Colour now lives in 4a as evidence under his 28 Nov yes ("the craft (colour, layout, components) folded in as evidence", HAWK handoff:32-34). That matches his reason. Round 1 copy is not reused.
3. Route sessions to CS3. Use the CLAUDE.md lines under Enforced by. Load fix-the-process and write a fix record first, because the cost guard requires both for any edit to a process doc.
4. Ask the one open call under Waits on Chadwick.
5. Run the comparison in `P/research/examples/STRATEGY.md` (baseline page, lenses A to E, gap matrix). He asked for it on 24 Nov: "what our case study has, what it doesn't have, what it needs, the flaws" (session PBZVwo8S3BcMnrXV, uuid 8f53293f). It has not been run (HAWK handoff:19-20). Its output is a section plan for sections 2 to 5: content only, no layout.
6. Write content blocks in the new order: agent test, proving the checks, system changes, result. Start each one only after he names it.

## Keep

| Practice | Evidence it worked in CS2 | In CS3 |
|---|---|---|
| He names each section and its job before anything is drafted | The fast CS2 blocks were the scoped ones. Buffer flow took 3 rounds and ended "Great, section complete" (`reference/cs2/versions/buffer-flow.md:3`). The tactics pass got yes to every item at first show (`review-2026-11-07/final-copy.md:3`). The CS3 colour section he never chose was rejected (uuid ca9f2b7b, 23 Nov) | The section plan proposes and his naming starts the draft. Record his naming in the handoff with a date |
| Content first, story last | His words, 21 Nov: "start doing our sections and things we want to talk about first, and then we can always add the story later" (uuid 921f194e). CS2 copy was settled 9 to 14 Nov, before the review he praised | Opening and ending are written last, as outline 2 already says |
| Start from his words | He changed about 8 to 11 percent of the 22 Oct AI copy built from his material (his-signals.md:84). Rounds that rewrote his copy were rejected (HANDOFF at af6ef2d) | Sources in order: `P/ANSWERS.md`, the Decided by marks in `P/concept/DECISION-INVENTORY.md`, his approved CS2 copy as the voice sample for humanizer |
| One review surface, answered once per item | "this is a really great format make sure this is like saved that we do something like this from now on" (uuid 8f6b2309, 20 Nov). The 27 Nov batch approvals merged the same day (50b1455) | For content, one review page with per item marks stored in the page database, the 7 and 8 Nov format. Once there is a build, one page per width at 390, 768 and 1440 |
| Parallel sessions, one job each, under one lead | He asked for it twice (uuids e693c47f, 8f6b2309). The cost came when a child lacked the settled decision or kept acting after it was done (cloud-sessions.md items 11 to 13) | Each child brief carries the decisions it touches, its one job and the line that marks it done. The handoff names the lead session. A finished session says so and stops |
| One recommendation with the pick, one question or none | Picks taken at first show from 9 to 16 Nov (5ddc08c, 121d909, 76c1c9f). His words, 28 Nov: "here's what's next, and get my thoughts so I can decide" (session_01NtNprr1KUTmAsxgxHoouqp, uuid 2af5d88e) | Unchanged |
| Independent claim check before he sees anything | The 7 Nov review run with the product archive found fact problems he accepted (HANDOFF at 0d2bf47, be0c413) | CS3 already does this: colour had 24 claims and the 2 NO MATCH were fixed (`P/versions/colour-claims.md`). Use Sonnet for the checker, by model name |
| Gates first with unlazy, with planted mistakes | CS3 already has OWNS, CHECK, EXPECT and EVIDENCE in every session folder (cs3-state.md:37) | Say in each gate whether it proves soundness or only that a record exists. `check-outline.mjs` only greps for the ruling string |
| Humanizer as the voice pass, run as the skill | He switched CS2 to humanizer on 4 Nov as "closer to his tone" (paraphrase, `reference/cs2/versions/pathway-page.md:90`). On CS3, 23 Nov: "this all needs humanizer" (uuid 230127e8) | Run on the final text of every version. Applying it from memory does not count |
| Full text of each version saved and pushed | Its stated purpose was that the other account could run the rounds from GitHub (WORKING_LOOP.md:46-47, 60519f5); no failure record traces to a lost version text | Already done for colour (`P/versions/colour.md`) |

## Change

1. **One home and one handoff, not five branches.** At least twelve sessions across five branches lost his 23 Nov rejection. HAWK says the comments are "not recorded here" (`P/draft/HANDOFF.md:10`). In CS2 the Figma pointer failure only stopped once the stored state was removed (d3b5796). The rule: before a session writes "not recorded", it checks git and every CS3 branch.
2. **Three versions only when a section's structure is open.** When he has named the job and the material is his words, show one proposal with the pick (Waits on Chadwick 2). Why: the CS2 approvals at first show came from single proposals (tactics, hero, ending, the 12 to 16 Nov picks). A B C rounds on blocks that were unscoped or depended on other blocks took 5 to 9 rounds (his-signals.md:63-76). The one CS3 A B C round was rejected. When three are shown, every version still carries every point (WORKING_LOOP.md:66-67).
3. **A section is drafted against its neighbours.** Read the accepted sections before it and outline 2's job line for the ones after, and put both in any child's brief. Why: the slow CS2 blocks were the ones that depended on other blocks, and reading his frame copy first was a prose step that nothing enforced (`fixes/2026-11-03-connections-sketch-wrong-scale.md`).
4. **The reader check is not a quality gate.** If it runs, it tests only whether a stranger can follow the terms. Before that, run it on CS2 texts he rejected and accepted and record what it catches. Why: it passed at least three CS2 texts he rejected, and the quality question added to it failed twice (process-timeline.md:226).
5. **No new rule without a check that first fails on the bad case.** A rule that cannot be checked goes in this file as one line marked judgment only. Why: WORKING_LOOP.md grew from 67 to 121 lines in six days, and 27 of 43 CS2 fix records are unverified (process-timeline.md:137, 205).
6. **No layout until he says so** (uuid c3a8cec5, 23 Nov). CS2's layout pool, canvas coordinates and block shape do not carry over.

## New for CS3

1. **Evidence from the private Mondai repo stays there.** The agent test protocol, the before runs, `compare.mjs` and the process folders live in `ritacompany/mondai` under `design-system-ai/evidence/`. Run and score the test from a session opened on the mondai repo, so Mondai's own hooks apply; Mondai's CLAUDE.md turns them off in a chat opened elsewhere. This repo gets only the number, its baseline, the method and a Mondai commit pointer, written into `P/NUMBERS.md`. Never copy Mondai text, transcripts or quotes into this public repo (CLAUDE.md evidence rules, `reference/cs2/CS2_PROCESS.md:70-73`).
2. **Numbers need baselines.** Every number in copy needs an N row with before, after, method and mark. A row without a baseline (N19, N20, N26 and N13 per `P/NUMBERS.md:313-320`) is not a claim. State it as a floor or leave it out. Why: CS3 is a scalability story (his 24 Nov words, relayed in 5248ef5), and he ruled the CS2 ending was there to show the numbers (paraphrase, `fixes/2026-11-12-ending-wall-of-text.md:5-9`).
3. **The agent test after run (N17)** uses three fresh agents, the `PROMPT.md` brief word for word and `compare.mjs` against the saved reference (`AGENT-TEST-BEFORE.md` item 9), under the same conditions as the before run. Record the result whatever it shows. A worse after run gets reported. It is not rerun until it looks good. It starts on his yes (Waits on Chadwick 1).
4. **The reference comparison is the section plan step** (first move 5).
5. **No frame means no frame based reader check.** If the comprehension check runs, its KNOWN file is built from accepted CS3 copy in page order (`P/versions/colour.md:235-238` explains why the CS2 form cannot run).
6. **A CS3 handoff check** with the headings Where it stands, Decided (his words), Open (his call) and Next action. Every Decided line has a date and a pointer. The check fails when any CS3 branch's handoff holds a Decided line the home handoff lacks.

## Enforced by

Of the CS2 hooks, the cost guard, the unlazy stop hook, the Figma build gate, the question box and `copy-check.sh` (dashes only) are the ones that hold anything on CS3 work (cs3-state.md:45-57). `usage-checkpoint.mjs` also fires in every session, but at high usage it tells a CS3 session to rewrite `reference/cs2/HANDOFF.md`, the wrong file. Every check proposed below must catch planted mistakes and pass one clean copy before its pass counts.

| Rule | Holds it now | Proposed exact change (not made) |
|---|---|---|
| CS3 work is committed and on main | Nothing. `cs2-unpushed-guard.mjs` watches `reference/cs2 .cs2-canvas` only (lines 11 and 15) | Add `reference/design-system-cs` to both pathspecs. Change the block reason to name the case study whose files changed |
| Dashes, Oxford commas, quotes, colleague names and dates in CS3 copy | `copy-check.sh` catches dashes and `--` only. `check-copy.mjs` never runs on CS3 | Add a mechanical only mode to `reference/cs2/check-copy.mjs` without the CS2 block shape rules. In `cs2-copy-guard.mjs`, run it on `/reference\/design-system-cs\/(?:versions\|copy)\/[^/]+\.md$/`. Planted test: a copy of `P/versions/colour.md` with one of each mistake, plus a clean copy |
| Copy on a published CS3 page | Nothing. `canvas-copy-guard.mjs:17` matches `/cs2-canvas\.html$/` and CS3's file is `colour-canvas.html` | Change the pattern to `/(?:cs2-canvas\|ds-cs-[^/]+)\.html$/` and name CS3 review pages `ds-cs-<name>.html` |
| One handoff, no lost decisions | Nothing. `check-handoff.mjs` requires `# CS2 handoff` | New `P/check-handoff.mjs` as in New 6, run by `usage-checkpoint.mjs` at save. Change the checkpoint text, which names `reference/cs2/HANDOFF.md`, to name the handoff of the case study whose files changed |
| Sessions start from the CS3 handoff | Nothing. CLAUDE.md routes CS3 to TRACKER.md and LEDGER.md, which do not hold its state | After the CS2 paragraph in CLAUDE.md add: "**CS3 work (the design system case study):** read `reference/design-system-cs/draft/HANDOFF.md` and then `reports/cs2-retro/CS3_PROCESS_PROPOSAL.md`, nothing else first. Do not open TRACKER.md or LEDGER.md for CS3 work." In the browser paragraph add: "For the design system case study, read that handoff instead." This needs fix-the-process and a fix record |
| Claims checked before he sees copy | Per session GATES and judgment | New `P/check-claims-fresh.mjs`: each versions or copy file has a claims file with an independent verdict newer than its last edit and no unfixed NO MATCH. Run it from the copy guard path above. Planted test: a stale claims file and one NO MATCH |
| Numbers have baselines | Nothing | New `P/check-numbers.mjs`: every number in CS3 copy maps to an N row in `P/NUMBERS.md` with a baseline. Planted test: N19 used as a claim |
| Humanizer ran on the final text | Judgment only. No CS2 hook ever held the voice pass (`reference/cs2/HANDOFF.md:56`) | A line `Voice pass: humanizer, <date>` in each versions file, which the copy guard checks is newer than the text. This proves a record exists, not that the run happened |
| Gates first | `unlazy-every-turn.mjs`, which already fires on CS3 | No change |
| Sonnet or Haiku sub-agents, three per turn | `cs2-cost-guard.mjs`, which already fires on CS3 and refused one CS3 claim check agent (`P/research/claim-check.md`) | No change. Name the model on every agent call |
| Figma writes, including the scratch pages | `figma-build-gate.mjs`, which reaches every Figma write; his typed instruction opens it | No change. In a Mondai session, Mondai's own hooks apply |
| He names the section before drafting | Judgment only | None |
| One lead; children with one job and a done line | Judgment only | None |
| Three versions only when the structure is open; draft against neighbours | Judgment only | None |
| No layout until he says so | Judgment only outside Figma | None |
| No Mondai text in this repo | Judgment, plus the claim checker flags verbatim Mondai text. `archive-guard.sh` covers the CS1 files only | None |

## Waits on Chadwick

1. May the agent test after run add three "Agent test" scratch pages to the MVP Figma file, as the before run did? Yes means N17 gets a like for like after number; no means another file and a weaker comparison. My pick is yes, with the pages deleted after scoring and the test run from a Mondai repo session.
2. For a section he has already named, does he want one proposal with a pick, or three versions every time? One proposal means fewer rounds when the job and the words are already his; three every time keeps the CS2 loop as written. My pick is one proposal, with three only when the structure is open, because every CS2 approval at first show came from a single proposal.

The rest is ours and is not asked. Colour's place is settled by his 28 Nov yes. Which branch is home follows the 21 Nov handoff record naming DRAFT. Whether Mondai frames may be shown is treated as answered by `P/ANSWERS.md` item 15, "nothing is kept or hidden" (an inference in cs3-state.md:71), so update `P/outline-2/MATERIAL.md:75` and `P/GAPS.md:43` to match. Layout format is his to raise, and none of the next steps needs it.
