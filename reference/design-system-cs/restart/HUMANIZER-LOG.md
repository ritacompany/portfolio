# Humanizer log, STORY.md (1 Dec)

## Draft

### Hero
Statement: Designed as one system that designers, developers and AI agents can all build Mondai from.
Body:
Mondai is an AI career guide built by a few designers, a few developers and a growing number of AI agents. When I started, the brand was a call to action button, a colour palette, four brand images and two typefaces, and most of the rules behind the product lived in my files and my head.

### Section 1
Eyebrow: Why it needed a system
Headline: More of Mondai was being built than one designer could check, by people and AI agents who could not read the rules.
Says:
A few designers, the developers and now AI agents were all building screens, and the system they built from could not explain itself.
Nothing was written for a stranger. Almost none of the components said what they were for, 4 of 94, and none of the colours or sizes had a name a developer could find in code.
Agents drifted off the system. When thirteen agents built pages at once, only three boards came back clean. Another built buttons the system never had, and every automated check passed them.
Nothing was connected. The same screens held buttons in 33 different widths and spacing typed in by hand, so a change to the system never reached the product.
Public design systems were already adding ways for AI tools to read them, and Mondai needed the same to grow without more of my time.

### Section 2
Eyebrow: The system
Headline: Every rule in it is one I set on real screens, from where the margins land to the one green that marks an action.
Says:
01. Grid. Margins land on the edges of a 12 column grid, so content stays on it at every margin. I chose a 48 pixel margin because it is the smallest one that keeps every column a whole number of pixels.
02. Colour. The product is dark, and green is the only colour that draws the eye or marks an action. Magenta marks work a person carries into the next week, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
03. Buttons. A button is one or two grid columns wide, never sized to its label. That took the product from 33 widths to two, and buttons now line up with everything else.
04. Type. Some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, and everything is in sentence case.

### Section 3
Eyebrow: How it works
Headline: Each part of the library says what it is for, so a designer, a developer or an agent picks the same thing for the same job.
Says:
Every component now carries a description of when to use it, 105 of 106 where there were 4.
Every colour and size has one name, one value and one job, and the name matches what developers use in code, 425 of 431 where there were none.
The colour pickers show only those named roles, so nobody picks a raw colour by accident.
Every text style is tied to a size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.
The designers work inside the library file itself, so the system is the place work happens rather than a reference beside it.
The marketing site runs on its own lighter version, sharing the colours and fonts but free to be more expressive than the product.

### Section 4
Eyebrow: Building with AI
Headline: AI agents build screens straight from the library, and the rules they follow are written down and tested before they count.
Says:
Agents read the same written rules a person would, each one a dated decision. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
Before an automated check is trusted, it is run against mistakes planted on purpose, and only a check that catches them counts. There are 74 of those proven checks now, up from 10.
One agent built three finished screens in Figma from the library in under ten minutes.
I still review every screen before it ships, so the system carries my judgment into work I do not draw myself.

### Section 5
Eyebrow: What changed
Headline: Screens now reach developers with no known faults, and a change to the system reaches every screen that uses it.
Says:
Known faults in screens handed to developers went from 596 on the first sprint to 97, then to none on the next two.
669 spacing values that had been typed by hand now point to named spacing, and 3,559 swaps across the product came through with no mismatches.
The fixes needed after a handoff dropped with each feature, from 24 changes to 12, 7 and then 2.
One feature of 42 screens took four working days to hand off.

### Section 6
Eyebrow: Still being built
Headline: It is not finished, and a new agent still makes about as many mistakes as one did before the system was written down.
Says:
When fresh agents built the same screen before and after, they made about the same number of mistakes, so the system does not yet make a first try clean.

## Audit

Humanizer loaded as the skill this session; the loop run on every copy line of STORY.md (hero statement and body,
each eyebrow, headline and Says). Voice sample: his shipped CS2 and Haven heroes and his quoted words in
realign/CONTEXT.md. His no dash rule outranks the skill's sample rule.

What made the draft read as AI, and what changed:
- Rule of three stacked twice in the hero body (what it is for, one job, same rules; then how it works, what it
  changed, what is still being built). Kept the first, which is content; cut the second to two items.
- False range in the section 2 headline ("from where the margins land to the one green"). Rewritten as the plain
  claim: each rule judged on real screens and written down for the next person or agent.
- Section 1 headline was a stacked passive with a trailing "by" clause that buried the subject. Rewritten with the
  builders as the subject.
- Three parallel paragraph openers in section 1 read as staccato drama. Made them numbered sub points, his own
  anatomy for sub points (01. label, then the body), which is a list by design rather than a rhetorical run.
