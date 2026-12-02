# His pattern: how his shipped case studies are built, and what CS3 takes from them

1 Dec 2026. Written for any session that writes the CS3 hero, outline or headlines. It reads the two case studies he has shipped as the model of how he writes: the Mondai framework page (`site/mondai/framework/index.html`, copy source `reference/cs2/review-2026-11-07/final-copy.md`) and Haven (`site/haven/index.html`, copy source `reference/haven/final-copy.md`). It also draws on `reference/cs2/HANDOFF.md`, `WORKING_LOOP.md`, `CS2_PROCESS.md`, `reasoning/` and `main:reports/cs3-process/RETROSPECTIVE.md`. It answers his 1 Dec note 6: "What about all the analysis we did of the other case studies, though? Like, how is the information actually used?" (`restart/HIS-NOTES-1DEC.md:8`). Companion to `CORE.md` (the idea) in this folder; this file holds the form.

Marks: CONFIRMED means read on the shipped page or in a named file. INFERENCE is my reading of the pattern and needs his eye. Word counts are mine, from the page text with nav, footer and image alt text removed.

## How his case studies are built

### The sequence of each page, as plain text

**Framework page** (about 1,900 words, 14 sections, Falling behind split into two blocks)

1. Hero. Title "Framework CS". Meta row: Role, Affiliate, Focus. One left line starting "Designed as". Two right paragraphs. Hero image.
2. Competitive analysis. A one sentence headline, then four numbered cards (01 Progress, 02 Calendar integration, 03 Home screen, 04 Timing). Each card names a reference product or group, gives one finding, then says what Mondai did because of it.
3. The foundation we built on. Defines the vocabulary once: Growth Journey, Pathways, Hierarchy (Action Items grouped into Focus Areas). One diagram of the five Pathways.
4. Growth Journey. The whole route as a page, and why its dates live there.
5. Pathway. One Pathway up close, with Focus Areas as a short subhead.
6. Action Hub. The weekly screen, built around one question.
7. Action Item. The page the AI fills.
8. Personalized timeline. Capacity and Effort, then a worked example with one named user.
9. Calendar setup. Two questions that shape the plan.
10. Schedule view. The same week as a schedule, with Rescheduling as a subhead.
11. Buffer flow. What happens when a user finishes early.
12. Falling behind, part one. The right rail: target, pace, ahead of target.
13. Falling behind, part two. Rollover, and why nobody has to decide anything while behind.
14. Start of week. Five versions of one screen, shown as a carousel marked "Template 1 of 5" and so on.
15. What's still open. The least settled rule and the two ways it could be wrong.
16. Link to the next case study ("Mondai: design system case study" and Haven), then the shared footer.

**Haven page** (about 1,300 words, 13 sections)

1. Hero. Title "Haven CS". Meta row: Scope, Affiliate, Focus. One left line starting "Designed as". Two right paragraphs.
2. The data. Two big number cards (35 percent, 40 percent), each with a plain sentence and a source line. Three outside links follow.
3. Demographic access. Why the real users could not be interviewed, who he interviewed instead (3 plus 3, 6 in total), then five numbered key insights.
4. Designing an MVP. Why two phases (identity, then community), with a timeline diagram.
5. Wireframes. The first wireframes in five images and the three things testing changed.
6. Usability testing. Six participants, three flows, four numbered insights. A line says each solution below is tagged with the insights that shaped it.
7. The Confidante program. The frame for everything that follows, in two roles.
8. Primary identity quiz. Headline, insight chips, one paragraph, icon row, phone.
9. Testing synthesis. The flow that changed, as a five step diagram.
10. Confidante profile.
11. Scheduling a chat.
12. Chat-based interactions.
13. Security features.
14. Where things stand. Five screens, each with one sentence, then "Identity was the first phase. Community is the next."
15. Link to the next case study ("Mondai: design system case study" and the framework page), then the footer.

Both pages link to a "Mondai: design system case study" card, so CS3's slot on the live site already exists and its name there is that title (CONFIRMED in both HTML files).

### The hero

The hero carries the whole context. There is no section called Context, Background or Problem on either page. The hero is a title, a three field meta row, one left line and two right paragraphs, with an image after it.

