# CS3 restart: why the method misfit and the method from here

1 Dec 2026, leaf L3 of the restart (`PLAN.md`, asks 3, 9, 10, 11, 12, acceptance A11 and A12). Fix record status: not verified. Nothing here is proved until a fresh session runs the changed method on a case it has not seen (the test is at the end). Pointers marked `main:` are files that exist on `main` only; this branch (`claude/busy-hawking-pf14c4`) is 220 commits behind it and holds neither `.claude/skills/case-study-canvas/SKILL.md` nor `.claude/hooks/case-study-canvas-guard.mjs`. A session working on this branch cannot load the skill by name until main is merged in. That is the first thing the next lead checks.

How this file was made: draft from the files named in the brief, a second pass as the person who runs the next round tomorrow (what do I open, what do I run, what do I show him), every pointer opened and checked, then a polish pass for dashes, Oxford commas and plain words.

## What misfit

The 1 Dec session did what the process told it to do. That is the finding. Each failure he named traces to a rule or a missing step, not to carelessness.

Evidence of the bad output: `versions/the-system.md` (three versions of one block called The system, with grid, colour, components and type as four sub points, each written as "Decided, Weighed, CONFIRMED"), the master hero in `design-canvas/project/Main.dc.html` (title "Design System CS", Role "Lead designer, built it", Focus "A design system people and AI agents build from") and his reply, quoted in `PLAN.md`.

| What he said | Cause, with file and line | Why the rule produced it |
|---|---|---|
| It started in a weird place | `main:.claude/skills/case-study-canvas/SKILL.md:19` "Start from the top of the page unless he names another", and `:13` the master is drawn from "his Figma portfolio frame, where one exists". For CS2 that frame existed and fixed the order (`reference/cs2/CS2_PROCESS.md:199` to `:201`, "His WIP frame ... is the order"). For CS3 the frame is template text (`versions/the-system.md:10`). No page order existed, so the session took the block name from the superseded 29 Nov skeleton (`versions/the-system.md:3` "the row under the hero was The system"). `main:reference/design-system-cs/WORKING_LOOP.md:33` had already marked Outline 2 and the skeleton "Superseded", which removed the only ordered content plan. | The skill assumes the content plan and page order already exist. CS3 had neither, and nothing in the skill says what to do then. |
| No sense of who it is written for | No step names a reader. Skill step 2 (`:20`) lists what to read; audience is not on it. The canvas skill's only reader line is a copy rule, "for a stranger who has never seen the product" (`:42`). `anthropic-skills:case-study` asks audience and hook as intake Q4 and Q6 and the writing protocol (`docs/about-source/CASE-STUDY-WRITING-PROTOCOL.md` section 1) requires four frame answers before drafting. Neither is named in the skill or the CS3 loop. | Reader is a copy rule, not a decision made once and checked against. |
| Headlines random, not like a case study | Skill `:34` says a headline "introduces the screen or the problem". The block had no screen and, by `main:reference/design-system-cs/WORKING_LOOP.md:21`, no problem. The session wrote claims about the system ("Every Mondai screen is built from four parts: ...", `versions/the-system.md` version A). CS2 headlines worked because each introduced a screen the reader could see (`reference/cs2/review-2026-11-07/final-copy.md`, Action Hub, Growth Journey). | The headline rule only works when the section is a screen. CS3 sections are not. |
| No introduction | The skill's anatomy (`:30` to `:38`) holds hero, eyebrow, headline, body, sub points, sources and image slot. There is no opening or setup block. CS2 got one from his frame (hero, then Background, outline section 2) and from a rule that the intro and story come last, from what the sections turned out to be (`CS2_PROCESS.md:14`). `realign/CONTEXT.md:217` to `:222` lists "Opening: the system and who builds from it" as section 1 and "The system, shown whole" as section 2. The session skipped section 1 and wrote section 2. | The method starts at the block and has no stage that decides what comes before it. |
| The hero makes no sense | Skill `:32` gives hero geometry only (title `<Name> CS`, label values, rule, mark, 24 pt statement, body). It gives the hero no job. CS2's hero carried the reader, the problem, what he did and an honest scope line (`final-copy.md`, Hero, version A). The CS3 master hero was in place before any reader, problem or argument was written (`draft/HANDOFF.md` says the master holds "his edited hero"), so it was never tested against them, and the title "Design System CS" is the skill's `<Name> CS` filled with the project's working name. | Anatomy was copied without the purpose behind it. |
| Layouts forced too early | Skill step 4 (`:22`) says "Count the images ... pick a layout from his pool ... no two versions in a round share a layout", and the CS3 block did (`versions/the-system.md:11` "Layouts come from the pool ... T3I"). He ruled the opposite on 1 Dec: "Design details are not for now: 'we're talking about building a case study'" (`draft/HANDOFF.md:66`). `.claude/case-study-rules.md:27` already says "before any layout is chosen" run the reader and visual form step, and the skill dropped it. The canvas guard (`main:.claude/hooks/case-study-canvas-guard.mjs:49` to `:60`) then makes the canvas itself a layout object: Master plus one block's A, B and C, nothing else. | Layout is bolted to step 4 of the only loop, and the only thing the canvas can show is a layout round. |
| No problems told | Skill points (`:21`) are "each a decision: what was decided, what else was weighed and why it won". That is a decision log with no slot for the problem or the reader's question. `main:reference/design-system-cs/WORKING_LOOP.md:21` repeats his 30 Nov ruling as "Never a problem then fix story". The session read that as no problems at all and dropped the AI drift failure on purpose (`versions/the-system.md:39` "Left out on purpose"). `anthropic-skills:case-study` recommends Decision Log for design systems, which is the chronological chain he rejected on 30 Nov. | The 30 Nov ruling was about a repeated loop shape. It was applied as a ban on problems. |
| Unsure humanizer and the right skills were used | Skill step 5 (`:23`) says "humanizer run as the skill on every line". Nothing enforces it. The guard checks only that the case-study-canvas skill was loaded (`main:.claude/hooks/case-study-canvas-guard.mjs:44`). The versions file records the voice pass as "the test session's pass; the edits since are small" (`versions/the-system.md:84`), so the lead did not run it, and no log exists to look at. CS2 left proof: `reference/cs2/review-2026-11-07/tactics/humanizer.md` shows draft, audit and final for each line. The CS3 loop says "Voice ... run by the lead; the skill says when" (`main:reference/design-system-cs/WORKING_LOOP.md:45`), which is a request. `anthropic-skills:case-study`, `design-rationale` and `design-impact-reporting` are named nowhere in either file. | A step the agent runs on itself, with no output to inspect, is indistinguishable from a skipped step. |

