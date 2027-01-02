# Hooks that get it right the first time

19 Dec 2026. Every hook keeps its rule and holds it as strictly as before. What changed is when a hook speaks and how much it says, so the first attempt already complies and nothing is sent twice. Nothing is merged: this branch and the harness patch wait for Chadwick.

## What changed

Tokens saved are per block avoided. Every block also costs one extra step that re-reads the whole conversation (300k tokens of reading in a 300k session); that comes on top of each figure below.

| Hook | Rule it holds | What changed | Test that proves it still catches a violation | Saved per block avoided |
|---|---|---|---|---|
| `first-touch.mjs` (harness kit, CS3 branches) | The first change to a workstream happens with its card, sources and his words in view, and again after he says something new | The card and his words now arrive on the first Read of a file in the workstream (or one of its sources), alongside the read and with no block. The write hold stays as the backstop and says in two lines which read brings them. Measured on the CS3 setup: the hold went from 9,804 characters to 294. | `kit-cases.mjs`: a first change with no read is still held; a source still unread still holds; words filed from another chat still hold; the release after three holds still works | About 7,400 tokens: the 2,450 token card no longer rides in the hold and the write (5,000 tokens for a 20,000 character file) is not composed twice. The case in the findings sent one file three times, about 30k |
| `words.mjs` (harness kit) | His messages are filed verbatim; the card stays in view while working | When his new message arrives in the workstream the chat is in, the prompt already shows it with the card, so it counts as delivered and the next change is not held to hand over the same words. A message naming a workstream the chat has not opened gets one line on how its card arrives and what a brief for it carries. | `kit-cases.mjs`: words from another chat still hold the change until a read hands them over | One held write per message he sends mid work: the write plus about 2,000 tokens of words |
| `brief.mjs` (harness kit) | A brief that hands out work carries his words verbatim, the words file and the sources | The hold now carries only what is missing, ready to paste, instead of every earlier word up to 8,000 characters. The rule itself is told before, in the card on read and in the line at the prompt. | `kit-cases.mjs`: a brief without his words is still held; Owns: none still does not excuse handing out a workstream's files; a follow up still needs his new message | Up to about 2,000 tokens of hold message, plus the brief not being resent when the rule was known first |
| `kit-relay.mjs` (harness, computer) | The kit runs for chats opened outside the project | Relays the new Read delivery as well. Plugin, `install.sh` settings and `kit/install.mjs` wire the Read hook. | `kit-relay-cases.mjs`: a first change from outside with no read is still held; `run.sh` | As first-touch |
| `unlazy-every-turn.mjs` | Substantial work loads the unlazy skill and writes gates; a quick question or one small fix needs none | Now holds exactly that scope (see below) instead of any turn that ran a shell command. A new PostToolUse note says so once, the moment a turn becomes substantial, so the skill loads before the work. Block message cut to one line. | `first-time-cases.mjs`: three files, an agent, a process file, twenty tool calls or his ask for unlazy are each still blocked; compaction still needs a reload | About 2,500 tokens (the skill) plus the step, on every small turn that used to be blocked; on substantial turns, the redo after the done claim |
| `usage-checkpoint.mjs` | CS2 is checkpointed at 75% of the 5 hour limit and stopped at 90% | The ask for usage numbers names a desktop app tool. In cloud sessions, which do not have it, the ask is skipped. Where the tool exists it still asks. Thresholds still fire on any numbers that do arrive. | `first-time-cases.mjs`: high usage in a cloud session still forces the checkpoint; on a computer the ask still appears | About 110 tokens every fifth prompt, plus the step spent hunting for a tool that is not there |
| `cs2-cost-guard.mjs` | Agents run on Sonnet or Haiku unless he asks for Opus, at most three a turn; a process doc is edited only with fix-the-process loaded | Tells the agent rules once per session at the prompt (about 50 tokens) and, on the first read of a process doc, says fix-the-process comes before editing it. The refusals are unchanged. | `first-time-cases.mjs`: an agent with no model, a fourth agent and a process doc edit without the skill are each still refused; `cost-guard-cases.mjs` | The brief resent (250 to 1,000 tokens) per refused Agent call; the findings session had four. For a process doc, the edit resent |

