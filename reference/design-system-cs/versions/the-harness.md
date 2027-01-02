# The harness: points

## Brief: The harness
- What he wants: "its like we talk about parts of the harness but never introduce it as a concept as a whole. we need to provide that context" (11 Dec), "u need to distinguish between the harness part and the harness as a whole" (22 Dec) and "it's like about mentioning the most important parts and where this comes from", with "important we stress the human element here" (21 Nov). On 30 Dec he called it the setup for the rest of the case study.
- A stranger can say: the harness is everything the team puts around the AI to help it do good work. It's there because AI doesn't know Mondai or remember it between chats. A screen goes from a brief to the drawing, the checks and his review, and he sets the direction and decides when it's finished.
- Already turned down: an opening too thin to explain the harness (round 8), parts named before the whole, opening on a mistake AI made, a long passage about him, the ten names presented as invented at Mondai and copy told from the AI's side (round 6).
- Read for the sound: the words of the built framework page, read before the first draft of this opening on 30 Dec.

Written down on 1 Jan 2027, after the draft, when the brief became a step for every section. The quotes and the turned down list were already in this file and in `what-the-harness-is/POINTS.md` before drafting.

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


## Round 2, 22 Dec: version A, refined

Chadwick picked A. Notes acted on: humanizer on every line; the picture rebuilt as our own animation; the reasons rewritten; how it was really built, a layer at a time from what was already there; less about me; the changing given its own part; no line saying what it is called; part 01 stays Reliability so the harness means the whole; tactics answered in chat.

Sources (Mondai repo): the ten part reference, the 4 Nov review and the build that followed, `process/harness-engineering/`; rules split by job, DECISIONS 9 Oct; critique before the round reaches Chadwick and corrections as test cases, `process/CHADWICK-ASKS.md` and `ops/replay/`. AI reading its values from the design file, CLAUDE.md, Truth. The aim line in the second paragraph is an aim and claims no result.

Reader check: two rounds of three runs. Round one flagged an unexplained word and repeats between the ten parts and the changes, all rewritten. Round two flagged one line that named an unexplained reference, since cut, and "At first every rule loaded for every job" as process history, kept because Chadwick asked for the changes to be told. Three lines were reworded after round two and have not been read again.

Kept off the page: where the ten part reference came from, since an unnamed reference stopped all three readers.

**AI lets a small team like ours move fast, but you can't just step in and expect great results from it.**

We built a harness around it, meaning the rules, memory and checks it works inside. The point was for new features to look just as much like Mondai as everything we'd made up to then. I had already built the product's visual identity, but AI starts each session without knowing any of it, or what we decided on the screen before.

The harness has ten parts, built up a layer at a time from what we were already doing. A screen should be consistent before anyone reviews it, so the review can be about the design.

Picture captions: AI on its own / Ten parts go around it, one at a time / The design calls come to me / Every sprint we go around again, and some of the parts change

- 01. Reliability, The safety net: Work saves itself as it goes. If a session stops, the next one picks it up from there.
- 02. Loop engineering, The cycle: A design round follows set steps and ends at a point where I can look at it.
- 03. Context engineering, The briefing: AI gets the brief, the sources and the rules for the job in front of it.
- 04. Tool design, The toolbox: AI reads its values from the design file, so it doesn't have to guess a colour or a size.
- 05. Memory architecture, The notebook: Decisions are written down with their reasons. A new session can see why a screen looks the way it does.
- 06. Orchestration patterns, The conductor: The work is split between agents, so no single session has to hold all of it.
- 07. Guardrails, The checkpoint: Work can't move on until its checks pass, even when we're short on time.
- 08. Evals for agents, The test drive: A change to the setup is tried on real cases before we rely on it.
- 09. Human in the loop, The final say: Questions of taste come to me with a recommendation attached.
- 10. Observability and tracing, The dashboard: Each sprint leaves a record of how the setup did, and that's where the next changes start.

### How it changes

**The harness keeps changing as we use it, because every sprint brings design work it hasn't handled before.**

When a sprint ends we go back over the ten parts and look at where the work slowed down, or where I had to correct the same thing twice. Those are the parts we adjust before the next one starts.

- 03. Context engineering, Fewer rules at a time: At first every rule loaded for every job. As the list grew, AI began applying some of them to work they weren't written for, so we split them up by job.
- 06. Orchestration patterns, A critique before mine: My review was the only close look a new screen got. We added an agent whose only job is to critique, and each round goes through it before it reaches me.
- 08. Evals for agents, Corrections as test cases: Changing one rule could bring back something I'd already corrected. We turned my past corrections into test cases, and a rule change is run against them before it goes in.


