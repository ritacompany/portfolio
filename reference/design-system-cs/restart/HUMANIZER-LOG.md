# Humanizer log, STORY.md round 3 (1 Dec)

Humanizer loaded as the skill this session. The loop below runs on every copy line of round 3: the draft is the
round 2 text as reviewed (REVIEW-round2.json), the audit names the pattern found in each line and the change, the
final is the text now in STORY.md. Rounds 1 and 2 logs are in git history (563c350, round 2 commit). Voice sample:
his shipped CS2 and Haven heroes; his no dash rule outranks the sample rule.

## Draft

### Hero
- Statement: Designed so designers, developers and AI agents can all build one product from the same system.
- Body: Mondai is an AI guide for people finding their way into tech, built by a small team of designers and developers and a growing number of AI agents. When I took it on, the brand was a call to action button, a colour palette, four brand images and two typefaces, and most of what the product needed was not written anywhere a stranger or an agent could read it.
- Body: I built the system out from there and wrote it down: nearly every component says when to use it, every colour role has one job and agents read the same written rules people do. Mondai hasn't launched, so this case study shows how the team and its agents build from the system, not how users respond to the product.

### Section 1
- Eyebrow: Why it needed a system
- Headline: Designers, developers and AI agents were all building Mondai's screens, and almost none of the system's rules were written for them.
- Says: 01. Little was written down. Only 4 of 94 components said what they were for, and none of the colours or sizes had a name a developer could find in code.
- Says: 02. Agents drifted off the system. One agent built a screen with buttons the system never had, and the automated checks passed it until I rejected it by eye. A colour that was never in the system spread because each new session repeated it.
- Says: 03. Nothing was connected. The product's buttons came in 33 different widths and spacing pointed at raw numbers, so a change to the system did not reliably reach the screens.
- Says: Public design systems were moving the same way, and 20 of 21 in one survey already offered a direct connection for AI tools to read them.

### Section 2
- Eyebrow: The system
- Headline: Every rule in the system was set on real Mondai screens and carries its reason, so the next person or agent can follow it.
- Says: 01. Grid. Page margins land on the edges of a 12 column grid, and content has to sit on it, because an agent places things by numbers and treats a guide as optional. A 48 pixel margin keeps every column a whole number of pixels and puts content further from the sidebar than any gap inside the page.
- Says: 02. Colour. The product is dark, and green is the only colour that draws the eye or marks an action. Magenta marks work a person did not finish this week and carries into the next, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
- Says: 03. Buttons. A button is one or two grid columns wide, never sized to its label. Before the rule, the product's 236 buttons came in 33 different widths.
- Says: 04. Type. Some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, all in sentence case.

### Section 3
- Eyebrow: How it works
- Headline: Each part of the component library says what it is for, so a designer, a developer or an agent picks the same thing for the same job.
- Says: 105 of 106 components now say what they are for, up from 4 of 94, and 425 of 431 colour and size values carry the name developers use in code, up from none.
- Says: Each of those values has one name, one value and one job, and the colour pickers show only the named roles, so nobody picks a raw colour by accident.
- Says: Every text style is tied to a named size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.
- Says: The designers work inside the library file itself, so the system is where the work happens.

### Section 4
- Eyebrow: Building with AI
- Headline: Agents build screens straight from the library by written rules, and each check is tested on planted mistakes before its pass counts.
- Says: Agents read the same written rules a person would, each one a dated decision. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
- Says: Before an automated check is trusted, it is run against mistakes planted on purpose, and only a check that catches them counts. The record of those tests has grown from 10 to 74.
- Says: One agent built three finished screens in Figma from the library in under ten minutes.
- Says: I review each round of screens before it ships.

### Section 5
- Eyebrow: What changed
- Headline: Screens now reach developers with far fewer known faults, and their spacing points to named values instead of raw numbers.
- Says: Known faults in handed off screens fell from about six a screen to about one, and the next two features handed off with none of the agents' own.
- Says: On the first two features, 669 spacing values that pointed at raw numbers now point at named spacing, and 3,559 swaps across the main product screens came through with no mismatches.
- Says: Changes to a feature after its handoff fell from 24 to 12, 7 and then 2, though the newer features have had less time to collect them.

### Section 6
- Eyebrow: Still being built
- Headline: The system is not finished, and a fresh agent still makes about as many mistakes as one did before the latest round of work.
- Says: Fresh agents built the same screen from the library alone, before and after the latest round of naming and rules, and made about the same number of mistakes each time.
- Says: The components are only partly wired: a few percent of their gaps and paddings use named spacing, and about two thirds of their colour sits on named roles.
- Says: My review rounds have not dropped either, so the next work is making the rules easier for a first try to follow.

## Audit

