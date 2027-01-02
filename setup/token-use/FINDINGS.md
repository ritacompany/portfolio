# Why sessions fill up and slow down

Research for Chadwick, 19 Dec 2026. Nothing here has been changed; every change below is their call.

## The short answer

Every step a session takes (each tool call and each reply) sends the whole conversation back to the model. A session that holds 530,000 tokens re-reads 530,000 tokens on every step, so a small request late in a long session costs and waits as much as a big one. Three things make this setup worse than it needs to be:

1. **Sessions are kept going instead of restarted.** Compaction does not start until 784,000 tokens, so nothing ever trims them. The concept editor was resumed at 530,000 tokens for a small restyle; every step of that restyle re-read about 560,000 tokens.
2. **About 112,000 tokens are in context before any work starts**, and that block is re-read on every step: 30 to 40 percent of all reading in the sessions measured.
3. **Big text goes straight into the main conversation:** whole files printed with `cat`, whole files rewritten instead of edited, screenshots, an artifact read that returned embedded fonts, and hooks that block a big write so it gets sent twice.

## What was measured

Usage of 11 recent sessions, read from the session records on 19 Dec. "Context" is what the session holds now; "cache read" is the total re-read across all its steps.

| Session | Context now | Cache read in total | Output written | Read per token written |
|---|---|---|---|---|
| Portfolio: home rebus section layout | 522k | 192.1M | 471k | 408 |
| Research: rebus layout references | 431k | 96.9M | 359k | 270 |
| Research: design system case study visual library | 626k | 77.4M | 192k | 404 |
| Swipe: rebuild the editor's Swipe tab | 500k | 50.9M | 164k | 311 |
| Portfolio: concept animation editor | 532k | 48.9M | 229k | 214 |
| Portfolio: CS3 set up for AI, round 2 | 515k | 47.6M | 123k | 387 |
| Mondai: Q3 custom time on another action item | 431k | 44.7M | 60k | 747 |
| Mondai: inline notification layout | 502k | 37.5M | 126k | 298 |
| Research: showing a brand system's beginning | 348k | 31.9M | 130k | 245 |
| Portfolio: Marques animation teardown | 371k | 28.0M | 133k | 211 |
| Mondai: custom time handoff update | 340k | 17.9M | 65k | 277 |
| **All 11** | | **674M** | **2.05M** | **329** |

For every token the model wrote, it re-read about 330. Most of the usage goes on carrying the conversation from step to step, very little on the writing itself.

Every one of these sessions shows the same compaction setting: a 1,000,000 token window with automatic compaction at 784,000. None of them had reached it, so none had ever been trimmed.

### Where the context came from

A helper read the event logs of three sessions turn by turn. Figures marked measured come from the usage fields on each step; the split by kind is estimated from character counts.

**Fixed start (measured).** The first step of each session already held 112,000 to 114,000 tokens, before any work. It holds the system prompt, about 300 tool entries, about 220 skill descriptions, the connector instructions, both CLAUDE.md files and the per prompt hooks.

**Research: showing a brand system's beginning.** 112k to 348k in 17 minutes, 86 steps.
- Screenshots read in the main conversation: 21 images at about 2,300 tokens each (measured from the jumps), about 57k with other reads. Three sub agents read another 80 images in their own context, which is the right pattern.
- Shell output: about 50k. The biggest single outputs were a `git show` of a whole visual library file (6.5k tokens) and the tool-defaults starter kit and skill printed with `cat` (about 8k together).
- One 20,000 character file write was blocked twice by the first-touch hold hook. Each block returned a 10,000 character message, and the model sent the whole file again each time: about 30k tokens for one file.
- Other blocks: Agent calls refused four times for not naming Sonnet, once for the agent cap, once by the brief hook, and once by the unlazy Stop hook. Every block is one more step that re-reads the whole context.

**Portfolio: concept animation editor.** 112k to 588k over about 5 hours, 155 steps.
- 25 whole file writes totalling 249,000 characters (about 138k tokens), mostly the editor's script and patch scripts of 17,000 to 39,000 characters each.
- Shell output about 152k; file reads about 69k, including a 33,600 character saved tool result read back in full.
- The tool-defaults checker ran about 27 times; "check" appears in 43 commands. The same contact sheets were read three times each.
- It was at 340k after 19 minutes and 530k when it parked. The resume for the restyle started at 530k.

**Mondai: custom time handoff update.** 114k to 340k in 15 minutes, 63 steps, no images.
- One artifact read returned its 50,000 character limit filled with embedded font data. Font data packs about one token per character: the step added 45,900 tokens, the worst single step in all three sessions. Every later step re-read it.
- A 65,000 character transcript read in full (21.5k), two `cat` outputs of about 25,000 characters each (16.7k) and the humanizer skill (10.4k).

## What is injected automatically

Sizes measured from the files on main (tokens are characters divided by four).

| What | When | Size |
|---|---|---|
| `portfolio-rules.md` | every prompt | 3,037 chars, about 760 tokens |
| Usage check message | every fifth prompt while no usage numbers exist | about 110 tokens. It asks for a tool that cloud sessions do not have, so it never stops firing |
| fix-the-process reminder | only on prompts that report a problem | about 90 tokens |
| Portfolio `CLAUDE.md` | session start | 8,096 chars, about 2,000 tokens |
| Personal `CLAUDE.md` | session start | 9,679 chars, about 2,400 tokens |
| unlazy skill | forced by a Stop hook in any session that does work | 10,241 chars, about 2,500 tokens, plus the step the block costs and the gates file it asks for |
| humanizer skill | any copy, by rule | 29,632 chars, about 7,400 tokens |
| tool-defaults skill and starter kit | any tool or page, by rule | about 31,000 chars, about 8,000 tokens, usually printed with `cat` |
| first-touch and brief hold messages (CS3 branches only) | first edit to a workstream, briefs to agents | up to 10,000 chars each time they block |

