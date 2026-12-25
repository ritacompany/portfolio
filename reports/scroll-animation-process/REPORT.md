# How to make the harness scroll without rebuilding it

Researched 25 Dec 2026. The page to read is `index.html`; this file holds the evidence behind it.

## Answer
The problem is the order of work. The full scroll was built each round before anyone had agreed the words, the order or the lengths, so he could only find timing problems by scrolling a finished build. The fix is a known way of working: words and moves on one sheet, a rough film, one finished room, copy to nine, one full scroll. No tool or skill found replaces this. Install nothing.

## What the repo shows (checked)
- Three page versions, then a tool: 351d8ee (24 Dec), 6ee6346 and af7a6f4 (25 Dec), 579ddc0 (tool), 78a3e43 and 0cefdeb (marks).
- `docs/motion/cs3-harness-scroll/` with the style guide, state list and review log first appears in af7a6f4, the third version. `.claude/motion-rules.md` asks for both before code.
- `.claude/motion-rules.md`, "Video first (his rule, 27 Nov)": new motion goes to him as a video first. No clip sent to him and no yes is recorded for this piece. A film was made for the reviewer (flow-GATES S7).
- The same file says an interactive piece keeps an unticked gate until he has felt it. flow, studio and walk gates hold 7, 10 and 8 items, all ticked.
- `live-capture.mjs` could not be used on this piece (review_log.md): it scrolls one element into view and this is a long scrub.
- Starting values run through `Moments`: 80.7 screens, opening 3.7, 7.7 for each of ten parts, 83 moments, 150 sliders. Per part: in 1.1, move 1, lie 0.9, draw 1.7, rest 0.5, rise 0.9, out 1.1, wide 0.5. Getting in and out is 4.5, or 45 over ten parts.
- Every part shares one set of lengths. studio-GATES C10 lists "a scroll length for one part alone" as not built.
- Words per part in `words.json`, eyebrow included: 21, 124, 18, 21, 22, 18, 109, 18, 92, 19. All words: 593.
- code-motion has no step for words, reading time or proving one part before the rest.

## Installed skills, opened and judged
| Skill | Fit |
|---|---|
| code-motion | Right order. Lacks words and one part first |
| scrollytelling | Pattern questions and code. No timing plan or approval. Its impact numbers carry no source |
| gsap-scrolltrigger | Code reference |
| motion-design, motion-system | Durations in ms for interface motion |
| hyperframes | Video. Has storyline picks and a shot spec. Not needed for a rough film of a page |
| figma-use-motion | Animates Figma layers only |
| variate | Four versions of one file. Compares looks |
| resource-sourcing | A way to search for skills. Not used; the search was done by hand |

## Outside options
Dates from the npm registry and the last public commit, 25 Dec 2026.

| Option | Licence | Upkeep | Why not |
|---|---|---|---|
| DialKit | MIT | 3.0.2 on 24 Dec 2026, 3.0.0 on 15 Dec | Plain JS timeline and save to code. Runs in seconds. Backup |
| Theatre.js | core Apache 2.0, studio AGPL 3.0 | 0.7.2 May 2024, last commit Apr 2024 | Can drive any JS value. Public repo stalled |
| GSDevTools | GSAP standard, free | gsap 3.15.1 Nov 2026 | Does not work with ScrollTrigger, by its own docs |
| renderman1999/gsap-timeline-editor | MIT | Nov 2026 | Previews its own shapes only |
| Figma Motion | Open beta | Launched June 2026 | Needs the art redrawn as layers |
| Motion Studio | Free to edit, paid to apply | motion 15.0.3 Dec 2026 | Expression values are read only |
| Rive, Cavalry | Free plans | Active | Redraw everything |
| Tweakpane, Leva, lil-gui | MIT | Nov 2024, Oct 2025, Oct 2025 | Sliders only. We already have those |
| Motion Canvas, Remotion | MIT, own licence | Dec 2024, Dec 2026 | Make video, not a scroll page |
| scroll-story skill | MIT | Oct 2026 | React and product demos. Borrow its table and hold advice |
| scroll-driven-3d-story skill | has a licence file | Nov 2026 | three.js. Says to make a storyboard first |
| MengTo gsap-scrolltrigger-storytelling | has a licence file | Dec 2026 | General advice, no approval step |
| greensock/gsap-skills | MIT | Apr 2026 | Library code only |

Stars were not recorded: GitHub refused the count.

## What is known and what is my inference
Known, with quotes in `claims.json`: storyboard before code, words approved first, one section prototyped, animatics settle timing, captions after the camera settles, reading speed.

Inferred:
- A rough film will help a scroll piece. No published studio case was found that does this for scroll. A film cannot show how a person's own scrolling feels, which is why step 3 exists.
- Repeating one move ten times is the harder part. No study was found.
- 45 screens for three full trips and seven short stops: 3.7 + 3 x 7.7 + 7 x about 2.6.
- `scripts/render.mjs` in scroll mode can film this. It is written for that, but it was not run on this piece.

Gaps: nothing first hand was found from the NYT, Reuters or Apple on how they agree timing. Several Codrops and Awwwards pages could not be opened.

Also read, not used on the page: Bostock on scroll linked transitions leaving a reader mid move, and a Utah study of 240 people where animated transitions affected engagement and stepped or continuous control may not have.

## How claims were checked
`node check-claims.mjs` fetches each source again and looks for the exact quote. 42 of 42 found, and a made up control quote was not. This is not a second reader: the repo's cost guard counts three helpers a turn, and refused attempts used them up, so no fresh agent judged whether each claim is a fair reading.

[//]: # (page: https://claude.ai/artifact/4FaZTf8TjbFJg8B6tQws5j)