- **Title.** The project name plus "CS". It is a label, not a pitch. This is why "Design System CS", kept on 1 Dec (note 2), fits.
- **Meta row.** Role or Scope, Affiliate, Focus, each a few words. Mondai appears here as Affiliate and nowhere in the hero as his positioning. The framework page says Role "Founding designer".
- **Left line.** One sentence that starts "Designed as" and says what the thing is and who it is for, in plain words and as an asset: "Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech." Haven: "Designed as a way for LGBTQIA+ youth to gain access to affirming environments." Neither says "master", "case study" or the name of a method.
- **Right paragraph one: the situation and the stake.** What the product does in one clause, then the tension, stated as a consequence for a person. Framework: "a plan that expects a steady pace would leave them behind from week one." Haven: "The lack of affirming environments at home and in their communities is linked to a higher risk of suicide." This is where the problem lives. It is never labeled a problem.
- **Right paragraph two: where he enters and what he made.** Framework: "When I started on the MVP, the curriculum was a list in a fixed order, with calendar integration planned and nothing connecting them. I designed the weekly framework that turns it into weeks each user can finish." Then the boundary on results: "Mondai hasn't launched, so this case study shows the reasoning rather than results." Haven: the brief and the constraint, then what the constraint made him do ("so I designed it to stay hidden and to keep every chat by text").
- **Order inside the hero.** Who it is for, then what is hard about it, then what existed, then what I did, then what the page will and will not show. Each step is one or two sentences, so the hero is about 110 words on the right side.

### The context section

It is the first section after the hero and it is outside evidence, never his own work. Haven opens on "The data" (two sourced statistics). Framework opens on "Competitive analysis" (four reference products, each one finding and the decision it caused). Both do the same job: they show the reader that the stakes are real or that the field has already worked on part of the problem, before any screen of his appears. The framework page has no results, so it uses what other products found. Haven has the Trevor Project numbers.

The second section is the vocabulary or the method. Framework defines its terms once, with one diagram, in "The foundation we built on". Haven explains how it did research when the real users could not be asked ("Demographic access") and sets the scope ("Designing an MVP"). Only then do his own designs start. (INFERENCE: the rule underneath is that nothing of his is shown until the reader has the stakes and the words to read it.)

The ordering rule from `CS2_PROCESS.md`, kept in the shipped page: the whole framework is drawn once, where the story first needs it, and the writing carries the connection after that, so each section opens by joining to the one before it.

### How a section introduces its subject

Every section has a short eyebrow naming the topic and a headline that is a full sentence of about 15 to 30 words. The headline never opens with the eyebrow's words and a problem headline never contains the solution (`WORKING_LOOP.md`, "What a block needs"). Five forms recur:

- **What it is and what was unknown.** "Every Action Item is a piece of work the AI writes for one user, and when I designed its page the AI was still being built."
- **What it depends on.** "How many Action Items a user gets in a week depends on two things, and the user sets one of them."
- **A condition and its consequence.** "When an Action Item is still open on Saturday night, everything after it moves a little later."
- **A need.** "Users need to understand who the Confidante is before making a decision. They need to feel understood, represented and safe."
- **A situation that opens a choice.** "Finish the week's work early and the days that are left become room to catch up or to get further ahead."

The headline carries the section's idea. A reader who reads only the headlines can follow the page. The transition from one section to the next is never signposted: no "next we look at".

Order of sections. The framework page moves in the order a user meets the product, zooming in: the whole route, one Pathway, the week, one item. Then it moves to the mechanics (capacity, calendar, schedule), then to the edge states (finishing early, falling behind, the weekly check in), then to what is open. Haven moves in the order the design work happened: evidence, method, test, then each solution. (INFERENCE: both orders put the reader where the work was, never in the order of a feature list.)

### Paragraph length and voice

- Body paragraphs average about 29 words on the framework page and 21 on Haven, one to three sentences each. A section has one to five of them, each carrying one point.
- Only two paragraphs run long, 113 and 127 words: the Action Item body and the Rollover body. Both are chains of reasoning, where each sentence is the "because" of the one before. Length is allowed when it is a chain and not when it is a list.
- "I" is for his decisions ("I designed", "I kept", "I left it out"). Mondai and the product take the present tense ("Mondai only reads the calendar"). He does not use "we" for design choices.
- A decision paragraph says what was decided, what else was weighed and why that won, in his words: "Automatic moving was easy to build, and I left it out because a plan that rearranges itself gets confusing." "An exact number makes them count, where a range lets them promise more than they have."
- Plain spoken words: "It should read like a friend telling the user what the week is about before they look at their list." Sentence case. Named parts capitalized (Action Item, Pathway, Growth Journey). The reader is "the user", and one example user, Aisha, appears once.
- No quotes from people, no colleague names, no process story, no dashes, no Oxford commas. Writing for a stranger who has never seen Mondai (`WORKING_LOOP.md`).
- Credit is not the subject. He says "I designed" about what he designed and never narrates who built or inherited what (`CS2_PROCESS.md`, "Designed versus inherited is for accuracy, never the subject of copy").
- What he cut tells you the voice. On the built page he removed both sources lines, a number from Calendar setup and the 18,000 learners line (`HANDOFF.md`, `final-copy.md`). His text is lean and carries reasons, not credentials.

