# CS3 references: what he reacted to, the structures they offer and three seeds

1 Dec 2026. Written for the sessions that start CS3 over. It answers his question of 1 Dec: "What about all the analysis we did of the other case studies, though? Like, how is the information actually used?" The answer is the last section: three section sequences, each built from named references and fitted to CS3's material. Every section in those seeds names the reference move it takes, so the analysis is visibly in use.

Marks: his words are quoted exactly, typos kept (source: `../realign/QUOTES.json` and `../realign/CONTEXT.md`). Everything about a reference page is the author's own claim; none was checked independently. Where a page was reopened today the structure comes from the live page; where it was not, it comes from the study notes in `../research/examples/` and is marked. INFERENCE marks my own reading.

The short answer. The references fall into three families of structure: pages that walk a mechanism (Marques), pages that tell growth as a run of headed moments (Wise, IndiGo, CleverX) and pages built on decisions (CASSI, Musterhall, Gale). He named the first family and praised the second family's visuals. Nobody in the reference sets tells CS3's story: a system made by one designer from a brand kit so that a small team and AI agents can build a product from it. So CS3's structure has to be borrowed section by section, not copied from one page.

## The references he reacted to

Only two pages have a recorded reaction from him. Everything else in the reference sets (the 24 board pages, the 10 study pages, the three close passes and the 50 judged pages) was chosen and ranked by sessions. That matters: the sessions' rankings are not his taste.

### Nayara Marques, "A design system AI can build from" (24 Nov)

His words, in the order he said them:

> "Okay, so I think "A design system AI can build from" It's almost like obviously it's not perfect. There's things different for sure. But these are really, really, really, really, really, really good reference."

> "I almost wonder, too, like, like, look at your system, don't you think ours is like a little bit better? Is that horrible to say?"

> "I'm almost thinking this should actually be more of a scalability. We can talk about things like tokens, blah blah blah, right? But we can also like always do something later on. Like, if we want to give more of a detailed look at the design system as a whole or something like that, we can. But this one just makes me wonder if, like, because it doesn't show all that stuff in detail, talk more about like how this works and stuff."

> "Obviously, the team size is a big different issue, but also, I like the way it visually shows some of this stuff"

> "I think this is like really, really valuable structure for us to base our design system off of. And I think it'll save a lot of time. Or not our design system, our case study off of, and I think it'll save a lot of time"

What he took from it: the case study leads with scalability and how the system works. The full system tour can come later. The visuals do real work. His own system may be stronger. He named team size as the one big difference (she works alone). He did not ask for a test, a defect list or a fix story. The 28 Nov frame session turned "valuable structure" into "test leading", and he rejected the result on 30 Nov. See the Marques entry below for where the page really puts its test.

### Wise multi-brand design system, Ness Grixti (24 Nov)

> "Like, for instance, like the wise consumer one, that one's great visually. The prettiest visually by far. Like, I love how it shows things."

He said it while naming the weakness of the set: "One thing they don't do that well of, a couple of them do, but well of is like showing the visual side of things." Wise is the one he named as doing it. No other page has a recorded reaction.

### The sets as a whole

On 24 Nov he said what the references are for and where they fall short: "I often struggle to get it to understand the audience or the tone of voice or any of that kind of stuff, and I feel like these kind of references help with that quite a bit." He also said what he wanted done with them: "I want to really like focus in on what our case study has, what it doesn't have, what it needs, the flaws in it compared to what we're seeing in any of these examples."

On 21 Nov, before any reference existed: "you probably should be looking at case study tactics as well when you're thinking about this." On 23 Nov, when a colour section came back: "this is ridiculous i a going to have to give you some case study examples ors oemthing idk what this is". The references exist because the sessions kept missing the shape of a case study.

On 6 Nov, before the reference work, he drew the line that still holds: "ours is more focused on scalable, but of course, we want to talk about their designers as well." The record does not say which page he was reacting to, so I do not tie it to one.

## Structures on offer

Eleven pages are strong enough to read as structures. Seven get the full treatment. Four get a shorter one because one move each is worth taking. A list of smaller borrowed moves closes the section. Enterprise pages with adoption proofs across dozens of products (JPMorgan Chase, the Fortune 200 page) lend decision-telling only. CS3 cannot have their proof, and Mondai has not launched.

