# Gates: three looks for the window on the laptop's screen

OWNS: prototypes/work-animations/screen-options/**

Scope: stills only, before the animation is changed. Chadwick, 30 December, word for word: "So the first one is like way too long. The second one I think works well because it transitions and opens up the UI elements really quickly. I don't know about the whole like zooming in thing. Like we don't need to do that. Like no one needs to see the detail of what's happening. It just has something like looking like a website. Also the corners of the browser in there look really small. Just the general proportions of the whole UI. Like I don't know if you're trying to make it readable, but like there's nothing that needs to be readable in there. That's not the point. If anything, it should not have so much text and should be like more simple in a way. Like it doesn't look like the actual UI, just like a visual representation of it, I guess. [...] But I also asked for controls, and I think you got confused at what I meant, understandably. So like the background can just be a single color or whatever. yeah so and then I can't remember. I think you put something so you do a custom in the background or something too, but I don't know maybe like a gradient tool would be cool as well and maybe like some noise or something Like speaking for the background, I mean, but maybe give me custom control somehow over that UI element too if it's possible so those sliders. I just feel right now is really like weird looking Or before you give me the sliders, why don't you even just like like send three options in here for how it looks? So don't send me the sliders, like forget that part. Just send me three options here for like what the UI could look like before updating the actual thing. Like with the browser UI, you know, like the whole thing, the whole thing that pops up. Make sure that you go through this message really closely [...] putting it into some kind of list format, but there is a criteria for acceptance of execution [...] 100% accuracy, that everything has been fulfilled"

## The list

| # | What they said | Now or next | Accepted when |
|---|---|---|---|
| 1 | "the first one is like way too long" | next, written into the brief | The first transition is dropped |
| 2 | "The second one I think works well because it [...] opens up the UI elements really quickly" | next, written into the brief | The second is the one that is kept, at least as quick as now |
| 3 | "the whole like zooming in thing [...] we don't need to do that" | now in the looks, next in the animation | Every look is the whole window, nothing enlarged |
| 4 | "no one needs to see the detail [...] looking like a website" | now | Read as a website in a browser by someone who was not told |
| 5 | "the corners of the browser in there look really small" | now | Corners at least twice as round as now |
| 6 | "the general proportions of the whole UI" | now | Few large parts; nothing thinner than 1.5 pixels at the laptop's real size |
| 7 | "nothing that needs to be readable", "not have so much text" | now | No text at all |
| 8 | "more simple", "just like a visual representation" | now | At most half as many parts as now |
| 9 | "the background can just be a single color or whatever" | now | At least one look has one flat colour |
| 10 | "a gradient tool would be cool as well and maybe like some noise" | shown now, the tool is next | At least one look has a gradient with noise; the tool is in the brief |
| 11 | "custom control somehow over that UI element too" | next, after the pick | In the brief, for the window and for the background |
| 12 | "don't send me the sliders, like forget that part" | now | No sliders sent |
| 13 | "Just send me three options here" | now | Three pictures in this chat, structurally different |
| 14 | "before updating the actual thing" | now | The animation and its page are unchanged |
| 15 | "the whole thing that pops up" | now | Each look has the browser and what is in it |

## Checks

- [x] G1: Rows 3 and 5 to 10 and 15, measured on the drawings
  CHECK: node check.cjs
  EXPECT: looks passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations/screen-options; path=9ac3e037b693/16 entries; EXPECT=matched; output-sha256=0bdfb2068f0d3fca86432d8093d26fb07860e5f5c9163fee3adb8370d97db8fd; output-bytes=395

- [x] G2: Rows 1, 2, 10 and 11 are in the brief for the animation's own session, with Chadwick's full words
  CHECK: node brief.cjs
  EXPECT: brief passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations/screen-options; path=9ac3e037b693/16 entries; EXPECT=matched; output-sha256=92f01dfce844139bbf467e31e550bc9e2dca820c12fe47b6a3fe0a12ecc54b63; output-bytes=13

- [x] G3: Row 14: the animation, its page, the live site and the laptop designer are unchanged by this
  CHECK: node ../checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations/screen-options; path=9ac3e037b693/16 entries; EXPECT=matched; output-sha256=23c317c4df2150a9ac298f5be851a45b264cfd8c20a0e2fbbdc6d5f520203f38; output-bytes=34

- [x] G4: Row 4 and row 13: someone who was not told what it is says website in a browser for each look at the laptop's real size, and tells the three apart by structure
  EVIDENCE: three rounds, each with a fresh reviewer who saw only the pictures at real size. Round 1 called A an app window and C too busy, so A lost its dock and C half its pieces. Round 2 still called A an app and all three one idea, so A was drawn again as a web page. Round 3: A "a website with nav, headline and three cards", B "a quiz or setup step", closer to an app than a website but the fastest to read, C "browser with a checklist". B is sent with that said

- [x] G5: Looked at by the builder on the real laptop, in the card, at real size
  EVIDENCE: looked at all three on the laptop in the card at 1440 after the last change; the glow round the lid is still the green of the M in these stills