## Round 3, 22 Dec: the picture in the animator style

Chadwick asked where the ring's look came from, since it was not the animation style that had been set up. It had been drawn from scratch from a talk slide. It is replaced by a picture drawn with the concept animator's own code: a new feature goes into AI, the ten parts are added around it, the feature goes through again and comes out in Mondai green. The words of the section have not changed.

Picture captions: AI starts on a new feature / All ten parts are in place / The feature goes through again / This time it looks like the rest of Mondai / Questions of taste come to me / Every sprint, some of the parts change


## Round 4: words and picture as one

Chadwick: "we dont need the text on the bottom AND the disply", it is "supposed to be integrated together". Each card now holds its own part with its number, name, title and line. The list under the picture and the caption bar are gone. The words themselves have not changed. The picture builds once and stays, so nothing is taken away while it is being read.


## Round 5: the hub, and a section per part

Chadwick, typed in the old lead chat: use the tool's centre look with the harness in the middle, told apart from its parts; a section for each part, the check flow being the favourite; the last round was too heavy and did not read as an animation; the descriptions can go, since each part's section will explain it.

The harness is the one green card in the middle and the ten parts are names only. Three part sections are drawn to agree the style: 02, 07 and 09. Their lines are the same as before. The other seven lines are kept in `the-harness-r5.json` for their own sections, and their pictures are picked in `../../../docs/motion/harness/state_list.md`.
In the 07 picture the checks named are real ones (colour, spacing, copy). The button that is not in the system is an example, not a record of one.
How it holds my standard, the next block on the page, was going to look closely at 07, 08 and 09. With a section for each part it needs a different job or it repeats them.


## Round 6: full sections

Chadwick on round 5: "no im talking full sections not just short explanations". The check flow comes from a page where the checks are a chapter of their own: a headline, several headed passages, an example and the moving picture. Round 5 had put one line beside each picture.

Each part drawn is now a section with a headline, its story, a full width picture, the detail and a closing point. The rest of the round is unchanged. All text is in `the-harness-r6.json`.

**02. The cycle**
- My reviews kept going to problems that should have been caught before the screens ever reached me.
- Now every round runs through the same four steps. AI gets a brief and builds the screens in the design file. A separate agent critiques them, and then they come to me.
- I review in the design file too, editing as I go and talking through what I see. My notes get turned into a list, and the next round starts from it.
- Brief
- Something of ours to match
- The brief holds the job, the words for the screen and the closest screen we've already shipped. AI reads all of it before it draws.
- Build
- Base screens first
- AI builds the main version of each screen from our own components. Empty, waiting and error versions come after I've approved it.
- Critique
- A second pair of eyes
- An agent that didn't build the screens goes through them. It can't change anything. It also checks that my earlier notes still hold.
- My review
- Time for the design
- I look at whether the screen is clear and feels like Mondai. When I fix something, the fix goes to every other screen it applies to.

**07. The checkpoint**
- An AI screen had the right colours, spacing and type, so it passed its checks with buttons we'd never made.
- Those checks only compared values. Every colour and size on the screen was one of ours, so nothing was flagged. I caught the buttons by eye. After that, a button had to come from our library to pass.
- The checks have grown that way ever since. They read each screen in the design file before I see it. When something's wrong they name the exact layer, AI fixes it and the check runs again.
- What it can't tell me
- A check can measure a gap, but it can't say whether a layout is clear or whether the right thing stands out. I still have to look at the screen for that.
- Components
- The size we designed
- Buttons and inputs keep the size they have in our system. If AI stretches one to fit a space, the check finds it.
- Spacing
- Groups that read as groups
- Gaps come from our spacing tokens. The space between two groups has to be bigger than the space inside them.
- Type
- Our text styles, unchanged
- All the text on a screen uses one of our styles, with no size or weight changed on top of it.
- Actions
- One main button
- A page gets one main button, and so does a dialog. With two, people have to work out which one matters.
- Copy
- Sentence case
- Titles, buttons and links are all written in sentence case. Names keep their capitals.
- My corrections
- Notes that became checks
- Some of my review notes are checks now. One of them stops a line of text from running too wide to read comfortably.

**09. The final say**
- AI kept bringing me questions it could have answered by looking at the work we'd already done.
- The few decisions that needed me were getting buried. So AI looks for the answer first, in our past decisions and in the design file. If it finds one, it carries on.
- A lot of what's left is taste. I see the options drawn side by side, along with the one AI would pick and why. Then I choose.
- After I decide
- My answer is written down with the reason behind it. The next session can find it, so I shouldn't have to answer it twice.
- Comes to me
- How a screen should look and feel
- A change to how the product works
- Anything that's hard to undo
- One of our patterns going against good UX practice
- AI settles it
- Anything we've already decided
- Facts it can look up in the design file
- Choices inside a direction I've set
- Whether a fix worked