### Nayara Marques, "A design system AI can build from" (live page, read today)

**Sequence.** A role card (role: product designer and builder, alone; for: AI tools that build UI and the people who review them; what I did, as seven tags; a public kit). Eleven numbered chapters on a contents rail: the scenario in 2026; tokens, components and templates; contracts and rules; AI builds; checks; ships and new parts go to triage; testing it; for large teams; what I learned; what this case doesn't cover; where I applied it. A five step diagram sits near the top and each of chapters 2 to 6 is one step of it.

**Opens.** Under the title, two sentences: give an AI tool a component library and "it still guesses which component fits", and the framework adds what the library leaves out. Then the role card, which states scale in one word (alone) and names two readers before any story.

**Why the system was needed.** One short scenario chapter, no failure story. In 2026 more people contribute to a product with AI tools, so how does a product stay consistent when more people shape it? An AI draws a plausible table in seconds, and nothing in the library tells it which component fits, so screens drift and nobody sees it without opening the code. The problem is a lack, and it exists because the world changed. This is the answer to his note that "the problem exists also, even without the existence of something that is creating the problem."

**How it shows the system.** The five step diagram; a file tree of what an AI reads first; token and contract excerpts as small code blocks; one component contract shown whole. One small table for the test. Few photographs and many labelled excerpts.

**AI and scale.** The whole page is about AI as a reader. Scale appears twice: the role card says alone, and chapter 8 describes what changes for a large team and labels itself a plan she has not run.

**Ends.** What I learned (three short claims), what this case doesn't cover, where I applied it (four places, including her own site), then the next case. It ends on limits and reuse, not a recap.

**Where the test sits.** Chapter 7 of 11, as proof after the mechanism, one small table, followed by one plain line that the test is small. The 28 Nov sessions moved this chapter to the front and made it the spine. That is not her shape (INFERENCE, supported by `../realign/ANALYSIS.md` and the live chapter order).

**Carries over.** The role card with scale in one word and the readers named. A scenario opening that states the problem as a lack in the world. One chapter per working part, in the order a thing gets made. Code and rule excerpts as the visual language for how a system reads. A plan chapter labelled as a plan. A "what this case doesn't cover" section.

**Does not carry.** Her reader is someone adopting a framework, so she explains the kit; CS3's reader is deciding whether to trust him with a system. Her contracts and triage chapters are her framework's own parts, not CS3's. She is alone, so the team chapter has no CS3 equivalent. Her story has no brand kit and no origin, which CS3 has and she lacks. Her page is long (11 chapters) and he asked for short.

### Wise multi-brand design system, Ness Grixti (live page, read today; images judged from the study notes)

**Sequence.** An opening question ("How do you design a system that works seamlessly across multiple brands and multiple systems?"); the team card; The Challenge; A (brand) new product; Splitting the systems; Creating a global token strategy; A Wise System of Systems (primitives, type and spacing, colour, bringing it together); Library setup; The results. The study notes count about 70 images.

**Opens.** On a question the reader can hold, then a three person team card with roles. No numbers first.

**Why the system was needed.** Never as a defect. The system was built for one job (the logged-in consumer product). Then something new arrived: an editorial team that needed more expression, then a new brand for a banking partner product, and the team asked whether they could just duplicate the system. Each beat is a thing arriving that asked more of the system than it was built for. That is the "lack" type of problem and the "market moved" type in one chain.

**How it shows the system.** This is the page he called the prettiest. Diagrams of which brand pulls from which library; Figma variable panels with modes; one screen shown in each brand and theme side by side; library tiles with coloured book icons so the library map reads at a glance. The study notes say the token library had reached about 400 and could have passed 4,000 without early optimisation.

**AI and scale.** Scale is brand and system count. There is no AI on the page.

**Ends.** Three single words as results. The study notes call this the weakest part of a strong page.

**Carries over.** The short headed beats where each beat is a new demand arriving. The one screen shown in several contexts as a single image that proves the system holds. A library map that reads at a glance. A token count kept small as a scale proof.

**Does not carry.** The ending. The length. Its multi-brand and multi-team scale, which Mondai does not have. Its "the library breaks" beat, which is a repair beat; CS3 should keep the arrival beats and leave the breakage out.

