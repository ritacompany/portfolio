---
name: case-study-canvas
description: How every portfolio case study block is written on the canvas, for CS2, CS3, Haven and any case study after them. Load before drafting, placing or revising any case study block, hero or ending, before building or changing a case study canvas, and whenever he says pick up, carry on or start a block on a case study. Holds the method that worked on CS2 (a master page that fills in, one block at a time, points first, versions A, B and C beside the block) and his block anatomy.
---

# Case study blocks on the canvas

The one home for how a case study gets written. It is the CS2 loop of 26 Oct to 9 Nov, the method he called the best he has worked with, made general. A case study's own WORKING_LOOP and HANDOFF say where that case study stands and add its specifics (its canvas link, its Figma frame); where they disagree with this file on method, this file wins. `.claude/hooks/case-study-canvas-guard.mjs` refuses a canvas publish that breaks the mechanical parts.

## The canvas

- A Claude Design canvas (the Design artifact type), one per case study, one link for its whole life. Never a plain page.
- **Master**: one artboard titled `Master`, 1440 wide, the case study page in reading order. It holds only blocks he approved, so it fills in as the work goes. His Figma portfolio frame, where one exists, is the source the master is drawn from.
- **The block in work**: its versions sit to the left of the master at the height of the block's place on the page, titled `<Block> · A`, `<Block> · B`, `<Block> · C`. One block at a time: never versions of two blocks on the canvas together, never a skeleton of every block.
- Approved: the chosen version moves into the master and the versions come off the canvas.

## One block at a time

1. **He names the block and says what it needs.** Draft nothing he did not ask for. Start from the top of the page unless he names another.
2. **Read first**: his notes on the canvas, the master text above the block (the block must read as the next sentence after it), the case study's handoff and context file, and his own words on the topic. Look up product facts in the Mondai repo; never from memory.
3. **Brief, then points.** Both go in `reference/<case study>/versions/<block>.md` before any version is drafted. The brief is half a page under `## Brief: <Block>`, with four lines; the guard refuses versions without it:
   - `- What he wants:` what he said this section is for, quoted from his words. If he hasn't said, ask him one question before anything else: what's this section for, and what should someone get from it? If he has, don't ask.
   - `- A stranger can say:` what someone who has never seen the product can say after reading: what the thing is, why it's there, what happens and what he does. The section says what the thing is before it names its parts.
   - `- Already turned down:` what he has rejected here or in sections like it.
   - `- Read for the sound:` the section of a built case study the writer read right before drafting.
   Then the points that do that job, A, B, C, each with its source. A decision also says what else was weighed and why it won.
4. **Versions A, B and C.** Every version carries every point. They differ in structure, layout, order and emphasis, never by dropping points. Each version has a Covers line naming its points in the versions file. Count the images the points need (an interaction that is talked about gets shown) and pick a layout from his pool with that many image frames; no two versions in a round share a layout.
5. **Checks before he sees it**, in this order: humanizer run as the skill on every line; the copy guards (they run on publish); the reader check, three Sonnet runs on all versions together (`reference/cs2/reader-check/README.md`). Say which ran.
6. **Show him**: the chat message names the block, what to look at first and the link. One question at most. Keep it to what he needs to act on: never the background work, the checks you ran or how you got there (his 14 Dec note); those live in the versions file.
   **Notes on the canvas**: everything he reads about the round sits on the canvas, so he never has to switch to the chat. One title note over the row naming the block and round; above each version a short note (its name, what is different about it in one line, what to look at); above the Master one note with your pick and, only when it matters, the one question that needs him. Short lines, no Covers lists or process detail, no colour except the question.
7. **His comments**: he talks through each version. Read his notes back as a numbered list before changing anything. The next round changes only what he talked about; versions he drops are deleted. Narrowing is the method working. Once he likes the words, change single lines and leave the rest word for word.
8. **Save every round**: the full text of every version into the versions file, then commit and push, so the other account can run the next round from GitHub.

## Block anatomy

Taken from his built pages (`site/mondai/framework/index.html`, `site/haven/index.html`, tokens in `site/css/tokens.css`). Satoshi throughout, black page, text at 40px margins, only images touch the frame edge.

- **Hero**: the title in display 212 (`<Name> CS`, as he names it); Role, Affiliate and Focus as label 12 in neutral 525 over body 16 values; a rule under them; the product's mark; a heading 24 statement on the left (about 440 wide) that describes the product, never the project (on a Mondai case study it is the framework page's line word for word, under the Mondai mark; the guard checks it); body 16 paragraphs on the right (about 473 wide) about the project, the second in neutral 525. No image in the hero: the page's visuals start in the block below it (his 15 Dec note).
- **Eyebrow**: the block's topic in plain words, heading 20 (500, 20/26), grey (neutral 525 or 500), sentence case. Never capitals, never the headline's words.
- **Headline**: heading 40 (500, 40/46), neutral 050, 720 to 840 wide. It runs exactly three lines at its width, as on both shipped pages, so its message is sized to that; the guard checks it. It introduces the screen or the problem in plain words; no solution in a problem headline; never signposts the transition.
- **Body**: body 16 (400, 16/22), neutral 300. His reasoning first, from the record; research only where it backs a decision he made. Short, beside the image it explains, broken up rather than one long column. I for his decisions, we only for team facts.
- **Sub points**: a label 14 in capitals with a number (`01. Progress`), a heading 20 title, body 16 under it.
- **Sources**: one line at the bottom of the block, never cited inline.
- **Image slot**: a dashed grey frame with a note inside saying what the image is. He makes the images.

## Copy

No quotes from anyone, no colleague names, no dashes, no Oxford commas, no process story (who asked whom, asking an AI). Plain spoken, for a stranger who has never seen the product. People do things in the sentences ("we tell AI what the screen is for"), not the system ("AI receives a brief"). Every claim traces to `reference/`; mark what is asserted.

## What this replaces

The general method in `reference/cs2/WORKING_LOOP.md` (roles, before drafting, what a block needs, where versions go, checks) and the "How a round is shown" section of `reference/design-system-cs/WORKING_LOOP.md`. Those files now keep only their case study's specifics.
