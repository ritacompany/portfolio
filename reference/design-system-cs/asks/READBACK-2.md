# CS3 pickup read back (third lead, 2 Dec, after checkpoint 1)

Answers to the 16 questions in `PICKUP-CHECK.md`, from the files only. Paths are under `reference/design-system-cs/`
unless they start otherwise. Line numbers are as the files stand at commit 024adc3. Where an answer is a lead's read and
not his words, it says so. Where his checkpoint 1 notes overtake an older file, the answer says which file is stale.

## 1. What CS3 is about, and its point

CS3 is about an AI scalable design system: the one he built for Mondai from a thin starting kit (a CTA button, a
palette, four brand images and two typefaces, mono added later), made so AI can read it, interpret it and build Mondai's
screens from it (`asks/APPROVED.md:13`; `ANSWERS.md:8`, `:18`). Its point, frozen word for word at checkpoint 1: AI
scalable means Mondai's design can grow as AI's ability grows without the quality of the product resting on who or what
drew a screen, and a reader leaves understanding what changes about a design system when AI builds from it, having seen
how well this one is made and what it already does for a small team, and knowing it is still being built
(`asks/APPROVED.md:13`). It is a new thing he made, not a rescue (`asks/wave1/CORE-2.md:15`; `realign/CONTEXT.md:203`).

## 2. Why the system was needed, at his level, and what is not the why

The why sits at the level of Mondai's whole situation, not what the library lacked (`restart/HIS-NOTES-1DEC.md:6`).
As now approved: Mondai is a startup that has not launched, its product is expected to have a design system of its own,
so it built one with the resources it has; and this was the time to do it, because there was room for the work and AI
had become able to build inside a design file that year, even as the tools kept changing (`asks/APPROVED.md:13`;
`asks/source/2026-12-02-checkpoint1-notes.md:5`). CORE-2 adds the standing conditions under that why: a system of its
own built with what it had, a reader that did not exist before, one person's eye and a field that keeps moving
(`asks/wave1/CORE-2.md:21` to `:27`).

Not the why:
- "All I needed a system", which he called too specific, and "little written down, agents drift": "No, that's not
  why we need a system", it was not talking about AI scalable stuff (`restart/HIS-NOTES-1DEC.md:6`; clean form at
  `restart/PROBLEMS.md:9` to `:10`). The library audit counts are the starting state only (`synthesis/CORE.md:19`).
- Mondai being an AI product: mentioning it is unnecessary and could confuse (`asks/source/2026-12-02-checkpoint1-notes.md:5`).
- A lack of people: people can be mentioned, and AI makes it easier to build with fewer, but the lack of people did
  not drive it; the driver is a startup using the resources it has to build its own system (same line).
- A tight timeline as a main point: sprints are part of the setting and partly what triggered it, but making speed the
  point, or implying the team was too slow, could cause an issue (same line; `asks/wave1/CORE-2.md:29`). The old
  "tight timeline" reading came from garbled dictation (`synthesis/CORE.md:26`); his checkpoint 1 note settles it.

