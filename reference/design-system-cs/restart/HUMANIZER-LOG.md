# Humanizer log, STORY.md round 2 (1 Dec)

## Draft

Round 2 draft, before the no-ai-slop detect pass.

### Hero
- Statement: Designed so designers, developers and AI agents can all build one product from the same system.
- Body: Mondai is an AI guide for people finding their way into tech, built by a small team of designers and developers and a growing number of AI agents. When I took it on, the brand was a call to action button, a colour palette, four brand images and two typefaces, and most of what the product needed was not written anywhere a stranger or an agent could read it.

### Section 1
- Eyebrow: Why it needed a system
- Headline: Designers, developers and AI agents were all building Mondai's screens, and almost none of the system's rules were written for them.
- Says: 01. Little was written down. Only 4 of 94 components said what they were for, and none of the colours or sizes had a name a developer could find in code.
- Says: 02. Agents drifted off the system. One agent built a screen with buttons the system never had, and the automated checks passed it until I rejected it by eye. A colour that was never in the system spread because each new session repeated it.
- Says: 03. Nothing was connected. The product's buttons came in 33 different widths and spacing pointed at raw numbers, so a change to the system did not reliably reach the screens.

### Section 2
- Eyebrow: The system
- Headline: Every rule in the system was set on real Mondai screens and carries its reason, so the next person or agent can follow it.
- Says: 01. Grid. Page margins land on the edges of a 12 column grid, and the grid is a rule, not a guide, because an agent places things by numbers and reads a guide as optional. A 48 pixel margin keeps every column a whole number of pixels and puts content further from the sidebar than any gap inside the page.
- Says: 02. Colour. The product is dark, and green is the only colour that draws the eye or marks an action. Magenta marks work a person did not finish this week and carries into the next, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
- Says: 03. Buttons. A button is one or two grid columns wide, never sized to its label. Before the rule, the product's 236 buttons came in 33 different widths.
- Says: 04. Type. Some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, all in sentence case.

### Section 3
- Eyebrow: How it works
- Headline: Each part of the component library says what it is for, so a designer, a developer or an agent picks the same thing for the same job.
- Says: 105 of 106 components now say what they are for, up from 4 of 94, and 425 of 431 colour and size values carry the name developers use in code, up from none.
- Says: Each of those values has one name, one value and one job, and the colour pickers show only the named roles, so nobody picks a raw colour by accident.
- Says: Every text style is tied to a named size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.
- Says: The designers work inside the library file itself, so the system is where the work happens rather than a reference beside it.

### Section 4
- Eyebrow: Building with AI
- Headline: Agents build screens straight from the library by written rules, and each check is tested on planted mistakes before its pass counts.
- Says: Agents read the same written rules a person would, each one a dated decision. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
- Says: Before an automated check is trusted, it is run against mistakes planted on purpose, and only a check that catches them counts. The record of those tests has grown from 10 to 74.
- Says: One agent built three finished screens in Figma from the library in under ten minutes.
- Says: I review each round of screens before it ships, so my judgment still reaches work I do not draw myself.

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

## Audit

Humanizer loaded as the skill this session and run on every copy line, round 2. Voice sample: his shipped CS2 and
Haven heroes and his quoted words in realign/CONTEXT.md; his no dash rule outranks the sample rule. Round 1's loop is
kept in git history (commit 563c350). Per line, the pattern found and the change; lines not listed had none.

Hero
- Statement, round 1 "Designed as one system that ... can all build Mondai from": undefined proper noun in the first
  line (reader check Q2, 3 of 3). Now names what is built in plain words, "one product".
- Body 1: "a few designers, a few developers" was unsourced for developers. Now "a small team of designers and
  developers". "lived in my files and my head" claimed more than the audit; now "not written anywhere a stranger
  or an agent could read it", which is what the 1 Oct audit shows.
- Body 2: two rule of three lists in one paragraph in round 1; the second cut. "agents follow the same written rules"
  contradicted Section 6; now "agents read". Scope line added in the CS2 pattern: plain, no hedging stack.
Section 1
- Headline: round 1 sentence stacked a passive "was being built" and an unsourced claim ("more than one designer
  could check"). Now active, both clauses sourced.
- Line 1 of round 1 restated the headline (reader check Q5, 3 of 3): deleted.
- 01: "Nothing was written down" overstated; now "Little was written down".
- 02: the thirteen agents line was a usage failure, not drift (reviewer); replaced with the gold colour, which is
  drift. "every automated check" overstated; now "the automated checks passed it until I rejected it by eye".
- 03: "never reached" overstated an ASSUMED record; now "did not reliably reach".
- Market line: an abrupt jump in round 1 (Q5, 3 of 3); now tied by "moving the same way"; the colon reveal it then
  had was removed in the no-ai-slop pass.
Section 2
- Headline: round 1 narrated process (Q3, 3 of 3) with "I set ... then wrote down". Now states the result.
- 01 Grid: the reason given in round 1 was false on its own (other margins also give whole columns); now both of his
  recorded reasons, plus the agent reason that makes the grid a rule.
- 02 Colour: "work a person carries into the next week" was unclear to a stranger (Q2); now "did not finish this
  week and carries into the next".
- 03 Buttons: "took the product from 33 widths to two" had no after count; now the rule and the before only.
Section 3
- Line about the marketing site: off the reader's point (Q5) and inexact; deleted.
- Lines 1 and 2 of round 1 merged into one with both starting points; "Every component" contradicted 105 of 106.
- Last line: binary contrast removed in the no-ai-slop pass.
Section 4
- Headline: claimed the rules are tested; it is the checks. Corrected.
- "There are 74 of those proven checks": rows of tests, not 74 checks; now "the record of those tests has grown".
- Closing clause read as a kicker; removed in the no-ai-slop pass.
Section 5
- Headline: "no known faults" overstated N9; now "far fewer known faults".
- Line 1: now per screen, with "none of the agents' own" as N9 records it.
- Line 2: "typed by hand" was a different count; now "pointed at raw numbers", scoped to the first two features.
- Line 3: the estimate's caveat is now in the sentence. "Four days" line deleted: no point attached (Q5, 3 of 3).
Section 6
- Line 1 of round 1 ended with a restatement of the headline (Q5): cut.
- Mobile and tablet grids "next" and the tour "will follow" were not his words; replaced with review rounds not
  dropping (N12) and a plain next action.

Fabrication check: every number in the final traces to NUMBERS.md, SOURCES.md, CONTEXT.md, the shipped CS2 page or
the Mondai DECISIONS.md lines named in STORY.md. Em and en dash scan of the final: none.

## Final

### Hero
- Statement: Designed so designers, developers and AI agents can all build one product from the same system.
- Body: Mondai is an AI guide for people finding their way into tech, built by a small team of designers and developers and a growing number of AI agents. When I took it on, the brand was a call to action button, a colour palette, four brand images and two typefaces, and most of what the product needed was not written anywhere a stranger or an agent could read it.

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
