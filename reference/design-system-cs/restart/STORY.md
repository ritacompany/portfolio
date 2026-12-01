# CS3 story and section information (content only, no layout)

1 Dec 2026, leaf L4 of the restart, written by the lead from `AUDIENCE.md`, `PROBLEMS.md` and `PROCESS.md`. This is
the information each section carries, in page order. Layout comes after he marks this. Round 5, after four rounds of independent review and reader check (`REVIEW-round1.json` to `REVIEW-round4.json`,
`../reader-check/restart` to `restart4`). Copy lines (statement, body, headlines, eyebrows, Says) went through humanizer as the
skill, line by line, in `HUMANIZER-LOG.md`, and no-ai-slop in detect mode, in `SLOP-LOG.md`. Marks:
CONFIRMED, ESTIMATE, PARAPHRASE, INFERENCE. Sources are for checking and never shown inline; each section ends on one
sources line on the page.

## Reader

A hiring manager or design lead for a senior or lead product design role, who has never seen Mondai and opens the
page cold (AUDIENCE.md, Reader). They are deciding, in a scan, whether he can set up and run a system that a team and
AI agents build a product from. A skimmer reads the hero, the headlines and the image captions; a reader who stays
reads the Says lines. The reader label is a session's wording he accepted with outline 2, not a phrase he typed (AUDIENCE.md). Every
section below is written to that person; the latest cold reader result is recorded under Checks.

What they should leave knowing (AUDIENCE.md, items 1 to 4, plus his 1 Dec reframe): Mondai needed more design than a
small part time team could draw on a tight timeline, and he made the system the thing AI agents build from so the
team could scale; he built the system himself from almost nothing; he set it
up so AI can build from it, which is the point; he makes new things and rules on them by eye; he says plainly what is
not finished.

## Spine

