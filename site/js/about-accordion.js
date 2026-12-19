// About accordion on the home page (his "updated hero" frame, New about section 6685:36941; his ask, 15 Dec). The
// About row accordion's motion (docs/motion/capabilities-accordion/, from Reform Co's capabilities section): the
// section pins, holds, then the DSGNR panel narrows to nothing while its words fade, linear and scrubbed straight from
// the scroll position, and the end panel, the footer for now, slides in from the right and fills. Drawn in the same
// frame Lenis moves the page (js/home-motion.js starts Lenis), so the panel never trails the pinned row.
// From 1200 up with motion; below that or with reduced motion home-mvp.css stacks the section and nothing moves.

const section = document.querySelector(".ab");
if (section) {
  const panel = section.querySelector("[data-closes]");
  const fades = [...section.querySelectorAll(".ab__fade")];
  const end = section.querySelector(".ab__end .footer__main");
  const row = section.querySelector(".ab__row");
  const label = section.querySelector(".ab__label");
  const header = document.querySelector(".page-header");
  const desktop = matchMedia("(min-width: 1200px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const live = () => desktop.matches && !reduced.matches;

  // Timeline: hold 3 units, then the panel closes over 8 (it is 1283 wide, about three of the motion lab's boxes),
  // at the motion lab's pace of one twelfth of the screen height per unit.
  const HOLD = 3, SPAN = 8, UNITS = HOLD + SPAN;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  let range = 0, open = 1283, rowH = 870, vh = 900, col = 117;

  // Sizes follow the width, as in the 1440 frame (--f = --s). A screen shorter than the frame's 922 (the 870 row and
  // the navbar's 52) only tightens the spacing up and down (--v); scaling the whole panel to the height pulled the
  // content in from the right on a laptop (his notes, 15 Dec).
  function measure() {
    const vw = document.documentElement.clientWidth;
    vh = innerHeight;
    const s = vw / 1440;
    rowH = Math.min(vh - 52, 870 * s);   // the navbar's 52 stays clear above the row
    col = 117 * s;
    section.style.setProperty("--s", String(s));
    section.style.setProperty("--f", String(s));
    section.style.setProperty("--v", String(Math.min(s, rowH / 870)));
    section.style.setProperty("--vw", vw + "px");
    range = (UNITS * vh) / 12;
    section.style.setProperty("--ab-range", range + "px");
    open = 1283 * s;
    top = section.getBoundingClientRect().top + scrollY;
    drawn = "";
  }

  // The section's top on the page, measured with the sizes, so a frame reads only the scroll (17 Dec).
  let top = 0;
  function progress() {
    return range > 0 ? clamp01((scrollY - top) / range) : 0;
  }

  // Lenis and the page's own scroll event both call draw in a frame; the second call, and any frame where nothing
  // moved, writes nothing.
  let drawn = "";
  function draw() {
    const on = live();
    const key = on ? String(progress()) : "off";
    if (key === drawn) return;
    drawn = key;
    if (!on) {
      panel.style.width = ""; label.style.flexBasis = ""; row.style.height = ""; section.style.removeProperty("--ab-line");
      if (header) header.style.transform = "";
      fades.forEach((el) => (el.style.opacity = "")); if (end) end.style.opacity = ""; return;
    }
    const t = clamp01((progress() * UNITS - HOLD) / SPAN);
    // second half of the closing: the column closes, the row grows to the whole screen and the navbar leaves
    const u = clamp01((t - 0.5) / 0.5);
    // under a pixel left is snapped shut, so no hairline of the closed panels' lines stays at the edge
    const px = (v) => (v < 1 ? 0 : v) + "px";
    panel.style.width = px(open * (1 - t));
    label.style.flexBasis = px(col * (1 - u));
    row.style.height = rowH + (vh - rowH) * u + "px";
    section.style.setProperty("--ab-line", String(1 - u));
    if (header) header.style.transform = u > 0 ? `translateY(${-110 * u}%)` : "";
    fades.forEach((el) => (el.style.opacity = String(1 - t)));
    if (end) end.style.opacity = String(clamp01(t * 5));
  }

  const update = () => { measure(); draw(); };
  update();
  addEventListener("scroll", draw, { passive: true });
  addEventListener("resize", update);
  desktop.addEventListener("change", update);
  reduced.addEventListener("change", update);
  if (document.fonts) document.fonts.ready.then(update);
  // Anything above that changes height (images, the work devices) moves the section; measure again.
  if ("ResizeObserver" in window) new ResizeObserver(update).observe(document.body);

  // The footer lives in the end panel, which only shows once the accordion has run, so a link to #contact goes to the
  // end of the section rather than to its top.
  const toEnd = () => top + range + 1;
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href="#contact"]');
    if (!a || !live()) return;
    e.preventDefault();
    e.stopPropagation();
    const lenis = window.__hm && window.__hm.lenis;
    if (lenis) lenis.scrollTo(toEnd());
    else scrollTo({ top: toEnd(), behavior: "smooth" });
  }, true);

  // Lenis starts in js/home-motion.js, a deferred script that runs after this module; hook it once the page is ready.
  // A module runs before the deferred scripts, so wait for DOMContentLoaded (after them) unless Lenis is already up.
  let hooked = false;
  const hook = () => { const lenis = window.__hm && window.__hm.lenis; if (lenis && !hooked) { lenis.on("scroll", draw); hooked = true; } };
  hook();
  if (!hooked) { document.addEventListener("DOMContentLoaded", hook, { once: true }); addEventListener("load", hook, { once: true }); }
}
