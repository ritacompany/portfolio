# CS3 full context: the design system case study

1 Dec 2026, realign pass 2. Built from his Mondai Claude chats of 8 Mar to 29 Sep (mondaihistory), both sides of
the CS3 chats on this account, every CS3 branch in this repo, the CS2 retrospective and final copy plus the Mondai
records for facts only. Nothing here quotes Mondai source text; where a quote comes from a Mondai record it is his
own chat words as that record kept them. Quotes are checked character for character (`QUOTES-2.json`). People
other than him are not named, as he asked (`../ANSWERS.md` item 3).

## The system as he built it

**2024 to 2025, the start.** He was handed a CTA button, a colour palette, four brand images and two typefaces,
Heebo and IBM Plex Sans; he added IBM Plex Mono later (`../ANSWERS.md:8`). In Aug and Sep 2024 he set up a temporary
system so three designers could stay consistent under a time crunch and wrote up the brutalist direction so separate
features would cohere (`../SOURCES.md` section 1). In Jan 2025 he moved the base colours into variables and started
separating the official system from old work; in Aug 2025 the system moved from a page of the design board into its
own library file, then called Rita ABC Design System (`../SOURCES.md` sections 1 and 2). Designers and developers
struggled to use it well through 2025. On 20 Nov 2026 he chose to keep the case study on the 2026 work, so this
period is one line of origin (commit 6305cf2).

**Mar 2026: the system already exists and he designs every screen from it.** By March the Figma file had colour
primitives and spacing variables wired into his screens (his pasted code uses names like a neutral primitive and a
core frame padding variable, 23 and 24 Mar chats). His colour logic is already firm: black, green as the primary, magenta as
the secondary. "it is my secondary color following the black and green" and he refuses an amber the AI brought in
because it "isn't really part of the design system" (8 Mar). He writes developer documentation for button sizing and
sets a 415 px max button width (12 Mar), plans the swap from emoji to a unicode icon set because of platform rules (19 Mar) and
gives Claude his system as a PDF because the Figma connection kept hitting its limit (9 and 24 Mar, 1 Apr, 14 Jun).

**Mar to Apr: the grid, his hardest and most personal part.** On 17 Mar he works out the shell around a collapsible
sidebar: 24 px outside, 24 px between sidebar and core frame, 24 px on the right, so the core frame stays balanced,
plus a max width for content. By 11 Apr his margin presets sit where the 12 column, 24 gutter grid hits a column edge
on the core frame ("obviously they're based on my grid????? u think i just chose random numbers?"). On 20 Apr he asks
for a grid that works with several preset margins; the session invents 32/64/120, 32/80/200, then 40/80/160, cannot
make the maths land on column edges and talks him into treating the grid as proportional only. He accepts it and 160 later
becomes 120. Five months later the record shows those numbers were the AI's, not his (Mondai decision log, 23 Sep).

**Apr: colour semantics and component naming.** On 25 Apr, adding colour to resource badges, he works out the
colour structure: primitives (four colours with shades), a categories group and a semantic group, because an error
red has no primitive to pull from. He says he feels "a little overwelmed on the semantic token things" and plans to
migrate old components as he touches them. He makes chips and badges one component with two variants and writes the
use case for each so it is "very clear when and how to use each". He takes a green usage rule from the session and asks for a
brand guide paragraph to go with it. The library file is renamed Mondai Design System around this time (22 Apr link). Green is the
one accent used to draw attention and mark action (28 Apr); magenta is tied to rollover because it "feels softer with
the greena nd black of the interface rather tha the orange color we use for alert or red we use fro error" (6 May).

**May to Jun: typography for AI written pages and sentence case.** The action item pages are written entirely by
the AI, so he designs text block styles and typographic templates the AI's content drops into (13 to 16 May), later
counted as 8 typography styles (27 Jul). He has sentence case researched and takes it to the brand lead (15 May). He
keeps telling Claude its outputs ignore his system ("STUDY my designs", 29 Apr; "never quite branded", 14 Jun) and
that layout is not the same thing as the design system (19 May).

**May to Jul: the brochure site gets its own lighter system.** The marketing site has to be more creative than the
product (28 May) and should not inherit the product's detailed rules (27 May). On 26 Jul he separates the two:
the same colour family, blacks and whites and fonts, but the brochure may use a different shade of green, mono labels
without all caps, its own Figma file (Mondai Brochure Website, Design System) and its own system document. The
product is designed at 1920 and the brochure at 1440 (29 Jul).

