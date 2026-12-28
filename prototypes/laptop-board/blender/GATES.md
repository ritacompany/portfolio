# Gates: his laptop in six Blender styles

OWNS: prototypes/laptop-board/**

Scope: the six styles from his pictures on his own laptop, made in Blender, with the screen never changed.

- [x] G1: The screen picture is the same in all twelve renders and matches the site's own picture; in colour every style differs from every other (black pairs are only reported: clay and retro come out close)
  CHECK: node check.cjs pictures
  EXPECT: pictures passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-board/blender; path=7db5c8f6d2f6/16 entries; EXPECT=matched; output-sha256=93c178c951b8287f46497b4ce95ca4ce318dfc5376039b95fe0f97f2ab19df6a; output-bytes=880

- [x] G2: The board shows today's laptop and six styles with their source pictures, switches colours and card, takes a pick and note, fits a phone and logs no errors
  CHECK: node check.cjs board
  EXPECT: board passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-board/blender; path=7db5c8f6d2f6/16 entries; EXPECT=matched; output-sha256=0ef9002f98a109ab199deacfda0f9cb5d6f3c524568c091d541a3bb61ccc2855; output-bytes=13

- [x] G3: Looked at large by eye in both colours: nothing broken, each clearly a different style
  EVIDENCE: all twelve looked at in large on 28 December. Colour is where they differ most; in black E sits closest to today's laptop.

- [x] G4: A separate session is building the slider tool he asked for, with his words in its brief
  EVIDENCE: session "Portfolio: laptop designer with sliders" is running on branch claude/laptop-designer
