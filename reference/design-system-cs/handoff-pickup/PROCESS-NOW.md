# How a block is worked today

**Guard** means `case-study-canvas-guard.mjs` or a hook refuses the mistake. **Me** means nothing refuses it. The guards only run in a chat opened on the portfolio repo. This pickup chat was opened one folder up and the words log did not record its first message, so treat every line here as **Me** in this chat.

## The loop
- One block at a time, in page order unless Chadwick names another. **Guard**: versions of two blocks are refused. [D40, `../../../.claude/hooks/case-study-canvas-guard.mjs`]
- An approved outline comes before any copy. **Guard**. [D1, `../../../.claude/hooks/cs3-stage-gate.mjs`]
- Read the canvas notes, the section above and Chadwick's earlier words on the topic first. **Me**. [D49, `../../../.claude/skills/case-study-canvas/SKILL.md`]
- Walk both tactics banks for the section before its copy, with reasons recorded. **Me** per section; the script checks a walk once it exists. [D41, `../../../docs/tactics/PROCESS.md`]
- Write the brief (**Guard**), then the points (**Me**), into the block's versions file before drafting. [`../../../.claude/skills/case-study-canvas/SKILL.md`]
- Three versions that say different things while the copy is open. **Guard**: more than 70% shared words is refused. [D39, `../../../.claude/hooks/case-study-canvas-guard.mjs`]
- Once one is picked, refine only that one unless new versions are asked for. **Me**. [D39]
- Layout waits for the end, on Chadwick's other Figma account. While the copy is written, say which ideas need a visual and what it must show. **Me**. [D39, `VISUALS.md`, `../asks/source/2026-12-22-messages.md`]
- On approval the version moves into the Master and the versions come off. **Me**. [D40]
- Save each round in the versions file, commit and push. **Guard** for unpushed work. [`../../../.claude/hooks/cs2-unpushed-guard.mjs`]

## The words
- Humanizer runs as the skill on every line, every round, before each publish. **Guard**. [D28]
- Headlines are exactly three lines. **Guard**. [D29]
- No reversals and no two beat lines. **Guard** for the patterns it knows, **Me** for the rest. [D30, `../../cs2/check-copy.mjs`]
- No dashes, Oxford commas, quotes or colleague names. **Guard**. [`../../cs2/check-copy.mjs`]
- No sources line. **Me**: the guard skips those lines. [D31]
- No specific numbers in setting it up; counts belong in already built. **Me**. [D27]
- Tokens are named, never explained. **Me**. [D26]
- Planned work, never a repair. **Me**. [D10]
- The system is Chadwick's; the idea of Mondai is not. **Me**. [D7, D11]
- Chadwick's notes are never mined for their thinking. **Me**. [D46]
- The reader check runs three cold readers on the exact words before a round is shown. **Hook** in a chat opened on this repo, **me** by hand anywhere else. [D32, `../../cs2/reader-check/README.md`]

## The look
- Capitals on labels only. **Guard**: capitals above 14px are refused. [D33]
- No strokes. **Guard** for solid 1px lines on versions; **Me** for the Master and outlined boxes. [D34]
- Layouts start from Chadwick's presets or something new. **Me**. [D38]

## Working with Chadwick
- Short chat replies; round notes and questions sit on the canvas above their frame. **Me**. [D42]
- Fix what they call wrong without asking. When they ask to have the problem named first, name it first. **Me**. [D43]
- Hand edits on the canvas are kept: read the live canvas before every publish. **Me**. [D15, `../draft/HANDOFF.md`]
- One lead at a time. **Me**. [D45]
