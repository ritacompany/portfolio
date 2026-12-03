# Style guide: the CHDWCK moment on Home (version 2, after his correction)

Kind: live (scroll driven, runs in the visitor's browser). Filmed for his review as a scroll render of a
proposal page in site/dev/home-moment-b/, because his rule is a video first (27 Nov).

## His words (the spec)
- 3 Dec, first ask: "as you scroll down, I want ... something to happen with the CHDWIC or WCK and like the
  text above"; "I don't want to be able to see the CHDWCK in the work section at all at the same time";
  "I need more space for it to breathe".
- 3 Dec, correction after version 1: "I've never asked you to make the two separate text sections above
  that disappear first. I kind of imagine it like going up or something like floating out of view or like
  disintegrating or whatever like something along that line and then I think select work should be
  parallax and like stay in place and go behind the imagery".

## Take
- CHDWCK and the text above move as one block: it drifts up at half the speed of the page (so it reads as further away) and dissolves from its
  foot upward as it goes, so it disintegrates out of view rather than being cut.
- "Selected works" holds still in the middle of the screen while the work cards scroll up over it; the
  card images pass in front of it.

## Do not take
- Text leaving on its own before CHDWCK (version 1, which he rejected).
- A hold or a wipe edge on CHDWCK (version 1).
- Any frame where part of CHDWCK and part of the title or cards share the screen.
- Pixel blocks or particles (Swipe marks pixel mosaics a dated trend; particle bursts are banned in
  motion-rules.md).

Curves: sine in out, cubicBezier(0.37, 0, 0.63, 1), for every scrubbed value.
Reduced motion: no float, no dissolve and no hold on the title; the page scrolls plainly with the same room.
Phone (under 768): untouched.
