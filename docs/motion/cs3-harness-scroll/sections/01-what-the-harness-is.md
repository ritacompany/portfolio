# Brief: what the harness is

**Corrected 30 Dec, later.** The first brief sent this chat to write three new versions on a page of its own. His answer: "This is not our process for how we write case studies We're picking up where we left off". That was the lead's mistake. Where it left off: the harness, version A, round 8, on the CS3 canvas. A was picked on 22 Dec and the rule after a pick is to refine only that one (`reference/design-system-cs/handoff-pickup/PROCESS-NOW.md`). So this is round 9 of that version, on that canvas, with the opening made full. No new A, B and C, no separate page.

For the chat that writes this one section. You own its words and the plan for its picture. Nothing else on the page is yours.

## The ask, in his words

30 Dec 2026, looking at the CS3 page: "that one that talks about what the harness is because that's a huge miss that we just completely abandoned that. That's like setting up the rest of the case study and it's like the most like full part of the case study." A reader scrolling here has "no idea" what is going on.

Earlier the same day, on the version before: "That section is way too blank" and "we need the harness fully".

11 Dec: "shouldnt we introduce the harness ... we talk about parts of the harness but never introduce it as a concept as a whole". He has asked for this more than once. Do not ask him whether it belongs.

## What is on the page today

https://claude.ai/artifact/NVuf23g2jMYTDRsXdWafsV, press "Go to the harness". A headline, two sentences shown one after the other, "There are ten parts to it." and ten names. That is all a reader gets before the parts begin. It is the round 8 intro on the canvas (`reference/design-system-cs/versions/harness-r8/lines.txt`), too short for the job.

## What the section has to do

A stranger who has never heard of a harness and does not work with AI finishes it able to say what it is, why it was needed, what it does to a piece of work and where Chadwick sits in it. Everything after it on the page leans on that. It is the fullest section of the case study, so expect several passages with their own pictures, not a longer paragraph.

It starts the harness, before the ten part board and the scroll. It sets up the ten parts and does not explain each one: every part has, or will get, its own section.

Points P1 to P7 in `reference/design-system-cs/versions/the-harness.md` are the start: why, what it is as a whole, the ten, where it comes from, the thinking, the human part, the way on. Check them against his later notes in the same file and add what is missing, above all what happens to a screen as it goes through the harness.

## Read, in this order

1. The case-study-canvas skill. It is the method. The harness is past its three versions, so this is a round on the picked one: points, the words, checks, his notes.
2. `reference/design-system-cs/versions/the-harness.md`, all of it: every round and every note he gave.
3. `reference/design-system-cs/handoff-pickup/DECISIONS.md`, D52, and the top of `reference/design-system-cs/draft/HANDOFF.md`.
4. `reference/design-system-cs/design-canvas/project/Main.dc.html` for the page above it. The section must follow on from "Setting it up".
5. `reference/design-system-cs/realign/CONTEXT.md` for his words.
6. The Mondai repo (`ritacompany/mondai`, attach it read only) at the paths `the-harness.md` names: his own November talk, the two slides and the harness notes. Look facts up there. This repo is public, so copy no Mondai files or internal passages into it.

## What he has already turned down

- "we re explaining concepts not the details of the system". Ideas in plain words, few mechanics.
- "we are going to confuse the hell out of the reader": nothing that needs knowing the setup already.
- "the writing overall is awful", of lines that read like AI.
- "full sections not just short explanations": never one line beside a picture.
- "we dont need the text on the bottom AND the disply": words and picture say a thing once between them.
- Opening on a mistake AI made. A problem then fix story.
- Too much about "me", the ten parts as invented at Mondai, and claims of results nobody measured.

## The picture

The look is settled: his line drawings of the ten parts, in `docs/motion/cs3-harness-scroll/line-art/` on branch `claude/lucid-cray-wtaoux`. Say what each passage should show and what moves, using those drawings. Do not build the animation; the lead chat does that. Nothing in FLORA.

## Rules for this chat

