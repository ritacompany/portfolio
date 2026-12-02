# CS3 wave 1 judge

2 Dec 2026. Independent judge; I wrote none of the files judged. Read in full: `../ASKS.md`, his 2 Dec message
(`../source/2026-12-02-message.md`), his note before it and his later messages (`../source/2026-12-02-later-messages.md`),
`../PLAN.md`, `RUN-LOOP.md`, `CORE-2.md` and `FRAMING.md`. Opened to check facts: `../LEAD-NOTES.md`,
`../READBACK-GRADE.md`, `../../ANSWERS.md`, `../../NUMBERS.md`, `../../synthesis/REFERENCES.md`, `NEW-REFERENCES.md`,
`HIS-PATTERN.md`, `STRUCTURE-3.md`, his two shipped pages and `reference/cs1/02-EVIDENCE_1.md`. In the Mondai repo (as
checked out at `/home/user/mondai`): `mondai/reference/DECISIONS.md`, the archive, `design-system-ai/EVIDENCE.md`,
`RESEARCH.md`, `PLAN.md`, `INTEGRATION-PLAN.md` and `CASE-STUDY-BLUEPRINT.md`. His 1 Dec notes were read as direction
only.

Each ask is judged against his own sentences, not the row summary. "The three files" means RUN-LOOP, CORE-2 and FRAMING
together. Asks A1 to A4, A17 and A18 belong to the lead and are mostly answered by ASKS.md, PLAN.md and LEAD-NOTES.md;
for those I say what the three files add and whether anything in them works against the ask.

## Ask by ask

**A1, set up the system and checks before reading his notes.** Partly, as expected. His sentence asks for "a good system
set up with all the proper checks" before anything else. ASKS.md, its check and PLAN.md did that before wave 1. RUN-LOOP
is the system for everything after: every stage has a named check that closes it. Nothing missing for this stage.

**A2, list everything he said and evaluate it.** Partly. ASKS.md is the list. RUN-LOOP closes a real gap in it: his note
on the black and white framing and his later messages (sessions, the 645k chat, "handoffs that you create are bullshit")
sit only on a Context line today, and RUN-LOOP stage 2 turns them and his 1 Dec notes into their own ledgers, checked
every round. That should not wait for stage 2 if checkpoint 1 is going to be judged against them; see the verdict.

**A3, decide what is separated and what goes together, logically.** Partly. RUN-LOOP's stage table says where each stage
runs and on which model, and gives a reason for one grouping (all sections at the idea level in one session, so
neighbours fit, from the CS2 retrospective). It does not say why the later stages split where they do (why images and
layout are a separate stage from words, why batches). Enough for checkpoint 1; worth one line each before wave 2.

**A4, nothing gets lost.** Yes. RUN-LOOP: every long answer becomes a source file and a ledger, every ledger is checked
whole each round, the judge writes a line for every row including untouched ones and his answers are recorded before
anything changes. This also answers his later warning about handoffs: the lead rotates at each checkpoint through a
graded read back, never through a summary.

**A5, use the harness, adapted where needed.** Yes. RUN-LOOP "Harness: reused and adapted" names each piece, whether it
is reused or adapted and how (asks-judge run as a briefed agent because it cannot be launched by name here, the reader
check's first question rewritten because it pulls copy back to verdicts, the canvas guard run by hand because it is not
wired on this branch). The branch really is 958 commits behind main, as stated.

**A6, stop the loop of writing issues.** Yes. His sentence is "we're walking back into another loop of writing issues".
RUN-LOOP's six mechanisms each have an output and a check: levels in order, approved means frozen, only marked items
change, one proposal per item, a cap of two rounds with a diagnosis of the level above, fresh rounds from files. The cap
is the piece that answers the loop directly, because it stops a third redraft and asks whether the fault is upstream.

**A7, do not mine his notes for his thinking or use them as support.** Yes, with two cautions. No file quotes him or
traces a line of reasoning to his notes; CORE-2 passes the check's quote and citation scan, and FRAMING quotes only his
published pages and outside pages. Caution one: FRAMING draws on `REFERENCES.md` and `HIS-PATTERN.md`, and both of those
earlier files quote his 1 Dec notes as support (REFERENCES line 127; HIS-PATTERN lines 148 to 157). FRAMING says it used
HIS-PATTERN for page structure only and carries none of those quotes, so it is clean, but wave 2 must not reopen those
files as a source of his thinking. Caution two: CORE-2 takes one limit from `CASE-STUDY-BLUEPRINT.md` part one, which is
a record of his chat words of 2 Oct. It is used as a fact about who uses the agent setup, not about how he thinks, so it
stands, but it is the nearest any file comes to the line.