Where the claims come from (Mondai repo):
- 07 headline and first paragraph: `design-system-ai/EVIDENCE.md`, Act two, 20 Sep; the button gate that followed is in `ops/check-ledger.md`, the cohort audit row of 2 Oct. CONFIRMED. The picture's flagged button is now this real case. "Colour" came out of the picture because the current screen check does not read colour; it reads components, spacing and type.
- 07 details: `ops/screen-check/README.md` (resized, group-gap, text-style, two-primaries, case), `ops/craft/core.mjs` (spacing tokens), `mondai/RULINGS.json` R15 (text width). CONFIRMED.
- 02: `.claude/skills/new-work/SKILL.md` stage 4, `mondai-design` steps 5 to 7, `.claude/agents/screen-critic.md`; the headline is the 4 Nov lever review and NUMBERS N11; the repeat rule is `process/harness-engineering/README.md`. CONFIRMED.
- 09: `CLAUDE.md` Deciding and Truth; the headline is the 4 Nov lever review, Human in the loop. CONFIRMED. "A lot of what's left is taste" is PARAPHRASE, not counted.

Open: How it changes repeats the critique step of 02. When all ten sections exist, its three changes move into 03, 06 and 08 or it goes.

After round 6: Chadwick on "When I repeat myself", in a canvas comment on 23 Dec: "this section is dumb." It is gone. It answered a question nobody reading would have, and the section already ends on the review.

## Round 7, 23 Dec

Chadwick on round 6: it reads like AI, it is told from AI's side, and it explains the details of the system when it should explain the concepts. Also "AI slop writing", and "unless i say otherwise" as the missing end of the line on carrying a change to other screens. Round 6 had passed only the script checks and never went through the reader check.

What changed: the cycle, the checkpoint and the final say are rewritten. The four step lists, "After I decide" and the three examples under How it changes are gone. Part numbers are off the section names.

Reader check: five drafts, three Sonnet runs each, with an extra question on whether a line reads as AI, is told from the machine's side or is inner detail (`../reader-check/harness-r7/`). The fifth draft still had two lines all three readers marked as process story (the buttons, and AI asking too much). They stay because they are the problem each section answers. Four lines were reworded and one was added after that run, so the exact final wording has not been through the readers.

Sources are the ones listed under round 6. "AI would sometimes make up its own parts" rests on the button case and is otherwise PARAPHRASE.

Copy on the artboard:

- The harness
- AI lets a small team like ours move fast, but you can't just step in and expect great results from it.
- We built a harness around it, meaning the rules, memory and checks it works inside. The point was for new features to look just as much like Mondai as everything we'd made up to then. I had already built the product's visual identity, but AI starts each session without knowing any of it, or what we decided on the screen before.
- The harness has ten parts, built up a layer at a time from what we were already doing.
- The safety net
- The cycle
- The briefing
- The toolbox
- The notebook
- The conductor
- The checkpoint
- The test drive
- The final say
- The dashboard
- When AI designs a screen, the work goes through a few rounds before it's finished, like it would on any team.
- AI would hand me its first version as if it were finished, and there was usually more to do. Now every screen gets a critique before it comes to me. I give my feedback, AI works on the next version, and we keep going until I'm happy with it.
- The critique
- A second AI looks over the screen before I do. It catches the obvious problems first, which gives me more time with the design.
- My review
- I check that the screen makes sense to use and feels like Mondai. When I change something, the same change is made on every other screen that needs it, unless I say otherwise.
- AI would sometimes make up its own parts for a screen when it should have used the ones we'd already designed.
- One time it was the buttons. AI had the colours and type right, and then it drew its own buttons.
- So we added a check that compares each screen with our design system, and anything that doesn't belong gets fixed before I review it.
- What we check
- The basics that make a screen look like Mondai: the buttons, the spacing and the text styles.
- Adding new checks
- If I keep giving the same feedback, we can add it as a check so I don't have to keep looking for it.
- I had to work out which decisions AI could make on its own and which ones it should bring to me.
- At first it asked me about too much, including things we'd already settled. Now it looks through our past work before it asks.
- If it's a question of taste, I get a few options and I choose from those.
- Decisions I make
- How a screen looks and feels
- How the product works
- Anything that's hard to undo
- Decisions AI makes
- Things we've already settled
- Small choices once I've set a direction
- Facts it can look up
- How it changes
- The harness keeps changing as we use it, because every sprint brings design work it hasn't handled before.
- When a sprint ends we go back over the ten parts and look at where the work slowed down, or where I had to correct the same thing twice. Those are the parts we adjust before the next one starts.
- Screen
- Button
- Components
- Spacing
- Type
- Brief
- Build
- Critique
- Moves on
- In past work
- In the design file
- A matter of taste
- A question
- Carries on
- Not in the system