- Work on the canvas (`b1fadeff-cc5d-411c-8ade-93b7bacb5342`), in the harness artboard left of the Master, where round 8 sits. Read the live canvas first and keep any hand edit of his. The Master and the Flat board stay as they are. Keep round 8 in `versions/` before replacing it.
- Only the opening changes in round 9. The cycle, the checkpoint, the final say and how it changes stay word for word unless he has a note on them.
- Do not push to `claude/busy-hawking-pf14c4` without his yes.
- Work on your own branch, `claude/cs3-what-the-harness-is`. It starts from the canvas branch, so the canvas files and the guards are there.
- Humanizer as the skill on every line. The three run reader check on the exact words he will see (`reference/cs2/reader-check/README.md`); a version that has not passed does not go to him.
- Gates first with the unlazy skill. One of them: a fresh reader who has seen none of this reads the page down to this section and explains the harness back correctly, with no hint.
- First reply to him: the canvas link, what changed since round 8 and what to look at first. One question at most, none before that.
- No reminders, timers or PR watching.

## When he approves it

Save the exact words in `reference/design-system-cs/versions/` with one line on what each passage shows, commit and push, then message the lead chat, session `session_01NtNprsnDVfvksJij7CRdmq`, with the file path. The lead puts it on the page and times it.

## Round 10: his notes on round 9, 1 Jan 2027

His words: "it doesn't really tell us what the harness is anymore, does it? [...] we don't really say why harness does need it. Definitely why AI can't just run on its own. I thought there was information there before, too, about like artists being something that like other people use, like that there's a background for, right? [...] it's supposed to like you're showing the visual of the entire harness at the same time, you're explaining what the harness is and why it exists. And then you go into why we're building it or how we how we like what its individual parts are, right, and why they're important, and just whatever information we intend to put in those sections". ("artists" is read as dictation for "harness".)

What round 9 does instead, read on the artboard:

- The explanation is two small paragraphs in a side column, next to a board of blank tiles.
- The full board, with all ten drawings, comes two sections later with no words on it.
- Why AI can't run on its own is two sentences.
- The background went. Round 1 said harness engineering is an established practice and that ours worked from ten parts of it. Now it is "Plenty of teams that work with AI have a harness".
- Nothing leads into the parts or says why they matter. The four steps of a screen come first and overlap the cycle after them.

The order he described:

1. **The whole harness on screen, and the explanation with it.** All ten drawings and their names, from the start. Beside or over it, large enough to be the main thing read: why AI can't do this on its own, what a harness is, where the idea comes from, why ours exists. Several beats, one picture that stays.
2. **Into the parts.** A line that takes the reader from the whole to its parts and says why they matter together. Then each part: what it is and why it is important. The seven with no section yet say what they are in the picture or in a line of their own until theirs is written.
3. **The sections** as they stand.

What happens to a screen and where he comes in only stay if they help 1 or 2. If they stay, they come after the whole and do not repeat the cycle or the final say.

Background, with sources, for the facts and not for the page to cite:

- The term spread in February 2026. Mitchell Hashimoto's post "My AI Adoption Journey" is the one most often credited and OpenAI published a piece on it the same month. Who said it first is disputed, so the page names nobody and gives no date. Seen in search summaries only: https://www.augmentcode.com/guides/harness-engineering-ai-coding-agents and https://www.i-scoop.eu/harness-engineering/. Open one before any fact from it is used.
- "each new session begins with no memory of what came before": Anthropic, https://anthropic.com/engineering/effective-harnesses-for-long-running-agents. Backs the line that AI forgets between chats.
- The ten parts came from slides he found. The page never presents them as invented at Mondai.

Tests before he sees it:

- Every beat of the explanation is on screen with the full board, never with blank tiles.
- A fresh reader, shown only the part before the first section, answers four questions from the page alone: why can't AI just do this on its own, what is a harness, is it something only this team does, and why does it have parts. All four right.
- The usual readers, humanizer and canvas guard.