### Hero
- Statement (unchanged): "Designed so designers, developers and AI agents can all build one prod..." none found; plain is/are construction.
- Body (rewritten): "Mondai is an AI guide for people finding their way into tech, built by..." pattern checked: rule of three (one three item list kept, each item a distinct sourced fact), negative parallelism in the scope line (kept: it is the CS2 scope pattern and states a real limit), no AI vocabulary.
- Body (rewritten): "I built the system out from there and wrote it down: nearly every comp..." pattern checked: rule of three (one three item list kept, each item a distinct sourced fact), negative parallelism in the scope line (kept: it is the CS2 scope pattern and states a real limit), no AI vocabulary.

### Section 1
- Eyebrow (unchanged): "Why it needed a system..." none found.
- Headline (rewritten): "Designers, developers and AI agents were all building Mondai's screens..." checked for false range, copula avoidance, passive voice and signposting; none left.
- Says (unchanged): "01. Little was written down. Only 4 of 94 components said what they we..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (unchanged): "02. Agents drifted off the system. One agent built a screen with butto..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "03. Nothing was connected. The product's 236 buttons came in 33 differ..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "04. The field was moving. In one survey, 20 of 21 public design system..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.

### Section 2
- Eyebrow (unchanged): "The system..." none found.
- Headline (rewritten): "Each rule below is written down with its reason, so the next person or..." checked for false range, copula avoidance, passive voice and signposting; none left.
- Says (rewritten): "01. Grid. Page margins land on the edges of a 12 column grid, and the ..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "02. Colour. The product is dark, and green is the one accent, the colo..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "03. Buttons. A button outside a container is one or two grid columns w..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (unchanged): "04. Type. Some pages are written entirely by AI, so I designed the tex..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.

### Section 3
- Eyebrow (unchanged): "How it works..." none found.
- Headline (rewritten): "Nearly every component says what it is for, so a designer, a developer..." checked for false range, copula avoidance, passive voice and signposting; none left.
- Says (rewritten): "105 of 106 components now say what they are for, up from 4 of 94, and ..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "Each variable has one name, one value and one job, and the colour pick..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (unchanged): "Every text style is tied to a named size, 19 of 19, so text written by..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.

### Section 4
- Eyebrow (unchanged): "Building with AI..." none found.
- Headline (rewritten): "Agents build screens from the library by written rules, and each autom..." checked for false range, copula avoidance, passive voice and signposting; none left.
- Says (rewritten): "Each rule is a dated decision with its reason, kept where agents read ..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "A check only counts once it has caught mistakes planted for it, and th..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "In one test build, an agent made three finished screens in Figma from ..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "I review each round of screens by eye before it ships...." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.

### Section 5
- Eyebrow (unchanged): "What changed..." none found.
- Headline (rewritten): "Screens now reach developers with far fewer faults, and their spacing ..." checked for false range, copula avoidance, passive voice and signposting; none left.
- Says (rewritten): "Faults the automated check finds in screens sent to developers fell fr..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "A script moved 669 spacing values on two feature areas from raw number..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "Changes to a feature after it reached developers fell from 24 to 12, 7..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.

### Section 6
- Eyebrow (unchanged): "Still being built..." none found.
- Headline (unchanged): "The system is not finished, and a fresh agent still makes about as man..." checked for false range, copula avoidance, passive voice and signposting; none left.
- Says (rewritten): "Three fresh agents built the same screen from the library alone after ..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "When last measured, the components were only partly wired: under 7 per..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.
- Says (rewritten): "My review rounds have not dropped either, so a first try that comes ou..." checked for -ing analysis, puffery, staccato fragments, binary contrast and AI vocabulary.

Specific changes this round, all from REVIEW-round2.json and the round 2 reader check:

- Hero: "most of what the product needed was not written anywhere" overreached the audit; now "almost nothing in the library described itself", placed at the time agents were building, so it no longer contradicts the dated decisions in Section 4. "colour role" (undefined, Q2) now "colour". "says when to use it" changed the measured claim; now "says what it is for".
- Section 1: market line made sub point 04 with its own label so it follows (Q5, 3 of 3); "offered" overstated a census of any MCP server; now "had". 03 now names one decision not reaching every screen, an inference from the unwired counts, not the ASSUMED publish record.
- Section 2: headline no longer claims every rule was set on real screens. Grid states the content frame rule as recorded. Colour: "only colour" contradicted magenta; now "the one accent". Buttons: scoped to outside a container and the repeated 33 widths count removed (Q5, 3 of 3).
- Section 3: headline no longer says every part, and no longer claims agents pick the same thing (N17 says they still miss). The off point library file line deleted (Q5).
- Section 4: headline says checks, defined in plain words ("mistakes put in on purpose") so planted mistakes is not an undefined term (Q2). Repeated agents read rules line rewritten (Q5). The 10 to 74 count is now anchored to what the record is (Q5). The test build is marked as one test build.
- Section 5: "known faults" defined as what the automated check finds (Q2). The gate that explains the two zeros is stated. 669 scoped to two feature areas without the wrong "first two features". "handed off" replaced with "sent to" or "reached" developers.
- Section 6: line 1 now adds the counts instead of restating the headline. Wiring figures marked as last measured, with paddings under 2 percent. "the next work" (unsourced plan) now "still the open problem".

