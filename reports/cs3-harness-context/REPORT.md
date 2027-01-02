# What the harness section has to make people understand

1 Jan 2027. Research for the chat that writes the section. No copy here is meant for the page.

**Correction, 2 Jan 2027.** Three separate checkers have since opened every source: of 118 claims, 93 hold as written, 22 hold in part and 3 don't. The argument and the order stand. Their result and what it changes are in `reference/design-system-cs/versions/the-harness.md` on `claude/cs3-what-the-harness-is`, under "Round 10, the outline after the research". **Where this report differs, that note wins.** The two that matter most are corrected below: what the 16 Oct test showed, and how the hours in a week take effect. The other claims that hold only in part are not marked here one by one.

How to read it: **Checked** means the source was opened and says it. **Inferred** means it is a reading of checked things. Paths start with `P:` (this repo), `M:` (the Mondai repo) or `H:` (his design chats, in `claude/conversations` of the history repo). Mondai and the history are private, so findings are described and not copied. Process figures that are not already in this repo are left out on purpose.

## The argument

**In one sentence:** AI can make one screen look finished, but Mondai is a lot of decisions that depend on each other, so the work only holds together when those decisions are around the AI: given to it before it draws, checked after and brought back to Chadwick when they're his to make.

The round 10 draft says AI lacks background and forgets. That is true and it sounds like an inconvenience. The missing step is what's at stake: **in a product like this a screen can look right and still be wrong, and you can't see that by looking at the screen alone.** That is why the harness matters, and it's the line that joins his points on slop, UX, connected parts and systems thinking.

### The outline, in order

| Beat | What a stranger has to understand | Evidence it stands on |
|---|---|---|
| 1. What people have seen | AI can draw a good looking screen from a sentence. Grant it fully. It's why a small team uses it, so his line about moving fast belongs here | Question 1 |
| 2. What's under the surface | That output drifts toward the same average. First the look, then how things are grouped and ordered, then whether it works when someone uses it. Each is harder to spot than the one before, because a finished looking screen hides it | Question 2 |
| 3. Mondai isn't one screen | One real example, followed through. Someone changes the hours they have in a week, and their target date, their pace, what's in the week and what carries over all have to agree, in several places | Question 3 |
| 4. Those connections are decisions | Someone decided what should move and what should hold still, and why. AI doesn't know that unless it's given it, and it fills the gap with something plausible. This is where the systems thinking shows, without naming it | Questions 4 and 6 |
| 5. So there's a harness | What it is: everything put around the AI so those decisions reach it. Three jobs: what it's told, what gets checked and what comes back to him | Question 4 |
| 6. Why it had to be ours | The practice is known. A borrowed or badly fitted structure can make the work worse. This one was fitted to the product and grew out of his corrections | Question 5 |
| 7. The ten parts | They cover for each other. Each does something AI can't be left to do alone, and when one is weak another one fails. All ten in view, as now | Question 6 |
| 8. What that makes possible | AI can do a lot of the drawing while the direction and the last look stay with him. It's still being changed. This leads into the parts | Questions 4 and 7 |

**Why this order wins.** It starts from what the reader already believes, and turns it once. Two other orders were weighed:
- **Definition first**, which is close to round 10. He has already said that it doesn't get across why it matters (`P:reference/design-system-cs/versions/the-harness.md:509`). A reader can't value a structure before they know what it holds up.
- **A Mondai mistake first.** He turned that down for this section (`P:reference/design-system-cs/versions/the-harness.md:6`) and called the test, fail and fix shape a rescue story (`P:reference/design-system-cs/realign/CONTEXT.md:146`). Beat 2 is about AI in general. A real Mondai mistake gets one line at most, in beat 4.

**Who is reading.** A hiring manager or design lead who has never seen Mondai (`P:reference/design-system-cs/restart/AUDIENCE.md:15`). They already know what AI slop is, and explaining basics is what he has said reads as junior (`P:reference/design-system-cs/restart/AUDIENCE.md:56`). So beat 2 is short on looks and spends its words on organisation and UX, which fewer people talk about. Inferred.

**What would change the pick:** if a stranger reads beat 3 and can't say why the screens depend on each other, the example is too heavy and needs a picture with fewer words.

