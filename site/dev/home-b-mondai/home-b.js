// Mondai drift versions, 5 Dec (docs/motion/home-b-mondai/). Starts from the parallax proposal's home-b.js at
// commit 6508506; only the Mondai drift changes (MONDAI below) and Haven's drift gets an on and off switch so
// the Mondai picture can be felt alone. The parallax session owns the original.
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
  // The Mondai versions the tuner offers, by name (see MONDAI below for what each value means).
  const VERSIONS = {
    today: { from: 0, to: 19, size: 1, ends: "top" },
    a: { from: -12, to: 0, size: 1.08, ends: "top" },
    b: { from: -12, to: 0, size: 1.08, ends: "middle" },
    c: { from: -8, to: 4, size: 1.08, ends: "top" },
  };

  // The laptop's top centre inside the Mondai art layer, in px, so a bigger size grows down and out from the
  // laptop's top edge. The cutout (817 by 1024) covers the layer from the bottom; its laptop starts at row 148
  // and spans columns 119 to 718. Measured from the layer's own box, so it holds at every width.
  function laptopTop(art) {
    const img = art && art.querySelector(".wk-media-mondai__laptop");
    if (!img) return "50% 0%";
    const w = img.offsetWidth, h = img.offsetHeight, k = Math.max(w / 817, h / 1024);
    const x = img.offsetLeft + (w - 817 * k) / 2 + 418.5 * k, y = img.offsetTop + h - 1024 * k + 148 * k;
    return `${x.toFixed(2)}px ${y.toFixed(2)}px`;
  }

  const { gsap, ScrollTrigger, Lenis } = window;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !gsap || !ScrollTrigger) {
    // Reduced motion: Mondai as drawn, at the version's size. The CSS scale property, since the site's reduced
    // motion rule pins the art's transform to none.
    const art = document.querySelector(".wk-b2 [data-parallax='mondai']");
    const restSize = (size) => { if (art) { art.style.transformOrigin = laptopTop(art); art.style.scale = String(size); } };
    addEventListener("resize", () => art && (art.style.transformOrigin = laptopTop(art)));
    restSize(1.08);
    window.HomeB = { lenis: null, parallax: {}, mondai: { size: 1.08 }, versions: VERSIONS, apply: (v) => { if (v && v.size) restSize(v.size); }, reduced: true };
    return;
  }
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
  const PARALLAX = { on: true, travel: 19, scale: null, start: 100, end: 0, scrub: 0, haven: true };

  // Mondai versions. from and to: where the laptop and chair sit at the start and end of the drift, in percent
  // of the frame's height from where they are drawn; negative is higher. size: their scale around the laptop's
  // top centre. ends: "top" finishes when the frame's bottom leaves the top of the screen, "middle" when the
  // frame's middle reaches the middle of the screen. Today's proposal is { from: 0, to: 19, size: 1, ends: "top" }.
  const MONDAI = { version: "a", from: -12, to: 0, size: 1.08, ends: "top" };
  // ?version=b opens on a version, for links and the renderer (the tuner's saved values win over it).
  const asked = new URLSearchParams(location.search).get("version");
  if (VERSIONS[asked]) Object.assign(MONDAI, { version: asked }, VERSIONS[asked]);
  const ORIGIN = () => laptopTop(document.querySelector(".wk-b2 [data-parallax='mondai']"));

  const section = document.querySelector(".wk-b2");
  let revert = null;
  function apply(values = {}) {
    const { version, from, to, size, ends, ...rest } = values;
    for (const [k, v] of Object.entries({ version, from, to, size, ends })) if (v !== undefined) MONDAI[k] = v;
    Object.assign(PARALLAX, rest);
    if (revert) revert();
    revert = null;
    section.classList.toggle("is-parallax", PARALLAX.on);
    if (!PARALLAX.on) return;
    const ctx = gsap.context(() => {
      for (const layer of section.querySelectorAll("[data-parallax]")) {
        if (layer.dataset.parallax === "haven" && !PARALLAX.haven) { gsap.set(layer, { yPercent: 9.5, scale: 1.19, transformOrigin: "50% 100%" }); continue; }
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
          // Mondai: the laptop and chair drift from MONDAI.from to MONDAI.to, in percent of the frame's height
          // from where they are drawn (negative is higher, so the laptop's top tucks under the frame's top),
          // scaled by MONDAI.size around the laptop's top centre. MONDAI.ends "middle" finishes the drift
          // when the frame's middle reaches the screen's middle and holds still after.
          const m = MONDAI, st = m.ends === "middle"
            ? { ...scrollTrigger, end: "center 50%" } : scrollTrigger;
          gsap.set(layer, { transformOrigin: ORIGIN() });
          gsap.fromTo(layer, { y: () => (frame.offsetHeight * m.from) / 100, scale: m.size },
            { y: () => (frame.offsetHeight * m.to) / 100, scale: m.size, ease: "none", scrollTrigger: st, invalidateOnRefresh: true });
        }
      }
    }, section);
    revert = () => ctx.revert();
  }
  if (section) apply({});
  // A resize changes the art layer's box, so the laptop's top moves inside it: keep the origin on it.
  ScrollTrigger.addEventListener("refreshInit", () => {
    const art = section && section.querySelector("[data-parallax='mondai']");
    if (art && PARALLAX.on) gsap.set(art, { transformOrigin: ORIGIN() });
  });

  // The tuner on the proposal page and the renderer reach the effect through here.
  window.HomeB = { lenis, parallax: PARALLAX, mondai: MONDAI, versions: VERSIONS, apply: section ? apply : () => {} };
  window.seek = () => ScrollTrigger.update();
})();
