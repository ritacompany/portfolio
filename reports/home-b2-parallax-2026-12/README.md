# Branch 2 Selected works parallax: proposal

Asked for 5 Dec 2026 in the chat "Portfolio: Branch 2 work section image expansion": build the picture motion
from swipe `code/parallax-images.md` on Branch 2's Selected works and tune it until it feels right.

- Proposal page: `site/dev/home-b-parallax/` (the Home page with the effect and a tuner in the edit panel).
- Review preview: https://claude.ai/artifact/9GnbxCdogRvente63McVY1 (390 to 1440, plus a Recordings button).
- Plan, states and review: `docs/motion/home-b-parallax/`. Gates: `GATES.md`. Checks: `scripts/check-home-b-parallax.mjs`.

## Moving it into the site, on his yes
The site gate holds `site/` until he approves, so nothing outside `site/dev` changed.
1. `site/dev/home-b-parallax/vendor/ScrollTrigger-3.13.0.min.js` to `site/vendor/`.
2. `site/dev/home-b-parallax/home-b.js` replaces `site/js/home-b.js`, with his tuned values in `PARALLAX`.
3. In `site/index.html`: the two picture frames as in the proposal page (`data-parallax-frame`, the Haven
   `.wk-par` wrapper, the Mondai `.wk-media-mondai__zoom` wrapper), and GSAP plus ScrollTrigger before Lenis.
4. `parallax.css` joins `site/css/home-b.css`, replacing the old hover lines for the two pictures and the
   Mondai art's `translate` centring.
5. `site/dev/home-b-parallax/haven-card-expanded.webp` replaces `site/assets/home-b/haven-card.webp` (and the
   img's width and height become 982 and 1219). His original is in its centre; the margin is an AI outpaint
   (FLORA, Nano Banana Pro, $0.36 for two runs), rebuilt by `haven-expand/comp.py`.
6. Point the checks at `/` and run them again.

## Open
- Mondai position: his decision, 5 Dec ("yes"): it is decided only in the marquee session's Mondai versions
  (branch claude/home-b2-marquee, PR #98). The 20 percent lift here stays until he picks one, then comes out so
  the two PRs agree.
- Lenis: Branch 2 runs lerp 0.1 and wheel 1; commit 0682a22 on another branch records his pick of 0.075 and
  0.9 for every page. Not changed here; the tuner's Scroll tab lets him feel both.
- The marquee for the SELECTED WORKS band is a separate session and PR (branch claude/home-b2-marquee).
