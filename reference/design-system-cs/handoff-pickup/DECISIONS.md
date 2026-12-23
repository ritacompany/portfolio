# CS3 decision ledger, 22 Dec 2026

One row per decision that shapes CS3. Message ids (W1 to W127) point at `MESSAGE-INDEX.md`. Every quote is Chadwick's, verbatim, dictation errors included ("Monday" is Mondai). **Changed** lists each later message that moved the decision. **Read, no change** lists later messages on the same topic that left it as it was. **Sweep** is the search run over every message after the last change, on top of the row's topic search in `topics.json`. `check-ledger.mjs` holds all of this.

## The page

### D1 · Page order
Topic: order
Status: current
Now: Hero, the system I designed, already built (working name), setting it up, the harness, how it holds my standard, the system at work, what's still open, next case study.
First: W44 "Yes, this is good. Confirm the outline." The approved outline: hero, what to expect, the system I designed, how the system explains itself, the harness, how it holds my standard, the system at work, what's still open, next case study.
Changed: W49 "I thought this was almost going to be a section itself to show what we started with" The first call for a section on the starting point.
Changed: W59 "I feel like this could be communicated together" Two sections, the system explaining itself and the harness, became one, confirmed by the yes in W60.
Changed: W64 "we can go back at the end and like add a section if we really needed it" The problems section came off the page.
Changed: W86 "I think this should be the first section" The system I designed moved up to sit straight under the hero.
Changed: W108 "I think what we actually need is a section between these two sections" Already built went in between the system I designed and setting it up.
Changed: W134 "yes duh? how do you not know that?" The harness has its own section again, after setting it up.
Read, no change: W15, W34, W57, W74
Sweep: first section|between these|before the other|next section|order now
Evidence: `../asks/APPROVED.md` A4; `../asks/wave4/OUTLINE.md`

### D2 · The four problems section
Topic: problems-overview
Status: current
Now: Not on the page. It can come back at the end if the page needs it. The four problems themselves were only ever placeholders.
First: W21 "I'm still not seeing what we're opening up on"
Changed: W24 "we'll use these as like temporary placeholder problems" The four problems were accepted as placeholders.
Changed: W61 "there's like way too much context here" The four cards were too heavy.
Changed: W62 "this feels like an introduction to all the problems we're going to be talking about" The section confused more than it set up.
Changed: W64 "previews the problems we can do that at the like we can go back at the end" Dropped, with the door left open for the end.
Read, no change: W23, W63, W72, W130, W134, W143
Sweep: problem|overview|preview
Evidence: `../versions/what-to-expect.md`; `../asks/APPROVED.md` A4

### D3 · Core idea
Topic: core-idea
Status: current
Now: Chadwick designed and built Mondai's design system, then planned the AI scalable version of it that Claude helped build. It became necessary when the pace started to rely on it. The reason leans on using what a startup has; a small team can be mentioned but is never the driver, and a tight timeline is not the main point. "AI product" stays out. AI scalable is a primary part of the case study, which is larger than that.
First: W12 "it's more about using the resources we have available because we're literally a startup representing a product like this is the expectation, right?"
Changed: W13 "Yes" The revised core idea was approved and frozen.
Changed: W22 "built the AI version of the design system, the AI scalable version" The authorship under it was corrected: the system is theirs, the AI version is what Claude built with them (D7).
Changed: W51 "it really became necessary when the speed of productivity relied on that stuff" The why now was added.
Changed: W130 "designing an ai scaleable system is a primary part but it's larger than that" AI scalable is a primary part and not the whole.
Read, no change: W140
Sweep: core idea|AI scalable|lack of people
Evidence: `../asks/APPROVED.md` A2

### D4 · How the thinking is told
Topic: decided-rejected
Status: current
Now: Never told as decided against rejected in black and white, a format that misses how Chadwick thinks and works. Something with more nuance is wanted, not silence on the thinking.
First: W1 "It's very black and white, and it's very unnuanced."
Sweep: rejected and|nuance|black and white
Evidence: `../asks/source/2026-12-02-later-messages.md`

### D5 · Match the other two case studies
Topic: other-case-studies
Status: current
Now: The page follows the built framework and Haven pages in its introduction, headline style and way of working. It is still a different kind of case study, so its sections can be framed their own way.
First: W44 "the introduction section for instance on the Haven CS"
Changed: W47 "I believe this is how it was on my original case study" The hero's left and right columns follow the built page.
Changed: W67 "if you look at the case studies that we've done so far, they're both like that" Headline length follows them too.
Changed: W76 "you need to go look at the other two case studies" The writing follows them as well.
Changed: W78 "this is a whole different kind of case study" The match has a limit: setting up is framed as setup, not as a feature story.
Read, no change: W77, W133
Sweep: other (two )?case stud|haven|original case
Evidence: `../../../.claude/skills/case-study-canvas/SKILL.md`