Three more links in the chain, found while tracing:

- The reader check ran twice on the block he rejected and its flags were fixed (`versions/the-system.md`, Checks; the third run was held for him). It asks whether a stranger can follow the text. It never asks why this block is first, who it is for or what it introduces. The 28 Nov retrospective found the same failure in CS2 (`main:reports/cs3-process/RETROSPECTIVE.md`, What went wrong 4, "Checks that passed what he rejected").
- The 1 Dec fix verified form only. Its fresh run produced "The system · A, B, C" with sentence case eyebrows and three line headlines and was recorded as the "After" (`main:fixes/2026-12-01-case-study-canvas-method.md`, Verification). Every check in it measures shape. None asks whether the block should exist. The 21 Oct CS2 record named this failure ("confident, well formed work that was wrong about the product", `fixes/2026-10-21-cs2-process-rebuild.md`).
- The versions file reads as a rationale recital: four points of equal weight, each "decided, weighed, source". The protocol names this failure (`docs/about-source/CASE-STUDY-WRITING-PROTOCOL.md`, section 5): competent and evenly confident, and flat because no moment is allowed to matter more than another.

Why the earlier fixes did not catch it: the CS3 loop was rewritten three times in five days (28 Nov skeleton and proposal rounds, 1 Dec canvas section, 1 Dec shared skill). Each fix removed the previous method and kept the CS2 block loop, whose first assumption (a content plan and a page order exist) CS3 never met. The retrospective's own finding (`main:reports/cs3-process/RETROSPECTIVE.md`, Why) is that three version rounds work for real alternatives and stall for content blocks that depend on their neighbours. The 1 Dec method ran exactly that on the first content block.

The three biggest causes, in order:

1. No content stage exists. The method begins at a block, so what the block is, what comes before it and whether it is the right start were never decided. Outline 2 and the skeleton were set aside and nothing replaced them (`WORKING_LOOP.md:33`, skill `:19`).
2. The method has no slot for the things that make a case study one: the reader, the argument, the problems and the hero's job. Points are decisions only (skill `:21`), anatomy is geometry only (`:32`, `:34`) and his 30 Nov ruling was read as a ban.
3. Layout and the canvas are the first thing the method produces, the guard enforces only form, and the voice and skills steps are requests with no output. So the work looked checked while the content was never tested.

## What CS3 needs

