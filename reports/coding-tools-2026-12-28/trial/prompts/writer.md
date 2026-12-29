Write one random-use test for a small browser tool. You did not build it and must not read its source or any file outside this folder. The test will later be run on other versions of the same tool, so it must not depend on accidents of one version.

BRIEF-A

A later version has a slightly different bar:

BRIEF-B

URL of the first version: http://localhost:7101/  URL of the later one: http://localhost:7102/

What to make: `fuzz.mjs`, run as `node fuzz.mjs URL SEED RUNS STEPS`, using fast-check's model based commands (`fc.commands`, `fc.asyncModelRun`; `import fc from "fast-check"` works here) driving headless Chromium through Playwright (`createRequire(import.meta.url)("playwright")`, launch args ["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"], viewport 1800x860, clipboard-read and clipboard-write permissions). The page takes about 10 seconds to be ready. `window.openPencil.getStore()` gives the editor's state: use it only to read, never to change. Act only as a person can.
- Actions: everything a person can reach: every button of the bar, sliders, selecting layers, dragging, editor shortcuts, editor panel buttons, window size, reload. Actions that a version does not have are skipped.
- Rules: a short list of things that must always be true whatever he did, taken from the brief and from what any sensible person expects of such a tool, not from paths. After each action or at the end of a run, whichever is right. Each rule prints a plain sentence when it breaks, with the shortest list of actions fast-check could cut it to.
- A rule that fires when nothing is wrong is worse than no rule: before you finish, look at each kind of failure you get on both versions, decide if it is a real fault or your rule's mistake and fix the rule if it is yours. Do not remove a rule because the tool really fails it.
- Keep going after a failure so one fault does not hide others: report each broken rule once per run.
- Under 10 minutes for 10 runs of 25 steps.

No web access, install nothing. Finish with rules.md (each rule in one plain line, and each real fault you saw with its shortest actions, by version) and reply with a short summary.