The per prompt hooks are small. What costs is the skills that rules force into every session (unlazy, tool-defaults, humanizer: about 18,000 tokens when all three load) and the blocks, because each block adds a full extra step.

## Why a turn gets slower as a session grows

- **Every step re-sends everything.** The model has no memory between steps. Each tool call sends the entire conversation again, and the reply is generated against all of it.
- **The cache makes it cheaper, not free.** Reading from the cache costs a fraction of fresh input, but it is still charged and still counted against usage, and the model still has to attend to every token while it writes. A step at 560,000 tokens does about five times the reading of a step at 112,000.
- **It compounds.** A session that takes 155 steps and grows steadily pays for its early bulk 155 times. The concept editor's total of 48.9M equals 155 steps averaging 315k each, which matches what was measured.
- **Anything added early costs the most.** The 45,900 token font dump in the handoff session landed early and was then re-read on every later step, roughly 2M tokens on its own by estimate, about a tenth of that session.

A small request in a 530,000 token session is slow because each of its steps carries those 530,000 tokens.

## Changes, ranked

Each with what it saves and what it costs Chadwick. Savings are estimates from the figures above.

### 1. Start a fresh session for each new piece of work, and compact earlier as a backstop

- **Do:** when a piece is delivered or parked, the next request (a restyle, a follow up, a fix) goes to a new session with a short brief that points at the branch and the handoff file. Never resume a session above about 300k for small work. As a backstop, set `CLAUDE_CODE_AUTO_COMPACT_WINDOW` on the cloud environment (for example `400000`, which by the same 80 percent rule would compact at about 320k). The setting is present in the installed Claude Code; its exact behaviour should be tried in one session before relying on it.
- **Saves:** the restyle would have run at about 120k to 150k a step instead of 560k: roughly 75 percent less reading per step, and faster steps. Across the sessions above, most reading happened above 300k.
- **Costs:** a new session does not remember the conversation, so the handoff file and brief must carry what matters. Compaction drops detail and is a safety net, not the habit.

### 2. Keep bulk out of the main conversation

- **Do:**
  - Read slices, not files: `grep`, `head` or a line range instead of `cat` or `git show` of a whole file.
  - Change files with small edits instead of rewriting them whole. Keep patch scripts short or write them once and run them.
  - Look at screenshots and contact sheets inside a Sonnet sub agent that returns words, and never read the same sheet twice.
  - Never read an artifact or file that embeds fonts or images as text. Read its published file list or a named file instead.
  - Cut long command output to the lines needed.
- **Saves:** in the concept editor about 290k of its 475k growth was whole file writes and shell output; half of that avoided would have kept it near 330k instead of 530k, about 25 to 30 percent less total reading. In the handoff session the font dump alone was about a tenth of all reading.
- **Costs:** nothing for Chadwick. It is a working habit; the cheapest way to hold it is a line in `portfolio-rules.md` or a skill note, which is their call.

### 3. Stop hooks from making a step happen twice

- **Do:**
  - Make the first-touch hold fire before the model composes a big write, for example on the first Read or at the prompt, not on the write itself.
  - Shorten its block message to a pointer at the card file instead of 10,000 characters.
  - Make the unlazy Stop hook fire only for substantial work, which is what the personal CLAUDE.md already says ("A quick question or one small fix needs none"). The hook currently blocks any session that ran a shell command.
  - Fix the usage check, which asks every fifth prompt for a tool cloud sessions do not have.
- **Saves:** about 30k tokens per held write in the brand start session, plus one full context step per block. At 500k context each block is about 500k of reading. Unlazy in small sessions costs about 2,500 tokens plus one step.
- **Costs:** these hooks hold rules Chadwick asked for. Loosening them trades a little enforcement for speed, so each is their decision.

### 4. Cut the fixed start of 112,000 tokens

- **Do:** turn off connectors and plugins that cloud sessions do not use. Candidates seen in this session: the brand voice plugin (five of its connectors fail or need sign in), Desktop Commander (it works on the user's own computer) and any of Flora, Wispr, 21st or Refero that a given environment does not need. Review the 197 synced skills.
- **Saves:** unknown until measured. If it removes 15,000 to 25,000 tokens, that is saved on every step: about 2M to 4M tokens in a 155 step session.
- **Costs:** a connector that is off has to be turned back on when needed. Test by starting one session after the change and reading its first step size.

## Measured versus inferred

**Measured:**
- Context, cache read, cache write and output totals for 11 sessions.
- The compaction setting of 784,000 on a 1,000,000 window.
- The 112k to 114k first step size.
- Step counts and per step jumps for three sessions.
- Hook and rule file sizes; that the compaction settings exist in the installed Claude Code.

**Estimated from character counts:** the split of growth by kind (shell output, writes, reads, images), and the size of individual tool results.

**Inferred:**
- The savings figures for each change.
- How much of the 112k fixed start is connectors and skills versus the platform's own tools.
- How `CLAUDE_CODE_AUTO_COMPACT_WINDOW` behaves.
- That reply time grows with context size; it is consistent with the hour long restyle, but this session did not time steps.

Not measured: the text added by non-blocking prompt and tool hooks, because it is not recorded in the event log; the file sizes above stand in for it.