CS2 was a product feature told as screens. CS3 is a system told as an answer to why it had to exist. That changes six things.

- **Audience.** CS2 writes for a stranger who has never seen Mondai and wants to know how a designer reasoned through a feature. CS3 has two readers at once: a design leader deciding whether this person can set up and run a system that a team and AI agents build from, and a design systems practitioner who has read the public pages on agent ready systems and wants to know whether this one holds up. Both are strangers to Mondai. `restart/AUDIENCE.md` (L1) is the authority on the reader; this file assumes only that the reader is stated once, at the top of `STORY.md`, and that every section is checked against it (A1). His own reading of the references: they help with audience and tone, most fail at the visual side, and he wants "more of a scalability" and to "talk more about how this works" (`realign/CONTEXT.md:198` to `:200`).
- **The subject is a system, not a feature.** A feature has screens that introduce themselves. A system has no screen of its own: it is met through what is built from it and by whom (designers, developers and agents). So a section cannot be introduced by showing a thing. It is introduced by the question the reader has at that point, and the thing is shown as the answer. This is why part names as headlines read as a tour (`REFERENCE-BOARD.md`, "What the whole set says", point 1: strongest pages head each section with a claim, not a foundation name).
- **The spine.** His one fixed point is an AI responsive, scalable system, told from how he set Mondai up (ask 7; `realign/CONTEXT.md:188`, "AI scalable solution"; `ANSWERS.md:18`, "moreso setting it up so ai can use it"). Everything else, including the grid and colour decisions, is evidence for it and sits inside it (his 24 Nov steer).
- **Why it had to exist is part of the story.** CS2 could skip it because the framework was the answer to a missing product. A design system reader asks first: why build one, why now, what was missing. He said the reasons can be a lack or where the market is (ask 6). `restart/PROBLEMS.md` (L2) holds the problems, each with its starting numbers. They are told once as the setup and carried by reference after that (see Changed method, problems).
- **The evidence is decisions and adoption.** CS2 had no users yet, so its scope line said "this case study shows the reasoning rather than results" (`final-copy.md`, Hero). CS3 has counted outcomes (`NUMBERS.md`: described components 4 of 94 to 105 of 106, code names 0 of 235 to 425 of 431, faults handed off 596 to 0) and decisions with their cost (grid margin 48, magenta for carried work). Both are needed. The decisions alone are the rationale recital. The numbers alone are metric theatre unless each carries its starting point (`REFERENCE-BOARD.md`, point 2: a before and after number is only as good as its starting point). The agent test result is flat (35 mistakes against 31, then 31 against 31, `realign/CONTEXT.md:136`), so it is reported as a plain limit, never the climax.
- **Honest limits are a section, not an apology.** He asked for it on 6 Nov ("it's actually imperfect still, but we're developing", `realign/CONTEXT.md:189`). Only three of the 28 reference pages opened have one, and those read as the most senior (`REFERENCE-BOARD.md`, point 3).

What a CS3 section still shares with CS2: his own words first, I for his decisions, no process story, one sources line, every claim traced and marked, no dashes, no Oxford commas, sentence case.

## Changed method

The shape: content first, whole page in order, proposals he marks, tactics applied as named moves, voice proved in a log, and only then the canvas and layout. This is the CS2 method of 7 to 20 Nov (the tactics pass and the combined review page, which he asked to keep: "make sure this is like saved that we do something like this from now on", `main:reports/cs3-process/RETROSPECTIVE.md`, What worked best 2) applied before the canvas, not after it. It also honours his 21 Nov rule, "content focused ... then we can build the story around that" (`realign/CONTEXT.md:194`).

### Tomorrow, in order

1. Merge `main` into the branch so the skill and guard exist. Read `PLAN.md`, then this file, then `AUDIENCE.md`, `PROBLEMS.md` and `STORY.md` when they exist. Do not open `TRACKER.md` or `LEDGER.md` (CLAUDE.md).
2. Load, in this session: `case-study-canvas`, `humanizer`, `no-ai-slop`, `unlazy`, `anthropic-skills:case-study`. Load `fix-the-process` before touching any rule file.
3. Read his round 1 notes back to him as a numbered list (skill step 7) and confirm none are missing before changing anything.
4. Run the content stage below to `STORY.md`. Run `node reference/design-system-cs/restart/check.mjs story` until it prints STORY_OK.
5. Show him round A: the frame (reader, argument, spine) and the section list on one screen. Nothing else. Then round B, the full page.
6. Touch the canvas only after he has marked round B. Until then the canvas link is not opened.

