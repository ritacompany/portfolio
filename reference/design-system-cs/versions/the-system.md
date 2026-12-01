# The system, round 1 (1 Dec)

The block straight under the hero (his ask, 1 Dec: "start the next block under the hero"). On the 1 Dec skeleton
the row under the hero was "The system" split four ways (grid, colour, components, type). Here it is one block with
four numbered sub points: a standalone colour section was rejected on 23 Nov, and CONTEXT.md section 2 calls the
system "not a normal section", shown whole with his rules as short captions. The open pick on the old skeleton
(which parts we show) is answered by these four. The master holds the hero as it stands; it reads as the line before
this block ("AI agents build screens straight from it, under my review").

His Figma frame "WIP Mondai design system case study" (Portfolio Design, page VC, 4665:16858) is still template
text, so the master is drawn from the canvas hero. Layouts come from the pool (Case study layouts, page VC): T3I
(Midjourney 05, 3155:1301), T3I l2 (Robinhood 07, 3169:3642), T3I l4 (Robinhood 09, 3169:3650), scaled to 40px margins.

## Points

Images the points need: three. The grid on a real screen (A), the components in colour (B and C together, so colour
is shown on the parts that use it rather than as swatches), a page AI wrote set in the type (D).

- **A. Grid.** Decided: 12 columns, gutter 24, margin 48; page margins land on column edges 48, 176, 304, 432, so
  content stays on the grid at every margin. Weighed: margin 0 (content 24 from the sidebar; the next margin, 136,
  gave up a column and a half) and 40 (columns 105.33 wide). 48 won as the smallest step with whole pixel columns;
  he approved it on 26 Sep from previews of five real screens. CONFIRMED: mondai/reference/DECISIONS.md 23 Sep
  (lines 479 to 484) and 26 Sep (lines 543 to 546).
- **B. Colour.** Decided: black with green as the one accent, for attention and action; magenta second, for tasks
  carried into a new week; dark only. Weighed: orange (alerts) and red (errors) for carried tasks; magenta won
  because a carried task is not an error and it sits softer with the green and black. CONFIRMED: his words 28 Apr and
  6 May (realign/CONTEXT.md, His words); PRODUCT_KNOWLEDGE_ARCHIVE.md line 132 and PRODUCT_RULES.md line 33
  (rollover is magenta, never orange or red); DECISIONS.md 2 Oct (dark only).
- **C. Components.** Decided: outside a container a button is one or two columns wide, never hug, starting on a
  column edge; chips and badges one component with two variants, each with a written use case; 105 of 106 components
  carry a description. Weighed: buttons sized to their labels (80 of 145 hugged on one screen, edges between columns,
  broke responsiveness). CONFIRMED: DECISIONS.md 25 Sep (line 530) amended 26 Sep (104 or 232); CONTEXT.md 25 Apr;
  NUMBERS.md N22.
- **D. Type.** Decided: the task pages are written entirely by AI, so he designed text block styles and templates the
  content drops into; every text style bound to a size variable (19 of 19); sentence case throughout. Weighed: not in
  the record for the templates. CONFIRMED: CONTEXT.md May to Jun; NUMBERS.md N24; DECISIONS.md sentence case
  (line 731). PARAPHRASE: "task pages" for Action Item pages, so a stranger can follow.

Left out on purpose: how values were set in sessions (no process story), the AI's 40/80/160 grid (not his and a
failure arc), gold, token naming (21 Nov: reads junior).

## Version A · T3I three media and body · the four parts in page order
Covers: A, B, C, D.
Eyebrow: The system
Headline: Every Mondai screen is built from four parts: a grid, a few colours, components with rules and type for pages AI writes.
Images: grid screen (top left square), components in colour (top right square), AI written page (bottom left square). Text in the fourth cell, two columns.

## Version B · T3I l2 one wide media over two · leads with colour and components
Covers: B, A, C, D (grid moved before components after the reader check, so column edges are set up before buttons use them).
Eyebrow: Foundations and components
Headline: Each part of the system holds a call I made: which colour means action, where a margin sits and how wide a button is.
Images: components in colour (wide, top), grid screen (square), AI written page (short, right). Text under the short image, two columns.

## Version C · T3I l4 two media, text and a small media · leads with the pages AI writes
Covers: D, A, C, B.
Eyebrow: The system
Headline: Some Mondai pages are written entirely by AI, so the grid, colours, components and type had to carry my rules on their own.
INFERENCE in the headline: "had to carry my rules on their own" (CONTEXT.md, What makes it his).
Images: AI written page (square), grid screen (square), components in colour (small, right of the text).

## Sub points as published (1 Dec). A and B share this text; C differs where marked.

Grid · A margin always lands on a column edge
The grid has 12 columns, 24 pixel gutters and a 48 pixel margin. Page margins sit at 48, 176, 304 or 432, each on a column edge, so content stays on the grid whichever margin a screen uses. A margin of 0 put content 24 pixels from the sidebar, and 40 made columns 105.33 pixels wide. 48 is the smallest margin that keeps every column a whole number of pixels.

Colour · Green is the one accent
The product is dark only, and green is the only colour that draws the eye or marks an action. Magenta comes second and marks work a person did not finish and carries into the next week. I chose it because carrying work over is not a mistake, and magenta sits softer against the green and black than the orange we use for alerts or the red we use for errors.

Components · Every component has a size and a use
Outside a container a button is one or two columns wide and starts on a column edge. When buttons sized to their labels (80 of 145 did on one screen), their edges fell between columns and the layout broke when the screen resized. Chips and badges are one component with two variants, and I wrote the use case for each. 105 of 106 components now say when to use them.

Type · Type for pages AI writes
A and B: Each step in a person's plan gets its own page, written entirely by AI, so I designed the text styles and templates that writing drops into. The styles keep that writing consistent: all 19 are tied to a size variable, and everything is in sentence case, with capitals only where a sentence would have them.
C (its headline already says AI writes the pages): Each step in a person's plan gets its own page, and I designed the text styles and templates the AI's writing drops into. Then the same second sentence.

Sources: Mondai design decision log, 23 Sep to 2 Oct 2026; my design chats, Mar to Jul 2026; Figma library audit, Nov 2026.

## Checks (1 Dec, lead session)
- Facts rechecked in the Mondai repo: DECISIONS.md 23, 25 and 26 Sep and 2 Oct; PRODUCT_KNOWLEDGE_ARCHIVE.md line 132. Grid reason now from the 26 Sep entry ("the smallest spacing step that gives whole pixel columns") in place of how he approved it.
- "Task" removed everywhere: PRODUCT_KNOWLEDGE_ARCHIVE.md line 15, an Action item is "never called a task". Now "step in a person's plan" (PARAPHRASE, plain words for Action Item).
- Reader check round 1 (reader-check/2026-12-01): flagged the approval line as process, "dark only" repeating black, chips and badges under a buttons title, column edge used before the grid in B, and C's type line repeating its headline. All fixed.
- Reader check round 2 (reader-check/2026-12-01b): those cleared; flagged "task" as an unexplained product term and the size variable line not following from the AI pages. Both fixed; a third round is held for him by the hook, so these last two fixes are not reader checked.
- Copy check: check-copy.mjs --fragments on the extracted copy, CS2COPY_PASS. Canvas guard run on the publish set, exit 0.
- Humanizer: the test session's pass; the edits since are small and in the same register.