## Round 8, 23 Dec

Chadwick: "why would you skip the reader check?" Round 7 had gone up with two standing flags and a few lines no reader had seen. This round passed on its exact words after six reader rounds (`../reader-check/harness-r8/`).

Two lines stay against the readers because they are Chadwick's own words (`kept.txt`): "you can't just step in and expect great results from it" and "unless I say otherwise". The intro is reworded because all three readers found it stiff. The line on building the parts up in layers is out: every way of saying it was flagged, so it needs its own place, not a clause.

"Fixes for small mistakes" rests on the screen check, where AI fixes what it finds before the review. CONFIRMED in the Mondai repo, `.claude/skills/mondai-design/SKILL.md`, the screen check step ("Fix each fault").

Copy on the artboard:

- The harness
- AI lets a small team like ours move fast, but you can't just step in and expect great results from it.
- We want new features to look like they belong with everything I'd already designed, and AI doesn't know what that is unless we tell it. So we set up a harness, which gives AI our rules and checks what it makes.
- There are ten parts to it.
- The safety net
- The cycle
- The briefing
- The toolbox
- The notebook
- The conductor
- The checkpoint
- The test drive
- The final say
- The dashboard
- When AI designs a screen, the work goes through a few rounds before it's finished, like it would on any team.
- AI would hand me its first version as if it were finished, and there was usually more to do. Now every screen gets a critique before it comes to me. I give my feedback, AI works on the next version, and we keep going until I'm happy with it.
- The critique
- A second AI catches the obvious problems first, which gives me more time with the design.
- My review
- I check that the screen makes sense to use and feels like Mondai. If I change something there, it changes on every other screen that has it too, unless I say otherwise.
- AI would sometimes make up its own parts for a screen when it should have used the ones we'd already designed.
- A made up button is easy to miss when the colours and type around it are right.
- So we check for it, and by the time a screen gets to me its parts should all be from our design system.
- What we check
- The basics that make a screen look like Mondai: the buttons, the spacing and the text styles.
- Adding new checks
- If I keep giving the same feedback, we can add it as a check so I don't have to keep looking for it.
- There are decisions I always want to make myself, so AI has to know which ones to bring to me.
- If it's a question of taste, I get a few options and I choose from those.
- A lot of other questions don't need me, because we've already settled them in past work.
- Decisions I make
- How a screen looks and feels
- How the product works
- Anything that's hard to undo
- Decisions AI makes
- Small choices once I've set a direction
- Fixes for small mistakes
- Facts it can look up
- How it changes
- The harness keeps changing as we use it, because every sprint brings design work it hasn't handled before.
- When a sprint ends we go back over the ten parts and look at where the work slowed down, or where I had to correct the same thing twice. Those are the parts we adjust before the next one starts.
- Screen
- Button
- Components
- Spacing
- Type
- Brief
- Build
- Critique
- Moves on
- In past work
- In the design file
- A matter of taste
- A question
- Carries on
- Not in the system

## Labels, 24 Dec

Chadwick restyled the "Screen" label on the canvas by hand, then asked: "make all thesse labels 14px and brighter white like the one above". Every picture label is now 14px, #f2f1f8, regular weight. Labels on a green tile stay dark. No words changed.

The canvas showed 16 when a label was selected, because the 14 sat on the text inside the box. `harness-r8/labels.py` now puts it on the box, for all 26 labels, and the build runs it.

## Round 9, 30 Dec

Chadwick, through the lead chat: "This is not our process for how we write case studies We're picking up where we left off". The three new versions in `what-the-harness-is/` are set aside, and this is a round on version A.

What changed: the opening is full. It says what the harness is, follows one screen through four steps, says where Chadwick comes in and where the idea comes from, then names the ten. Everything from the ten part picture on is round 8, word for word. The words are in `harness-r9/opening.json` and the pictures are his line drawings, still.

The two boards: the first shows AI in the middle with ten blank boxes around it, no names. What moves: the boxes draw in around the middle screen. In the four steps one screen travels left to right, blank at the brief, drawn at the second, held at the barrier until it lifts, then in front of Chadwick, and back once.

