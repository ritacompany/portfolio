# Brief: what the harness is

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

1. The case-study-canvas skill. It is the method: points, then versions A, B and C, checks, his notes, one round at a time.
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

- Do not change his canvas or the Flat board, and do not push to `claude/busy-hawking-pf14c4`, until he says yes in your chat. Until then show the versions on one private page of your own, in the look of the case study page, with the end of "Setting it up" above them so he reads it in place.
- Work on your own branch, `claude/cs3-what-the-harness-is`. It starts from the canvas branch, so the canvas files and the guards are there.
- Humanizer as the skill on every line. The three run reader check on the exact words he will see (`reference/cs2/reader-check/README.md`); a version that has not passed does not go to him.
- Gates first with the unlazy skill. One of them: a fresh reader who has seen none of this reads the page down to this section and explains the harness back correctly, with no hint.
- First reply to him: the versions, your pick with its reason and one question at most. No questions before that.
- No reminders, timers or PR watching.

## When he approves it

Save the exact words in `reference/design-system-cs/versions/` with one line on what each passage shows, commit and push, then message the lead chat, session `session_01NtNprsnDVfvksJij7CRdmq`, with the file path. The lead puts it on the page and times it.
