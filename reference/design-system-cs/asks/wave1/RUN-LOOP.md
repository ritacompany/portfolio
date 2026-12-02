# CS3 run loop

How CS3 runs from today to a finished case study: the stages, where Chadwick comes in, which checks run before he
sees anything, what stops the rewriting rounds and how every element stays in view. Owns A5, A6, A10, A11, A13 and
A16 of `../ASKS.md`. Written for the person who runs the next round tomorrow.

Status: proposed. It reaches him at checkpoint 1 as a few lines in the chat, beside the core idea and the framing.
Nothing runs on it until he says yes.

One home. For CS3 from 2 Dec, where this file differs from `../../restart/PROCESS.md`, from the CS3 `WORKING_LOOP.md`
on main or from the method steps of the case-study-canvas skill on main, this file wins. The three places it differs
on purpose:
- PROCESS.md tells the problems once in a setup section and carries them by reference. A14 replaces that: problems
  run through the page.
- PROCESS.md cites his chat notes as sources, and the canvas skill has a block read his words on the topic and put
  his reasoning first. A7 and A8 replace that: his messages are the brief, never evidence of how he thinks.
- The canvas skill has each point written as what was decided, what else was weighed and why it won. That is the
  decided and rejected frame his note before the 2 Dec message called black and white. In CS3 a point is the idea a
  section carries and, where it has one, the pressure it answers, in the framing FRAMING.md sets.

This is the structural cleanup A10 asks for: one loop file with the existing harness fitted to it and five new check
modes. It adds no new standing rules.

## What this loop answers

A13: each problem named, the mechanism that answers it, its output and the check that shows it worked.

| Problem | Mechanism in this loop | Output | Check |
|---|---|---|---|
| Rounds of rewriting copy | Levels in order, approved items frozen, only marked items change, two rounds per item then a diagnosis instead of a third draft | `APPROVED.md`, `marks-<round>.json`, `CAP-<item>.md` | `loop/check.mjs frozen`, `marks` |
| Asks lost | Every long answer of his becomes a ledger row before any work on it; the whole ledger is checked and judged each round | `ASKS.md`, the standing ledgers, later ledgers | `ops/asks/check.mjs` prints ASKS OK; judge file names every row |
| One focus | The whole page is rebuilt and checked each round, against a list of elements drawn from the confirmed core | `PAGE.md`, `ELEMENTS.md`, `JUDGE-<n>.md` | `loop/check.mjs page`; judge scores every element |
| His notes mined as evidence | His chats and notes are brief only; every output is scanned for chat quotes and chat file citations | every stage file | `page` mode and the wave 1 `core` patterns |
| Thinking told as a decided, rejected ledger | Points carry the idea, not verdicts; the check fails decided, rejected or timeline sections | stage files, `PAGE.md` | `page` and `structures` modes |
| Problems only at the start | Problems appear through the page; the check counts them for presence and spread, never one per section, and does not fix where | `PAGE.md` | `page` mode |
| Plans that sound fantastic and produce nothing | Every stage names its output file and its check; nothing is called done on an idea | the stage table below | each stage's check and gates |
| Heavy work piling into one lead chat | Every stage runs in a workflow or a separate session from files; the lead rotates at each checkpoint | stage files, `READBACK.md` | the graded read back |

## The loop

Where it stands now: the plan is approved, `MODELS.md` is done, nothing on the page is approved except the title. The
next action is stage 1. For stage 3, note two things on the canvas today: its labels carry the last judge's scores,
which LEAD-NOTES says are not evidence, so wave 2 rewrites them. All three structure files are in `reference/design-system-cs/design-canvas/project/` (C is
the path in steps; A is STRUCTURE-3, B is STRUCTURE-2).

Each stage runs as a workflow or a separate session started from files, never in the lead chat. The lead briefs it,
reruns its gates, reads the judge and writes his checkpoint message. The lead hands over at each checkpoint, after
his answer is in the ledger, using `../READING-GUIDE.md` and `../PICKUP-CHECK.md` with a graded read back before the
new lead acts. Workflows stay under about ten agents (LEAD-NOTES limit 1).