Not on the canvas yet. The reader check on these words has not run (sub-agent limit), and the canvas waits for Chadwick's yes in this chat.

Checked after building round 9: the archive of Chadwick's build chats (March to September) never mentions the harness, which came later. It does back the line that AI starts each new chat without what came before, since that was a standing problem from May on. No words changed.

### Round 9, the look

Chadwick on the page: "Can you please make this look a little bit more like my portfolio case studies? Because I can see some things here that aren't quite matching up". The first page took its type from the scroll page's stylesheet and its layout from the canvas artboards, not from the built case studies. `harness-r9/page.mjs` now reads the site's tokens and follows the framework page: headlines on different grid columns, a narrow column of text beside a picture that runs off the right edge, step names as numbered capital labels, a hairline and the same space between sections, no outlined boxes added. It is at https://claude.ai/artifact/D2JY4Vn1ep5F5Eu6ywaoeS in place of round 1, which stays in `what-the-harness-is/r1/`.

Readers, three runs (`../reader-check/harness-r9/`): the opening passes apart from the line on other teams using harness engineering, which all three called background. It stays because Chadwick asked for where the idea comes from. All three explained the harness back correctly. None could tell who checks a screen against the design system.
The parts after the opening now repeat it: the rounds, the second AI and the design system check in the cycle and the checkpoint. They were left word for word. They need a trim before round 9 goes on the canvas, and `harness-r9/build.py` still draws the older layout of the opening.

### Round 9 on the canvas artboard, 1 Jan

Chadwick asked to move forward, so round 9 goes back to the canvas as version A in place of round 8 (saved as `harness-r9/round-8.dc.html`). The words are in `harness-r9/canvas-copy.json` and `canvas.py` builds the artboard. The cycle and the checkpoint lost the lines that repeated the opening, and the ten parts are named inside their picture with no sentence over it.

Readers, two rounds of three (`../reader-check/harness-r9/canvas-first/` and `canvas-second/`). The first left five lines: the two on the ten parts are gone, the checks step is told from the team's side and the last line of the checkpoint is cut. The second left one: the cycle's "So we plan on more than one round" repeated the four steps headline, which ended "if I want changes we go around again". That headline now reads "We take every new screen for Mondai through the same four steps, starting with a brief and ending with my review." No reader has seen it yet, so the canvas still shows round 8.

### Round 9 is on the canvas, 1 Jan

Chadwick said yes. The third reader round passed on the final words, the brief check passes and round 9 replaced round 8 in the harness artboard. The Master was not touched. Two readers out of three still find the opening line stiff; it is built on Chadwick's own words (23 Nov) and stays. Not approved yet. The separate page is retired.

Every line:

- The harness
- AI lets a small team like ours move fast, but you can't just step in and expect great results from it.
- AI can draw a whole screen for us, but it doesn't know what Mondai looks like or why we designed it that way. We have to tell it, and it forgets all of that when we start a new chat.
- So we set up a harness, which is everything we put around the AI to help it do good work. That means the instructions we give it, the past decisions we keep for it and the checks we run on a screen before it reaches me.
- Making it ours
- Plenty of teams that work with AI have a harness. We built ours around Mondai, which is still a young product, and around the way I design.
- What happens to a screen
- We take every new screen for Mondai through the same four steps, starting with a brief and ending with my review.
- 01. The brief
- We tell AI what the screen is for and which of our finished screens it should match. We also keep notes on why we've designed things the way we have, so it can read up on a decision before it starts.
- 02. The drawing
- AI draws it in our design file, where I can open the screen and change anything by hand.
- 03. The checks
- We run a check to make sure everything on the screen comes from our design system, and we get a second opinion from another AI. That way my review isn't taken up by small mistakes.
- 04. The review
- I go through the screen in the file. Some things I change myself, and the rest I talk through with AI.
- Where I come in
- The direction comes from me at the start. After that I'm the one who decides when a screen is finished.
- The cycle
- AI would hand me its first version as if it were finished, and there was usually more to do.
- So we plan on more than one round for every screen, and each new round starts from my notes.
- The first round
- We get the main version of a screen right before anything else. The empty and error versions come once I've approved it.
- My changes
- When I change something on one screen, AI makes the same change everywhere else it appears, unless I say otherwise.
- The checkpoint
- AI would sometimes make up its own parts for a screen when it should have used the ones we'd already designed.
- A made up button is easy to miss when the colours and type around it are right.
- What we check
- The basics that make a screen look like Mondai: the buttons, the spacing and the text styles.
- Adding new checks
- If I keep giving the same feedback, we can add it as a check so I don't have to keep looking for it.
- The final say
- There are decisions I always want to make myself, so AI has to know which ones to bring to me.
- If it's a question of taste, I get a few options and I choose from those.
- A lot of other questions don't need me, because we've already settled them in past work.
- Decisions I make
- How a screen looks and feels
- How the product works
- Anything that's hard to undo
- Decisions AI makes
- Small choices once I've set a direction
- Fixes for small mistakes
- Facts it can look up
- How it changes
- The harness keeps changing as we use it, because every sprint brings design work it hasn't handled before.
- When a sprint ends we look at where the work slowed down, or where I had to correct the same thing twice. Those are the parts we adjust before the next one starts.

