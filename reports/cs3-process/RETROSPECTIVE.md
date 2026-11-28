# How building CS2 with AI went, and why the end worked

28 Nov 2026. Written for Chadwick, as the ground the CS3 process in `PROCESS.md` stands on. It answers his first question, then digs into the moments CS2 worked best, what went wrong and why.

Evidence marks: **his words** are quoted exactly, typos kept, with a pointer. **Behaviour** is what he did: rounds to a yes, marks on a review page, what he chose to reuse. **Paraphrase** is a session's summary of him. **Inference** is my reading. Pointers are commit hashes, file paths or a session event uuid prefix. The four evidence notes this rests on are on branch `claude/upbeat-albattani-gh2yyz` under `research_notes/CS2 process retrospective/`, checked blind in `reports/cs2-retro/claim-check.md` there (23 of 30 held, 7 corrected). I added three findings of my own from the repo: the Haven tactics pass, the shape of the tactics proposals and the order of work he set on 5 Nov.

## Was a review of the CS2 process ever done

**No.** Nothing in git, on any of the repo's branches, looks back at the CS2 process as a whole before the retrospective gates of 28 Nov (4eff90c). I searched every branch for files and commits named or scoped as a retrospective, review of the process, lessons or post mortem; the only hits are the 28 Nov retrospective itself and CS2 copy review folders, which review the case study, not the way it was made.

Three things come close and are each something else:

- **45 fix records** in `fixes/` on main. Each one deals with a single failure on the day it happened. None asks why the good days were good.
- **`reference/cs2/WORKING_LOOP.md`**, written 28 Oct. It turns four days of canvas practice into rules ("The loop that worked on 26 to 29 Oct") with no account of why it worked. Its last change on main was 9 Nov (a 20 Nov edit sits only on a side branch), and it says nothing about the 7 to 9 Nov review and tactics pass or the code build, which is where his best signals sit.
- **Four research reports** from 13 to 15 Oct (`reports/Stop AI rule patching.md` and three others). They are about why AI writing processes fail in general and predate the CS2 work they would need to judge.

An earlier session on 28 Nov wrote a retrospective (`reports/CS2 process retrospective.md` on the branch above). I read it and judged it. Its evidence is sound and most of its account of what failed holds. Two things in it are wrong for what you asked. It puts the best moment mainly in the 20 Nov build review and so misses that the same thing had already happened to the copy on 7 to 9 Nov, which is the part that matters for CS3 now. And its CS3 section turns into repairs for the design system branches and hooks, which is the to do list you rejected. This file starts from its evidence and goes another way.

## The arc in one paragraph

CS2 was written in five ways over three months. August to mid October: plans, then talk each section through, then rules and code that checked the shape of the copy. 21 to 26 Oct: a truth gate and dossiers so claims traced to the record. 26 Oct to 5 Nov: block by block on a canvas, three versions per round (A, B and C), his comments, revise. 7 to 9 Nov: the whole case study read in page order with product facts attached, then a tactics pass where every change came as one proposal he could mark. 9 to 28 Nov: the page built in code, reviewed at three widths on one page, fixes sent to parallel sessions, approvals in batches. His signals are worst in the first and third stretches and best in the fourth and fifth.

## What worked best

### 1. The tactics pass, 7 to 9 Nov: proposals, not versions

On 7 Nov a session put every eyebrow, headline, body and caption of the case study on one review page, in his reading order, with an accept or reject mark per finding (58a8317). The first attempt ran without the product archive and he called it "worthless without product facts" (paraphrase, 9b6db2f); the restart with the Mondai repo attached found real errors he accepted, such as the foundation diagram putting Networking before Branding and Focus Areas written as a sequenced layer (a7a7d52 handoff). On 8 Nov the tactics pass went through both tactics banks entry by entry against the whole page (`reference/cs2/review-2026-11-07/tactics/bank-walk.md`) and turned what it found into proposals.