| # | Stage | Runs in, model | Output | Closed when |
|---|---|---|---|---|
| 1 | Wave 1: run loop, core idea, framing in parallel, then a judge | `wave1-workflow.js` without its model step; core on Fable, the rest on Opus | `RUN-LOOP.md`, `CORE-2.md`, `FRAMING.md`, `JUDGE-1.md` | `check.mjs runloop`, `core`, `framing` and `judge` print their OK lines and JUDGE-1 says ready |
| | **Checkpoint 1** | chat | his confirm or corrections | his answer recorded (see His checkpoints) |
| 2 | Tools and ledgers, after his yes, beside stage 3 (stage 3 cannot close until this self test passes) | one session, Opus | `loop/check.mjs` with modes `structures`, `page`, `frozen`, `marks`, `judge` and a self test; `loop/reader-prompt.md`; the standing ledgers `STANDING-1DEC.md` and `STANDING-LATER.md`; `APPROVED.md` holding the title and what he confirmed at checkpoint 1; `ELEMENTS.md` | `loop/check.mjs --selftest` prints SELFTEST OK (each mode catches its planted mistakes and passes a clean copy); `ops/asks/check.mjs` prints ASKS OK on both standing ledgers |
| 3 | Wave 2: the three structures reworked against CORE-2, FRAMING and problems through the page, then a judge | workflow, Opus | `structure-a/b/c.dc.html` on the canvas as `Structure · A` to `· C` with new labels; `STRUCTURES-2.md` (each in text); `JUDGE-2.md` | `loop/check.mjs structures`; the canvas guard run on the publish; JUDGE-2 says ready |
| | **Checkpoint 2** | canvas plus chat | his pick, or what to take from each | pick frozen in `APPROVED.md` |
| 4 | Wave 3a: every section at the idea level, written in one session so neighbours fit | workflow, Opus writer, Sonnet checkers | `PAGE.md` (the whole page in order), `HUMANIZER-LOG.md`, reader check runs, claim check file, `JUDGE-3.md` | `loop/check.mjs page`, `frozen`; reader check aggregate PASS; claim check with every fact held; JUDGE-3 ready |
| | **Checkpoint 3** | review page plus chat | marks per section | approved sections frozen; marked ones go to round 2 |
| 5 | Wave 3b: words, section by section or in the batches he names, each written inside the whole page | one session per batch, Opus writer, Sonnet checkers | `PAGE.md` updated, logs and runs as above, `JUDGE-<n>.md` | as stage 4, plus `marks` (only marked items changed) |
| | **Checkpoint 4**, once per batch | review page plus chat | marks per item | as checkpoint 3 |
| 6 | Images and layout: what each section must show and layout versions only where he asks | one session per round, Opus | image notes in `PAGE.md`; the canvas Master holding approved sections; layout versions for one block at a time | canvas guard; `frozen` (layout work cannot move approved words) |
| | **Checkpoint 5** | canvas plus chat | picks per block he opened | Master updated |
| 7 | Build on the site and the final read | one session, Opus | the built page; a combined review page at three widths | site review gate (his yes before a change to `site/`); `frozen` against the built text |
| | **Checkpoint 6** | combined review page | his yes, or marks | done when every ledger row is done or his, judged |

A judge that says not ready sends the failing file to a fresh session with the judge's fixes in its brief; nothing
goes to him with a known break. Two failed judge rounds on the same file count as a cap (What stops the rewrite loop,
5): the lead tells him in one line what cannot pass and why, with our pick.

Stage 4 reads PLAN.md's wave 3 as ideas for every section together, then words section by section. The CS2
retrospective found that blocks judged alone stalled and the page read in order converged (`RETROSPECTIVE.md` on main,
What went wrong 1 and Why), and A16 asks for the whole in view. This reading goes to him in the checkpoint 1 lines.

What a section looks like at the idea level is set by CORE-2, FRAMING and his checkpoint 1 answer, not by this file.
The pick in the checkpoint 1 lines: each section written as a real case study section, a headline and a short
paragraph carrying the idea, and a pressure where the part answers one, with numbers and detail held back, never a one line outline.

