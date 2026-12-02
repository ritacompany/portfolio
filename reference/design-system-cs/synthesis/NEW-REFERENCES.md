# New references for CS3: ten write ups not in the earlier study

1 Dec 2026. Fresh research for the sessions that start CS3 over. Brief: his notes of 1 Dec (`restart/HIS-NOTES-1DEC.md`), where he asks for the analysis of other case studies to be used for structure. Scope: published write ups from 2024 to 2026 about building or rebuilding a design system so AI agents or AI tools can build from it, or about scaling a small team with AI through a design system.

How this was checked. I read `research/examples/COMBINED.md` and `REFERENCE-BOARD.md` first and skipped every URL in them. Every page below was opened in this session with a fetch tool that returns an extracted reading of the page text. Section sequences, quotes and numbers are as that tool returned them from the live page. Treat the quotes as unchecked against the page source until a claim check runs. Every number is the author's own claim. Where a page does not state something (team size, method), I say so and do not fill it in.

Overlap flags. 1Password (entry 2) and the Atlassian CLI post are named in `research/CONTENT.md`, `research/EXAMPLES.md` and `research/claim-check.md`, but neither is in the two files I was told to skip. 1Password is included and flagged. The Atlassian CLI post is not used; entries 4 and 5 are two other Atlassian posts. The company "monday" in entry 7 is monday.com, a different company from Mondai, named only because his dictation spells Mondai as "Monday".

## The ten

### 1. BILL, "How we made our design system bilingual: one source of truth for humans and AI agents"

- URL: https://www.bill.com/engineering/how-we-made-our-design-system-bilingual
- Who wrote it: David Cai, UI Software Architect at BILL. 17 Aug 2026. Company engineering blog.
- Section sequence: intro (agents write code that looks right but misses the system); the original problem; the architectural insight; how the system works (Storybook pipeline, CLI, MCP server, skills, human interfaces, change propagation); one task, two tests, end to end; the lessons that shaped the design; evaluation and results; main takeaways (five numbered).
- Why the system was needed: the knowledge already existed but was built for people browsing, not for agents querying. In his words: "AI agents need the same knowledge in a shape they can query, in whatever environment they happen to run." The problem is a lack of the right form, not a broken system.
- AI and scale: "Agents turn docs directly into code, so doc quality sets code quality." Scale is the number of consumers: "Update once, and every consumer, human or agent, inherits it in the same release."
- Numbers and method as stated: four tasks, each run once without and once with the setup, same model (Claude Sonnet 4.6) and harness. Input tokens fell from 19M to 10.4M (45%); single prompt tasks fell 31 to 63%; generation time held at 5 minutes with the setup against 4 to 9 without. Quality was judged by the authors' own engineers. The author states the sample is small. Team size is not stated.
- One thing CS3 could learn: the walkthrough of one task comes before the evaluation, so the reader has seen the mechanism work once before any number arrives, and the limits of the test are printed in the same section as the result.

### 2. 1Password, "Agent driven design system"

- URL: https://1password.com/blog/agent-driven-design-system
- Who wrote it: Nancy Wang, Wayne Duso, Katie Davis and Matt Davey. 19 May 2026. Company blog.
- Section sequence: why we started with our design system; what happened when we pointed a general-purpose agent at it; the fix (tacit knowledge made explicit as agent skills); how to do this for your own system (six numbered guidelines); what the ticket-to-PR pipeline produces; an unexpected outcome (design-led prototyping); what we'd do differently.
- Why the system was needed: without the team's unwritten conventions the agent guessed. "Without institutional knowledge, the agent's work was insufficient." The need is framed as tacit knowledge that nobody had written down.
- AI and scale: agents are strong at well specified work, so start where work is most specified and then extend. The design system is where they "prove the pattern" before "adapting it to larger, messier codebases." Also: "The agent's output ceiling is the quality of its input."
- Numbers and method as stated: almost none. The body lists seven workflows and the closing section says eight skills, so the page disagrees with itself. It says it measures PR rewrite rates and component accuracy but reports no results. Team size is not stated.
- One thing CS3 could learn: the opening section answers "why start with the design system" before any mechanism, and the page ends on what the team would change. That is the bookend CS3 needs for the problem and for the not-yet-done close. It also shows a page can carry little data and still read as credible if the first agent attempt is told honestly.

