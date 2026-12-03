# Structure B: the system told like his framework case study, zooming in from a feature to a single rule

## The idea of this structure

The page is told the way his framework case study tells a product: the hero gives Mondai's situation and the stake, one section shows where the values came from, and then the page zooms in from a feature to a screen to a part to one rule. Each step opens on a real moment or count from the records (Studio's 42 screens, a panel that missed its column, Text/Meta, the 51 parts agents flagged on one redesign) and shows what changes when an agent is the one building. After the rule comes review, where scripts and his eye meet what agents built, and the page ends where his pages end, on what is still open.

## Built from

- **His framework page (form only):** the hero shape (title, three field meta row with disciplines as the focus, a "Designed as" line, a paragraph of situation and stake, a paragraph of where he came in, what it shows and what it doesn't); the zoom from the whole to one part, as that page moves from the Growth Journey down to one Action Item; short "I" sentences on his calls with the product in the present tense; the ending on what is still open.
- **His Haven page (form only):** headlines that are one or two full sentences a stranger can follow, with a named thing or a number in them, and a section that opens on what testing found before the change it led to.
- **The case study tactics bank and the reader effect bank:** one deliberate move per section, named in `plan-b.md` with its reader question and concrete anchor.
- **The cold reader reports on round 2:** every line they flagged is rewritten or cut; the grid now opens on a moment instead of column widths, the component section opens on a counted moment instead of a policy line, and the hero result is no longer graded by the system's own checks.
- **The Mondai records:** every anchor (the colour audit, the four screen spacing previews, Studio, the mentor screen panel, Text/Meta, the component audit, the handoff faults, the agent test) traces to `NUMBERS.md`, the Mondai decision log, the archive or the component audit, with file and line in `plan-b.md`.

## The page

### Hero
Title: Design System CS
Meta row: Role: Founding designer. Affiliate: Mondai. Focus: Design systems and building with AI.
Statement: Designed as a way for Mondai's designers and AI agents to build screens from the same Figma library.
Body: Mondai is a startup that hasn't launched, and five of its design sprints already add up to about 300 screens. It needed a design system of its own. AI agents could now build screens straight into Figma, so I built one they could work from. When an agent builds in the file, there's nobody to ask. If the file doesn't say what a grey is for, the agent guesses.
When I started, Mondai had a button, a palette, four brand images and two typefaces. I built the system from there and wrote into the file what an agent can't work out by looking, like what each colour is for and where a panel should end. Agents have since built whole features from it, though it isn't finished: when I had fresh agents rebuild a screen from the library alone, they made about as many mistakes the second time as the first.
Image: A Studio screen an agent built in Figma, with the colour names and component descriptions it used labelled beside it.

### The foundation
Eyebrow: Colour and spacing
Headline: Before naming any colours, I went back to Mondai's existing screens, which had about 40,000 colour uses between them.
Body: Every use was sorted by the job it did, like a title, an outline or a selected state. For each job I kept the shade the screens already used most. Where one job was split across several shades, I picked which one stayed. I set the spacing on real screens too. I tried the gaps on four of them. Two cards looked right 32 pixels apart, but text with no card around it needed 48 before it read as its own area.
Pressure: none
Image: The colour audit for three jobs (a title, an outline, a selected state), each row showing the shades the screens used and the one colour it became, beside two of the spacing previews: two cards 32 apart, and bare text 48 from a card.

### Studio
Eyebrow: Studio
Headline: AI agents built all 42 screens of Studio, a recent Mondai feature, from the library.
Body: Studio is where a Mondai learner keeps their career work, like a resume, a cover letter or an elevator pitch. Every screen in it is made of library parts. The sprint took four working days from strategy to handoff, and I reviewed the screens in five rounds. Mondai's designers are already drawing a mobile version, about 120 screens, in the library's own Figma file.
Pressure: a product that keeps growing
Image: Studio's 42 screens on one board in flow order, from its first screen to the handoff.

### The grid
Eyebrow: The grid
Headline: On the mentor screen for setting a student limit, a panel's right edge fell between two columns.
Body: I lined it up by hand. Agents had never lined anything up with the grid, because the file only called it a guide for checking alignment, and they read that as optional. They place frames by their numbers, so a guide they aren't told to follow does nothing. So I rewrote that line: a panel ends on the nearest of the 12 column edges.
Pressure: a reader that did not exist before
Image: The mentor screen with its 12 columns showing, the panel before and after its right edge met the column.

### Colour picker
Eyebrow: Colour picker
Headline: A colour called Text/Placeholder was on 213 layers in Mondai's file. Only 2 of them were placeholders.
Body: The rest were times, dates and inactive labels. On a screen it's obvious what that grey is for, but an agent only sees the name. I renamed it Text/Meta. I also took the raw shades out of the colour picker. They had filled about three quarters of the list, and no layer changed colour when they went. Now the picker only has the named colours. Components had the same problem. At the first audit, 4 of the library's 94 had a line saying what they were for. Now 105 of 106 do.
Pressure: none
Image: The colour picker as a builder sees it, names only, with Text/Meta selected, beside the times and dates it colours on a real screen.

### Components
Eyebrow: Components
Headline: Agents marked 51 parts of one redesign as needing new library work, and 44 of them needed none.
Body: Most were library parts placed together. One was a past mentor's quote beside a thin line, which agents had marked as a new component on three screens. The rest were parts the library already had, or things the screen didn't need. What sorts them is whether anyone clicks it, opens it or drags it, and that question is in the file now so agents ask it too. Nobody does any of that to a quote, so it stays text and a line. A list row gets clicked, so it needs hover and pressed states and a library component from the first screen it appears on. The seven that were real work came to me: six missing states on existing parts and one possible new part.
Pressure: none
Image: The quote block as agents marked it, a new component, beside the same block taken apart into a text style and a line, with a clickable list row and its hover and pressed states next to it.

### Checks and review
Eyebrow: Checks and review
Headline: Scripts read every screen before I do.
Body: They look for things like text with no style, spacing off the scale or two primary buttons on one screen. An earlier feature, built before the checks ran on every change, went to developers with 596 of those faults across its 99 screens. Studio went with none. By then every change an agent made had to pass the checks before it went in. That zero only counts what the scripts know to look for, and my review didn't get lighter: Studio's last round had 21 asks, the most of its five.
Pressure: one person's eye
Image: One check run on a real Studio screen with the fault it names, beside the faults each feature handed off: 596 on the earlier one, none on Studio.

### What's still open
Eyebrow: What's still open
Headline: Fresh agents rebuilding one of Mondai's screens from the library alone made no fewer mistakes the second time.
Body: I ran the test twice, five weeks apart. Each time, three fresh agents got the library and a saved copy of one existing screen to rebuild. The first round averaged about 31 mistakes. The second came to 35. Take out what came from a change to the library and a scoring script that misread an icon, and it was 31 again. Some things moved: every agent in the second round got the date tile right, and none had in the first. Every agent in both rounds missed the brightest text colour. Some of the library's own components still point at raw shades instead of colour names, and using the library outside Figma is still early. For now, every Mondai screen still comes to me, the mobile ones included.
Pressure: one person's eye, and a product that keeps growing
Image: The known screen beside one agent's build from the second round, with the date tile it got right and the text colour it missed marked.

## Asks covered

- **A7:** no line of his is quoted and his notes are not used as evidence. Every fact traces to `NUMBERS.md`, `ANSWERS.md`, his shipped pages or the Mondai decision log, archive, Studio README and component audit, with file and line in `plan-b.md`.
- **A8 and A9:** "I" sits on what leading means (started, sorted, gave, picked, set, tried, built, wrote, reviewed, lined up, renamed, took out, took on, had agents rebuild, ran); the system is described in the present tense, what he did and what happened in the past tense, and no sentence mixes the two. No section records options weighed. AI is named plainly as the builder of screens, with no disclaimer.
- **A14:** problems are standing conditions inside the parts they shape: a product that keeps growing (Studio, and the last sentence of the page), a reader that did not exist before (The grid), one person's eye (Checks and review, still true in its last line, and What's still open). The foundation, Colour picker and Components open on a real thing instead.
- **A15:** no template. Headlines change shape (an "I" sentence with a count, a statement with a count, a moment on a named screen, a two sentence finding, a count with its finding in one sentence, a plain statement of what checks a screen, a finding with a number); eyebrows name real things and three sections carry no pressure.
- **A16:** every element stays in view: the point (the statement, the hero's stake and the zoom), Mondai's situation (hero), the craft and his eye (The foundation, The grid, Colour picker, Components), people and agents building (Studio, The grid, Checks and review), numbers with their starting points (N2, N9, N12, N17, N22, N30, N32 and the component audit) and what is unfinished (hero, What's still open).
- **Checkpoint 1 notes (C1, C2, C4):** Mondai's product is never described by its AI; the why is a startup that needed its own system and built it with agents that could now build in Figma; nothing says the team was short or slow, and timing appears once.
- **Not verified, or limited (CORE-2):** no claim of faster drawing or fewer review rounds (Review says his review did not shrink); the agent test is reported flat in the hero and with both counts in the last section; component wiring and reach past Figma are named as unfinished.