### How numbers and research are used

- **Framework page.** Almost no numbers. The ones that remain are product facts: five Pathways, ten kinds of containers, three weeks in a row, about half the hours. One worked example gives the reader a single user with 6 hours, 4 items, then 3 items. Research enters as one clause inside a decision, never as the point and never in an academic voice: "Studies find that tracking real progress against a goal makes reaching it more likely. So, like CareerFoundry, Mondai shows two dates side by side." Then the sources line was cut.
- **Haven.** Numbers are the evidence structure: two display statistics with a plain sentence and a source each, the interview counts (3 plus 3, 6), five key insights, six testers, three flows, four insights. Each solution section carries chips ("Interview insight 1", "Testing insight 4") that trace it back to a numbered finding.
- **Honesty about what he does not have.** Framework says so in the hero ("shows the reasoning rather than results") and ends on "What's still open", naming the least settled rule and how it fails in both directions: "It comes too early if most users who see it skip it and catch up anyway, and too late if users stop coming back before it ever shows." An unproven number is never presented as a result: the drafted test results for the ending were marked "Every number is an example until the tests run" and the live page still carries the open version (`final-copy.md`, `HANDOFF.md`).
- **Evidence marks.** Every claim traces to something in `reference/`; an unmarked number reads as invented (`CLAUDE.md`).
- **How he audits research.** He names the objective against himself, checks what a study actually measured and removes what does not apply (`reasoning/THROUGHLINES.md` section 4, `reasoning/design-system-and-voice.md` section 1). On the page that shows up as restraint: a finding appears only where it backs a decision he made.

### How images carry the argument

- One real screen per decision, placed beside the text that explains it. Text is short and sits next to its image; points with no image go with the text beside one (`WORKING_LOOP.md`). An interaction that is talked about is shown.
- The diagram appears once, where the claim is about structure (the five Pathways in "The foundation we built on"), not repeated in every section.
- A repeated container can carry a count: the Start of Week carousel is five images marked "Template 1 of 5" to "5 of 5", so the reader sees the range he designed.
- Haven uses images for process, not only for result: wireframes, a phase timeline, a five step flow and icons for the quiz areas, then a closing row of five screens with one sentence each.
- The images are his own screens or his own diagrams. Alt text names the screen and what it shows ("The Growth Journey page in Mondai, showing the whole route with its target, pace and progress.").

## How he writes a section

Three real sections, quoted exactly from his pages.

### 1. Action Item (framework page)

> Eyebrow: Action Item
>
> Every Action Item is a piece of work the AI writes for one user, and when I designed its page the AI was still being built.
>
> I couldn’t know yet how the AI would behave or what it would do well. The MVP scope was small too: the AI writes each Action Item as text, with no images or video, and nobody types anything into the page. So the page is built from ten kinds of plain text containers, like a short intro, a set of steps or a list of links, that the AI fills however the content needs, and I kept the structure loose in case it couldn’t use all of it at first. That keeps the page simple for the MVP and leaves me room to grow it into something richer once the AI is ready.

What makes it work. The headline defines the subject and states the unknown in one sentence. The body opens on the limit ("I couldn't know yet"), gives the scope, states the decision (ten plain containers the AI fills) and ends on what the decision buys. It names no tool and no method. It is the nearest thing on any of his pages to CS3's own subject: designing a structure for an AI to fill, under uncertainty about what the AI can do, and keeping it loose on purpose. CS3 should read this section before drafting anything about AI.

### 2. Falling behind, part two: Rollover (framework page)

> Eyebrow: Falling behind
>
> When an Action Item is still open on Saturday night, everything after it moves a little later.
>
> A week that comes up short can feel like failing, and that feeling makes users less likely to keep going. So nobody has to decide what to do with it while they’re already behind: an unfinished Action Item moves into the next week on its own. Asking users to choose at that moment, with the math on screen, makes it feel like a gate instead of a guide. The Rollover takes up some of the next week’s capacity, so some of that week’s Action Items move to the week after, and the ones behind them move along too. That is why the pace date moves later, and since the journey pace is the last Pathway’s pace, the journey moves with it. The target stays where it was.

