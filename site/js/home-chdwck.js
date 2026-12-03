// The CHDWCK moment on Home, version 2 (his yes, 3 Dec; docs/motion/home-chdwck-moment/). Desktop and tablet.
// CHDWCK and the text above drift up as one block at half the page speed and dissolve from the foot up,
// gone before "Selected works" can show. The title then holds in the middle of the screen (CSS sticky)
// while the work cards scroll over it. Every value is a pure function of the scroll position.
(function moment() {
  const wide = matchMedia("(min-width: 768px)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const block = document.querySelector(".hero");
  const title = document.querySelector(".works__title");
  if (!block || !title) return;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const range = (t, a, b) => clamp((t - a) / (b - a));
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
  const FLOAT = -0.5; // the block rises at half the page speed, so it drifts up and away while it dissolves across the whole room
  let E = 1, on = false, top = 0, foot = 1, H = 1;

  const measure = () => {
    const prev = block.style.transform; block.style.transform = "";
    const t = title.getBoundingClientRect().top + scrollY;
    E = Math.max(1, t - innerHeight);
    // The content inside the hero box: from the top of the lede to the foot of the CHDWCK letters.
    const hb = block.getBoundingClientRect(), lede = document.querySelector(".hero__intro").getBoundingClientRect();
    const img = document.querySelector(".hero__wordmark").getBoundingClientRect();
    H = hb.height; top = lede.top - hb.top; foot = img.top - hb.top + img.height * (1 - 0.229);
    block.style.transform = prev;
  };
  const reset = () => { block.style.transform = ""; block.style.maskImage = block.style.webkitMaskImage = ""; document.documentElement.classList.remove("moment-on"); };
  const draw = () => {
    if (!on) return;
    const s = Math.max(0, scrollY), p = s / E;
    const k = ease(range(p, 0, 0.97));
    block.style.transform = `translate3d(0, ${(-FLOAT * s).toFixed(2)}px, 0)`;
    // Dissolve from the foot up: a soft band sweeps from the foot of the letters to above the lede.
    const band = 0.35 * (foot - top);
    const edge = foot - k * (foot - top); // the band's lower edge, px from the top of the hero box: at the end it reaches the top of the lede
    const m = `linear-gradient(to bottom, #000 ${(edge - band).toFixed(1)}px, transparent ${edge.toFixed(1)}px)`;
    block.style.maskImage = block.style.webkitMaskImage = k >= 1 ? "linear-gradient(transparent, transparent)" : (k <= 0 ? "" : m);
  };
  const sync = () => {
    const want = wide.matches && !reduce.matches;
    if (want !== on) { on = want; if (!on) reset(); else document.documentElement.classList.add("moment-on"); }
    measure(); draw();
  };
  addEventListener("scroll", draw, { passive: true });
  addEventListener("resize", sync);
  wide.addEventListener("change", sync);
  reduce.addEventListener("change", sync);
  if (document.readyState === "complete") sync(); else addEventListener("load", sync);
  window.__moment = { sync, draw, get E() { return E; } };
})();
