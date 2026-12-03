# Style guide: the CHDWCK moment on Home (direction B, hold then hand over)

Kind: live (scroll driven, runs in the visitor's browser). Filmed for his review as a scroll render of a
proposal page in site/dev/home-moment-b/, because his rule is a video first (27 Nov).

His ask, 3 Dec: as you scroll down from the first screen, something happens to CHDWCK and the text above;
CHDWCK and the work section are never on screen together; more room so it breathes. His pick of the three
directions in reports/swipe-review-2026-12-03/TRANSITION.md: B, filmed first and shipped together with the room.

Reference: TRANSITION.md direction B (Swipe saves: staging the focus, one idea per screen, sticky stage),
his own earlier stuck styles in style-lab (the hold survives, the overlap does not), motion-patterns.md
(text fade; scrubs on sine in out).

Take:
- The hold: the first screen stays put while the text above leaves, so the scroll reads as "the intro
  clears the stage", not as the page sliding away.
- One clean horizontal edge that rises in the page colour and erases CHDWCK from its foot up. Flat, no
  blur, no glow.
- The text above leaves first, in reading order (the lede, then the city, then the move line), each a short
  fade with a small lift.
- Every bit of scroll moves something: the wipe ends just before "Selected works" rises into view.

Do not take:
- Any moment where CHDWCK and the work (title or cards) share the screen. That rules out the version of B
  where the edge reveals the title directly under the word.
- Pixel blocks, particles, blur, scale or colour change on the word.
- A pin that outlasts the wipe.

Curves: sine in out, cubicBezier(0.37, 0, 0.63, 1), for every scrubbed value (motion-rules.md).
Reduced motion: no hold, no fade, no wipe; the page scrolls plainly with the same room.
Phone (under 768): untouched. The phone has its own vertical CHDWCK and no room is added there.
