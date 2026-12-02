# CS3 pickup read back (new lead, 2 Dec)

Answers to the questions in `PICKUP-CHECK.md`, from the files only. Paths are under `reference/design-system-cs/`
unless they start otherwise. Where an answer is the last lead's read and not his words, it says so.

## 1. What CS3 is about, and its point

CS3 is the case study of the design system he built for Mondai from a thin brand kit (a CTA button, a palette, four
brand images and two typefaces, mono added later), set up so AI can build from it (`ANSWERS.md:8`, `:18`). Its point
is an AI responsive, AI scalable system, told from Mondai's whole context and why a system like this was needed, with
problems through the page, and it is a new thing he made, not a rescue (`restart/HIS-NOTES-1DEC.md:3`, `:6`;
`asks/PLAN.md:26` to `:28`; `realign/CONTEXT.md:203`).

## 2. Why the system was needed, and what is not the why

At his level, the why is Mondai's whole context: Mondai had to adapt to what AI can now do and take full advantage of
AI's ability to interpret, so an AI scalable system is the point (`restart/HIS-NOTES-1DEC.md:6`, where mundane is
Mondai and ASCII is AI's). A problem can also be a lack of something or competitors being ahead
(`restart/HIS-NOTES-1DEC.md:3`). His note also says "don't like expedited timeline", which is garbled; reading it as a
tight timeline that belongs in the why is the last lead's and the restart's reading, not his clear words
(`restart/PROBLEMS.md:9` to `:10`; `synthesis/CORE.md:26`). The last lead's plain reading of the whole why adds a small
team and the field moving, with the timeline as a pressure and no dates (`asks/LEAD-NOTES.md:35` to `:37`, the lead's
read).

Not the why: "all I needed a system", which he called too specific, and the sessions' line "Little written down,
agents drift", to which he said "No, that's not why we need a system" and that it was not talking about AI scalable
stuff at all (`restart/HIS-NOTES-1DEC.md:6`, where the dictation reads "Little Down, Agent Shrip"; clean form at
`restart/PROBLEMS.md:9` to `:10` and `asks/LEAD-NOTES.md:35`). The restart keeps the old three problems (where the
audit counts live, `restart/PROBLEMS.md:17`) only as evidence for P2 and P3, not as the why (`restart/PROBLEMS.md:13`).

## 3. The 18 asks (`asks/ASKS.md:11` to `:28`)

- A1. Set up the system and checks before reading his notes; no session goes out until the harness, checks and human loop are built and shown.
- A2. List everything he said and evaluate it: every sentence held in the ledger.
- A3. Decide logically which sessions get built, what is separated and what goes together, and say why.
- A4. Nothing he said gets lost: every row carried into a brief and a gate.
- A5. Use the harness, adapted where needed, and say where.
- A6. Stop the loop of writing issues; the plan says what prevents it.
- A7. Do not mine his notes to reconstruct his thinking or use them as support.
- A8. Thinking is shared: some starts with Claude, he builds on it and confirms it.
- A9. Find a framing for that shared reasoning that does not sound bad.
- A10. A really smart structural cleanup, not more rounds.
- A11. Strong analysis: parts integrated, the right checks, the human in the loop.
- A12. Ideas that sound fantastic must turn into results: each part names its output and check.
- A13. Think about how to solve the named problems with mechanisms, not intentions.
- A14. A product case study has multiple problems throughout; CS3 is written that way.
- A15. Do not get overly structural or pigeonholed.
- A16. Do not lose track of the other elements by holding one focus.
- A17. Give him the game plan before any session goes out.
- A18. Say every limit: agent caps, models, reasoning, barriers.

`node /home/user/mondai/ops/asks/check.mjs reference/design-system-cs/asks/ASKS.md` prints ASKS OK, all 18 open.

## 4. What is banned about his notes, and what "thinking is shared" means

Banned: going through his notes and chats to reconstruct his thinking or quoting them as support, in the synthesis or
the case study; his messages are a brief for direction, never evidence of how he thinks
(`asks/source/2026-12-02-message.md:3`; `asks/ASKS.md:17`; `asks/READING-GUIDE.md:20`; `asks/PLAN.md:12`). The
wave 1 core check fails a file that cites his chats or notes or quotes anyone (`asks/wave1/check.mjs:14` to `:15`).