## Round 10, notes on round 9 and a first draft, 1 Jan

Chadwick's notes on round 9, as passed on by the lead chat (the full text is in the "Round 10" part of `docs/motion/cs3-harness-scroll/sections/01-what-the-harness-is.md` on `claude/lucid-cray-wtaoux`):
1. It doesn't tell us what the harness is.
2. It doesn't say why it's needed, or why AI can't run on its own.
3. The background is gone: that it is something other people use.
4. Show the whole harness while explaining what it is and why it exists.
5. Then go into its parts and why they matter, then the sections.

Draft words are in `harness-r10/lines-draft.txt`. Not read by the readers, not on the canvas, not approved. All ten drawings stay on screen from the first line. The four steps and "Where I come in" come out, because the cycle and the final say cover them. One line per part is back, although on 22 Dec he cut the descriptions from the picture because each part would get its own section: seven of the ten have no section yet.

Sources for the background lines, opened 1 Jan: OpenAI "Harness engineering" (11 Feb 2026), Augment Code's guide to harness engineering for AI coding agents and Anthropic's post on harnesses for long running agents. All three are about software work. "Established" is a judgement from those, and the page cites none of them.

Chadwick on the round 10 draft, 1 Jan: "this is a better direction". It still doesn't explain why the harness matters. His points: people think AI can just design things and make them look good; AI slop is a problem in visual design, organization and UX; Mondai has depth and many connected parts, which takes systems thinking; AI makes mistakes, so it needs a strong structure; that structure has to be personal to the product and to him; the work isn't possible without it; the case study is about this, so the section has to explain it. He asked for a new session to research further before the next round. Brief: `research/cs3-why-the-harness/BRIEF.md`. Round 10 waits for it.

### Round 10, Chadwick on the draft, 1 Jan

"this is a better direction", and it still doesn't get across why the harness matters. His points, in order: people think AI can design anything and make it look good; AI slop, in looks and in organisation; AI is bad at UX too; the product has depth and many connected parts, which also shows the system thinking; AI can't do that and makes mistakes; so it takes a really strong structure, and that structure has to be personalised; the work isn't possible without it. The whole case study is on this, so the section goes into it fully.

He asked for a new session to research it first: branch `claude/cs3-harness-context-research`, report at `reports/cs3-harness-context/REPORT.md`. The next draft waits for that report. Round 9 stays on the canvas until then.

### Round 10, the outline after the research, 1 Jan

Research: `reports/cs3-harness-context/REPORT.md` on `claude/cs3-harness-context-research`. Three separate checkers who did none of it opened every source: 93 of 118 claims hold as written, 22 hold in part and 3 don't. The argument and the order still stand. What changes for the copy:
- The hours someone has in a week is still the example. A change takes effect the following week, and the product can also adjust the target itself, so the page never shows or says that everything moves at once.
- "Points that need judgement tied" is out. That test did not sort its points that way.
- Nothing on the page about results, speed or fewer corrections. The record is mixed.
- "A structure that doesn't fit can make the work worse" holds. No cases are told on the page.

Argument: AI can make a screen look finished, but Mondai is a lot of decisions that depend on each other, and AI doesn't have them unless they are built in around it.

1. AI can make a good looking screen in no time. Granted in full, with Chadwick's opening line.
2. Looking finished hides what's wrong: it looks like everything else, it's organised badly and it doesn't work for the person using it.
3. Mondai isn't one screen. One example: the hours someone has in a week.
4. Those connections are decisions somebody made, with reasons. AI doesn't know them and fills the gap with a guess.
5. So we built a harness: what it is and its three jobs, telling, checking and bringing decisions back.
6. It had to be ours. The practice is known; this one is fitted to Mondai and to how Chadwick designs.
7. The ten parts and why they need each other.
8. What it makes possible: AI does a lot of the drawing, and the direction and last look stay with Chadwick.