### Ashu, "CleverX: Sixty pages, four engineers, one system." (live page, read today)

**Sequence.** A title that is a count; a card (role, ownership, status, year); Context with three starting tiles; then eight numbered chapters: why nobody had fixed it; brand before buttons; three phases, by blast radius; components are easy, rules are the work; the modal we had to split; getting four engineers to use it; checked while choosing, not audited after; what changed, and what I never measured.

**Opens.** On the count and the scale: "Sixty pages, four engineers, one system." The three tiles are starting facts, not results: 60 to 70 pages, 2 + 4 designers and engineers in total, 0 Figma files on arrival.

**Why the system was needed.** The pages worked and nobody owned how they looked. "Why nobody had fixed it" argues the lack was nobody's fault: the engineers shipped without a designer, so every local decision had nothing global to defer to. Three tiles and two paragraphs carry the whole problem.

**How it shows the system.** One sheet for colour, type and components; a button state matrix with a rule as caption ("Every combination drawn, not inferred. A state you didn't draw is a state an engineer invents."); every image on a tinted mat with a one sentence rule under it. The chapter headed "Components are easy. Rules are the work." is the model for a section that argues instead of naming a foundation.

**AI and scale.** No AI. Scale is a team of six and a product of 60 pages, and the page says outright where it stops: the sync "held because four engineers cared. It wouldn't have held at twelve."

**Ends.** Under "what changed, and what I never measured": the whole dashboard was built on it; it is still in production; "We never instrumented adoption." The ending is the strongest in the board.

**Carries over.** "Brand before buttons" is the nearest public match to CS3's origin: a brand kit first, a reason for each colour, then components. The three starting tiles as a compact problem statement. Captions that are rules. A phase chapter with its cost named. An ending that says what was never measured.

**Does not carry.** No AI, so it says nothing about agents as a reader. Its adoption mechanism (four engineers mirroring a library by hand) is not CS3's. Its modal chapter is a single repair story.

### Buzz Usborne, "Designing with AI" (Help Scout; live page, read today)

**Sequence.** A summary; a short opening on the field (early 2026, designers expected to move much faster without lowering quality); his role and conclusion; then An AI-First Design System with four parts: encoding design judgement; design systems for LLMs; tools for speed; proving it in production.

**Opens.** On the market: "In early-2026, AI entered the chat." The stake is the field's, not the company's.

**Why the system was needed.** The field moved. He then tests his mature 2018 system against an LLM and reports "Yet whenever an LLM was asked to use the system, it failed. Hard." The cause, stated once: the libraries were organised for human discovery, not machine comprehension. This is the only page that opens with where the market is and then shows what that did to a system.

**How it shows the system.** A triptych of documents, documentation pages with a person cursor and an agent cursor side by side, agent built screens and shipped screens (from the board and study notes).

**AI and scale.** The system is rebuilt for two readers, with Figma and React in parity. Scale is the whole company: designers coding and shipping to production. The principle that organises his process is useful: move fastest where decisions are cheap to reverse.

**Ends.** On proof in production: every designer ships one change, and he went first. The outcome is described in words, with no numbers.

**Carries over.** The market-first opening. The two readers drawn on one documentation page. The line that articulating how you design matters as much as documenting what you design. The "everyone ships one change" proof, which suits a system a small team builds from.

**Does not carry.** Fifteen years of product and a rebuilt mature system: CS3's system is new. His middle is a failure arc (the system failed LLMs, so he rebuilt it), which he has rejected as CS3's concept. No numbers.

### Felipe Levi, "Scaling with a design system" (CASSI; live page, read today)

**Sequence.** Title; one line that states the result; three big numbers (50% less delivery cycle time, 5 platforms, 3 months after 3 years of groundwork); Context; The real problem; My role; Key decisions (four cards, the first names the option rejected); Results.

**Opens.** On the answer and three numbers, then a context paragraph that reframes the whole idea: "Most organizations don't build a design system because they want one."

**Why the system was needed.** Two layers. The surface problem was maintenance overhead. "The real problem was that CASSI had no mechanism for design decisions to compound." Then the goal, restated: "Harmony's goal wasn't to standardize aesthetics. It was to make good decisions durable." This is the cleanest example in the set of stating a problem as an idea and not as a list of details, which is what he asked for on 1 Dec ("You don't write a story with details... you don't write the overall idea of what the story or paragraph section is").

