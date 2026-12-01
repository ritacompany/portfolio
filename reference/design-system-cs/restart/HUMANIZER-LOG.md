# Humanizer log, STORY.md round 5 (1 Dec)

Humanizer loaded as the skill this session; one audit entry per copy line. Draft: round 4 as reviewed
(REVIEW-round4.json). Final: STORY.md now. Earlier rounds are in git history. His no dash rule outranks the sample rule.

## Draft

### Hero
- Statement: Designed so designers, developers and AI agents can all build one product from the same system.
- Body: Mondai is an AI guide for people finding their way into tech, built by a small team of designers and developers working alongside AI agents. When I took it on, the brand was a call to action button, a colour palette, four brand images and two typefaces. By the time agents were building screens, the system had grown into a Figma library of 94 components, and almost none of them described themselves to a stranger or an agent.
- Body: I built the system out from there and wrote it down, so each colour you can pick has one job and agents read the same written rules people do. Mondai hasn't launched, so this case study shows how the team and its agents build from the system, not how users respond to the product.

### Section 1
- Eyebrow: Why it needed a system
- Headline: Almost nothing in Mondai's system explained itself, agents drifted past the checks and one decision could not reach every screen.
- Says: 01. Little was written down: only 4 of 94 components said what they were for, and none of the variables had a name a developer could find in code.
- Says: 02. Agents drifted off the system: one agent built a screen with buttons the system never had, and the automated checks passed it until I rejected it by eye. A colour that was never in the system spread because each new session repeated it.
- Says: 03. Nothing was connected: the MVP's 236 buttons came in 33 different widths and spacing pointed at raw numbers, so one decision about the system could not reach every screen.
- Says: 04. The field was moving: in one survey, 20 of 21 public design systems already had a direct connection that AI tools could use to read them, so a system only people could read was out of step.

### Section 2
- Eyebrow: The system
- Headline: Each rule is written down with its reason, so the next person or agent to build a screen can follow it.
- Says: 01. Content sits on the grid: page margins land on the edges of a 12 column grid, and a content frame's right edge lands on a column edge unless it hugs its content, because an agent places things by numbers and treats a guide as optional. The margin is 48 pixels, which keeps every column a whole number of pixels.
- Says: 02. Each colour has one job: the product is dark, and green is the one accent, the colour that draws the eye and marks an action. Magenta marks work a person did not finish this week and carries into the next, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
- Says: 03. Button width follows the grid: a button outside a container is one or two grid columns wide, never sized to its label.
- Says: 04. AI written pages have their own type: some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, all in sentence case.

### Section 3
- Eyebrow: How it works
- Headline: Nearly every component says what it is for, so a designer, a developer or an agent can tell which one fits the job.
- Says: Components with a description went from 4 of 94 to 105 of 106, and variables with a name developers use in code went from none to 425 of 431.
- Says: Each name says what it paints or spaces and means one value, and the colour pickers show only the colours named for their job, so they offer no raw colour.
- Says: Every text style is tied to a named size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.

### Section 4
- Eyebrow: Building with AI
- Headline: I let agents build screens from the library by written rules, and a check only counts once it has caught mistakes put in on purpose.
- Says: The rules agents load before they build point back to dated decisions and their reasons. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
- Says: The record of those tests has grown from 10 entries to 74, and a check with no passing entry is treated as untested.
- Says: In one test build, an agent made three finished screens in Figma from the library in under ten minutes.
- Says: I review each round of screens by eye before it ships.

### Section 5
- Eyebrow: What changed
- Headline: Screens now reach developers with far fewer faults, and their spacing points to named values instead of raw numbers.
- Says: Faults the automated check finds in screens sent to developers fell from about six a screen across 99 screens to 1.3 across 72. The next two features were built under a rule that the check must come back clean, and they reached developers with none of the agents' own faults.
- Says: About 800 spacing values on two feature areas pointed at raw numbers, by the record's own estimate. A script moved 669 of them onto named spacing, and across the main product screens it switched 3,559 spacing values to named ones.
- Says: Changes to a feature after it reached developers fell from 24 to 12, 7 and then 2, though the newer features have had less time to collect them.

### Section 6
- Eyebrow: Still being built
- Headline: The system is not finished, and a fresh agent still makes about as many mistakes as one did before the latest round of work.
- Says: Three fresh agents built the same screen from the library alone after the latest round of naming and rules, and made about 35 mistakes a build against about 31 before, counting wrong colours, components and spacing.
- Says: When last measured, the library's own components were mostly not yet wired to the system: under 7 percent of their gaps and under 2 percent of their paddings used named spacing, though about two thirds of their colour used the colours named for their job.
- Says: My review rounds have not dropped either, so a first try that comes out clean is still the open problem.

## Audit

