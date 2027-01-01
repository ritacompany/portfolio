# Brief: why product design with AI needs a harness

For the research chat. The writing chat (`session_01NtNprrCdsgTDvyUNqQxcN6`) owns the case study words and the canvas. You own this folder, `research/cs3-why-the-harness/`, and nothing else.

## What Chadwick asked for, 1 Jan 2027, in full

His message is the last entry in `.claude/harness/words/cs3.md`. Read all of it before anything else. The heart of it: "AI basically AI can't do that like there's just so much AI can't do on its own", "we can't do this work without it at all", "your structure also needs to play personalized" and "maybe have new session research to explore because I think there's just so much more that I'm not even saying that goes outside of that".

He said this about the draft in `reference/design-system-cs/versions/harness-r10/lines-draft.txt`, which he called "a better direction".

## The job

Give the writer the full context for the opening of the harness section: why AI can't design a product like Mondai on its own, and why the structure around it matters enough to be what this case study is about. Go past what he listed. He expects you to find things he didn't say.

## Questions

1. **What people believe and what is true.** Many people think AI can just design things and make them look good. What can it really do well now, and where does it fall down?
2. **AI slop in design.** What it is in visual design, in organisation and in UX. Why it happens: why results drift to the same look, and why a screen can look finished and not work.
3. **Depth.** Why a product with many levels and connected parts is harder than one screen: a change in one place affecting others, states, flows, what was decided before.
4. **Systems thinking.** What a designer has to hold together that AI doesn't. What that says about Chadwick's part.
5. **Structure, and why a generic one isn't enough.** What teams put around AI, what that practice is called and where it came from, and why it has to be fitted to the product and the person.
6. **Mondai itself.** What in the record shows each of these really happening: what AI did without the structure, which connected parts made it hard, what was built and what changed. Say plainly where the record is thin or disagrees with him. "Not possible without it" is a strong claim: find what supports it, and say what the page can honestly say.
7. **What else.** What a design lead or hiring manager would ask that nobody here has raised.

## Where to look

- Here: `reference/design-system-cs/versions/the-harness.md` (the brief, points and every round), `reference/design-system-cs/realign/CONTEXT.md`, `reference/design-system-cs/draft/`, `.claude/harness/words/cs3.md`.
- `ritacompany/mondai`, read only: `process/harness-engineering/`, `process/review-2026-11-04-agent-levers/`, `team-deck/`, `mondai/reference/`. `ritacompany/mondaihistory`, read only, for his build chats.
- The web: open and read every source you use. Prefer studies, practitioners with real examples and first hand accounts over marketing. Note the date, because AI changes fast.

## What to hand back

`RESEARCH.md` in this folder:
- The answer first: the argument in one sentence, then the five or six strongest reasons, each with its evidence.
- For each finding: what it says in plain words, the source (link or file path), whether you checked it yourself and how sure you are.
- What Chadwick could say from his own work, kept apart from what is true in general.
- What to leave out, and why.
- No case study copy. The writer does that.

Have the web claims checked by a fresh agent that did not find them, and drop or mark what fails.

## Limits

- This repo is public. Describe Mondai's records in your own words and name the path. Copy no Mondai files, internal passages, numbers about the company or colleague names.
- Nothing in FLORA. Don't touch the canvas, `site/`, skills, hooks or any other branch.
- Helpers run on Sonnet, at most three at once and six in total.
- No reminders, timers or PR watching.
- No dashes as punctuation and no Oxford commas in what you write.
- Write your gates first with the unlazy skill, few and real.
- Push to `claude/cs3-harness-why-research` only. When it's done, send the writing chat one message with the path and the argument in a sentence. Ask Chadwick nothing unless only he knows the answer.
