# Wave 2 structures, in text (3 Dec)

The three structures as published to the canvas. Source files: wave2/structure-a.md, -b.md, -c.md.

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

# Structure B: the system told like his product pages, zooming in from a feature to a single rule

## The idea of this structure

The page is told the way his framework page tells a product: the hero carries Mondai's situation, the foundation is drawn once and then the page zooms in, from a feature to a screen to a part to a rule, the way that page moves from the whole Growth Journey down to one Action Item. The builder, a designer or an agent, is treated as the system's user, and the system is designed around the question an agent can't ask: what is this for? It suits the core because a system made for a reader that interprets is best shown at the moments that reader meets it, and each of those moments enters on a standing condition that is still true when the section ends. After the rule comes review, where a screen built from those parts meets the checks and his eye, and from there the page ends where his pages end, on the least settled part, followed by the shared next case study card.

## Built from

- **His page patterns (HIS-PATTERN, form only):** the hero shape (title, three field meta row, a "Designed as" line, a first paragraph with the situation and a consequence, a second with where he came in and what the page shows); "The foundation we built on" as the vocabulary drawn once with one diagram ("The foundation"); the framework page's zoom order, Growth Journey to Pathway to Action Hub to Action Item, as the spine ("A feature" to "A rule"); the Action Hub line "designed around one question for the user" as the device in "A screen"; the Action Item section's restraint (structure kept loose on purpose) in "A part" and "A rule"; reasons stated beside the design in the present tense, as in Schedule view; the falling behind part as the edge state, here a build that needs correcting ("Review"); "What's still open" naming the least settled part as the ending; the next case study card after it, as on both shipped pages. The four numbered context cards are not used.
- **Coinbase (NEW-REFERENCES 6):** opening on who the system's user now is. Used for "A screen", where the agent is the reader.
- **1Password (NEW-REFERENCES 2):** knowledge nobody had written down, made explicit for an agent, and an honest close. Used for "A screen" and the ending.
- **Salesforce (NEW-REFERENCES 3):** a rule an agent can't source is one it will break, and design knowledge kept apart from the tool that reads it. Used for "A rule".
- **Xinran Ma with Yan (NEW-REFERENCES 9):** one correction written down and then checked, as the small loop that carries the mechanism. Used for where a correction goes in "Review".
- **CleverX (REFERENCES):** captions that are rules, "Components are easy. Rules are the work." as the stance of "A rule" and an ending on what was never measured.
- **Wise (REFERENCES):** one screen that shows the system hold. Used for the images of "A feature" and "A screen".
- **Marques (REFERENCES):** AI named plainly as a builder and a closing section on what the case does not cover.
- **FRAMING Examples, "Where judgment lives on strong pages":** item 1 (rules with a consequence, "A screen" and "Review"), item 3 (restraint: spacing named by value with the step left to the job, rules kept as defaults), item 4 (knowing where it stops, the ending) and item 5 (the work itself, the sprint screens).

## The page

### Hero
Title: Design System CS
Meta row: Role: Founding designer. Affiliate: Mondai. Focus: An AI scalable design system.
Statement: Designed as one system for the designers and AI agents who build Mondai's screens.
Body: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own. It built one with the resources it has, at a time when there was room for the work and AI could build inside a design file. An agent building from a file written for designers fills the gaps with a guess.
When I started on the system, Mondai had a button, a palette, four brand images and two typefaces. I built the system from them with the builder as its user, whether that's a designer or an agent. I made it AI scalable: Mondai's design can grow as AI's ability grows, and the quality of a screen doesn't rest on who or what drew it. It's still being built, so this case study shows how it's made and what it already does for a small team, along with what it doesn't do yet.
Image: One Mondai screen an agent built, with the colour roles and component descriptions it drew on shown on it.

### The foundation
Eyebrow: The foundation
Headline: Designers and agents build Mondai's screens from the same design file, so every part of it says what it's for.
Body: What a designer would just know is written where an agent can read it. Colours are roles named for the job they do, components carry a line saying what they're for, spacing sits on one ladder with a guide to its steps and every rule keeps its reason beside it. Checks run on the file, and every build ends in my review.
Pressure: none
Image: The system drawn once: the colour roles, the spacing ladder, the described components, the rules with their reasons, the checks and the review, with a designer and an agent both building from it.