### Hero
- Statement, "Designed so designers, developers and AI agents can all buil...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Body, "Mondai is an AI guide for people finding their way into tech...": No stake sentence (review 4, A2): the last clause now says what the lack cost, marked INFERENCE. Library introduced with its count.
- Body, "I built the system out from there and wrote it down, so each...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 1
- Eyebrow, "Why it needed a system...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Little was written down, agents drifted off the system unsee...": Repetition: round 4 headline restated the hero's 'described themselves' (A2). Now the three lacks in his sub point words. 'had no way to' softens an inference (A9).
- Says, "01. Little was written down: only 4 of 94 components said wh...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "02. Agents drifted off the system: one agent built a screen ...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "03. Nothing was connected: the MVP's 236 buttons came in 33 ...": Inference softened to match the headline.
- Says, "04. The field was moving: in one survey, 20 of 21 public des...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 2
- Eyebrow, "The system...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Each rule is written down with its reason, so the next perso...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "01. Content sits on the grid: page margins land on the edges...": Undefined terms 'content frame' and 'hugs its content' (reader S14, 2 of 3). Now plain: content that stretches to fill its space.
- Says, "02. Each colour has one job: a person or an agent picks a co...": Colour reasoned only for people (A1, two rounds running). Now opens on why a person or an agent picks by job. 'the one accent' contradicted magenta on the same line (fact error); removed.
- Says, "03. Button width follows the grid: a button outside a contai...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "04. AI written pages have their own type: some pages are wri...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 3
- Eyebrow, "How it works...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Nearly every component says what it is for, so a designer, a...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Little was written down, so nearly every component now says ...": Problem link missing on the page (A3): the section now opens on the lack it answers.
- Says, "Each name says what it paints or spaces and means one value,...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Every text style is tied to a named size, 19 of 19, so text ...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 4
- Eyebrow, "Building with AI...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "I let agents build screens from written rules, and I trust a...": Two ideas and an undefined 'check' (A5). Kept two ideas, both his; 'I trust' carries his voice; 'planted on purpose' says who.
- Says, "Agents drifted when a rule was only a guide, so the rules ag...": Problem link (A3). The Figma line no longer comes from nowhere (reader S26, 2 of 3): it is now about the same agents.
- Says, "The log of those planted mistake tests has grown from 10 ent...": Undefined 'the record' (reader S27, 3 of 3). Now names what the log holds.
- Says, "In one test build, an agent made three finished screens in F...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "I review each round of screens by eye before it ships....": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 5
- Eyebrow, "What changed...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Screens now reach developers with far fewer faults, and on t...": Headline wider than the evidence (A5, fact error). Scoped to the feature areas measured.
- Says, "Faults the automated check finds in screens sent to develope...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Spacing on two feature areas had pointed at raw numbers, abo...": Q5 jump from the faults line and undefined 'record' (reader S33). Now opens on spacing; scope of the 3,559 corrected to spacing, radius and border settings with no change in value (Mondai design-system-plan/chats-C.md:131).
- Says, "Changes to a feature after it reached developers fell from 2...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 6
- Eyebrow, "Still being built...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "The system is not finished, and a fresh agent still makes ab...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Three fresh agents built the same screen from the library al...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "When last measured, the library's own components were mostly...": Rounding: 'about two thirds' rounded 69.0 percent down (fact error); now about 69 percent.
- Says, "My review rounds have not dropped either, so a first try tha...": unchanged from round 4; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

Fabrication check: every figure traces to the NUMBERS.md ids, Mondai lines and claim-check.md named in STORY.md. Em and en dash scan: none.

## Final

### Hero
- Statement: Designed so designers, developers and AI agents can all build one product from the same system.
- Body: Mondai is an AI guide for people finding their way into tech, built by a small team of designers and developers working alongside AI agents. When I took it on, the brand was a call to action button, a colour palette, four brand images and two typefaces. By the time agents were building screens, the library had 94 components and almost none described themselves to a stranger or an agent, so each new screen rested on what its builder guessed.
- Body: I built the system out from there and wrote it down, so each colour you can pick has one job and agents read the same written rules people do. Mondai hasn't launched, so this case study shows how the team and its agents build from the system, not how users respond to the product.

### Section 1
- Eyebrow: Why it needed a system
- Headline: Little was written down, agents drifted off the system unseen and one decision had no way to reach every screen.
- Says: 01. Little was written down: only 4 of 94 components said what they were for, and none of the variables had a name a developer could find in code.
- Says: 02. Agents drifted off the system: one agent built a screen with buttons the system never had, and the automated checks passed it until I rejected it by eye. A colour that was never in the system spread because each new session repeated it.
- Says: 03. Nothing was connected: the MVP's 236 buttons came in 33 different widths and spacing pointed at raw numbers, so one decision about the system had no way to reach every screen.
- Says: 04. The field was moving: in one survey, 20 of 21 public design systems already had a direct connection that AI tools could use to read them, so a system only people could read was out of step.

### Section 2
- Eyebrow: The system
- Headline: Each rule is written down with its reason, so the next person or agent to build a screen can follow it.
- Says: 01. Content sits on the grid: page margins land on the edges of a 12 column grid, and content that stretches to fill its space ends on a column edge too, because an agent places things by numbers and treats a guide as optional. The margin is 48 pixels, which keeps every column a whole number of pixels.
- Says: 02. Each colour has one job: a person or an agent picks a colour by what it does. The product is dark, and green is the colour that draws the eye and marks an action. Magenta marks work a person did not finish this week and carries into the next, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
- Says: 03. Button width follows the grid: a button outside a container is one or two grid columns wide, never sized to its label.
- Says: 04. AI written pages have their own type: some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, all in sentence case.