**Jul to Aug: the system becomes the place people and AI work.** On 27 Jul the library is renamed Design System +
Workspace and becomes where the designers work, in sections, for the mobile transition. His AI strategy for that
work: screens "thrown into claude", built in Figma, then a designer does "touch ups/proper implementation of the
design system" (28 Jul). He sets up a local Figma connection so Claude can build in his files and states plainly that
he "built the entire design system" (30 Jul). On 19 Aug gold is removed: a colour that never existed in the system
had spread because sessions kept repeating it.

**Sep: the grid put back to his rule, and the system made explicit.** After a break from Mondai design he finds the grid
records wrong and asks a session to "figure out how I was building this before because clearly I was following a
methodology" (21 Sep). The first pass (gutter 32, three named grids, 40/80/120) is wrong again; on 23 Sep the record
is restored to his rule, margins on column edges (0, 136, 272, 408, where 136 is one column plus one gutter), then
tuned to a 48 margin on 26 Sep and a matching shell grid for pages with no sidebar on 7 Oct. In the same week the
spacing between areas is judged on real screens, buttons go from 33 widths to two and the inputs get one outline
ladder (Mondai decision log, 25 to 30 Sep). On 24 Sep he says he got better design help "a year ago" and that the
Mondai skill holding his system "will be even more necessary once I get the design system stuff set up".

**Oct to Nov: finishing it so agents can read it, under his eye.** From 2 Oct the remaining system work runs with AI
sessions he directs and approves (the Mondai design-system-ai folder starts that day). Dark only (2 Oct). Screens
drawn outside Figma must use his complete system because he "cant judge if the design looks right without seeing what
it will ACTUALLY look like" (2 Oct). One token name, one value, one job (17 Oct, his "i accept your proposal").
Colour roles only in the pickers and the 11 colour sheets ruled by purpose (21 to 22 Oct). Text levels he set himself
on the onboarding screens rolled out (22 Oct). A raised surface he set by eye kept against the session's value ("No,
850 is way too light", 28 Oct). Spacing and radius named by pixels on one ladder, dividers always darker than their
outline (12 Nov), greys renamed for a selected state (13 to 14 Nov). Counts at source: code names on 0 of 235
variables to 425 of 431, descriptions on 4 of 94 components to 105 of 106, text styles bound to size variables 0 of 18
to 19 of 19, faults handed off 596 to 0 (`../NUMBERS.md` N9, N21 to N24). He was clear on 21 Oct that the case study
angle is "moreso setting it up so ai can use it".

**What makes it his.** He drew it and ruled on it by eye: the balanced 24 px shell, margins on column edges, green as
the single accent, magenta softer than alert, dark only, sentence case, fewest frames so he can fix boards by hand.
The AI sessions built and checked; where they set values themselves (40/80/160, gold, the 850 surface) he caught it.
INFERENCE: the through line of eight months is that the system carries his judgment in a form people and agents can
read, so they build Mondai the way he would.

## The case study talks

1. **2 Oct, Mondai repo.** Sessions write a case study story whose middle act is "the pass that lied" (checks
   passed wrong screens, then were rebuilt). He parks it the same day (`design-system-ai/STORY.md` header).
2. **16 to 21 Oct.** Sources gathered and gaps listed; he answers them (`../ANSWERS.md`): he built it, nobody is named,
   the starting kit, developers built badly from the library, the angle is setting it up so AI can use it.
3. **23 Oct, concept chat.** Three concepts; the session picks Concept A, the agent usability test (test, defects,
   fixes, retest). He parks it and sets material first, story last (`../concept/CONCEPT.md`, DECISION-INVENTORY).
4. **6 Nov, session_016VZrRCxPLnNeRr8rkYFk11.** His direction: AI scalable, short, a few sections, nice visuals, numbers,
   honest that it is imperfect, told as a design thinker, his work "has always been creating new things", unsure how
   to show the system itself versus the story. Claude proposes a research strategy and two briefs (reference board,
   efficiency numbers); yes. NEXT-SESSIONS turns his maybe about a problem into an outline section.