Every proposal had the same five parts (`tactics/proposals.json`): the current text, the proposed text, the source (facts checked against the archive are marked CONFIRMED), the named move from the bank and a why that included how the move fails and why it does not fail here. The changes were small and kept his wording: the hero proposal joins two sentences "by so, your habit" and, after a reader check flagged a term, "takes back your original definition".

**Behaviour:** he said yes to every item in each round: all nine first round proposals plus two card rewrites (4c5425f), all 16 in round 3, then the 2 cut only proposals (marks ids `tz-*`, `tw-*`; c59cb1e). Three rounds in one day, with no rejection recorded in the handoffs.

**The strongest behavioural signal in the whole record:** the next day he asked for the same pass on his Haven case study. The Haven handoff opens "his ask, 9 Nov: the CS2 tactics pass of 8 and 9 Nov, run on Haven with every check" (paraphrase, `reference/haven/HANDOFF.md:3`). Of 21 Haven proposals he accepted 19 (one was reworded afterwards when a reader check flagged a term); the other two were settled from his own notes the same day (`reference/haven/HANDOFF.md`, `reference/haven/tactics/marks.json`). No praise of that format survives in his words, but choosing it as the thing to repeat says more than praise would.

### 2. The combined review page, 20 Nov

His strongest typed praise of any process, while scrolling the whole built case study on one page per viewport: "this is actually really nice to be able to do this all at once" and "this is a really great format make sure this is like saved that we do something like this from now on I think this is gonna be way more efficient than like the way we've been doing it" (session_01NtNprpF2S84rwN3GY1iDpG, uuid 8f6b2309). He dictated notes as he scrolled and expected each to go to its own session: "I set up a few agents as we go along, as I speak here" (same uuid), then "make sure you take a list of all of this and have multiple sessions handle different parts so we can get that all fixed please /unlazy" (uuid e693c47f, 21 Nov). On 27 and 28 Nov the fixes came back as before and after items on a review board and he approved them in batches: "everything approved onto main (his yes, 28 Nov)" (commit subject, 50b1455).

This is the same thing as the tactics pass, applied to the build: the whole piece in one place, in order, each change small and separate, his answer once per item.

### 3. Picks between real alternatives

When the choice was between genuinely different options with a recommendation, he picked at the first show: hero A and ending C on 9 Nov (5ddc08c), ending A on 12 Nov (121d909), curtain A, Foundation rows, the capacity cursor demo (9084a83, 857261a, 76c1c9f). A pick is not proof the options were right: ending C, picked on 9 Nov, was "awful as an idea" by 11 Nov (paraphrase, `versions/ending.md:3`), and the ending's first options had copied Haven's layout instead of its job (a7a7d52 handoff). Fast picks need options built from settled content. On 28 Nov he asked for exactly that shape for what comes next: "here's what's next, and get my thoughts so I can decide whether or not that's what direction I want to go next" (uuid 2af5d88e).

### 4. Blocks that started from his own words

The block rounds of late October and early November were fastest where the text began as his. Buffer flow took three rounds and was approved on 3 Nov; in that session he answered a question with "Great, section complete" (his words, `fixes/2026-11-03-start-of-week-repeated-rollover.md:10`). Start of week was approved with his own column text kept over the draft (`versions/start-of-week.md:3`). Calendar setup was finished in his frame text (58a8317). When he edited AI copy himself on 22 Oct he changed about 8 to 11 percent of the words and no points (word diff in `his-signals.md`, confirmed in the blind check). His own text was close to right from the start, and the rounds that went badly were the ones where sessions rewrote it.

## What went wrong

### 1. Content blocks drafted alone, in three versions

The canvas loop showed three versions of a block, A, B and C, that differed in structure. It converged where the block stood on its own and stalled where a block depended on its neighbours (behaviour, counts in `his-signals.md` section C):