### 3. Salesforce, "Coding agents and product design"

- URL: https://www.salesforce.com/blog/coding-agents-product-design/
- Who wrote it: Alan Weibel, UX Architect. 1 Oct 2026. Company blog. The page's own key takeaways say an AI wrote that summary and an editor reviewed it.
- Section sequence (13): key takeaways; build the knowledge layer, then put it to work; treat design knowledge like code; don't treat a design request as one task; teach your agents to find the why; use judgment for the hard calls and linters for the rest; evals keep skills in check; the system keeps learning; four tiers, one system that scales; don't just review the design, generate it; from plausible design to defensible design; design systems change, and the knowledge has to move with them; meet the decisions where they're made.
- Why the system was needed: "the agent copied the shape of good design, but doesn't understand the reasons behind it." Code shows what shipped, not why.
- AI and scale: "A rule an agent can't source is a rule an agent will eventually break." Scale is one knowledge layer serving many products through tiers, "That's how one knowledge layer scales across many products and design systems."
- Numbers and method as stated: inventory counts only (473 styling hooks, 1,147 utility classes, 85 component blueprints, 1,732 icons), with no counting method. Generating up to 10 design directions is a capability, not a result. Team size is not stated; five people are credited.
- One thing CS3 could learn: every heading is a claim or an instruction, not a topic, and the page separates the knowledge (what the system says and why) from the pipeline that uses it. CS3's section headings can be built the same way, and the split gives a clean place to say what the system holds against what AI does with it.

### 4. Atlassian, "Teaching AI to speak our design language"

- URL: https://www.atlassian.com/blog/ai-at-work/teaching-ai-to-speak-our-design-language
- Who wrote it: Eleni Misthos, Kylor Hall, Farid Sabitov and Julian Fleetwood. 2 Jun 2026. Company blog.
- Section sequence: introduction (the design language is scattered across docs sites, Confluence, Figma, Loom and code packages); what structured content looks like in the design system; early results show more accurate and faster UI generation; how structured content shows up in real workflows (with a subsection on making it self-healing); connecting our web of context.
- Why the system was needed: AI tools drawing on scattered sources give "unpredictable" results that "cost more than they should". Agents find outdated patterns, miss accessibility rules or invent components. The problem is scatter, with no failed system behind it.
- AI and scale: "At Atlassian's scale, information about our design language is spread across our systems." Scale is the cause of the problem here.
- Numbers and method as stated: three setups compared (codebase and docs scanned directly, the MCP server, the MCP server with structured content). Up to 52% accuracy gain on specific queries with no baseline given; 34% faster on average; 16% lower token use; 26% fewer tool calls; 11% fewer errors. No sample sizes or task selection described. Team size is not stated.
- One thing CS3 could learn: the problem is stated as a list of places where the knowledge lives and why none of them works for a machine. That is a problem defined by a lack, which is the shape his note 1 describes ("The problem exists also, even without the existence of something that is creating the problem. It can be the lack of something"). The real work for CS3 is to find its own list of scattered places.

### 5. Atlassian, "Turning handoffs into handshakes: integrating design systems for AI prototyping at scale"

- URL: https://www.atlassian.com/blog/how-we-build/turning-handoffs-into-handshakes-integrating-design-systems-for-ai-prototyping-at-scale
- Who wrote it: Lewis-Ethan Healey (Lead Design Technologist, AI) and Kylor Hall (Principal Prompt Engineer). 26 Nov 2025. Company blog.
- Section sequence (8): making AI work for our design system; reducing design system hallucinations; templates, the secret to speed and accuracy; configuration files for more deterministic changes; proliferating templates across the org; building confidence at scale (champions, workshops, courses); maintaining and evolving agentic content; what we learned and what's next.
- Why the system was needed: a single source of truth for tokens, components and patterns keeps fast change in sync at enterprise scale and cuts repetitive UI generation.
- AI and scale: AI handles routine first drafts so people can focus on decisions ("AI reduces inefficiencies and augments people"). "To truly scale AI prototyping, every app and collection needs a template."
- Numbers and method as stated: about 70% design system accuracy on a first pass from a screenshot, no benchmark details; about 2,000 lines of custom instructions; nearly 1,000 designers and PMs reached; 85% of week participants said they felt more confident, survey method not described. Core team size is not stated.
- One thing CS3 could learn: it tells the build as a run of obstacles, each with its own fix (wrong imports, then icon tables, then templates, then config files), and then turns to the people side. It closes by admitting production quality code at scale is still hard. This is the clearest model here for a middle that moves through problems without listing details, and for a small team's version of the "people side" (who changed how they work, and how).