5. **6 to 7 Nov, numbers, board and draft 1 sessions.** NUMBERS.md (N1 to N32) is measured. Draft 1 (FRAME.md, commit
   5826946) argues the system is "measured by its readers": agents rebuilt a screen and every mistake was traced to
   the system. Not reviewed.
6. **20 Nov, session_01NtNprr7mvShqVvn2HLtgNQ.** He asks to see the outline before any detail. Same day he keeps the case
   study on the 2026 work (6305cf2).
7. **20 to 21 Nov, outline session (session_01NtNprpRKZKUgrjAppnsx7u).** Claude shows draft 1's outline and recommends
   keeping "measured by its readers" as the spine; he types "keep", then asks what he is meant to review, then says he
   needs the outline, then rejects it: no AI scalability focus, too broad, he wants the visual system and the craft
   apart from AI shown with excellence, then AI scalability; and he wants the tactics bank used. Claude's outline 2: part one
   the system and its craft (opening on the system, tokens, layout and components), part two scaling with AI (setting
   agents up, proving it works, still imperfect), idea "agents can only build well from a system crafted well"; his
   yes. He sets content first, story last; yes. Claude proposes a tokens section on raw value to role; he: that is
   just semantic tokens, basic, reads junior. Claude proposes the colour audit instead; he asks for research first.
8. **23 Nov, research and reshape.** The research says explaining tokens reads junior, judgment with a count reads
   senior; the AI half should lead with the checks that passed wrong screens and the agent test. Claude asks to
   reshape; his yes (9560848): colour replaces tokens, AI part leads with failed checks and the test.
9. **23 Nov, colour round 1 (session_01NtNprpYpVhhqNT72fsSVsQ).** Three versions of a colour section. He: needs humanizer;
   after the rewrite he rejects it: why is there a colour section, nothing like the past case study. Claude's pick for
   the first block is again the checks that passed wrong screens, "the only real failure in the material". He instead
   says the system part is "less of like a section" and may need a different format. He asks for ten real examples.
10. **23 to 25 Nov, references.** Ten examples (2024 on), a visual set, an image library, closer references and 50 pages
    judged. 24 Nov (session_01NtNprpPBZVwo8S3BcMnrXV): references help with audience and tone, most fail at showing the
    visual side; he loves the most visual one. 24 Nov (session_01NtNprr1KUTmAsxgxHoouqp): on Marques's page he says ours
    may be better, the case study should be "more of a scalability", the detailed system tour can come later, "talk
    more about like how this works"; he likes how it shows things visually. Claude agrees ours is stronger on
    substance, says her one lead is a with and without test result and proposes switching with the test closed by an
    after run. He does not answer that question then.
11. **28 Nov, CS2 retrospective and CS3 process (session_01NtNprpieqmAZZTkCzADoFk, session_01NtNprtEnuHLmyh3xdEepyT).**
    The retrospective finds what worked in CS2: his own words first, the whole page in order, small proposals he can
    mark, real alternatives to pick from. WORKING_LOOP for CS3 merged.
12. **28 Nov, frame session (session_01NtNprr1hnn9uyeyQ3ZhmfM).** Claude picks Marques's shape "with how the system works
    for agents and the test leading, the craft folded in as evidence"; his bare yes. The outline becomes agent test,
    proving the checks, what the system changed for agents, before against after (8e62998). Claude asks to run the after
    test; yes. Three fresh agents average 35 mistakes against 31 (31 against 31 after two counts not theirs). Claude's
    pick: report the flat total. His reply: "I'm confused. How do we end up doing this here? This is supposed to be for
    this case study."
13. **29 to 30 Nov, session_01NtNprt9vD8gLR4ducotdLP.** A skeleton page is built from the 28 Nov sections (b78c339). He
    cannot follow it and asks if it was copied from an existing skeleton. The lead then states the loop plainly
    (tested with agents, mistakes showed gaps, fixed, retested); he calls that "a horrible, horrible, horrible case
    study concept" and says the plot is lost.
14. **30 Nov to 1 Dec, realign.** Pass 1 (ANALYSIS.md) is rejected as "still missing a lot"; this file is pass 2.