What makes it work. The headline is a condition and its consequence. The body is a chain: a human cost, the decision that answers it, the alternative weighed and why it lost ("a gate instead of a guide"), then the mechanical effect in order, ending on the one thing that does not change. Every sentence either gives a reason or follows from the one before. There is no research cited and none is needed, because the reasoning carries itself. This is the pattern for a judgment call: cost, decision, rejected option, consequence.

### 3. Security features (Haven)

> Eyebrow: Security features
>
> Privacy is a condition for access. Users need safeguards that protect the app before, during and after a conversation.
>
> Interview insight 5, Testing insight 3
>
> Interviews showed that discovery by guardians or peers could stop someone from using Haven at all, and testing showed the early concepts did not communicate enough protection. The final setup disguises the app icon, hides Haven in the app switcher, keeps notifications off until the user turns them on and adds a security PIN with Face ID. Privacy is visible when users need it, not buried in a later settings screen.

What makes it work. The headline states a principle and a need in two short sentences. The chips trace the section to two numbered findings. The body does three things in three sentences: what the evidence showed, what the design now does, what principle that serves. It is the one place on either page where a solution is listed, and it is a list inside a sentence, set in service of the principle, not a feature inventory. This is the pattern for a solution tied to a problem, and the nearest model for CS3's "this part of the system answers that problem".

## What CS3 must copy and what it must change

CS3 is a system, not a product feature, and its point is AI scalability (`CORE.md`, his 1 Dec line: "we're trying to build an AI responsive AI scalable solution that is like the point of the main points"). The pages above are screens told in the order a user meets them. CS3 has no user journey to walk, so the form has to change while the voice stays.

### Copy

1. **The hero shape.** Title "Design System CS", the three field meta row, one "Designed as" line, two right paragraphs. Paragraph one carries Mondai's situation and the stake. Paragraph two carries where he came in (almost nothing: a CTA button, a palette, four brand images and two fonts, per `CORE.md`), what he made and a line saying what the page shows. Role, Affiliate and Focus fields as on the framework page. His 1 Dec complaint that "the design system master case study header ... makes no sense" is met by the "Designed as" line being plain words for what it is and who it serves, with no "master" and no method name.
2. **Problems live in the hero and in headlines, as consequences.** Neither page has a Problem section. He asked on 1 Dec for at least three problems and said a problem can be a lack ("The problem exists also, even without the existence of something that is creating the problem"). The pattern puts the stake in hero paragraph one as one consequence sentence and then makes each section headline a need or condition. His own container for several items is the numbered card from "Competitive analysis": a label, the evidence, then what it caused. That container fits three lacks as well as it fits four reference products.
3. **A context section made of outside evidence, before any of his work.** Framework has four reference products, Haven has two statistics. CS3's first section after the hero should likewise be about Mondai's situation and the field (adapting to what AI now does), with no part of the system shown yet. Sessions so far began with the system itself.
4. **Define the vocabulary once, with one diagram.** "The foundation we built on" is the model: name the parts, draw them once, and let later sections lean on that.
5. **Decision paragraphs in his voice.** Cost or tension, the decision, what was weighed, why it won, the consequence. "I" for decisions. Plain words. One to three sentences a paragraph, long only for a chain of reasoning.
6. **Headlines that tell the story alone,** as full sentences, that do not repeat the eyebrow and are not signposted. His 1 Dec note 1: "these headlines are so random and don't feel like a case study."
7. **Evidence chips from Haven.** Each part of the system carries tags to the problems it answers. This is the only existing way he traces an answer back to a numbered finding, and it is how the "at least three problems" are used rather than listed once and forgotten.
8. **An honest ending.** "What's still open" with the least settled thing and the two ways it could fail. It matches his 6 Nov wish for the case study to say plainly that the system is still imperfect and still being developed (`CORE.md`).
9. **A next case study card** with the same design as the other two pages.
10. **Length.** Framework is about 1,900 words and Haven about 1,300. His 6 Nov line "this case doesn't need to be massive" fits that range. (INFERENCE on the target; he has not given a number.)
11. **How it is written.** The whole page in order, one flow, then a tactics pass on the finished page where each change is one proposal he marks (text, source, the named move, why). That is the process he chose to repeat on Haven on 9 Nov, and the whole page in order on one review page is the format he praised on 20 Nov (`RETROSPECTIVE.md`). His own words were close to right; the rounds that went badly were the ones where sessions rewrote them. Edit toward his text, do not redraft.

