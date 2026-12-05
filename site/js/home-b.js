// Home branches (4 Dec): Lenis at the site's setting and the navbar fixed from 768 up, as the current Home
// does (home-motion.js). Motion for the new sections is his to set; nothing else moves yet.
(() => {
  if (!document.querySelector(".home-b")) return;
  const root = document.documentElement;
  if (matchMedia("(min-width: 768px)").matches) root.classList.add("hb");
  matchMedia("(min-width: 768px)").addEventListener("change", (e) => root.classList.toggle("hb", e.matches));
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.Lenis) return;
  const lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  new MutationObserver(() => (document.body.classList.contains("is-locked") ? lenis.stop() : lenis.start()))
    .observe(document.body, { attributes: true, attributeFilter: ["class"] });
})();
