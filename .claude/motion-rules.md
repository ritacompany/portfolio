# Motion rules

Read on demand for any animation work on any page of the portfolio, with `.claude/motion-patterns.md`.
If a case study has a motion plan of its own, that plan wins wherever the two differ.

## Video first (his rule, 27 Nov)
- New motion goes to him as a video first. It is built on the page only after he says yes to that video.
- Keep it simple: the smallest build that matches the video he approved. No over engineering.

## Two kinds of motion
- **Live** runs in the visitor's browser: scroll entrances, pins, scrubs, staggers, hover, a scripted
  mockup playing on the page. This is the default for anything on a case study page.
- **Clip** is rendered to video: a looping mockup inside a frame, or anything exported for social or Figma.
  Use a clip only when the piece must play identically everywhere, is too heavy to run live (3D, many
  layers) or has to leave the page.
- Say which one at the top of the piece's style guide.

## Which tool makes it (his yes, 22 Dec 2026)
- **Live motion**: the page's own setup, site/js/motion.js. HyperFrames makes video, so it is never used here.
- **Mockup clips and scroll scrubs**: scripts/render.mjs. HyperFrames was tried on the capacity card and gave the
  same look at about the same speed (docs/motion/capacity-hyperframes/review_log.md).
- **Produced videos**: HyperFrames. Case study teasers, social cuts, captioned or narrated walkthroughs, launch
  films: anything with scenes, titles, captions, sound or a voice.

Making a video in HyperFrames:
- Load the hyperframes skill. It builds; these rules decide. Where the two differ, these win: the bans, real
  product UI only, reference first, and his yes to the video.
- Agree the storyboard with him before building. Search its ready made blocks before hand building an effect, and
  drop any block that breaks a ban.
- Projects live in site/motion-lab/<piece>/. Final render at 60 fps (`--fps 60`); its default is 30.
- `check` passes with no errors, then the review loop below runs as for any clip.
- Usage reporting to HeyGen stays off (HYPERFRAMES_NO_TELEMETRY in .claude/settings.json).

## Interactive pieces
- Interactive UI motion, such as a hover or press effect on a button, gets a scripted pointer through window.seek(t) so it renders and reviews the same way, plus a live page he can use.
- An interactive piece is never done until Chadwick has felt it on a published tuner page (the shipped code
  inlined, the shared edit panel with a control for every value he would feel, Copy values that pastes into the shipped constants) and
  sent settings back or said it feels right. Gates passing, a clip or a screenshot sheet never close it.
  Its GATES.md carries that as an unchecked manual gate until he answers. Worked example: site/dev/week-carousel/index.html.
- Tuners, options pages and preview controls use the shared edit panel, site/dev/preview/edit-panel.js, never a panel of their own: it docks beside what he is tuning instead of over it. A standalone page loads it with one line, `<script src="/dev/preview/edit-panel.js" data-fluid defer></script>`, and lays itself out from its own width (container queries on body). A hook, tuner-panel-guard, sends back any page in site/dev or site/motion-lab that builds its own sliders or selects.
- Motion on the browser clock (page changes, page entrances, smooth scroll) is not rewritten to fit the render contract. It is filmed from the real site with scripts/record-browser.mjs and goes through the same review loop as a render.

## Both kinds
- Reference first: before code, write docs/motion/<piece>/style_guide.md from a reference (a site's code, a
  frame, a clip): what to take and what not to take. Then docs/motion/<piece>/state_list.md. Then build.
- Every piece has a reduced motion version: the state the motion argues for, at rest. Nothing moves.
- Banned: centered title on a gradient, motion inside media that only fades in, corner labels and frame
  borders, glow on UI, particle bursts, and every pattern marked rejected in motion-patterns.md.
- Real product UI only, from Figma exports. Never redraw a screen.
- Curves a project plan has already settled stay as recorded. New motion inside media uses the closed form
  springs in site/lib/motion.js. Check the start as well as the settle: a stiff spring covers 40 percent of a
  move in 0.2 s and reads as a snap. Presets: UI (tiny overshoot) for phones and chips, TYPE (none) for
  anything with text, HEAVY for big media. A value with several targets uses track().
- Scroll scrubs use a gentle curve (sine in out, cubicBezier(0.37, 0, 0.63, 1)) across most of the range.
  A steep curve leaves the first third of the scroll doing nothing and snaps in the middle.
- Size media to the frame (vh, %, container units), never fixed pixels, so one page works at desktop and
  390 wide.

## Live
- Plumbing is site/js/motion.js: GSAP, ScrollTrigger and Lenis on the GSAP ticker. Do not add a second
  scroll library or a second smooth scroll.