**A8, thinking is shared; do not search for "his reasoning" as if it all came from him.** Yes, with one overstatement.
CORE-2 states the core and the problems as what the system is and does, offered for him to build on and confirm, and
FRAMING tells the page never to say where an idea started. The overstatement: CORE-2 (under A8) and FRAMING ("The
situation") both say the Mondai decision log records each call as his or as an agent's recommendation he accepted, "so
the work keeps its own account of thinking that was shared". The format at the top of DECISIONS.md allows both forms,
and entries before 28 Sep carry no Decided by line, as CORE-2 says. But in the copy read, one entry uses the agent
recommendation form (2 Oct, Journey Advisement mentor side calls) and about 63 attribute the call to him with his words.
The log does not show shared thinking in practice; it shows his approvals. The sentence should be narrowed or dropped. It
also points back at a record of who thought what, which is the habit A8 asks us to drop.

**A9, a framing for shared reasoning that does not sound bad.** Yes. His sentences: "you wouldn't say it like that
because that would sound bad", "it's led by me to get you there" and "that could be the part of the flaw". FRAMING's
principles answer each: write the call, not the conversation; "I" on verbs that are true of leading (set, chose, held,
approved); AI named where it is part of the system, as reader and builder, with no disclaimer; his judgment shown as the
standard the system holds. "Showing judgment without narrating process" names the decided and rejected spine as part of
the flaw and moves judgment into rules with consequences, how the parts relate, restraint and where the work stops. The
two before and after lines show it working. One internal snag: the reader check question it proposes asks whether a
version "leave[s] out ... what was set aside", while the same file allows an alternative inside a reason when it is about
the user (the framework page's Rollover line). As a yes or no question it would fail the allowed case.

**A10, a really smart structural cleanup, not more rounds.** Yes, with a weight caution. RUN-LOOP makes one loop file
that wins over the three older methods, names exactly where they differ (problems told once, his notes cited as sources,
points written as decided and weighed) and adds no standing rules. It also adds a lot: five check modes, `APPROVED.md`,
`ELEMENTS.md`, `PAGE.md`, marks files, cap files, two standing ledgers and six checkpoints. Each is tied to a failure he
named, so none is decoration, but the lead's checkpoint 1 lines must show him the loop in a few lines, not the machinery.

**A11, parts integrated, the right checks, the human in the loop.** Yes. RUN-LOOP "His checkpoints" says what he sees at
each of six points, in what form and what he answers, and lists what he is never asked. "Checks before each checkpoint"
says who runs each check and what it proves, and is honest that checks prove form and facts while only his marks test
taste, and that the reader check passed texts he rejected on CS2.

**A12, ideas that sound fantastic must turn into results.** Yes. RUN-LOOP gives every stage and mechanism an output file
and a check. CORE-2 produces the five sentence core (it is five sentences, as checkpoint 1 needs) and a pool of five
conditions with their sources. FRAMING produces a reader check question for `loop/reader-prompt.md`, two before and after
lines and the rules for how a problem is phrased. Each part feeds a named later step (ELEMENTS.md, the reader prompt, the
wave 2 structures). The one idea with no output yet is RUN-LOOP's `loop/check.mjs`, which is stage 2 work with a self
test as its gate; that is correctly placed, not missing.

**A13, solve the problems in the context of everything said.** Yes. RUN-LOOP "What this loop answers" takes each problem
he named (the loop, lost asks, one focus, his notes mined, the decided and rejected frame, problems only at the top,
plans with no result) plus the one from his later messages (heavy work piling into one lead chat) and gives each a
mechanism, an output and a check.

**A14, problems throughout, and CS3 written that way.** Yes across the three files, with one conflict (see A15). CORE-2
gives five standing conditions of Mondai's situation and says none is a fault in the old library and none is told as a
fault and its fix. FRAMING shows how his shipped pages carry problems inside nearly every part, gives the test that keeps
it from becoming a rescue story (if a problem stops being true once the part arrives, it has been written as a rescue
beat) and ends the page with problems still open. RUN-LOOP checks that problems spread through the page.

**A15, do not get overly structural or pigeonholed.** Partly. FRAMING and CORE-2 hold this well: the conditions are a
pool, not a slot map; parts may open on a principle; count, order and placing are left to the structure step. RUN-LOOP
works against it in four places: the `page` check fails a page unless "each section names its problem"; the problems row
says "each section names the problem it carries"; the idea level pick is "a headline and a short paragraph carrying the
idea and the problem"; and the checkpoint 3 card shows "the problem it carries" for every section. FRAMING says the
opposite on purpose: "Not every part needs one ... it does not ask for one per section or one form." As written,
RUN-LOOP's check would force the one problem per section template that A15 and FRAMING both rule out.

**A16, do not lose the other elements by holding one focus.** Yes. RUN-LOOP checks the whole ledger, the whole page and an
elements list every round, and a lost element stops the round. CORE-2 keeps the point, the context, the craft, the system
at work, the numbers and the unfinished parts in one idea, and FRAMING's closing paragraph names the same set. AI
scalability is the point he gave on 1 Dec, and neither file turns it into the only lens.

**A17, the game plan before any session goes out.** Yes for this stage. PLAN.md was approved before wave 1. RUN-LOOP keeps
the same rule going: nothing runs on it until his yes at checkpoint 1, and every later wave waits for its checkpoint.

**A18, say every limit: agent caps, models, reasoning, barriers.** Partly, as expected; the full list is in LEAD-NOTES.
RUN-LOOP names the limits that shape the loop and what each changes: about ten agents per workflow, asks-judge and the
claim verifier not launchable by name here, the canvas skill and guard only on main, the session log export refused, two
reader check rounds per turn. Nothing in the three files hides a limit.

## Do the three files fit together

Mostly. CORE-2 sets what the case study is about and the conditions; FRAMING sets how it talks and how problems are
phrased, and leans on CORE-2's sources for its examples; RUN-LOOP sets when he is asked and what is checked, and defers
to CORE-2 and FRAMING for what a section is. The places they do not fit:
- One problem per section (RUN-LOOP) against problems as a loose pool where not every part needs one (FRAMING, CORE-2).
- FRAMING's reader check question bans "what was set aside", while FRAMING allows an alternative that speaks about the
  user. RUN-LOOP will build `loop/reader-prompt.md` from that question, so the clash would become a check.
- The decision log sentence is in CORE-2 and repeated in FRAMING, so the overstatement travels.

## Banned patterns

- Quote mining: none in the three files. The source files FRAMING read (REFERENCES, HIS-PATTERN) do quote him; flagged
  under A7.
- Decided and rejected, or a timeline of thinking: none. FRAMING's one "Before" line is the STRUCTURE-3 ledger, shown as
  the thing to replace.
- Rigid structure: RUN-LOOP's per section problem rule, above. Otherwise the files leave order and count open.
- Problems only at the top: none. Both CORE-2 and FRAMING place the situation in the opening and bring each condition back
  at the part that answers it.
- A rescue story: none in framing. One phrasing risk: CORE-2 lists each condition followed by "The system answers this
  by", five times. As a working list that is fine; carried onto the page in that shape it would read as problem then fix.
  FRAMING's rule (the condition and the part in one sentence, the condition still true at the end) is the guard, and the
  wave 2 brief should name it.
- A single focus: none.

## Does CORE-2 state facts its cited files do not support

Checked claim by claim. Most hold: his building the system and the starting kit (ANSWERS items 1 and 4); Mondai not
launched (framework page opening; archive Terminology); a team of about five to six part time designers (CS1 evidence
line 12, which also says volunteers); about 300 screens across five sprints and a mobile transition of about 120 screens;
the canvas opened to agents on 24 Mar 2026 and fidelity tools reading a system from code (RESEARCH findings 3 and 4);
reasons kept with rules; the 20 Aug, 24 Sep, 2 Oct, 8 Oct and 16 Oct entries; spacing set from previews of real screens
(27 Sep); zero handed off faults in the later sprints (N9); the honest limits (N6, N12, N13, N17, N25, the contract not
built, nobody else using the agent setup on 2 Oct). Where it goes past its sources:

1. **"Names that say the job a thing does", cited in part to DECISIONS 12 Nov.** The 12 Nov entry does the opposite for
   spacing and radius: one ladder "named by its pixel value", with "the job decides the step, not the name". The 17 Oct
   job names were also withdrawn for spacing and component colours on 19 Oct. Job names hold for colour roles (17 and 22
   Oct, N32) and component descriptions hold (N22). N21 (code names) and N24 (text styles bound to size variables) are
   real but are not evidence that a part says what it is for. Problem 2 and problem 5 ("described by job and reason") need
   scoping to what is true: colour by job, components that describe themselves, one spacing ladder with a guide on which
   step suits which job.
2. **The decision log as an account of shared thinking.** See A8: the format allows it, the entries do not show it.
3. **Problem 1's answer stated as achieved.** "So the amount of design can grow without the team growing at the same
   rate" reads as a result. N6 (screens per active day flat) and N17 (agents from the library alone no better) say it is
   what the system is built for, not what it has shown. CORE-2's own limits section says this; the problem line should
   match it.
4. **"Tight timeline" as direction.** CORE-2 marks it unverified, which is right. The pickup grade records that the 1 Dec
   phrase it comes from is garbled dictation and that the "tight timeline" reading is the last lead's. It belongs in the
   checkpoint 1 lines as a reading he confirms, not as his direction.

FRAMING, checked on the same terms: every quote from his framework and Haven pages is on the page as quoted; the CASSI
"grid of four equal cards" is in REFERENCES ("Does not carry"); the Atlassian "clearest model" is in NEW-REFERENCES entry
5. Its first after line, "reaches for a selected state and never for a shade", goes past N25 (69% of library colour on
roles, 798 colour properties still on hidden primitives); the pickers offer only roles (22 Oct), but "never" is too
strong. Its second after line, "the system holds it", leans further than N12 and N13 allow. Its web quotes are, as it
says, not claim checked.

## Verdict

Not ready to go to him as written, and close. No file needs a new round of drafting; the fixes are edits of a few lines,
and none touches the core idea itself. The three files answer A4 to A14, A16 and A17 against his own sentences, A1 to A3
and A18 as far as wave 1 can, and break A15 in one place. Nothing in them mines his notes, narrates his thinking as a
ledger or a timeline, tells a rescue story or holds one focus. Ready for checkpoint 1 once fixes 1 to 3 are made and the
check reruns; 4 to 7 should ride along.

Fixes, in priority order:
1. **RUN-LOOP, one problem per section (A15, A14).** Change the `page` check, the problems row, the idea level pick and
   the checkpoint 3 card so problems are counted for presence and spread, never required in every section, matching
   FRAMING ("not every part needs one"). Without this the check built at stage 2 enforces the template he warned against.
2. **CORE-2, facts past the sources.** Scope "names that say the job" and "described by job" to colour roles and
   component descriptions, and describe spacing as one ladder named by value with a guide by job (DECISIONS 12 Nov);
   drop N21 and N24 from that claim. State problem 1's answer as what the system is built for, in line with N6 and N17.
3. **CORE-2 and FRAMING, the decision log sentence (A8).** Narrow it to what the record shows (the format allows an
   agent's recommendation accepted by him; one entry uses it) or drop it from both files. It is not needed to make A8 hold.
4. **Checkpoint 1 lines (lead).** Show the tight timeline as a reading for him to confirm, not as his direction. Give the
   run loop in a few lines, not its machinery (A10).
5. **FRAMING, the reader check question.** Reword "and what was set aside" so it fails a verdict spine or a history of
   options, not an alternative that speaks about the user. Then stage 2 can build `loop/reader-prompt.md` from it as is.
6. **FRAMING, the two after lines.** Soften "never for a shade" (N25) and "the system holds it" (N12, N13), so the
   examples model the honesty principle 6 asks for.
7. **Ledger his later messages and his black and white note now (A2, A4),** not at stage 2, so the judge at checkpoint 1
   and wave 2 briefs can be checked against those sentences row by row. Wave 2 briefs should also say that REFERENCES
   and HIS-PATTERN quote his notes and must not be used as a source of his thinking (A7).