### Section 3
- Eyebrow: How it works
- Headline: Nearly every component says what it is for, so a designer, a developer or an agent can tell which one fits the job.
- Says: Little was written down, so nearly every component now says what it is for: components with a description went from 4 of 94 to 105 of 106, and variables with a name developers use in code went from none to 425 of 431.
- Says: Each name says what it paints or spaces and means one value, and the colour pickers show only the colours named for their job, so they offer no raw colour.
- Says: Every text style is tied to a named size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.

### Section 4
- Eyebrow: Building with AI
- Headline: I let agents build screens from written rules, and I trust a check only after it has caught mistakes planted on purpose.
- Says: Agents drifted when a rule was only a guide, so the rules agents load before they build point back to dated decisions and their reasons. Any screen an agent draws outside Figma has to use the complete system too, because I cannot judge a screen that does not look like the real product.
- Says: The log of those planted mistake tests has grown from 10 entries to 74, and a check with no passing entry in it is treated as untested.
- Says: In one test build, an agent made three finished screens in Figma from the library in under ten minutes.
- Says: I review each round of screens by eye before it ships.

### Section 5
- Eyebrow: What changed
- Headline: Screens now reach developers with far fewer faults, and on the feature areas measured most spacing points to named values.
- Says: Faults the automated check finds in screens sent to developers fell from about six a screen across 99 screens to 1.3 across 72. The next two features were built under a rule that the check must come back clean, and they reached developers with none of the agents' own faults.
- Says: Spacing on two feature areas had pointed at raw numbers, about 800 values by the design team's own estimate. A script moved 669 of them onto named spacing, and across the main product screens it re-linked 3,559 spacing, radius and border settings with no change in value.
- Says: Changes to a feature after it reached developers fell from 24 to 12, 7 and then 2, though the newer features have had less time to collect them.

### Section 6
- Eyebrow: Still being built
- Headline: The system is not finished, and a fresh agent still makes about as many mistakes as one did before the latest round of work.
- Says: Three fresh agents built the same screen from the library alone after the latest round of naming and rules, and made about 35 mistakes a build against about 31 before, counting wrong colours, components and spacing.
- Says: When last measured, the library's own components were mostly not yet wired to the system: under 7 percent of their gaps and under 2 percent of their paddings used named spacing, though about 69 percent of their colour used the colours named for their job.
- Says: My review rounds have not dropped either, so a first try that comes out clean is still the open problem.


## Round 6 changes (after REVIEW-round5.json), audited the same way

- Hero body 1: overreach ("each new screen rested on what its builder guessed") narrowed to P1's own reason; Figma library named.
- Hero body 2 and Section 2 02: "colour" to "colour role", since magenta has two jobs in the product and the one job rule is for roles.
- Section 1 headline: "unseen" contradicted the by eye rejection; now "past the checks".
- Section 1 03: label narrowed; colour was wired, widths and spacing were not.
- Section 1 04: census scope stated in the line.
- Section 2 01: the 48 is the grid's own margin, the smallest step with whole pixel columns (DECISIONS.md:541).
- Section 2 03: names the lack it answers.
- Section 3 Says 1: dropped the restated lead in (reader S22, 3 of 3).
- Section 4: two short facts merged into one sentence; headline names the automated check.
- Section 5 Says 1: two features compared as two features, not one improving; the clean check rule told as what came after.
- Section 5 Says 2: the 800 is the decision log's figure; the lack it answers is named.
- Section 6: baseline described as the first run of the same test; review rounds counted (N12); "I am working on" from his 6 Nov words.
No AI patterns introduced: checked for -ing analysis, puffery, binary contrast and staccato in each changed line. Dash scan: none.


## Round 7, the reframe (his notes, 1 Dec evening)

Draft lines are in git history (round 6). New lines audited one by one:
- Statement: plain is/are shape; "scale" is his own word for the point (6 Nov, 1 Dec). None found.
- Hero body 1: one sentence of context, one of the stake; no AI vocabulary. "on a tight timeline" kept plain, no date, his own claim.
- Hero body 2: starting kit kept from round 6; "while I make the calls" is his outline wording. None found.
- Section 1 headline: cause and consequence in one sentence, no false range. None found.
- 01: draft "the product kept asking for new features" gave an inanimate thing a human verb (no-ai-slop, active voice rule). Now "the product needed new features faster than ... could draw them".
- 02: checked for puffery ("the way to scale" is a plain claim with its reason in the same line). Kept.
- 03: "cannot ask what something is for" states the mechanism, not a kicker. Kept.
- 04: "in days rather than weeks" names the measured unit (N1, N2). Kept.
- Section 5 new line 1: two features compared with their counts, no "faster drawing" claim (N6). None found.
Dash scan: none.