### 6. Coinbase, "How Coinbase used Code Connect to guide agents and shrink token costs"

- URL: https://www.figma.com/blog/how-coinbase-used-code-connect-to-shrink-token-costs/
- Who wrote it: Jenny Xie, Editor at Figma, reporting the Coinbase Design System team's test led by Technical Lead Erich Kuerschner. 2 Sep 2026. A vendor blog, so Figma has a stake in the result.
- Section sequence: introduction; why the approach was needed; bringing Code Connect into agentic workflows; setting up the evaluation; measuring the return on Code Connect.
- Why the system was needed: the core question is what must change when a design system's main users shift from engineers to agents. Product engineers found design-to-code slow, inaccurate and "too unpredictable to bring into their regular workflows." The existing mappings were out of date and many new components had none.
- AI and scale: models are getting better at using the system without help, yet the page argues context quality "will always matter." Scale is the size of an established system.
- Numbers and method as stated: three runs on the same design, prompt and model (Sonnet 4.6) in a blank codebase, reset between runs, prompt caching controlled, with a deliberately vague prompt ("Implement this design from Figma."). Average change: tokens down 11.5%, time down 22.3%, cost down 22.5%. The four hour migration to full coverage is Kuerschner's account and is outside the controlled test. Team size is not stated.
- One thing CS3 could learn: it states who the system's user now is, the agent, as the opening question. It then prints the test controls before the results. CS3 can open its problem section on the same change of user without borrowing anything about Coinbase.

### 7. monday.com, "How we use AI to turn Figma designs into production code"

- URL: https://engineering.monday.com/how-we-use-ai-to-turn-figma-designs-into-production-code/
- Who wrote it: Rivka Ungar. 2 Feb 2026. Company engineering blog. (monday.com, not Mondai.)
- Section sequence (8): why asking an LLM to just write the code didn't work; making the design system understandable to machines; why we needed an agentic workflow; connecting the workflow to the chat; what the agent actually did (with two subsections); from Figma link to production; what changed; orchestration, not magic.
- Why the system was needed: "the model had no understanding of what the design system actually was," so it guessed components, props, tokens and accessibility rules. The page says design to code is not a single decision but a chain of dependent ones, so one prompt cannot do it.
- AI and scale: the page frames AI as an amplifier of explicit constraints (my paraphrase of its closing idea). Scale is the number of codebases: hundreds of microfrontends on different library versions, which is why the system returns context rather than forcing one code style.
- Numbers and method as stated: the agent workflow has 11 nodes. No outcome numbers appeared on the page as returned. Team size is not stated.
- One thing CS3 could learn: it opens on the failed first attempt (just ask the model) instead of on the solution, and the second section is about making the system understandable to machines. That order gives CS3 a way to start from the situation (AI arrives, the naive approach fails) and reach the system as the answer.

### 8. Evil Martians for Currents, "Building a design system specced for engineers and agents"

