# Structure C: one screen followed from the library to developer handoff

## The idea of this structure

The page follows one real screen, the shelf in Mondai's Studio, along the path every Mondai screen takes: the library, a script that checks the file, a second agent, his review and the handoff to developers. Each stop gives the reader one thing to hold, a finding on the shelf, a moment from the review or a number with its starting point. It suits the core because the system exists so agents can build Mondai's screens and have each one still look like Mondai, and the path is where an agent's guesses get caught. It ends on what agents still get wrong with the library alone, and on the shelf's cards asked for again.

## Built from

- **Nayara Marques (REFERENCES):** the mechanism taken one stop per section in the order a thing gets made; checks as part of the path, never the spine; AI named plainly as a builder; an ending on where the case stops. Not taken: her step count and her chapters for adopters.
- **BILL (NEW-REFERENCES 1):** one task walked end to end before any number arrives, with the limits printed beside the result. Used as the spine: one screen is followed, and the numbers arrive where the screen meets them.
- **Salesforce (NEW-REFERENCES 3):** judgment for the hard calls and linters for the rest. Used for how "The check", "Beside my screens" and "In review" split the work, shown on one screen instead of stated.
- **Xinran Ma with Yan (NEW-REFERENCES 9):** one correction written down and then checked. Used in "In review", where his clip correction becomes a rule in the check the next day.
- **1Password (NEW-REFERENCES 2) and CleverX (REFERENCES):** an honest account of what an agent does with the system on its own, and an ending on what is still open. Used for "Still being built".
- **Wise (REFERENCES):** one screen that shows the system hold. Used for "Beside my screens", the shelf at the same zoom as his Action Hub.
- **His page patterns (HIS-PATTERN):** the hero shape (title, three field meta row, a "Designed as a way for" line in Haven's shape, a first paragraph with the situation and its stake, a second with where he came in and what the page shows); Haven's eyebrow and one sentence headline; short "I" sentences on his calls with the product in the present tense; "What's still open" as the ending, here "Still being built".
- **Cold reader reports, rounds 1 and 2 (wave2/reader-pass/c-round1 and c-round2):** every flagged line is rewritten or cut; the refrain about an agent that can't ask is planted once and never restated; the library growth rule, the rules that cry wolf, the 63 asks, the counts as done line, the colours paragraph and the closing slogan are gone; where readers skimmed, the section now carries one moment with a turn in it.
- **Tactics banks:** one deliberate move per section, named with its reason in `plan-c.md` (cs-t17, cs-t11, re-t13, re-t37, cs-t18, cs-t12, cs-t28).

## The page

### Hero
Title: Design System CS
Meta row: Role: Founding designer. Affiliate: Mondai. Focus: A design system that people and AI agents build from.
Statement: Designed as a way for AI agents to build Mondai's screens from the same parts and rules its designers use.
Body: Mondai is a small startup that helps people from underrepresented backgrounds find their way into tech. It hasn't launched yet, and it needs a design system of its own. This year AI agents started building screens inside Figma, so the system had to work for them as well as for people. An agent can't stop and ask what a part is for. It builds from what the system tells it and guesses the rest, and when it guesses wrong, the screen stops looking like Mondai.
When I started, Mondai's kit was a button, a palette, four brand images and two typefaces. I built the system from there. Agents now build sprint screens from it, in the same Figma file I design in. This page follows one of those screens, the shelf in Mondai's Studio, from an agent's first version to the developers, and ends on what still doesn't work.
Image: The Studio shelf as it went to developers on 31 Oct, beside the first version an agent built the day before.

### The shelf
Eyebrow: The shelf
Headline: An agent built the first Studio shelf in Figma, and every part on it came from my library.
Body: Studio is where a learner keeps what they make in Mondai, like their resume, their skills and the videos they record. The shelf is its front page, with a card for each.
The agent isn't allowed to detach a component or redraw one. It has to find the right one, and it can only do that if the component says what it's for. At the first audit, 4 of the library's 94 components did. By the last count, 105 of 106 did.
It can't add components either. On an earlier redesign, an agent marked 41 kinds of element as new components. Now an agent lists what it thinks is missing, and I say which ones join the library.
Pressure: an agent can't ask what a part is for
Image: The first shelf mid build in Figma, its layers panel showing only library components, with the card's library component open beside it and its note on what it's for showing.

### The check
Eyebrow: The check
Headline: A script checked the shelf and nine other screens next. Its main flag was the word Studio, seven times.
Body: A sprint has more screens than I can study closely, so a script reads every frame first. It looks for things it can measure, like spacing off the scale, text with no style or two primary buttons on one screen. The shelf had none of those. It did flag Studio as a stray capital, because nobody had added the feature's name to its list.
That one was easy to dismiss. Rules that are wrong too often get taken out of the check, and ten have gone so far, including one that flagged text overflow 13 times and was right once.
Pressure: more screens than one person can study closely
Image: The check's result on the shelf, clean for spacing, text styles and buttons, with its Studio flags marked as false alarms.

### Beside my screens
Eyebrow: Beside my screens
Headline: A second agent set the shelf beside my Action Hub and called its layout the weakest of the ten screens it read.
Body: This agent doesn't build anything. It opens each new frame next to the screen of mine it's meant to match, at the same zoom, and writes down what doesn't hold up. For the shelf, that was my Action Hub, where learners spend most of their week.
The shelf's type, mono labels and card borders matched the Action Hub. The resume card didn't hold up. Its left half had about 145 pixels of empty space, and its lines sat in a box inside another box. The agent also noticed the locked cards led nowhere and asked for a link on each, so a learner could find out how to unlock it.
Pressure: none
Image: The first shelf at the same zoom as my Action Hub list view, with the second agent's notes pinned to the resume card and the locked cards.

### In review
Eyebrow: In review
Headline: I took every link off the shelf, including the one the second agent asked for.
Body: Each card ended in a link. On an open card it took you to that part of Studio, and on a locked card it explained what would unlock it. The two looked the same and did different things.
So now the whole card is the button. Click Skills and you're in your skills. Each card now carries one line about what's inside. A locked card can't be clicked and just says what unlocks it.
In that review I also flagged frames cutting off the edges of text, the second time I'd raised it. By the next day the check had a rule for it, and in my last review that same day the agents weren't cropping anything at all, photos included. So I asked for cropping back on photos and nowhere else.
Pressure: an agent takes a correction exactly as far as it's written
Image: The shelf card before and after my review: the links gone, the whole card clickable and a line on each saying what's inside.

### At handoff
Eyebrow: At handoff
Headline: The shelf went to developers on 31 Oct with 41 other Studio screens, and the check found nothing on any of them.
Body: The shelf's notes tell developers what each card opens and what a locked card says instead. Its hover state sits on the next frame, marked to cover the whole card.
Mondai's mentor screens went to developers before the check existed. When it ran over them a week later, it found 596 problems across 99 screens, things like spacing typed in by hand and text with no style. On Studio it ran after every change, so by handoff it had nothing left to find. Next is a mobile version, about 120 screens, already under way in the library's own Figma file.
Pressure: a product that keeps growing, with mobile ahead
Image: The shelf on the Studio handoff board, with its notes and the hover mark covering the whole card.

### Still being built
Eyebrow: Still being built
Headline: Given only the library, fresh agents still make about 31 mistakes building one of Mondai's screens.
Body: I test this by giving three fresh agents the library and a picture of Mondai's mentor home screen, and nothing else. The first time, they averaged about 31 mistakes a build. Five weeks later, three new agents averaged 35. A few of those weren't their doing: a text color changed in the library between the runs, and the scoring script misread some icons. Take those out and it's 31 again.
Some things did get better. Every agent got the date tile right this time, where before none had. Every one still missed the brightest text color.
My review rounds haven't gone down either. Studio took five, and the last one, on handoff day, was the biggest, with 21 changes. One of them, again, was a request for plain cards on the shelf.
Pressure: review that still rests on one person, and agents that don't yet build well from the library alone
Image: The two runs of the agent test side by side, October and November, with the mistakes counted by kind and the date tile and text color marked.

## Asks covered

- **A7:** no line of his is quoted and his notes are not used as evidence of how he thinks. Every fact traces to NUMBERS, ANSWERS, the frozen core or the Mondai records (the Studio sprint folder, the screen brief, the check ledger, the agent test record, DECISIONS and the archive); each source is named with its line in `plan-c.md`. What happened in his reviews of the shelf is told from the sprint's records as what changed on the screen, with the reason stated about the design.
- **A8:** no reasoning is traced to him alone. "I" sits on what he did (built, review, took off, pointed out, asked, take out, test); reasons are stated about the design and the system in the present tense.
- **A9:** judgment shows in what each stop is allowed to settle, on one screen: what the agent may build from and may not add, a check he keeps worth reading by cutting rules that are often wrong, a second agent that reads without building, his review overruling that agent on a call no script makes, and an ending on what the system can't do yet. There is no list of options weighed. AI is named as builder and second reader at every stop, with no disclaimer.
- **A14:** standing conditions sit in five of the six sections, each still true at the end of its section: an agent can't ask ("The shelf", planted in the hero), more screens than one person can study ("The check"), an agent takes a correction as far as it's written ("In review"), a product that keeps growing ("At handoff") and review that still rests on one person ("Still being built"). "Beside my screens" carries none.
- **A15:** no template and no invented step count. The stops are the ones the Mondai record names for a screen. Headlines take six shapes: an event, a result with a small joke in it, a verdict, an action with a twist, an arrival with its count, an admission.
- **A16:** every element stays in view: the point (agents build Mondai's screens and each still has to look like Mondai) in the hero and the last section; Mondai's situation in the hero and "At handoff"; the craft at each stop (components that say what they're for, new parts listed for his approval, the check and the rules cut from it, the comparison at the same zoom, the handoff notes); people and agents building throughout; numbers with their starting points (4 of 94 to 105 of 106, 41 kinds of element, 596 on 99 screens to none on 42, 21 changes in the last round, 31 then 35 mistakes); the unfinished parts in "Still being built".
- **Checkpoint 1 notes:** Mondai is described by who it serves, never by its AI; the why is a startup whose product needs its own design system, built from the kit it had; people are not the driver and nothing says the team was short or slow; timing appears once, as the year agents started building in Figma.
- **Reader pass on Structure C, round 2:** all 23 flagged lines are rewritten or cut; the two stacked review anecdotes are now one moment with a turn; the colours paragraph and the line about reach past the file are cut; the ending closes on the shelf, not a slogan.
