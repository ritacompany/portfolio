# Structure A: the system told by what each layer holds

## The idea of this structure

The page follows where the system keeps its judgment: in a name, in a reason written beside a rule, in a check on the design file and in his review. It suits the core because a system written for a reader that interprets is exactly a system that has to decide what each of those layers carries, and the judgment shows in that split and in where a correction goes when one layer is not enough. The page moves from Mondai's situation to the new reader, draws the four layers once, gives each layer a part, three of them entering on the condition they answer, then shows the system at work and ends where it stops.

## Built from

- **Vercel, design.md (REFERENCES, shorter entries):** the system split into what each layer holds (a stylesheet, a written file, checks). This is the spine.
- **Nayara Marques (REFERENCES):** contracts and rules as one chapter and checks as another, the opening scenario as a lack in the world and a closing chapter on what the case does not cover.
- **Salesforce, Coding agents and product design (NEW-REFERENCES 3):** judgment for the hard calls and linters for the rest, and teaching agents to find the why. Used for the reason and check parts.
- **Coinbase (NEW-REFERENCES 6):** opening on who the system's reader now is. Used for "A new reader".
- **Xinran Ma with Yan (NEW-REFERENCES 9):** one rule written down and then checked, as the small loop that carries the mechanism. Used for where a correction goes in "What comes to me".
- **CleverX (REFERENCES):** captions that are rules, and an ending on what was never measured.
- **Wise (REFERENCES):** one screen that shows the system hold. Used for the image in "In the sprints".
- **His page patterns (HIS-PATTERN):** the hero shape (title, three field meta row, a "Designed as" line, two paragraphs carrying the situation and where he came in); the Competitive analysis section as outside context before any of his work ("A new reader"); "The foundation we built on" as the vocabulary drawn once with one diagram ("Where judgment lives"); the Action Item section as the model for designing for an AI reader with restraint ("What a reason carries"); headlines as full sentences with the condition in the opening line; "What's still open" as the ending.
- **FRAMING Examples, "Where judgment lives on strong pages":** item 1 (rules with a consequence), item 2 (how the parts relate, the spine), item 3 (restraint: a name kept from saying too much, rules kept as defaults), item 4 (knowing where it stops).

## The page

### Hero
Title: Design System CS
Meta row: Role: Founding designer. Affiliate: Mondai. Focus: An AI scalable design system.
Statement: Designed as a system that AI agents can read and build Mondai's screens from.
Body: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own, so it built one with the resources it has. The agents that build from the system interpret what they find and can't ask what was meant. AI scalable means Mondai's design can grow as AI gets better at reading it, without the product's quality resting on who or what drew a screen.
I started from a button, a palette, four brand images and two typefaces. The system I built from them keeps its judgment in four places: its names, the reasons written beside its rules, checks on the design file and my review. This case study shows what each one holds and what the system already does for a small team. It is still being built.
Image: One finished Mondai screen with its four layers made visible on it: the job name on a colour, the written use on a component, a check passing on the file and one of his review comments.

### A new reader
Eyebrow: A new reader
Headline: AI can now build inside a design file, but the ways of handing it a design system were made for one kept in code.
Body: Mondai's system lives in Figma, where its designers work. A file like that is written for people who already know the product. They see a shade and know what it's for, or a gap and know why it's that size. An agent building a screen reads the same file without any of that, and it fills whatever the file leaves unsaid with a guess. There was room for the work and AI could now do it, so this was the time to write the system for that reader.
Pressure: a reader that did not exist before
Image: One Mondai component as a designer meets it in the library and as an agent reads it, the second showing only what the file actually says.

### Where judgment lives
Eyebrow: Where judgment lives
Headline: The system gives each kind of judgment to the layer that can hold it: a name, a written reason, a check or my review.
Body: Some judgment has to be there at the moment something is picked, so it goes in a name. Some needs interpreting, so it sits in a written reason beside the rule. Whatever has to hold on every screen goes in a check that runs on the file, and what only judgment can settle comes to me. None of them is the system on its own. The judgment is in how the work is split between them and in where a correction goes when one layer isn't enough.
Pressure: none
Image: The four layers drawn once around a single screen, each showing the kind of judgment it holds and the direction a correction travels between them.

### What a name carries
Eyebrow: What a name carries
Headline: Colours are named for the job they do and offered only as those jobs, since whoever picks one can't ask what a shade is for.
Body: A designer or an agent building a screen reaches for a selected state or a title, and the colour pickers show nothing else. Each component carries a plain line saying what it is for. A name is also kept from promising more than it can hold: spacing sits on one ladder named by its value, and a written guide says which step suits which job, so the name stays true when a job changes. The reader still can't ask, so the name is all it has at the moment it chooses.
Pressure: a reader that can't ask
Image: The same real sprint screen as the hero, with every colour on it labelled by its job and every component by its written use.