- URL: https://evilmartians.com/chronicles/building-a-design-system-specced-for-engineers-and-agents
- Who wrote it: Camila Mirabal, Arthur Objartel, Anton Senkovskiy and Travis Turner. 17 Jun 2026. An agency write up about a client, not an in-house case.
- Section sequence: introduction (AI assisted coding lets small teams ship more, so UI has to keep up); why Currents hired Evil Martians; part 0, designing the vision (key screens rebuilt in Figma as a north star); part 1, AI assisted audit in week one; part 2, a design system for engineers and AI (typography, icons, color); part 3, going the extra mile; results and next steps; how to know if you need a design system in 2026.
- Why the system was needed: the client's CEO said they had to decide whether to reuse components or add new ones. The page names two triggers: AI was amplifying divergence and go-to-market was held back by the interface. Currents had no internal resources to set design standards.
- AI and scale: AI lets lean teams ship more, and "Coding without design guidelines can leave teams with an inconsistent UI design". Without a foundation each AI assisted change risked another new component.
- Numbers and method as stated: the authors' own audit and project figures. Seven weeks from audit to system; 791 files audited; the audit took about a third of a manual two to three weeks with LLM help; 236 unique colors with 1,413 uses across five reference systems, consolidated into four token groups; 191 legacy icons mapped, with the AI proposing a match for about 90%; three filter components merged into one. Headcounts are not stated.
- One thing CS3 could learn: the problem is counted from the codebase in week one, so the reader meets the problems as numbers with starting points, and the page closes on a short test for whether you need a system (two of three signals). CS3 needs at least three problems; this is the model for stating them as counts. It also frames AI as a cause of the divergence, which is a second problem shape beside the lack of structure.

### 9. Xinran Ma with Yan, "The design OS for early-stage startups"

- URL: https://designwithai.substack.com/p/the-design-os-for-early-stage-startups
- Who wrote it: Xinran Ma, in an interview with Yan, a designer and former founder. 30 Nov 2026. Newsletter interview, so the claims are Yan's.
- Section sequence: why the system was needed; what a Design OS is; why design matters; what it saves; an example of a reusable design rule; the Navi case study; AI and scale for a small team; hiring advice for a seed founder; advice for designers and founders. (The headings are my grouping of the page's order; the page's own headings were not returned.)
- Why the system was needed: "the company's design knowledge lives in people's heads instead of a system everyone, including AI, can build from." Outputs look good alone but do not match each other, and the founder becomes the bottleneck.
- AI and scale: AI "is largely working within predefined rules and established best practices." Scale for a small team means "a small team having access to a much broader design capability without needing to scale headcount at the same rate."
- Numbers and method as stated: all from Yan's interview. An 8 person startup run from 2015 to 2018; two systems built for Navi; five brand files, five website concepts and 35 AI design skills across 11 categories. No measured results.
- One thing CS3 could learn: the whole mechanism is carried by one small example (an agent built a billing history as cards, she changed it to a table, wrote the rule down for agents and added an automated check). CS3 can show the loop the same way with one real rule from Chadwick's system. The page also gives the nearest public wording of CS3's scale claim, a small team gaining capability without headcount.

### 10. Designer Fund, "When code is no longer the constraint: inside Anthropic's design team"

- URL: https://designerfund.substack.com/p/ai-design-anthropic
- Who wrote it: Designer Fund (a Substack byline, no individual named), 6 Oct 2026, from interviews with Joel Lewenstein, Nate Parrott, Meaghan Choi, Kyle Turman and Matt Gallivan. Anthropic is both the subject and the maker of the tool used, so read it as a company's account of itself.
- Section sequence: untitled introduction; the gap between design and engineering velocity; work directly in the medium you ship in; build around your own bottlenecks; a new operating rhythm for working together; what Anthropic looks for in design talent; the ultimate constraint, what's worth making.
- Why the approach was needed: engineering moves faster than design, so a week of exploration is hard to justify when a feature can be built in 48 hours. One lead calls it "timescale compression."
- AI and scale: nothing here is about headcount. In fall 2025 one product designer worked with two engineers on one Claude Code surface and fed the complete design system into an HTML generation environment to produce a dozen interactive variations instead of three hand drawn options.
- Numbers and method as stated: engineers about 10x faster and design 3 to 5x is the lead's rough estimate, and the article says it is illustrative, not measured. Other figures (over 80% of merged code written by Claude as of May 2026, a survey system built in about a week) are linked research or the speaker's own estimate. The size of the wider design team is not stated.
- One thing CS3 could learn: the scale problem is a speed gap between design and build, which suits a small team and needs no claim about headcount. It also ends on what is worth making, so the close is about judgment and not about the tool.

## Opened and not used

