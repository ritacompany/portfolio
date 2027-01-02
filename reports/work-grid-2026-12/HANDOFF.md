# Work grid: build handoff

## Current version: D, from his Figma frame (12 Dec)

Version D replaces C. It is built from his frame "new work section" in the Figma file Desktop 1 (MVP), page CS,
node 6640:27637 (https://www.figma.com/design/5RO0m4bYYrTvbiaOgaU3tI/?node-id=6640-27637). Code:
`site/dev/work-grid/d/index.html` and `d.css`. Checks: G16 to G20 in `GATES.md`, script `check-d.mjs`.

What the frame sets, and the code matches at 1440:

- Dark page (Neutral/900). Title "WRK" in Satoshi Medium at 165.8px (11.5vw, never under 56px), Neutral/050, a
  Neutral/700 rule above it, 28px above and below the cap height. W and R carry -0.96px tracking, K -0.04em, as in the frame.
- Three cards edge to edge, each cell 480 by 507 with its strokes, ruled in Neutral/700, padded 40.
- Head: two lines in Heading/20 (Satoshi Medium 20, -0.02em), Neutral/100, the 14px arrow from the frame at the right.
- A 187px Neutral/700 square, centred.
- Tags: one centred row, Satoshi Medium 12 caps at 0.1em, white, split by "|" in Neutral/590 with 9px gaps.

| Card | Line 1 | Line 2 | Tags | Cursor chip |
| --- | --- | --- | --- | --- |
| Left | Mondai | Framework | Visual design, AI product, Web-first | View case study |
| Middle | Mondai | Design system | AI scalable, Visual design, Web-first | Coming soon |
| Right | Haven | LGBTQIA + teen app | Visual design, UX research, iOS app | View case study |

Three small calls made where the frame disagreed with itself, all easy to reverse:
- "ai scaleable" in the frame is set as "AI scalable", the spelling used everywhere else.
- "IOS APP" is the only tag in Regular in the frame; it is set in Medium like the others.
- "Framework" is Neutral/050 in the frame while the other head lines are Neutral/100; all are Neutral/100.

Hover (devices that hover, 1200 and up) and focus: the card turns Neutral/050 with Neutral/900 type, the square
turns Neutral/300 and grows to 103.5%, the arrow steps 2px up and right, and the site cursor becomes the pill chip
with a Neutral/900 outline. Same timings as before (400ms quart out for colour, 900ms expo out for the square).

Below 1200 the three cards are too narrow for a row of tags, so they stack one per row, padded to the grid margin,
the square kept at 187 (160 on phone). The frame only shows desktop; this is the one layout call not in it.

## Earlier versions (superseded)


The work section from 10 Dec, version C. Chadwick wants his other account to build the light version from
this file. Everything needed is here; the code reference is in `site/dev/work-grid/`.

## Where it lives

- Light version C: `site/dev/work-grid/c/index.html`, styles `site/dev/work-grid/work-grid.css` plus
  `site/dev/work-grid/c/c.css`. Review link: https://claude.ai/artifact/MJhTxgrWVdwsS3UckRQpmn
- Dark version C: `site/dev/work-grid/c-dark/` (adds `dark.css` on top of the two above). Review link:
  https://claude.ai/artifact/Mhh3wxMaUqCsm4P3s2L7YQ
- Versions A and B (`site/dev/work-grid/index.html`, `site/dev/work-grid/b/`) are superseded. Do not build them.
- Checks: `reports/work-grid-2026-12/GATES.md` and `check.mjs`.

## What it is

A section title, "/ Work", then three cards side by side, ruled by hairlines. Left to right: Framework,
Design system, Haven. The whole card is the link. Grey squares hold the place of the art.

The grid dots that sat above the title, under the title and under the cards were removed on 10 Dec, his
call. Do not add them back.

## Copy (final, approved by him on 10 Dec)

| Card | Title | Line under the title | Overview (bottom left) | Tags (bottom right, top to bottom) | Links to | Cursor chip |
| --- | --- | --- | --- | --- | --- | --- |
| Left | Mondai | Framework CS | The weekly framework I designed for an AI web app that guides newcomers into tech. | Web app / AI product / Scheduling | /mondai/framework/ | View case study |
| Middle | Mondai | Design system CS | The design system I built for a tech career web app, made for AI to build from. | Design system / AI scalable / Web app | /mondai/ | Coming soon |
| Right | Haven | App design CS | A mobile app designed to help LGBTQIA+ youth gain access to affirming environments. | Mobile app / UX research / User testing | /haven/ | View case study |

Rules he set while getting here:

- Titles are in sentence case, never all caps.
- Each overview is three lines at most, at every width.
- The Haven overview is his own line, word for word.
- Each overview names the product type: "web app" for both Mondai cards, "mobile app" for Haven.
- "AI scalable" is a CS3 concept: a system built so AI can build and scale the product from it. Keep it.
- No app specific names in the line under the title (he rejected "Confidante program CS" and "Expert chat CS").
- No "View case study" or "Coming soon" label printed on the card. That text lives only in the cursor chip on hover.
- The line under the title and the tags are plain text, not pills. On this site a shape means it does
  something (outline pill: hover for more; white square: link), and the whole card is already the link.

## Tokens

All from `site/css/tokens.css`.

Type (Satoshi):

| Part | Style | Size and line | Tracking | Case |
| --- | --- | --- | --- | --- |
| "/ Work" | Display/96 (the slash at weight 400) | 500, 96/94 desktop, 64/66 tablet, 40/44 phone | -0.04em | as written |
| Card title | Heading/24 | 500, 24/28 | -0.04em | sentence |
| Line under the title | Label/12 caps | 400, 12/17 | 0.1em | uppercase |
| Overview | Body/16 at 1360 and up; Label/14 below 1360 | 400, 16/22; 400, 14/20 | 0; 0.02em | sentence |
| Tags | Label/12 caps | 400, 12/17 | 0.1em | uppercase |

Colour, light version:

| Part | At rest | On hover |
| --- | --- | --- |
| Page and card | Neutral/000 #ffffff | card turns Neutral/900 #040405 |
| All card text, arrow | Neutral/900 #040405 | Neutral/000 #ffffff |
| Hairlines | Neutral/300 #d2d2db | same |
| Placeholder square | Neutral/200 #dedee5 | Neutral/600 #38383d, scaled to 103.5% |

Colour, dark version: page and card Neutral/900, all text Neutral/050 #f2f1f8, hairlines Neutral/675
#28282b, placeholder Neutral/700 #1d1d21. On hover the card turns Neutral/050 with Neutral/900 text and
the placeholder turns Neutral/300. The cursor chip gets a Neutral/900 outline over the light card.

Weight: dark text on a light ground draws thinner than light on dark. In code the fix is subpixel
smoothing and a 0.05px text stroke on dark on light text only. In Figma, check the two side by side and
match them by eye; do not raise the font weight.

## Layout

On the site grid: 12 columns, 40 margin, 40 gutter at desktop (max width 1440); 8 columns, 32 and 32 at
tablet (768 to 1199); 4 columns, 24 and 24 on phone.

- Title: starts on column 1. 48 above and below it on desktop and tablet, 32 on phone. The cards start 32 below that (24 on phone).
- Cards: each spans four columns. The hairlines between cards sit in the middle of the gutters, so each
  card's text starts on columns 1, 5 and 9, in line with the title. Hairlines also run along the top and bottom of the row.
- Card inside, top to bottom: title with a 14px up right arrow at the far right; the line under the title
  10 below; the placeholder square centred in the leftover space; the footer at the bottom.
- Card padding: 20 top and bottom (16 below 1200), half a gutter left and right.
- Placeholder: a square, 44% of the card width on desktop, 56% at tablet, 48% on phone; 24 above and below (32 on phone).
- Footer: overview on the left, at most 60% of the card width at 1360 and up; tags on the right, right
  aligned, bottom aligned to the overview. The overview box is three lines tall on every card even when
  its text is shorter, so the squares and footers line up across all three cards.

Per width:

- 1360 and up: cards are square. Overview in Body/16.
- 1200 to 1359: cards are square. Overview in Label/14 and fills the space left of the tags.
- 768 to 1199: three across, cards are no longer square (at least 400 tall). Footer stacks: overview
  first, tags under it, both left aligned. The title row holds two lines of space so the squares line up.
  Eight columns do not split into three, so only the outer card edges sit on the margins.
- Under 768: one card per row, hairlines between them. Overview on the left in Label/14, tags on the right, side by side.

## Interaction

- Hover (devices that hover, 1200 and up) and keyboard focus: the card swaps ground and text colour, the
  square darkens and grows to 103.5%, the arrow moves 2px up and right. Colour change 400ms, ease quart
  out (0.25, 1, 0.5, 1). Square and arrow ease expo out (0.16, 1, 0.3, 1), 900ms for the square and 400ms for the arrow.
- The cursor becomes the site's pill chip with the card's label ("View case study", or "Coming soon" on
  the design system card). It is the existing site cursor, `site/js/site-cursor.js`; nothing new to design.
- Focus ring: 2px, inset 6px, in the card's text colour.

## Open

- Light or dark on the live site is his call. He looked at both on 10 Dec and asked for the light version to be built.
- The art for the three squares is not chosen yet.