**What was rejected and why, in one line each.** The test, defect, fix arc (2 Oct, 23 Oct, 21 Nov, 30 Nov): it is a
rescue story and his work is making new things. Draft 1's "measured by its readers" (21 Nov): way off, no AI
scalability, too broad. A tokens section (21 Nov): basic, junior. A standalone colour section (23 Nov): a mess,
nothing like CS2. The skeleton (30 Nov): unreadable, borrowed shape. **What was approved and still stands:** setting
it up so AI can use it; content first, story last; honest dated imperfection; craft shown with excellence; scalability
and how it works leading with the full tour later; strong visuals.

## His words

> it is my secondary color following the black and green (mondaihistory/claude/conversations/2026-03-08--premium-dark-mode-saas-homepage-design-system--81cda2a5.md, message 0119)
> Ok so that amber color isn't really part of the design system so I don't want to give it so much weight. (mondaihistory/claude/conversations/2026-03-08--premium-dark-mode-saas-homepage-design-system--81cda2a5.md, message 0073)
> Many of these sizes nd styles are not in my system. (mondaihistory/claude/conversations/2026-04-05--journey-screen-design-requirements-and-component-links--55c9b4f0.md, message 0012)
> nor everything always has to be one hundred percent on grid that's what makes shit boxy. (mondaihistory/claude/conversations/2026-04-05--journey-screen-design-requirements-and-component-links--55c9b4f0.md, message 0064)
> ...... obviously they're based on my grid????? u think i just chose random numbers? (mondaihistory/claude/conversations/2026-04-11--multi-angle-video-editing-terminology--71d88c5b.md, message 0118)
> when i apply the grid, those margins are where the grid hits the outer side of the column......... this isnt that complicated (mondaihistory/claude/conversations/2026-04-11--multi-angle-video-editing-terminology--71d88c5b.md, message 0124)
> I need to establish a grid that will let me set different preset margin sizes for my design system and decide on max/mins and such. (mondaihistory/claude/conversations/2026-04-20--redesigning-core-frame-grid-system--f8b090e5.md, message 0008)
> you wre supposed to create a column grid that worked for multiple margins.... that was the whole point -_- (mondaihistory/claude/conversations/2026-04-20--redesigning-core-frame-grid-system--f8b090e5.md, message 0042)
> I'll add the use case so it is very clear when and how to use each. (mondaihistory/claude/conversations/2026-04-25--organizing-filter-and-sort-options-for-ux--4d0dba16.md, message 0012)
> I think I feel a little overwelmed on the semantic token things because I could see it getting out of hand real quick lol. (mondaihistory/claude/conversations/2026-04-25--organizing-filter-and-sort-options-for-ux--4d0dba16.md, message 0016)
> For my green which I know is odd they'll probably still pull from my primitives for success colors but then like for instance a red error semantic wouldnt pull from a primitive (mondaihistory/claude/conversations/2026-04-25--organizing-filter-and-sort-options-for-ux--4d0dba16.md, message 0034)
> The design is very unique in the sense that we use green as our prominent color throughout the page to draw attention to, call to action, etc. (mondaihistory/claude/conversations/2026-04-28--understanding-the-action-hub-page--8a6cbc5a.md, message 0076)
> pay attention to everything about my designs, my design system and implement it. STUDY my designs. (mondaihistory/claude/conversations/2026-04-29--calendar-integration-flow-in-action-hub--5fd39d50.md, message 0008)
> it is not an alert color and i specifically chose is because it feels softer with the greena nd black of the interface rather tha the orange color we use for alert or red we use fro error. (mondaihistory/claude/conversations/2026-05-06--simplifying-product-rollover-automation-and-user-clarity--6bea79a8.md, message 0038)
> I feel like you're conflating things like layout with branding/the design system  too much. (mondaihistory/claude/conversations/2026-05-19--capacity-modification-placement-in-onboarding--687cd4e2.md, message 0096)
> this is for THE BROCHURE WEBSITE. we shouldnt be using the same detailed rules as the SAAS product -_- (mondaihistory/claude/conversations/2026-05-27--i-need-you-to-find-the-best-cl--c724fb8c.md, message 0042)
> while there should be connection between the two systems this one is different it can be more creative than the product which needs saas product design rather than the type of designt hat occurs on a brochure website. (mondaihistory/claude/conversations/2026-05-28--mondai-brochure-refinement-and-hero-section-animation-strate--2d214ed3.md, message 0022)
> i just know that honestly your results are still never quite branded so that is why i hesitate. (mondaihistory/claude/conversations/2026-06-14--streamlining-project-skills-and-design-uploads--b8bfa15b.md, message 0006)
> i need to figure out a strategy to separate the concept of "product ui, product design system, etc" from the brochure website. understanding there is overlap in their relationship but keeping them distinct (separate document probably?). (mondaihistory/claude/conversations/2026-07-26--brochure-website-strategy-and-design-system-separation--5251cc48.md, message 0000)
> obviously color should never be taken from those since we already have a general color palette and dont want to use the ones from the skills (mondaihistory/claude/conversations/2026-07-26--brochure-website-strategy-and-design-system-separation--5251cc48.md, message 0000)
> technically we are using the same system as in the product. however, we may for instance use a shade of green that is in the same hue but isnt one of the hexs in the product design system. (mondaihistory/claude/conversations/2026-07-26--brochure-website-strategy-and-design-system-separation--5251cc48.md, message 0004)
> The design file this lives in is the designs system which is now named "Design System + Workspace". (mondaihistory/claude/conversations/2026-07-27--review-previous-chat-and-csv-file--4184a9aa.md, message 0054)
> hypothetically the majority of the onboarding screens can literally be thrown into claude, claude can create those designs inside figma and then the designer just has to do touch ups/proper implementation of the design system. (mondaihistory/claude/conversations/2026-07-28--streamlining-team-work-tracking-system-in-notion--aeff4316.md, message 0054)
> of course i have edit permission... i am the lead designer and built the entire design system... that is crazy. (mondaihistory/claude/conversations/2026-07-30--setting-up-local-mcp-server-for-figma--61ace9c0.md, message 0038)
> The grids in Figma are only used as a guide, so I often remove them and turn them off when I don't need them. (mondaihistory/claude/conversations/2026-09-21--grid-information-research-task--9b2be52f.md, message 0002)
> So I need you to figure out how I was building this before because clearly I was following a methodology and things were aligning. I'm not going to just build without any grid in mind, right? (mondaihistory/claude/conversations/2026-09-21--grid-information-research-task--9b2be52f.md, message 0004)
> It seems like you don't understand like simple rules, no matter how much access you have to these rules (mondaihistory/claude/conversations/2026-09-24--ai-design-assistance-struggles--e8c5e398.md, message 0000)
> it will be even more necessary once I get the design system stuff set up. (mondaihistory/claude/conversations/2026-09-24--ai-design-assistance-struggles--e8c5e398.md, message 0061)
> only thing that i got were the CTA button, the color palette, the 4 brand images and heebo and ibm plex sans as the fonts. but i added mono later. (reference/design-system-cs/ANSWERS.md:8)
> a bit of both mybe but moreso setting it up so ai can use it honestly. (reference/design-system-cs/ANSWERS.md:18)
> at this stage we should be using my complete design system ... i cant judge if the design looks right without seeing what it will ACTUALLY look like (his words as recorded in the Mondai decision log, mondai/reference/DECISIONS.md:596 (2 Oct))
> we already decided on the grid style and why the margins are necessary... and that its responsive inside the core frame right? (his words as recorded in mondai/reference/DECISIONS.md:297 (20 Oct))
> No, 850 is way too light. That's the problem. (his words as recorded in mondai/reference/DECISIONS.md:242 (28 Oct))
> Problem with my work right now is I don't have a lot of like, oh, something was there and I changed it. My work, like, with Monday, has always been creating new things, right? (session_016VZrRCxPLnNeRr8rkYFk11, message fc75b81b-a4f4-47d6-8b5f-e9dd94d813e5 (6 Nov))
> I think, you know, talking about this as an AI-scalable solution, which is a big part of what we want to talk about right with this case study. (session_016VZrRCxPLnNeRr8rkYFk11, message fc75b81b-a4f4-47d6-8b5f-e9dd94d813e5 (6 Nov))
> So, I don't know if it's a few sections or something where we're talking about that system we set up to. I can imagine it's creating really nice visuals to get that across as well. And I think there's value also to say, you know, it's actually imperfect still, but we're developing and how we're developing it. (session_016VZrRCxPLnNeRr8rkYFk11, message fc75b81b-a4f4-47d6-8b5f-e9dd94d813e5 (6 Nov))
> I think one thing I'm really struggling with here is the extent of our design system, how much of it we show versus how much we don't, and how we show the design system itself separately from like how we communicate the design system in a way that's actually like informative and like, you know, is gives our reasoning besides some of the things we did, and like, show, like, you know, how good the design system is, right? But also, you know, tell our story here and how we separate or connect those two dots. (session_016VZrRCxPLnNeRr8rkYFk11, message fc75b81b-a4f4-47d6-8b5f-e9dd94d813e5 (6 Nov))
> You basically just have to explain things from the perspective of someone who's a design thinker, which obviously you know I am, and you've supported that multiple times, but that is how I think and work through things. (session_016VZrRCxPLnNeRr8rkYFk11, message 3bbd2107-178b-48b5-b37d-629b96529ec2 (6 Nov))
> I want to show the design system stuff that's separate from AI and how that's done better right and like how that how I do with excellence like what I've done to what to do with excellence and you know then the AI scalability part so I think the direction here is way off (session_01NtNprpRKZKUgrjAppnsx7u, message 19c6cdc9-cbc3-4d8a-a31c-d689fca5d152 (21 Nov))
> you probably should be looking at case study tactics as well when you're thinking about this (session_01NtNprpRKZKUgrjAppnsx7u, message 19c6cdc9-cbc3-4d8a-a31c-d689fca5d152 (21 Nov))
> we need to be like content focused, I think, here in terms of like what we want to show, and then we can build the story around that. (session_01NtNprpRKZKUgrjAppnsx7u, message 921f194e-89f3-4916-89ee-5e445b08f482 (21 Nov))
> But you're just talking about semantic tokens. That's all you're saying, is talking about how they're semantic tokens. That's not a story. There's nothing unique about that. That's just basic (session_01NtNprpRKZKUgrjAppnsx7u, message bc011e5b-0a67-42d8-a845-5c7173306caf (21 Nov))
> idk why we have a section abotu color either this is a mess. you are not doign this anything like the past case study what is happening?? (session_01NtNprpYpVhhqNT72fsSVsQ, message ca9f2b7b-7b74-474b-9f55-8713e6f2bddf (23 Nov))
> my inclination is that it's less of like a section, so we may have to design this per different than like we typically have been designing like I'm assuming. (session_01NtNprpYpVhhqNT72fsSVsQ, message c3a8cec5-726b-400a-8058-f169bb53a5f1 (23 Nov))
> One thing they don't do that well of, a couple of them do, but well of is like showing the visual side of things. (session_01NtNprpPBZVwo8S3BcMnrXV, message 8f53293f-cc99-490e-b7fe-ed116baadb58 (24 Nov))
> I almost wonder, too, like, like, look at your system, don't you think ours is like a little bit better? Is that horrible to say? (session_01NtNprr1KUTmAsxgxHoouqp, message 39b3466f-13cb-42f7-a7e7-b0e117f01757 (24 Nov))
> I'm almost thinking this should actually be more of a scalability. We can talk about things like tokens, blah blah blah, right? But we can also like always do something later on. Like, if we want to give more of a detailed look at the design system as a whole or something like that, we can. But this one just makes me wonder if, like, because it doesn't show all that stuff in detail, talk more about like how this works and stuff. (session_01NtNprr1KUTmAsxgxHoouqp, message 39b3466f-13cb-42f7-a7e7-b0e117f01757 (24 Nov))
> Obviously, the team size is a big different issue, but also, I like the way it visually shows some of this stuff (session_01NtNprr1KUTmAsxgxHoouqp, message 39b3466f-13cb-42f7-a7e7-b0e117f01757 (24 Nov))
> I'm confused. How do we end up doing this here? This is supposed to be for this case study. What is happening right now (session_01NtNprr1hnn9uyeyQ3ZhmfM, message 002318e6-8192-4be0-bd4e-9c80c113190c (28 Nov))
> Like, this is not what we decided. The focus is going to be on your created this thing where it's like it wasn't working, so we decided to create something so it worked. That's like a horrible, horrible, horrible case study concept (session_01NtNprt9vD8gLR4ducotdLP, message 500cb30f-2060-4398-b86b-be1afce6298b (30 Nov))
> Did you just like copy the skeleton from one that exists? Because I feel like this is not good. (session_01NtNprt9vD8gLR4ducotdLP, message e158774f-0211-49b1-86cd-366dfae340c5 (30 Nov))