- Start from the shared entrances in motion-patterns.md (text fade, media curtain, stagger) before
  inventing one. A section gets its own moment only when it argues something the shared entrance cannot.
- Animate transform, opacity and clip path only. Reserve every frame's final size before it reveals.
- Entrances fire once. Anything a visitor triggers reverses from where it is.

## Mouse wheel and trackpad (added 30 Dec 2026)
- Anything tied to scroll is tried with a mouse wheel as well as a trackpad before Chadwick sees it. They are different: a wheel
  arrives in kicks and a flick piles up thousands of pixels.
- Try at least one slow notch, a steady scroll, a hard flick (12 events of 400 px, 25 ms apart), a flick that lands inside the piece and a
  notch back the other way. `prototypes/wheel-scroll/checks/lib.mjs` has `drive` for this.
- It passes when the piece ends in the right state after each one, nothing holds the screen half finished and it can be followed at the site's top scroll speed.
- A change to the scroll itself is checked for speed and for distance: a flick must take longer and still end where it did.
  Their own flicks are in `prototypes/wheel-scroll/checks/own-mouse.json`.
- Speed is limited once, at the page's scroll, never piece by piece. Do not lag a move behind a block that holds the screen.
  Why, and the setting: `docs/motion/wheel-scroll/RESEARCH.md`.

## Clip: the render contract
- Every clip is a pure function of time or scroll progress. window.seek(t) paints frame t.
- No setTimeout, no carried state between frames, no CSS transitions in render mode. requestAnimationFrame
  only drives seek in live preview, never in render mode (window.__RENDER__ is true there).
- A UI clip whose values swap in one frame renders with `--sub 1`. The default blur blends the old and new
  values into one ghosted frame.
- Never Math.random. Use rng(seed) or noise(x, seed) from site/lib/motion.js. The renderer fails any render
  that calls Math.random during a seek.
- Scroll driven clips read progress from the scroll position, so the renderer can scrub them. Never a lagging
  scrub (`scrub: 1`) or a smooth scroll lerp in render mode: both depend on scroll history.

## Reference first
- Before code, write docs/motion/<piece>/style_guide.md from a reference (a site's code, a frame, a clip): what to take and what not to take. Then docs/motion/<piece>/state_list.md. Then the clip, made in site/motion-lab or site/dev and reviewed below, goes to him. It is built into site/ only after his yes to the clip; the site hook (site-review-gate) refuses a motion file change until the piece's review_log.md passes.

## Review loop, before Chadwick sees anything
Problems are ranked, never scored: a score out of 10 finds nothing to fix (HyperFrames review guide).
- P0: must fix before anyone sees it. A pop, stutter or jump, anything cropped or clipped, layout shift,
  unreadable text at 390 wide, a clip seam that does not loop, a banned or rejected look.
- P1: fix this round unless it would cost more than the piece is worth: pacing, weak composition, a spring
  that snaps at the start.
- P2: note it, fix when cheap.

Each round:
1. Capture.
   Live: `node scripts/live-capture.mjs --page <page> --target "<section>" --items "<moving elements>"`, plus
   `--hover "<element>"` when anything responds to hover. It steps the page clock frame by frame at 1440 and
   390 wide, with motion on and with reduced motion on, and writes contact sheets, hover sheets and a report
   to output/motion/live/<page>/. Every P0 in its report is a P0 here. Look at every sheet for what numbers
   cannot judge. The built in browser is for a last look only: it freezes animation while its pane is hidden.
   Clip: render with `node scripts/render.mjs`, then again at `--width 390`. Then make the sheets with
   `node scripts/motion-review.mjs <clip> --state docs/motion/<piece>/state_list.md --loop`
   (drop `--loop` for a scrub): the contact sheet, the strips around every cut and seam and the 360 wide phone sheet.
2. List your own P0, P1 and P2 problems with times or scroll positions.
3. Fresh eyes: a subagent on Sonnet that sees only style_guide.md, state_list.md and the review images,
   never the code or your list. It returns its own P0, P1 and P2 list. Prompt it as a harsh motion director.
4. Write the round in docs/motion/<piece>/review_log.md:
   ## Round N
   Fresh eyes: <one line summary of what the subagent saw>
   - P0: <time or position> <problem>
   - P1: ...
   (or "No problems found" when both lists are empty)
5. Fix every P0. Run another round only while a P0 is open. P1 and P2 do not need another round.
6. Done when `node scripts/motion-check.mjs log docs/motion/<piece>/review_log.md` passes. Live pieces also
   need live-capture to print LIVE_CAPTURE_CLEAN. Clips also need
   `node scripts/motion-check.mjs strips output/motion/<clip>-review --state docs/motion/<piece>/state_list.md --loop`
   and, before shipping, two renders whose sha256 lines match.
