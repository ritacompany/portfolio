// Proposal, 3 Dec: the CHDWCK moment, direction B (docs/motion/home-chdwck-moment/). Desktop and tablet.
// The hero holds while the text above leaves, then a page coloured edge rises and erases CHDWCK; the wipe
// ends just before "Selected works" rises into view, so the word and the work never share the screen.
// Every value is a pure function of the scroll position, so the renderer can scrub it.
(function moment() {
  const wide = matchMedia("(min-width: 768px)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector(".hero");
  const word = document.querySelector(".hero__name");
  const wordImg = document.querySelector(".hero__wordmark");
  const title = document.querySelector(".works__title");
  const texts = [".hero__lede", ".hero__city", ".hero__move"].map((s) => document.querySelector(s)).filter(Boolean);
  if (!hero || !word || !title) return;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const range = (t, a, b) => clamp((t - a) / (b - a));
  // Sine in out, cubicBezier(0.37, 0, 0.63, 1), as motion-rules.md sets for scrubs.
  const bez = (x1, y1, x2, y2) => (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const c = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
    const d = (a, b, t) => 3 * (1 - 3 * b + 3 * a) * t * t + 2 * (3 * b - 6 * a) * t + 3 * a;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = c(x1, x2, t) - x, s = d(x1, x2, t); if (Math.abs(e) < 1e-6 || !s) break; t -= e / s; }
    return c(y1, y2, clamp(t));
  };
  const ease = bez(0.37, 0, 0.63, 1);
  const GLYPH = 1 - 0.229; // the SVG keeps 22.9 percent of its height below the letters
  let E = 1, on = false;

  const measure = () => {
    // E: the scroll at which the title's top reaches the bottom of the screen.
    const t = title.getBoundingClientRect().top + scrollY;
    E = Math.max(1, t - innerHeight);
  };
  const reset = () => {
    hero.style.transform = "";
    word.style.clipPath = "";
    texts.forEach((e) => { e.style.opacity = ""; e.style.transform = ""; });
  };
  const draw = () => {
    if (!on) return;
    const s = Math.max(0, scrollY), p = s / E;
    // Hold: the hero moves with the scroll until the wipe is done, then lets go where it is.
    const hold = Math.min(s, 0.95 * E);
    hero.style.transform = `translateY(${hold}px)`;
    // The text above leaves in reading order, 0 to 0.30.
    texts.forEach((e, i) => {
      const k = ease(range(p, i * 0.05, i * 0.05 + 0.2));
      e.style.opacity = String(1 - k);
      e.style.transform = `translateY(${-16 * k}px)`;
    });
    // The edge: from the foot of the letters to their top, 0.40 to 0.95.
    const w = ease(range(p, 0.4, 0.95));
    const foot = (1 - GLYPH) * 100; // percent of the image below the letters
    const inset = foot + (100 - foot) * w;
    wordImg.style.clipPath = `inset(0 0 ${inset.toFixed(3)}% 0)`;
  };
  const sync = () => {
    const want = wide.matches && !reduce.matches;
    if (want !== on) { on = want; if (!on) { reset(); wordImg.style.clipPath = ""; } }
    measure(); draw();
  };
  addEventListener("scroll", draw, { passive: true });
  addEventListener("resize", sync);
  wide.addEventListener("change", sync);
  reduce.addEventListener("change", sync);
  if (document.readyState === "complete") sync(); else addEventListener("load", sync);
  window.__moment = { sync, draw, get E() { return E; } };
})();