**How it shows the system.** It barely does: two images in all, one docs screenshot and one colour shot. He asked for visuals, so this page is a structure to take and a visual language to leave.

**AI and scale.** No AI. Scale is five platforms and a team of up to nine.

**Ends.** Results repeat the three numbers and add that consistency is now structural, not a matter of designer discipline.

**Carries over.** The answer plus three numbers with baselines on the first screen. A problem section that says the surface problem and the real problem. A role section that separates what he brokered from what he built by hand. Key decisions with the option rejected.

**Does not carry.** Too few visuals. Enterprise scale. A decision grid of four equal cards.

### Erick Nolasco, "Musterhall" (live page headings read today; the rest from the study notes)

**Sequence.** Role and status line; an at a glance card (the problem, what I did, the key decision); the product in real component captures; the setup with scope counts; what the research showed; four calls that shaped it; what changed along the way; how the work gets done; what's next; the details (deep dives folded away).

**Opens.** With a card that puts the problem and the key decision ("Color has to mean something") on the first screen.

**Why the system was needed.** A small side venture needs two apps (web and Flutter) that share one set of tokens without drifting apart, and a product people can trust at a glance.

**How it shows the system.** Numbered plates on a dark mat, each one a rule with a short caption (a green split into identity and action; button tiers and states); a token table showing one value feeding both apps; real component captures in light and dark. Detail is folded so the page stays short.

**AI and scale.** One folded deep dive on how AI was used. Scale is small and honest: a venture still in testing, no adoption numbers, and the page says so.

**Ends.** What's next, and a place where the contrast gaps still failing are written down.

**Carries over.** The at a glance card. Four calls, each a headed decision. Plates with rule captions. Folded deep dives, which answer "the full tour can come later". The honest gap list.

**Does not carry.** No outcome numbers. The AI section is a note, not the argument.

### Ramesh Mandal, "Enterprise design system" (IndiGo; live page headings and opening read today)

**Sequence.** A hero with role and years; numbered chapters on a sticky rail: Ten products. Zero shared language.; The hidden cost of inconsistency; Auditing 10 products before writing a single component; The human side of systems adoption; Three years. Four phases. One living system.; What the system is made of; Infrastructure that compounded over time; What three years of systems work teaches you.

**Why the system was needed.** A count: "Buttons had 6 different visual treatments across products." Then a cost in sprint capacity. The problem section is about making the invisible cost visible by measuring it.

**How it shows the system.** Number tiles, a sticky rail as the map of the page, few images.

**Carries over.** Chapter headings that name the part in plain words. A chapter on the human side of adoption (why designers and developers resisted), which almost no other page writes and which fits CS3's note that designers and developers struggled to use the system well. Four phases told as a short sequence.

**Does not carry.** Enterprise scale, ten products and a 15 person team. Tile blocks that repeat figures.

### Shorter entries, one move each

**Julia Gale, "Baseline"** (live headings read today). A card with team, status and four numbers that are all things she made; decisions each as a question with an answer; an agent chapter with a layered rulebook, rules she set and "When something went wrong" as a table. Take: each decision phrased as a question, and the card of things made, not claimed.

**Melina Kukkasela, Visma** (notes only; the live page returned a block today). An "about this article" box, a one paragraph introduction with role and years, four feedback loops from fastest to slowest drawn as a ring, then a with and without test (18 runs) that she calls a direction and not a study, then what is still open. Take: the about box and the ring diagram as a way to draw loops, and her habit of printing what the numbers can carry under each chart.

**Christoph Hellmuth, "We taught the agents about Aurora. They weren't listening."** (live headings and opening read today). Headline that admits a failure, a four number strip, then a measure and fix sequence ending in What's left. It is an audit then fix arc, which CS3 has rejected, so do not copy the order. Take: the number strip, the small diagram for each fix, and the closing list.

**John Phamous, Vercel, "How our agents build on-brand pages with design.md"** (live headings read today). Opening on the need, a first comparison, three parts that make the system work, how guidance got into the file, measuring, how design.md stays current, build your own. Take: the three layers (a stylesheet for what, a written file for how and when, checks for what can be checked) as the clearest public model of a system written for two readers. The side by side with its controls stated in the caption.

