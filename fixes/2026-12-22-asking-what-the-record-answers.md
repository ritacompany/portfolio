# Fix: new CS3 sessions ask Chadwick what their own record already answers

Status: not verified

## Evidence
Bad output, the CS3 pickup session, 22 Dec: "When a design lead closes this case study, what is the one thing they should remember about you?"; "The four problem cards used to tie the whole page together, and they're gone. What should tie it together now?"; "Which of these real things could you still get your hands on for visuals later?"; "Your call: Should the harness get its own section again, right after setting it up?" His words: "yes duh? how do you not know that? ... why are you asking me shit like this without just checking the transcript data?"
Expected: each answered from the approved outline (asks/wave4/OUTLINE.md, section 5 the harness), A4 in asks/APPROVED.md, his messages in .claude/harness/words/cs3.md, the transcripts and the Mondai repo team talk, with no question to him.

## Chain
Input: yes. Every source was in the repo; the pickup prompt listed them.
Instruction: the pickup prompt and his standing rules both say never ask what existing context answers.
Loaded: the session read the transcripts but searched only portfolio chats, and missed the Mondai team talk slides.
Conflict: the question box rule invites one question per reply, with nothing checking whether the record settles it.
Enforcement: none. The question-box hook checks only the shape of a question, never whether it is needed.
Check: nothing ran before he saw the question.

## Causes
- Cause 1: nothing outside the session searches his record before a question reaches him, so a session that thinks it is unsure asks | For: four questions in one sitting, each answered in files it had; the rule "read prior context" already existed and failed | Against: none.
- Cause 2: a session holds a summary of the record, not the record, so later decisions and other repos fall out | For: it missed the Mondai team talk and the merged section | Against: it had read both transcripts.
History: the 19 Dec handoff (BRIEF.md, PICKUP-PROMPT.md) and the read back quiz are instruction and self checks; this failure happened after them, so more instruction repeats a failed experiment.
Chosen cause: cause 1, the layer that can be enforced; cause 2 is reduced by the same hook surfacing passages at the moment a question forms.

## Layer
Layer: 4
Why not earlier layers: 1, nothing conflicts to remove; 2, the sources are right, the asking step skips them; 3, the step already sits in the right place, the reply.
Replaces: no instruction text added. One hook, record-before-asking.py, on Stop and on PreToolUse for AskUserQuestion.

## Check
Check: `python3 .claude/hooks/tests/record-before-asking-cases.py` (against the record before 22 Dec 19:00 UTC): the three bad questions must block, two new questions must pass.
Result on bad output: before the hook existed, nothing blocked any of the four questions (no check ran); with the hook the three cases block with passages from the outline and his messages.

## Fix
Changed: added .claude/hooks/record-before-asking.py and its cases; wired it in .claude/settings.json (Stop, and PreToolUse matcher AskUserQuestion). It searches his messages, the transcripts and the approved outline and change log for the question's rarer words and blocks with the matching passages; a session that still needs to ask adds "record: checked, <why>".
Instruction lines: +0 / -0. Net 0.
Known limits: keyword matching. It missed "Which of these real things could you still get your hands on for visuals later?" (his answer lives in a later message and the animation work, not in matching words), and it blocked a new question about the blue tint (a false positive, cleared by the waiver line). It cannot read the Mondai repo.

## Verify
Fresh run: not done. Needed: a fresh CS3 session on this branch, given the pickup prompt, asked to continue; record whether any question it sends him was settled by the record, and whether the hook blocked it.
Second case: not done. Needed: the same on the CS2 workstream (words log site.md or the CS2 record).
Before: four record-answered questions reached him in one sitting.
After: three of the four block in the case test; not yet seen in a live session.