The loop is not a template for the case study (A15). It fixes when he is asked, what is checked and what may change.
It never fixes how many sections, where problems sit or what order the page takes. If his answer at a checkpoint
makes a stage pointless, the stage is skipped and the skip is recorded in `APPROVED.md` with the checkpoint id.

## His checkpoints

Six points, each after its checks have passed.

| # | When | What he sees | In what form | What he answers |
|---|---|---|---|---|
| 1 | After wave 1 and JUDGE-1 | The core idea in five sentences, the framing in a few lines, this loop in a few lines (stages, where he comes in, the cap) | In the chat message itself, plain words, no file links standing in | Confirm or correct |
| 2 | After wave 2 and JUDGE-2 | Three whole page structures beside an empty Master, each labelled by what it does, our pick in the chat with its reason | The canvas, one link, plus the chat message naming what to look at first | A pick, or what to take from each |
| 3 | After wave 3a and JUDGE-3 | The whole page in order at the idea level, approved structure applied | A review page with one card per section: the text, any problem it carries and what changed since the last round, with accept, change or note marks | Marks |
| 4 | After each batch of words | The whole page, frozen sections greyed and the batch in work open | The same review page | Marks on the open items only |
| 5 | When he opens layout for a block | Versions A, B and C of that block beside the Master | The canvas | A pick |
| 6 | After the build | The built page at three widths, top to bottom | The combined review page format from 20 Nov | Yes or marks |

Every checkpoint:
- The chat message carries what he must know or decide. A link is extra.
- The first line names the thing as he meets it and what to look at first.
- One question at most, with our pick. A choice between set options goes in the question card; anything else goes in
  the box (Your call, Why it matters, My pick).
- His answer is recorded before anything changes. A yes or a pick goes into `APPROVED.md` with the checkpoint id. A
  longer answer goes through `ops/asks/new.mjs` into its own source file and ledger, so each sentence of his is held by
  a row and nothing is summarised away. The session that starts the next round reads that ledger, not the chat.
- The review page for checkpoints 3 and 4 is one artifact for the whole of stages 4 and 5, republished each round.
  It keeps his marks in its own store; the next session copies them into `marks-<round>.json` before any change.

He is never asked:
- to compare whole drafts and work out the differences himself;
- to choose between options without our pick and its reason;
- to check a fact, look up a source or confirm something the files answer;
- to re-approve anything frozen or re-explain anything he already said;
- which check, model, agent count or session split to use (those are ours; limits are reported, not asked);
- to read a document in place of the chat message;
- to judge whether the work passed our own checks (it does before he sees it);
- to track branches, merge or manage sessions.

## Checks before each checkpoint

Nothing reaches him until every check for that checkpoint has passed. A check that cannot pass is named in one line in
the checkpoint message, with why; the rest goes ahead.

Every round, whatever the stage:

| Check | Run by | Proves |
|---|---|---|
| `node /home/user/mondai/ops/asks/check.mjs ASKS.md` and the same on the standing ledgers and every later ledger | the lead | Every sentence of his is held by a row or a Context line; any row called done has an answer file and a fresh verdict |
| asks-judge on each row the round calls done | a fresh Sonnet agent with the asks-judge brief | His sentences, not the row's summary, are answered by the file named |
| The stage's unlazy gates (`GATES.md` per session, `check.mjs` modes as runnable gates) | the stage session, then the lead reruns them with `--reverify` | The output exists with its required parts; the lead does not trust the session's own done |
| `loop/check.mjs page` on `PAGE.md` | the stage session and the lead | No chat quotes or chat file citations; no decided, rejected or timeline sections; at least three sections carry a problem and they do not all sit in the opening third; no rule that every section carries one |
| `loop/check.mjs frozen` | the lead | Every approved item in `APPROVED.md` is byte for byte where it was |
| Independent judge (`JUDGE-<n>.md`) | a fresh Opus agent that did not write the round | Every ask row and every element in `ELEMENTS.md` is present, weakened or lost, with where; what breaks a row; a verdict of ready or not |

Added at specific checkpoints:

| Checkpoint | Check | Run by | Proves |
|---|---|---|---|
| 1 | `check.mjs runloop`, `core`, `framing`, `judge` | each wave 1 agent, then the lead | Each file has its parts, covers its asks, has no dash; CORE-2 has no quote, no decided or timeline section and cites no chat |
| 1 | JUDGE-1 on all 18 asks | Opus judge | The three files fit together and answer his sentences |
| 2 | `loop/check.mjs structures` | wave 2 session and lead | Each structure is a whole page, carries problems through it, has no verdict spine and no layout field |
| 2 | Canvas guard on the publish | the session publishing | Master plus one set of versions, no capitals except numbered labels, headlines of three lines at most, copy check passes |
| 3, 4 | Humanizer as the skill, its draft, audit and final saved per line in `HUMANIZER-LOG.md`; no-ai-slop in detect mode after it | the writing session | The voice pass ran; no log means it did not |
| 3, 4 | `reference/cs2/check-copy.mjs --fragments` on the extracted copy | the session and the canvas guard on publish | No dates, quotes, dashes, Oxford commas or AI vocabulary in page copy |
| 3, 4 | Reader check, three Sonnet runs on the open items, aggregated | three fresh Sonnet agents | A stranger can follow each item given what the approved page above it has taught; a flag stands only when two runs give it |
| 3, 4 | Claim check on every fact in the open items | a fresh Sonnet agent with the claim-verifier brief, sources `NUMBERS.md` and the Mondai archive | Each fact is held by its source, with a quote and location |
| 4 | `loop/check.mjs marks` | the lead | Only items with a mark in `marks-<round>.json` changed since the last round |
| 6 | Site review gate; `frozen` against the built text | the build session | Nothing on `site/` changed without his yes; the built words are the approved words |

What these do not prove: that the page is good. Checks prove form, coverage and facts; the judge proves the asks and
elements are held; his marks are the only test of taste. The reader check passed texts he rejected on CS2
(RETROSPECTIVE, What went wrong 4), so a reader PASS is an input to the judge, never the verdict.

## What stops the rewrite loop

A6 and A10. Six mechanisms, each with its output and its check.

1. **Levels in order.** Core and framing (checkpoint 1), then structure (2), then ideas for the whole page (3), then
   words (4), then layout (5). No words are written for a section whose idea is not frozen; no layout for a block whose
   words are not frozen. Output: the level of each section in `PAGE.md`. Check: `page` fails a section written at
   the words level whose idea is not in `APPROVED.md`.
2. **Approved means frozen.** Everything he approves goes into `APPROVED.md`: the item id, its exact text, the level,
   the checkpoint. The title is the first entry. `frozen` fails if any of it changes anywhere it appears (`PAGE.md`,
   the canvas Master, the built page). A frozen item reopens only when he marks it reopen at a checkpoint; the reopen
   is written into `APPROVED.md` with that checkpoint id, then the item is open for one round.
3. **Only marked changes.** His marks, saved in `marks-<round>.json`, are the whole list of what the next round may
   touch. `marks` diffs the new `PAGE.md` against the last round and fails on any change to an item without a mark. A
   fault a session finds elsewhere (a fact, a repeat, a clash with a neighbour) is not fixed silently; it goes on the
   next review page as a proposal card with its reason and source, for his mark.
4. **One proposal, not three versions, for content.** Each open item gets one proposal showing the current text, the
   proposed text, its source and why it fits, including how it could fail. Versions A, B and C are kept for real
   alternatives he can tell apart at a glance: the structures, the hero, the ending, layouts. This is the format he
   accepted round after round on CS2 and Haven (RETROSPECTIVE, What worked best 1).
5. **A cap of two rounds per item at a level.** If an item is still marked for change after its second round, there is
   no third draft. A fresh Opus session reads the item, both rounds, his marks on both and the level above, then writes
   `CAP-<item>.md`: is the fault in the item or in the structure or core it sits on. His next checkpoint carries one
   line and our pick from three: reopen the level above (and the items that depend on it, named), he edits the line
   himself or the item is cut. Page cap: if more than a third of the open items come back marked in one round, the
   next round does not redraft at all; it goes up a level first, through the same diagnosis. `marks` reads the round
   count per item from the marks files and fails a third round on any item.
6. **Fresh rounds from files.** Each round is a new session or workflow briefed from `PAGE.md`, `APPROVED.md`, the
   latest marks and the ledgers. No round inherits a long chat, so a settled point cannot be lost or reopened by a
   session that never saw it. Check: the brief names those files; the pickup read back is graded before a new lead acts.