### Smaller moves worth keeping

Andriy Yurchenko (live today): a fact strip under the title with what was tested, what was measured, author and date; a rules file and catalog rows shown as excerpts. The page ends on a paid offer, so do not copy the ending. Lars Erickson at WellSky (notes only): goal, hypothesis and result as three columns on the first screen, and the build chain written as arrows. Jakub Otcenas at Diorama (notes only): the prompt shown beside the screen it produced. Jasha Michele at Learnosity (board): the colour merge image, 50 greys to 9, a token decision shown as a process. Evan Yudistira's Flex (board): spacing tokens labelled on one real product card.

## Patterns across them

**What the strongest pages share.** They fall in this order of how often the signal shows up.

1. They open with the answer and the scale together: a count title (CleverX), a three number strip (CASSI), a role card that says alone (Marques) or an at a glance card (Musterhall). The reader knows who made it, how big it was and what it is before the first story.
2. They state the problem as a missing mechanism or a changed world, not as a defect list. Marques: nothing in the library answers which component fits. CASSI: no mechanism for decisions to compound. Usborne: the field moved. Wise: a new brand arrived and the system was built for one job. CleverX: nobody ever owned how it looked. Of the pages he reacted to, none starts on something broken.
3. They show the system as a mechanism, drawn once: a five step diagram, a chain of arrows, a library map, a person cursor beside an agent cursor. The picture shows how a thing gets made, not a specimen sheet.
4. Their captions are rules or findings, not labels (CleverX, Musterhall).
5. A decision appears with the option not taken (CASSI, Musterhall, Gale). Only about two in five of the 42 case studies in the earlier map do this, and it is the clearest split between a page that reads senior and one that reads like a tour.
6. A test or a number states its sample or its baseline and what it does not show, in the same breath (Marques, Kukkasela, Vercel).
7. They end on what was never measured, what is next or what this case does not cover (CleverX, Marques, Musterhall, Hellmuth). The strongest ones put it under a heading that says so.
8. They say the scale once and plainly, whether alone, a team of six or a lead with agents.

**What the weak pages do.**

- Name sections after foundations (Colors, Typography, Components), which turns the page into a tour (tactic t36 in `../REFERENCE-BOARD.md`).
- Print a bare percentage or a "from 0" with no method (t44).
- Run a gallery of components or platform screens after the argument is over (t41).
- Give twelve contributions equal weight, or give every section the same shape (t34, t48), such as identical four step decision cards.
- Draw an atomic design or double diamond diagram (t46).
- End on three single words (Wise) or a paid offer (Yurchenko).
- Open on a literary metaphor before the system appears.

**How they frame a problem, which answers his "at least three problems" ask.** The references show three kinds, and CS3 can use all three in one section.

- A lack inside the system or the team: nobody wrote it down, nobody owned it, nobody could read it (CleverX, Usborne, Marques).
- A demand that outgrew what the team could supply: a new brand, a new product, ten products (Wise, IndiGo, CASSI).
- A change in the field: AI entered the chat, more people contribute with AI tools (Usborne, Marques). The earlier research also holds a July 2026 census in which 20 of 21 public systems already offered a way for AI tools to read them. It is an ESTIMATE (it counts any such server) and shows where the market is, not why Mondai built.

None of these needs a defect, so none makes the case a rescue. This is the stance his 1 Dec notes ask for: the problem "can be the lack of something ... or a problem just exists because maybe this competitors are ahead of us".

**What the references say about headings.** `../REFERENCE-BOARD.md` ranks claim headings (t36) highest. His own notes say the headlines "are so random and don't feel like a case study." Both can hold. The pages he praised use plain part names as section headings (Marques: "Contracts and rules"; Musterhall: "Four calls that shaped it"; Wise: "Library setup") and put the claim in the one line under the title. So section labels name the part in plain words and the argument lives in the opening line and the captions. INFERENCE.

**What no reference gives CS3.**