- CAASUAL, "Design systems for AI agents: the BILL case" (https://caasual.pl/en/blog/design-system-ai-agents/), 2 Oct 2026: opened. It summarises entry 1 and a survey, and names no author, so entry 1 is used instead.
- Joe Prisk at Thinkmill (https://www.thinkmill.com.au/blog/why-your-design-system-is-the-most-important-input-to-claude-code), 5 Mar 2026: opened. Useful for one line, "Design systems have always been about reducing the cost of consistency at scale", but short and without a build or a test.
- Ian Guisard at Uber (https://www.uber.com/en-BG/blog/automate-design-specs), 11 Mar 2026: opened. It is about AI writing component specs for people, not about AI building from the system.
- Headway on design tokens (https://www.headway.io/blog/design-tokens-in-figma-setting-up-your-design-system), updated 25 Nov 2026: opened. An agency explainer with a new AI section, not a case study.
- Josef Richter (https://josefrichter.design/blog/agentic-design-system): opened. A technical pipeline guide with no dated publication and no build story.
- Liam Goldfinch (https://www.goldfinch.me/blog/from-design-system-to-deployed-code-a-weekend-with-claude-design), 20 Apr 2026, and Oskar Glauser (https://www.glauser.com/thoughts/designers-who-code-with-ai), 9 Mar 2026: opened. Single person experiments and a reaction to Anthropic's study, with no system built for a team.
- Could not open, dropped: the Codrops article on Diorama's open system (https://tympanus.net/codrops/2026/11/01/design-systems-agents/) returned 403. Everything I know of it came from a search snippet, so it is not used.

## What this adds to the earlier reference study

Read against the three families in `synthesis/REFERENCES.md` (pages that walk a mechanism, pages that tell growth as headed moments, pages built on decisions) and the board's four line summary. I read the head of REFERENCES.md and the table of COMBINED.md, not every row, so the comparison below is to what those say.

1. A fourth shape of page: the company engineering post. Five of the ten (entries 1, 2, 5, 6 and 7) follow nearly the same sequence: the situation or the failed first attempt, then the structure that was built, then a worked example, then a test, then what changed or what would be done differently. BILL, 1Password and monday.com show it most clearly. INFERENCE: this is the nearest ready made order for CS3's story (situation, what was built, how it works in one example, what happened, what is still open), and it answers his complaint that earlier outlines were bullets with no story.
2. Problem statements he can use. His note 1 asks for at least three problems and says a problem can be a lack. Across the ten, the need is stated in three shapes. (a) Knowledge exists but not in a form AI can use or find: entries 1, 2, 3, 4 and 9 (in people's heads). (b) AI multiplies output and with it divergence: entries 8 and 5. (c) Design is slower than build: entries 10 and 8 (go-to-market held back). These are shapes only; the content has to come from his material and his words. None of the ten stated competitors being ahead as the reason; I did not search for that specifically, so treat it as untested, not absent from the field.
3. Three ways to say "scale". The enterprise pages mean number of consumers or systems (entries 1, 3, 4, 7). Xinran Ma's interview means capability without headcount (entry 9). Designer Fund means speed (entry 10). For a small team with AI, entries 9 and 10 are the nearest public wording. The enterprise pages show the opposite case and are useful mainly for how they print tests.
4. Test honesty, with small samples. The board noted that no page proves its checks on planted mistakes. These pages add measured comparisons from companies, and they are small: one run per task (BILL), three runs (Coinbase), no sample sizes (Atlassian). The ones that print their controls (entries 1 and 6) read as more credible than the ones that print only percentages (entry 4). CS3 can follow the first kind and print its method beside any number.
5. A way to open on the user. Entry 6 starts by asking what changes when the system's main user becomes the agent. That fits his 1 Dec note 4 (Mondai adapting to what AI can now do) without a timeline or detail.
6. What it does not add. None of the ten is a lead designer who built a system from a brand kit with almost nothing so a small team and agents could build a product. The closest are entry 9 (an interview, claims are hers) and entry 8 (an agency for a client). The earlier conclusion in REFERENCES.md that CS3's structure has to be borrowed section by section still stands.
7. A caution on weight. Entries 1, 3, 4, 5 and 7 are large company posts with stated scale far beyond a small team, and entries 6 and 10 come from companies with a stake in the tools they describe. Use them for order, headings and test method, not for claims about how small teams perform.
