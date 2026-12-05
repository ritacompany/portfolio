// Proposal, 5 Dec: Branch 2's SELECTED WORKS band as an endless marquee. Plan and states:
// docs/motion/home-b-marquee/. On his yes this file joins site/js/ with his tuned values in MARQUEE.
// One loop: the band moves from gsap.ticker, the same clock Lenis runs on (home-b.js). No second
// requestAnimationFrame loop and no scroll library of its own.
(() => {
  const band = document.querySelector(".wk-b2 .wk__band");
  if (!band) return;

  // Every value the tuner shows; Copy values names each one, so it pastes straight back here.
  // on: false holds the band still where today's page has it.
  // speed: pixels per second at 1440. Tablet and phone scale it by their type size (64 and 40 against 96),
  //   so the words cross the band at the same pace for their size at every width.
  // spacing: pixels between each word and asterisk at 1440. 65 is today's gap; tablet keeps the same number
  //   and the phone scales today's 24 by the same ratio.
  // direction: "left" moves the words the way they read; "right" runs them back.
  const MARQUEE = { on: true, speed: 40, spacing: 65, direction: "left" };

  const gsap = window.gsap;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let track = null, group = null, text = null;
  let period = 0, offset = 0, typeScale = 1, visible = true, running = false;

  const setSpacing = () => band.style.setProperty("--mq-k", String(MARQUEE.spacing / 65));

  // Wraps today's words and asterisks in one group on a track. Nothing moves: the group starts where the
  // band's own items sat, with the same gaps.
  function build() {
    if (track) return;
    track = document.createElement("div"); track.className = "mq__track";
    group = document.createElement("div"); group.className = "mq__group";
    group.append(...band.childNodes);
    track.append(group);
    band.append(track);
    band.classList.add("is-marquee");
    text = group.querySelector(".wk__band-text");
    new ResizeObserver(measure).observe(band);
    new ResizeObserver(measure).observe(group);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "100px 0px" }).observe(band);
    measure();
  }

  // One group's width is one period. Enough copies follow it to cover the band plus one period, so the
  // track never shows its end. Keeps the phase on a resize so the words do not jump.
  function measure() {
    if (!group) return;
    const phase = period ? offset / period : 0;
    period = group.getBoundingClientRect().width;
    typeScale = text ? parseFloat(getComputedStyle(text).fontSize) / 96 : 1;
    const need = Math.ceil(band.clientWidth / Math.max(period, 1)) + 1;
    const copies = track.querySelectorAll(".mq__group").length;
    for (let i = copies; i < need; i++) track.append(group.cloneNode(true));
    for (let i = copies; i > need; i--) track.lastElementChild.remove();
    offset = phase * period;
    render();
  }

  function render() {
    if (!track || !period) return;
    offset = ((offset % period) + period) % period;
    track.style.transform = `translate3d(${(-offset).toFixed(3)}px, 0, 0)`;
  }

  function tick(_, deltaMs) {
    if (!MARQUEE.on || !visible || !period) return;
    // A frame longer than a tenth of a second (a hidden tab, a stall) moves as a tenth, never a leap.
    const dt = Math.min(deltaMs, 100) / 1000;
    offset += (MARQUEE.direction === "right" ? -1 : 1) * MARQUEE.speed * typeScale * dt;
    render();
  }

  function sync() {
    const go = !reduced.matches && !!gsap;
    if (go) build();
    if (go && !running) { gsap.ticker.add(tick); running = true; }
    if (!go && running) { gsap.ticker.remove(tick); running = false; }
    // Off, or reduced motion: the band rests where today's page has it.
    if (!go || !MARQUEE.on) { offset = 0; render(); }
  }

  function apply(values) {
    Object.assign(MARQUEE, values);
    setSpacing();
    sync();
  }

  setSpacing();
  sync();
  reduced.addEventListener("change", sync);

  // The tuner and the checks reach the marquee through here.
  window.Marquee = {
    values: MARQUEE,
    apply,
    state: () => ({ offset, period, typeScale, copies: track ? track.children.length : 0, running }),
    setOffset: (x) => { offset = x; render(); },
  };
})();
