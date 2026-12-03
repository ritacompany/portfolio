# Structure A: where his calls live, and how a correction reaches the next screen

## The idea of this structure

The page follows the places Mondai's design system keeps what a designer would see by eye, so an agent that can't ask still finds it: a name, a written rule with its reason, a script that checks the file and his own review. Each section is one real moment from the build, told with its numbers, and the eyebrows name the thing (button widths, a colour name, a spacing rule, the check, a hand edit) rather than a category. The hand edit shows how one correction becomes a rule every later agent gets, and the page ends on two sprints built from the system and a repeat test that came back no better.

## Built from

- **Vercel, design.md (REFERENCES, shorter entries):** a system split into what each part holds. This is the spine, carried by the bodies instead of the eyebrows.
- **Nayara Marques (REFERENCES):** rules in one chapter and checks in another, and a closing chapter on what the case does not cover.
- **Salesforce, Coding agents and product design (NEW-REFERENCES 3):** linters for what can be measured and agents taught to find the why. Used for "Spacing between areas" and "The check".
- **Xinran Ma with Yan (NEW-REFERENCES 9):** one rule written down and then checked, as the small loop that carries the mechanism. Used for "A hand edit".
- **CleverX (REFERENCES):** captions that are rules, and an ending on what was never measured.
- **His page patterns (HIS-PATTERN):** the hero shape (title, three field meta row, a "Designed as" line, a body with the situation and where he came in); plain eyebrows naming the thing, as Haven's do; headlines as one full sentence that introduces the section; "What's still open" as the ending.
- **His shipped pages as the voice bar:** the framework page and Haven (short "I" sentences on his calls, the product in the present tense, one concrete moment per section).
- **Cold reader reports, round 2 (reader-pass/a-round2-run1 to run3):** every flagged line rewritten or cut; taxonomy eyebrows replaced; the four places no longer announced; the ending cut to one test, one detail and one admission.
- **Tactics, one per section (plan-a.md):** cs-t06, cs-t18, cs-t11, cs-t02, cs-t03, re-t30, cs-t33, cs-t28.

## The page

### Hero
Title: Design System CS
Meta row: Role: Founding designer. Affiliate: Mondai. Focus: An AI scalable design system.
Statement: Designed as a way for AI agents to build Mondai's screens from the same parts and rules its designers use.
Body: Mondai is a startup that helps people from underrepresented backgrounds find their way into tech. It hasn't launched yet. Its product needs a design system of its own, so I built one from what Mondai had: a single button, a colour palette, four brand images and two typefaces. Today it has 106 components, and 105 of them say in Figma what they're for.
This year AI agents started building screens inside Figma. Teams usually write a design system for designers who already know the product. An agent doesn't know it, and it can't ask, so I set Mondai's up to spell out what those designers pick up by eye. A script checks every change the agents make. When the two features they built with the check running reached handoff, it found none of their faults left in the screens. In a repeat test five weeks after the first, though, fresh agents rebuilding a screen from the library made no fewer mistakes than the first group had. I still review every screen.
Image: One screen from the October career tools sprint, built by an agent from the system, beside the four things the system started from: the button, the palette, a brand image and the two typefaces.

### Button widths
Eyebrow: Button widths
Headline: When agents built one feature's screens in Figma, 80 of the 145 buttons came out shrunk to fit their labels.
Body: Nothing in the file said how wide a button should be, so the agents fell back on the Figma plugin's default and shrank every frame to fit what was inside it. The file answers that now. A frame stretches to fill its space unless its content sets its size, like a line of text or an icon. A button on its own is one or two grid columns wide, 104 or 232 pixels. Most of the system is work like this: a call a designer makes without thinking, written down where an agent will find it.
Pressure: a reader that did not exist before
Image: The same row of buttons twice: as the agents first built it, each button shrunk to its label, and as the file now has it, each button one or two columns wide on the grid.

### Colour names
Eyebrow: Colour names
Headline: A colour named Text/Placeholder sat on 213 layers across the product, and only 2 of them were placeholders.
Body: The other 211 were times, dates and inactive labels. An agent has only the name to go on, and this one said empty fields. I renamed it Text/Meta. In the same change I took the raw shades out of every colour picker, where they'd made up about three quarters of the list. Designers and agents now pick from 80 colours, each named for what it paints. The library's own components haven't all caught up. At the last count, a few days before that change, about a third of their colours still pointed at raw shades.
Pressure: a reader that can't ask
Image: The colour picker before and after: raw shades filling most of it, then named colours only, with Text/Meta shown on the times and dates it paints in a real screen.