## Keeping every element in view

A16. Two whole checks run every round, whatever item is in hand.

**The whole ledger.** Every ledger is checked whole each round, not only the rows the round touches: `ASKS.md` (2 Dec),
the two standing ledgers made at stage 2 and each ledger made from a later answer. `STANDING-LATER.md` holds his note
before the 2 Dec message and his later messages (`source/2026-12-02-later-messages.md`); `STANDING-1DEC.md` holds his
1 Dec notes. One ledger per source file, because `check.mjs` reads one Source line per ledger. They hold his words as
brief, never as evidence of how he thinks. The judge reads every open row against the round's output and writes, per
row, whether the round kept it, moved it forward or broke it. A row nobody touched still gets a line. Output:
`JUDGE-<n>.md`. Check: `loop/check.mjs judge` fails a judge file that skips any row id of any ledger or any element.

**The whole page.** Each round ends with `PAGE.md` rebuilt as the full case study in reading order: frozen sections as
approved, open sections as proposed, sections not yet written as a line saying what they will carry. The checks run on
the whole file, not the item: problems spread through it, no chat quotes, frozen text intact. A fresh Sonnet agent
runs the CS2 page pass on it (`reference/cs2/review-2026-11-07/tactics/page-pass.md`: per section, what it leans on
that the reader has not met and what it repeats) and writes `PAGE-PASS-<round>.md`; each finding becomes a proposal
card for his next checkpoint, never a silent fix. The reader check's known file is built from the approved sections
above the item, so the item is read as the next part of the page. The review page he sees shows the whole page, never
the item alone.

**The elements.** `ELEMENTS.md` lists what the case study must keep at once, drawn from CORE-2 and FRAMING as he
confirms them at checkpoint 1 and from the ledgers, each with the row or file it comes from. It is not invented here:
until checkpoint 1 it holds only the asks rows. Each round the judge marks each element present, weakened or lost, with
the section. Any element marked lost stops the round from reaching him. The list is a check on the whole, never a
template for sections (A15).

## Harness: reused and adapted

