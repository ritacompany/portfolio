# Rebus composer: every ask, one row each

His words from 22 Dec (chat), 19 Dec (canvas comment) and his answers to the four questions on 22 Dec. Each row is its own
need, with what the tool does for it, what goes past the ask and the test that proves it (check/asks.mjs; G1 is check/fidelity.mjs).

| # | His words | What he gets | Past the ask | Gate |
|---|---|---|---|---|
| A1 | "pickup on the rebus work" / "this is literally the source this is not fresh design" | The tool opens his Rebus section canvas boards themselves, his own hand edits included | A pixel comparison of every board against the canvas | G1 |
| A2 | "free transform tool" | Handles on anything selected: scale, stretch, rotate, move | Snaps to the site columns and to neighbours; arrow keys nudge | G2 |
| A3 | "exposes all dimensions that control the composition, overall design and visual harmony" | Line spacing, gaps, margins, where lines start, frame height, type, pictures, colour for the whole board | Live white space and balance readout, one click line up to the grid, one click even spacing | G3 |
| A4 | "for text to play with dimensions" | Size, width, height, letter spacing, slant, weight, rotation | Same controls act on one word or all of them | G3, G4 |
| A5 | "individual elements to be able to be selected as well as groups" | Click, shift click, marquee, layers list, group and ungroup | Double click goes inside a group; select everything like this | G5 |
| A6 | "sizing for images, etc" / "controls for things like image sizing" | Width, height, shape, corners, fit, zoom, focus point | Size to the capitals, or two lines tall, in one click | G4, G6 |
| A7 | "a way to upload imagery for each imagery element" | Upload, drop or paste on any picture | Drop many at once and they fill the empty pictures in order; reuse from a shelf | G6 |
| A8 | "decide how many images are in the entire rebus" | A picture count for the board | Removing a picture keeps it, image included, for when the count goes back up | G7 |
| A9 | "frequency of them appearing" | A picture every 1 to 6 words, and how many each time | Between words, inside words as a letter, or both | G7 |
| A10 | "general text editing tools" | Edit words in place, font, weight, case, alignment, add and delete text | Swap any letter for a picture; split a phrase over two lines or join it | G8 |
| A11 | "all text should be trimmed to the baselines" | Every text box runs from cap top to baseline, so handles, gaps and snapping use the letters | Measured per font | G9 |
| A12 | "interface needs to be very clean ... extra emphasis on the ux and organization" / "things should be grouped together" | Four groups, always in the same place: Layout, Type, Pictures, Colour. They act on the selection, or on the whole board when nothing is selected | Picking a word opens Type, picking a picture opens Pictures | G10 |
| A13 | "full screen, fully responsive" / "i should be able to full screen it and see what it feels like on my viewport" | The tool fills the window; Full screen shows the board alone at his real viewport, scrolling like the page | Uses the tablet or phone version when the window is that narrow | G11 |
| A14 | "shouldnt have to do a lot of screwing around and scrolling around to find things" | No panel scrolls at laptop size | Number keys 1 to 4 switch groups | G10 |
| A15 | "present three options for each tablet and phone breakpoints independently" | Three tablet and three phone layouts per board, each editable on its own | Redraw from desktop without losing the others | G12 |
| A16 | "see all the colors in the frame and ... modify all reds at once" (19 Dec, canvas) | Every colour in the frame with a count; change one and every use changes | Across every board at once if wanted | G13 |
| A17 | Reflow until I drag (answer) | Lines close up by themselves; a dragged element comes loose | Put back in its line | G14 |
| A18 | Drop the rules (answer) | Nothing warns or blocks | | G14 |
| A19 | "how we have been designing tools recently" | Same shell and parts as his recent tools, his dark rounded Aspekta look, autosave, send back | | G15 |
| A20 | "all the proper checks and harness" | This list, the gates and a real browser test per row | Planted mistakes prove the tests can fail | G3 in GATES.md |
| A21 | "hide and close it but i can expand or open something with a tag for each separate text piece ... add or reduce as we go ... edit the content in the chip to modify text" (22 Dec, mid build) | A Tags strip under the top bar, opened and closed with one button: a chip per piece of text, typed in to change the board, × to take out, a box to add | Taken out tags stay as chips and come back exactly where they were; a change of words reaches the edited tablet and phone takes too | G17 |
| A22 | "why re the strokes not filling and leaving gaps even at 0 gap setting" (23 Dec) | On ruled and banded boards every line has its own cell, and cells always meet whatever the spacing, tags or space above | Pictures and captions keep their place in the cell, a new tag gets its own rules, and boards already saved with gaps are closed up on opening | G21 |
| A23 | "i need the ability to align to top and bototm with a specific margin changing edit right now u only have align fo horizontal" and "its just supposed to be for the main text" (23 Dec) | Up and down next to Across moves the main text alone to the top, middle or bottom of its row (or of the frame when the board has no rows), with a Text margin slider under it | The margin holds when line spacing, type size or the frame changes; a single piece can be held to a frame edge too | G22 |
| A24 | "can u comebine the rebus tools", then his review decisions (23 Dec): 51 "green with cututs", 52b original "but text like the edit and the bottom spacing thing of the new one", 58 one tag per line, 52, 58.5 and 59 "we dont need these anymore" | Current boards lists those three and nothing else; the tool opens on 51 | His saved copies of the old boards are untouched under Earlier rounds | G23 |
| A25 | "give me controls for the border of the images" | Border thickness, colour, edge and shadow, for every picture or just the selected ones | The border follows the cutout's own outline; plain picture boxes get one too | G24 |
| A26 | "is it possible if i upload png images to replace sme of these ... mess with the settings of the strokes" | An uploaded PNG takes a cutout's place, keeps its size, spot and border, and the border follows the new outline | Empty space around the PNG is trimmed on the way in | G25 |
| A27 | "those like small labels for each section are weird ... they need a line above" | Every label row on 51 has a line above and below it | | G23 |
| A28 | "stop the animation on them for now" | Nothing on 51 moves, full screen included | | G23 |
| A29 | "jsut let me control the position of each image in each frame" | Drag any cutout, or set Across, Up and down and Angle for it in its row | Words stay put, and a cutout keeps its place in its row when the spacing changes | G26 |
| A30 | The interactions half of the combined tool, still open for 52b and 58 | Layout has an Interaction list for those boards; full screen plays it on his edited board | Still is the default; the choice is saved and goes back with Send | G27 |