Fabrication check: every figure in the final is in NUMBERS.md N9, N8, N17, N19, N20, N21, N22, N24, N25, N14, N18 or the named DECISIONS.md, CONTEXT.md and claim-check.md lines. Em and en dash scan: none.

## Final

### Hero
- Statement: Designed so designers, developers and AI agents can all build one product from the same system.
- Body: Mondai is an AI guide for people finding their way into tech, built by a small team of designers and developers working alongside AI agents. When I took it on, the brand was a call to action button, a colour palette, four brand images and two typefaces. By the time agents were building screens, almost nothing in the library described itself to a stranger or an agent.
- Body: I built the system out from there and wrote it down: nearly every component now says what it is for, each colour has one job and agents read the same written rules people do. Mondai hasn't launched, so this case study shows how the team and its agents build from the system, not how users respond to the product.

### Section 1
- Eyebrow: Why it needed a system
- Headline: Designers, developers and AI agents were all building Mondai's screens, and almost nothing in the system said what it was for.
- Says: 01. Little was written down. Only 4 of 94 components said what they were for, and none of the colours or sizes had a name a developer could find in code.
- Says: 02. Agents drifted off the system. One agent built a screen with buttons the system never had, and the automated checks passed it until I rejected it by eye. A colour that was never in the system spread because each new session repeated it.
- Says: 03. Nothing was connected. The product's 236 buttons came in 33 different widths and spacing pointed at raw numbers, so one decision about the system did not reach every screen.
- Says: 04. The field was moving. In one survey, 20 of 21 public design systems already had a direct connection that AI tools could use to read them, so a system only people could read was falling behind.

### Section 2
- Eyebrow: The system
- Headline: Each rule below is written down with its reason, so the next person or agent to build a screen can follow it.
- Says: 01. Grid. Page margins land on the edges of a 12 column grid, and the right edge of a content frame lands on a column edge too, because an agent places things by numbers and treats a guide as optional. A 48 pixel margin keeps every column a whole number of pixels and puts content further from the sidebar than the widest gap between areas.
- Says: 02. Colour. The product is dark, and green is the one accent, the colour that draws the eye and marks an action. Magenta marks work a person did not finish this week and carries into the next, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
- Says: 03. Buttons. A button outside a container is one or two grid columns wide, never sized to its label, so its width is no longer a choice made again on every screen.
- Says: 04. Type. Some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, all in sentence case.

### Section 3
- Eyebrow: How it works
- Headline: Nearly every component says what it is for, so a designer, a developer or an agent can tell which one fits the job.
- Says: 105 of 106 components now say what they are for, up from 4 of 94, and 425 of 431 colour and size variables carry the name developers use in code, up from none.
- Says: Each variable has one name, one value and one job, and the colour pickers show only the colours named for their job, so nobody picks a raw colour by accident.
- Says: Every text style is tied to a named size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.

### Section 4
- Eyebrow: Building with AI
- Headline: Agents build screens from the library by written rules, and each automated check is first tested on mistakes put in on purpose.
- Says: Each rule is a dated decision with its reason, kept where agents read it before they build. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
- Says: A check only counts once it has caught mistakes planted for it, and the record of those tests has grown from 10 to 74.
- Says: In one test build, an agent made three finished screens in Figma from the library in under ten minutes.
- Says: I review each round of screens by eye before it ships.

### Section 5
- Eyebrow: What changed
- Headline: Screens now reach developers with far fewer faults, and their spacing points to named values instead of raw numbers.
- Says: Faults the automated check finds in screens sent to developers fell from about six a screen to about one. The next two features were built under a rule that the check must come back clean, and they reached developers with none of the agents' own.
- Says: A script moved 669 spacing values on two feature areas from raw numbers onto named spacing, and across the main product screens 3,559 values were switched with no mismatches.
- Says: Changes to a feature after it reached developers fell from 24 to 12, 7 and then 2, though the newer features have had less time to collect them.

### Section 6
- Eyebrow: Still being built
- Headline: The system is not finished, and a fresh agent still makes about as many mistakes as one did before the latest round of work.
- Says: Three fresh agents built the same screen from the library alone after the latest round of naming and rules, and made about 35 mistakes a build against about 31 before, counting wrong colours, components and spacing.
- Says: When last measured, the components were only partly wired: under 7 percent of their gaps and under 2 percent of their paddings used named spacing, and about two thirds of their colour used the colours named for their job.
- Says: My review rounds have not dropped either, so a first try that comes out clean is still the open problem.
