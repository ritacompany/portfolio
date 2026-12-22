# Fix: new CS3 sessions ask Chadwick what their own record already answers

Status: not verified

## Evidence
Bad output: the CS3 pickup session, 22 Dec, asked "When a design lead closes this case study, what is the one thing they should remember about you?"; "The four problem cards used to tie the whole page together, and they're gone. What should tie it together now?"; "Which of these real things could you still get your hands on for visuals later?"; "Your call: Should the harness get its own section again, right after setting it up?" His words: "yes duh? how do you not know that? ... why are you asking me shit like this without just checking the transcript data?"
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
Check: `python3 .claude/hooks/tests/record-before-asking-cases.py` runs the hook on the three questions he called out (the record cut at 22 Dec 19:00 UTC); each must exit 2 (blocked, with passages). Two new questions must exit 0.
Result on bad output: FAIL before the fix. With no hook in place nothing searched the record, so all four questions reached him (exit 0 on every one; there was no check to run).

## Change
Files changed: .claude/hooks/record-before-asking.py (new), .claude/hooks/tests/record-before-asking-cases.py (new), .claude/settings.json (Stop hook and PreToolUse on AskUserQuestion).
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done. A fresh CS3 session on this branch, given the pickup prompt and asked to continue, has not been run.
Before: four record-answered questions reached him in one sitting.
After: in the case test, three of the four block with passages from the approved outline and his messages; not yet seen in a live session.
Check result after: PASS on the case file ("CASES OK"); the AskUserQuestion path blocked the harness question (exit 2).
Second case: not done (CS2 record, words log site.md).
Enforcement test: the hook blocks a reply ending in "Your call:" about the harness section, and blocks the same text sent as a question card.

## Report
Unverified: whether a live session now stops asking. Known gaps: it missed the visuals question ("Which of these real things could you still get your hands on for visuals later?"), it blocked a new question about the blue tint (false positive, cleared with a "record: checked" waiver line) and it cannot read the Mondai repo. Needed: one fresh CS3 session run, watched for questions that reach Chadwick.