### Change

1. **The order cannot be a user's route.** Framework zooms from route to item because a user travels that way. A system is met by builders and by AI. INFERENCE: CS3's sections follow what the system lets AI do, in the order that makes its scalability clear (what goes in, what AI reads, what comes out, what holds it steady), not the order of a component list. He said on 21 Nov that explaining tokens as if novel reads junior ("That's not a story. There's nothing unique about that") and on 24 Nov that the full system tour can come later. So parts appear only as answers to a problem, as Security features does in Haven, never as a tour.
2. **The stake is not a person's.** Both shipped heroes end their stake on a human consequence ("behind from week one", "a higher risk of suicide"). CS3's stake belongs to Mondai's design: a system that only a person can read cannot scale to what AI can build. It must still be one consequence sentence, in plain words. Mondai's pitch stays out: Mondai is the affiliate and the setting, never his positioning (`CLAUDE.md`).
3. **Numbers can carry weight here.** The framework page has none because Mondai has not launched. CS3 has real counts (components, variables, screens built), and on 6 Nov he asked for numbers to show how much was developed and how it improved. Use Haven's treatment: a display number, one plain sentence and a source in `reference/`. Marked CONFIRMED, ESTIMATE or ASSUMED; no unmarked figure. The library audit counts are the starting state only, never the reason (his 1 Dec note 4 rejected "agents drift" as the why).
4. **Images must show the system at work, not only the system.** Framework's images are real screens. For CS3 the screens are outputs, so the strongest images are screens built from the system and the system's own legible layer side by side. He asked for strong visuals in his 6 and 24 Nov notes. Layout stays out of scope until the idea is agreed (1 Dec note 1).
5. **No test and fix plot, no tokens lecture, no borrowed skeleton.** Neither shipped page has a loop of test, fix and retest. His rejections of 21 Nov, 28 Nov and 30 Nov (`CORE.md`) are consistent with that. The shipped pages explain decisions, not mechanisms. Where the framework page needs a mechanism it gives one sentence.
6. **Do not run the three version canvas loop on content.** It converged on layouts and heroes and stalled on blocks that depend on their neighbours (`RETROSPECTIVE.md`, "What went wrong" 1). CS3 round 1 repeated that failure and drew his sharpest words in the record. Offer three versions only where the options are real alternatives he can tell apart at a glance: a hero, an ending, a way to tell a result.
7. **Honesty about what is unproven needs a different sentence.** The framework page says "Mondai hasn't launched, so this case study shows the reasoning rather than results". CS3 has some results and some gaps. The hero's last line must say which. He allowed generous framing on 1 Dec ("you can make it sound better") and the evidence rule still holds for claims.

### Three structure shapes, drawn from his two pages

He asked for several ideas of structure, not one outline (note 9). These are the three his own pages support, at idea level and without section detail. Reference studies from other designers are handled elsewhere.

- **Shape A, the framework shape.** Hero, outside evidence, the vocabulary drawn once, the parts in the order they are met, the mechanics, the edge states, what is open. Strength: his voice is proven in it. Weakness for CS3: no built in way to show which problem each part answers.
- **Shape B, the Haven shape.** Hero, the data, the method, the numbered findings, each solution tagged to the findings it answers, where things stand. Strength: the trace from problem to answer. Weakness: Haven's middle is a research and test arc, which CS3 does not have and he has rejected as a plot.
- **Shape C, the two joined (recommended).** The hero carries the situation and the stake. The context section is three numbered cards in the Competitive analysis container, one lack per card. The vocabulary is drawn once. The parts follow, each with Haven's problem tags and a decision paragraph in the Rollover pattern. The ending is "What's still open" and the next case study card. It takes the voice and honesty of the framework page and the one traceable structure Haven has, and it answers note 6 directly: the information from his shipped pages is used as the container for problems, the tag for answers, the voice for decisions and the ending for honesty. What would change the pick: if he wants the problems to sit in the hero only, Shape A is enough.

### Open points for him, one line each

- Role field: the framework page says "Founding designer". The CS3 record says "lead designer". Recommend "Founding designer" so both pages read as one person at one company, unless he says otherwise.
- Whether CS3 gets a closing summary row of screens like Haven's "Where things stand", or ends on "What's still open" alone as the framework page does. Recommend ending on "What's still open", because it carries his imperfect-and-developing line.