### A feature
Eyebrow: A feature
Headline: Mondai grows one feature at a time, with a mobile version ahead, and every feature's screens are built from the system.
Body: Each feature runs as a sprint, from strategy to developer handoff, and the system's rules were settled on real screens while those sprints ran. Agents build a feature's screens from it, and after my review they reach handoff already following it. Every new feature brings screens the system hasn't held before, and the mobile version will bring many more.
Pressure: a system of its own, built with what it had (a product that keeps growing)
Image: One recent feature's screens from strategy to handoff, each drawn from the same parts and roles.

### A screen
Eyebrow: A screen
Headline: An agent building a Mondai screen reads the file the way a new designer would, except it can't ask what anything means.
Body: I designed the system around the question an agent can't ask: what is this for? A file written for designers leaves that unsaid, because they already know the product. An agent fills the gaps with a guess, and it places things by numbers rather than by eye, so a grid kept only as a guide never gets used. In Mondai's system the grid is a rule, and a content frame's edge lands on a column. The agent still can't ask, so the answer has to be in the file before it starts.
Pressure: a reader that did not exist before
Image: The same screen as a designer sees it and as an agent reads it, with the grid showing and each content edge on a column.

### A part
Eyebrow: A part
Headline: What a builder can pick are jobs, like a title colour or a selected state, so the right choice is also the easy one.
Body: The colour pickers show roles only, each named for what it paints, and the raw values stay out of sight. Each component carries a line saying what it's for, so a part gets chosen by its purpose and not by how it looks. Spacing works the other way. It sits on one ladder named by value, the job decides the step and a written guide says which step suits which job.
Pressure: none
Image: A colour picker as a builder sees it, showing roles only, and one component with its written use beside it.

### A rule
Eyebrow: A rule
Headline: The ways of handing a system to AI kept changing, so each rule describes the design itself and keeps its reason beside it.
Body: A rule written for one tool's format dates with the tool. So each rule says what it decides, why and who approved it, all in one place. The reason also lets a rule stay a default. Buttons in a dialog usually fill the width, and a popover whose content calls for something else keeps its own rule. Given only the rule, an agent can follow it or break it, and the reason gives it something to judge by. The tools are still changing, which is why no rule is written for one of them.
Pressure: a field that keeps moving
Image: One rule as it is written, with its reason and approval, and two screens beside it: a dialog where the buttons fill and a popover that keeps its own rule.

### Review
Eyebrow: Review
Headline: Agents build more than one person can study closely, so what a script can test is checked before a screen reaches me.
Body: Checks run on the real design file for faults a script can find, like text with no style, spacing off the ladder or two primary buttons on one screen. A change to the file isn't finished until its check is clean, and a check's pass counts only once it has caught mistakes planted on purpose. What only judgment can settle still comes to me. When I correct something, the correction goes where it can hold from then on: a clearer name, a reason added to a rule, a new check or a line kept for review. Every screen still ends with me.
Pressure: one person's eye
Image: One check run on a real screen with the fault it names, and one of his review comments beside what it became afterwards.

### What's still open
Eyebrow: What's still open
Headline: The least settled part is what the library teaches an agent on its own, since fresh agents still make about as many mistakes.
Body: Agents given only the library made about as many mistakes when the test ran again as they did before, so for now the checks and my review do work the library can't yet do alone. Some of its own components aren't fully wired to the roles, and its reach past the design file, into something other tools can read, is still being built. As agents get better at interpreting, more of what comes to me today can sit in the system itself. Mondai's design can then grow with them, and the quality of a screen doesn't have to rest on who or what drew it.
Pressure: one person's eye, and a field that keeps moving
Image: The system's diagram from the foundation again, with what is still open marked on it: what the library carries alone, the component wiring and the reach past the design file.

## Asks covered

