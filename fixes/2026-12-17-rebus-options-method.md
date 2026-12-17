# Fix: rebus round 1 came back as three timid tabbed options that ignored his references

Status: not verified

## Evidence
Bad output: the options page published 17 Dec (claude.ai/artifact/863hQsZract3C1US8XNo6p, site/dev/rebus at commit e6b1bc5). Three directions behind a tab bar: A a 64 px sentence with small grey X tiles, B "his tag frame scaled up, the words as outlined pills", C six centred sums. His words: "None of these like match the style of references enough", "I never asked you for do the chips", "I never asked for three options either", "we should be designing these in design canvas".
Expected: many directions on a design canvas, each built from what the references actually do: type that fills the frame, tight leading, cut out objects overlapping the words, letters swapped for pictures, mixed faces, footnote numbers, rotated words. His tag frame used as the content only.

## Chain
Input: yes. 16 photos and a screen recording in Rebus.zip, plus the tag frame. I viewed them only as two contact sheets of 420 px cells (four across), so the type scale, leading and how objects overlap the words were too small to read.
Instruction: two existed. tool-defaults references/options.md: "Design options (screens, pages, sections, styles) go on a design canvas he can open". His CLAUDE.md: "Design is explored in Claude Code first, on a canvas or a page I can open".
Loaded: options.md was read in full before building (this session). I then applied its next bullet ("Options that are not drawn on a canvas ... go on one page with a small tab bar") to a section design, which the first bullet had already routed to a canvas.
Conflict: options.md "No number given means three" against his ask for breadth; options.md "First round layout options are mid fidelity (real hierarchy and spacing, neutral colour)" pulled toward safe, neutral versions where his references are loud.
Enforcement: none. The tool-check script checks a page's chrome (scroll, collapse, saving), not whether the format or the number fits the job, and it passed.
Check: nothing compared the options with the references before he saw them.

## Causes
- Cause 1: reference analysis at thumbnail size. | For: both contact sheets were 420 px cells; my notes on each reference were one line ("inline images between words"); none of the scale, leading, overlap or letter swap traits made it into any direction. | Against: none found.
- Cause 2: wrong format and count from tool-defaults options.md. | For: I picked the tab bar page and three options, both lines from that file; the canvas line sat right above. | Against: the canvas line was there and I misread which bullet applied, so the file alone does not explain it.
- Cause 3: his tag frame read as a style reference. | For: direction B copied its pill shape. | Against: his message said the frame was a starting point for the words.
History: none for this section. The tool-defaults "three options" default has not been flagged before in this repo's fixes/.
Chosen cause: 1 and 2 together. Cause 1 produced timid directions, cause 2 the wrong format and count.

## Layer
Layer: 2
Why not earlier layers: layer 1 needs his call on which line wins in options.md (three by default versus breadth for design exploration), and that file lives in ritacompany/claude-harness, which this session can only read.
Replaces: n/a

## Check
Check: reviewer question for a separate agent: "Is each design direction on a design canvas, more than three in number, and does each one take at least two named traits (scale, leading, overlap, letter swap, mixed face, rotation, footnotes) from a reference he sent?"
Result on bad output: FAIL. Tab page, three directions, none at reference scale.

## Change
Files changed: none yet in the harness. Round 2 of the rebus is being made on a Design canvas from a full size read of every reference (this session).
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not run. The harness change needs his yes and a session with write access to ritacompany/claude-harness.
Before: tabbed page, A, B, C.
After: not verified.
Check result after: not run.
Second case: not run.
Enforcement test: n/a

## Report
Unverified: proposed harness change for his yes: in tool-defaults references/options.md, route any section, page or screen design straight to the design canvas and drop "No number given means three" for design exploration (breadth first, as his L3 rule says). Until then the only check is his eye.