Stale on this point: `asks/LEAD-NOTES.md:41` to `:43` (first lead's read: "an AI product on a tight timeline") and
`asks/wave1/WAVE2-BRIEF-NOTES.md:10` (timeline open "until he confirms it at checkpoint 1") predate his checkpoint 1
notes, which win (`asks/LEAD-NOTES.md:3` to `:4`).

## 3. The 18 asks (`asks/ASKS.md:11` to `:28`)

- A1. Set up the system and checks before reading his notes; no session goes out until harness, checks and human loop are built and shown.
- A2. List everything he said and evaluate it: every sentence held in the ledger.
- A3. Decide logically what sessions get built, what is separated and what goes together, and say why.
- A4. Nothing he said gets lost: every row carried into a brief and a gate.
- A5. Use the harness, adapted where needed, and say where.
- A6. Stop the loop of writing issues; the plan says what prevents it.
- A7. Do not mine his notes to reconstruct his thinking or use them as support.
- A8. Thinking is shared: some starts with Claude, he builds on it and confirms it.
- A9. Find a framing for that shared reasoning that does not sound bad.
- A10. A really smart structural cleanup, not more rounds.
- A11. Strong analysis: parts integrated, the right checks, the human in the loop.
- A12. Ideas that sound fantastic must turn into results: each part names its output and check.
- A13. Solve the named problems with mechanisms, not intentions, in the context of everything said.
- A14. A product case study has multiple problems throughout; CS3 is written that way.
- A15. Do not get overly structural or pigeonholed.
- A16. Do not lose track of the other elements by holding one focus.
- A17. Give him the game plan before any session goes out.
- A18. Say every limit: agent caps, models, reasoning, barriers.

`node /home/user/mondai/ops/asks/check.mjs reference/design-system-cs/asks/ASKS.md` prints ASKS OK; all 18 rows are
still open, since no row has an answer file and a fresh asks-judge verdict yet (`asks/ASKS.md:7`).

## 4. What is banned about his notes and chats, and what "thinking is shared" means

Banned: going through his notes and chats to get at his thinking, or using them as support, in the synthesis or the
case study (`asks/source/2026-12-02-message.md:3`; `asks/ASKS.md:17`). His messages are the brief for direction, never
evidence of how he thinks, and never quoted as support (`asks/READING-GUIDE.md:20`; `asks/PLAN.md:12`). The core check
fails a file that cites his chats or notes or quotes anyone (`asks/wave1/check.mjs:14` to `:15`). Wave 2 briefs must say
that `synthesis/REFERENCES.md` and `HIS-PATTERN.md` quote his 1 Dec notes and are used for references and page patterns
only (`asks/wave1/WAVE2-BRIEF-NOTES.md:3` to `:4`).

"Thinking is shared" means some of the reasoning started with Claude, and he led it, built on it and confirmed it, so
no session searches for "his reasoning" as if it all came from him (`asks/ASKS.md:18`). For how CS3 is written, the
approved framing: write the call, not the conversation; "I" on what leading means (set, chose, held, approved,
reviewed); never say where an idea started; AI named where it is part of the system, as reader and builder, with no
disclaimer and no "how I used AI" section; his judgment shown as the standard the system holds; reasons in the present
tense beside the thing; plain about what is unproven (`asks/wave1/FRAMING.md:36` to `:60`; approved at
`asks/APPROVED.md:18`).

## 5. Why Structure A is on hold

It is the first lead's call, not his: he has not read the structures, and no message of his asks for A to be held
(`asks/LEAD-NOTES.md:3`, `:20` to `:21`, `:48` to `:52`). The reason given: Structure A (from
`synthesis/STRUCTURE-3.md`) is built on five calls, each "a question, the answer I chose and the option I left out"
(`synthesis/STRUCTURE-3.md:7`), which is the decided and rejected ledger he called black and white, built into the page.
The judge scored it highest (8 of 10) from that same framing, so the score is not evidence (`synthesis/JUDGE.md:44`).
FRAMING names Structure 3 as the ledger it replaces and moves judgment into rules, how parts relate, restraint and where
the work stops (`asks/wave1/FRAMING.md:92` to `:126`, `:204`). All three structures are reworked in wave 2, so A is on
hold as a spine, not deleted (`asks/wave1/RUN-LOOP.md:56`).

## 6. His objection to the decided, rejected and timeline framing, and what the fix is not

He said "what you decided and rejected, and how your thinking moved" is a very limited, black and white, unnuanced way
of looking at process, how ideas developed and how iteration worked, and that it is not how to explain how he thinks or
works; there are much bigger things to think about (`asks/source/2026-12-02-later-messages.md:9`). The fix is not adding
more detail: "when I say that, I don't mean add more detail because nuance needs to be added. That's not what I mean"
(same line). He asked for feedback on whether we understood before any solution, and for a new session to take it on
(same line). The plan answers it with the framing study and a check that fails decided, rejected or timeline sections
(`asks/PLAN.md:13`; `asks/wave1/check.mjs:13`); FRAMING lists what stays out: numbered calls with a rejected option each,
sections on how thinking moved, timelines of the build, counts of options weighed (`asks/wave1/FRAMING.md:123` to `:126`).

## 7. The level of the work now, and what he rejected on 1 Dec

The core and framing are frozen; the next level is structure (wave 2, checkpoint 2), then ideas for the whole page,
then words, then layout, in that order (`asks/wave1/RUN-LOOP.md:156` to `:159`). Layout is not for now ("I don't think
we need to even deal with the layout right now", `restart/HIS-NOTES-1DEC.md:3`). On details: "You don't write a story
with details", said when asked for timeline detail (`restart/HIS-NOTES-1DEC.md:7`). On bullets: of the one line per
section outline, "why are you designing in bullet points? And, like, what is this? Is this an outline? I'm confused",
and how is the analysis of other case studies actually used (`restart/HIS-NOTES-1DEC.md:8`). The lead's read, not his
words: at the idea level each section is a real case study section, a headline and a short paragraph carrying the idea
and a pressure where the part answers one, numbers held back, never a one line outline (`asks/LEAD-NOTES.md:37` to
`:40`; `asks/wave1/RUN-LOOP.md:75` to `:77`).

## 8. "Problems throughout" and the 30 Nov rejection

"Problems throughout" means a product case study carries several problems through the page, not one setup section,
and CS3 is written that way, without getting overly structural (`asks/source/2026-12-02-message.md:3`;
`asks/ASKS.md:24`). On 30 Nov he rejected "it wasn't working, so we decided to create something so it worked" as "a
horrible, horrible, horrible case study concept" (`realign/CONTEXT.md:203`). How they sit together is the leads' read,
not confirmed by him, and it is what the approved framing sets: a problem is a standing condition of Mondai's
situation, a pressure or something that did not yet exist, never a fault in the old library; each part of the system
enters on the condition it answers and the condition is still true at the end of the part; if it stops being true once
the part arrives it has been written as a rescue beat (`asks/wave1/CORE-2.md:19`, `:35`; `asks/wave1/FRAMING.md:155` to
`:175`). Not every part needs one; the check counts presence and spread (at least three sections, not all in the
opening third), never one per section (`asks/wave1/RUN-LOOP.md:35`, `:129`; `asks/wave1/WAVE2-BRIEF-NOTES.md:8`). CORE-2's
"The system answers this by" list is a working list, not page copy (`asks/wave1/WAVE2-BRIEF-NOTES.md:5` to `:7`). This
replaces the older reading that problems are told once as the setup (`synthesis/CORE.md:91`; `restart/PROCESS.md:91`;
`asks/wave1/RUN-LOOP.md:13` to `:14`).

## 9. Which model ran which part of wave 1, and why

Fable 5.2 at high effort ran the core idea (CORE-2); Opus 5.5 ran the run loop, framing and judge, and runs the later
waves (`asks/wave1/MODELS.md:3` to `:4`, `:37` to `:38`; done as `asks/LEAD-NOTES.md:8`). He chose Opus for the judgment
sessions and asked for Fable only on the most important part, based on what it is good at
(`asks/source/2026-12-02-later-messages.md:13`, `:15`). The core is that part: everything later sits on it; it is a wide,
unshaped synthesis across a lot of material (ambiguity, long context, multistep research); it is where one focus did
the most harm and where the problems through the work are found; the output is short, so the cost goes into thinking
(`asks/wave1/MODELS.md:40` to `:54`). Opus fits the bounded parts, and Fable's close rule following is a risk for the run
loop (`:56` to `:67`). Fable rejects an edited conversation, so a core sent back goes to a fresh session
(`:114` to `:115`).

## 10. Where he comes in, and what he saw at checkpoint 1

He comes in at six checkpoints, each only after its checks pass (`asks/wave1/RUN-LOOP.md:85` to `:94`), plus each
pickup read back before a new lead acts (`asks/PICKUP-CHECK.md:11` to `:12`), which is now. Checkpoint 1 came after wave 1
and JUDGE-1: in the chat message itself, the core idea in five sentences, the framing in a few lines and the run loop in
a few lines (stages, where he comes in, the cap); he confirms or corrects before any structure is touched
(`asks/PLAN.md:35` to `:37`; `asks/wave1/RUN-LOOP.md:89`). It has happened: he sent notes, the core was revised and
judged ready, and he said yes (`asks/source/2026-12-02-checkpoint1-notes.md:5`, `:11`; `asks/wave1/JUDGE-CP1.md:118`).
Next is checkpoint 2 on the canvas (question 16). He is never asked to compare drafts himself, pick without our pick,
check facts, re-approve frozen items, choose checks, models or agent counts, read a document in place of the chat,
judge our checks or manage branches (`asks/wave1/RUN-LOOP.md:107` to `:115`).

## 11. Tooling limits that change how the work runs (`asks/LEAD-NOTES.md:63` to `:80`)

1. A repo hook caps the Agent tool at three Sonnet subagents per turn (six after a reader check aggregate) unless his
   latest message asks for more or for Opus, and it counted blocked launches; the Workflow tool is not held by it, with
   a guideline of about ten agents per workflow (also `asks/wave1/RUN-LOOP.md:49`).
2. Opus for judgment sessions, Fable on the core; workflow agents take `model: 'opus'` or `'fable'`.
3. ritacompany/mondaihistory could not be attached; not needed, since his notes are not mined.
4. Exporting the raw session log was refused, so his later messages (and his checkpoint 1 notes) were copied by hand
   (`asks/source/2026-12-02-checkpoint1-notes.md:3`).
5. A hook allows two reader check rounds per turn.
6. The canvas guard allows the Master plus three versions of one thing, no capitals except numbered labels, headlines
   of three lines at most and a passing copy check.
7. The copy check bans dates, quotes, dashes and Oxford commas in page copy.
8. Subagents and sessions cannot see the chat; they work from files.
9. The case-study-canvas skill is on main, not this branch; read it with `git show main:...`.
10. Usage: the last synthesis workflow used about 1.5M subagent tokens; weekly usage could not be read.

Two more from RUN-LOOP: asks-judge and the claim verifier live in the Mondai repo, so they run as briefed agents, not
by name; and the canvas guard is wired only on main, so every canvas publish from this branch is checked by hand first
(the branch was 958 commits behind main on 2 Dec; merging is the lead's call) (`asks/wave1/RUN-LOOP.md:216`, `:224`,
`:226`).

## 12. Sessions versus the lead chat, and when a lead hands over

He says sessions on purpose: the more is done inside one chat, the more messed up it gets, so heavy work goes out and
not into the lead chat (`asks/source/2026-12-02-later-messages.md:19`). Workflows that spawn agents are fine if they do
the same job, since they leave him less to manage (`:21`, `:23`). Every stage runs as a workflow or a separate session
from files, never in the lead chat; the lead briefs, reruns gates, reads the judge and writes his checkpoint message
(`asks/wave1/RUN-LOOP.md:46` to `:47`). A lead hands over at each checkpoint, after his answer is in the ledger, through
the reading guide and a graded read back, never through a summary (`asks/wave1/RUN-LOOP.md:47` to `:49`;
`asks/READING-GUIDE.md:3` to `:5`). That matches the standing rule: hand over at each stop, never because the chat has
grown long (`/root/.claude/CLAUDE.md:107`). The first handover came at 645.1k of context at his request, with his
warning that handoffs are often bullshit and nothing can be lost (`asks/source/2026-12-02-later-messages.md:25`, `:27`,
`:29`); this one comes at checkpoint 1, after his yes to a question that said a fresh lead runs wave 2
(`asks/source/2026-12-02-checkpoint1-notes.md:9`). He also asked the last lead not to compress at that point (`:5`).

## 13. The title

"Design System CS", frozen: his "keep" on 1 Dec (`asks/APPROVED.md:5` to `:6`; `restart/HIS-NOTES-1DEC.md:4`). It
reopens only if he marks it reopen at a checkpoint (`asks/APPROVED.md:3`). His 1 Dec note that the "design system master
case study header ... makes no sense" was read as about the hero text under the title, not the name, and that reading is
unconfirmed (`synthesis/CORE.md:93`). The restart reviews kept proposing alternatives (`restart/REVIEW-round5.json`,
A6); those are superseded by the freeze.

## 14. What is on the canvas now

The canvas (https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL, Claude Design) holds a Master with only the title and
three whole page structures beside it, Structure A, B and C, from `synthesis/STRUCTURE-3.md`, `-2.md` and `-1.md`
(`asks/READING-GUIDE.md:62` to `:65`). Source copy is `design-canvas/project/` (`Main.dc.html`, the three
`structure-*.dc.html`, `canvas.json`), untouched since commit 0cb9b66. He has not read them; they predate his 2 Dec
notes and their labels carry the old judge's scores, which are not evidence, so wave 2 rewrites them
(`asks/LEAD-NOTES.md:20` to `:21`; `asks/wave1/RUN-LOOP.md:42` to `:44`).

## 15. What he corrected at checkpoint 1, and what is frozen now

His corrections (`asks/source/2026-12-02-checkpoint1-notes.md:5`):
1. Calling Mondai an AI product in the why is unnecessary and could confuse; this is about how the system was used.
2. People are not the reason: it is a startup using the resources it has, expected to have its own system for a
   product like this; AI making it easier with fewer people is only an element.
3. He asked what "if a judge fails the same thing twice" means. The rule (two failed judge rounds on one file go to him
   in one line) was explained in chat and he did not object (`asks/APPROVED.md:18`; `asks/wave1/JUDGE-CP1.md:42` to `:46`).
4. The tight timeline is not the main point: sprints matter and partly triggered it, but "this was the time to do it";
   nothing may read as the team working too slow.
5. Do not compress the chat at that point.

CORE-2 was revised for points 1, 2 and 4, judged ready by a fresh judge with fix 1 applied (`asks/wave1/JUDGE-CP1.md:118`
to `:129`), then he answered "Yes" to the question that freezes core and framing and starts wave 2
(`asks/source/2026-12-02-checkpoint1-notes.md:9` to `:11`).

Frozen now (`asks/APPROVED.md`): A1 the title (`:5` to `:6`); A2 the core idea section of CORE-2, word for word
(`:8` to `:13`), with the rest of CORE-2 standing as the working core for wave 2, not frozen word for word (`:15`); A3
FRAMING and RUN-LOOP as committed at that point (`:17` to `:18`). Nothing else on the page is approved.

## 16. What runs next, on which models, and what he sees at checkpoint 2

Stage 2, tools and ledgers, one Opus session, beside stage 3: `loop/check.mjs` with modes `structures`, `page`,
`frozen`, `marks` and `judge` plus a self test of planted mistakes; `loop/reader-prompt.md` rewritten from FRAMING's
principles; the standing ledgers `STANDING-1DEC.md` and `STANDING-LATER.md`; `APPROVED.md` (already started at
checkpoint 1); `ELEMENTS.md`. Closed when `loop/check.mjs --selftest` prints SELFTEST OK and the asks check prints ASKS
OK on both standing ledgers (`asks/wave1/RUN-LOOP.md:55`, `:219` to `:220`).

Stage 3, wave 2, a workflow on Opus: the three structures reworked against CORE-2, FRAMING and problems through the
page, then a fresh Opus judge. Outputs: `structure-a/b/c.dc.html` on the canvas as Structure A to C with new labels,
`STRUCTURES-2.md` and `JUDGE-2.md`. Closed when `loop/check.mjs structures` passes, the canvas guard passes on the
publish (by hand from this branch) and JUDGE-2 says ready; it cannot close before the stage 2 self test passes
(`asks/wave1/RUN-LOOP.md:55` to `:56`, `:139` to `:140`, `:226`). Every wave 2 brief carries the five notes in
`asks/wave1/WAVE2-BRIEF-NOTES.md`; workflows stay under about ten agents (`asks/wave1/RUN-LOOP.md:49`).

Checkpoint 2: on the canvas, three whole page structures beside an empty Master, each labelled by what it does, with
our pick and its reason in the chat message, which names what to look at first. He answers with a pick or what to take
from each, and the pick is frozen in `APPROVED.md` (`asks/wave1/RUN-LOOP.md:57`, `:90`).