- **A7:** no line of his is quoted and his notes are not used as evidence. Every fact traces to NUMBERS, ANSWERS, his shipped pages or the Mondai records (fact table in `HUMANIZER-b.md`). REFERENCES and HIS-PATTERN are used for reference moves and page form only.
- **A8:** no reasoning is traced to him alone. "I" sits only on leading verbs (started, built, made, designed, correct, review); the reasoning is stated as what the system is and does, in the present tense.
- **A9:** judgment shows as the standard the system holds: rules with a consequence ("A screen", "Review"), restraint ("A part", spacing left to the job with a guide; "A rule", rules kept as defaults) and where it stops ("What's still open"). There is no list of options weighed. AI is named as reader and builder throughout, with no disclaimer.
- **A14:** standing conditions enter in the opening lines of five of the seven parts after the hero ("A feature", "A screen", "A rule", "Review", "What's still open"); four of them sit past the opening third. Each is still true at the end of its part ("Every new feature brings screens the system hasn't held before", "The agent still can't ask", "The tools are still changing", "Every screen still ends with me").
- **A15:** no template. Two parts open on a principle with no condition ("The foundation", "A part"), one condition (one person's eye) comes back in the ending, the conditions are of different kinds (a growing product, a new reader, one person's review, a moving field) and the zoom sets the order, not a slot per problem.
- **A16:** every element stays in view: the point, named as an AI scalable design system in the meta row, with what that means (Mondai's design grows as AI's ability grows and the quality of a screen does not rest on who or what drew it) in the hero's second paragraph and the last line of the ending, and the reader it is built for in "A screen"; Mondai's situation in the hero and "A feature"; the craft in "The foundation", "A part" and "A rule"; people and agents building in "A feature", "A screen" and "Review"; the numbers held back but placed (faults at handoff, checks proven on planted mistakes, the agent test); the unfinished parts in "What's still open".
- **Checkpoint 1 notes:** Mondai's product is never described by its AI; the why is a startup building the system its product is expected to have with the resources it has; people are not the driver and nothing says the team was short or slow; timing appears once, as room for the work and AI able to build in a design file.
- **JUDGE Direction 2 fixes:** the parts tour (rules, components, names, writing for AI, workspace, checks) is cut to four zoom steps plus review; the four numbered problem cards are gone and the conditions run through the parts; "AI product", the tight timeline and the people shortage are out of the why; eight blocks against the old sixteen.
- **JUDGE-2 fixes (structure B):** fix 1, the point named: meta row Focus "An AI scalable design system", one sentence in the hero's second paragraph on what AI scalable means and "What's still open" ending on the quality line (E1, E2, D8, D16, D17; APPROVED A2). Fix 2, "Review" moved after "A rule", so the zoom runs feature, screen, part, rule without a break and review leads into the ending. Fix 3, "fills the gaps with a guess" in the hero and "A screen", inside what DECISIONS 2 Oct and N17 show.

# Structure C: one screen walked along the path the system sets, from its first frame to developer handoff

## The idea of this structure

The page draws, once, the real path a Mondai screen takes from a feature's flows to developer handoff, then walks one screen down it: the library it is built from, the check on the file, the second agent beside his screens, his review and the handoff. Each point shows what the system holds there and where his eye comes in, so the craft is seen at work and never toured. It suits the core because an AI scalable system is one where a screen comes out as Mondai whether a designer or an agent drew it, and the path is where that is made true or not. It ends where the path still leans on him and on parts not yet built.

## Built from

- **Nayara Marques (REFERENCES):** the mechanism drawn once near the top and then taken one part per section in the order a thing gets made; checks placed late as part of the mechanism, never the spine; AI named plainly as a builder; a closing section on where the case stops. Not taken: her step count, her contracts and triage chapters and her explaining of a kit to adopters. The parts here are the points the Mondai record names (the library, the file check, the critic, his review, the close out and handoff), with no count laid over them.
- **BILL (NEW-REFERENCES 1):** one task walked end to end before any number arrives, with the limits printed beside the result. Used as the spine's discipline: one screen is followed, and what the system does and does not yet do arrives only at "At handoff" and "Still being built".
- **Coinbase (NEW-REFERENCES 6):** opening on who the system's user now is. Used in "From the library", where the agent is the reader.
- **Salesforce (NEW-REFERENCES 3):** judgment for the hard calls and linters for the rest. Used for how "On the file", "Beside my screens" and "In review" split the work.
- **Xinran Ma with Yan (NEW-REFERENCES 9):** one correction written down and then checked, the small loop that carries the mechanism. Used for where a correction goes in "In review".
- **1Password (NEW-REFERENCES 2):** an honest account of what an agent does with the system on its own, and an ending on what is still to change. Used for "Still being built".
- **CleverX (REFERENCES):** captions that state a rule, and an ending on what was never measured. Used for the image notes and the ending.
- **Wise (REFERENCES):** one screen that shows the system hold. Used for the image in "Beside my screens", a new frame set beside the shipped one it should match.
- **His page patterns (HIS-PATTERN):** the hero shape (title, three field meta row, a "Designed as" line, a first paragraph with the situation and its stake, a second with where he came in and what the page shows); "The foundation we built on" as the thing drawn once with one diagram ("One path"); the framework page's order, where the reader moves the way the product is met, turned here into the order a screen is made; the Action Item section's restraint, echoed in a critic that reads without editing and fails a screen for only a few kinds of fault ("Beside my screens"); Haven's five step flow diagram in Testing synthesis as the model for drawing the path; reasons beside the design in the present tense; "What's still open" as the ending, here "Still being built".
- **FRAMING Examples, "Where judgment lives on strong pages":** item 1, rules with a consequence ("From the library", "On the file"); item 2, how the parts relate, which is the path itself; item 3, restraint (a second agent that reads without editing and fails a screen for only a few kinds of fault); item 4, knowing where it stops ("Still being built"); item 5, the work itself, real frames at each point of the path.