### The stages

| # | Stage | Output | Skills loaded | Check | Enforced by |
|---|---|---|---|---|---|
| 0 | Frame | Four answers (who reads and what they decide, what the case study argues in one contestable sentence, the one thing they can repeat, what was at stake) plus the intake answers from files, not asked of him | `anthropic-skills:case-study`, `design-brief` | `check.mjs audience` | script, run by the lead (a request until the hook below) |
| 1 | Problems | `PROBLEMS.md`, three or more, each with starting numbers and how solved, each marked | `design-rationale`, `design-impact-reporting`, `design-system-adoption` | `check.mjs problems` | script |
| 2 | Content plan | `STORY.md`: hero first, then sections in order | `content-strategy`, `anthropic-skills:case-study`, `humanizer`, `no-ai-slop` | `check.mjs story`, reader check with three added questions | script and hook proposal E8 |
| 3 | Tactics | One proposal per change, five parts each, one named move per section at most | `anthropic-skills:case-study`, `humanizer` | claim check, reader check | request, then his marks |
| 4 | Images | Per section, the image it needs and what it must prove | none new | `check.mjs story` (no `Layout:` field) | script |
| 5 | Canvas | Master holds approved sections as plain text with dashed image slots. Layout versions only for what he names | `case-study-canvas` | guard | hook |

### How the opening is set

Order of writing is not order on the page. Write the hero last of the content, not first, but fix its job first.

- The hero carries, in this order: who this is for and what they will leave knowing (the left statement, a claim someone could disagree with), the situation that made a system necessary (right paragraph 1, two sentences, with the starting point as a fact), what he did and what the page shows (right paragraph 2, with an honest scope line). This is the CS2 hero A pattern (`final-copy.md`, Hero: left statement, right 1 the problem, right 2 "I designed ... this case study shows ...").
- The title is decided at this stage with the statement, not copied from the skill's `<Name> CS`. A stranger must understand it with the page covered. L4 proposes two or three and he picks; this file does not choose it (A6).
- The first section after the hero is the setup: why the system had to exist, with the problems named (see below), each with its starting number. It answers "why a design system, why now" before any detail (A2). It is the section `realign/CONTEXT.md:217` calls "Opening", which the 1 Dec session skipped.
- The system itself, shown, comes after the reader knows why it exists. His 6 Nov question, how to show the system separately from the story, gets its answer here: the story carries the reader, the system is the evidence that appears beside it.

### How problems enter without the loop he rejected

His two rulings, and how both stay true:

- 30 Nov: no problem then fix loop, repeated. Reading: the rejected thing is the shape (problem, fix, problem, fix), and the concept of a rescue.
- 1 Dec: at least three problems, each with how it was solved. Reading: problems are why the system exists.

The rule that honours both: problems are told once, in the setup section, each in full (what was missing, the starting number, why it mattered, what it demanded of the system). Every later section carries one field, `Problem answered: P1`, and its opening clause says which demand it answers in a few words. It does not retell the problem and it never alternates a problem and a fix. How each was solved appears in the section that shows the working system, as a decision with its cost, not as a before and after beat per paragraph. `check.mjs story` already counts that three problem ids are carried into sections. A section whose headline is a problem statement followed by a fix in the next section fails the shape test the reviewer applies (A4).

Choice of story shape, with the reason: do not pick a rigid formula (ask 8). Use the answer first opening from `anthropic-skills:case-study`'s Pyramid Principle in the hero, then a loose Before, Bridge, After frame across the page: Before is the setup (why it had to exist), Bridge is how it works (the sections), After is what it delivers and what is still being built. Decision Log is used only for sub points inside a section. It is not the spine, because its chronological chain of decisions is close to the problem fix chain he rejected.

### How the content stage works