## The one change in rule scope: needs his yes

Everything above changes timing and wording only. This one changes what the agent model rule allows, so it is its own commit and does not land without Chadwick's yes.

| Hook | Rule before | Rule now | How it decides | Test |
|---|---|---|---|---|
| `cs2-cost-guard.mjs` (pre, Agent) | Sonnet or Haiku only, unless his message says Opus (3 Nov fix) | Matches his personal CLAUDE.md: "Haiku or Sonnet for mechanical work (extraction, measuring, quote checks), the main model for building, critique and judgment", with the label checked, not trusted (his words, 21 Dec: "make it label its work honestly") | Every Agent call names a model. Sonnet or Haiku always pass. Any other model needs a line `Kind: building`, `Kind: critique` or `Kind: judgment`, and the hook checks it against the word lists in `.claude/hooks/agent-kinds.json`: judgment words count in the prompt only, mechanical words in the prompt or the description, so a word in the short description can catch a mislabel but never carry a brief. It passes only when the prompt asks for judgment work (build, write the copy, draft, design, critique, review, judge, decide, choose, compare options, score, assess, recommend, propose, or make, create, craft, shape, refine, improve or fix followed by what to work on, so "make the story tab" counts and "make sure" does not) and for no mechanical work (extract, measure, count, take screenshots, describe each image, open each page, quote or claim checks, list every, copy files, rename, search for, fetch, download, transcribe). Mechanical words only: refused as mislabelled. Both: refused, split the mechanical part into a Sonnet agent. Neither: refused. No model: refused. His message asking for Opus still lets any agent through. The count limit per turn is unchanged. His fresh tester step (harness tool-defaults, 28 Dec) is known by its prompt's fixed opening line, "You are the first person to use a tool before its owner does.", and passes on any named model without a Kind line, because taking screenshots is how those testers judge. Every call that would run on the main model is logged to `.claude/logs/agent-models.jsonl` (time, model, Kind line, words matched, pass or refuse, reason), kept in git. The repo is public, so the log never holds a description, brief text or session id. | `first-time-cases.mjs` with real briefs from git (`tests/fixtures/agent-briefs.json`): the visual library brief that describes every screenshot, labelled judgment, is refused; the claim check brief labelled critique is refused; the independent scorer brief and the CS2 calendar build prompt pass; scorer plus claim check is refused with the split message; a log line is written for passes and refusals and holds no description or session; the harness fresh tester prompt passes on the main model and is refused with no model, and its opening line buried in another brief excuses nothing. Positive control: the 20 Dec guard fails all six of those refusal and log cases. From the 21 Dec live test: "Make the story tab" labelled building passes and a judgment word only in the description is refused; the previous commit fails both. From the 2 Jan recheck against his current rules: the fresh tester prompt and the public log cases fail on the 21 Dec guard. Earlier catches still hold: no model, unmarked Opus, a fourth agent, a process doc edit |

The word lists were tuned on those real briefs: nouns that only mention a screenshot or a design system do not count, only requests for the work. Word lists cannot read intent, so a brief written to dodge them could still pass; the log is the check on that, since Chadwick can read every label and the words it matched after the fact. Tune the lists in `agent-kinds.json`.

## Hooks left as they are

Each of these either never blocks, already tells its rule before the step or blocks after the change has landed so nothing big is resent.