## The page

### Hero
Title: Design System CS
Meta row: Role: Founding designer. Affiliate: Mondai. Focus: An AI scalable design system, from build to handoff.
Statement: Designed as one system that designers and AI agents follow to build Mondai's screens, from the first frame to handoff.
Body: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own, so it built one with the resources it has. It was the time to do it: there was room for the work, and AI could now build inside a design file. So a Mondai screen can be drawn by a designer or by an agent, and it has to look like Mondai either way.
I started from a button, a palette, four brand images and two typefaces. This case study follows one screen down the path the system sets, from its first frame to developer handoff, and shows what the system holds at each point and where my review comes in. It ends on what the system already does for a small team and what is still being built.
Image: One Mondai screen from a recent sprint as it reached handoff, with the check result and the review comment it passed through on the way.

### One path
Eyebrow: One path
Headline: Mondai keeps adding features, and every new screen takes the same path from a feature's flows to developer handoff.
Body: Each feature runs from strategy and flows to screens built in Figma, then to a handoff for developers. The system sets what happens in between, and agents build in the same file I edit in, from the same parts. The features keep arriving and each one's screens take this path, so it is drawn once here and then walked one screen at a time.
Pressure: a system of its own, built with what it had (a product that keeps growing)
Image: The path drawn once, from a feature's flows to developer handoff, with each point labelled by what the system holds there and by where an agent builds, where a check runs and where I review.

### From the library
Eyebrow: From the library
Headline: Designers and agents pick from one library, and since an agent can't ask what a part is for, every part says so.
Body: Colours are named for the job they do, so a builder reaches for a selected state rather than a shade. Each component carries a line saying what it is for, each rule keeps its reason beside it, so a builder can tell a default from a law, and spacing sits on one ladder, because an agent places things by numbers rather than by eye. Nothing is detached from the library, and the nearest shipped Mondai screen is read before drawing, so the result reads as Mondai. The agent still can't ask, and whatever the file leaves unsaid, it fills with a guess.
Pressure: a reader that did not exist before
Image: A screen being built in the file, with each colour showing its job name, each component its written use and each content edge sitting on a column.

### On the file
Eyebrow: On the file
Headline: No frame is finished while the file shows a fault a script finds, since more screens arrive than one person can study closely.
Body: A check runs on the real design file for what a script can measure, and a change to a frame ends only when that check comes back clean. A check's pass counts only once it has caught mistakes planted on purpose. There are still more screens than one reviewer can study closely, which is why the check runs before anyone looks.
Pressure: one person's eye
Image: One frame with the check's result on it: the faults it found during the build, each named by the rule it breaks, and the clean result the frame left with.

### Beside my screens
Eyebrow: Beside my screens
Headline: Before a screen comes to me, the path sets it beside the shipped Mondai screen it should match.
Body: A second agent reads the new frame next to that screen at the same zoom, and a frame that doesn't look like the product beside it counts as a fault. It reads without editing and fails a screen only for a few kinds of fault. The path is set so that anything real it finds is fixed before the screen reaches me.
Pressure: none
Image: A new frame at the same zoom as the shipped Mondai screen it was set beside, with the note the second agent left on it.

### In review
Eyebrow: In review
Headline: Every screen still ends in my review, and each correction I make moves to whatever can hold it for the screens after.
Body: I review in Figma, talking a screen through, selecting parts and editing them myself. Every correction is kept and replayed, so a later change to how the work runs can't quietly undo it, and the rules agents follow change only with my approval. My eye is still the last point on the path, and the points before it are there so it goes to what they can't settle.
Pressure: one person's eye
Image: One of my review comments on an agent's screen, and what it turned into afterwards: the gate, check or written line that carries it now.

