# Branch 2 Selected works marquee: proposal

Asked for 5 Dec 2026 in the chat "Portfolio: Branch 2 Selected works parallax": make the SELECTED WORKS band a
marquee, with settings to play with the speed and the spacing between the words and asterisks.

- Proposal page: `site/dev/home-b-marquee/` (the parallax proposal page with the marquee and a tuner in the edit panel).
- Review preview: https://claude.ai/artifact/HDerjtbVEosZryceSeXyWZ (390 to 1440, plus a Recording button).
- Plan, states and review: `docs/motion/home-b-marquee/`. Gates: `GATES.md`. Checks: `scripts/check-home-b-marquee.mjs`.
- `home-b.js` and `parallax.css` in the proposal folder are snapshots of the parallax proposal at commit 6508506,
  so the parallax stays visible; the parallax session owns the originals.

## Moving it into the site, on his yes
1. `marquee.js` to `site/js/`, with his tuned values in `MARQUEE`, loaded after GSAP on Branch 2's Home.
2. `marquee.css` joins `site/css/home-b.css` (its band gap rule replaces the two existing band gap lines).
3. The band markup in `site/index.html` stays as it is; the script wraps it.
4. If the parallax has not landed yet, GSAP must load on Home for the marquee's ticker.
5. Point the checks at `/` and run them again.
