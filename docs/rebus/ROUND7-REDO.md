# Round 7 redo: adapt the reference's layout, not just its type size

His call, 18 Dec, on the first round 7: "these are also just a lot of random shapes all left aligned with text at
different sizes. these aren't rebuses anymore ... u took no influence from the layouts whatsoever which is a primary
thing ur supposed to be doing here: figuring out layouts based on inspiration and figuring out how to adapt the text
sizing to maintain a similar balance of white space and text. influenced by things like letter spacing too ... the
black section with lines on top, the spacing on top and bottom of red section, the pattern with the small text ...
none of it is here." The first version is kept in `canvas/round7-v1/`.

## What a board must do

1. **Take the reference's layout.** Every item in the board's anatomy list below shows up in the board, adapted to his
   11 tags, his site colours and Satoshi medium caps. Structure (bands, rows, cells, rules, label rows, header and
   footer strips, centred or justified blocks, side labels, buttons) counts as much as the big type.
2. **Keep the reference's balance.** Empty share within 12 points of the reference and main type within 25% of the
   reference's size at 1440 wide (`scripts/rebus/check-balance.mjs`). Letter spacing and line spacing follow the
   reference (numbers below).
3. **Stay a rebus.** Every picture placeholder either stands in for a letter (`data-letter`) or takes a word's place in
   the reading line at word height, the way the reference's pictures do. The reference's own signature object (the
   GASS cigarette, the Rechabite birds) may float, one per board.
4. **His standing calls** (`BRIEF.md`): his 11 tags, each once as big type, a picture between every two, all caps,
   Satoshi medium for caps, no chips or loops around words, Cat dad whole, first line on a grid column, taller than
   one screen.
5. **Small text.** Where the reference has small text (label rows, captions, side labels, nav), the board has it too,
   in small caps. It may only echo his tags or be a two digit index number, marked `data-label`. Never new words
   about him. Paragraphs and buttons in the reference become blocks the same size with no words, or a small echo.

## How each board is made

Measure, list the anatomy, draw, render, put it next to the reference (`scripts/rebus/sbs.py`), fix every item that
does not match, repeat. Then a separate reviewer who did not draw it compares the two images item by item and writes
a verdict to `docs/rebus/review/<board>.json`; `scripts/rebus/check-review.mjs` passes only when every item is yes.

## Anatomy, per reference (1440 wide screenshots in `references-web/`)

### 51 Bands, from GASS Records (`gallery-gass-records.jpg`, empty 1%, main type 140 px)
- Full bleed stack of entries, no margins, nothing empty.
- Each entry is a label row then a band. Label row: 30 px tall, small caps about 11 px, a category cell at x 8, a 1 px
  vertical rule at x 126, then the entry title at x 135. Label rows take the colour of the band two steps on, so the
  colours swap: dark green row under a red band, red row under a dark green band.
- A 1 px light rule runs along the top of every band (the "lines on top" of the dark section).
- Band about 127 px. Big caps about 140 px, regular weight, tracking about -0.04em. The cap top sits about 17 px under
  the band top and the letters sit right on the band bottom, so the band is almost all type.
- Bands are marquees: words run off both edges; between titles there is a separator.
- Picture tiles: rounded about 30 px, about 600 by 112, peach on both colours, holding a word drawn as an image. They
  sit on the band bottom like a word and can be cut by the frame edge.
- Two colour schemes alternate: red band with dark green type, dark green band with pale blue type.
- One tall object (the cigarette) floats on top across three bands at the right.
- A lilac header strip on top: logo, small nav in three columns, checker pattern filling the rest.

### 52 Names, from Possible Monuments (`gallery-possible-monuments.jpg`, empty 23%, main type 150 px)
- Off white table: full width rows 240 px tall split by 1 px rules, with 1 px vertical rules between cells.
- Each row: a label cell about 207 px wide with small text (13 px, two or three lines) at its top left, a photo cell
  with the photo inset 16 px, and a huge serif name that runs off the edge.