- Overstatement: "every automated check passed them" claimed more than the record (four scale checks). Now "the
  automated checks passed them".
- Section 6 headline claimed the comparison was against a time "before the system was written down"; N17's before
  run was 22 Oct, after most of the system was written. Corrected to "before the latest round of work".
- "four working days": N2 counts active days. Now "four days of work".
- "Another built" read to the copy check as a person credited; now "A single agent built".

Fabrication check: no fact, number, name or date in the final that is not in PROBLEMS.md, NUMBERS.md, CONTEXT.md or
the Mondai repo with its mark in STORY.md. Em and en dash scan: none.

## Final

### Hero
Statement: Designed as one system that designers, developers and AI agents can all build Mondai from.
Body:
Mondai is an AI career guide built by a few designers, a few developers and a growing number of AI agents. When I started, the brand was a call to action button, a colour palette, four brand images and two typefaces, and most of the rules behind the product lived in my files and my head.

### Section 1
Eyebrow: Why it needed a system
Headline: Mondai was being built by more people and AI agents than one designer could check, and the rules were not written for them.
Says:
A few designers, the developers and now AI agents were all building screens, and the system they built from could not explain itself.
01. Nothing was written down. Only 4 of 94 components said what they were for, and none of the colours or sizes had a name a developer could find in code.
02. Agents drifted off the system. When thirteen agents built pages at once, only three boards came back clean. A single agent built buttons the system never had, and the automated checks passed them.
03. Nothing was connected. The product held buttons in 33 different widths and spacing typed in by hand, so a change to the system never reached the screens.
Public design systems were already adding ways for AI tools to read them, and Mondai needed the same to grow without more of my time.

### Section 2
Eyebrow: The system
Headline: I set each rule by judging it on real Mondai screens, then wrote down why so the next person, or agent, could follow it.
Says:
01. Grid. Margins land on the edges of a 12 column grid, so content stays on it at every margin. I chose a 48 pixel margin because it is the smallest one that keeps every column a whole number of pixels.
02. Colour. The product is dark, and green is the only colour that draws the eye or marks an action. Magenta marks work a person carries into the next week, because carrying work over is not a mistake and magenta sits softer than the orange of an alert or the red of an error.
03. Buttons. A button is one or two grid columns wide, never sized to its label. That took the product from 33 widths to two, and buttons now line up with everything else.
04. Type. Some pages are written entirely by AI, so I designed the text styles and templates that writing drops into, and everything is in sentence case.

### Section 3
Eyebrow: How it works
Headline: Each part of the library says what it is for, so a designer, a developer or an agent picks the same thing for the same job.
Says:
Every component now carries a description of when to use it, 105 of 106 where there were 4.
Every colour and size has one name, one value and one job, and the name matches what developers use in code, 425 of 431 where there were none.
The colour pickers show only those named roles, so nobody picks a raw colour by accident.
Every text style is tied to a size, 19 of 19, so text written by AI lands in the same sizes as text a designer sets.
The designers work inside the library file itself, so the system is the place work happens rather than a reference beside it.
The marketing site runs on its own lighter version, sharing the colours and fonts but free to be more expressive than the product.

### Section 4
Eyebrow: Building with AI
Headline: AI agents build screens straight from the library, and the rules they follow are written down and tested before they count.
Says:
Agents read the same written rules a person would, each one a dated decision. Anything drawn outside Figma has to use the complete system, because I cannot judge a screen that does not look like the real product.
Before an automated check is trusted, it is run against mistakes planted on purpose, and only a check that catches them counts. There are 74 of those proven checks now, up from 10.
One agent built three finished screens in Figma from the library in under ten minutes.
I still review every screen before it ships, so the system carries my judgment into work I do not draw myself.

### Section 5
Eyebrow: What changed
Headline: Screens now reach developers with no known faults, and a change to the system reaches every screen that uses it.
Says:
Known faults in screens handed to developers went from 596 on the first sprint to 97, then to none on the next two.
669 spacing values that had been typed by hand now point to named spacing, and 3,559 swaps across the product came through with no mismatches.
The fixes needed after a handoff dropped with each feature, from 24 changes to 12, 7 and then 2.
One feature of 42 screens took four days of work to hand off.

### Section 6
Eyebrow: Still being built
Headline: It is not finished, and a fresh agent still makes about as many mistakes as one did before the latest round of work.
Says:
Fresh agents built the same screen from the library alone, before and after the latest round of naming and rules, and made about the same number of mistakes. The system does not yet make a first try clean.