- A system made by one designer from a brand kit, with a small team and agents as the readers. The nearest pairing is CleverX's origin (brand before buttons) with Marques's mechanism.
- A visual language that is both excellent and about how a system works. Wise is visual and has no AI; Marques has AI and is mostly excerpts; CASSI has structure and almost no images. CS3 has to design its own visuals.
- An outcome that is a result, not a test. Kukkasela and Hellmuth built their pages on a counted test, and Marques puts hers late as proof. CS3's test came back flat (about 35 mistakes a build against about 31). The references that do carry results (CASSI, IndiGo) use delivery numbers, which CS3 has (days per feature, faults handed off 596 to 0 with their baselines in `../NUMBERS.md`).

**Gap between the pages and what the sessions did.** The sessions kept taking the test from the references and making it the spine. In the page he praised for structure, the test is proof placed late, not the point.

## Three structure seeds for CS3

**The core idea, as I read it from his notes** (INFERENCE from items 1, 4 and 7 of `../restart/HIS-NOTES-1DEC.md` and his 6 Nov and 24 Nov words). CS3 is about a design system that lets a small team scale its design through AI, because people and agents build from the same written source. It began as a thin brand kit (a button, a palette, four brand images, two typefaces) and one designer made it. The case exists because of context: AI can now read a system and build from it, so a product team in that world has to make its design something AI can read and work from, not only something designers look up. It is a new thing made well and still developing. It is not a repair, and Mondai is the setting, never his positioning.

Each seed below is a sequence of section ideas, not an outline of details. Working labels are plain part names; final headlines come later. The "drawn from" line names the reference move each section takes.

### Seed 1: Walk the machine (mechanism first)

Spine: the page follows the order a screen gets made from the system, one working part per section, with the craft inside each part. Closest to Marques, which he named as the structure to base CS3 on. It is also the nearest to the thin 1 Dec outline already in `../restart/OUTLINE.md`, so it changes the least.

1. **Role card and opening.** What the system is, who builds from it (a small team and AI agents) and one real screen made from it, with the starting kit named in one line. Drawn from: Marques role card; Musterhall at a glance; CASSI answer first.
2. **Why it exists.** The context that made a system like this necessary: AI can now read and build, so the product's design had to be made readable to it. Three problems told as lacks and a demand that outgrew the team, with no defect story. Drawn from: Marques scenario chapter; CASSI surface problem against real problem; Usborne market opening.
3. **What it started from and what it had to be.** A brand kit, then one decision: write every rule for two readers, a person and an agent. Drawn from: CleverX brand before buttons; Vercel's two audiences.
4. **The system, shown whole.** Foundations and components as one visual spread with each rule as a caption. Colour by job, the grid, buttons, type. No token lecture. Drawn from: Musterhall plates; CleverX rule captions; Wise one screen across contexts.
5. **How a screen gets made.** One diagram: a person or an agent picks a part, reads what it is for and takes named values, and the screen reaches a developer with the same names. Drawn from: Marques five step diagram; WellSky arrows.
6. **What keeps builds on the system.** The checks that are proven on planted mistakes, shown by one real check naming the rule it enforces. Drawn from: Marques "when a check fails"; Vercel's three layers.
7. **What it delivers.** Days per feature and faults handed off, each number with its starting point printed beside it. Drawn from: Rakbank grid of "from" lines on `../REFERENCE-BOARD.md`; CASSI.
8. **Still being built, and what this does not cover.** Dated, short, updatable. Drawn from: CleverX "what I never measured"; Marques "what this case doesn't cover"; Hellmuth What's left.

Risk: reads like documentation if section 5 and 6 get long. The flat agent test result belongs in section 8 as one plain line, not as a section.

### Seed 2: Growth in moves (each section is something that arrived)

Spine: a short story told as a run of headed moments, where each moment is a new demand that asked more of the system than it was built for. No moment is a failure. Closest to Wise (the page he found the most beautiful), with IndiGo's human side of adoption and CleverX's phases with their costs.

