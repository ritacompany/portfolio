# Capabilities accordion review log

## Round 1
Fresh eyes: the 1440 clip hits the state list at 0, 1.5, 3.0 and 4.5 s with no pops, jumps or layout shift; cards stay, words fade with their panel, Development ends open; the phone stacks with nothing moving.
- P1: 4.5 s, end frame. Without the fourth panel, Development's content fills only the left ~500 px of its ~950 px panel, so the end reads left heavy. Brief correct; it is the composition question his own note raised (whether a panel should widen so the lines land on our grid). Left for his call on the clip.
- P1: 0.00 to 1.50 s. The hold is a third of the pin with nothing moving and the row sits low under 200 px of black. As the reference has it; kept for fidelity.
- P2: 4.25 to 4.50 s. Ghost "Digital De" letters sit close to the Development title at the end of the second closing. Same span fade, as the reference.
- P2: 390 wide. The uppercase description beside the card is the weakest text on the phone (6 to 7 short lines). Readable.
- P2: the dividers are Neutral/700 like the About rows, so they read faint at the start; the reference leans on its lines more.
Own checks: geometry check passes at 1440, 1680, 1199 and 1024 and catches 4 of 4 planted mistakes (short hold, off grid, no fade, phone still pinned); live page scrolled with Lenis on ends at 253, 233 and 953 px with no console errors.

