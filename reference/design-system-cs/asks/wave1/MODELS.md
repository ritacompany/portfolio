# Models for the CS3 plan

Pick: Claude Fable 5.2 runs the core idea session (CORE-2.md) at high effort. Opus 5.5 runs the run loop, framing, the
judge and the later waves. The reason is below; what would change the pick is at the end of the second section.

Sources opened for this file:
- Anthropic, What's new in Claude Fable 5.2: https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2
- Anthropic, Prompting Claude Fable 5.2: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2
- The model guide notes copied into this session (Fable 5.1 and 5.2 sections), which the 5.2 sections build on.

## What Fable is good at

Anthropic describes Fable 5.2 as built "for demanding reasoning and long-horizon agentic work". It also says to start
most work on the latest Opus and move to Fable when Opus at higher effort still falls short. So Fable is for the hard
part, not the default.

What the sources say it does well, in plain terms:
- **Ambiguity.** The 5.1 notes list "navigating ambiguity" among its biggest gains, and say the best early results
  came from giving it the hardest unsolved problems first and letting it scope the problem before it works.
- **Holding a lot at once.** A 1M token context, with long context retrieval deep in that window named as a strength.
  It can read across many sources and still find the one detail that matters.
- **Research that follows up on what it finds.** Multistep research, not one pass.
- **End to end knowledge work.** From a first question to a finished document.
- **Planning and orchestrating.** Early testers had good results with it as the planner and orchestrator for other
  models.
- **Open ended problems.** The max effort advice names scientific discovery and mathematics; the wider point is that
  it earns its cost where the answer is not already shaped.
- **Close instruction following.** It follows rules and style rules closely. That is a strength and a risk: old or
  over cautious rules get followed too.

What it is not better at: its writing is rated above Fable 5.1 and "similar in clarity" to Opus 5.5. Polishing words
is not where it pulls ahead. It costs twice Opus 5.5 per token ($8 and $40 per million against $4 and $20) and turns at
high effort take noticeably longer.

## Where it goes in this plan

**Fable goes on the core idea, rebuilt (CORE-2.md).** Opus 5.5 runs the run loop, framing and the judge in wave 1, and
the structure rework and section writing in waves 2 and 3.

Why the core idea:
- **It is the most important part.** Everything later sits on it. Framing gets applied to it, the three structures
  get reworked against it in wave 2 and every section in wave 3 is written from it. A weak core costs every later
  round, and the rounds of rewriting he wants to stop (A6, A10) start from a core that was not settled.
- **It is the hardest kind of problem, and the kind Fable is best at.** The session has to say what CS3 is about and
  where it is going from the work itself: the system, the Mondai records of what was built and the numbers, plus his
  direction (AI scalable, the whole Mondai context, problems throughout). That is a wide, unshaped synthesis across a
  lot of material, with no template to fill. It is ambiguity, long context and multistep research at once.
- **It is where one focus does the most harm.** The past failure was holding one element and losing the rest (A16).
  A model that holds the whole record in view and follows up on what it reads is the best guard at the point where
  the case study's meaning is set.
- **It has to find the problems through the work, not one at the top (A14).** Finding several real problems across
  the system means reading widely and connecting them, which is research and reasoning, not copy.
- **The output is short.** Five sentences and the problems. Fable's cost goes into the thinking, not into long
  output, so the price stays small for the gain.

Why not the others:
- **Run loop.** Process design from the existing harness (asks ledger and check, asks-judge, unlazy, reader check,
  humanizer, claim check, canvas guard). The pieces exist; the job is fitting them to the failures already named in
  PLAN.md. Opus does this well. Fable's close rule following is also a risk here: the harness carries many standing
  cautions, and the prompting guide warns that piled up caution makes it hold work or ask for approvals it does not
  need.
- **Framing.** Bounded study of a reference set already gathered and his two shipped pages. Strong reading and clear
  writing, where Opus is level with Fable on clarity.
- **Judge.** Reads three files against a fixed ledger and fails what breaks a row. A well specified check; Opus fits.
  A judge on a different model from the core's author also reads Fable's file with fresh eyes (inferred, not from the
  sources; the 5.1 notes only say a fresh context verifier beats self critique).
- **Later waves.** Structure rework and section writing run against a settled core. That is the work Opus handles.