"Thinking is shared" means some of the reasoning started with Claude and he led it, built on it and confirmed it, so
no session searches for "his reasoning" as if it all came from him (`asks/ASKS.md:18`). The case study states the
reasoning as his calls, led by him, without saying it in a way that sounds like AI did the thinking and without quote
mining; he thinks the old framing may be part of the flaw (`asks/ASKS.md:19`; `asks/source/2026-12-02-message.md:3`).

## 5. Why Structure A is on hold

This is the last lead's call, not his: he has not read the structures yet and no message of his asks for A to be
held (`asks/LEAD-NOTES.md:14` to `:15`, `:42` to `:46`). The lead's reason: Structure A (from
`synthesis/STRUCTURE-3.md`) is built on "each call: the question, the answer I chose and the option
I left out", which is the decided and rejected ledger he called black and white, built into the page. The judge
scored it highest (8 of 10) working from that same framing, so the score is not evidence (`asks/LEAD-NOTES.md:42` to
`:46`; `synthesis/STRUCTURE-3.md:7`; `synthesis/JUDGE.md:44`).

## 6. His objection to the decided, rejected and timeline framing, and what the fix is not

He said "what you decided and rejected, and how your thinking moved" is a very limited, black and white, unnuanced way
of looking at process and how ideas developed and iterated, and that it is not how to explain how he thinks or works;
there are much bigger things to think about (`asks/source/2026-12-02-later-messages.md:9`). The fix is not adding more
detail: "when I say that, I don't mean add more detail because nuance needs to be added. That's not what I mean"
(same line). He asked for feedback on whether we understood before any solution, and for a new session to take it
from there (same line). The plan answers it with a framing study and a check that fails decided, rejected or timeline
sections (`asks/PLAN.md:13`; `asks/wave1/check.mjs:13`).

## 7. The level of the work now, and what he rejected on 1 Dec

