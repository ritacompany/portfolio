# How CS3 gets written

A proposal, 28 Nov. Once Chadwick says yes, this becomes `reference/design-system-cs/WORKING_LOOP.md` and every CS3 session works this way on either account.

This is about writing the case study. It is not about the design system itself or about tidying the CS3 branches. It comes from the CS2 retrospective (`reports/CS2 process retrospective.md`): what was true when CS2 went well, and what kept going wrong. The line in brackets after each rule says where it comes from.

## The idea

He judges. Everything else is the session's job, done before he sees anything. What he judges is small, already named by him and built from his own words, and he answers it once per item on one page. CS2 got good when it worked like this and dragged when it did not. (CS2 got his yes in one to three rounds on blocks he had already named, and took five to nine on blocks that depended on their neighbours. His strongest praise was for the 20 Nov page that let him mark everything in one pass.)

## Roles

- Chadwick drives. He names the next section and says what it has to do. A session drafts nothing he did not ask for.
- The session proposes what comes next with one pick and its reason. He chooses. (28 Nov, his words: "here's what's next, and get my thoughts so I can decide".)
- One lead chat at a time. It lists every other session that is running and what each one owns.
- Sessions refer to sections by name and say what each one does, never by number.

## The order of the work

1. **The sections.** He sets the list of sections and the one line job of each. This list comes first, before any copy.
2. **The content, section by section.** Every section's points and reasoning, in his words. No opening and no story yet. (21 Nov, his words: "start doing our sections and things we want to talk about first, and then we can always add the story later".)
3. **The story.** The opening, the ending and the joins between sections, written once he has accepted the content.
4. **Layout and images**, only when he says. (23 Nov, his call. In CS2 copy was settled before the build was reviewed, and that review got his best response.)

## One section, start to finish

1. **He names it.** The section, its job and anything he already knows he wants in it. The session writes this into the handoff with the date.
2. **The session gathers, he does not.** In this order: his own words (his answers, his notes, his past decisions), the accepted sections before this one, the job lines of the sections after it, then the facts from the source. Facts about Mondai are looked up in the Mondai repo, never written from memory. The session reads the real thing, not a summary of it. (In CS2, sessions that skipped his frame copy or the product facts produced work he rejected.)
3. **The points.** List what the section has to say. Each point is a decision: what was decided, what else was weighed and why that option won, taken from his record. A section that only lists features fails.
4. **Draft.** If he has named the job and the material is his, the session writes one version and gives its pick. If how the section should be built is still open, it writes three versions that are built differently. Each of the three still carries every point. (In CS2 single proposals got his yes at first show. Three versions converged only on blocks he had already scoped, and failed when points were split between them.)
5. **Checks, before he sees it.** All of the checks below. Nothing reaches him until they pass.
6. **The review page.** One page, every item on it, room for his mark beside each one. He answers once.
7. **Revise only what he marked.** A line he leaves alone stays. His marks and decisions go into the handoff that day, in his words, with the date. (CS2 decision, 16 Oct: "one review pack per section, he replies once, a line he leaves stands".)
8. **Accepted.** The section's text is saved as accepted. Later sections build on it, and it changes only when he reopens it.

## What a block needs

These carry over from CS2 (`reference/cs2/WORKING_LOOP.md`), where they held up:

- The headline introduces the problem or the screen in plain words. It never opens with the eyebrow's words, and a problem headline never gives away the solution.
- The body puts his reasoning first. Research appears only where it backs a decision he made, never as the point of the block and never in an academic voice. Plain spoken language, like explaining it to a friend. "I" for his decisions, "we" only for team facts.
- Sources go in one line at the bottom of the block, never inline.
- No quotes from anyone, no colleague names, no dashes, no Oxford commas and no story about the process (who asked whom, asking an AI). Write for a stranger who has never seen Mondai.
- Every number has a starting point, a method and a source. A number without a baseline is not a claim: say it as a floor or leave it out.
- Shorten with plainer sentences, never by cutting reasoning.

## Checks before he sees anything

Each check says what it can catch, so a pass is never read as more than it is.

- **Humanizer, run as the skill** on the final text of every version. Applying it from memory does not count. (23 Nov, his words on the first CS3 draft: "this all needs humanizer".) This is the voice pass.
- **Copy check, in code**: dashes, Oxford commas, quotes, colleague names. It only catches the mistakes it was written for.
- **Claim check by a separate agent** that sees the claims and the sources but not the draft. It catches facts the draft got wrong. (In CS2 the review that had the product facts in hand found errors he agreed with. The one without them was, in a session's summary of his reaction, worthless.)
- **Stranger read**, only to test whether a reader can follow the terms. It does not judge whether the writing is good. (In CS2 the reader check passed at least three texts he then rejected.)
- **His judgment** is the only check of quality. Nothing replaces it, which is why the page he sees has to be small and already clean.

## Several sessions at once

He asked for this and liked it (20 and 21 Nov), and it cost him when a session lacked context. So:

- Each extra session gets one job, the decisions that touch that job (copied in, with dates), and the sentence that says when the job is done.
- When it is done it says so in one line and stops. It does not act as the lead.
- The lead collects the results onto one review page. He never has to visit several sessions.

## Keeping state

- One home branch for CS3 and one handoff file, rewritten, never appended. It holds where each section stands, his decisions in his words with dates, what is open and the next action.
- Before any session writes "not recorded" or asks him something, it checks git and the handoff. He never repeats a decision. (In CS2 the Figma file location broke four times. In CS3, a decision he made on 23 Nov already went missing between branches.)
- No stored pointers that go stale. A task carries its own links.
- Work is committed and pushed when he approves it, so the other account sees it.

## Changing this process

- A new rule goes in only with a check that fails on the bad case first. A rule only judgment can hold gets one line here, marked as judgment.
- Removing a stale line counts as much as adding one.
- (CS2's loop file grew from 67 to 121 lines in six days, and 27 of its 43 fixes were never verified.)

## The CS3 work that already exists

None of it is thrown away. It is material this loop uses:

- The outline is the starting point for step 1 of "The order of the work". What he already decided on it stands (outline 2 on 21 Nov, the agent story first on 28 Nov). The session shows him the section list with those marked and asks only about what is still open.
- The numbers, the reference pages and his answers are what step 2 of each section gathers.
- Colour round 1 was rejected on 23 Nov. Its section is redone through this loop if he keeps it.

Getting the existing branches into one home is housekeeping the lead does first, in silence, before the first section.