Frame answers (the case-study skill's intake, answered from the files, not asked of him):

- Who reads and what they decide: the reader above, deciding whether to trust him with a system others build from.
- The argument, in one sentence someone could disagree with: a design system only scales to AI agents when every rule
  in it is written for a reader who was never in the room, and I built Mondai's that way. INFERENCE from CONTEXT.md:85.
- The one thing they can repeat: he took a brand kit and turned it into a system that people and AI agents build a
  product from, and the numbers show it holding.
- What was at stake: Mondai needed more design than a small part time team could draw on a tight timeline, and AI
  agents could only close that gap if the system was written for them to read and follow.

Story shape (PROCESS.md, Changed method): answer first in the hero, then a loose before, bridge, after across the page.
Before is section 1, why it had to exist. Bridge is sections 2 to 4, the system and how it works for people and
agents. After is section 5, what it delivers, and section 6, what is still being built. No rigid formula.

Main point, A8: every section after the setup is about the system working for people and AI agents at scale. The craft
(grid, colour, buttons, type) appears as the proof inside that, never as a tour of foundations.

## How it honours both rulings

30 Nov he rejected a problem then fix loop as the concept ("a horrible, horrible, horrible case study concept",
CONTEXT.md:203). 1 Dec he asked for at least three real problems and how each was solved. Both hold here because the
problems are why the system exists, told once in section 1 as the setup, and each later section shows the working
system that answers one of them (its Problem answered line). No section opens on something broken, no section
alternates a problem and a fix, and the story is a new thing being built, not a rescue. The test, defect, fix arc
stays out (PROBLEMS.md, Rejected candidates).

## Hero

Title: Design System CS
Title decided: Design System CS (his "keep", 1 Dec).
Role note: Founding designer matches the shipped CS2 and Mondai pages; his own phrase elsewhere is lead designer
(CONTEXT.md:177). Changing it means changing all three pages.
Role: Founding designer
Affiliate: Mondai
Focus: Design systems and AI.
Image: the Mondai mark, as on the CS2 hero.
Statement: Designed so a small design team could scale its work through AI agents, all building from one system.
Body:
Mondai is an AI guide for people finding their way into tech. Its design team is about five part time volunteers beside a wider team of 25 to 30, working to a tight timeline, so even with all their hours the product needed more design than they could draw.
I started from a call to action button, a colour palette, four brand images and two typefaces, and built that into a system AI agents can read, so they do the building and checking while I make the calls. Mondai hasn't launched, so this case study shows how the team and its agents build from the system, not how users respond to the product.
Evidence: product line from the shipped CS2 statement, site/mondai/framework/index.html (CONFIRMED, plain reworded);
small team: three designers in the first system, SOURCES.md:38, developers present per ANSWERS.md:14 (CONFIRMED for
designers; "small team" is a plain reading, ESTIMATE); working alongside AI agents, CONTEXT.md:58 to 75 and N28 (CONFIRMED); starting kit ANSWERS.md:8 (CONFIRMED); "almost nothing in the library described
itself": 1 Oct audit, 90 of 94 components undescribed, 0 of 235 variables with a code
name, N21 and N22 (CONFIRMED as recorded; "most of what the product needed" is INFERENCE); he built it, CONTEXT.md:177
(CONFIRMED); nearly every component, 105 of 106, N22 (CONFIRMED); one job per colour role DECISIONS.md:272 (CONFIRMED);
agents read written rules, P2 (CONFIRMED); not launched, the shipped CS2 hero (CONFIRMED as of CS2).
Tactic: answer first in the statement (case-study skill, Pyramid Principle); his built hero anatomy, statement
opening "Designed" (AUDIENCE.md 1); stake first, starting state second (AUDIENCE.md 2); honest scope line closing
body 2, the CS2 pattern.
## Section 1

Eyebrow: Why it was built
Headline: Mondai needed more design than a small part time team could draw, so the system had to be one AI agents could build from.
Says:
01. Hours were the limit: designers on the team gave anywhere from a few hours to twenty a week, and a single feature came to 39 screen states.
02. AI could do the building: an agent can now read a founder's strategy document and a written system and draw checked screens in Figma from them, and in one survey 20 of 21 public design systems already had a connection AI tools use to read them. Letting agents build while I make the calls was the way to scale.
03. Only if they could read it: an agent builds from what is written down, so a rule it cannot read does not exist for it. When I began making the system readable to agents, only 4 of 94 components said what they were for and none of the 235 variables had a name a developer could find in code.
04. Fast without dropping the standard: the aim was to turn a founder's strategy document into checked screens and a developer handoff in a fraction of the time, with every decision still mine.
Problem answered: P1 scale (sections 4 and 5), P2 readable (sections 2 and 3), P3 standard kept (sections 4 and 6); named once here as the setup
Evidence: 01 part time volunteers at 2 to 20 hours a week, reference/cs1/02-EVIDENCE_1.md:12
and 04-WHATS-BROKEN-AND-MISSING.md:39, full team about 25 to 30 across engineering, product and strategy, :33 (CONFIRMED;
CS1 owns the team story, so one line only); "more design than we had hours for" and "only designer" reference/cs1/cs1-v5.html:71
(CONFIRMED, his approved CS1 copy); tight timeline, his own words 1 Dec ("expedited timeline") (CONFIRMED as his statement).
02 agents building in Figma, N18 and CONTEXT.md:58 to 66, his 28 Jul plan for screens built by AI and finished by a
designer (CONFIRMED); census research/claim-check.md:25, 20 of 21 had an MCP server (ESTIMATE, counts any server, so
"offered AI tools a way to read them" is the plain reading); "while I make the calls" Mondai team-deck/story/OUTLINE-2.md
slide 2, his outline ("no: I make the calls") (CONFIRMED as his outline). 03 N22 4 of 94, N21 0 of 235 (CONFIRMED).
04 strategy document to checked screens and handoff, the argument revised with him 2 Oct, Mondai
design-system-ai/CASE-STUDY-BLUEPRINT.md:12 to 27 (PARAPHRASE; its stated target was a few hours, the page says days
because that is what the record reaches, N1 and N2).

Sources line on the page: Mondai design decision log and library audit; agent build records (one decision not
reaching every screen is an inference from the button and spacing counts); a public census of design systems
(estimate).
Image: one line from strategy document to developer handoff: the founder's document goes in, agents build and check screens from the system, I make the calls, a handoff comes out. Under it, the starting point: 4 of 94 components described.
Tactic: open on the stake at Mondai's level, then what it demanded (his 1 Dec evening notes); a problem can be a lack
or where the market is; numbered sub points, his own anatomy.
## Section 2

Eyebrow: The system
Headline: Each rule is written down with its reason, so the next person or agent to build a screen can follow it.
Says:
01. Content sits on the grid: page margins land on the edges of a 12 column grid, and content that stretches to fill its space ends on a column edge too, because an agent places things by numbers and treats a guide as optional.
02. Each colour role has one job: a person or an agent picks a colour by what it does. The product is dark, and green is the colour that draws the eye and marks an action. Magenta, for one, marks work a person did not finish this week and carries into the next, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
03. Button width follows the grid: a button outside a container is one or two grid columns wide, never sized to its label, so the width is decided once and not again on every screen.
04. AI written pages have their own type: some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, all in sentence case.
Problem answered: P2 (rules an agent can read and follow), P3 for the grid as a rule agents cannot skip
Evidence: grid as a rule because agents place by numbers, DECISIONS.md:615 to 619, 2 Oct (CONFIRMED); 48 margin, whole
pixel columns on the 1608 frame and content further from the sidebar than the widest side by side gap,
DECISIONS.md:541 to 543, 26 Sep, his approval from previews of five real screens (CONFIRMED); green CONTEXT.md:41 and
:165, magenta CONTEXT.md:42 to 43 and PRODUCT_KNOWLEDGE_ARCHIVE.md:132 (CONFIRMED); dark only DECISIONS.md:622
(CONFIRMED); two widths DECISIONS.md 25 and 26 Sep and N19 before count (CONFIRMED; no after recount, so the page
states the rule and the before only); type templates CONTEXT.md:47, sentence case CONTEXT.md:49 (CONFIRMED).
Sources line on the page: Mondai design decision log; my design chats.
Image: one real Mondai screen, with its grid margins, its green action, one magenta carried item and its button width each named by a one line rule caption.
Tactic: the grid leads because it carries the AI link (reviewer round 1, A4); claims as section heads, not
foundation names (REFERENCE-BOARD.md t36); caption an image with a rule (CleverX); the craft shown with excellence
(his 21 Nov ask) inside the scale story (his 24 Nov ask).
## Section 3

Eyebrow: How it works
Headline: Nearly every component says what it is for, so a designer, a developer or an agent can tell which one fits the job.
Says:
Components with a description went from 4 of 94 to 105 of 106, and variables with a name developers use in code went from none to 425 of 431.
Each name says what it paints or spaces and means one value, and the colour pickers show only the colours named for their job, so they offer no raw colour.
Every text style is tied to a named size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.
Problem answered: P2
Evidence: N22 4 of 94 to 105 of 106 (CONFIRMED); N21 0 of 235 to 425 of 431 (CONFIRMED); one name, one value, one job
DECISIONS.md:272, 17 Oct (CONFIRMED); roles only in pickers DECISIONS.md:246, 22 Oct, N32 (CONFIRMED); N24 0 of 18 to
19 of 19 (CONFIRMED); 
Sources line on the page: Figma library read; Mondai design decision log.
Image: drawn new from the Says, no existing source. One diagram of how a screen gets made: a person or an agent picks a component, reads its description, takes named colours and sizes, and the screen goes to a developer with the same names in code.
Tactic: one diagram of how a screen gets made (Marques's five step diagram, COMBINED.md), shown in the image;
starting point printed with every number (t44), shown in Says line 1.
## Section 4

Eyebrow: Building with AI
Headline: I let agents build screens from written rules, and I trust an automated check only after it has caught mistakes planted on purpose.
Says:
A founder's strategy document goes in, agents read it with the written system, draw the screens in Figma and run the checks, and I review each round before a developer handoff comes out.
Agents drifted when a rule was only a guide, so the rules agents load before they build point back to dated decisions and their reasons. Any screen an agent draws outside Figma has to use the complete system too, because I cannot judge a screen that does not look like the real product.
The log of those planted mistake tests has grown from 10 entries to 74, and a check with no passing entry in it is treated as untested.
In one test build, an agent made three finished screens in Figma from the library in under ten minutes, and I still review each round of screens by eye before it ships.
Problem answered: P1 (agents do the building), P3 (the standard kept)
Evidence: dated decisions read by agents, Mondai DECISIONS.md (CONFIRMED); complete system rule and his reason,
DECISIONS.md:594 to 596, 2 Oct (CONFIRMED, paraphrased, no quote on the page); N14 10 ledger rows to 74 (CONFIRMED; rows
of tests, not 74 proven checks, so the page says the record grew); "a check with no passing entry is treated as
untested", Mondai ops/check-ledger.md header (CONFIRMED); rules agents load cite dated decisions,
.claude/skills/mondai-design/SKILL.md:137, :159, :186 in the Mondai repo (CONFIRMED); N18 three screens in 9.7 minutes, one build
(CONFIRMED); his review rounds N12 (CONFIRMED).
Sources line on the page: Mondai check ledger and build records.
Image: a real check output and the screen it checked, the caught mistake marked and the rule it broke named in one line. Needs a real one from the Mondai repo; if none with a caught mistake exists, use the 28 Oct icon line check in the Mondai check ledger (cite the row by date, not line): a real screen with planted mistakes, 4 of 4 caught, 0 of 7 clean flagged.
Tactic: the answer to P2 shown as how the system works, not as the day it failed (PROCESS.md, problems); one named
move, the proof that the checks are tested, in Says line 2.
## Section 5

Eyebrow: What changed
Headline: Features now go from strategy to developers in fewer days, with far fewer faults and spacing that points to named values.
Says:
Before the system was rebuilt, a feature of 39 screen states took five working days from strategy to handoff. On the rebuilt library, one of 69 screens took six days and one of 42 took four. Drawing speed stayed at about 8 to 12 screens a working day, so the gain is features of this size reaching developers in days, with far fewer faults, not faster drawing.
Faults the automated check finds in screens sent to developers were about six a screen across 99 screens on the first feature and 1.3 across 72 on the next. After that a Figma change ended only when the check came back clean, and the two features built that way reached developers with none of the agents' own faults.
Some spacing on two feature areas was typed as raw numbers instead of linked to a named spacing value, about 800 by the project's written decisions, so a change to the system could not reach them. A script moved 669 of them onto named spacing, and across the main product screens it re-linked 3,559 spacing, radius and border settings with no change in value.
Problem answered: P1, P3
Evidence: N1 Peer Connect 5 active days for 39 states, N2 Studio 4 active days for 42 screens (CONFIRMED; screens per
day stayed about 8 to 12, N6, so the page claims fewer days, not faster drawing); N9 596 on 99 screens (6.0 a screen), 97 on 72 (1.3, printed as is), then 0 of the agents' own on Mentor events and 0 on Studio
(CONFIRMED; the later zeros are the check gate holding); N20 about 800 raw (ESTIMATE, stated as one on the page), 669 bound, 3,559 swaps on the MVP (CONFIRMED; the
record's "0 mismatches" is left off the page because its meaning could not be checked); N8 24, 12, 7, 2 commits (ESTIMATE, windows unequal, stated in the line itself).
Sources line on the page: Figma check records per feature; repository history (estimate).
Image: four numbers, each with its starting point printed with it: about six faults a screen to 1.3; 669 of about 800 raw spacing values moved; 3,559 settings re-linked; 24 changes after handoff to 2.
Tactic: baseline, change, after (design-impact-reporting), in every Says line; the caveat in the line, not hidden.
## Section 6

Eyebrow: Still being built
Headline: The system is not finished, and an agent starting from nothing still makes about as many mistakes as one did a round of work ago.
Says:
Three fresh agents built the same screen from the library alone, and made about 35 mistakes a build against about 31 the first time the same test ran, counting wrong colours, components and spacing.
Most of the library's own components still used typed values for spacing: named spacing covered under 7 percent of gaps and under 2 percent of paddings, while about 69 percent of colour already used the colours named for their job.
My review rounds have not dropped either, five on one feature, then nine, then five, so a first try that comes out clean is still the open problem I am working on.
Problem answered: P1, P3 (what scaling through agents still leaves open)
Evidence: N17 about 31 before and 35 after, 31 against 31 without two counts not the agents' own (CONFIRMED; that
reading ESTIMATE); N25 gaps 0.7% to 6.7%, paddings 0.3% to 1.9%, colour on roles 69.0%, as of 19 Oct (CONFIRMED); N12
review rounds did not fall (CONFIRMED); "the next work" INFERENCE from N17 and his 6 Nov words on developing it.
Sources line on the page: agent test records; library audit; review records.
Image: none needed; a short list he can update, with no dates on the page.
Tactic: close with limits, not a recap (CleverX, Valerie Lin); honest imperfection (his 6 Nov ask).
## Checks

- check.mjs story: structure, problem ids carried, headline length, copy check on every copy line. STORY_OK.
- Humanizer loaded and run on every copy line, HUMANIZER-LOG.md; no-ai-slop detect, SLOP-LOG.md.
- Reader check and independent review, five rounds, all FAIL. Review scores: round 1, 3 to 8; round 2, 6 to 9;
  round 3, 6 to 9; round 4, 6 to 9; round 5, 7 to 9 (confidence 0.75 to 0.85). Round 5's reader check had one flag,
  a repeated line in Section 3. Every finding of round 5 is applied in this version (round 6), not yet re-reviewed.
- Round 7 (the reframe): independent review said the direction now answers his note, partly; its fixes applied here.
  Reader check round 7 flags (S7, S15, S35, S39) fixed here, not yet rerun.
- Hero: "had to guess what it was for" is INFERENCE from P1, Why it mattered.
