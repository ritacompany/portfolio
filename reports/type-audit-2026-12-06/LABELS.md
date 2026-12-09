# How labels work on Haven, Jon Howell and Metalab, 6 Dec

Labels here mean all small text (16 and under) that is not body copy. Sizes at 1440 from `data/`.

## What each site does

| | Label styles | What marks text as a label | What caps means |
|---|---|---|---|
| Jon Howell | 1 (Cartograph CF mono, 10, caps) | A different font, the mono, at one tiny size | Every label is caps. Tags ("Case Study"), the role line, timestamps and the legal note all use it |
| Metalab | 3, all sentence case (12 at 350, 16 at 350, 16 at 500) | Size and a lighter weight, plus grey | Nothing. The only caps are airport codes, which are content |
| Haven (plan) | 5 (12, 12 C, 14, 14 C, 14 C M) | Caps, size and weight all at once | Mostly a name or tag, but split over two sizes with no rule for which |

## What they share

Both outside systems use one signal to say "this is a label", and keep it consistent. Jon uses the font, Metalab uses weight. Neither uses size to tell two kinds of label apart. Haven uses three signals at once (case, size, weight), which is why 12 caps and 14 caps feel like the same job.

## What Haven's labels already get right

Caps already means "a name or tag" (source labels, interview pills, the ticker, nav). Sentence case already means "a sentence" (scope, legends, card body). That rule is sound and matches Jon's use of caps for metadata.

## Where Haven breaks its own rule

- Caps at 14 (Label/14 C) does the same job as caps at 12: "Affirming spaces" is a data card title and the footer meta ("Back to top", LinkedIn) is links.
- Data card titles are caps 14, while every other card title is Heading/20 sentence case.
- Links are caps 14 at 500 in the nav, but the footer links are caps 14 at 400.

## Proposed rule

1. Caps means a tag or a name, never a sentence. One size: Label/12 C.
2. Weight 500 means you can click it. Nav, source links, card links and footer links: Label/14 C M.
3. Small reading text stays sentence case: Label/12 for legends and notes, Label/14 for card body.
4. Label/14 C goes. Footer links move to Label/14 C M. Data card titles move to Label/12 C, or to Heading/20 like other card titles (his call).

That takes Haven from 5 label styles to 4, and each signal means one thing: caps is a tag, 500 is a link, size only separates notes from card body.
