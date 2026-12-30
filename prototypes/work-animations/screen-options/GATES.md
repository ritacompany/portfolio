# Gates: three looks for the window on the laptop's screen

OWNS: prototypes/work-animations/screen-options/**

Scope: stills only, before the animation is changed. Chadwick, 30 December, word for word: "So the first one is like way too long. The second one I think works well because it transitions and opens up the UI elements really quickly. I don't know about the whole like zooming in thing. Like we don't need to do that. Like no one needs to see the detail of what's happening. It just has something like looking like a website. Also the corners of the browser in there look really small. Just the general proportions of the whole UI. Like I don't know if you're trying to make it readable, but like there's nothing that needs to be readable in there. That's not the point. If anything, it should not have so much text and should be like more simple in a way. Like it doesn't look like the actual UI, just like a visual representation of it, I guess. [...] But I also asked for controls, and I think you got confused at what I meant, understandably. So like the background can just be a single color or whatever. yeah so and then I can't remember. I think you put something so you do a custom in the background or something too, but I don't know maybe like a gradient tool would be cool as well and maybe like some noise or something Like speaking for the background, I mean, but maybe give me custom control somehow over that UI element too if it's possible so those sliders. I just feel right now is really like weird looking Or before you give me the sliders, why don't you even just like like send three options in here for how it looks? So don't send me the sliders, like forget that part. Just send me three options here for like what the UI could look like before updating the actual thing. Like with the browser UI, you know, like the whole thing, the whole thing that pops up. Make sure that you go through this message really closely [...] putting it into some kind of list format, but there is a criteria for acceptance of execution [...] 100% accuracy, that everything has been fulfilled"

After the first three, the same day: "I don't know why you sent these back these are like random things like they're not really like he Monday stuff [...] it almost seems like you kind of went against what I was saying and these don't even look like one day at all" and "Also, like the super rounded corners. Hello, what the heck? That's like literally the opposite of what I said". So: Mondai's real screens made simple, and tight corners. The first three are in git history.

## The list

| # | What they said | Now or next | Accepted when |
|---|---|---|---|
| 1 | "the first one is like way too long" | next, written into the brief | The first transition is dropped |
| 2 | "The second one I think works well because it [...] opens up the UI elements really quickly" | next, written into the brief | The second is the one that is kept, at least as quick as now |
| 3 | "the whole like zooming in thing [...] we don't need to do that" | now in the looks, next in the animation | Every look is the whole window, nothing enlarged |
| 4 | "no one needs to see the detail [...] looking like a website" | now | Read as a website in a browser by someone who was not told |
| 5 | "the corners of the browser in there look really small", then "the super rounded corners [...] literally the opposite of what I said" | now | Read wrong the first time. Corners tighter than the present window, on every part |
| 6 | "the general proportions of the whole UI" | now | Laid out like the real screens; lines at least half a pixel at the laptop's real size |
| 7 | "nothing that needs to be readable", "not have so much text" | now | No words. Only the product's outlined numbers, which are artwork |
| 8 | "more simple", "just like a visual representation of it", "don't even look like" Mondai | now | Recognised as Mondai next to the real screen; at most 60 percent of the parts there are now |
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
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations/screen-options; path=1b1408db3c8c/16 entries; EXPECT=matched; output-sha256=f9af0b273feae86f639e1893b2ec2060ec98c26a801a0298282baa14ad4bf76b; output-bytes=400

- [x] G2: Rows 1, 2, 10 and 11 are in the brief for the animation's own session, with Chadwick's full words
  CHECK: node brief.cjs
  EXPECT: brief passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations/screen-options; path=1b1408db3c8c/16 entries; EXPECT=matched; output-sha256=92f01dfce844139bbf467e31e550bc9e2dca820c12fe47b6a3fe0a12ecc54b63; output-bytes=13

- [x] G3: Row 14: the animation, its page, the live site and the laptop designer are unchanged by this
  CHECK: node ../checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations/screen-options; path=1b1408db3c8c/16 entries; EXPECT=matched; output-sha256=230964838ba016ba8d963c7c77eeb1c5770cd907ee6f882985caabf235b668c4; output-bytes=34

- [x] G4: Shown next to the real product, someone new matches each look to it, and tells the three apart
  EVIDENCE: a fresh reviewer matched each small picture to its real screen, "very sure, all three". They found the week muddled, so it got hour lines and a lit column for today afterwards; that change was seen by the builder only

- [x] G5: Looked at by the builder on the real laptop, in the card, at real size
  EVIDENCE: looked at all three on the laptop in the card at 1440 after the last change, beside the real screens
