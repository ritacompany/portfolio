# CS3: the last lead's notes (2 Dec)

Everything here is the last lead's read, not his words. His words are in `source/` and `../restart/HIS-NOTES-1DEC.md`.
Where a point here disagrees with his words, his words win.

## The state, plainly

- Update, 2 Dec, third lead: pickup read back (`READBACK-2.md`) graded 16 of 16 right by a fresh checker
  (`READBACK-2-GRADE.md`); his "yes" to it in chat. Stage 2 and stage 3 (wave 2) sent out as one workflow, gates in
  `wave2/GATES.md`. Stale against his checkpoint 1 notes, which win: the "AI product on a tight timeline" bullet below
  and `wave1/WAVE2-BRIEF-NOTES.md` line 10; wave 2 briefs say so.
- Update, 2 Dec, second lead: wave 1 ran (core on Fable, run loop, framing and judge on Opus). At checkpoint 1 he
  corrected the core idea (no "AI product" in the why; a startup building its own system with what it had, not a lack
  of people; timing not a main point, "this was the time to do it", never slow) and then said yes. Frozen items are in
  `APPROVED.md`. Next action: stage 2 (tools and ledgers) beside stage 3 (wave 2: the three structures reworked
  against CORE-2, FRAMING and problems through the page, then a judge), as `wave1/RUN-LOOP.md` sets out, then his
  checkpoint 2 on the canvas. The bullets below are the first lead's state and are kept for history.
- Nothing on the page is approved except the title, "Design System CS" (his "keep", 1 Dec).
- The plan in `PLAN.md` is approved (his yes, 2 Dec), with Opus for the judgment sessions and Fable on the one part
  where it fits best (his words, later messages 1 and 2). `wave1/MODELS.md` put Fable on the core idea.
- Wave 1 was stopped after the model research. Next action: run wave 1 (run loop, core idea on Fable, framing on
  Opus, judge on Opus), then his checkpoint 1 in chat: the core idea, the framing and the run loop, a few lines each.
  Nothing structural moves until he confirms.
- The canvas holds three drafted structures he has not read yet. They predate his 2 Dec notes, so they will be
  reworked in wave 2 against the new core idea and framing.

## My read of his notes (he did not confirm this; check it against his words)

- **Black and white framing.** The synthesis described his thinking as decided, rejected and a timeline. He said
  that is a limited, unnuanced way to describe how ideas develop, and that more detail is not the fix; the frame is.
  My read: his ideas build on each other, are worked out by making and looking, and change how the problem is framed;
  describing that as verdicts flattens it. The case study should let the work and the system's principles show the
  thinking, not narrate it.
- **Thinking is shared.** Some reasoning starts with Claude; he leads it, builds on it and confirms it. Sessions must
  not mine his notes for "his reasoning" as if it all came from him, and must not quote his chats as support. A way of
  framing the reasoning as his calls, led by him, without sounding like AI did the thinking, is needed (A9); he thinks
  the old framing may be part of the flaw.
- **Problems throughout.** A product case study carries several problems through the page, not one setup section.
  This and his 30 Nov rejection of a problem then fix concept both hold: problems as the pressures the work answers,
  not a rescue story told in a loop.
- **Level of work right now.** Ideas, not details. On 1 Dec he rejected copy full of numbers ("You don't write a
  story with details") and then a one line per section outline ("why are you designing in bullet points ... Is this
  an outline?"). What he wants at this stage, my read: each section designed as a real case study section (a
  headline and a short paragraph or two carrying the idea, like his framework case study), numbers held back.
- **The why.** Not "little written down, agents drift" (he said that is not why). The whole Mondai context: an AI
  product on a tight timeline, a small team, AI now able to read a system and build from it, the field moving; an AI
  scalable system is the point. Timeline as a pressure, no dates.
- **Sessions.** He wants heavy work in separate sessions, not piled into one lead chat; the lead chat growing long
  (645k) is what breaks things. Workflows inside a lead are fine for him ("less to manage") as long as the lead itself
  rotates before it grows long.

## Why Structure A is on hold

Its spine is "each call: the question, the answer I chose and the option I left out". That is the decided and
rejected ledger he called black and white, built into the page. The judge scored A highest (8 of 10) working from
the same ledger framing, so the score is not evidence.

## What went wrong, so it is not repeated

- 1 Dec: a block drafted in three layouts before the story existed; he rejected the start, the headlines, the hero.
- The restart: five review rounds chased factual precision on copy full of numbers while the why was wrong.
- The why written as internal lacks; he said it missed the point of the case study.
- Asked for timeline detail when he wanted ideas; then a bullet outline when he wanted designed sections.
- Worked alone after he asked for sessions; the analysis of reference case studies was gathered and not used.
- The synthesis mined his quotes and laid his thinking out as a ledger.

## Tooling and limits (the same list he was given)

1. A repo hook caps the Agent tool at three Sonnet subagents per turn (six after a reader check aggregate) unless his
   latest message asks for more agents or for Opus; it also counted blocked launches. The Workflow tool is not held by
   that hook; the session guideline is under about ten agents per workflow.
2. He chose Opus for judgment sessions and Fable on the core idea; workflow agents take `model: 'opus'` or `'fable'`.
3. ritacompany/mondaihistory could not be attached (refused). Not needed: his notes are not to be mined.
4. Exporting the raw session log was refused; his later messages were copied by the lead into
   `source/2026-12-02-later-messages.md`.
5. A hook allows two reader check rounds per turn.
6. The canvas guard allows the Master plus three versions of one thing, no capitals except numbered labels, headlines
   of three lines at most, and a passing copy check.
7. The copy check (`reference/cs2/check-copy.mjs --fragments` on extracted copy) bans dates, quotes, dashes and Oxford
   commas in page copy.
8. Subagents and sessions cannot see the chat; they work from files.
9. The case-study-canvas skill is on main, not on this branch; sessions on the branch get "Unknown skill". Read it with
   `git show main:.claude/skills/case-study-canvas/SKILL.md`.
10. Usage: the last synthesis workflow used about 1.5M subagent tokens; weekly usage could not be read here.

## Harness pieces in use

- Asks ledger: `/home/user/mondai/ops/asks/new.mjs` (starts a ledger from his latest message in the session log) and
  `check.mjs` (ledger whole; `--done` needs an asks-judge verdict). Agent: asks-judge in the mondai repo.
- Gates: the unlazy skill, `wave1/check.mjs`.
- Copy: humanizer as a skill with its log; no-ai-slop in detect mode; the copy check; the reader check
  (`reference/cs2/reader-check/README.md`).
- Canvas: the case-study-canvas skill and guard.
