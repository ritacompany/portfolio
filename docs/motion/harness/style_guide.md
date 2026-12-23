# The harness picture: style guide

Live, not a clip. It builds once in 18 seconds and stays; after that only the dot and the result repeat. On the canvas it runs as CSS; on the site the animator's player can run it as is.

Style: the concept animator (branch `claude/cs3-concept-animator`, `tools/concept-animator/`), which came out of the study
of the reference page. The picture is drawn by the tool's own `player.js` and `schema.js`, copied unchanged into
`reference/design-system-cs/versions/harness-r3/`. `picture.cjs` in `../harness-r4/` places the cards and writes the timeline as CSS.

The words live in the picture. Each card holds its own part (number, name, title, line), so there is no list beside it and
no caption bar. Chadwick, 22 Dec: "it is supposed to be integrated together". This holds for every picture on the page.

Use, all from the tool: outlined cards with an icon and grey bars that turn into the words, thin lines that draw toward the card they feed,
titles in capitals, the green dot that carries work, one filled green card, the person badge in magenta.
Story beats: faint, person, dot, heavy.

Do not draw a picture for this page from scratch. The first version was a thick ring made that way, and Chadwick rejected
it on 22 Dec as not the style that had been set up.

Reduced motion: the finished drawing, nothing moving.