## The concept and the outline

**What CS3 is.** CS3 shows the design system he made for Mondai and how it works now that people and AI agents
build the product from it. It is a tour of a new thing and how well it is made, not a rescue: each part is shown
visually with the decision he made and why, in his voice as a design thinker. It leads with how the system works
and scales, shows the craft inside that with real excellence, proves it with numbers and ends on what is still being
built, dated. INFERENCE: told the way his CS2 is told, a walk through what he built where each block names the part
and gives his reasoning ("I designed it this way because"), headlines name the part or the problem, never the answer.

**The sections.**

1. **Opening: the system and who builds from it.** One real screen with the system behind it, one line on where it
   started (a button, a palette, four images, two typefaces) and that designers, developers and agents now build from
   it. Evidence: ANSWERS.md:8 and :18, 6 Nov "AI-scalable", N2 to N6, N9.
2. **The system, shown whole (not a normal section).** A visual spread of the foundations and components with his
   rules as short captions: black, green as the one accent, magenta softer than alert, dark only, type and the grid
   with margins on column edges, buttons in two widths, every component described for use. No token lecture.
   Evidence: c3a8cec5 "less of like a section", 8f53293f and 39b3466f on visuals, 19c6cdc9 craft with excellence,
   bc011e5b, the Mar to Nov history above. INFERENCE: this is where his 6 Nov question (show the system itself versus
   tell the story) gets its answer.