- Rows alternate sides: label, photo, name running right; then name running in from the left, photo, label at right.
- Header strip 47 px: small caps title left, centred link, language and a round button right, rule under it.
- Footer bar with one centred line of small caps and an arrow at right.
- Serif, regular, tracking about 0, cap about 100 px.

### 53 Imagine, from Replicate (`refero-replicate-imagine-refero.jpg`, empty 47%, main type 140 px)
- White page, 64 px side margins, a red square logo top left with two thin vertical lines above it.
- Three rows of one or two words and pictures, each row exactly filling the measure from margin to margin.
- Pictures are 1 px outlined rectangles about 1.5 times the cap height (208 px at 140 px type), sharing the row's
  vertical centre; one row starts with a picture, one ends with two pictures.
- About 50 px between rows.
- Under the rows: a short paragraph (20 px, about 440 px wide) and a small black button, left at the margin.

### 54 Editorial, from Editorial Story (`about-editorial-story.jpg`, empty 66%, main type 92 px)
- Pale page; one sentence in four lines starting at x 170, block centred vertically, lots of air all round.
- Regular weight, about 92 px, tight tracking, line pitch about 122 px.
- Photos with 14 px corners, between 1.1 and 1.8 times the line height, so a tall photo pushes into the next line's
  space; one line starts with a photo; the last photo hangs past the last line.
- "Made in Framer" pill bottom right.

### 55 Pills, from Video in Text (`edit-framer-video-in-text.jpg`, empty 73%, main type 64 px)
- A big dark card with a rounded 24 px corner and a thin border, centred, filling most of the frame.
- Three short centred lines, heavy italic caps about 64 px, line pitch about 70 px, very tight tracking.
- After the first word of each line, a round or pill video the height of the capitals; words touch the pills.
- The text block is small in the card: most of the card is empty.
- A top bar with small nav and a search field; below the card, a heading and small body text and a side card.

### 56 Devices, from Uxerflow (`showcase-uxerflow.jpg`, empty 66%, main type 88 px)
- White page. Top bar: logo left, centred grey tab group of four small mono caps items, black button right.
- Two small mono caps labels (12 px, two lines) at top left and top right under the bar.
- Centred three line headline, about 88 px, tight tracking and leading 1.0; small product shots (landscape 85 by 64,
  phone 60 by 64) sit in the lines at cap height, one before the first word.
- A two line centred paragraph (17 px) right under the headline.
- A row of five grey logos at the bottom and a small mono "scroll to explore" with an arrow at bottom right.

### 57 Swap, from ROVE (`about-rove-beyond.jpg`, empty 62%, main type 110 px)
- Pink page, logo top left, round menu button top right.
- A two line caps block from x 150 to x 1290, extra bold, leading about 0.86, filling the measure edge to edge.
- One letter in each line is a picture: a person sign for a T (on a coloured gradient tile), a clover for an O.
- Under the block at x 150: a three line paragraph (16 px) and, right aligned to the block, a caps link with a three
  colour underline bar.
- 3D objects peek in at the bottom right; a cream section starts at y 715.

### 58 Things, from The Rechabite (`music-rechabite-meet-me.jpg`, empty 58%, main type 160 px)
- Black page; a black nav pill top centre with a menu icon, wordmark and logo.
- Three centred lines of tall condensed caps about 160 px, tight leading, letters almost touching line to line.
- Objects stand in for letters (a hand for an E, a beehive for an A, an eye for an A) and are bigger than the
  letters; others sit on top of or beside the lines (birds on the first line, teeth on the left of the second).
- Small bold side labels at mid height on the far left and far right edges.
- Three outlined buttons in a row at bottom centre.

### 59 Stamps, from Geoform (`about-geoform.jpg`, empty 30%, main type 150 px)
- White page, text from x 20 nearly edge to edge, bold, about 150 px, tracking about -0.05em, line pitch about 145 px.
- Sentences run on as a wall; two paragraphs with one blank line between them.
- Flat colour shapes (arch, circle, triangle, half circle, pill, quarter) at cap height replace letters or sit inside
  words; nearly every line has one; colours vary.
- The text runs off the bottom of the screen.
