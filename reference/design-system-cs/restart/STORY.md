# CS3 story and section information (content only, no layout)

1 Dec 2026, leaf L4 of the restart, written by the lead from `AUDIENCE.md`, `PROBLEMS.md` and `PROCESS.md`. This is
the information each section carries, in page order. Layout comes after he marks this. Copy lines (statement, body,
headlines, eyebrows, Says) have been through humanizer as the skill; the loop is in `HUMANIZER-LOG.md`. Marks:
CONFIRMED, ESTIMATE, PARAPHRASE, INFERENCE. Sources are for checking and never shown inline; each section ends on one
sources line on the page.

## Reader

A hiring manager or design lead for a senior or lead product design role, who has never seen Mondai and opens the
page cold (AUDIENCE.md, Reader). They are deciding, in a scan, whether he can set up and run a system that a team and
AI agents build a product from. A skimmer reads the hero, the headlines and the image captions; a reader who stays
reads the Says lines. Every section below is written to that person and was checked against them by a cold reader
(the reader check, `reference/design-system-cs/reader-check/restart/`).

What they should leave knowing (AUDIENCE.md, items 1 to 4): he built the system himself from almost nothing; he set it
up so AI can build from it, which is the point; he makes new things and rules on them by eye; he says plainly what is
not finished.

## Spine