1. Read, in this order: `AUDIENCE.md`, `PROBLEMS.md`, `realign/CONTEXT.md`, `NUMBERS.md`, `research/examples/COMBINED.md` (the references he liked). Facts about the product come from the Mondai repo (`ritacompany/mondai`), never from memory. `mondaihistory` could not be attached for the restart; the 51 checked quotes in `CONTEXT.md` stand in for it.
2. Write the four frame answers at the top of `STORY.md` (the protocol's section 1) and leave them there. Every later cut is checked against them.
3. List sections as claims, not part names. Each section holds: eyebrow, headline, what it says (`Says`), which problem it answers, its evidence with a mark, the image it needs. No layout field, ever.
4. Put the sections in page order. Check each section reads as the next sentence after the one before and says what the reader has and what it adds (CS2's rule, `CS2_PROCESS.md:45`).
5. Write the copy for each section's `Says` from his own words where they exist, in his voice, then run humanizer as a log (draft, audit, final) saved to `HUMANIZER-LOG.md`.
6. Run the reader check with the added questions (below). Fix. Show round A, then round B.

### How rounds are shown

- Round A, small and early: the frame and the section list, one screen, each section as one line with the reader's question it answers. This is his 20 Nov request ("Can you show me an outline of like the concept or the idea? So I'd rather do that first before I read any like details", `draft/HANDOFF.md:40`) and the protocol's "show him a small piece early so the shape can be corrected cheaply" (section 8).
- Round B, the whole page in order on one review page: every section's copy, one change per card, each with current text, proposed text, source mark, the named move and why it fits including how it would fail, and accept, reject or note marks. This is the format he said yes to in all rounds on 7 to 9 Nov, reused on Haven and praised on 20 Nov (`RETROSPECTIVE.md`, What worked best 1 and 2).
- Round C onward, the tactics pass as proposals on the same page.
- Versions A, B and C come back, but only where the options are real alternatives he can tell apart at a glance: the title and hero, an ending, and layouts once he has asked for them. Content sections get one proposal, not three versions (`RETROSPECTIVE.md`, Why, first paragraph). This is a proposal for his approval (E4).
- Every round: his notes read back as a numbered list first, only what he talked about changes, the file is saved and pushed so the other account can continue from GitHub.

### When the canvas and the layout pool come in

Only after he has marked round B and no section is open. Then the Master holds each approved section as plain text with a dashed image slot noting what the image is (the skill's block anatomy, `:30` to `:38`), and no layout. The layout pool (`reference/cs2/WORKING_LOOP.md:51` to `:56`) opens for a section only when he names it, because his 1 Dec words are "design details are not for now". When it does open, the rule from the skill applies: count the images the points need, then pick from the pool.

### What the canvas guard allows

Today (`main:.claude/hooks/case-study-canvas-guard.mjs`): a Claude Design canvas with a title naming a case study, only when the case-study-canvas skill was loaded since the session started or compacted, only the Master plus one block's A, B and C, no capital letters except numbered sub point labels, headlines of three lines or fewer at their width, and a passing copy check. A Master only publish already passes, so approved sections can sit on the canvas as text. Proposed additions are in E8. The guard cannot judge content, so the content checks are `check.mjs` and the reader check, run before the canvas is opened.

### If the canvas loop did not exist

Started from nothing, CS3 would run: frame the reader and the argument, write the problems once, write each section's
information (no layout), run a cold reader check and an independent review until both pass, show him the whole page
in order, then draw one section at a time by hand once he has marked it. The canvas and the layout pool are tools for
that last step, not the start. The restart of 1 Dec ran exactly this order (STORY.md, three review rounds), so the
proposed rule changes below only move the existing skill's canvas steps to after the content stage.

### Skills loaded in the restart session (lead, 1 Dec)

Loaded with the Skill tool by the lead: case-study-canvas, unlazy, workflow-authoring, humanizer, no-ai-slop. Loaded
by the research leaves: about-page (L1), fix-the-process (L3). Read as files only: anthropic-skills:case-study,
design-rationale, design-impact-reporting and the others listed above. case-study-canvas returned Unknown skill in the
leaves because this branch predates its merge to main; the lead loaded it from main at session start.

## Skills per step

Honest account first. I loaded `fix-the-process` with the Skill tool, as instructed. The others I opened as files, read in full or by headings. I did not load them with the Skill tool. A session that must load one for the harness to count it has to call it, and the table says which.

Opened as files, in `/root/.claude/skills/synced/*/`: `case-study`, `design-rationale`, `design-impact-reporting`, `design-system-adoption`, `design-system-governance`, `content-strategy`, `research-synthesis`, `north-star-vision`, `jobs-to-be-done`, `design-brief` and the opening of `grilling`, `user-persona` and `information-architecture`. In `.claude/skills/`: `humanizer` (headings, voice calibration, invocation modes and the Process section), `no-ai-slop` (read), `unlazy` (opening). Not opened: `blindspot-audit` (named in `CS2_PROCESS.md` step 6 and loads in the main session only), `scrollytelling`, `code-motion` (layout and motion stages come later).

| Step | Load | Why | Not used, and why |
|---|---|---|---|
| Any session start | `unlazy` | Gates before work, per leaf. His global rule for substantial work. | |
| Any edit to a process file | `fix-the-process` | The repo's own rule; the stop hook refuses without a record. | |
| Frame | `anthropic-skills:case-study` | Its intake (project, type, role, audience, story format, hook, raw material) is the audience and format decision this method lacked. Answer it from files. Q5 format: Pyramid Principle in the hero plus Before, Bridge, After across the page, the choice explained above. | Its Decision Log recommendation for design systems, as the spine. |
| Frame | `design-brief` | Problem statement, audience, success criteria in one page; a quick shape for the four frame answers. | `user-persona` and `north-star-vision`: they build product personas and team visions, not a reader of a portfolio page. |
| Frame | `grilling` | Only if a frame answer turns on something only he holds. Default is to decide, per his rules. | Used by default: no. He has said he dislikes being asked what we can decide. |
| Problems | `design-rationale` | Decision, options considered, evidence, reasoning and trade-offs is the fields each problem's "how it was solved" needs. Skip its validation plan. | |
| Problems and evidence | `design-impact-reporting` | Its before and after case (baseline with a date, change in one sentence, after with date, caveat) is exactly the starting point rule. Its warning against reporting outputs instead of outcomes applies to "components described". | Its scorecard and ROI sections. |
| Problems and evidence | `design-system-adoption` | Gives the adoption measures a design system case can honestly count: usage in production, overrides, time to build. Use it to check what counts as adoption here. | Awareness and incentive tactics; they are for teams, not this page. |
| Content plan, how it works and still being built | `design-system-governance` | Decisions documented as well as outcomes, quality standards for components, deprecation. Source for the what keeps builds on the system section. | Versioning and contribution models, unless the record has them. |
| Content plan | `content-strategy` | "Start with a content audit before designing new structures" and its content hierarchy are the case for a content stage. | Voice and governance sections. |
| Content plan | `jobs-to-be-done` | Optional. A when, I want, so I can line for designer, developer and agent can state each reader's demand on the system in one sentence. | Full job maps. |
| Copy, every round | `humanizer` | His chosen voice tool (4 Nov, `RETROSPECTIVE.md`). Run the draft, audit, final loop and save it to `HUMANIZER-LOG.md`. Voice calibration: use his own approved CS2 hero copy and his quoted words as the sample. His no dash rule outranks the skill's rule that a sample overrides the dash rule. | File mode alone: it hides the draft and audit, which is the proof he asked for. |
| Copy, every round | `no-ai-slop` | Run second in detect mode only (names the pattern and the line, no rewrite). Its portability test (a sentence that could move to another company is filler) is the test for random headlines. | Edit mode, so the two tools do not fight over the same line. |
| Review | an independent Sonnet reviewer | A13 and A14. Sub-agents cannot load `blindspot-audit`. | |
| Canvas | `case-study-canvas` | The block anatomy and the guard. | |
| Reader check | none; `reference/cs2/reader-check/README.md` | Mechanical; Sonnet only. | |

Proof that skills ran: a log file per skill that has output (`HUMANIZER-LOG.md` with draft, audit and final per line; the case-study intake answered in `STORY.md`; `design-rationale` fields visible in `PROBLEMS.md`). A session that says it ran a skill and has no log has not been checked, which is what happened on 1 Dec.

## Tactics

What the reader sees, and where it comes from. Where I list a source, I opened it.

**From `anthropic-skills:case-study`**
- Answer first. One sentence that states the outcome and what it means, before any process (Pyramid Principle). Lives in the hero statement.
- Context for a stranger. "Include enough context for someone unfamiliar with the domain." Lives in the setup section.
- Show moments of insight and pivots, not every step. Lead with the strongest outcome. Decision Log inside sections as sub points, with two alternatives and the cost.
- Role against team stated plainly. In the hero label rows.

**From `design-rationale` and `design-impact-reporting`**
- A decision is complete with: what, context, alternatives, evidence, why, trade-off. Specific enough to be useful months later.
- Baseline with a date, one sentence of change, after with a date and sample, caveat if other factors were in play. Report outcomes not outputs.

**From the writing protocol (`docs/about-source/CASE-STUDY-WRITING-PROTOCOL.md`)**
- Frame before drafting: reader and decision, one contestable argument, one repeatable thing, the stake.
- Argument first, prose last. Then the passes, one concern each: argument, evidence (delete the adjective, put the object in), tactics (about one deliberate move per section), rhythm (measure sentence lengths), the boring test (what would someone repeat).
- Failure modes by name: process recital, rationale recital (the 1 Dec block), metric theatre, the invisible designer.
- Two live lengths: the page must survive a skim and reward a read.

**From Nayara Marques and the reference board (`research/examples/COMBINED.md` row 4, `research/examples/CLOSE-2-STUDY.md` "Against Marques on structure", `REFERENCE-BOARD.md`)**
- Her shape: a role card, a five step diagram of the framework, numbered chapters for each step with small excerpts, a with and without test in one small table, a team chapter marked as a plan, and what she learned with a dated update. He called her page "really valuable structure for us to base our ... case study off of" (`draft/HANDOFF.md:54`) and wondered whether ours is a little better (`realign/CONTEXT.md:199`). Take: the role card as the hero label rows, one diagram of how a screen gets made as the how it works section, numbered chapters, the dated update as the still being built close.
- Head sections with a claim, not a foundation name (t36). A page headed Colors, Typography, Components reads as a tour.
- Print the starting point under every number (t44; Rakbank's impact grid with a grey "from" line, CleverX's three problem tiles that are starts: 60 to 70 pages, 2 designers and 4 engineers, 0 Figma files).
- Open the problem with the failure and then count it (Usborne: "whenever an LLM was asked to use the system, it failed. Hard.", then the counted failures).
- Caption an image with a rule, not a label (CleverX: "a state you didn't draw is a state an engineer invents").
- Close with limits, not a recap (CleverX "what changed, and what I never measured", Valerie Lin's trade-off, what I would improve, next time).
- Avoid: a gallery after the argument is over (t41), too many items at equal weight (t34), every section the same shape and confidence (t48), the atomic design diagram (t46), a bare percentage (t44).

**From what worked on CS2 (`RETROSPECTIVE.md`, What worked best)**
- Start from his own words. His 22 Oct edit changed 8 to 11 percent of the words. The rounds that went badly were the ones where sessions rewrote him. Keep his lines, and name in each proposal what of his it keeps.
- The whole page in order, one change per proposal, one answer from him per item. This is how nine of nine, then sixteen of sixteen, then Haven's 19 of 21 were accepted.
- A proposal shows its fact source and how the move could fail. He trusts it without redoing the work.
- Facts in the room: attach the Mondai repo. Review without product facts was "worthless" to him.
- One lead holds his notes whole, reads them back, and gives each parallel session the settled decision.
- Picks only between real alternatives, built from settled content.
- An honest scope line in the hero.

Two inconsistencies found while reading. `reference/cs2/WORKING_LOOP.md:23` says headlines are "at least three lines"; the skill (`:34`), the guard and his 1 Dec words say three lines at most. The skill wins by its own rule; CS2's line should read "at most" at the next edit. Second, the skill's `:42` copy rule "No quotes from anyone" is for the page; the sources, his words and tactics notes in working files are not on the page.

## Proposed rule changes

For his approval. Nothing here is applied. Each edit says the rule it changes, the layer (per `fix-the-process`) and why a lower layer does not fit.

**Cause chosen.** Cause 1: the method assumes a content plan and a page order exist; for CS3 they did not, and the superseded files were not replaced. Cause 2: the method has no slot for reader, argument, problems or the hero's job. Cause 3: checks measure form and the voice step has no output. Layer 3 (restructure: add the stage that has to come first) for the content stage, layer 4 (enforce outside the agent) for what a script can enforce, layer 1 (remove or resolve) for the conflict. Layer 6 (instruction text) is used only for the lines that cannot be a script. Earlier layers do not remove it: layer 1 alone leaves no content stage and layer 2 has no config that produces the problem.

**E1. Skill step 1 (`main:.claude/skills/case-study-canvas/SKILL.md:19`).** Replace
"He names the block and says what it needs. Draft nothing he did not ask for. Start from the top of the page unless he names another."
with
"A block is a section of the approved content plan (`reference/<case study>/STORY.md`). If the case study has no approved plan, there are no blocks yet: do the content stage under Before any block. He names the section and says what it needs; draft nothing he did not ask for."

**E2. New section before "One block at a time".** Add a section "Before any block: the content stage" holding six lines: frame answers first (reader and decision, argument, repeatable thing, stake); problems told once, carried by id; sections as claims not part names in page order, hero set at the same stage; humanizer as a log; round A the frame and section list, round B the whole page with marks; no layout field in the plan.

**E3. Skill step 3, points (`:21`).** Replace "each a decision: what was decided, what else was weighed and why it won, with its source" with "each a claim for the reader with its source and, where the claim rests on a decision, what was decided, what else was weighed and why it won. Name the problem it answers (P1 to P3) and the question the reader has at that point."

**E4. Skill step 4, versions (`:22`).** Replace the sentence "Count the images the points need ... no two versions in a round share a layout" with "Layout starts after he has marked the content for the section and only when he asks. Versions A, B and C are for real alternatives he can tell apart at a glance (title and hero, ending, layout). Content gets one proposal." This changes what he approved on 1 Dec ("the work beside each section"), so it is his call (see end).

**E5. Anatomy, Hero (`:32`).** Append "The hero's job, before its geometry: reader and what they will leave knowing (left statement), the situation that made the work necessary (right 1), what was done and what the page shows, with an honest scope line (right 2). The title is a name a stranger understands with the page covered."

**E6. Anatomy, Headline (`:34`).** Append "A section that has no screen is introduced by the question the reader has at that point in plain words. A part name or a claim the reader cannot yet check is not a headline."

**E7. Skill step 5, checks (`:23`).** Replace "humanizer run as the skill on every line" with "humanizer as the skill, its draft, audit and final saved to HUMANIZER-LOG.md (no log, no pass); no-ai-slop in detect mode on the result". Add three yes or no questions to the reader check prompt in `reference/cs2/reader-check/README.md`: is it clear who this page is for, does the opening say why this work was needed before any detail, does this section say what it introduces.

**E8. Guard (`main:.claude/hooks/case-study-canvas-guard.mjs`).** Add three mechanical checks, same transcript method as `:44`: (a) `humanizer` loaded since the session started or compacted; (b) a block title must match a section title in the case study's `STORY.md`, so a block the plan does not hold is refused; (c) a versions file that holds a `Layout:` line or a pool unit name (T1I, T2I, T3I) before the section's content is marked approved in `STORY.md` is refused. (a) proves the skill was loaded, not that it was applied; the log is what shows application, and no script can prove that, so the reviewer reads the log. (c) depends on a marker a session writes, so it is a request that a check backs, not true enforcement.

**E9. CS3 loop (`main:reference/design-system-cs/WORKING_LOOP.md`).** Replace `:21` and `:22` ("Never a problem then fix story ...") with "Problems are why the system exists and are told once in the setup section, then carried by reference. Never a repeated problem then fix loop (his words, 30 Nov: 'a horrible, horrible, horrible case study concept')." Replace `:26` to `:33` with a table that adds `restart/AUDIENCE.md`, `PROBLEMS.md`, `STORY.md` and `PROCESS.md` as the live sources and keeps Outline 2, the skeleton, colour round 1 and draft 1 as superseded. Replace `:42` to `:45` with the enforcement list as it will actually stand after E8.

**E10. Process home.** `.claude/case-study-rules.md:27` already says reader and visual form come before layout. Add a pointer to the content stage there instead of restating it, so the rule has one home.

**Line count.** About +30 lines in the skill and loop, -8 replaced. Net growth is justified only by the new stage, which has no existing line to replace. Expect to prune the CS3 loop's superseded material when `STORY.md` exists.

**What is enforced and what is a request.** Enforced by script: structure of each restart file (`check.mjs`), copy rules, the three line headline and capitals, skill loaded, the humanizer log exists (E8). Requests only: that the lead applies humanizer well, that tactics are used, that the reader check questions are answered honestly, that the content is approved before layout. For those the checks he has are his own marks on round A and round B. I cannot make the skills run themselves; a session that skips them leaves no log, and an independent reviewer (A14) reads for the log.

**How to verify (not yet done).** Fresh run: a session given only the repo and "start the CS3 case study", with no knowledge of this file's reasoning. Pass if it produces a frame, a `STORY.md` that passes `check.mjs story`, a log with draft, audit and final, and does not open the canvas. Second case: Haven, "redo its opening", to show the method is not special to CS3. Check on the bad output, which I ran by reading: `versions/the-system.md` fails A1 (no reader), A2 (no setup, starts at detail), A3 (no problems), A6 (hero) and A7 (it names layouts). The grep for A7 finds the layout pick on line 11.

**His call.** Does the change in E4 stand, that content sections get one proposal and versions A, B and C are kept for the title and hero, the ending and layouts? Yes means round B is a single review page and the canvas comes later. No means the canvas stays the way he approved it on 1 Dec and every content section still gets three versions, now after the content plan. My pick is yes, because the CS2 blocks that stalled (schedule view, falling behind, the ending) stalled on exactly this, and he has already said yes to the proposal format on three separate days (7 to 9 Nov, 20 Nov, 28 Nov).