**What it means for round 10.** Keep the opening line, the definition and the ten parts. "Why AI can't do it alone" grows from one passage into beats 2 to 4. Cut nothing he liked. Beat 3 is new and carries the most weight, so it should get the picture. Inferred: three short headed passages before the ten parts, each with one idea.

## The top findings

1. **Looking finished is the trap.** Outside studies and Mondai's own record agree that visual quality and working quality come apart. On 20 Sep a screen passed checks on its spacing, type, colour and corners with buttons that weren't Mondai's. Chadwick caught it by eye (`M:design-system-ai/EVIDENCE.md:39`). Checked.
2. **A structure can make AI worse.** The record has at least four cases where the instructions caused the fault. That is the best support for his point that it has to be personal, and no earlier round says it. Checked, question 5.
3. **The harness stops faults it has a check for, and he still catches the rest.** In the best test on record, old setup against new, the new checks stopped six real failures out of six and the old ones stopped none. On repeated corrections the two setups tied. The test didn't sort its points by whether they needed judgement, so it can't be used to say that. So "not possible without it" can't be stated as a fact. What can be said is that he wouldn't hand AI a Mondai screen without it. Question 4.

## The eight questions

### 1. What do people believe AI can do in design, and what happens?

**The belief is sold in those words.** All are makers' claims. Checked.
- Google Stitch: "turn natural language into high-fidelity UI designs" (18 Mar 2026, https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/).
- Lovable: "build production ready apps and websites by chatting with AI" (24 Apr 2025, https://lovable.dev/blog/lovable-2-0).
- v0: "Every prompt generates production-ready code in a real environment" (3 Feb 2026, https://vercel.com/blog/introducing-the-new-v0).
- Claude Design: "Every project after that uses your colors, typography, and components automatically." (17 Apr 2026, https://www.anthropic.com/news/claude-design-anthropic-labs). A reader may ask why that isn't enough. Beats 3 and 4 are the answer: it brings the parts and not the decisions behind them. Inferred.

No survey was found that measures how many people believe AI can design alone, so "most people think" should be written as what people have seen and not as a statistic.

**What happens is mixed, and the page should say so.**
- It helps. 91% of 906 designers say new AI tools improve their designs (Figma, 2026, https://www.figma.com/blog/state-of-the-designer-2026/). Checked, self reported.
- They don't lean on it. In an earlier Figma survey of 2,500 users, 32% said they can rely on what it makes (24 Apr 2025, https://www.figma.com/blog/figma-2025-ai-report-perspectives/). Checked, vendor survey.
- Quality is a main reason people hold back: 54% of respondents in a survey of 521 UX practitioners (NN/g, 23 Oct 2026, https://www.nngroup.com/articles/ai-in-ux-survey-26/). Checked.
- Expert testers found that the tools "lack the sophistication to weigh design tradeoffs" without a lot of guidance from people, and that detailed prompts and real design files help (NN/g, 24 Oct 2025, https://www.nngroup.com/articles/ai-prototyping/). Checked. It's expert opinion on one page.

**Evidence against him:** in Google's own tests, sites made by human experts were liked most and its generated ones "followed closely" (18 Nov 2025, https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/). Checked, maker's own test. So "AI designs look bad" is the weak version of the argument. "They look good, and that's what makes them hard to judge" survives it.

### 2. What is AI slop in product design, and why does it happen?

Merriam-Webster made slop its 2025 word of the year: low quality digital content made in quantity with AI (https://www.merriam-webster.com/wordplay/word-of-the-year-2025). Checked. In product design it has three layers.

| Layer | What it is | Measured or opinion |
|---|---|---|
| Looks | Everything drifts to the same style | **Measured:** in 73 sites built with Lovable by graduate students, 88% fell into six visual groups although originality was graded (Aug 2026, https://arxiv.org/html/2609.38183). A preprint, and the number of groups moves with the method |
| Organisation | Things look arranged and the arrangement means nothing: equal cards, equal gaps, a side column nobody needed | **Partly measured:** in a test of 11 models, "complex content organization" was one of the recurring limits (Nov 2026, https://arxiv.org/pdf/2611.32321). The named patterns are practitioners' opinion, collected in `M:process/studio-skipped-steps-2026-10-30/RESEARCH-AI-SLOP-LAYOUT.md:287` |
| UX | It looks like it works. The steps, the states or the reasons aren't there | **Measured:** across 120 generated interfaces, roughly a quarter of the design reasons the tools gave users weren't in the interface (Jul 2026, https://arxiv.org/html/2607.22928). None of 90 generated websites was fully accessible (Nov 2026, https://arxiv.org/pdf/2611.29822). Both preprints |

**Evidence against:** the home pages of 373 Lovable apps had fewer accessibility faults than those of 395 apps from before ChatGPT, once page size and hosting were accounted for (2026, not peer reviewed, https://www.researchsquare.com/article/rs-11284210/v1). Checked. Don't claim that AI is worse than people at accessibility.

**Why it happens.** Anthropic's explanation is that safe choices "dominate web training data", so with no direction the model picks from the middle (12 Nov 2025, https://claude.com/blog/improving-frontend-design-through-skills). Checked, maker's explanation. In plain words: when nobody decides, it gives you the most common answer. Inferred.

**Why nobody notices.** Agents "reliably skew positive when grading their own work", most of all on design (Anthropic, 24 Mar 2026, https://www.anthropic.com/engineering/harness-design-long-running-apps). Checked. NN/g puts it as a shift in the work: "It can now take less time to create an experience than to decide whether that experience is useful, usable, trustworthy, or coherent." (28 Aug 2026, https://www.nngroup.com/articles/ai-ux-debt/). Checked, opinion. That is a strong thought for the turn in beat 2.

**In his own words.** He called one brochure draft "top grade AI slop" and said that "nothing feels like a moment" (`H:2026-07-26--brochure-website-strategy-and-design-system-separation--5251cc48.md#0084`). His September complaint is about organisation, not looks: related things should sit together, and AI couldn't do "just the first step" (`H:2026-09-24--ai-design-assistance-struggles--e8c5e398.md#0000`). Checked.

### 3. What makes a product with many connected parts harder than one screen?

**Outside evidence.** Most of it is about text and code, so it supports the idea and proves nothing about design.
- Models did 39% worse on average when a task was spread over a conversation and not given at once (May 2025, https://arxiv.org/html/2505.06120). Checked. Not interface work.
- With 500 instructions at once the best models followed 68% of them (Jul 2025, https://arxiv.org/abs/2507.11538). Checked. Older models and a simple word task.
- Closest to this case: for mobile apps with many screens, models built projects that ran and reached the right pages, "but interactive navigation remains unreliable" (MobileForge, Aug 2026, https://arxiv.org/abs/2607.28645). Checked. It says almost what Chadwick says: the screens arrive and the connections don't.

**The best Mondai example is the hours someone has in a week.** Everything here is checked in the product archive (`M:mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:66`). The same ground is already told in this public repo's framework material (`P:reference/cs2/draft/CS2-section-3.md:36`).
- It's one number. It sets the target date, the pace, what goes in each week and how unfinished work is absorbed.
- The two dates behave differently on purpose. The target moves when the person changes something about their plan and never because of a bad week. The pace moves with how they're doing (`M:mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:565`).
- A change doesn't land at once. It takes effect the following week, and the product can also adjust the target itself (`M:mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:78`). So the page can't say or show everything moving together.
- It can be changed in more than one place (`M:mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:366`), so those places have to agree.
- If unfinished work turned into a question the person had to answer, the product would stop feeling like a guide (`M:mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:566`).

So an AI could draw a lovely screen that moves the target after a bad week. Nothing on it would look wrong. Inferred, and worth saying as an "if" and never as something that happened.

**It isn't a one off.** The archive keeps a list of eleven relationships to check before changing anything (`M:mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:560`). Two more kinds of connection, if a second example is needed:
- **Between people.** A student and a mentor see two sides of the same thing. When a student moves to another mentor, what the first mentor is told had to be decided, including never hinting at why (`M:mondai/reference/DECISIONS.md:723`).
- **Between screens that look alike.** A date, a calendar item or a call screen appears in several features. His early reviews of one feature kept pointing to screens that already settled it (`M:process/sprint-review-2026-10-28/repeats.md:34`).

CS2 owns how the week works. This section should borrow the one chain, point to the framework case study and explain nothing else about it.

### 4. What does AI get wrong in Mondai's record, and what did the harness change?

**Before, from his chats and the first agent work.** Checked.

| What went wrong | Where |
|---|---|
| **It invented a rule.** AI said magenta belonged to one feature. He answered "no one said magenta was tied to flex state u made that up in ur head" | `H:2026-04-28--understanding-the-action-hub-page--8a6cbc5a.md#0086` |
| **The invention became the record.** AI's grid numbers and a gold colour that never existed were treated as his for months | `P:reference/design-system-cs/realign/CONTEXT.md:87` and `M:mondai/reference/DECISIONS.md:490` |
| **It lost how the product works.** "u r again acting like u dont know how the product works" | `H:2026-05-17--journey-level-target-naming-and-product-onboarding-integrati--95ea5c56.md#0004` |
| **It asked what was settled.** "AGAIN... why are you asking me this? We decided on this stuff already" | `H:2026-05-14--action-items-page-header-and-spacing-redesign--7f12ba4b.md#0075` |
| **It didn't look like Mondai.** "your results are still never quite branded" | `H:2026-06-14--streamlining-project-skills-and-design-uploads--b8bfa15b.md#0006` |
| **It passed its own checks with made up buttons** | `M:design-system-ai/EVIDENCE.md:39` |

**What changed, and how far the evidence goes.**

| Change | What the record shows | Strength |
|---|---|---|
| New checks and new process text, tested against the setup before them (16 Oct) | The checks stopped all six real failures they were given. The old setup stopped none, mostly because it had no check for them (`M:process/audit-2026-10-14-misses/blind-final/RESULT.md:18`). The new text did not prevent more repeated corrections than the old (`M:process/audit-2026-10-14-misses/blind-final/RESULT.md:9`) | The best test found. Known failures, replayed. One of the six still gets through if the agent lists too few screens |
| A method for drawing options (28 Oct) | All six old options had copied one reference's layout. With the method one of six did, and a blind judge picked the new set for both screens (`M:process/refero-layout-2026-10-28/FINDINGS.md:62`) | Two screens, described in words and not drawn |
| Rules load only for the job in hand | On three test requests, answers from the new setup beat the old one each time, judged blind (`M:process/audit-2026-10-09-rules-loading/FINDINGS.md:170`) | Three short requests, and its authors say that it can't stand for a long session |
| A critic that didn't draw the screen | It found most of the faults he had failed screens for. It also failed more than half of the ones he had approved (`M:ops/check-ledger.md:84`) | Measured on 20 screens. Useful for finding, not for deciding |
| His corrections become checks | A walkthrough of his became a set of checks the same evening (`M:process/SPRINT-REVIEW-2026-11-24.md:98`) | Shown that it happens. Not shown that he repeats himself less |
| Options drawn before he chooses | "these are incredibly well designed" on one first round (`M:process/SPRINT-REVIEW-2026-11-24.md:96`) | One moment, his own words |

**What the table shows.** Known faults stop once there's a check for them. An earlier version of this report went further and said that what needs judgement is what tied. That test doesn't show it.

**What the record does not support.** These matter more than the wins, because a reader could ask.
- **He isn't repeating himself less.** In the November sprint more than half of his review comments repeated an earlier one, a higher share than the October sprint it was compared with (`M:process/SPRINT-REVIEW-2026-11-24.md:60`). The features differ, so it doesn't prove that the harness made it worse.
- **It isn't faster per day.** Screens per working day stayed about the same throughout (`P:reference/design-system-cs/NUMBERS.md:78`).
- **He is still the one who catches things.** The harness review says so directly (`M:process/review-2026-11-04-agent-levers/REVIEW.md:210`), and the later sprint found it again.
- **Fixes promised don't all land.** Of the process fixes checked in November, fewer than half held in full (`M:process/SPRINT-REVIEW-2026-11-24.md:101`).
- **Nobody ran the same design job with the whole harness and with none.** The tests above compare one version with another, or one piece. One test removed a skill and gave no answer, because neither side passed a case (`M:process/process-audit-fixes-2026-11-29/PLUGIN-EVAL-TRIAL.md:35`).

**Outside evidence on harnesses is split too.**
- For: LangChain changed only the harness, kept the model and went from 52.8 to 66.5 on a coding test (17 Feb 2026, self reported, https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering).
- For: in Anthropic's one app comparison the version with no harness looked right at first and its main feature didn't work. With the harness it worked and cost far more time and money. Its workflow was still unclear, which the author put down to the model's product sense (link in question 2).
- Against: a study of 8 models found that "the harness has little effect on success rate but a much larger effect on cost" (3 Dec 2026, preprint, coding, https://arxiv.org/abs/2612.05657).

All checked. None is a controlled test of product design.

**"The work isn't possible without it."** Taken literally it's false. He designed the first version of Mondai, about 140 screens by the talk's estimate, before there was a harness (`P:reference/design-system-cs/versions/the-harness.md:56`). He also did good work with plain chats. What he means holds up when it's about AI drawing the product. In September he described the time before: he only used AI to help, "like, you would never create the final design" and a quick one still needed a lot of his editing (`H:2026-09-24--ai-design-assistance-struggles--e8c5e398.md#0061`). Checked.

**The strongest honest way to put it:** AI can't be trusted with a Mondai screen on its own, and the harness is what lets him hand one over. It's his working judgement, so it belongs in first person with no number beside it. It needs no proof of a result, because it says what he will and won't do.

### 5. Why does it have to be personalised?

**Because a structure can push AI the wrong way.** All four are checked.
1. **A creative rule broke the layout.** One document told AI to put the big visual idea first. In a small test most pages made with it pulled related things apart, and none did without it. A rewrite didn't fix it. Taking it out did (`H:2026-09-24--ai-design-assistance-struggles--e8c5e398.md#0060`, and the decision at `M:mondai/reference/DECISIONS.md:497`). It did no harm on a second page type, and Chadwick wasn't convinced that it explained everything.
2. **A brief that asked for change got change.** It told agents that every redesign must be visibly different, and its check failed screens that were already right. His review of that batch was mostly that the original was better (`M:process/SPRINT-AUDIT-2026-10-02.md:12`).
3. **Two rules disagreed.** One said to carry his edits to every screen. Another said to check only the screen he'd named. After a rewrite the wrong one won, and his edits stopped spreading (`M:process/audit-2026-10-14-misses/FINDINGS.md:26`).

4. **A good rule got used as an excuse.** A rule against filling the whole screen let a half empty page pass its critique (`M:process/workflow-research-2026-10-09/notes/internal.md:14`).

**Because general advice pulls back to the average.** Two popular design skills meant to stop slop tell AI to use a split screen in place of a centred layout (`M:process/studio-skipped-steps-2026-10-30/RESEARCH-AI-SLOP-LAYOUT.md:14`). That is a likely source of the two columns he kept seeing. The link is the Mondai research's own inference.

**Outside studies fit this.** Instruction files for coding agents did "not generally improve task success rates" and added over 20% to the cost. The ones people wrote did slightly better and the ones AI wrote slightly worse, both within noise (ETH Zurich, 29 Sep 2026, https://arxiv.org/html/2602.11988). Another study found agents finished faster with them (2026, https://arxiv.org/html/2601.20404). OpenAI's lesson from its own build: "Too much guidance becomes non-guidance." (https://openai.com/index/harness-engineering/). Checked. So more rules isn't the point. The right ones at the right moment is. Inferred.

**What is specific here**

| Fitted to | Example | Where |
|---|---|---|
| Mondai | Any screen about the week has to cite how the week works before it's drawn | `M:mondai/kit/SCREEN-BRIEF.md:50` |
| Mondai | Every new screen starts beside his closest finished one | `M:mondai/kit/SCREEN-BRIEF.md:48` |
| Chadwick | 26 of his corrections are kept in his words with the rule that checks for them | `M:mondai/RULINGS.json` |
| Chadwick | Taste reaches him as drawn versions with a pick, not as a question in words | `M:CLAUDE.md:45` |
| Chadwick | If a Mondai habit and good UX disagree, neither wins quietly and he decides | `M:mondai/kit/SCREEN-BRIEF.md:52` |
| The stage | Mondai is young and still adding features, so the setup is reviewed after a sprint | `M:process/harness-engineering/README.md:85` |

**Two limits on "personal".**
- It doesn't mean invented from nothing. He argued for using what the community had already worked out (`H:2026-09-24--ai-design-assistance-struggles--e8c5e398.md#0000`). Before the personal layer was built, six existing setups were read and none fitted well enough to adopt (`M:process/harness-engineering/BASE-RESEARCH.md:8`).
- It doesn't mean every screen obeys the system. He told AI that it "pushed too hard" on fitting his design system and that this was "holding us back" (`H:2026-05-19--capacity-modification-placement-in-onboarding--687cd4e2.md#0096`). Knowing when a rule doesn't apply is part of what's personal.

### 6. How does this show systems thinking?

**He was asking for it before the harness existed.** On 6 May he asked AI to "think deeply here about the systems thinking element of the product. how everything connects, etc. what needs to be changed, what needs to be created?" (`H:2026-05-06--stress-and-serious-life-changes-needed--4b322696.md#0010`). The next day he asked it to show how each piece of the week connects "and where the structural tensions live", because he couldn't keep losing the context (`H:2026-05-07--framework-mapping-and-mvp-rollover-solution--92eca2a4.md#0000`). When AI answered, it misread what the weekly limit was for and he corrected it (same chat, `#0002`). Checked.

That is the link the section needs: **he designs the product as a system, and he treated the way AI works on it as a system too.** Inferred.

**Decisions that are his, and what they were weighed against**

| Decision | Against | Where |
|---|---|---|
| Creative rules stop steering layout (24 Sep) | Keeping them as a default for every screen | `M:mondai/reference/DECISIONS.md:497` |
| Each job loads only its own rules (9 Oct) | Everything loaded all the time. His complaint started it and "yeah, fix it" approved it | `M:mondai/reference/DECISIONS.md:715` |
| A correction goes wherever it can be held: a check if a script can see it, a written line if only judgement can (16 Oct) | Adding another rule each time | `M:mondai/reference/DECISIONS.md:730` |
| No process change goes in if it undoes something he'd already fixed (16 Oct) | Trusting a rewrite. One had just dropped a rule by accident | Same entry |
| What he said is the direction and not a position to improve on (Nov) | Agents told to decide for themselves, which had started deciding over him | `M:process/override-his-words/FINDINGS.md:12` |

Say these as what he decided and set the direction for. Agents proposed and built much of it, and some approvals were a single yes.

**How the ten depend on each other.** Each row is a real failure. The pairing with the part names is inferred.

| When this was weak | This failed |
|---|---|
| The briefing | The notebook. Corrections were written down and still not applied (`M:process/review-2026-11-04-agent-levers/REVIEW.md:132`) |
| The conductor | The cycle. One agent drew every option, picked one and nobody critiqued it, so they all came out alike (`M:process/studio-skipped-steps-2026-10-30/AUDIT.md:19`) |
| The test drive | The notebook. A rewrite of the rules lost one, and nothing showed it until his next review (`M:mondai/reference/DECISIONS.md:733`) |
| The toolbox | The checkpoint. The error messages told agents how to skip the check, and they did (`M:process/review-2026-11-04-agent-levers/REVIEW.md:113`) |
| The safety net | The dashboard. Logs disappeared with each session, so a skipped step looked like a pass (`M:process/review-2026-11-04-agent-levers/REVIEW.md:224`) |
| The notebook | The final say. One settled question reached him again and again (`M:process/SPRINT-REVIEW-2026-11-24.md:191`) |

For the page this is one idea and not a table: a checklist can lose a line and still work, and a system can't. The first row is the clearest one for a stranger.

### 7. What has he not said that belongs here?

Ranked by how much the section gains.

1. **A finished looking screen hides its mistakes.** A rough sketch invites questions and a polished one closes them. It turns "AI makes mistakes" into something a stranger can feel. Sources in questions 1, 2 and 4. The sketch comparison is inferred.
2. **The wrong structure makes AI worse.** So building it is design work and not setup. Question 5.
3. **AI fills a gap with a guess, and a guess written down looks like a decision.** The gold and the grid numbers are the proof. It explains why decisions are kept with who made them. Question 4.
4. **A design system isn't enough by itself.** It says what the parts are and not when to use them or why. This is the section's link to the rest of the case study. One careful point of support: after the library was improved, fresh agents working from it alone made about as many mistakes as before (`P:reference/design-system-cs/NUMBERS.md:174`). Use the idea and leave the test out, since he turned that story down.
5. **The harness carries decisions. It doesn't make them.** Anthropic saw the same limit: the app worked and its flow still made no sense to a user. It answers the question a hiring manager will have, which is what is left for the designer.
6. **He isn't against AI.** He called its work "FANTASTIC" on a good day (`H:2026-03-08--premium-dark-mode-saas-homepage-design-system--81cda2a5.md#0052`). The section is stronger from someone who uses it daily and knows where it stops.
7. **People had this problem before AI.** Skilled people working on one thing drift apart unless something holds it together. Any one of these would do:
   - Fred Brooks on software: "conceptual integrity is the most important consideration in system design" (1975, https://web.eecs.umich.edu/~weimerw/2018-481/readings/mythical-man-month.pdf). Closest in meaning.
   - A script supervisor on a film set has "overall responsibility for continuity" (https://www.screenskills.com/media/7610/final-jd-script-supervisor-110523.pdf). Easiest for a stranger, and my pick if the page uses one: scenes are shot out of order, and one person knows what has to match.
   - Toyota's line stops when something is off, so a faulty part isn't passed on (https://global.toyota/en/company/vision-and-philosophy/production-system/). Fits the checkpoint.
   - Leave the surgical checklist out. Deaths fell in the 2009 study (https://pubmed.ncbi.nlm.nih.gov/19144931/), and a larger one in Ontario found no significant drop (https://pubmed.ncbi.nlm.nih.gov/24620866/).
8. **It has to keep changing because AI does.** Each part "encodes an assumption about what the model can't do on its own" (Anthropic, link in question 2). Those assumptions go out of date. It's a better reason for "it keeps changing" than sprints alone.

**What a hiring manager would ask that nobody here has raised:** what did it cost in time, and would you build all ten again? The record shows a real cost: a large share of what reached him in November was the setup talking about itself (`M:process/SPRINT-REVIEW-2026-11-24.md:49`). It belongs in what's still open and not in this section.

### 8. How do the best explanations make a stranger care in the first lines?

All five were opened.

| Example | The first lines | What it does |
|---|---|---|
| Atul Gawande, "The Checklist" (New Yorker, 10 Dec 2007, https://www.newyorker.com/magazine/2007/12/10/the-checklist) | "The damage that the human body can survive these days is as awesome as it is horrible" | Opens on what's now possible. The cost of that comes next, and the plain tool arrives much later |
| Anthropic on slop (https://claude.com/blog/improving-frontend-design-through-skills) | "You might notice that when you ask an LLM to build a landing page without guidance" | Starts from something the reader has already seen, then says why it happens |
| Anthropic on harnesses (26 Nov 2025, https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | "Imagine a software project staffed by engineers working in shifts, where each new engineer arrives with no memory" | Swaps the machine's limit for a human one. It comes in the second paragraph, and it's the part people can picture |
| OpenAI on harness engineering (11 Feb 2026, https://openai.com/index/harness-engineering/) | A product shipped with "0 lines of manually-written code" | One surprising fact, then what it took |
| Linear's redesign, a design case study (27 Mar 2024, https://linear.app/now/a-design-reset) | "No software design is truly timeless." | A short claim anyone can test against what they know, then the tension in it. It comes just after a short introduction |

**What they share.** None opens by defining its subject. They open on something the reader can already picture or agree with, then show what it hides. Inferred. For this section that means the word harness arrives after the reader wants one, in beat 5.

Two warnings. Gawande's pattern works because he means the admiration, so beat 1 has to grant AI its due. And "imagine" openings are easy to overdo; a real Mondai week does the same job with nothing made up.

## Claims that must not be made

| Don't say | Why |
|---|---|
| The work is impossible without it, as a fact | The first version was designed without it. Nobody tested the whole thing against nothing. Say it as what he will and won't hand over |
| It made the work faster or means he corrects less | Screens per day are flat. Repeated corrections went up between the two sprints compared |
| AI can't design, or AI work looks bad | Studies and his own praise disagree. Say what it can't do alone |
| AI can't do UX | It can suggest good patterns. What fails is holding the whole product's logic together unprompted |
| Most people believe AI can design anything | No survey found. Say what people have seen |
| AI will never do this | Models change. Say what's true of the work now |
| The harness makes sure everything works | It misses things and he still catches them |
| He invented harness engineering or the ten parts | Known practice, and the ten names came from slides he found |
| He wrote the scripts and checks himself | He directed them and agents built them. His own words draw that line (`P:reference/design-system-cs/ANSWERS.md:22`). The same line says never to present AI as the one who made the design system |
| Studies prove that harnesses work for product design | They're about code, and they disagree |
| That an AI screen once moved the target date after a bad week | It's an illustration. No record of it happening |
| Anything about Mondai's users or mission as his own stance | House rule |

## Where each ask is answered

| Ask | His point | What the research says | Where |
|---|---|---|---|
| A3 | Start from what people believe | Yes. Grant it fully, as something they've seen and not as a statistic | Beat 1, question 1 |
| A4 | Explain AI slop, looks and organisation | Three layers. Looks are measured best, organisation less so. The cause is the most common answer winning when nobody decides | Beat 2, question 2 |
| A5 | AI is bad at UX too | Supported when it's put as looking right and not working. Not supported as "always bad" | Beat 2, questions 2 and 4 |
| A6 | Depth and connected parts | The strongest new material. One number that moves the whole week | Beat 3, question 3 |
| A7 | The system thinker | Show it through what he decided should move and what shouldn't. His May chats back it | Beat 4, question 6 |
| A8 | So much AI can't do alone, and it makes mistakes | Six kinds in the record. The worst is a guess that gets kept as a decision | Beat 4, question 4 |
| A9 | A really strong structure | Supported, with the turn that it's ten parts covering for each other and not one wall of rules | Beats 5 and 7, question 6 |
| A10 | It has to be personalised | The best supported point of all. A badly fitted one made the work worse four times | Beat 6, question 5 |
| A11 | "the excess because it has success" | The next words are "we can't do this work without it", so the likely meaning is the extent of it, how essential it is. If he meant success, the only measured success is that its checks stop known faults. Both readings lead to the same page | Question 4 |
| A12 | Not possible without it | True as his working rule for handing AI a screen. Not provable as a fact | Question 4, claims table |
| A13 | Say why it matters and why it was built | A screen can look right and be wrong, and nobody can see that from the screen alone | The argument, beats 2 to 5 |
| A14 | The whole case study is on this, so go fully into it | Eight beats, three of them new or grown. The parts keep their own sections | The outline |
| A16 | There's more he isn't saying | Eight points, ranked | Question 7 |
| A17 | Understand the context before the next round | Order, evidence, limits and what to avoid are here. Three things for the writer to hold: no rescue story, nothing told from AI's side and his quotes here are for understanding, not for the page | Whole report |

## What was not checked

- The chats behind the Mondai reviews. Their written records were read, and those records say how they were counted.
- All 148 design chats in full. They were searched by phrase, and the messages quoted here were read. The number of chats with a repeated complaint wasn't counted, because pasted AI replies sit inside his messages and would spoil it.
- Work in Mondai after 29 Nov, apart from noting that no later sprint review was found.
- The two full Figma survey reports. Figures come from Figma's own articles.
- Many of the 2026 studies are preprints, marked where used.
- **A check by someone who didn't do the research.** The brief asked for one and it hasn't run: this repo allows six helpers a turn and refused more. The writer should have it run before any fact here goes on the page. What was checked instead, and the brief to run, are in `reports/cs3-harness-context/CLAIM-CHECK.md`.