### Spacing between areas
Eyebrow: Spacing between areas
Headline: On a screen nobody has drawn yet, an agent still has to decide how far apart two areas should sit.
Body: Two areas side by side can sit as close as 32 pixels when both are cards, because a card's border already separates it from its neighbour. Bare content has no border, so when either side is bare the gap goes up to 48. I chose both numbers by comparing four real screens laid out at the same margin. The rule the agents follow says why and points to those four screens. When a new feature puts two areas together in a way nobody has laid out, an agent looks at which sides have a border and picks the gap from that.
Pressure: screens nobody has drawn yet
Image: Two of the four preview screens at the same margin, one with 32 between two cards and one with 48 beside bare content, captioned with the rule and its reason.

### The check
Eyebrow: The check
Headline: When a script first checked one finished sprint's design file, it found 596 faults across 99 screens.
Body: That sprint came before the check existed. The faults were the small kind that are easy to miss when you look at screen after screen: a colour typed in as a hex code instead of picked from the system, or a gap off the spacing steps. Now an agent's change to the file isn't finished until the check comes back clean. The agents built the next two sprints that way. They still make these mistakes, and the check catches them before the change goes through. Before I trusted the check for label sizes, it had to find six wrong labels hidden in a copy of real screens. It found five the first time and all six after a fix.
Pressure: one person's eye
Image: One sprint screen with the check run on it: the faults it flagged, marked on the screen, and the clean result after the agent's fix.

### A hand edit
Eyebrow: A hand edit
Headline: On one screen I moved the right edge of a content frame onto a grid column by hand, and that edit became a rule.
Body: At the time the rules called the grid a guide, something to check alignment against. Agents place things by numbers rather than by eye, so they never snap anything to a guide. The rule now says a content frame ends on the nearest column edge, and agents work out where those edges fall before they size one. That's what happens to each correction I make. If a script can decide it, it becomes a check. If it's a call a script can't make, it becomes a line in the written rules. Either way, every agent from then on gets it.
Pressure: none
Image: The content frame before and after his edit, its right edge moved onto the column, with the rule it became written beside it.

### Two sprints
Eyebrow: Two sprints
Headline: A set of career tools went from strategy to developer handoff in 42 screens, and agents built every one from the library.
Body: It was the second of two features they built from the system that autumn. The first, for mentor events, had 69 screens, so the two came to 111. I reviewed the career tools over five rounds before they went to the developers. A mobile version of about 120 screens is already under way in the library's own Figma file, and the system will have to hold up on a phone too.
Pressure: a product that keeps growing
Image: Three screens from the career tools sprint, built by agents from the library, each with the check's clean result beside it.

### What's still open
Eyebrow: What's still open
Headline: Five weeks after a first test, fresh agents building a screen from the library alone made no fewer mistakes.
Body: The test gives three fresh agents a finished screen to rebuild from the library and counts every wrong colour, component or gap. The first group averaged 31 mistakes a build. The second averaged 35, or 31 without the mistakes that came from my own changes to the library or from a scoring script that misread an icon. This time all three got the date block right, and all three still missed the colour for the brightest text. My review hasn't got shorter either: the career tools took as many rounds as a sprint from before the check. Every screen still comes to me. The next job is moving more of what I catch into the file.
Pressure: one person's eye
Image: The test screen as the reference shows it and as one fresh agent built it in November, with the date block it got right and the text colour it still missed.

## Asks covered

- **A7:** no line of his is quoted and his notes are not used as evidence. Every fact traces to NUMBERS, ANSWERS, the Mondai decision record, the agents' design skill or the archive, with file and line in plan-a.md.
- **A8:** no reasoning is traced to him alone. "I" sits on what he did and owns (built, set up, renamed, took out, chose, moved, trusted, reviewed, make); reasons are stated about the design in the present tense.
- **A9:** his standard shows as where the system keeps each call and how one correction reaches every later agent, never as options weighed. AI appears as the agent that builds from the file, with no disclaimer.
- **A14:** standing conditions sit in six of the seven sections after the hero (a reader that did not exist before, a reader that can't ask, screens nobody has drawn yet, one person's eye, a product that keeps growing, one person's eye again at the end); four of the six sit past the first third. Each is still true at the end of its section.
- **A15:** no template. One section carries no condition; the eyebrows name things, not categories; the headlines take different shapes (a "when" scene, a count with its denominator, a screen nobody has drawn yet, a first run count, an "I" moment, one sprint end to end, a plain admission).
- **A16:** every element stays in view: the point (agents build Mondai's screens from it, and a correction made once reaches every later agent) in the hero and "A hand edit"; Mondai's situation in the hero; the craft in buttons, names, spacing and the check, each with a real rule; agents and his review building together in "A hand edit" and "Two sprints"; numbers with their starting points (80 of 145, 2 of 213, 596 on 99, 5 of 6, the agent test); the unfinished parts in "Colour names" and "What's still open".
- **Checkpoint 1 notes:** Mondai is never described by its AI; the why is a startup building the design system its product needs with what it had; nothing says the team was short or slow; timing appears once, as agents starting to build inside Figma this year.