All ten drawings stay on screen from the first line, as Chadwick asked. Waiting for Chadwick's yes on this outline before any copy.

### Round 10, Chadwick on the outline, 1 Jan

"Okay, I think kind of", then the correction: the outline made it sound as if AI handles the look well. "there's literally a look for AI slop ... That's why, like, design skills exist". The sources back this: Anthropic's post on its own design skill (12 Nov 2025) says that without guidance the model nearly always lands on the same font, purple gradients and little motion, and names that look AI slop. The Lovable study found 88% of 73 sites in six visual groups.

Beats 1 and 2 change. Out: "AI can make a good looking screen in no time" and "looking finished hides the problems" as the main idea. In: what AI does on its own has a look, it's bad and it isn't Mondai. Then the organisation and the UX, then the connected parts. The argument is now: on its own AI gets the look, the organisation and the UX wrong, and it doesn't know how Mondai fits together, so it can't do this work without a harness around it.

Full words are in `harness-r10/lines-draft.txt`; the earlier draft is `lines-draft-1.txt`. Copy check passes. No reader has seen them and they are not on the canvas.

### Round 10, Chadwick on the words, 1 Jan

"It's getting better". His notes: the "goes deeper than the look" line ranks the problems, and neither the look nor the rest should sound more or less important; it must not sound as if AI builds everything without his input; the harness needs a fuller, more general explanation (what controls the AI, how it works, the instructions, avoiding errors, the checks, the person) without naming the parts; why it had to be our own is about Mondai's branding, consistency, how AI uses information and research, not about teams; clear for someone who knows nothing about harnesses; split into two sections.

Now two sections: "Why AI needs help", then "The harness". Words in `harness-r10/lines-draft.txt`, the version he read is `lines-draft-2.txt`, gates in `harness-r10/GATES.md`. The full harness picture with all ten drawings stays through the second section. The first section gets its own picture. Not on the canvas, and no cold reader has seen them.

Source for the research lines: in the Mondai repo, `.claude/skills/new-work/SKILL.md` (stage 2) and `mondai/kit/SCREEN-BRIEF.md` ("What a reference sets").

### Carried into round 10 from the handover, 2 Jan

Full list: part A of `../handoff-pickup/HANDOVER-2027-01-02.md`. Two things to act on:
- The cycle still says "The empty and error versions come once I've approved it". Chadwick's canvas comment on round 6 called that kind of detail "not the point", so it comes out when round 10 is built.
- The words in the cycle, the checkpoint, the final say and how it changes are not approved. Ask about them once the two new sections are settled.

### Round 10, Chadwick on the length, 2 Jan

"it seems like it's a little bit longer than before ... are we sure we don't mean to pick us up in more parts? Like I don't want it to be feeling too much to read either". Measured: the two sections ran 202 and 233 words, and most blocks on the built framework page run 72 to 169. So both: cut, and split into four, one idea and one picture each. The version he read is `harness-r10/lines-draft-3.txt`.

1. Why AI needs help. Picture: one screen with the problems in it.
2. Everything is connected. Picture: one number reaching several screens.
3. The harness. Picture: the whole harness with all ten drawings.
4. Made for Mondai. The same picture stays and leads into the ten parts.

### Round 10, two sections again, 2 Jan

Chadwick's notes on the four sections: the picture is one thing that animates along the scroll, so a split has to make sense for the animation; "one screen with those problems in it" made no sense; the target date example needs the framework case study, and the reader may not have read it; say what a harness is, then why we need it, split into the visual side and the non visual side; it may not need three sections.

Now: "The harness" (what it is), then "Why we need one" (how a screen looks, how a screen works). The version he read is `lines-draft-4.txt`. Two rounds of three readers: `../reader-check/harness-r10/draft-first/` and `draft-second/`. The second flagged one line, the count of ten parts, and it is cut. No reader has read the words since that cut, and the canvas needs one more run on the final artboard.

The reader check had passed the target date line. Cause and fix: `fixes/2027-01-02-reader-check-product-rules.md`.

One picture the whole way, the harness board. For the scroll chat to build, not built here:
1. What it is: the board is flat with AI in the middle, and the ten parts arrive around it.
2. How a screen looks: the board tips, and the briefing and the checkpoint light up.
3. How a screen works: those dim, and the notebook and the final say light up.
4. All ten light up and the path starts into the parts.

The one line for each part is out. Chadwick turned those lines down in round 5 and asked for full sections, and putting them back in the first round 10 draft was a mistake. The names stay in the picture.

### Round 10, the context back in, 2 Jan

