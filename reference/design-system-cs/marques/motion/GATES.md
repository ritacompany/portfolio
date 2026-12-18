# Gates: Marques motion analysis and rebuild

OWNS: reference/design-system-cs/marques/motion/**

Scope: a measured spec of every animation on the Marques design system page, the shared primitives, our own rebuild of each driven by those primitives, and a private comparison page.

- [x] G1: ANALYSIS.md has a spec (trigger, elements, timeline table in ms, easings, properties) for every animated or interactive part found, plus the primitive list with named parameters and measured defaults
  CHECK: node check/analysis-check.mjs
  EXPECT: ANALYSIS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/motion; path=2843ddb6bd8a/16 entries; EXPECT=matched; output-sha256=a16581d41b38cf5b5b0afa22ad8844683db1cde387f80f8772f8a8cc06b38a7a; output-bytes=102

- [x] G2: her timelines were measured frame by frame in the browser, and the measured curves agree with the timings written in ANALYSIS.md (max opacity error under 0.06, max move error under 1 px, across every sampled frame)
  CHECK: node check/measure-check.mjs
  EXPECT: MEASURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/motion; path=2843ddb6bd8a/16 entries; EXPECT=matched; output-sha256=9b0d4239575183c6ae91f179c4dee6f817c1f39d7ba322c33015c8f4cf84222f; output-bytes=872

- [x] G3: every rebuild page loads without errors, exposes seek(t), plays from our primitives module, and shows the finished state with reduced motion
  CHECK: node check/rebuild-check.mjs
  EXPECT: REBUILD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/motion; path=2843ddb6bd8a/16 entries; EXPECT=matched; output-sha256=181c4619b0d54acb7d73c45fd3126d4542ae3d18fe87c3bc05c9a534aab21197; output-bytes=1396

- [x] G4: each rebuild, sampled at the same moments as her recording, matches her measured values within the G2 tolerances
  CHECK: node check/match-check.mjs
  EXPECT: MATCH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/motion; path=2843ddb6bd8a/16 entries; EXPECT=matched; output-sha256=f8197d31d23e0ec5f97f2a83ab3f461a4b8a92985c1d5c69cdf7397625deb497; output-bytes=478

- [x] G5: nothing of hers is committed: no copied labels from her diagrams, no links to her assets, no images or recordings in the folder, no dash punctuation
  CHECK: node check/clean-check.mjs
  EXPECT: CLEAN_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/marques/motion; path=2843ddb6bd8a/16 entries; EXPECT=matched; output-sha256=76b76d796aec59b4d799d6a3da41d3376817c12415c7f06e7bc4c681ee11d52f; output-bytes=43

- [x] G6: a private Artifact page shows her recording beside our rebuild for each animation, with the primitive list and the frame by frame differences
  EVIDENCE: https://claude.ai/artifact/5U8DNW72Tjrwj5LXYvMtnx (private). Four clips: check, flow and branch frame locked (her WAAPI paused and set per frame, ours by seekAt), cover as a live recording beside our render. Checked in Chromium at 720 wide: no errors, all four videos ready, no sideways scroll.

- [x] G7: branch pushed, draft pull request open, parent session sent the page link and branch
  EVIDENCE: branch claude/cs3-marques-motion pushed; draft PR https://github.com/ritacompany/portfolio/pull/123 (base claude/cs3-visual-library, the branch this one was cut from); parent messaged with the page link and branch.