### At handoff
Eyebrow: At handoff
Headline: Screens reach developers already following the system, and the next feature, with mobile ahead, starts down the same path.
Body: Before handoff, every screen is checked against its flows and my reviews, and it goes to developers with its marks and notes beside it. In the latest sprints, the check on the design file found nothing of the agents' own left to pass on. The product keeps growing one feature at a time, and the path is how Mondai's design grows with it on the resources it has.
Pressure: a system of its own, built with what it had (a product that keeps growing)
Image: A handoff from a recent sprint: the screens with their marks and notes, the panel to read before building and the clean check result beside them.

### Still being built
Eyebrow: Still being built
Headline: Given the library alone, a fresh agent makes about as many mistakes, so for now the whole path holds the standard.
Body: When the test was run again, fresh agents given only the library made about as many mistakes, while screens from the latest sprints, built with the check and my review, reached handoff with none of the check's faults of their own. Some components aren't fully wired yet, and the reach past the design file is still being built. The ways of handing a system to AI keep changing, so the reasons sit beside the rules and not in one tool's format. As AI gets better at reading a design, more of what reaches me can be held earlier, and a screen's quality can rest less on who or what drew it.
Pressure: a field that keeps moving, and one person's eye
Image: The path from the opening again, marked with what is still open at each point: what the library teaches on its own, the components not yet wired and the reach past the design file.

## Asks covered

- **A7:** no line of his is quoted and his notes are not used as evidence. Every fact traces to NUMBERS, ANSWERS, his shipped pages or the Mondai records; the source of each is in the fact table in `HUMANIZER-c.md`. REFERENCES, NEW-REFERENCES and HIS-PATTERN are used for reference moves and page form only.
- **A8:** no reasoning is traced to him alone. "I" sits only on leading verbs (started, build, edit, review, correct, approve); every reason is stated as what the path and the system do, in the present tense.
- **A9:** judgment shows as the standard the path holds, in rules with a consequence ("From the library", "On the file"), in how the points relate (the path itself, "One path"), in restraint (a second agent that reads without editing and fails a screen for only a few kinds of fault) and in where it stops ("Still being built"). There is no list of options weighed. AI is named as reader and builder at every point, with no disclaimer.
- **A14:** standing conditions open six of the seven parts after the hero ("One path", "From the library", "On the file", "In review", "At handoff", "Still being built"); four of them come after the first two parts. Each is still true at the end of its part: the features keep arriving, the agent still can't ask, there are still more screens than one reviewer can study, his eye is still the last point, the product keeps growing, the tools are still changing.
- **A15:** no template and no invented step count. The path has as many points as the Mondai record names. One part opens on what the path sets rather than a condition ("Beside my screens"), one condition (one person's eye) comes back three times in different forms, another (the growing product) frames the start and the handoff, and the headlines take different shapes: a condition and its consequence, a need, a rule, a sequence.
- **A16:** every element stays in view: the point (a screen comes out as Mondai whoever drew it, and the system can grow as AI does) in the hero, "One path" and the ending; Mondai's situation in the hero, "One path" and "At handoff"; the craft inside each point (colour by job, described components, spacing and placement in numbers, the nearest shipped screen read first, the check, the comparison with the shipped screen and the critic's limits); people and agents building at every point; the numbers held back but placed (faults at handoff, checks proven on planted mistakes, the agent test); the unfinished parts in "Still being built".
- **Checkpoint 1 notes:** Mondai's product is never described by its AI; the why is a startup building the design system its product is expected to have, with the resources it has; people are not the driver and nothing says the team was short or slow; timing appears once, as the time to do it, with room for the work and AI able to build in a design file.
- **JUDGE Direction 1 fixes:** the six step framework is gone and the parts are the record's own points of the path; the generic steps (inputs, foundations, parts) are gone, and the craft sits inside the points where a builder meets it; headlines no longer share one template; the "AI product", tight timeline and missing capacity framing of the old hero and why sections are out, as is the "every value named" claim the judge could not source.
- **JUDGE-2 fixes:** "Before a frame" is folded into "From the library" as one clause (the nearest shipped Mondai screen is read before drawing), with the references from other products, the copy pass and the written map cut, so the build process no longer takes three of the parts (A16); "Beside my screens" keeps only the comparison with the shipped screen, gives the critic's limits one clause and is stated as how the path is set, since close out ran before his review in 0 of 14 rounds; "Still being built" sets the agent test (N17) beside the clean handoffs (N9) and leaves the critic out, since its verdict was not yet a gate on 4 Nov (N16); every body is cut back to its idea, with the step lists (the critic's fail reasons, the kinds of fault the check finds, the gate, check and written line sort, the handoff panel) left for the words stage.