3. **How it works.** One diagram of how a screen gets made from it, by a person or an agent: roles only in the
   pickers with code names, text styles bound to sizes, components with descriptions, built in Figma from the full
   library, the workspace in the same file, the brochure kept on its own lighter system. Evidence: 39b3466f "how this
   works", 27 Jul workspace, 28 Jul AI build strategy, 2 Oct complete system, 26 Jul brochure split, N21 to N24.
4. **What keeps builds on the system.** The checks proven on planted mistakes, the screen critic and the hooks, shown
   as one working part of the system with one visual of a check naming the rule. Evidence: N14 to N16, N26, N27.
   INFERENCE: written as how it works, not as the day it failed.
5. **What it delivers.** Faults handed off 596 to 0, active days per feature, screens a day, one agent building three
   screens in under ten minutes; the agent test as one plain measure, not the climax. Evidence: N1 to N10, N17, N18.
6. **Still being built, dated.** Component wiring still partial, what the agent test still finds, review rounds that
   have not dropped, the mobile and tablet grids, the full system tour as later work. He can update it. Evidence:
   fc75b81b and 3bbd2107 on imperfect and updating, N12, N13, N17, N25.

**The one open choice.**

> **Your call:** Does the system itself get its own visual showcase block near the top (section 2), separate from the
> how it works sections, or does the craft appear only inside them?
> **Why it matters:** Yes keeps your 21 Nov ask (the craft shown with excellence, apart from AI) and your 24 Nov ask
> (scalability and how it works leading) both true, in a format that is not a standard section. No makes the page
> shorter and fully mechanism led, with the craft visible only as parts of the mechanism.
> **My pick:** Yes. Your 6 Nov struggle was how to show the system separately from the story, your 23 Nov note says
> it is less of a section, and on 24 Nov you said the references fail most at the visual side. A showcase block
> answers all three.

## What pass 1 missed

- **The build itself.** It never saw Mar to Sep: the grid worked out by him from March, colour semantics reasoned in
  April, chips and badges with written use cases, typography templates for AI written pages, the brochure system
  split in July, the library renamed Design System + Workspace and his July plan for AI to build screens from it.
  The October rebuild finished his system; it did not start it.
- **Whose numbers were whose.** The 40/80/160 grid values were the AI's, accepted under a false claim and restored to
  his column edge rule in September; gold and the 850 surface were the same pattern. The system's identity is his
  judgment, and that is the material, not a failure arc.
- **Claude's side of the talks.** Sessions recommended the failure story every time they had a pick: "measured by its
  readers" on 20 Nov, the checks that passed wrong screens on 23 Nov, the after run on 24 and 28 Nov. His yeses were to
  their wording. The arc was parked even earlier than pass 1 knew, on 2 Oct.
- **His reaction to the after run.** On 28 Nov he asked how they ended up running a test at all.
- **How he tells a case study.** The CS2 final copy and the retrospective show the method he trusts: his own words
  first, the whole page in order, small proposals, picks between real alternatives.
