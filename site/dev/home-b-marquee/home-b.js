// Snapshot of site/dev/home-b-parallax/home-b.js at commit 6508506 (5 Dec), copied so the marquee proposal
// keeps the parallax visible and the review preview carries every file. The parallax session owns the original.
// Home branches (4 Dec): Lenis at the site's setting and the navbar fixed from 768 up, as the current Home
// does (home-motion.js).
// Proposal, 5 Dec: this file replaces site/js/home-b.js on his yes. Lenis now runs on gsap.ticker (one loop)
// and tells ScrollTrigger about every scroll, and Branch 2's Selected works pictures drift inside their
// frames: the details.so Parallax Images effect, swipe code/parallax-images.md. Plan and states:
// docs/motion/home-b-parallax/. Lenis keeps Branch 2's values (lerp 0.1, wheel 1).
(() => {
  if (!document.querySelector(".home-b")) return;
  const root = document.documentElement;
  if (matchMedia("(min-width: 768px)").matches) root.classList.add("hb");
  matchMedia("(min-width: 768px)").addEventListener("change", (e) => root.classList.toggle("hb", e.matches));
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);

  // Reduced motion: native scroll and no parallax. Haven rests at the midpoint of the drift (CSS).
  const { gsap, ScrollTrigger, Lenis } = window;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // The renderer (scripts/render.mjs) scrolls the page itself and needs every frame to depend only on the
  // scroll position, so no smooth scroll there.
  let lenis = null;
  if (Lenis && !window.__RENDER__) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    new MutationObserver(() => (document.body.classList.contains("is-locked") ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

  // Picture parallax. travel: how far each picture drifts, in percent of its frame's height, while the frame
  // crosses the screen. scale: Haven's zoom from its bottom centre, 1 + travel / 100 when null, so the frame
  // never shows an edge. start and end: where the frame's top starts and its bottom ends the drift, in
  // percent of the screen from the top (100 is the bottom). scrub: 0 follows the scroll exactly, a number
  // is the seconds the picture takes to catch up.
  const PARALLAX = { on: true, travel: 19, scale: null, start: 100, end: 0, scrub: 0 };

  const section = document.querySelector(".wk-b2");
  let revert = null;
  function apply(values) {
    Object.assign(PARALLAX, values);
    if (revert) revert();
    revert = null;
    section.classList.toggle("is-parallax", PARALLAX.on);
    if (!PARALLAX.on) return;
    const ctx = gsap.context(() => {
      for (const layer of section.querySelectorAll("[data-parallax]")) {
        const frame = layer.closest("[data-parallax-frame]");
        const scrollTrigger = {
          trigger: frame, start: `top ${PARALLAX.start}%`, end: `bottom ${PARALLAX.end}%`,
          scrub: PARALLAX.scrub > 0 ? PARALLAX.scrub : true,
        };
        if (layer.dataset.parallax === "haven") {
          // The spec as written: scaled from the bottom centre, sliding 0 to travel percent of its height.
          const scale = PARALLAX.scale ?? 1 + PARALLAX.travel / 100;
          gsap.fromTo(layer, { yPercent: 0, scale, transformOrigin: "50% 100%" },
            { yPercent: PARALLAX.travel, scale, ease: "none", scrollTrigger });
        } else {
          // Mondai: the laptop cutout already overhangs its frame, so it drifts the same distance with no zoom.
          gsap.fromTo(layer, { y: 0 },
            { y: () => (frame.offsetHeight * PARALLAX.travel) / 100, ease: "none", scrollTrigger, invalidateOnRefresh: true });
        }
      }
    }, section);
    revert = () => ctx.revert();
  }
  if (section) apply({});

  // The tuner on the proposal page and the renderer reach the effect through here.
  window.HomeB = { lenis, parallax: PARALLAX, apply: section ? apply : () => {} };
  window.seek = () => ScrollTrigger.update();
})();
