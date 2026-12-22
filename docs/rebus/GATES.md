# Gates: rebus section, layout round 1

OWNS: site/dev/rebus/** (round 1; the shipped stylesheet and markup follow his pick), docs/rebus/**, scripts/rebus/**

Scope: three layout directions (A, B, C) for the rebus section below the hero, in the portfolio's own type and colour, on one options page he can open, with placeholder image slots and copy from his own words.

- [x] G1: the options page and its frame hold exactly three directions, A, B and C, each with markup and its own CSS
  CHECK: node scripts/rebus/check-structure.mjs
  EXPECT: rebus structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=199c9bebe810/16 entries; EXPECT=matched; output-sha256=cfd5db0e0bb697ee0e0488e3871de70d37cfb80956da30e08861df85c491795a; output-bytes=19

- [x] G2: every one of the 14 tags in his frame appears in direction B, and the visible copy of all three has no em or en dash, no double hyphen and no Oxford comma
  CHECK: node scripts/rebus/check-copy.mjs
  EXPECT: rebus copy ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=199c9bebe810/16 entries; EXPECT=matched; output-sha256=e12aa3eb09b1f6a6f526523d3ba5b00191db701be38e7921edc89a580c4e16bf; output-bytes=14

- [x] G3: the dev rebus stylesheet uses tokens only, no raw hex or rgb colour
  CHECK: node scripts/rebus/check-tokens.mjs
  EXPECT: rebus tokens ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=199c9bebe810/16 entries; EXPECT=matched; output-sha256=247c1c9ce72cc0949a3bb9d2443aa9d2675232ed79c353eb86af3886069a36d5; output-bytes=16

- [x] G4: each direction renders in a real browser at 390, 768, 1440 and 1920 with no sideways scroll, no text spilling out of the section and no script errors, and screenshots are saved
  CHECK: node scripts/rebus/check-render.mjs
  EXPECT: rebus render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=199c9bebe810/16 entries; EXPECT=matched; output-sha256=1d056ae2e4daca50469ba4154754873850b65088a421a57a4052ed79ac91d8a0; output-bytes=373

- [x] G5: the options page passes the tool-defaults checker
  EVIDENCE: 17 Dec, node claude-harness/skills/tool-defaults/scripts/tool-check.mjs on the page served from site/ printed "tool-check passed" at 390, 768, 1280, 1440 and 1920. The preview area carries data-scroll-ok: it is the scrolling page under review beside the reasons panel. Clicked through tabs, widths, pick and notes at 1440 and 390 with no script errors; pick and notes survived a reload, in the repo and in the publish bundle.

- [ ] G6: Chadwick picks a direction (or a mix) on the options page; only then does the section go into site/index.html and through the scroll check
  EVIDENCE: pending