The level is ideas: the overall idea of each section, not details and not layout ("I don't think we need to even deal
with the layout right now", `restart/HIS-NOTES-1DEC.md:3`). On details: "You don't write a story with details", said
when he was asked for timeline detail (`restart/HIS-NOTES-1DEC.md:7`). On bullets: of the one line per section
outline, "why are you designing in bullet points? And, like, what is this? Is this an outline? I'm confused", and he
asked how the analysis of other case studies was actually used (`restart/HIS-NOTES-1DEC.md:8`). The last lead reads
this as each section designed as a real case study section, a headline and a short paragraph or two carrying the idea,
numbers held back (`asks/LEAD-NOTES.md:31` to `:34`, marked as the lead's read). In the plan, words are not written
until he confirms the idea level (`asks/PLAN.md:10`).

## 8. "Problems throughout" and the 30 Nov rejection

"Problems throughout" means a product case study carries several problems through the page, not one setup section at
the start; he wants CS3 written that way, without getting overly structural (`asks/source/2026-12-02-message.md:3`;
`asks/ASKS.md:24`; `asks/PLAN.md:14` to `:15`). On 30 Nov he rejected a concept where something "wasn't working, so we
decided to create something so it worked", calling it "a horrible, horrible, horrible case study concept"
(`realign/CONTEXT.md:203`). How the two sit together is the last lead's unconfirmed read: both hold, because problems
are the pressures and lacks the work answers, spread through the page, not a rescue or a problem then fix loop
(`asks/LEAD-NOTES.md:17`, `:28` to `:30`). My own inference, also unconfirmed: this goes past the earlier reading that
problems are told once as the setup (`synthesis/CORE.md:91`; `restart/PROCESS.md:91`), since his 2 Dec words ask for
problems throughout.
The check counts sections that carry a problem and does not dictate where (`asks/PLAN.md:14` to `:15`).

## 9. Which model runs which part of wave 1, and why

Fable 5.2 at high effort runs the core idea (`CORE-2.md`); Opus 5.5 runs the run loop, framing and the judge, and the
later waves (`asks/wave1/MODELS.md:3` to `:4`, `:37` to `:38`). He chose Opus for the judgment sessions and asked for
Fable only on the most important part, based on what it is good at (`asks/source/2026-12-02-later-messages.md:13`,
`:15`). The core is that part: everything later builds on it, and it is a wide, unshaped synthesis across a lot of
material (ambiguity, long context, multistep research), where one focus did the most harm and the problems through the
work have to be found; the output is short, so the cost goes into thinking (`asks/wave1/MODELS.md:40` to `:54`). Opus
fits the bounded parts, and Fable's close rule following is a risk for the run loop (`:56` to `:67`). If the account
cannot run Fable, the core runs on Opus at high effort and that goes on the limits list (`:70` to `:71`).

## 10. Where he comes in, and checkpoint 1

Now: he confirms this read back before wave 1 runs (`asks/PICKUP-CHECK.md:11` to `:12`). Checkpoint 1 comes after
wave 1 and the independent judge: in the chat, the core idea in five sentences, the framing in a few lines and the run
loop in a few lines; he confirms or corrects before any structure is touched (`asks/PLAN.md:35` to `:37`;
`asks/LEAD-NOTES.md:11` to `:13`). Checkpoint 2: he reads the reworked structures on the canvas and picks
(`asks/PLAN.md:39` to `:40`). Checkpoint 3: per section, with only marked changes made (`asks/PLAN.md:42` to `:43`).

## 11. Tooling limits that change how the work runs (`asks/LEAD-NOTES.md:59` to `:74`)

1. A repo hook caps the Agent tool at three Sonnet subagents per turn (six after a reader check aggregate) unless his
   latest message asks for more agents or for Opus, and it counted blocked launches; the Workflow tool is not held by
   it, with a session guideline of about ten agents per workflow.
2. Opus for judgment sessions, Fable on the core; workflow agents take `model: 'opus'` or `'fable'`, and Fable access
   for the workflow was not checked (`asks/wave1/MODELS.md:70`).
3. ritacompany/mondaihistory could not be attached; not needed, since his notes are not mined.
4. Exporting the raw session log was refused, so his later messages were copied by hand.
5. A hook allows two reader check rounds per turn.
6. The canvas guard allows the Master plus three versions of one thing, no capitals except numbered labels, headlines
   of three lines at most, and a passing copy check.
7. The copy check bans dates, quotes, dashes and Oxford commas in page copy.
8. Subagents and sessions cannot see the chat; they work from files.
9. The case-study-canvas skill is on main, not this branch; read it with `git show main:...`.
10. Usage: the last synthesis workflow used about 1.5M subagent tokens; weekly usage could not be read.

## 12. Sessions versus the lead chat, and when a lead hands over

He says sessions on purpose: the more is done inside one chat, the more messed up it gets, so heavy work goes out to
separate sessions and not into the lead chat (`asks/source/2026-12-02-later-messages.md:19`). Workflows that spawn
agents from the lead are fine with him if they do the same job, since they leave him less to manage
(`:21`, `:23`; `asks/LEAD-NOTES.md:38` to `:40`). This handover happened because the lead chat reached 645.1k of
context and he asked for a new lead (`asks/source/2026-12-02-later-messages.md:25`), with the warning that handoffs are
often bullshit and nothing can be lost (`:27`); his yes was to finishing steps 1 to 3 there and starting the new lead on
step 4 (`:29`). That was a one off at his request; he set no new rule. The standing rule stays: a lead hands over at
each park, never because a chat grew long (`/root/.claude/CLAUDE.md`, Handoffs). The last lead's note that the lead
"rotates before it grows long" is its own read (`asks/LEAD-NOTES.md:39` to `:40`). Either way the hand over runs
through the source files and this pickup check, not a summary (`asks/READING-GUIDE.md:3` to `:5`).

## 13. The title

"Design System CS" stays: his "keep" on 1 Dec (`restart/HIS-NOTES-1DEC.md:4`; `asks/LEAD-NOTES.md:8`). It is the only
approved thing on the page. His 1 Dec note that the "design system master case study header ... makes no sense" was
read as about the hero text under the title, not the name, and that reading is unconfirmed (`synthesis/CORE.md:93`).

## 14. What is on the canvas now

The canvas (https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL, Claude Design) holds a Master with only the title, and
three whole page structures beside it: Structure A, B and C, from `synthesis/STRUCTURE-3.md`, `-2.md` and `-1.md`
(`asks/READING-GUIDE.md:51` to `:56`). Source copy is in `design-canvas/project/` (`Main.dc.html`, the three
`structure-*.dc.html` files). He has not read them yet, and they predate his 2 Dec notes, so they are reworked in wave 2
(`asks/LEAD-NOTES.md:14` to `:15`).
