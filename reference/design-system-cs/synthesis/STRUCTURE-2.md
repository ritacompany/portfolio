# CS3 structure direction 2: his own pattern

1 Dec 2026. Draft for Chadwick to mark. Copy only, in page order. No layout, no numbers, no detail below the idea of each section.

## The idea of this direction

CS3 is told the way his framework case study is told: the hero carries Mondai's situation, a short context section of numbered cards names the problems, the foundation is drawn once, and then the parts of the system are walked one by one, each as a decision of his with its reasoning. The reason for the system is that Mondai is an AI product whose design had to become something AI can read, so that more can be built without everything passing through one designer.

## Built from

**His patterns (`HIS-PATTERN.md`), taken whole:** the hero with the "Designed as" line and two right paragraphs, where the stake lives and no section is called Problem; the numbered cards of "Competitive analysis", reused for the problems (three lacks and one pressure in the field, as `CORE.md` lists them); "The foundation we built on", where the vocabulary is drawn once; the Rollover paragraph (cost, decision, option weighed, consequence) for every part; the Action Item section as the model for designing a structure for an AI under uncertainty; "What's still open" as the ending; the next case study card. This is Shape C of that file, with the cards carrying the problems and each part answering one of them in its text.

**References, for moves only:** Marques (a scenario that states the problem as a lack in the world, and one section per working part); CleverX ("brand before buttons" for the origin, and a part argued as a rule, not named as a foundation); CASSI (the surface problem against the real problem); Atlassian and BILL (the problem as knowledge in the wrong form for AI); Xinran Ma (scale as a small team gaining capability without more people); Salesforce (headings that carry a claim); 1Password (why start with the design system, and an honest close); Wise (one finished screen shown in context).

**Why this mix:** his note 6 asks how the analysis is actually used. Here it shapes the problem cards and the part-by-part walk, while his own page shape sets the order and the voice. The test and fix arc, a tokens lecture and a section named after a foundation are left out on purpose, as he rejected each.

**Flags:** the Role field says "Founding designer" to match the framework page; the record says "lead designer". The title stays "Design System CS" as he ruled; the hero text under it is the part to check against his complaint about the header. The fourth card leans on a market picture that is an ESTIMATE in `NUMBERS` terms and needs a claim check before it ships.

---

## The case study

### Hero

**Title:** Design System CS

**Meta row:** Role: Founding designer. Affiliate: Mondai. Focus: Design system, AI scalable design.

**Designed as** a design system that people and AI can both read and build Mondai from.

Mondai's AI writes each user a curriculum for the career they choose, so the product already runs on what AI can do. AI can now also read a design and build from it, and a design only a person can read leaves that unused and limits how much Mondai can build.

I started from a button, a palette, four brand images and two typefaces, and built the rest into a system where every rule is written for two readers, a person and an AI. It is still being developed. This case study shows how it works and what it has made possible so far.

Image: One finished Mondai screen, large, with the system's colour and type visible in it.

### Why a system

**Eyebrow:** Why a system

**Headline:** Mondai is built around AI, and when AI became able to build screens as well as write for users, its design needed a form that AI could read.

Mondai's AI already writes for each user, so the product depends on what AI can do. That reach now includes interpreting a design and building from it, and a team that wants to use it has to give AI something it can read.

A design system is where that lives. Mondai needed one that scaled with AI, so more of the product could be built, by more hands and by AI, and still read as one product. Four lacks made the case.

Image: An AI building a screen in the design file beside the library it reads from, to show what AI can already do.

### Card 01

**Eyebrow:** 01 Capacity

**Headline:** Mondai needed more design than a small team could draw by hand, on a timeline that left no room to draw all of it.

The product kept growing and the timeline stayed tight. If every screen had to be drawn by a person, one at a time, design would be the slowest part of building it, so it had to scale some other way.

Image: A single wide frame of many Mondai screens, to show the size of what had to be drawn.

### Card 02

**Eyebrow:** 02 Readability

**Headline:** AI could draw screens, but nothing Mondai had told it what a good Mondai screen is made of.

A brand kit gives an AI the colours and not the reasons. Without the reasons it guesses which part fits, and what it builds looks plausible and not quite Mondai. What was missing was a foundation written for a reader who was never in the room.

Image: An AI-built screen next to the same screen as it should look, with the gap marked.

### Card 03

**Eyebrow:** 03 Standard

**Headline:** My judgment about how Mondai should look lived in my own screens, and a team that grows needs it somewhere other builders can reach.

I decided most of what Mondai looks like by eye, one screen at a time. That works while I am the one drawing. It stops working once other designers and AI draw too, because they cannot ask me about every choice, so the standard had to be written into the system to travel.

Image: One of my screens with a few of my choices pointed out, each with a short note of the reason.

