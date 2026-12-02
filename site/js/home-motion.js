// Home motion (his ask, 10 Nov; moved from the preview on his yes, 22 Nov). Pairs with the "Home motion"
// block at the end of home.css.
//   Scroll   Lenis at the preview's 7 Oct setting (lerp 0.075, wheel 0.9), on every page by his pick 2 Dec (A19, [site change]
//            card in the Haven session), so Home and Haven scroll the same. Off with reduced motion.
//   Nav      fixed to the top from 768 up (home.css, once this script adds html.hm).
//   Text     the card labels, About and Current role fade in as Haven's text blocks do: opacity only,
//            1.4 s, 0.15 s apart, once the block is 100 px inside the screen. A block already above the
//            screen (a link that lands lower down) shows at once.
//   Refresh  starts at the top of the page (his ask, 10 Nov); a link with a hash still lands on its section.
// Not here, on purpose: the card rise and square reveal (removed at his call, 16 Nov), the hover layer and
// hover Learn more (his ask, 21 Nov: the site cursor carries Learn more), the tuning panel (preview only),
// the bigger gap above Selected works (his newest frame, 22 Nov, sets the cards at 1042) and the Product
// Designer exit (the newest navbar has no role line from 768 up).
(() => {
  const home = document.querySelector(".home");
  if (!home) return;
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("hm");

  // Learn more under the card (his Small button, 23 Nov): pressing anywhere on the card fills it while the finger
  // or button is down. Done here rather than with :active alone, which iPhone Safari skips without a touch listener.
  home.querySelectorAll(".work-card").forEach((card) => {
    const more = card.querySelector(".work-card__more");
    if (!more) return;
    const off = () => more.classList.remove("is-pressed");
    card.addEventListener("pointerdown", () => more.classList.add("is-pressed"), { passive: true });
    ["pointerup", "pointercancel", "pointerleave", "blur"].forEach((t) => card.addEventListener(t, off, { passive: true }));
    addEventListener("scroll", off, { passive: true });
  });

  // Phone works (his ask, 24 Nov): each card's title block and Learn more share a line while they stay more than
  // 24 px apart. Once either card runs out of room, both cards drop their button under the title, left aligned,
  // so the two always match. Measured from the content's own widths, so it holds for any text length.
  const works = home.querySelector(".works__cards");
  // Tablet (his board answer, 29 Nov): the same rule, measured on the description line under the image.
  const phone = matchMedia("(max-width: 1199.98px)");
  const tablet = matchMedia("(min-width: 768px)");
  const stack = () => {
    if (!works) return;
    if (!phone.matches) { works.classList.remove("is-stacked"); return; }
    const tight = [...works.querySelectorAll(".work-card")].some((card) => {
      const head = card.querySelector(".work-card__head"), more = card.querySelector(".work-card__more");
      if (!head || !more) return false;
      const desc = card.querySelector(".work-card__desc");
      const parts = tablet.matches && desc ? [desc] : [...head.children].filter((el) => getComputedStyle(el).display !== "none");
      const title = Math.max(0, ...parts.map((el) => el.getBoundingClientRect().width));
      return card.clientWidth - title - more.getBoundingClientRect().width <= 24;
    });
    works.classList.toggle("is-stacked", tight);
  };
  if (works) {
    stack();
    if ("ResizeObserver" in window) new ResizeObserver(stack).observe(works);
    phone.addEventListener("change", stack);
    tablet.addEventListener("change", stack);
    if (document.fonts) document.fonts.ready.then(stack);
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);

  window.__hm = { lenis: null };
  if (!reduced && window.Lenis) {
    const lenis = new window.Lenis({ lerp: 0.075, wheelMultiplier: 0.9, anchors: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    // The phone menu locks the page (body.is-locked); Lenis stops with it.
    new MutationObserver(() => (document.body.classList.contains("is-locked") ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.__hm.lenis = lenis;
  }

  const TEXT_DUR = 1400, TEXT_STAGGER = 150, TEXT_EASE = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
  const blocks = [];
  const block = (el, items) => {
    items = items.filter(Boolean);
    if (el && items.length) { blocks.push({ el, items }); items.forEach((it) => it.classList.add("hm-item")); }
  };
  // Watched by the card, not its head: on the phone the head is display: contents, has no box and would never
  // be seen coming on screen, so the card text stayed hidden.
  home.querySelectorAll(".work-card").forEach((c) => { const h = c.querySelector(".work-card__head"); if (h) block(c, [...h.children]); });
  const story = home.querySelector(".about-story");
  if (story) block(story, [story.querySelector(".about__label"), ...story.querySelectorAll(".about__body > *")]);
  const role = home.querySelector(".about-role");
  if (role) block(role, [role.querySelector(".about__label"), role.querySelector(".about__when"), role.querySelector(".about__body")]);

  const show = (b, instant) => {
    if (b.shown) return;
    b.shown = true;
    b.items.forEach((it, i) => {
      it.style.transition = instant ? "none" : `opacity ${TEXT_DUR}ms ${TEXT_EASE} ${i * TEXT_STAGGER}ms`;
      it.classList.add("hm-in");
    });
  };
  if (reduced || !("IntersectionObserver" in window)) { blocks.forEach((b) => show(b, true)); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const b = blocks.find((x) => x.el === e.target);
    if (!b) return;
    if (e.isIntersecting) show(b, false);
    else if (e.boundingClientRect.bottom < 0) show(b, true);
    else return;
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -100px 0px" });
  blocks.forEach((b) => io.observe(b.el));
})();