- Schedule view: six or more rounds over 26 to 29 Oct, approved once and then rejected four times, then three more rounds on 5 Nov.
- Falling behind: eight rounds plus a redo, approved at round 7 and then called "not good writing" (paraphrase, `versions/falling-behind.md:46`).
- The ending: eight or more rounds from 5 to 20 Nov, including "these are stories, not an ending" and "awful as an idea" (paraphrase, `versions/ending.md:59` and `:3`).
- Round 3 of 29 Oct "failed his review": points were split across A, B and C so each lost its reasoning, the text read as AI and he could not see where decisions went (paraphrase, 2279b4d).

The one CS3 round that used this loop, colour round 1 on 23 Nov, drew his sharpest words in the whole record: "idk why we have a section abotu color either this is a mess. you are not doign this anything like the past case study what is happening??" (session_01NtNprpYpVhhqNT72fsSVsQ, uuid ca9f2b7b). Note what he compared it to: "the past case study". The loop the session ran was the one written down for CS2. What he remembered as CS2 was the end.

### 2. Drafting before he had named the section and its job

On 26 Oct his 13 items against the v6 spec said content read as "the first thing found in the record, not chosen from what each section has to prove" (paraphrase, `fixes/2026-10-26-cs2-content-selection.md:50-66`), and a canvas note reads "why does my personal experience and life and thoughts come into play ever? no no no. this is stupidly written." (`.cs2-canvas/spec.md:173`, author inferred). The same failure opened CS3: "Can you show me an outline of like the concept or the idea? So I'd rather do that first before I read any like details because I have a feeling that the outline may not be what I prefer" (session_01NtNprr7mvShqVvn2HLtgNQ, uuid 1dbd3e09, 20 Nov), then the next day "No, I need to see the outline. What are you talking about? Where have you been? I talked to you about all this" (uuid c1f154c3, 21 Nov).

### 3. The AI voice kept coming back

"this all needs humanizer his is awful. i have seen yo write with these exact patterns over and over and over on my previous case study." (uuid 230127e8, 23 Nov). On 29 Oct canvas copy went out with Oxford commas and no voice pass; he asked whether the checks had run and said they were supposed to be in place (paraphrase, `fixes/2026-10-29-canvas-copy-unchecked.md:6`). On 4 Nov he chose humanizer over no-ai-slop because it came closer to his tone (paraphrase, HANDOFF history 74674a8). On 24 Nov: "I often struggle to get it to understand the audience or the tone of voice" (uuid 8f53293f).

### 4. Checks that passed what he rejected

The reader check ran in 32 recorded folders. It caught real problems, and two of its flags became cuts he accepted (1dc70ad). It also passed at least three texts he then rejected: Pathway round 2, the Falling behind padded cards and Falling behind round 7 (blind check C12). It tests whether a stranger can follow the text, not whether the writing is good or repeats an earlier block, and those were his reasons. Earlier, the 21 Oct record found every check measuring form while the copy was wrong about the product: "confident, well formed work that was wrong about the product" (`fixes/2026-10-21-cs2-process-rebuild.md:1`).

### 5. Sessions that lost the thread

- Settled decisions not reaching a new session: "Do you for some reason think we're just doing the rollover icon for the animation? We figured out the whole section animates in." (uuid 23ef0f39, 21 Nov).
- No clear done signal: "Are you still working on this or what??" (uuid 2376656d) and "Okay, but we're good here, right?" (uuid 384461c7).
- A finished session still acting as lead: "You don't have a role anymore. That's what I'm trying to tell you" (session_01NtNprr6p86ymiGMV8cSh1i, 21 Nov).
- Being asked again for what he had already said: "I just told you I put it in. I literally put it. Didn't I tell you where I put it?" and "that kind of stuff is not something I have to explain to you" (uuids 57340ca0, 7ac6635b, 20 Nov).
- His dictated list cut short: "I feel like there was more than this. Can you please just do another pass on what I said and use Unlazy?" (uuid ae750c40, 20 Nov).
- Cost: "I don't want to just continue in this conversation and build up tokens. I just want to make sure we don't lose anything" (uuid 6c246edd, 21 Nov).

