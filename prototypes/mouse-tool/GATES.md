# Gates: mouse tool

OWNS: prototypes/mouse-tool/**, docs/motion/mouse-tool/**

Scope: part M of reports/work-section-2026-12-29/CHECKLIST.md. A tool where Chadwick plays with every setting of the site cursor and its hover label, over a copy of the real home page, driving the code that would ship.

Written before the build, 29 December. Each check prints its passing line only after every assertion holds.

- [x] G1: M1. The tool's cursor code at its starting values is today's cursor: the same element sizes, places and colours at every sampled moment, and the same pixels, for the dot, a press, opening over each card, card to card, press on a card, held after a click and leaving, compared with the untouched site
  CHECK: node checks/same-as-site.cjs
  EXPECT: same as the site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=677481ffe55256388e4255ab195b0c0f84449fad29cf9b74cc8a6bc382aab3cb; output-bytes=55

- [x] G1c: Control for G1: the same comparison fails when one value is off by a little (dot 25 instead of 24, stiffness 380 instead of 400)
  CHECK: node checks/same-as-site.cjs control
  EXPECT: control passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=f5fb6f8ea55c16ee9df9e94f816a3d83641f51c78c638a46d8be80600f382df2; output-bytes=223

- [x] G2: M2. Every control in the tool changes what the cursor over the page does or looks like, at both ends of its range, with no script error
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=7cc3c5e7b05336278389d23566079b163bc57391e354f487ec7c420401de2da4; output-bytes=47

- [x] G3: M3, M4. The label's words change for each card on their own, and every open, close, arrive, card to card and press choice ends in the right words, at rest, with nothing left behind, also when interrupted halfway
  CHECK: node checks/label.cjs
  EXPECT: label passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=9763e0340379c7daea02a5b0c5b4098462c2a1bb27d952a1db8a55c649ba0f32; output-bytes=50

- [x] G4: M6. Every shape works for the dot and for the label, and in every one the words stay inside the shape and centred, for the shortest and longest words, one line and two
  CHECK: node checks/shapes.cjs
  EXPECT: shapes passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=9b337a64021f09c4a93e542bddd352383c84c228c69e6946051b5b3dbcaabca0; output-bytes=75

- [x] G5: M7. An SVG pasted or dropped is cleaned, named, joins the lists chosen, is there after a reload, and can be removed; scripts, links, outside files, pictures and typed letters never get through, and each refusal says why in plain words
  CHECK: node checks/own-shapes.cjs
  EXPECT: own shapes passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=9d3833f27ef80b05f3e4451deae518cb86bb0de73f25f99bf86500ef927e1c37; output-bytes=18

- [x] G6: M5. Presets save in one click, rename, switch, delete with undo, survive a reload; undo, redo and compare with today work; Send back gives text that rebuilds the same cursor
  CHECK: node checks/presets.cjs
  EXPECT: presets passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=549d51787035f8160863d1d63d1d70afb327a4cf6ffb93723a7d9131a3f31f55; output-bytes=15

- [x] G7: M8. The main view is the real home page's work section with the edited cursor live on the real cards at desktop, tablet and phone width; the play button walks the pointer through every state on a touch screen too; less motion is respected
  CHECK: node checks/on-page.cjs
  EXPECT: on page passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=63ed369668576e132fc55afecf604de9b1f8a41970e260971d15b6e24c3efc33; output-bytes=15

- [x] G8: The tool meets the standing defaults for a tool (five widths, folding sides, saving, plain words)
  CHECK: node checks/tool-check.mjs page/index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=fbf88096c26d8af9d26727b0a70e686c14165b02ab95b43dc43dc07c9ea2d622; output-bytes=91

- [x] G9: Nothing under site/ or prototypes/laptop-designer/ is changed
  CHECK: node checks/site-untouched.mjs
  EXPECT: site untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=7435c3451d9d6748050ffdbe749b1a09f39c0bcf7d0f60601ecb82ab810cb3ab; output-bytes=22

- [x] G13: Things done in odd orders hold: changing settings while it plays, undo in the other view, deleting what is compared with, folding, resizing with a box open, racing the real mouse over the cards
  CHECK: node checks/odd-orders.cjs
  EXPECT: odd orders passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/mouse-tool; path=567190cd2c78/16 entries; EXPECT=matched; output-sha256=15ffac5757cc1d5c9d028ea406cec90c29a351fab61af2d16c8de46a38f745c5; output-bytes=18

- [x] G10: Frame strips of every state for at least four shapes were looked at, compared with what was meant, and what was off was fixed (docs/motion/mouse-tool/review_log.md)
  EVIDENCE: 29 Dec, nine looks filmed by checks/strips.cjs and looked at by the builder over three rounds; five P0 found and fixed, logged in docs/motion/mouse-tool/review_log.md. Builder's own eyes only

- [x] G11: Two fresh testers used the tool in a real browser, and what they found is fixed or named
  EVIDENCE: 29 Dec, two Sonnet testers in a real browser on copies of the page, 48 and 47 steps. Five faults, all repeated and fixed, four of them now in checks/on-page.cjs, own-shapes.cjs and odd-orders.cjs; the fifth is layout (presets row in a narrow window), looked at in a picture. A sixth, the lost first letter of a preset name, was found while fixing

- [x] G14: Full screen shows the real page at true size, edge to edge, following the window at any size; looks, size and controls work there without shrinking the page, the bar tucks away and Escape leaves, on a phone too
  CHECK: node checks/full-screen.cjs
  EXPECT: full screen passed
  EVIDENCE: 29 Dec, run after the last change, passed; the three pictures it takes were looked at

- [x] G15: The mouse is over everything on the page and its fill is solid, with or without a stroke, and the dot and the card shape each have a stroke colour that is always there (Chadwick's catch, 29 December)
  CHECK: node checks/on-top.cjs
  EXPECT: on top passed
  EVIDENCE: 29 Dec, 108 places over the real laptop, phone, text and links, passed

- [x] G16: All 305 abstract shapes, 873 versions, can be picked for the dot and for the cards; words stay inside every one; a pick survives a reload, also when the set does not load
  CHECK: node checks/pack.cjs
  EXPECT: pack passed
  EVIDENCE: 29 Dec, run on the final version, exit 0, passed

- [x] G17: The new hovers, each card's own shape and colours, pull, turning and the press colour do what they say on the real page, and the shape stays on the mouse however it opens and closes; every ready made shadow can be picked, only gets lighter going out, and is even; the settings Chadwick sent on 29 December open as sent
  CHECK: node checks/hovers.cjs
  EXPECT: hovers passed
  EVIDENCE: 29 Dec, run on the final version, exit 0, passed

- [x] G18: Two more fresh testers used the new parts in a real browser, and what they found is fixed or named
  EVIDENCE: 29 Dec, two Sonnet testers, 66 steps each, 18 findings: 15 fixed, 3 left on purpose and named in docs/motion/mouse-tool/review_log.md round 6

- [x] G19: In full screen every tab shows the same whether the side panel was folded or open before, also from the start of a visit (Chadwick's screenshots, 29 December)
  CHECK: node checks/folded.cjs
  EXPECT: folded passed
  EVIDENCE: 29 Dec, 22 tabs compared, passed; the version before the fix fails it

- [ ] G12: Chadwick has felt it and sent settings back or said it feels right. Stays open until Chadwick answers
  EVIDENCE: pending