## The hero

### D6 · Hero left line
Topic: hero-line
Status: current
Now: "Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.", under the Mondai mark, word for word from the framework page.
First: W44 "on the left, and on the right, there's two paragraphs"
Changed: W47 "that left top section is supposed to be what the product is" It had described the design system.
Changed: W48 "It should be the exact same text from the other Monday one, is my point" It became the framework page's own line with the logo.
Read, no change: W96
Sweep: the line\b|logo|left (top|text)
Evidence: `../versions/hero.md` round 3; live canvas `project/Main.dc.html`

### D7 · Who built what
Topic: authorship
Status: current
Now: Chadwick designed and built the design system. AI tokenized it and refined parts under their direction. In setting it up, Claude is named for the token work.
First: W22 "I built the design system. You tokenized it"
Changed: W58 "talk about utilizing the AI for that" AI's part in the tokens can be said on the page.
Changed: W78 "I worked with AI to, and I can say call it specifically" Claude can be named.
Changed: W81 "We can also say here, every really previously existing component was updated with the proper tokens. You know, we use AI for that as well, of course." The component update is part of what is said.
Changed: W82 "why don't we just say I use Claude to polish the token system" Polish, not rebuild, so nothing reads as broken before.
Sweep: claude (to|did|built)|you built|with AI to
Evidence: `../versions/set-up-for-ai.md` Approved; `../ANSWERS.md`

### D8 · Images in the hero
Topic: hero-images
Status: current
Now: None. Images start in the section under it.
First: W47 "there's no visuals in these introduction parts, right?"
Read, no change: W87
Sweep: hero.*image|introduction.*(image|visual)
Evidence: `../asks/APPROVED.md` A4