| Hook | Rule it holds | Why it is unchanged | Test |
|---|---|---|---|
| `portfolio-rules.md` (printed at every prompt) | The standing rules | Injection only, never blocks | none needed |
| `remind.mjs` (fix-the-process) | A reported failure goes through fix-the-process | Speaks only on matching prompts, never blocks | none |
| `archive-guard.sh` | The verbatim evidence files are never edited | Short refusal; the rule is in the project CLAUDE.md read at session start | unchanged code |
| `record-intake.sh` | An inference is never filed as his decision | Short refusal on a narrow file | `intake-probe.mjs` |
| `cs2-copy-guard.mjs` | CS2 copy passes its checks before it lands | Its reasons are the fix list; WORKING_LOOP and the canvas skill state the checks first | unchanged code |
| `canvas-copy-guard.mjs` | Canvas copy passes the copy checks | As above | unchanged code |
| `case-study-canvas-guard.mjs` | Case study canvases follow his block anatomy | The skill it requires is loaded first by CLAUDE.md | `case-study-canvas-guard-cases.mjs` |
| `figma-home.mjs` | Each Figma account works in its own home file | CLAUDE.md tells every session to call whoami first | `figma-home-cases.mjs` |
| `figma-build-gate.mjs` | Figma is built only when he says build | Depends on his message, which cannot be known earlier; short refusal | unchanged code |
| `figma-copy-match.mjs` | Text sent to CS2 frames is the approved copy | Lists only the strings at fault | unchanged code |
| `site-review-gate.mjs` | The shipped site changes only after his yes | Depends on his yes; short refusal | `site-review-gate-cases.mjs` |
| `tuner-panel-guard.mjs` | Tuner pages use the shared edit panel | Fires after the write lands, so the fix is a small edit | unchanged code |
| `copy-check.sh` | No dashes in new copy | Fires after the write lands and quotes the offending lines, so the fix is a small edit | unchanged code |
| `cs2-unpushed-guard.mjs` | CS2 work reaches GitHub main | Asks for a push, nothing is resent | unchanged code |
| `question-box.py` | A closing question uses the box | The rule is printed at every prompt in `portfolio-rules.md` | `question-box-cases.py` |
| `usage-statusline.mjs` | Feeds usage numbers to the checkpoint | Status line, not a hook | none |
| `turn-check.mjs` (harness, computer) | No dashes, no Oxford comma, the footer, nothing unasked | Rules are in the personal CLAUDE.md at session start; its block is a few lines | `turn-check-cases.mjs` |
| `unlazy-stop.sh` (harness, computer) | A done claim needs met gates | Blocks only when a gates file has unmet gates, which is the rule's own scope | unchanged code |
| `usage-guard.sh` (harness, computer) | No new agents past the weekly stop level | Reads a saved figure and never asks for a tool | `run.sh` |
| `auto-update.sh` (harness, computer) | Keeps the harness current | Never blocks | `auto-update-test.sh` |

## How the unlazy hook decides substantial

The rule, from the personal CLAUDE.md: "Substantial work (a build, an audit, research, a process change) writes its gates first with the unlazy skill. A quick question or one small fix needs none."

A turn runs from his latest typed message. It is substantial when any one of these happened in it:

1. An agent, workflow or cloud session was started, since handing work out is never a small fix.
2. Three or more different files were written or edited (a build).
3. A process file was written or edited: any CLAUDE.md, anything under `.claude/` or a WORKING_LOOP, LEDGER, TRACKER or *_PROCESS doc (a process change).
4. Twenty or more tool calls, not counting bookkeeping tools (Skill, ToolSearch, task lists, WrapUp). This catches research or an audit, whether it runs on searches, reads or the shell.
5. His message asks for unlazy.

Anything short of that passes: a question, a lookup or a fix to one or two files with a test, a commit and a push. unlazy loaded anywhere since the session started or last compacted still counts.

Run against the old hook, the same cases show it blocked a one file fix and a turn that only ran `git status`, which the rule exempts, and let twenty searches through with no skill, which the rule covers as research. The new hook gets all three right.

## Where it stands

- Portfolio hooks: changed on this branch with a new suite, `.claude/hooks/tests/first-time-cases.mjs`. Every suite in `.claude/hooks/tests` passed before and after.
- Harness kit: merged into ritacompany/claude-harness main as PR #18 on 2 Jan 2027, after main was merged into it and every harness suite passed. The CS3 branches pick it up by running `node kit/install.mjs` there again, which also adds the Read hook to their settings.
- Agent models: the guard and his personal CLAUDE.md disagreed. The proposed alignment is the section above and needs his yes.
