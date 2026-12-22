# The harness: points

22 Dec 2026. Chadwick confirmed the section on 22 Dec. It sits after setting it up and before how it holds my standard. These are the points it has to carry. No version is drafted yet.

Most of this comes from the team talk Chadwick built in November, in the Mondai repo. The first pickup pass missed it, because it searched only the portfolio's chats. Paths below are in the Mondai repo unless they start with `../`.

## What Chadwick has already said and made
- "we're using harness engineering as a key tool in our process to help create an AI scalable design system" (11 Nov, `process/harness-engineering/README.md`)
- "you can't just like step in and expect to have you know tier results without a little work and that's when I can set up the framework part" with the framework corrected to "the harness step" in the same message (23 Nov, `team-deck/walk/source/2026-11-23-message.md`)
- "it's like about mentioning the most important parts and where this comes from", "that was key to building the system, essentially", "really specified the process to our product where we're at" and "important we stress the human element here" (21 Nov, `team-deck/source/2026-11-21-lead7-outline2-notes.md`)
- "Keep it ... The whole point is to show them how much it's actually involved in it" (24 Nov, on a lead's pick to cut the ten parts, `team-deck/HANDOFF-2026-11-24-lead16.md`)
- "shouldnt we introduce the harness ... we talk about parts of the harness but never introduce it as a concept as a whole" (11 Dec, `../asks/wave4/review/NOTES-r1.md`)
- Two designed slides: the rings, with AI at the centre, the harness around it and Chadwick on its edge making the calls, and the ten parts as numbered cards (`team-deck/gamma/slides/slide-4.png` and `slide-5.png`).

## Points
- **P1. Why it's needed.** AI lets a small team move fast, and you can't step in and expect great results. It takes work around it. Source: the slide and the 23 Nov message. Weighed: opening on the wrong button of 20 Sep. Out, because Chadwick wants proactive (W72) and turned down opening on checks nobody has explained (W68).
- **P2. What it is, as a whole.** Everything around the AI that keeps it reliable: what it remembers, what it checks and when it hands the call back to me. This is the wording on the slide. Weighed: the outline's "everything an AI works inside". The slide's wording won because it says what the parts do.
- **P3. All ten parts are shown.** Table below. Weighed: showing three or four. Out on Chadwick's 24 Nov answer. The page gives one plain line to each and no more.
- **P4. Where it comes from.** Harness engineering is a known practice, and the ten part names came from slides Chadwick found and shared. The work here was applying it to a design system. The page never presents the names as invented at Mondai.
- **P5. The thinking.** It was fitted to Mondai: the product, the stage it's at and how Chadwick designs. It kept changing as sprints showed what it needed.
- **P6. The human part.** AI does the bulk of the drawing. Chadwick makes the design calls, and the harness decides when a call comes back.
- **P7. The way into the next section.** Three of the ten decide whether a finished screen is right: guardrails, evals and human in the loop. How it holds my standard goes close on those three.

## The ten parts
The first two columns are from the slide. The third is the plain line for a reader outside AI. The fourth is the real thing in Mondai.

| Part | On the slide | What it does | Real in Mondai |
|---|---|---|---|
| 01 Harness engineering | The safety net | Saves the work and keeps a session from losing it | `ops/hooks/autosave.sh` |
| 02 Loop engineering | The cycle | Sets how a design round runs and when it ends | `.claude/skills/new-work/SKILL.md` |
| 03 Context engineering | The briefing | Gives each job only the rules it needs | `mondai/kit/SCREEN-BRIEF.md` |
| 04 Tool design | The toolbox | The checks and scripts AI can use | `mondai/kit/check.mjs` |
| 05 Memory architecture | The notebook | Keeps decisions and their reasons between sessions | `mondai/reference/DECISIONS.md` |
| 06 Orchestration patterns | The conductor | Gives the builder, the critic and the lead one job each | `.claude/agents/screen-critic.md` |
| 07 Guardrails and permissions | The checkpoint | Stops work moving on until it passes | `ops/hooks/merge-gate.sh` |
| 08 Evals for agents | The test drive | Replays past corrections before a rule changes | `ops/replay/README.md` |
| 09 Human in the loop | The final say | Brings design calls back to Chadwick | `.claude/skills/mondai-process/SKILL.md` |
| 10 Observability and tracing | The dashboard | Keeps a record of how each sprint went | `ops/sprint-row/row.mjs` |

## The picture
It starts from Chadwick's own two slides, so nothing new has to be invented. The rings come first: AI in the middle, the harness around it, Chadwick on its edge in green. Then the ring opens into the ten parts, all visible at once at the end. The animator's `Centre and parts` concept is the base for the movement. The rainbow rule and the Heebo type on the slides belong to the talk; the case study has its own look.

Supporting picture: one rule from the brief with its reason under it, since the reason beside each rule is what lets AI handle a case nobody wrote down. The example in the approved outline is the one on dialog buttons.

## What stays out of this section
- The state of each part. On 24 Nov the record rated eight of the ten partial, two weak and none strong (`process/sprint-review-2026-11-24/levers.md`). The section says it's still changing, and what's still open carries the detail.
- The planted mistakes and what happens to a correction. They belong to how it holds my standard.
- Chadwick's result line from the talk: more than twice the screens in about a third of the time. It is a candidate for the system at work. The first period's 140 screens are an estimate, and the talk's own notes say screens drawn per working day didn't change (`team-deck/story/COPY-6.md`), so the page would have to word it as output.

## Round 1 (22 Dec), on the canvas

Pick: A. It opens on the line from the November talk, keeps the names from the slide beside each part and gives the picture the full width. Every version carries P1 to P7. Built by `the-harness-build.py` from `the-harness-r1.json`; tactics walk in `tactics-the-harness.md`.

Checks run: humanizer as the skill, copy check, canvas guard and copy guard by hand, tactics check, blind reader and separate reviewer, reader check twice (`../reader-check/harness-r1/`, first run in `first/`, second run all three versions pass). Three lines in C were reworded in the last humanizer pass after the second reader run: the line on screens coming quickly, 01 The briefing and 10 The final say.

Decided while writing: part 01 is labelled Reliability in A, because Harness engineering names the whole and the part. B and C number the parts in the order they show them. The supporting picture (one rule with its reason) is not in this round.

### A: all ten at once
Covers: P1, P2, P3, P4, P5, P6, P7

**AI lets a small team like ours move fast, but you can't just step in and expect great results from it.**

That takes work around the AI, and the name for it is the harness. It covers what the AI remembers, what it checks and when it hands the call back to me.

Harness engineering is an established practice, and I worked from ten parts of it. I fitted each one to Mondai's product, the stage we're at and how I design. They keep changing as our sprints show what's needed.

Picture: Animated. AI in the middle, the harness around it and me on its edge making the calls. The ring opens into the ten parts and all ten stay in view.

- 01. Reliability, The safety net: Work saves itself as it goes, so it's still there if a session stops.
- 02. Loop engineering, The cycle: A design round has set steps and a set point where it ends.
- 03. Context engineering, The briefing: Each job is given only the rules it needs.
- 04. Tool design, The toolbox: These are the scripts and checks AI can use while it builds.
- 05. Memory architecture, The notebook: Decisions are written down with their reasons for the next session to read.
- 06. Orchestration patterns, The conductor: The builder, the critic and the lead are separate agents with one job each.
- 07. Guardrails, The checkpoint: Work can't move on until it passes its checks.
- 08. Evals for agents, The test drive: My past corrections are run again before a rule change goes in.
- 09. Human in the loop, The final say: Design decisions come to me.
- 10. Observability and tracing, The dashboard: Each sprint leaves a record of how the setup did.

### B: one screen going through it
Covers: P1, P2, P3, P4, P5, P6, P7

**Before AI draws a Mondai screen, it needs to know what we've already decided and what counts as right.**

A design system on its own doesn't tell AI how to build a screen. Everything I set up around the AI to do that is called the harness. It keeps what the AI has to remember, runs the checks on its work and brings the design calls to me.

Other teams use the idea too, under the name harness engineering. Ours has ten parts built around the product, how early we are and the way I work, and I'm still adjusting them.

Picture: Animated. One Mondai screen moves through the harness: what the AI gets before it draws, what happens around it while it draws and the review at the end, where I appear.

- Before it draws
  - 01. The briefing: For each job, AI gets only the rules that apply to it.
  - 02. The notebook: It can look up past decisions and why we made them.
  - 03. The toolbox: It has scripts to measure its own work with.
- While it draws
  - 04. The cycle: A round follows the same steps every time and has a clear end.
  - 05. The conductor: One agent builds and another critiques. A lead agent keeps them on track.
  - 06. The safety net: Its files save on their own in case a session cuts out.
- After it draws
  - 07. The checkpoint: Anything that fails a check goes back to be fixed.
  - 08. The final say: I look at the screens and make the design calls.
  - 09. The test drive: When a rule changes, my old corrections are replayed to see that they still hold.
  - 10. The dashboard: Numbers from each sprint show me where the setup is weak.

### C: what comes back to me
Covers: P1, P2, P3, P4, P5, P6, P7

**AI does most of the drawing now, so I had to work out which decisions should always come back to me.**

The harness is what sorts that out. It's everything around the AI that keeps it reliable. Without it the screens come quickly and aren't good enough.

I started from harness engineering, a practice other teams use too, and shaped its ten parts to our product, our stage and my judgment as a designer. It's still in progress.

Picture: Still or animated. The three rings from my talk: AI, the harness around it and me on the edge.

- What it remembers
  - 01. The briefing: AI starts each job from a brief with the rules and the reasons behind them.
  - 02. The notebook: What we decided and why, kept where any session can read it.
- What it checks
  - 03. The toolbox: The scripts it runs on its own screens.
  - 04. The checkpoint: Work stays where it is until it passes.
  - 05. The test drive: Corrections I've already made get replayed before the rules change.
- How the work runs
  - 06. The safety net: The AI's files save by themselves, so a session that stops doesn't lose them.
  - 07. The cycle: The steps of a design round, including when to stop.
  - 08. The conductor: Building and critiquing are jobs for separate agents.
  - 09. The dashboard: A record of every sprint, so I can see what to fix.
- When it comes back to me, 10. The final say: The design calls come to me once the scripts and agents have settled what they can.