Chadwick: "This is good. I think the only thing that's missing is that it doesn't set up the context of like AI not working on its own". The cut to two sections took it out. It's back as one passage under the second headline, before the look: what AI tools promise, that a product is a lot of decisions that have to fit together, that AI can't plan that on its own and that it says its own work is good. Everything else stays word for word, apart from the research line, joined to the sentence before it. The version he called good is `lines-draft-5.txt`.

Sources, from the research report: Lovable's own claim of production ready apps from a chat, and Anthropic (24 Mar 2026) on agents skewing positive when they grade their own work. "AI can't plan that on its own" is Chadwick's own view (1 Jan).

Readers (`../reader-check/harness-r10/draft-third/`): the new passage passed apart from its last sentence, and the research line didn't follow. Both are reworded and not read again yet.

Picture for the passage: everything around the AI goes dark and it's left alone in the middle of the board. Then the parts come back: first the ones for the look, then the ones for how a screen works, then all ten.

### Round 10, three parts and no case against AI, 2 Jan

Chadwick: keep the three paragraph shape, with the context spread through the harness, the visual side and the other side. The separate passage sounded defensive, as if AI wrote it: "actually AI can build a website on its own but here's what it can't do". The version he read is `lines-draft-6.txt`.

Now three parts: the harness, how a screen looks, how a screen works. The context sits inside each one, told as what happens when he designs with AI. Out: what AI tools promise, AI grading its own work and the opening line "AI lets a small team like ours move fast, but you can't just step in and expect great results from it". That line is Chadwick's own, and it has the same "AI can, but" shape he objected to, so it comes back if he wants it.

Readers were asked one extra question this time: which lines sound defensive. First pass (`draft-fourth`): four lines, by all three. After the rewrite (`draft-fifth`): two lines by all three, plus one repeat. Those are reworded and not read again yet. All three said the writer sounds like someone who designs with AI every day.

### Round 10 as artboards, 2 Jan

Chadwick: "Sure, this is fine", and asked if it should be one section, with smaller headers and the first sentence bolder as you step into each part, as one option. Built in `harness-r10/` by `canvas.py` from `copy.json`; pictures in `shots/`.

- A, the option he described: one section and one big headline. Each part opens on a bolder first line beside the same picture. All ten parts are lit, then the briefing and the checkpoint, then the notebook and the final say.
- B, the short one: one headline, the picture across the full width and three short columns in their own words.

Pick: A, because the parts light up as the words need them, which is what the scroll does.

Changed in the words since he said fine: the research line moved into the first part, "All of this is specific to Mondai" became "They're specific to Mondai", and in the cycle "The first round" and "My changes" are out, since one was the detail he called "not the point" and the other repeats the opening. "Facts it can look up" is out of the final say, since it isn't a decision. "Unless I say otherwise", his own words, went with "My changes".

Covers: both carry what a harness is, the rules, the look, the decisions and his part. B leaves out the research and how mistakes carry over.

### Round 10, A picked and on the canvas, 2 Jan

"I think overall this makes sense and this is good ... So I guess that means I like A". Readers passed A's exact words. It replaced round 9 in the harness artboard, and B stays in `harness-r10/` only. Words and what each passage shows: `harness-r10/PASSAGES.md`. The live canvas had one change saved from the page, the artboard height (8508 to 8000). It is kept, so there is some empty black under the content, which is 7136 high.

Chadwick is worried about the timing: that the text stays up long enough on scroll for nobody to feel they're speeding through it. He asked for a new session to work that out: "Portfolio: how long the text stays up on scroll", branch `claude/scroll-reading-time`.

Still to ask him: the words in the cycle, the checkpoint, the final say and how it changes. The Master has not been changed.

### The harness approved into the Master, 2 Jan

Chadwick on the four lower parts: "they're okay", apart from "So we plan on more than one round for every screen, and each new round starts from my notes", which read as very AI. It was written in round 9 when the cycle was shortened. It is two matching clauses, a pattern the humanizer names, and it was missed on that pass. It is now "It usually takes a few rounds of my notes before a screen is right."

Three readers read the whole section and none flagged the new line. Two of them flagged a line in the opening that Chadwick had already approved and an earlier round had passed ("They're specific to Mondai, so we had to build the harness ourselves"). It stays as approved.

A canvas frame can be 8000 high at most. The Master with the harness is 11557, so the harness is a second frame titled Master, right under the first (`master.py`). The change of the harness frame from 8508 to 8000 was this limit. The round 10 frame is still to the left as an old copy, since the canvas would not let it be removed without undoing changes saved from the page.
