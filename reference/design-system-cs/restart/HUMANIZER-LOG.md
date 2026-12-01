# Humanizer log, STORY.md round 4 (1 Dec)

Humanizer loaded as the skill this session; the loop runs on every copy line. Draft: round 3 as reviewed
(REVIEW-round3.json). Audit: one entry per copy line, naming the pattern found and the change, or that none was
found. Final: the text in STORY.md now. Earlier rounds are in git history. Voice sample: his shipped CS2 and Haven
heroes; his no dash rule outranks the sample rule.

## Draft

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

## Audit

### Hero
- Statement, "Designed so designers, developers and AI agents can all buil...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Body, "Mondai is an AI guide for people finding their way into tech...": Undefined noun: round 3 used 'the library' with no introduction (review 3, A2). Now the library is introduced with its size, 94 components, and the lack is counted, not asserted.
- Body, "I built the system out from there and wrote it down, so each...": Repetition: 'says what it is for' appeared here and twice more on the page (reader S20, 3 of 3). Cut here; the line now carries the colour picker fact instead. Overclaim fixed: 'each colour has one job' was true only of the colours you can pick (N32, N25).

### Section 1
- Eyebrow, "Why it needed a system...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Almost nothing in Mondai's system explained itself, agents d...": Repetition: round 3 headline restated the hero (reader S7). Now names the three lacks in one sentence. Kept as three items because they are the three problems, not a rhythm device.
- Says, "01. Little was written down: only 4 of 94 components said wh...": Staccato: four bare labels then sentences read as fragments (review 3, A10). Each label is now joined to its sentence with a colon, the label form his sub points use.
- Says, "02. Agents drifted off the system: one agent built a screen ...": Label joined to sentence; no other pattern.
- Says, "03. Nothing was connected: the MVP's 236 buttons came in 33 ...": Scope: 'the product' is not launched; now 'the MVP'. 'did not' stated an inference as fact; now 'could not', and the sources line marks it as inference.
- Says, "04. The field was moving: in one survey, 20 of 21 public des...": Overclaim: 'falling behind' read a census of the field as a verdict on Mondai; now 'out of step'.

### Section 2
- Eyebrow, "The system...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Each rule is written down with its reason, so the next perso...": Signposting: 'Each rule below' pointed at layout (review 3, A5). Removed.
- Says, "01. Content sits on the grid: page margins land on the edges...": Foundation name as label read as a tour (review 3, A4); label is now the claim. Scope fixed to the recorded rule ('unless it hugs its content'). Undefined 'sidebar' and 'areas' (reader S15) removed; the margin now states only what it does.
- Says, "02. Each colour has one job: the product is dark, and green ...": Label now the claim; body unchanged.
- Says, "03. Button width follows the grid: a button outside a contai...": Overclaim: 'no longer a choice made again on every screen' implied a recount that does not exist (N19). Cut to the rule.
- Says, "04. AI written pages have their own type: some pages are wri...": Label now the claim; body unchanged.

### Section 3
- Eyebrow, "How it works...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Nearly every component says what it is for, so a designer, a...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Components with a description went from 4 of 94 to 105 of 10...": Scope: 'colour and size variables' narrowed N21's count of all variables. Now 'variables', with each count as from and to.
- Says, "Each name says what it paints or spaces and means one value,...": Overclaim: 'nobody picks a raw colour by accident' went past N32 (798 colour properties still on primitives, N25). Now says only what the pickers offer.
- Says, "Every text style is tied to a named size, 19 of 19, so text ...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 4
- Eyebrow, "Building with AI...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "I let agents build screens from the library by written rules...": Voice: first person, as his CS2 and Haven headlines use it. Overclaim: 'each check is first tested' was untrue (7 of 45 proven at the baseline); now 'a check only counts once it has caught mistakes'.
- Says, "The rules agents load before they build point back to dated ...": Accuracy: the decision log is history, the rules file agents load cites it (mondai-design SKILL.md). Line now says that.
- Says, "The record of those tests has grown from 10 entries to 74, a...": Anchor: the count now says what it counts (entries) and what an entry means.
- Says, "In one test build, an agent made three finished screens in F...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "I review each round of screens by eye before it ships....": none; 'by eye' added in round 3 kept.

### Section 5
- Eyebrow, "What changed...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "Screens now reach developers with far fewer faults, and thei...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Faults the automated check finds in screens sent to develope...": Rounding: 'about one' rounded 1.3 in his favour; now 1.3 with both screen counts. 'faults' defined by what finds them; 'the agents' own faults' completes the phrase (reader S32, 3 of 3).
- Says, "About 800 spacing values on two feature areas pointed at raw...": Starting point added, marked as the record's estimate. 'with no mismatches' dropped: its meaning could not be checked against the archived gate file.
- Says, "Changes to a feature after it reached developers fell from 2...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

### Section 6
- Eyebrow, "Still being built...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Headline, "The system is not finished, and a fresh agent still makes ab...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "Three fresh agents built the same screen from the library al...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found
- Says, "When last measured, the library's own components were mostly...": Flattery: 'only partly wired' flattered a near absence; now 'mostly not yet wired', with both percentages bounded.
- Says, "My review rounds have not dropped either, so a first try tha...": unchanged from round 3; checked for AI vocabulary, -ing analysis, puffery, false range and binary contrast, none found

Fabrication check: every figure in the final is in NUMBERS.md N8, N9, N14, N17, N18, N19, N20, N21, N22, N24, N25, the Mondai DECISIONS.md, check-ledger and mondai-design SKILL.md lines named in STORY.md, or claim-check.md. Em and en dash scan: none.

## Final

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