### What a reason carries
Eyebrow: What a reason carries
Headline: Every rule keeps its reason beside it, because a reader that interprets will meet screens the rule never pictured.
Body: Each rule is written in one place with what it protects and who approved it. That lets some rules stay defaults instead of laws. Buttons in a dialog usually fill the width, and a popover whose content calls for something else keeps its own rule. Without the reason, an agent can only follow a rule or break it; with it, the agent can tell which case it's in. The reasons describe the design rather than one tool's format, since the ways of handing a system to AI changed more than once during the year the system was built, and they will change again.
Pressure: a reader that interprets, in a field that keeps moving
Image: The same real sprint screen as the hero, with one of its rules shown as an agent reads it: the reason and the approval beside it, and where on the screen the rule holds.

### What a check holds
Eyebrow: What a check holds
Headline: More screens arrive than one person can study closely, so whatever has to hold on every screen is checked on the file.
Body: A written rule is advice an agent can miss, and an agent places things by numbers rather than by eye. So the parts of the standard a script can measure, like spacing off the ladder, text with no style or two primary buttons on one screen, are checked on the real file, and a change to the file isn't finished until its check is clean. A check's pass counts only once it has caught mistakes planted on purpose. Every screen still comes to me, with what a script can measure already settled.
Pressure: one person's eye
Image: The same real sprint screen as the hero with one check run on it: the rule it tests, the mistake planted to prove it and the clean result on that frame.

### What comes to me
Eyebrow: What comes to me
Headline: I set the standard every screen has to meet, and what only judgment can settle still comes to me.
Body: Every build ends in my review, and the rules agents follow change only with my approval. When I correct something, the correction moves to the layer that can hold it from then on: a clearer name for what a colour paints, a reason added to a rule, a check a script can run or a line kept for judgment. A correction left in a review comment fixes one screen, while one moved into a layer reaches every screen built after it. My review is the last layer, and the others exist so it gets spent on what they can't settle.
Pressure: none
Image: One of his review comments on the same real sprint screen as the hero, and what it became afterwards: the name, the rule or the check that now carries it.

### In the sprints
Eyebrow: In the sprints
Headline: Mondai designs one feature after another, and agents build each feature's screens from the same system the team uses.
Body: The system's rules were settled on real screens while features were being designed, from strategy through to developer handoff. Agents build those screens from the same parts and rules, and after my review they reach handoff already following the system. The product keeps growing, with a mobile version ahead, and the system is how its design grows with it using the resources Mondai has.
Pressure: a system of its own, built with what it had
Image: A screen from a recent sprint as an agent built it, with the names, reasons and checks it drew on and the strategy it came from.

### What's still open
Eyebrow: What's still open
Headline: In the agent test, mistakes didn't drop, so for now the checks and my review carry what the library can't yet carry alone.
Body: When the agent test was run a second time, fresh agents given only the library made about as many mistakes as on the first run, while screens from the later sprints, built with the checks and my review, reached handoff with none of the check's faults of their own. The library's own components aren't yet fully wired to the system, and its reach past the design file, into something other tools can read, is still being built. The tools keep changing, so the split between layers is meant to move. As AI gets better at interpreting, more of what comes to me today can be held by a reason, and the quality of a screen can rest less on who or what drew it.
Pressure: a field that keeps moving, and one person's eye
Image: The four layers again, each marked with what it holds today and what is still open in it.

## Asks covered

- **A7:** no line of his is quoted and his notes are not used as evidence. Every fact traces to NUMBERS, ANSWERS, his shipped pages or the Mondai records (see the HUMANIZER file's fact table). REFERENCES and HIS-PATTERN are used for reference moves and page patterns only.
- **A8:** no reasoning is traced to him alone. "I" sits only on leading verbs (started, built, set, correct, review, approve); the reasoning is stated as what the system is and holds, in the present tense.
- **A9:** judgment shows as the standard the system holds and in how its layers relate ("Where judgment lives", "What comes to me"), never as a list of options. AI is named as reader and builder throughout, with no disclaimer.
- **A14:** standing conditions enter in the opening lines of five of the eight parts after the hero ("A new reader", "What a name carries", "What a reason carries", "What a check holds", "In the sprints") and return in the ending; four of the six parts that carry one sit past the opening third. Each is still true at the end of its part.
- **A15:** no template. "Where judgment lives" and "What comes to me" open on a principle with no condition, the layer headlines do not share one shape ("What a check holds" opens on its condition), one condition (one person's eye) comes back twice, the parts carry different kinds of condition (a new reader, a moving field, a growing product, one person's review) and the ending leaves two open.
- **A16:** every element stays in view: the point (an AI scalable system) in the hero and ending; Mondai's situation in the hero, "A new reader" and "In the sprints"; the craft in the four layer parts; people and agents building in "In the sprints" and "What comes to me"; the numbers held back but placed (the agent test, the faults at handoff, checks proven on planted mistakes); the unfinished parts in "What's still open".
- **Checkpoint 1 notes:** Mondai's product is never described by its AI; the why is a startup building the system its product is expected to have with the resources it has; people are not the driver and nothing says the team was short or slow; timing appears once, as room for the work and AI able to do it.