### 6. Rules added faster than they were tested

WORKING_LOOP grew from 67 to 121 lines in six days (a8e0474 to ce476bb). A cost guard was added on 3 Nov, amended twice and partly removed by 9 Nov after he said "stop telling me to start a new session when you can do it yourself" (`fixes/2026-11-09-new-session-at-250k.md`). Of 45 fix records on main, 28 are marked not verified. Each rule was a fair answer to one bad day, and together they made the loop heavier without making the good days more likely.

## Why

**He judges best by recognition, in context.** He answers fastest when he can see the thing and say yes, no or change. A blank question ("what should this block say?") or a block seen alone gives him nothing to recognise. Three versions of a content block look like recognition but are not: when the problem is what the block must say given the blocks around it, three structures give him three ways to be wrong, and the rounds show it. Three versions work when the options are real alternatives he can tell apart at a glance: a hero, an ending, a layout, a way to tell a result. That split explains both the fast picks and the slow rounds. (Inference, from the round counts and the picks.)

**The page in order is what makes a block judgeable.** Every slow block failed on what it owed its neighbours: it repeated what an earlier block taught, leaned on something not yet set up or rewrote approved copy next door. On 5 Nov he deferred the tactics audit until "the case study is finished" (paraphrase, c59cb1e handoff, 5 Nov list). From 7 Nov the unit of work was the whole page, and the forward reference and repetition pass (`tactics/page-pass.md`) caught exactly the faults that had cost the block rounds. (Behaviour, inference for the cause.)

**A proposal with its reason lets him trust without redoing the work.** Each tactics proposal showed what changed, the fact it rests on and why the move fits, including how it would fail. He could accept it in seconds or reject it on a specific point. Versions with a Covers line asked him to compare whole drafts and work out the differences himself. (Inference, from the proposal format and the marks.)

**Small edits keep his voice.** His voice was close to right from his own frame text and his 22 Oct edit. Every redraft risked bringing the AI patterns back; every minimal edit did not. The tactics proposals changed one or two sentences at a time and named what of his they kept. (Behaviour, inference.)

**Facts in the room stop him being the fact checker.** The review without the archive was worthless to him; the one with it found errors he agreed with. The Mondai repo attached was the difference. (Paraphrase, behaviour.)

**Checks are inputs, not the judge.** The reader check and the truth review were most useful when their flags became proposals he could mark (the two tactics cuts), and least useful when a PASS stood in for his read. What he wanted from checks was that they had run before he saw anything: "Need to be taking like testing this before you send it back to me" (8c72c25, 9 Nov). (Behaviour, his words.)

**One lead, clear handovers, his notes kept whole.** Parallel sessions worked when the lead held the list of his notes, read it back and gave each session the settled decision. They failed when a child lacked the decision, a finished session kept leading or his notes were summarised short. (His words above.)

## What the evidence cannot see

- **The 26 to 29 Oct sessions on his Mac** were not read. They are the days WORKING_LOOP calls the loop that worked. Their transcripts might hold praise for the canvas rounds or reasons the three version loop felt right then. Would it change the answer? Not the main one. The recommendation rests on 7 to 9 Nov, the Haven reuse and 20 Nov, all outside that gap. The outcome of those October rounds (counts, rejections) is in git whatever was said. It could soften how firmly the process limits three versions to real alternatives. Cost: his Mac attached to a session, about an hour of reading.
- **His sticky notes on the CS2 canvas** sit on his other account and could not be read (artifact MVBwcVxzgtZvVmdsWE9C37; two ArtifactData reads failed). They would say what he liked inside versions. Same answer as above: they could refine the drafting rules, not move the shape. Cost: one read from the other account.
- **His per item marks on the 7 Nov review page** (71 findings) were not read, so how many he accepted there is unknown; the tactics marks are known.
- **No new outside research.** Nothing I could find outside would outweigh his own behaviour on 7 to 9 and 20 Nov, so I spent none. The four October reports already cover the general research.
