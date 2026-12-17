# GATES

Task (his ask, 17 Dec): a new branch of the current website, with every animation and effect, scroll speed included,
working efficiently, so the rebus, hero and work sessions build on it. Baseline measured on main before any change:
`measure-before.jsonl` and `sample-before.jsonl` in this folder.

- [ ] G1: The Framework laptop no longer forces a layout every frame while the page scrolls, Home's About accordion
  stops reading its box every frame, the cursor hit test is throttled, and Home and Framework hold 60 fps with no errors.
  Amended 17 Dec, before G1 was met: the Home limit was layouts per frame, but measuring showed Home's layouts come from
  the accordion's own width animation and the work card hover, which are the design, not waste. The limit now counts
  box reads per frame, which is what the fix removes (main: 1.19).
    CHECK: node scripts/perf/gate.cjs perf
    EXPECT: ^PERF PASS

- [ ] G2: Every scroll linked motion draws exactly what it drew before at each sampled scroll spot (no visible change).
    CHECK: node scripts/perf/gate.cjs same
    EXPECT: ^SAME PASS

- [ ] G3: Scroll speed is unchanged and the same on every page: each Lenis keeps lerp 0.1 and wheel multiplier 1.
    CHECK: node scripts/perf/gate.cjs speed
    EXPECT: ^SPEED PASS

- [ ] G4: The branch claude/home-current-version is pushed with this work.
    CHECK: git ls-remote origin refs/heads/claude/home-current-version
    EXPECT: refs/heads/claude/home-current-version

- [ ] G5: MANUAL Three sessions exist (rebus, hero, work), start from this branch, carry the harness rules, and have
  done no work: the rebus session has only asked him for examples; hero and work wait for his prompt.