## Round 2
Rebuilt from his Branch 1 About row in the MVP file (round 1 used Reform's content and our own styling, which he rejected).
Fresh eyes: the 1440 row matches his Figma start frame; ABOUT stays, DSGN GUY holds then narrows from 629 to 187 px with its words fading while NORMIE slides in; the phone stacks with every box readable.
- P2: 3.00 s. The closed DSGN GUY column is black above its card, so the card reads a little alone. As the brief: Reform's closed panels do the same.
Own checks: geometry check passes at 1440, 1680 and 1280 plus 1024, 390 and reduced motion, and catches 4 of 4 planted mistakes (short hold, Reform's closed width, no fade, still pinned below desktop).

## Round 3
His round 2 notes: ABOUT closes like the others with a card bottom left, a small About label top left like Reform's kicker, and the row sizes itself to the screen the way Reform's does.
Fresh eyes: the 1440 row matches his Figma frame; the hold, then ABOUT and then DSGN GUY closing to their cards while NORMIE fills, all land at the state list times with no pops; 1920, 1440 by 700 and the phone stack behave.
- P0 (closed, stale frame): 1024 by 768 at 50%, the About label was cut at the top. The still it saw was rendered before the 40 px top gap went in; re-rendered after, the label sits whole with 40 above and 40 below, and the geometry check asserts the label is never cropped at 1024 by 768.
- P1: 4.5 s. NORMIE's content is 629 wide inside a box about 1066 wide, so the right third is empty when the pin lets go. It comes from ABOUT closing like the others, which he asked for; noted in the style guide and left for his call on the clip. No end hold, matching Reform's timeline.
- P2: 1440 by 700. Row about 605 tall against Reform's 646, because our label gap and top gap take room first; nothing is cropped.
- P2: 390 wide. The small About label sits right above the big ABOUT title, so the word shows twice on the phone.
- P2: 390 wide. The description beside the card wraps to 8 or 9 short lines.
- P2: the hairline across the top of the row is his Neutral/700 frame line; intended.
Own checks: geometry check passes at 1440 by 900 and 700, 1920, 1280 and 1024 plus 390 and reduced motion, and catches 4 of 4 planted mistakes (ABOUT stays open, no scaling, no top gap, fixed row height).

## Round 4
Re-check of the round 3 P0 on frames rendered from the current page (1024 by 768 at 50%, 1440 by 900 at start and end, 1920 at 25%, 1440 by 700 at start).
Fresh eyes: all five frames hold the brief; the About label is whole with a clear gap above and below in every one and nothing is cropped that should not be.
- P2: 1440 by 700 and 1024 by 768. The visible gaps around the label read about 35 to 38 px because the 40 is measured to the text box, not the letters; the geometry check holds the 40 to the box.
- P2: 1440 by 900 at the end. A faint hairline at the right screen edge from NORMIE's border.
Own checks: as round 3; the clip and frames postdate the last page change.

## Round 5
His round 3 notes: the About label in normal case, the last frame filling the screen, every line Neutral/700, no card in ABOUT, and a blank white ending section. The clip now runs 10.5 s, through the white ending.
Fresh eyes: every change is there; nothing pops, re-wraps or crops; the timing matches the state list; the white ending rises smoothly from the pin release; NORMIE's description keeps its three-line wrap while the box grows and runs to the right padding at 1440, 1920 and 1024.
- P2: 3.00 to 4.50 s. The closed ABOUT column is an empty black strip now that it has no card; that follows from his call. The state list's card wording for ABOUT is fixed.
- P2: about 10.30 s. A faint dark line at the top of the screen is the row's lower edge leaving as the white rises; intended.
- P2: 1440 end. NORMIE's description runs about 140 characters a line at full width, long for body text; it is what filling the screen means with his copy as set.
Own checks: geometry and round 4 checks pass at 1440 by 900 and 700, 1920, 1280 and 1024 plus 390 and reduced motion; the round 4 check catches 6 of 6 planted mistakes (label in capitals, ABOUT line Neutral/675, card back in ABOUT, NORMIE content at 629, NORMIE content reflowing, ending black) plus a line at the screen edge, 7 in all.

## Round 6
His round 5 note: the ending is Reform's blue "Start a project" panel, a fourth panel in the row, not a section after it ("It's literally just a panel"). Rebuilt: NORMIE closes too, a white blank end panel slides in from off the screen and fills the row; 12 units in a 200vh section as Reform's; the separate white section is gone.
Fresh eyes: the end panel matches the reference's blue panel in structure; timing holds at every state list time with no pops, jumps or re-wraps; no section after the row at 1440 or 1920.
- P1: 3.0 to 6.0 s. A blank white panel reads as background being uncovered rather than a box arriving; the reference's panel carries copy clipped by its edge. Blank and white are his calls ("I haven't decided what I want to put there yet"); left for his content.
- P1: 6.0 s. White against the near black page is a harder jump than Reform's blue on cream. His colour call; kept.
- P1: 390 wide. The blank white panel at the foot of the stack reads empty. Same cause.
- P2: 3.0 s. The white sliver shows on the 3.0 s frame itself; state list wording fixed.
- P2: 1024 by 768. The boxes keep their 1440 sizes, so the panel enters later (about 4.4 s) and slides in over a shorter span, as Reform's tablet sizing does.
- P2: NORMIE's Neutral/700 line barely shows against the white; the panel edge itself marks the box.
Own checks: geometry and round 4 and 5 checks pass at 1440 by 900 and 700, 1920, 1280 and 1024 plus 390 and reduced motion; the round 5 checks catch 5 of 5 planted mistakes (NORMIE not closing, panel not white, a separate section in place of the panel, the old 175vh section, copy in the panel).

## Round 7
His ask: make it something he can open and scroll from either account and feel the interaction. live.html is the page in one file (fonts, GSAP and Lenis inside), published as an artifact on his main account and committed for the other one.
Own checks: a live check with real wheel scrolling and Lenis on found the boxes trailing the scroll by one frame (they redrew on the scroll event, a frame after Lenis moved the page); fixed by drawing on Lenis's own scroll callback. The tool check found the pill labels at 10.7 px on 1280 wide screens; they now never go under 12 px. The live check catches 4 of 4 planted mistakes (Lenis off, the one frame lag back, Satoshi missing, the pin off), and the file passes in a sandboxed frame under a strict content policy like the artifact viewer's.
Fresh eyes: a separate reviewer scrolled live.html with a real wheel at 1440, 1280 and 1024 and as a 390 phone. The row holds at the screen bottom for the whole pin, the boxes close in order with no jumps or backward moves, the largest move per frame is 31 to 39 px, pills read at 1280 and the phone stacks and stays still.
No problems found.