### Card 04

**Eyebrow:** 04 Field

**Headline:** Other design systems were already being made readable to AI, so a Mondai system left as it was would have started behind.

Other teams had begun giving their design systems to AI tools in a form the tools could read. That moved what a product design team is expected to be able to do. Mondai's system had to be ready for it too.

Image: A simple map of the field, with Mondai's system placed on it before and after it was made readable.

### The foundation

**Eyebrow:** The foundation

**Headline:** I made the system from a small brand kit and gave it one rule from the start: every part has to make sense to a person and to an AI.

What existed was a button, a palette, four brand images and two typefaces. I made everything else, and I wrote each part for two readers at once, a designer who has to choose and an AI that has to be told, with the reason attached.

The layers, from the rules at the bottom to a finished screen at the top, are drawn once here. Every section after this one leans on them.

Image: One diagram of the system's layers, with a person and an AI both reading from the same stack and a Mondai screen coming out of it.

### My rules

**Eyebrow:** My rules

**Headline:** Colour and layout follow rules I set by eye and kept, so whoever draws a screen ends up with something that looks like Mondai.

I gave each colour one job, so the one that marks action only ever marks action, and I fixed the grid so layouts land on the same lines every time. Letting each screen choose would have been quicker on the day. It is also how screens end up looking like different products, and it gives an AI no rule to follow.

Image: Two Mondai screens in the system, each with its colour and layout rules written beside it as short captions.

### Components

**Eyebrow:** Components

**Headline:** Every component says what it is for and when to use it, because a part with no stated job leaves whoever picks it guessing.

I wrote the use next to each component, so a designer or an AI picks by purpose and not by how a part looks. Where two parts did nearly the same job, I made them one component with two clear variants and wrote the case for each. Keeping them apart would have left a choice nobody could make without asking me.

Image: One component in its variants, with its written use beside it.

### Names

**Eyebrow:** Names

**Headline:** What a person or an AI can pick from are jobs, such as a text level or a surface, so the right choice is also the easy one.

Raw values stay out of sight and roles are what show up. Each role carries the same name in code, so what is drawn and what is built speak one language. I could have left every value on offer, and that would have handed the choosing back to whoever, or whatever, was building.

Image: A picker as a person or an AI sees it, showing roles only, next to the code names behind them.

### Writing for AI

**Eyebrow:** Writing for AI

**Headline:** The AI writes the Action Item pages itself, so I designed the text styles its words drop into and the page keeps its look whatever it writes.

I couldn't know what the AI would write on a given day, so I made type styles for kinds of content and left the wording to it. A fixed layout for each piece of content would have broken the first time the AI wrote something different.

Image: One Action Item page, with the text styles marked on it.

### Workspace

**Eyebrow:** Workspace

**Headline:** Designers and AI work inside the library itself, and the brochure site keeps a lighter system of its own.

I put the work in the same file as the system, so anything built there starts from the real parts. The marketing site shares the colour family and the fonts and little else, because a site that has to be more creative than the product should not carry its detailed rules.

Image: The design file with the library and the workspace side by side, and the brochure system shown apart from them.

### Checks

**Eyebrow:** Checks

**Headline:** A system only scales if what gets built from it stays on it, so I added checks that name the rule a screen broke.

A check runs after a change and says which rule was missed and where. I proved each one on planted mistakes before I trusted it, because a check that passes the wrong screen is worse than having none. The aim is that I review decisions and not faults.

Image: One check flagging one screen, with the rule it enforces named beside the fault.

### One screen

**Eyebrow:** How it works

**Headline:** Follow one screen from a request to a finished frame and the whole system shows up in order, whether a person or an AI is doing the picking.

A request comes in, the builder chooses parts by what they are for, takes named values from the roles on offer and ends with a frame in the design file that a developer can map to code. Only the builder changes. The steps and the names stay the same, so adding a builder does not mean changing the system.

Image: The steps as one diagram, with the same real screen shown at each step.

### What it delivers

**Eyebrow:** What it delivers

**Headline:** Built this way, screens reach review with fewer faults, and an AI can build them straight into the design file from the library.

That is the point of the system: more can be built, by more builders, without every screen passing through me. These are the first results and not the final ones, so each is shown with the place it started.

Image: A short row of results, each with its starting point printed beside it, and one screen an AI built in the design file.

### What's still open

**Eyebrow:** What's still open

**Headline:** The system is still being developed, and the least settled part is how much an AI can build from it without help.

Some components do not yet use every role they could, and some judgment calls that I make by eye are still ones an AI gets wrong. I keep both written down as open work. The full tour of the system can come later.

Image: A short dated list of what is open, set beside the system's layers with the unfinished parts marked.

### Next case study

Image: The shared next case study card, as on the other two pages.