1. **The system today.** One screen and one line on what it carries now, with the role card. Drawn from: Wise opening question; CleverX count title.
2. **What it started with.** The kit, in one line. Mondai's 2024 and 2025 history stays one line, since he kept the case on 2026 work. Drawn from: CleverX "zero Figma files on arrival".
3. **A system that carried his judgment.** From March the library existed and every screen was drawn from it: the grid, colour by job, the components. This is the new thing made well. Drawn from: Wise "system of systems"; Musterhall plates.
4. **The product asked for more than the hours.** Demand outgrew a small part time team; designers and developers struggled to use the system well. The problem section, framed as demand and lack. Drawn from: Wise "a (brand) new product"; IndiGo "the human side of systems adoption"; CASSI real problem.
5. **A second reader arrived.** AI could read the system and build from it, so the system was rewritten for two readers: descriptions on components, code names on variables, roles only in the pickers. Drawn from: Usborne "design systems for LLMs"; Marques "AI builds".
6. **What it carries now.** The system shown whole, with one screen in several contexts and the library map. Drawn from: Wise side by side and library tiles.
7. **What that made possible.** Days per feature, faults handed off, agent built screens, each with a baseline. Drawn from: CASSI numbers; IndiGo tiles.
8. **What comes next.** Dated and imperfect. Drawn from: CleverX ending; Musterhall what's next.

Risk: a chronological recital reads like a history of a library, and his own note is that his work "has always been creating new things", not "something was there and I changed it". Moments 4 and 5 must read as arrivals, not repairs. Wise's "the library breaks" beat stays out.

### Seed 3: The calls that shaped it (decisions first)

Spine: the page is built from four or five design calls, each stated as a question, an answer and the option not taken, with the system visible on a real screen inside each. The scale argument frames the page; the decisions carry it. Closest to CASSI and Musterhall, with Gale's question and answer form and Usborne's "move fastest where cheap to reverse". It suits his CS2 method ("I designed it this way because") and a senior reader, since a decision with an option not taken is the clearest senior signal in the research.

1. **Opening strip.** What it is, role and three numbers each with a baseline. Drawn from: CASSI strip; WellSky goal, hypothesis and result; Gale card of things made.
2. **The real problem.** The context stated as one idea, then the three problems underneath it: design had to scale through AI, and a system only its author could read could not. Drawn from: CASSI "the real problem"; Usborne.
3. **What the system had to be.** The standard it was held to: every rule readable by a person and an agent. Drawn from: Duffner's bar for the documentation in `../REFERENCE-BOARD.md` section 4; Marques card readers.
4. **Four calls.** Colour decided by job, not by shared hex. Layout fixed by values an agent can follow, not by guides. A component decided by interaction, not by repetition. Everything written for a reader who was never in the room. Each with the rejected option and one real screen. Drawn from: Musterhall four calls; Gale decisions as questions; CleverX rule captions.
5. **How people and agents build from it.** The one diagram of how a screen gets made. Drawn from: Marques; Usborne person and agent cursors.
6. **What keeps it true.** Checks proven before they count. Drawn from: Vercel narrowest place that can enforce a correction.
7. **What it delivered.** Short table, baselines printed. Drawn from: CASSI results; Gale.
8. **What I would change.** Trade-off, what I would improve, next. Drawn from: Valerie Lin's three label close on `../REFERENCE-BOARD.md`; CleverX.

Risk: four equal cards read as a list (t34, t48), and CASSI proves a decision page can be thin on images. Give each call a different weight and one real screen, or it fails his visual ask.

### Which one I would start with

Seed 1, with Seed 3's device inside its section 4: each plate states the option not taken. Reason: his own words on 24 Nov ("how this works", "visually shows") describe Seed 1, the Marques shape done as she does it with the test late, and the decision device adds the senior signal Seed 1 lacks. Seed 2 is the pick if he wants the page to feel like a story first; I would not choose it unprompted because the 2024 and 2025 history is out of scope and the arrival beats need careful wording to avoid reading as a repair. What would change my pick: his marking section 4 of Seed 1 as the thing he cares about most and asking for each call to carry a longer reasoning, which makes Seed 3 the spine.

## How this was read

Opened live on 1 Dec: Marques, CleverX, Usborne, Wise, CASSI, IndiGo, Musterhall (headings and top), Gale, Hellmuth, Yurchenko and Vercel (headings and opening). Read only from the study notes and board: Kukkasela (the page returned a block), WellSky, Diorama, JPMorgan, the Fortune 200 page, Learnosity, Flex, Duffner and Valerie Lin. All reactions of his are from `../realign/QUOTES.json` and `../realign/CONTEXT.md`. CS3's evidence for each seed section is in `../restart/STORY.md`, `../restart/PROBLEMS.md` and `../NUMBERS.md`; this file points to it and adds none.