What would change the pick:
- If this account cannot run `claude-fable-5-2` (it needs 30 day data retention, and whether the workflow's sessions
  can name it was not checked here), the core runs on Opus 5.5 at high effort and that goes on the limits list (A18).
- If the judge fails CORE-2 for losing elements or for a thin read of the record, rerun the core on Fable at xhigh
  before touching the brief. If it fails for wording, the fix is in the brief, not the model.

## Prompting notes

How to brief the Fable core session so it does its best, from Anthropic's guide, fitted to this job.

- **Give the goal, the constraints and the reason, not the steps.** The 5.1 notes say prompts written for earlier
  models are often too prescriptive and lower Fable's output, and that it does better when it knows why. So the brief
  says: who reads this (Chadwick at checkpoint 1, then hiring readers of the case study), what it enables (every later
  wave builds on it), what it must cover (what CS3 is about, where it is going, the problems it answers) and where to
  read. It does not script the reading order or the method.
- **Let it scope first.** The guide's advice for hard problems is to let it scope the problem before it works. Say it
  can map the record first and decide what matters.
- **Write each rule with its scope and reason.** Fable treats "never" as absolute. Write A7 as: his chat notes and
  messages are a brief for direction; do not quote them or use them as evidence of how he thinks, because the case
  study must stand on the work. Write A8 as: thinking on this work was shared, often starting with Claude and built on
  and confirmed by him, so do not search for reasoning that came only from him. Write A15 as: no fixed template, so
  the core is not boxed into one shape.
- **Keep the brief light on standing cautions.** Point it to ASKS.md, PLAN.md, the work records and the Mondai archive
  and say what each is for. The guide warns that cautions piled up in notes and instruction files make it ask for
  approvals it does not need or hold routine work.
- **Name what needs no approval.** Reading any file in the repo and the Mondai archive, writing CORE-2.md and running
  `node check.mjs core` until it passes. Name what it must not do: commit, push or touch any other file.
- **Drop hard style limits that are not his.** It follows style rules closely, and a cap such as a word limit per
  sentence makes prose choppy. Keep his own copy rules (no em or en dashes or double hyphens, no Oxford commas) and say
  why: his voice. Leave the rest to the humanizer pass in wave 3.
- **Set length in the prompt, effort in the call.** Run at high effort, the default and where most of the gain sits.
  Effort barely changes reply length, so the brief says five sentences and a short list of problems. Move to xhigh only
  if the judge fails it on depth.
- **Ask for conclusions and sources, not its thinking.** Prompts that ask the model to write out its internal reasoning
  in the reply can trip the reasoning extraction refusal. Ask for each claim with the file it traces to (the
  portfolio's evidence rule), not for a narration of how it got there.
- **Ground every claim.** From the 5.1 notes: before reporting, audit each claim against something read in this
  session, and say plainly what is not verified.
- **Finish the whole task.** If it stops early with a list of what remains, add the guide's "Finishing work" text to
  the brief. More likely at lower effort, so high effort helps too.
- **Write for a reader with no context.** Chadwick reads the five sentences in the chat at checkpoint 1 without having
  seen the files. Add the guide's "Communicating clearly" text, adjusted: key point first, plain words, no labels
  made up during the work.
- **Delegation with a cost line.** If the session reads the record sets in parallel through subagents, say when that is
  worth it and that readers run on Sonnet or Haiku, since subagents can be a large share of a session's cost.
- **Change instructions in a new session.** Fable 5.2 rejects a conversation whose earlier turns were edited. If the
  judge sends the core back, start a fresh session with the judge's notes in the brief rather than editing the old one.

## Asks covered

This file owns no ask outright. It contributes to these:
- **A18 (say every limit, models included):** the second section says which model runs which part, why, what it
  costs relative to Opus and that Fable access for the workflow was not checked.
- **A12 (ideas become results):** the Fable session is tied to one output (CORE-2.md) and one check (`check.mjs core`),
  and the second section says what result would change the pick.
- **A16 and A14 (every element in view, problems throughout):** the second section puts the model best at holding the
  whole record on the part where one focus did the harm and where the problems are found.
- **A7, A8 and A15 (no mining his notes, shared thinking, not rigid):** the prompting notes say how to write each as a
  rule with its scope and reason so Fable follows it without turning it into a wall.
- **A6 and A10 (stop the rewrite loop):** the second section places the strongest model where an unsettled core would
  restart the rounds, and the prompting notes send a failed core to a fresh session.