| Piece | Reused or adapted | How |
|---|---|---|
| `ops/asks/new.mjs` | Reused | Starts a source file and ledger from each long answer of his. Where it cannot read the session log (export was refused once, LEAD-NOTES limit 4), the lead copies his words verbatim and the source file says so, as `source/2026-12-02-later-messages.md` does. |
| `ops/asks/check.mjs` | Reused as is | Every ledger, every round; `--done` before any reply calls a row done; draws the board. |
| asks-judge agent | Adapted | It lives in the Mondai repo, so a portfolio session cannot launch it by name. It runs as a fresh Sonnet workflow agent briefed with the body of `/home/user/mondai/.claude/agents/asks-judge.md`. The Mondai hook that stops the lead recording a verdict itself does not exist here; in this repo that is a rule, and the judge's verdict file names the answer file and section for each row so the lead can be checked. |
| unlazy | Reused | Every stage session writes its gates first and the lead reruns them with `--reverify`. The check modes are its runnable gates. |
| `wave1/check.mjs` | Reused for stage 1 | Unchanged. |
| `loop/check.mjs` | New, built at stage 2 | Modes `structures`, `page`, `frozen`, `marks`, `judge`, on the same pattern as `wave1/check.mjs`, each with planted mistakes and a clean copy in `--selftest`, the vaccinate method, so no mode's pass counts before it has caught what it exists to catch. |
| Reader check (`reference/cs2/reader-check/`) | Adapted | Three Sonnet runs and `aggregate.py` as they are. Its first question asks whether a version states a design decision and its reason, which pulls the copy back to verdicts. For CS3 that question is rewritten at stage 2 from FRAMING.md's principles into `loop/reader-prompt.md` (does the version state its idea as his call and what it answers for the reader), keeping Q1's form, one yes or no per version, so `aggregate.py` reads it unchanged. The known file comes from the approved sections above the item. The hook allows two rounds per turn (LEAD-NOTES limit 5). |
| Humanizer | Reused | Run as the skill on every line of copy at the idea level and the words level, with draft, audit and final saved in `HUMANIZER-LOG.md`. File mode is not used because it hides the draft and audit. Voice sample: his two shipped pages. |
| no-ai-slop | Reused | Detect mode only, after humanizer. |
| Copy check (`reference/cs2/check-copy.mjs --fragments`) | Reused as is | On extracted copy at checkpoints 3 and 4 and through the canvas guard. |
| Claim check (verify-claims, claim-verifier) | Adapted | The agent is in the Mondai repo; it runs as a fresh Sonnet workflow agent with its brief, given only the claims and the sources (`NUMBERS.md`, the Mondai archive), never the draft. |
| case-study-canvas skill | Adapted | The skill is on main only, so it is read with `git show origin/main:.claude/skills/case-study-canvas/SKILL.md` (LEAD-NOTES limit 9). Kept: the Master that fills in, one block in work at a time, block anatomy, read back before change. Changed for CS3 as the top of this file says: points carry the idea, not verdicts; content gets one proposal; the canvas is for structures and layout, the review page is for content. |
| Canvas guard | Adapted | It is wired on main, not on this branch, so here it does not run by itself. Until main is merged, every canvas publish is checked by hand first: the publish input is piped into `git show origin/main:.claude/hooks/case-study-canvas-guard.mjs` saved to a scratch file, and the publish goes only on a clean exit. The three structures pass it as one set (`Structure · A` to `· C`). Merging main (the branch was 958 commits behind it on 2 Dec) is the real fix and is the lead's call, not this loop's. |
| CS2 tactics proposals and marks (`reference/cs2/review-2026-11-07/tactics/`) | Reused | The proposal card (current, proposed, source, why and how it could fail) and the marks file are the review page format for checkpoints 3 and 4. |
| CS2 page pass | Reused | The whole page repeat and forward reference pass, run each round on `PAGE.md`. |
| Combined review page (20 Nov) | Reused | Checkpoint 6 format. |
| Site review gate hook | Reused as is | Stage 7. |
| Question box hook | Reused as is | One question per checkpoint, in the card or the box. |
| `../READING-GUIDE.md` and `../PICKUP-CHECK.md` | Reused | The lead rotation at each checkpoint: a new lead reads the files in order, writes a read back, a fresh checker grades it; only an all right grade lets it act. This ran at 14 of 14 on 2 Dec. |
| fix-the-process | Reused | Loaded by the cap diagnosis session and before any edit to a rule file. |
| Workflows and separate sessions | Reused | Every stage runs outside the lead chat; Opus for writing and judging, Fable on the core idea (`MODELS.md`), Sonnet for reader runs, asks-judge and claim checks. |

## Asks covered

- **A5, use the harness, adapted where needed:** Harness: reused and adapted, one row per piece with how; new pieces
  limited to `loop/check.mjs`, `loop/reader-prompt.md`, the standing ledgers, `APPROVED.md`, `ELEMENTS.md` and
  `PAGE.md`, each named with its check.
- **A6, stop the loop of writing issues:** What stops the rewrite loop, six mechanisms: levels in order, frozen
  approvals, only marked changes, proposals not versions, the cap with its diagnosis, fresh rounds from files.
- **A10, a structural cleanup, not more rounds:** the top of this file (one loop file that wins over the three older
  methods, named where they differ, no new standing rules) and What stops the rewrite loop.
- **A11, parts integrated, right checks, human in the loop:** The loop (each stage, its output and what closes it), His
  checkpoints (six points, what he sees and in what form, what he is never asked) and Checks before each checkpoint
  (every check, who runs it, what it proves and what it does not).
- **A13, solve the problems in the context of everything said:** What this loop answers, one row per problem named
  with mechanism, output and check.
- **A16, keep every element in view:** Keeping every element in view: the whole ledger, the whole page and the elements
  list checked every round, with a lost element stopping the round.
- Also served, owned elsewhere: A12 (every stage and mechanism names its output and check), A4 (every answer of his
  becomes ledger rows), A7 and A8 (his messages are brief only, checked by `page`), A14 and A15 (problems counted
  through the page without fixing where; the loop fixes when and what is checked, never the shape).