Frame answers (the case-study skill's intake, answered from the files, not asked of him):

- Who reads and what they decide: the reader above, deciding whether to trust him with a system others build from.
- The argument, in one sentence someone could disagree with: a design system only scales to AI agents when every rule
  in it is written for a reader who was never in the room, and I built Mondai's that way. INFERENCE from CONTEXT.md:85.
- The one thing they can repeat: he took a brand kit and turned it into a system that people and AI agents build a
  product from, and the numbers show it holding.
- What was at stake: more of Mondai was being built than one designer could check, by people and agents who could not
  read his rules.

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
Why: his two shipped case studies are titled Framework CS and Haven CS (site/mondai/framework/index.html,
site/haven/index.html). The title follows them; the statement and body below do the explaining that was missing.
Role: Lead designer
Affiliate: Mondai
Focus: Design systems, AI and strategy.
Statement: Designed as one system that designers, developers and AI agents can all build Mondai from.
Body:
Mondai is an AI career guide built by a few designers, a few developers and a growing number of AI agents. When I started, the brand was a call to action button, a colour palette, four brand images and two typefaces, and most of the rules behind the product lived in my files and my head.
I built the system out from that and wrote it down so a stranger could use it: every component says what it is for, every colour has one job and agents follow the same written rules people do. This case study shows how it works now and what is still being built.

Evidence: starting kit ANSWERS.md:8 (CONFIRMED); he built it, his words in CONTEXT.md:177 (CONFIRMED); three designers in
the first temporary system SOURCES.md:38 (CONFIRMED; "a few" is the plain reading); AI career guide is the shipped CS2
statement (CONFIRMED); "rules lived in my files and my head" rests on 90 of 94 components undescribed and 0 of 235
variables with a code name at the 1 Oct audit, N21 and N22 (INFERENCE, framed as he allowed: "you can make it sound
better"); descriptions, one job per colour, written rules for agents: P1 and P2 (CONFIRMED).
Tactic: answer first (case-study skill, Pyramid Principle); his built hero anatomy, statement opening "Designed as"
(AUDIENCE.md implication 1); honest scope line closing body 2 (RETROSPECTIVE.md, What worked best).

## Section 1

Eyebrow: Why it needed a system
Headline: Mondai was being built by more people and AI agents than one designer could check, and the rules were not written for them.
Says:
A few designers, the developers and now AI agents were all building screens, and the system they built from could not explain itself.
01. Nothing was written down. Only 4 of 94 components said what they were for, and none of the colours or sizes had a name a developer could find in code.
02. Agents drifted off the system. When thirteen agents built pages at once, only three boards came back clean. A single agent built buttons the system never had, and the automated checks passed them.
03. Nothing was connected. The product held buttons in 33 different widths and spacing typed in by hand, so a change to the system never reached the screens.
Public design systems were already adding ways for AI tools to read them, and Mondai needed the same to grow without more of my time.
Problem answered: P1, P2, P3 (all three, named once here as the setup)
Evidence: P1 N22 4 of 94, N21 0 of 235 (CONFIRMED); P2 N28 thirteen agents, 3 clean, 9 delivered nothing (CONFIRMED),
20 Sep buttons passing every scale check, Mondai design-system-ai/EVIDENCE.md:39 (CONFIRMED); P3 N19 33 widths across 236
buttons (CONFIRMED), 1,272 gaps and 1,315 paddings typed by hand SOURCES.md:51 (CONFIRMED as recorded); market line,
20 of 21 public systems with an MCP server, research/claim-check.md:25 (ESTIMATE, external census); "without more of
my time" (INFERENCE from P1 Why it mattered).
Image: three tiles, each a starting count with a grey label of what it measured: 4 of 94 components described; 33 button widths on one product; 3 of 13 agent boards clean.
Tactic: open on the lack and count it (Usborne and CleverX starts, REFERENCE-BOARD.md t44); a problem can be a lack (his 1 Dec words).

## Section 2

Eyebrow: The system
Headline: I set each rule by judging it on real Mondai screens, then wrote down why so the next person, or agent, could follow it.
Says:
01. Grid. Margins land on the edges of a 12 column grid, so content stays on it at every margin. I chose a 48 pixel margin because it is the smallest one that keeps every column a whole number of pixels.
02. Colour. The product is dark, and green is the only colour that draws the eye or marks an action. Magenta marks work a person carries into the next week, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
03. Buttons. A button is one or two grid columns wide, never sized to its label. That took the product from 33 widths to two, and buttons now line up with everything else.
04. Type. Some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, and everything is in sentence case.
Problem answered: P3 (one decision per choice, set on real screens), with P1 for the type
Evidence: grid DECISIONS.md 23 and 26 Sep (CONFIRMED; 48 smallest margin with whole pixel columns); green 28 Apr, magenta
6 May CONTEXT.md:39 to 43 and PRODUCT_KNOWLEDGE_ARCHIVE.md:132 (CONFIRMED); dark only DECISIONS.md:622 (CONFIRMED); two
widths DECISIONS.md 25 and 26 Sep, N19 33 widths (CONFIRMED; no after recount, so the line says the rule, not a measured
after); type templates CONTEXT.md:47 (CONFIRMED), sentence case CONTEXT.md:49 (CONFIRMED).
Image: one real Mondai screen with the system laid over it: the grid and margins, green on the actions, a magenta carried item, the two button widths, each with a one line rule as its caption.
Tactic: claims as section heads, not foundation names (REFERENCE-BOARD.md t36); caption an image with a rule (CleverX); the craft shown with excellence (his 21 Nov ask) inside the scale story (his 24 Nov ask).

## Section 3

Eyebrow: How it works
Headline: Each part of the library says what it is for, so a designer, a developer or an agent picks the same thing for the same job.
Says:
Every component now carries a description of when to use it, 105 of 106 where there were 4.
Every colour and size has one name, one value and one job, and the name matches what developers use in code, 425 of 431 where there were none.
The colour pickers show only those named roles, so nobody picks a raw colour by accident.
Every text style is tied to a size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.
The designers work inside the library file itself, so the system is the place work happens rather than a reference beside it.
The marketing site runs on its own lighter version, sharing the colours and fonts but free to be more expressive than the product.
Problem answered: P1
Evidence: N22 4 of 94 to 105 of 106 (CONFIRMED); N21 0 of 235 to 425 of 431 (CONFIRMED); one name, one value, one job
DECISIONS.md:272, 17 Oct (CONFIRMED); roles only in pickers DECISIONS.md:246, 22 Oct, N32 (CONFIRMED); N24 0 of 18 to 19 of
19 (CONFIRMED); library renamed Design System + Workspace and the designers work in it, CONTEXT.md:58 to 61, 27 Jul
(CONFIRMED); brochure system CONTEXT.md:52 to 56, 26 Jul (CONFIRMED).
Image: one diagram of how a screen gets made: a person or an agent picks a component, reads its description, takes named colours and sizes, and the screen goes to a developer with the same names in code.
Tactic: one diagram of how a screen gets made (Marques's five step diagram, COMBINED.md); starting point under every number (t44).

## Section 4

Eyebrow: Building with AI
Headline: AI agents build screens straight from the library, and the rules they follow are written down and tested before they count.
Says:
Agents read the same written rules a person would, each one a dated decision. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
Before an automated check is trusted, it is run against mistakes planted on purpose, and only a check that catches them counts. There are 74 of those proven checks now, up from 10.
One agent built three finished screens in Figma from the library in under ten minutes.
I still review every screen before it ships, so the system carries my judgment into work I do not draw myself.
Problem answered: P2
Evidence: dated decisions read by agents, Mondai DECISIONS.md (CONFIRMED); complete system rule and his reason,
DECISIONS.md:594 to 596, 2 Oct (CONFIRMED, paraphrased on the page with no quote); N14 10 to 74 proven checks (CONFIRMED);
N18 three screens in 9.7 minutes (CONFIRMED, one build); review under him, hero K6 and CONTEXT.md:72 to 74 (CONFIRMED);
"carries my judgment" CONTEXT.md:88 (INFERENCE).
Image: a real check report beside the screen it checked, the caught mistake circled and the rule it broke named in one line.
Tactic: the problem's answer shown as how the system works, not as the day it failed (PROCESS.md, problems); one
named move, the proof that the checks are tested.

## Section 5

Eyebrow: What changed
Headline: Screens now reach developers with no known faults, and a change to the system reaches every screen that uses it.
Says:
Known faults in screens handed to developers went from 596 on the first sprint to 97, then to none on the next two.
669 spacing values that had been typed by hand now point to named spacing, and 3,559 swaps across the product came through with no mismatches.
The fixes needed after a handoff dropped with each feature, from 24 changes to 12, 7 and then 2.
One feature of 42 screens took four days of work to hand off.
Problem answered: P2, P3
Evidence: N9 596, 97, 0, 0 (CONFIRMED); N20 669 and 3,559 with 0 mismatches (CONFIRMED); N8 24, 12, 7, 2 commits (ESTIMATE,
windows unequal, so marked on the page as an estimate in the sources line); N2 Studio 42 screens in 4 active days
(CONFIRMED).
Image: an impact grid, four numbers, each with its starting point in grey under it.
Tactic: baseline, change, after (design-impact-reporting); a number is only as good as its starting point (REFERENCE-BOARD.md line 2).

## Section 6

Eyebrow: Still being built
Headline: It is not finished, and a fresh agent still makes about as many mistakes as one did before the latest round of work.
Says:
Fresh agents built the same screen from the library alone, before and after the latest round of naming and rules, and made about the same number of mistakes. The system does not yet make a first try clean.
Components are only partly wired: a few percent of their gaps and paddings are bound to named spacing, and about two thirds of colour sits on named roles.
The mobile and tablet grids are next, and a full tour of the system will follow as its own case study.
Problem answered: P1, P2 (what they still leave open)
Evidence: N17 about 31 before and 35 after (CONFIRMED; reading without two counts not theirs is ESTIMATE); N25 gaps 0.7%
to 6.7%, paddings 0.3% to 1.9%, colour on roles 69.0% (CONFIRMED); mobile and tablet grids and the later full tour,
CONTEXT.md:236 to 238 (CONFIRMED as his plan; the tour as its own case study is INFERENCE from his 24 Nov words,
CONTEXT.md:200).
Image: none needed; a short dated list he can update.
Tactic: close with limits, not a recap (CleverX, Valerie Lin); honest dated imperfection (his 6 Nov ask).

## Checks

- check.mjs story: structure, problem ids carried, headline length, copy check on every copy line.
- Humanizer run as the skill, loop in HUMANIZER-LOG.md.
- Reader check, three Sonnet runs, reader-check/restart/.
- Independent review against A1 to A14, REVIEW.json.
