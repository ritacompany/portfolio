# GATES

Task (his ask, 17 Dec): a new branch of the current website, with every animation and effect, scroll speed included,
working efficiently, so the rebus, hero and work sessions build on it. Baseline measured on main before any change:
`measure-before.jsonl` and `sample-before.jsonl` in this folder.

- [x] G1: The Framework laptop no longer forces a layout every frame while the page scrolls, Home's About accordion
  stops reading its box every frame, the cursor hit test is throttled, and Home and Framework hold 60 fps with no errors.
  Amended 17 Dec, before G1 was met: the Home limit was layouts per frame, but measuring showed Home's layouts come from
  the accordion's own width animation and the work card hover, which are the design, not waste. The limit now counts
  box reads per frame, which is what the fix removes (main: 1.19).
    CHECK: node scripts/perf/gate.cjs perf
    EXPECT: ^PERF PASS
    EVIDENCE: PERF PASS, 17 Dec. Home box reads per frame 1.19 to 0, Framework layouts per frame 2.18 to 0.17, hit tests per frame 0.55 to 0.89 down to 0.11 to 0.16; p95 16.7 ms on Home and Framework; no errors (measure-before.jsonl, measure-after.jsonl). Cursor pill still resolves 150 ms after a scroll under a still pointer; 390, 768 and 1440 load with no errors; the Contact link still lands at the accordion's end.

- [x] G2: Every scroll linked motion draws exactly what it drew before at each sampled scroll spot (no visible change).
    CHECK: node scripts/perf/gate.cjs same
    EXPECT: ^SAME PASS
    EVIDENCE: SAME PASS, 23 spots identical (sample-before.jsonl, sample-after.jsonl).

- [x] G3: Scroll speed is unchanged and the same on every page: each Lenis keeps lerp 0.1 and wheel multiplier 1.
    CHECK: node scripts/perf/gate.cjs speed
    EXPECT: ^SPEED PASS
    EVIDENCE: SPEED PASS, 8 Lenis setups at lerp 0.1, wheel 1.

- [x] G4: The branch claude/home-current-version is pushed with this work.
    CHECK: git ls-remote origin refs/heads/claude/home-current-version
    EXPECT: refs/heads/claude/home-current-version
    EVIDENCE: pushed 16a3eb5; draft PR ritacompany/portfolio#118.

- [x] G5: MANUAL Three sessions exist (rebus, hero, work), start from this branch, carry the harness rules, and have
  done no work: the rebus session has only asked him for examples; hero and work wait for his prompt.
    EVIDENCE: rebus session_01NtNprpBWbyQy97MDifbanS asked for examples and used no tools (its transcript, 17 Dec); hero session_01NtNprrcDTW6hWAhkYjUxwh and work session_01NtNprtfdteWEtsv8KroiEo were created with no prompt, so they wait for his. All three start from claude/home-current-version with the ownership and harness brief.