### D9 · Hero paragraphs
Topic: hero-copy
Status: current
Now: Round 5 version A, approved, with paragraph two then rewritten as planned work: "That changed once I planned for AI to build our screens inside the design file." It is in the Master.
First: W49 "maybe it should start off more story driven"
Changed: W50 "I'm talking about why we needed to design this system" The story is why the system was needed, not the product's story.
Changed: W51 "Did have a design system." The page never says there was none; it was built at a pace that left things like tokens for later.
Changed: W57 "A is actually totally good for now. Let's move on." Approved.
Changed: W72 "we need to show that we're being proactive" Given on the section below; the same framing sat in the hero.
Changed: W73 "I just told you it was wrong, so why wouldn't you just fix it?" Paragraph two was changed without a second approval round.
Read, no change: W76, W77
Sweep: introduction('s| is)? good|hero|paragraph two
Evidence: `../versions/hero.md`; live canvas `project/Main.dc.html`

### D10 · Proactive, not reactive
Topic: proactive
Status: current
Now: The work reads as planned. Early mistakes are part of iterating, never the reason it started.
First: W72 "it sounds more reactive rather than proactive"
Sweep: proactive|reactive|messed up
Evidence: `../asks/APPROVED.md` A4

## The system I designed

### D11 · Whose idea Mondai was
Topic: idea-owner
Status: current
Now: Not Chadwick's. The copy never says or implies it was. It names nobody, which was the lead's choice, not an instruction. Whether to credit it by role was asked, and Chadwick then called the neutral text "perfect", so it stays neutral.
First: W87 "all that existed was an idea and the beginning of a brand"
Changed: W91 "I joined as founding designer when Mondai was an idea and the start of a brand" Quoted back as the opener needing adjusting.
Changed: W92 "the idea is michaels not my own this feels a bit off but its getting better." Headlines were reworded so the idea has no owner.
Read, no change: W93, W97
Sweep: \bidea is|michael|founder
Evidence: `../versions/the-system-i-designed.md` round 5

### D12 · Its headline
Topic: designed-headline
Status: current
Now: "When I joined Mondai as their founding designer, it was still an idea and the beginning of a brand."
First: W87 "when I joined as the founding designer all that existed was an idea and the beginning of a brand"
Changed: W91 "i also think the openers are not quite what i mentioned" Every headline had to carry the founding designer opener.
Changed: W92 "this feels a bit off" It had sounded as if the idea was theirs.
Changed: W104 "this is perfect now just need to settle the layout thing" Approved as written.
Sweep: opener|headline|founding
Evidence: `../versions/the-system-i-designed-r8.json`; live canvas `project/Main.dc.html`

### D13 · Its intro paragraph
Topic: designed-intro
Status: current
Now: The brand designer's few elements formed the foundation of Mondai's identity and were an initial guide to building it from a product perspective. It only sets up what is shown below it.
First: W91 "this part should set up for the display of these things"
Changed: W95 "you are putting a non related idea in here" The line about a team building every screen went.
Changed: W96 "let's do A, but for the supporting header text" New wording on the brand identity as a starting point, from version A.
Changed: W97 "a few brand elements forming the foundation of Monday's identity" The wording in force; the line about using them as a base was cut as sounding like AI.
Changed: W104 "this is perfect now" Approved.
Sweep: paragraph|sentence|foundation
Evidence: `../versions/the-system-i-designed.md` rounds 7 and 8

### D14 · What it shows
Topic: designed-content
Status: current
Now: From the brand: the green button, four base colours, two typefaces. Theirs: every shade built from those colours, the green tinted neutrals, the mono, a blue. The page groups the last three under What I added. They stay inside this section, which is how Chadwick approved the text.
First: W87 "the green button was actually one thing we did have"
Changed: W97 "I added those myself" Mono labels moved out of the brand's part and into a place for additions, floated as "maybe an in-between section", with the blue and its accessibility reason.
Sweep: mono (font|label)|teal|added a|tint
Evidence: `../versions/the-system-i-designed-r8.json`

### D15 · Brutalism
Topic: brutalism
Status: current
Now: One light mention, in the intro paragraph, paired with a modern and familiar product feel. The wording on the page is their own hand edit, "a soft touch of brutalism". Mondai is never called a brutalist system.
First: W87 "it's not a brutal system necessarily"
Changed: W96 "working that all in to that paragraph" It moved into the intro.
Sweep: brutal
Evidence: `../versions/the-system-i-designed.md` Approved; live canvas `project/Main.dc.html`

### D16 · Credit to the brand designer
Topic: brand-designer
Status: current
Now: Credited by role, no name, and never made to sound as if there was little there.
First: W87 "the beginning of a brand created by our branding designer"
Changed: W96 "I don't want to make it sound like she didn't have much kind of thing" Respectful, while implying how much was built from it.
Sweep: designer had|branding without
Evidence: `../versions/the-system-i-designed.md` round 7

### D17 · Its layout
Topic: designed-layout
Status: open
Now: Direction given, nothing drawn. Colours in the middle top box, pictures top right, a smaller box under the pictures for the type, one wide box below both for the button, with room to say it isn't clickable. Type and button may swap places; that was left undecided. Some items get a small label, not every colour. On the left, no boxes: the text, left aligned like the section above, plus a short line on what was given. The finer detail was left for later.
First: W96 "we could do a small like bento or something"
Changed: W98 "the examples here make no sense to me" The swipe layouts were turned down for this.
Changed: W104 "wait for like the layout stuff thing to get figured out" The layout was parked until the brand research.
Changed: W106 "that was just like you running with bento boxes for some odd reason" A bento was not a firm ask.
Changed: W107 "colors in the middle top box, imagery on the right top box" The first real direction, from the Crevra example on the brand start page.
Changed: W109 "there's a smaller box underneath the top right. That's where the text types will go." The boxes were settled further, the rest left for later.
Changed: W129 "let's do most of that at the end for now" Layout waits for the end, on the other Figma account.
Sweep: bento|\bbox\b|top right|layout thing
Evidence: not recorded in `../asks/APPROVED.md` A4 or `../draft/HANDOFF.md`; only in the words file

## Already built

### D18 · The section exists, and version C is the one being worked
Topic: already-built
Status: open
Now: In work, not approved. Round 1 A, B and C are on the canvas. Every note is on C. Round 2 draws C in three other layouts and is built but not on the canvas.
First: W108 "how many components we had, maybe like all the different elements we had already created"
Changed: W110 "grid system should be part of the list" The first of six comments, all on C.
Changed: W111 "dont need this section" The paragraph on the first features went.
Changed: W112 "its weird to say 94 components here when that is in the body" The headline was rewritten.
Changed: W113 "the components spand across a variety of categories" The list label was rewritten.
Changed: W114 "like at the end somehow" The figures moved under the list.
Changed: W115 "smaller than components number" 94 became the biggest figure.
Changed: W119 "Are you talking about the copy I made below that I was playing around with? No." The copy of C on the canvas was only a sketch, not a pick.
Changed: W120 "we also need to try different ways of like exploring this based on our other layouts" C goes through other layouts, which is round 2.
Sweep: already (built|created)|94|quarter frame
Evidence: `../versions/already-built.md`; `../versions/already-built-r2/`

### D19 · Its headline
Topic: built-headline
Status: open
Now: "Before the tokens work began, our first features were already being built from the library I'd designed for Mondai." The count sits in the body only. Rewritten after the note; no reply on the new line yet.
First: W112 "not the worst but dont love that it gives a bit fo that Ai two beats thing"
Read, no change: W140
Sweep: headline|two beat
Evidence: live canvas `project/built-c.dc.html`; `../versions/already-built.md`

### D20 · Its list, label and body
Topic: built-list
Status: open
Now: Rewritten after the notes, no reply yet. Eleven kinds of part with the grid system among them, under "The components cover many kinds of parts". No paragraph about the first features.
First: W110 "grid system should be part of the list nd this should be abut colors."
Changed: W111 "dont need this section" The paragraph went.
Changed: W113 "write something like that but brtter using humanier" The label was rewritten from their line.
Read, no change: W140, W143, W144
Sweep: categor|the list|dont need
Evidence: live canvas `project/built-c.dc.html`

### D21 · Its figures
Topic: built-figures
Status: open
Now: Built and on the canvas, not confirmed: the figures sit at the end, 94 components largest, 18 text styles and 89 colours smaller beside it. The note asked for thoughts, so the place and sizes are still theirs to settle.
First: W110 "this should be abut colors" The grid's 12 became a colour count.
Changed: W114 "i feel like we should fix up this seciton so thtis is like at the end somehow? thoughts?" Figures moved to the end.
Changed: W115 "we could make this and colors smaller than components number" The component count leads.
Sweep: number|figure
Read, no change: W120
Evidence: live canvas `project/built-c.dc.html`

## Setting it up

### D22 · What it says
Topic: setup-content
Status: current
Now: One short section on polishing the token system with Claude: the structure is based on what established design systems share, kept to one line because Chadwick is against emphasizing other people's systems, though the page can say they were used, cards name the kinds of token, every component moved onto the new tokens, and the pickers offer only tokens named for their job. Approved from round 8 C with changes. In the Master.
First: W22 "You tokenized it"
Changed: W51 "a pace that didn't allow for certain details like tokens" Tokens are what was left for later.
Changed: W58 "I don't think we need to go in crazy detail about it" Tokens are mentioned, not taught.
Changed: W75 "this was supposed to be about the tokens" The section starts on tokens.
Changed: W78 "This is like a very unimportant part, I think. It's mostly over the setup for the rest of the project" Cut to one short setup section.
Changed: W79 "We did a lot more than color for tokens" The whole token system, not colour alone.
Changed: W80 "We used other sign systems to make sure that we had a proper like structure set up." True, and fine to say briefly.
Changed: W81 "It focuses too much on like using other people's assign system, which I specifically was against emphasizing too much in my last message." Other systems stay in the background, and the component update was added.
Changed: W82 "C is definitely the best, I would say." Approved with a new opening, no line about the values and a heavier paragraph.
Read, no change: W99, W100, W103, W108
Sweep: token
Evidence: `../versions/set-up-for-ai.md` Approved (18 Dec); live canvas `project/Main.dc.html`

### D23 · Its headline
Topic: setup-headline
Status: current
Now: "The first thing I had to do was polish the token system, and I used Claude to do it across the whole library." Approved when the section came right after the hero. Two sections now sit before it, so it needs a fresh read in its new place (OPEN.md).
First: W74 "every plan I had to say what it's for, and every rule had to give its reason. It's like that beat thing"
Changed: W75 "This isn't a headline." The big line is the first sentence of an introduction to the topic.
Changed: W79 "That's too specific." Colour roles came out of it.
Changed: W81 "it's like very melodic, I guess, in the way it's read" The rhythm had to go.
Changed: W82 "the first thing I had to do, blah, blah, blah, like, and this is how I did it" The line in force.
Changed: W86 "I think this should be the first section" The system I designed moved in front of it.
Changed: W108 "I think what we actually need is a section between these two sections" Already built did too. No message asks for the line to change.
Sweep: melodic|first thing|opener in setting
Evidence: `../versions/set-up-for-ai.md` Approved (18 Dec)

### D24 · Its layout
Topic: setup-layout
Status: open
Now: Chadwick adjusts it themselves, at the end with the other layout work.
First: W82 "I'll do layout updates to that one later on"
Changed: W129 "let's do most of that at the end for now" Same.
Sweep: layout updates|setting it up.*layout
Evidence: `../asks/APPROVED.md` A4

### D25 · Tokens and the AI rules in one section
Topic: rules-with-tokens
Status: superseded
Now: Not in force. The merge held for a few hours on 18 Dec. Setting it up was then narrowed to tokens and approved that way. The previous lead then moved the rules to how it holds my standard. On 22 Dec Chadwick confirmed the harness as its own section (D52).
First: W59 "I feel like this could be communicated together, right??"
Changed: W78 "it's just too much, I think, for what we're saying here" Cut back to the token setup. The same message mentions "defining roles".
Changed: W79 "we need to make sure that our token system was set up properly" The message is the token system.
Sweep: \brules\b
Evidence: `../versions/set-up-for-ai.md` round 5

### D26 · No explaining what a token is
Topic: explain-token
Status: current
Now: Tokens are named, never explained. Explaining them reads junior.
First: W58 "we don't have to explain what a token system is"
Changed: W81 "Here's the junior or basically just explaining what token is." Said again, harder, after a draft did it.
Sweep: what (a )?token
Evidence: `../asks/APPROVED.md` A4

### D27 · Specific numbers
Topic: numbers
Status: current
Now: None in setting it up. Counts belong in already built, where Chadwick asked for them.
First: W81 "don't use specific amounts for numbers, please, either"
Changed: W108 "explains how many components we had" Counts were asked for, in the new section only.
Changed: W112 "weird to say 94 components here when that is in the body" The count goes in the body, not the headline.
Changed: W115 "smaller than components number" The component count leads the figures.
Read, no change: W120
Sweep: how many|specific amount|number
Evidence: `../asks/APPROVED.md` A4

## Copy rules

### D28 · Humanizer
Topic: humanizer
Status: current
Now: Run as the skill on every line, every round, rewrites included. The canvas guard refuses a publish without it.
First: W15 "like run humanizer because the text is just like"
Changed: W49 "did you not use humanizer like you're supposed to always do for these" It is always used.
Changed: W66 "okay humanier should always be used i thought we already had tht set up" It became a check, not a reminder.
Changed: W70 "Can we like update the humanizer skill and like add the extra stuff" Reversals were added to the skill.
Changed: W140 "ake sure u are writing with humanizer" Asked for again on the harness.
Changed: W150 "what the heck did you even use humanizer?" It had run and the copy still read as AI, so running it is not enough: the reader check runs on every round too.
Read, no change: W65, W68, W91, W97, W113
Sweep: humani|sounds (very )?AI
Evidence: `../../../.claude/hooks/case-study-canvas-guard.mjs`

### D29 · Headlines run three lines
Topic: three-lines
Status: current
Now: Exactly three lines at the case study's size. The guard refuses any other count.
First: W67 "should always be three lines"
Sweep: three lines|lines long
Evidence: `../../../.claude/hooks/case-study-canvas-guard.mjs`

### D30 · No reversals, no two beat lines
Topic: reversals
Status: current
Now: No "this, but this" sentences, no two matched clauses, nothing that reads melodic.
First: W68 "it's doing that certain type of writing where it's like this, but this, this, but this kind of thing"
Changed: W69 "it's already on my rejected list, a reversal sent." The copy check now catches reversals.
Changed: W74 "It's like that beat thing that sounds so stupid and fake." Two beat sentences were added to the check.
Changed: W81 "It's almost written like a book, in a sense, like a but like a novel" Melodic headlines are out too.
Changed: W112 "that Ai two beats thing" Still slipping through in headlines on 19 Dec, so it needs eyes as well as the check.
Changed: W140 "feels like AI slop following that two beat shit" Found again in the harness body, which had passed the check.
Read, no change: W147
Sweep: beat|reversal|but this
Evidence: `../../cs2/check-copy.mjs`; `../../../fixes/2026-12-18-two-beat-sentences.md`

### D31 · No sources line
Topic: sources-line
Status: current
Now: Out. It came out of the Master on 22 Dec.
First: W120 "I don't need to source myself"
Sweep: source myself|say source
Evidence: live canvas `project/Main.dc.html`; `../versions/already-built.md` round 2

### D32 · Who it is written for
Topic: reader
Status: current
Now: A hiring reader who has never seen Mondai and may not work with AI. No insider words, nothing that reads junior.
First: W16 "Did you forget about who the reader should be?"
Changed: W68 "maybe someone's not familiar with AI" Words such as checks need explaining before they are used.
Changed: W80 "you keep adding these things in that sound very junior" Nothing that sounds as if they started with no knowledge.
Changed: W81 "Here's the junior" Token explanations are the example.
Changed: W147 "We need more plain language" Explain the idea, never the workings.
Changed: W148 "this can not be read by someone who doesnt get it" Every line has to make sense to someone who has not used AI this way.
Changed: W151 "why would you skip the reader check?" The canvas guard now refuses a version the cold readers have not passed word for word.
Sweep: junior|reader|audience
Evidence: `../restart/AUDIENCE.md`

## Look

### D33 · Capitals
Topic: caps
Status: current
Now: All caps for labels: the names of parts and the labels under big figures. Headlines and body stay in sentence case. Eyebrows are in sentence case by the skill; no message settles whether they count as labels.
First: W117 "all caps for labels where mono is"
Changed: W118 "all the labels that are mono now should be all caps" Said again for the animation tool, with mono kept for some things later.
Changed: W120 "we're supposed to be using more caps" Carried to the case study page itself.
Sweep: caps|capital
Evidence: `../../../.claude/hooks/case-study-canvas-guard.mjs`

### D34 · No hairline strokes
Topic: strokes
Status: current
Now: No stroke treatment, neither thin dividers nor outlined boxes. The guard refuses solid 1px strokes on versions only. Setting it up in the Master still has them.
First: W120 "you default to this weird like stroke thing"
Sweep: stroke|hairline|divider
Evidence: `../../../.claude/hooks/case-study-canvas-guard.mjs`; live canvas `project/Main.dc.html`

### D35 · Type and colour of the animated visuals
Topic: case-study-look
Status: current
Now: Satoshi, all caps labels, the system's dark mode colours, a black page. Mono may come back for a few things at the end.
First: W101 "can we please exchange the colors with dark mode lke our system, use our fonts, colors, etc."
Changed: W116 "use satoshi not mondai text styles please" Mondai's own typefaces came out.
Changed: W117 "all caps for labels where mono is" Mono labels became Satoshi capitals.
Changed: W118 "I am thinking about bringing in a mono text for certain things still, but we can do that at the end" Mono is parked, not ruled out.
Changed: W120 "we've changed this the type system a little bit" The same change named for the case study page.
Changed: W121 "Page black" The page behind the visuals is black.
Sweep: satoshi|black|dark
Evidence: session events of the concept animator session; draft PR 124

### D36 · The Marques page
Topic: marques
Status: current
Now: Nayara Marques's design system page is the reference for animation style and visual weight. Its story structure is not to be copied.
First: W89 "this exact style of animation presenting concepts and the overall fantastic organizaiton of concepts is our reference"
Changed: W93 "We're not following its case study, right?" Only the visual language carries over.
Changed: W133 "i already have had us build a concept for a lot of the visuals for this case study" The animation work based on it is where many of the visuals start.
Changed: W140 "dig into the animation sstuff and inspiration convo because we did work so we can rebuild our own version" The harness picture is the first one rebuilt from it.
Changed: W142 "this is not the animation style" Said of the ring, which was drawn from scratch. The picture now uses the concept animator, the style made from this page.
Read, no change: W94, W144
Sweep: marques|her page|animation
Evidence: branches `claude/cs3-marques-organization` and `claude/cs3-marques-motion`; not in `../draft/HANDOFF.md`

### D37 · Image and layout research
Topic: visual-research
Status: current
Now: The library of design system case studies is the reference collection. The swipe layouts were rejected. From the brand start page Chadwick picked one: Crevra branding, by Alif Naufal (Layerice). Marques is the animation reference (D36).
First: W87 "we need to create a library of all the imagery"
Changed: W89 "is our reference" Marques was added.
Changed: W93 "build a visual language that accompanies our case study" And bounded to visuals.
Changed: W96 "find specific examples of like a display of a brand system's like very beginning" Two searches went out, brand start and swipe.
Changed: W98 "These are really random examples." The swipe one was rejected: they expected design system or branding case studies.
Changed: W106 "I thought we were supposed to have a session go out and do research on that stuff" The brand start page had not reached them.
Changed: W107 "Alif Naufal (Layerice), Crevra branding (picked as a reference)" Their pick from it: one example, the Crevra branding bento by Alif Naufal.
Changed: W140 "didnt we build this from the instagram reference?" The ten harness parts came from an Instagram post, built up layer by layer.
Read, no change: W88, W94, W127, W144, W145
Sweep: research|reference|example
Evidence: draft PRs 121, 122, 123 and 126; `../draft/HANDOFF.md`

### D38 · Layouts to draw from
Topic: editorial-layout
Status: current
Now: Their own preset layouts are a source, the rounded white quarter frames among them, and something different is welcome too. The asymmetric layout from the swipe report, images under the header, is to be added to the presets in Figma later. Not done.
First: W98 "this would be a good addition to that"
Changed: W120 "maybe we use some of those like rounded like white quarter frames or like maybe we do something different" The presets are named as one way to explore.
Read, no change: W129, W141
Sweep: preset|layouts
Evidence: `../draft/HANDOFF.md`

## How we work

### D39 · Versions
Topic: versions-differ
Status: current
Now: Three versions that say different things when the copy is open. Once one is picked, refine only that one unless new versions of it are asked for. When the words are settled, the versions explore layout.
First: W44 "to the left of it, like we always do, is where we create our three variations"
Changed: W80 "you didn't write these differently at all, or try to, like, talk about different topics" Versions must differ in what they say.
Changed: W81 "give three new versions based on that" Start from the picked one, then vary.
Changed: W96 "you don't need to create keep creating multiples for each output let's just refine a right now" One version only, "for the time being".
Changed: W120 "we also need to try different ways of like exploring this based on our other layouts" Layout versions of one settled text, which the guard's shared words rule blocks.
Read, no change: W56, W76, W77, W141
Sweep: versions|variation|multiples
Evidence: `../../../.claude/hooks/case-study-canvas-guard.mjs`

### D40 · One block at a time
Topic: one-block
Status: current
Now: Section by section on the canvas, Master on the right, versions on its left, into the Master on approval. Chadwick may ask for a block in Figma to edit it.
First: W15 "You know we do section by section"
Changed: W34 "go through it section by section" The outline was reviewed the same way.
Changed: W44 "we revise until I'm satisfied, and then we move on to the next section" The loop in force.
Sweep: section by section|section to section
Evidence: `../../../.claude/skills/case-study-canvas/SKILL.md`

### D41 · Tactics banks
Topic: tactics
Status: current
Now: Both banks, weighed with reasons, for every section before its copy.
First: W16 "did you forget about the tactics bank?"
Changed: W36 "okay how does it choose WHICH tactics to use?" The choice needed a method.
Changed: W38 "we need to build a process separately" It became its own process. This message uses no search word in full, so it is listed by reading.
Changed: W78 "Are we not using the tactics bank at all?" It had been skipped.
Changed: W95 "you should also be using the tactic and case study tactic bank in each section what happened to doing that?" Every section, no exceptions.
Changed: W129 "do you have the info to make sure you are using the case study tactics and tactics documents effectively?" Using them well is asked for again.
Changed: W140 "how aer you deciding what ones to use?" Asked how the choice is made; answered in chat with the round.
Read, no change: W35, W37
Sweep: tactic
Evidence: `../../../docs/tactics/PROCESS.md`

### D42 · Chat replies and notes
Topic: chat-notes
Status: current
Now: Chat is short and holds only what matters. Notes for a frame sit above it on the canvas, with questions there too when they are worth asking.
First: W46 "your response here is really over-engineered"
Changed: W58 "Don't over-engineer your response. Please keep it clean" Said again.
Read, no change: W61
Sweep: over-?engineer|simple response|convoluted
Evidence: `../../../.claude/portfolio-rules.md`

### D43 · Fix it without asking
Topic: just-fix
Status: current
Now: When Chadwick says a line is wrong, it gets fixed. The previous lead's rule extends that to the same line or framing in approved blocks. The exception: when Chadwick asks for the problem to be named first, name it before rebuilding. Work doesn't stop to ask for a go it already has.
First: W19 "why didn't you continue working on them?"
Changed: W33 "if something's not working right, fix it" Said for the outline.
Changed: W43 "I don't know why you keep asking me to stop." Said again.
Changed: W68 "can you identify what I'm talking about before rebuilding?" The exception.
Changed: W73 "so why wouldn't you just fix it?" Said about the hero's paragraph two, an approved block.
Sweep: just fix|asking me
Read, no change: W84, W119, W134
Evidence: `../asks/APPROVED.md` A4

### D44 · The canvas
Topic: canvas-blank
Status: current
Now: https://claude.ai/artifact/Nyi4rbxNHDv2oHaW3j9fY5. The older link opened blank for them and is retired.
First: W83 "When I open this, I can't see anything"
Changed: W84 "don't point blame, just fix it" A fresh canvas was made.
Changed: W85 "I see the current, but I don't see like the new proposals or whatever" The new link opens. The missing versions were a separate problem; six comments on the versions on 19 Dec show they can be seen now.
Sweep: when I open|can't see anything
Evidence: `../draft/HANDOFF.md`

### D45 · Handing over
Topic: handoff
Status: current
Now: One lead at a time, handed over with the full transcript and a proven read back. This session is the pickup.
First: W10 "a lot of times handoffs that you create are bullshit"
Changed: W44 "I need a new session to now take over" A new lead started the page.
Changed: W71 "I can't monitor how many token uses we have in the UI now that I can't see when it's time to compress" A long chat losing context is a standing worry.
Changed: W99 "Everything else here needs to be closed up and like passed on with full information" That lead closed.
Changed: W102 "cant you just start the new session tho" The next one was started for them.
Changed: W104 "we cant lose our process" Full transcripts and checks were asked for.
Changed: W127 "if we decided something in message 3 but it changed in message 46 it would know that change" This pickup.
Read, no change: W45, W70, W100, W131, W134, W141
Sweep: hand ?off|new session|transcript
Evidence: `../handoff-2026-12-19/`

### D46 · Notes are not evidence of thinking
Topic: notes-mining
Status: current
Now: Never go through Chadwick's notes to reconstruct their thinking. The transcripts and project history are fair sources for what was done and decided. Some reasoning came from the AI, led and confirmed by them; the page never says that outright.
First: W2 "You don't go through my nails to try to get my thinking at all."
Changed: W78 "look at all the work that we did, right, at that point, and like taking out the transcripts" Project history is a source for what was done.
Sweep: my notes to|my thinking
Evidence: `../asks/source/2026-12-02-message.md`

### D47 · Several problems through the page
Topic: many-problems
Status: current
Now: The page works through more than one problem as it goes. The reader has to know what the problems are and what was done to solve them. Dropping the overview section (D2) did not drop this.
First: W2 "you should have multiple problems throughout, so it should be written in that way, too"
Changed: W130 "what are the problems and whst did we do to solve them" The problems and their answers are what the reader has to know.
Sweep: multiple problems|problems throughout
Evidence: `../asks/wave4/OUTLINE.md`

### D48 · The animation editor
Topic: animation-editor
Status: open
Now: Asked for as an editor with sliders for every aspect of the animations, each new concept in its own tab. A base is built on a draft PR and the harness picture is the first thing drawn with it. Chadwick counts its concepts as the start of many of this page's visuals.
First: W89 "create and editor with sliders that allow me to modify all aspects of them"
Changed: W118 "I am thinking about bringing in a mono text for certain things still, but we can do that at the end" Styling notes on it, the last being the black page (D35).
Changed: W133 "there was animation inspiration work i did" It counts as concept work for this page's visuals; the details come at the end.
Changed: W140 "it mayhave ended on a weird place tho with me not finalizing the modifie style" Chadwick is not sure the style was finished. The last message on it settled the ground as page black and nothing after that signs off the style.
Changed: W142 "whatever we have been setting up" The animator's look is the style the page's pictures start from; the ring that ignored it was rejected.
Changed: W143 "it is supposed to be integrated together" A picture holds its own words; no list beside it says the same thing.
Changed: W144 "its so heavy" Pictures stay light and keep moving, so they read as animations. The check flow is the favourite.
Sweep: slider|editor
Evidence: draft PR 124; not in `../draft/HANDOFF.md`

### D49 · Feedback carries strategy
Topic: feedback-carries
Status: current
Now: Notes on one version hold strategy for the versions and sections after it, so earlier feedback is read again before each new one.
First: W42 "I laid out strategy and stuff that you should have been looking at too"
Sweep: laid out strategy|full context of what I said
Evidence: `../../../.claude/skills/case-study-canvas/SKILL.md` step 2

### D50 · How pictures and words share the work
Topic: visuals-lead
Status: current
Now: The picture leads, with the headline and a line or two beside it. Knowing which ideas need a picture is part of the writing. Making them comes at the end.
First: W129 "the importance of visual communication to deliver some of the oncepts and that can not be overlooked"
Changed: W132 "Picture leads" The answer to how the two share the work.
Changed: W140 "i also think this will be a visual thing." Said of the harness, so its picture is built now and not left for the end.
Sweep: picture leads|visual communication
Evidence: `../asks/source/2026-12-22-messages.md`; `VISUALS.md`

### D51 · What the reader leaves with
Topic: takeaway
Status: current
Now: Not one thing. Focus comes from clear messaging, problem solving and a consistent narrative. Eye and craft are shown and are not the takeaway.
First: W2 "where you don't even just get too pigeonholed" The same warning, three weeks earlier.
Changed: W130 "its not one thing i want them to take away from it"
Sweep: take away|pigeon
Evidence: `../asks/source/2026-12-22-messages.md`; `NARRATIVE.md`

### D52 · The harness is its own section
Topic: harness-section
Status: current
Now: Yes, after setting it up and before how it holds my standard. It introduces the harness as a whole and shows all ten parts, using what Chadwick already said and designed for the November team talk. This is never asked again. Version A is the pick; round 2 of it carries the moving picture and a part on how it changes.
First: W62 "this has nothing to do with like building a harness and stuff and why that would be needed" Said of a draft that left it out.
Changed: W63 "this has nothing to do with like building a harness and stuff and why that would be needed" The same message, sent again.
Changed: W134 "i have told you multiple times in that previous conversaiton about the harness" Confirmed.
Changed: W140 "I like A the best" Version A leads. The copy says how it was built and why, away from "me", and its changing each sprint gets its own part.
Changed: W143 "we dont need the text on the bottom AND the disply" The ten parts are written inside the picture and the list under it is gone.
Changed: W144 "we should do a section per each section" The hub has names only with the harness in the middle, and each part gets its own section and picture.
Changed: W145 "full sections not just short explanations" Each part is written as a whole section of the page, with a headline, its story, a picture and the detail.
Changed: W146 "this section is dumb." When I repeat myself is off the cycle, which ends on the four steps.
Changed: W147 "we re explaining concepts not the details of the system" Every part is explained in plain words, with only the details that matter most.
Changed: W148 "we are going to confuse the hell out of the reader" The critique step is rewritten for someone who has never seen this.
Changed: W149 "unless i say otherwise" Added to the line on carrying one change to the other screens.
Changed: W150 "the writing overall is awful" All three sections are rewritten, and the reader check runs before a round goes on the canvas.
Sweep: harness (it was|and stuff)|about the harness
Evidence: `../versions/the-harness.md`; `../asks/wave4/OUTLINE.md`
