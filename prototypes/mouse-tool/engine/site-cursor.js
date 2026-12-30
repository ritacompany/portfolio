// Site cursor (docs/motion/site-cursor/), on every page. The next version of site/js/site-cursor.js, with every value
// a setting. With nothing set it is today's cursor, value for value: prototypes/mouse-tool/checks/same-as-site.cjs
// compares the two frame by frame. The mouse tool drives this same file.
//
// Copied from the reference, cursors.framer.wiki "Simple Replace": its own component code (framer-DyGFw)
// and the live page, read 21 Nov. A 24 px dot with a 0 12 24 drop shadow at 20 percent black, drawn exactly
// on the pointer and unchanged over ordinary links; every change runs on one spring (stiffness 400,
// damping 30, mass 1); pressed shrinks it to 20 px. Colour is Neutral/100 (his call 21 Nov, to match the
// button) instead of the reference's white.
// States: hidden, dot, dot pressed (any click), pill (over a work card, the label in its outline look), pill
// pressed (his pick 21 Nov: white ripples out from the pointer, scale 0.98; the card link takes the click).
// Text fields keep the text cursor. Reduced motion: no motion.
//
// Two parts. A view is the drawing: one shape that is a dot or a label, in any shape. The rest is the pointer: what is
// under it, clicks, page changes. The view paints circles, pills and rounded boxes with CSS alone, as it always did;
// any other shape is a path drawn into the same box, on the same clock.
(function siteCursor() {
  if (window.SiteCursor) return;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wide = matchMedia("(min-width: 1200px)");
  // Every setting, at today's value. A colour of null means the page's own CSS decides (white on the work cards,
  // Neutral/100 elsewhere).
  const TODAY = {
    // the dot
    dot: 24, dotPress: 20, dotShape: "circle", dotTurn: 0, dotHold: "middle", dotColor: null, dotLine: 0, dotLineColor: null, dotClear: false, dotOpacity: 1, dotBlend: "normal",
    // single is one shadow; smooth stacks five faint ones that grow as they go out, close adds a tight one at the edge, hard
    // has no blur. angle is which way it falls: 0 is straight down
    shadow: 0.2, shadowY: 12, shadowBlur: 24, shadowKind: "single", shadowAngle: 0, shadowColor: null, dotPressColor: null,
    // how it moves: lerp 1 sits on the pointer, lower trails; swing lets a trailing cursor overshoot a little
    lerp: 1, swing: 0, stiffness: 400, damping: 30, mass: 1,
    // beat over 0 leaves the spring aside: every change takes that many ms on the site's own ease, as the work cards do
    beat: 0,
    // what it does over other things: same, size, ring, soft, bar (text only) or system (the computer's own cursor)
    // wrap (a frame round it), flip (turns what is under it to its opposite) or words (the card shape with words of its own).
    // Each can also have its own colour and shape
    linkLook: "same", linkSize: 40, linkColor: null, linkShape: "", linkWord: "", linkIcon: "", buttonLook: "same", buttonSize: 40, buttonColor: null, buttonShape: "", buttonWord: "", buttonIcon: "",
    textLook: "same", textSize: 28, textLookColor: null, textShape: "", wrapPad: 10, wrapRound: 14,
    // slow turning, degrees a second
    dotSpin: 0, labelSpin: 0,
    // coming and going
    showHow: "fade", showMs: 150, idle: 0,
    // the label over a card
    // over a card: label (words and icon), shape (the shape alone) or dot. labelSize over 0 makes it at least that many px
    // across, whatever the words need; glass blurs the page behind it by that many px
    // cardShapes and cardColors give one card its own; cardPull draws the shape towards the middle of the card, 0 to 1
    cardShapes: null, cardColors: null, cardPull: 0,
    card: "label", words: null, icons: null, icon: null, iconSize: 14, iconGap: 8, iconSide: "after",
    fontSize: 16, weight: 700, caps: true, track: -0.01, lines: 1, leading: 1.16, textX: 0, textY: 0, textFlip: false, textLine: 0, textLineColor: null, textClear: false, // flip: the words are the opposite of whatever is under them, the shape included
   
    labelShape: "pill", labelFit: "", labelSize: 0, glass: 0, labelRound: 12, padX: 11, padY: 8, labelLine: 3, labelShadow: true, labelBlend: "normal",
    lineColor: null, fillColor: null, textColor: null,
    side: "middle", gap: 16, dotStays: false, pinColor: null, inside: false,
    // opening, closing, the words, card to card
    open: "grow", openSpeed: 1, close: "grow", closeSpeed: 1, drain: false,
    arrive: "fade", arriveAt: 0.4, arriveMs: 200, swap: "cut",
    // pressing the label
    press: "ripple", pressScale: 0.98, pressDur: 140, pressFill: null, pressText: null, hold: true,
    shapes: {},
  };
  const BUTTON = '[data-cursor="button"], .work-card .work-card__media';
  const TEXT = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable=""], [contenteditable="true"]';
  const QUART = "cubic-bezier(0.25, 1, 0.5, 1)";

  // The reference's spring as a CSS easing: sample the damped spring until it settles within 0.1 percent,
  // then hand CSS a linear() curve and that duration, so CSS transitions move exactly like Framer's spring.
  const spring = (O) => {
    if (O.beat > 0) {
      const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t, y = (q) => { if (q >= 1) return 1; let lo = 0, hi = 1, t = q; for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (f(0.25, 0.5, t) < q) lo = t; else hi = t; } return f(1, 1, t); };
      return { ease: QUART, ms: O.beat, x: (t) => y((t * 1000) / O.beat), pts: [0, 1], peak: 0 };
    }
    const w0 = Math.sqrt(O.stiffness / O.mass), z = O.damping / (2 * Math.sqrt(O.stiffness * O.mass));
    const x = (t) => {
      if (z < 1) { const wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t)); }
      return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    };
    let T = 0.05; while (T < 3 && (Math.abs(1 - x(T)) > 0.001 || Math.abs(1 - x(T + 0.05)) > 0.001)) T += 0.01;
    // 40 points draw today's spring; one that swings back and forth for longer needs more of them
    const n = Math.max(40, Math.min(160, Math.ceil(T / (Math.PI / w0 / 8)))), pts = [];
    for (let i = 0; i <= n; i++) pts.push(+x((T * i) / n).toFixed(4));
    pts[n] = 1;
    return { ease: `linear(${pts.join(", ")})`, ms: Math.round(T * 1000), x, pts, peak: Math.max(...pts) - 1 };
  };

  // The layers of a shadow, nearest first: [x, y, blur, strength]. One big shadow looks cut out and uneven; a real one is dark
  // and tight at the object and fades as it spreads (Tobias Ahlin, "Smoother and sharper shadows with layered box-shadows").
  const shadows = (O) => {
    const a = O.shadowAngle * Math.PI / 180, at = (d, b, s) => [-Math.sin(a) * d, Math.cos(a) * d, b, s], Y = O.shadowY, B = O.shadowBlur, S = O.shadow;
    if (!S) return [];
    if (O.shadowKind === "hard") return [at(Y, 0, S)];
    if (O.shadowKind === "single") return [at(Y, B, S)];
    const n = 5, out = O.shadowKind === "close" ? [at(Math.min(1, Y), 2, S * 0.45), at(Y * 0.12, B * 0.12 + 1, S * 0.3)] : [];
    for (let i = 1; i <= n; i++) { const t = i / n, e = t * t; out.push(at(Y * e, B * e, S * (O.shadowKind === "close" ? 0.26 : 0.4) * (1 - 0.45 * t))); }
    return out;
  };
  const tint = (O) => { const h = O.shadowColor; return h ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" ") : "0 0 0"; };

  // ---- shapes. A path is a list of [letter, x, y, ...] in pixels: M, L, C, Q and Z only.
  // A drawn shape is { w, h, d, rooms, fit, slice, most }: its own size, the path, the clear boxes words can sit in
  // (x, y, w, h), how it takes a new size (own keeps its proportion, all stretches it, middle keeps both ends and
  // stretches what is between slice[0] and slice[1]) and how many times wider than drawn all may make it.
  const BOX = { circle: 1, pill: 1.7, round: 1, square: 1 };
  const parsed = new Map();
  const parse = (d) => {
    if (!parsed.has(d)) {
      const out = []; let s = null;
      for (const t of d.match(/[MLCQZ]|-?[\d.]+(?:e-?\d+)?/g) || []) if (/[MLCQZ]/.test(t)) out.push(s = [t]); else s && s.push(+t);
      parsed.set(d, out);
    }
    return parsed.get(d);
  };
  const boxPath = (w, h, rx, ry) => {
    const k = 0.44772, a = rx * k, b = ry * k;
    if (!rx) return [["M", 0, 0], ["L", w, 0], ["L", w, h], ["L", 0, h], ["Z"]];
    return [["M", w / 2, 0], ["L", w - rx, 0], ["C", w - a, 0, w, b, w, ry], ["L", w, h - ry], ["C", w, h - b, w - a, h, w - rx, h], ["L", rx, h],
      ["C", a, h, 0, h - b, 0, h - ry], ["L", 0, ry], ["C", 0, b, a, 0, rx, 0], ["Z"]];
  };
  const each = (segs, f) => segs.map((s) => { const o = [s[0]]; for (let i = 1; i < s.length; i += 2) { const p = f(s[i], s[i + 1]); o.push(p[0], p[1]); } return o; });
  const round = (v) => Math.round(v * 100) / 100;
  const write = (segs) => segs.map((s) => s[0] + s.slice(1).map(round).join(" ")).join("");
  // each closed outline of a path as points, evenly spaced from its top, all wound the same way, so two can be blended
  const N = 120;
  const outlines = (segs) => {
    const all = []; let c = null, x = 0, y = 0;
    for (const s of segs) {
      if (s[0] === "M") { all.push(c = [[s[1], s[2]]]); }
      else if (s[0] === "L") for (let i = 1; i <= 12; i++) c.push([x + (s[1] - x) * i / 12, y + (s[2] - y) * i / 12]);
      else if (s[0] === "C") for (let i = 1; i <= 14; i++) { const t = i / 14, u = 1 - t; c.push([u * u * u * x + 3 * u * u * t * s[1] + 3 * u * t * t * s[3] + t * t * t * s[5], u * u * u * y + 3 * u * u * t * s[2] + 3 * u * t * t * s[4] + t * t * t * s[6]]); }
      else if (s[0] === "Q") for (let i = 1; i <= 10; i++) { const t = i / 10, u = 1 - t; c.push([u * u * x + 2 * u * t * s[1] + t * t * s[3], u * u * y + 2 * u * t * s[2] + t * t * s[4]]); }
      if (s.length > 1) { x = s[s.length - 2]; y = s[s.length - 1]; }
    }
    const area = (p) => p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0) / 2;
    for (const p of all) { const [x0, y0] = p[p.length - 1], [x1, y1] = p[0]; if (Math.hypot(x1 - x0, y1 - y0) > 0.01) for (let i = 1; i < 12; i++) p.push([x0 + (x1 - x0) * i / 12, y0 + (y1 - y0) * i / 12]); } // the side that closes it
    return all.filter((p) => p.length > 2).map((p) => ({ p, a: area(p) })).sort((m, n) => Math.abs(n.a) - Math.abs(m.a)).map(({ p, a }) => {
      if (a < 0) p.reverse();
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      let at = 0, best = 9; p.forEach((q, i) => { const g = Math.abs(Math.atan2(q[0] - cx, cy - q[1])); if (g < best) { best = g; at = i; } });
      const r = [...p.slice(at), ...p.slice(0, at)]; r.push(r[0]);
      // four corners of the compass are matched to each other, and the points between them spread evenly, so a circle
      // turning into a long ticket opens straight instead of twisting
      const w = Math.max(...xs) - Math.min(...xs) || 1, h = Math.max(...ys) - Math.min(...ys) || 1, last = r.length - 1, stops = [0];
      for (let q = 1; q < 4; q++) { let at = -1, near = 9; for (let i = 1; i < last; i++) { let g = Math.atan2((r[i][0] - cx) / w, (cy - r[i][1]) / h) - q * Math.PI / 2; g = Math.abs(Math.atan2(Math.sin(g), Math.cos(g))); if (g < near) { near = g; at = i; } } stops.push(at); }
      stops.push(last); const straight = stops.every((q, i) => !i || q > stops[i - 1]), legs = straight ? [0, 1, 2, 3].map((i) => [stops[i], stops[i + 1]]) : [[0, last]], out = [];
      for (const [i0, i1] of legs) {
        const L = [0]; for (let i = i0 + 1; i <= i1; i++) L.push(L[L.length - 1] + Math.hypot((r[i][0] - r[i - 1][0]) / w, (r[i][1] - r[i - 1][1]) / h));
        const n = N / legs.length; let j = 1; for (let i = 0; i < n; i++) { const t = L[L.length - 1] * i / n; while (j < L.length - 1 && L[j] < t) j++; const f = (t - L[j - 1]) / (L[j] - L[j - 1] || 1), m = r[i0 + j - 1], o = r[i0 + j]; out.push([m[0] + (o[0] - m[0]) * f, m[1] + (o[1] - m[1]) * f]); }
      }
      return { pts: out, hole: a < 0, c: [cx, cy] };
    });
  };
  const SIDES = { middle: [0, 0], right: [1, 0], left: [-1, 0], above: [0, -1], below: [0, 1], "below right": [1, 1], "below left": [-1, 1], "above right": [1, -1], "above left": [-1, -1] };
  const ICONS = {
    "arrow right": [14, 14, "M8 1.5 13.5 7 8 12.5 6.6 11.1 9.7 8H.5V6h9.2L6.6 2.9z"],
    "arrow up right": [14, 14, "M1.07693 0V2.15386H10.3277L0 12.4816L1.51847 14L11.8462 3.67232V12.9231H14V0H1.07693Z"],
    plus: [14, 14, "M6 0h2v6h6v2H8v6H6V8H0V6h6z"],
    eye: [16, 12, "M8 1C4.4 1 1.6 3.3 0 6c1.6 2.7 4.4 5 8 5s6.4-2.3 8-5C14.4 3.3 11.6 1 8 1zM8 9.3A3.3 3.3 0 1 1 8 2.7a3.3 3.3 0 0 1 0 6.6zM8 7.7A1.7 1.7 0 1 0 8 4.3a1.7 1.7 0 0 0 0 3.4z"],
    lock: [12, 14, "M2.5 6V4a3.5 3.5 0 0 1 7 0v2H11v8H1V6zM4.3 6h3.400V4a1.7 1.7 0 0 0-3.4 0z"],
    play: [12, 14, "M0 0l12 7L0 14z"],
  };

  // ---- the drawing
  const SVG = "http://www.w3.org/2000/svg";
  const view = (host, O, still, top) => {
    const root = document.createElement("div");
    root.className = "site-cursor" + (still ? " is-still is-shown" : "");
    root.setAttribute("aria-hidden", "true");
    root.setAttribute("data-bleed", ""); // decorative, drawn over everything on purpose: layout checks skip it
    root.innerHTML = '<span class="site-cursor__shape"><span class="site-cursor__clip"><span class="site-cursor__label">Learn more</span>'
      + '<span class="site-cursor__ink"><span class="site-cursor__label">Learn more</span></span></span></span>'
      + '<span class="site-cursor__probe">Learn more</span>';
    const shape = root.firstChild, clip = shape.firstChild, label = clip.firstChild, ink = clip.lastChild, inkLabel = ink.firstChild, probe = root.lastChild;
    let sp = spring(O), state = "", now = { over: "" }, art = null, pin = null, from = null, goal = null, clock = null, raf = 0, again = 0, W = 0, H = 0;
    const quiet = () => reduce.matches && !still;

    const def = (id) => (BOX[id] ? null : O.shapes[id]);
    const labelId = () => (now.card && O.cardShapes?.[now.card]) || O.labelShape;
    const paths = () => !!([O.dotShape, O.labelShape, O.linkShape, O.buttonShape, O.textShape, ...Object.values(O.cardShapes || {})].some((id) => id && def(id)) || O.dotTurn || O.dotSpin || O.labelSpin);
    // The words get a layer of their own when the shape flips the colours under it, so they keep the colour they were given, and
    // when they may run over the edge of a shape. The layer is a second view that shows nothing but words.
    let twin = null, last = null; const layer = { O: null };
    const wantsTwin = () => !top && O.card !== "dot" && (O.textFlip || O.labelBlend !== "normal" || [O.labelShape, ...Object.values(O.cardShapes || {})].some((id) => id && def(id)?.cap));
    const twinOptions = () => Object.assign(layer.O || (layer.O = {}), O, { labelBlend: O.textFlip ? "difference" : "normal", dotBlend: O.textFlip ? "difference" : "normal", glass: 0, dotStays: false }, O.textFlip ? { fillColor: O.fillColor || "#ffffff", lineColor: O.lineColor || "#ffffff", textColor: "#ffffff" + (O.textColor || "").slice(7), pressText: "#ffffff", cardColors: null } : {});
    const pairUp = () => {
      if (!wantsTwin()) { if (twin) { twin.remove(); twin = null; } flag("data-twin", false); return; }
      const fresh = !twin; twinOptions(); if (fresh) { twin = view(host, layer.O, still, true); mirror(); } flag("data-twin", true);
      if (!fresh) twin.redraw(); else if (last) { twin.root.classList.add("is-jump"); twin.show(...last); twin.place(...spot); void twin.shape.offsetWidth; if (!still) twin.root.classList.remove("is-jump"); }
    };
    const mirror = () => { if (twin) for (const c of ["is-shown", "is-idle", "is-held", "is-reduced"]) twin.root.classList.toggle(c, root.classList.contains(c)); };
    let spot = [0, 0]; if (!top) new MutationObserver(mirror).observe(root, { attributes: true, attributeFilter: ["class"] });
    // a path casts its shadow from blurred copies of itself, one for each layer
    const cast = (svg) => { for (const g of svg.querySelectorAll("g")) g.remove(); const g = document.createElementNS(SVG, "g"), ink = tint(O); for (const [x, y, b, a] of shadows(O).reverse()) { const p = document.createElementNS(SVG, "path"); p.style.cssText = `fill:rgb(${ink});stroke:rgb(${ink});opacity:${a};transform:translate(${x}px,${y}px);${b ? `filter:blur(${b / 2}px)` : ""}`; g.append(p); } svg.prepend(g); return g; };
    const drawAll = (svg, d) => { for (const p of svg.querySelectorAll("path")) p.setAttribute("d", d); };
    const set = (name, v) => (v === null || v === "" ? root.style.removeProperty(name) : root.style.setProperty(name, v));
    const flag = (name, v) => (v ? root.setAttribute(name, v === true ? "" : v) : root.removeAttribute(name));

    const vars = () => {
      sp = spring(O);
      set("--cur-spring", sp.ease); set("--cur-morph", sp.ms + "ms");
      set("--cur-press", O.pressScale); set("--cur-press-dur", O.pressDur + "ms");
      set("--cur-show", O.showMs + "ms"); set("--cur-dot-opacity", O.dotOpacity);
      set("--cur-dot-color", O.dotColor); set("--cur-line-color", O.lineColor); set("--cur-fill-color", O.fillColor); set("--cur-text-color", O.textColor);
      set("--cur-press-fill", O.pressFill); set("--cur-press-text", O.pressText);
      set("--cur-line", O.labelLine + "px"); const dl = O.dotLine || (O.dotClear ? 2 : 0); set("--cur-dot-line", dl ? dl + "px" : null); set("--cur-dot-edge", dl ? O.dotLineColor : null); flag("data-dotline", dl > 0); flag("data-dotclear", O.dotClear); set("--cur-dot-ring", (O.dotLine || 2) + "px");
      set("--cur-font", O.fontSize + "px"); set("--cur-weight", O.weight); set("--cur-track", O.track + "em"); set("--cur-leading", O.leading === 1.16 ? null : O.leading); flag("data-textline", O.textLine > 0 || O.textClear); flag("data-textclear", O.textClear); set("--cur-text-line", O.textLine || O.textClear ? (O.textLine || 1) + "px" : null); set("--cur-text-line-color", O.textFlip ? "#ffffff" : O.textLineColor); set("--cur-text-x", O.textX ? O.textX + "px" : null); set("--cur-text-y", O.textY ? O.textY + "px" : null); set("--cur-case", O.caps === true ? "uppercase" : O.caps || "none");
      set("--cur-glass", O.glass ? `blur(${O.glass}px)` : null); flag("data-glass", O.glass > 0); set("--cur-pad-x", O.padX + "px"); set("--cur-pad-y", O.padY + "px"); set("--cur-icon", O.iconSize + "px"); set("--cur-icon-gap", O.iconGap + "px");
      const layers = shadows(O), ink = tint(O), px = (v) => (Math.abs(v) < 0.005 ? "0" : +v.toFixed(2) + "px");
      set("--cur-drop", layers.length ? layers.map(([x, y, b, a]) => `${px(x)} ${px(y)} ${px(b)} rgb(${ink} / ${+a.toFixed(4)})`).join(", ") : "0 0 0 transparent");
      flag("data-dotpress", !!O.dotPressColor); set("--cur-dot-press-color", O.dotPressColor);
      flag("data-own", O.lineColor || O.fillColor || O.textColor ? (O.drain ? "drain" : "cut") : false);
      flag("data-flat", !O.labelShadow); flag("data-see", O.dotOpacity < 1);
      flag("data-arrive", O.arrive !== "fade" && O.arrive); flag("data-press", O.press !== "ripple" && O.press);
      flag("data-show", O.showHow !== "fade" && O.showHow); flag("data-lines", O.lines > 1 && "2"); flag("data-icon-first", O.iconSide === "before");
      flag("data-paint", paths() && "path"); flag("data-drain", O.drain); flag("data-bareline", !O.labelLine);
      set("--cur-dot-in", O.dotClear ? "transparent" : null);
      const swift = O.arrive === "none"; set("--cur-word-ms", (swift ? 0 : O.arriveMs) + "ms");
      if (!paths() && art) { art.svg.remove(); art.glass.remove(); art = null; clip.style.clipPath = ""; from = goal = null; }
      if (paths() && !art) {
        const svg = document.createElementNS(SVG, "svg"), p = document.createElementNS(SVG, "path"); p.setAttribute("class", "is-face"); svg.setAttribute("class", "site-cursor__art"); svg.append(p); const glass = document.createElement("span"); glass.className = "site-cursor__glass"; shape.prepend(glass, svg); art = { svg, p, glass };
      }
      if (art) art.g = cast(art.svg);
      if (!O.dotStays && pin) { pin.remove(); pin = null; }
      if (O.dotStays && !pin) { pin = document.createElementNS(SVG, "svg"); pin.setAttribute("class", "site-cursor__pin"); const p = document.createElementNS(SVG, "path"); p.setAttribute("class", "is-face"); pin.append(p); root.append(pin); }
      if (pin) { const [w, h] = dotSize(O.dot), [hx, hy] = holdAt(w, h), l = O.dotLine; cast(pin); drawAll(pin, write(each(inset(O.dotShape, w, h, l, O.dotTurn), (x, y) => [x + hx, y + hy]))); set("--cur-pin-press", O.dotPress / O.dot); set("--cur-pin-color", O.pinColor); }
    };

    // ---- sizes
    const dotSize = (d, id = O.dotShape) => { const s = def(id), r = s ? s.w / s.h : BOX[id] || 1; return r >= 1 ? [d, d / r] : [d * r, d]; };
    const holdAt = (w, h) => { const hot = { middle: [0.5, 0.5], corner: [0, 0], top: [0.5, 0] }[O.dotHold] || [0.5, 0.5]; return [-hot[0] * w, -hot[1] * h]; };
    // only a shape with a straight stretch in it can be made longer in the middle
    const fitOf = (s) => { const f = O.labelFit || (s ? s.fit : "own"); return s && f === "middle" && !s.slice ? "all" : f; };
    // the size a shape needs so a box of words fits inside it, and where the middle of the words then sits
    // with a size of its own the shape only makes sure the words fit; the room round them is whatever is left
    const big = () => (now.kind ? O[now.kind + "Size"] : O.labelSize); // over a link or button the shape has that size, not the one for cards
    const fitLabel = (tw, th) => { if (O.labelSpin && labelId() !== "pill" && labelId() !== "circle") tw = th = Math.hypot(tw, th); // room for the words at every angle
      if (big()) { const m = 4 + O.labelLine; tw -= 2 * Math.max(0, O.padX - m); th -= 2 * Math.max(0, O.padY - m); } const q = fitWords(tw, th), k = big() / Math.max(q.w, q.h); if (!(k > 1)) return q;
      // bigger than the words need: they sit as near the middle as the shape allows, so they stay put from card to card
      const s = def(labelId()); let near = 9, at = {}; if (s && fitOf(s) === "own") { const K = big() / Math.max(s.w, s.h), a = tw / K, b = th / K, into = (c, lo, hi) => Math.max(lo, Math.min(hi, c)); for (const [x, y, w, h] of s.rooms) if (a <= w && b <= h) { const cx = into(s.w / 2, x + a / 2, x + w - a / 2) / s.w, cy = into(s.h / 2, y + b / 2, y + h - b / 2) / s.h, far = Math.hypot(cx - 0.5, cy - 0.5); if (far < near) { near = far; at = { cx, cy }; } } }
      return { ...q, ...at, w: q.w * k, h: q.h * k }; };
    const fitWords = (tw, th) => {
      const id = labelId(), s = def(id), fit = fitOf(s);
      if (!s) {
        // words close to a round end get a little more room there, so no letter meets the curve
        const l = O.labelLine, R = id === "square" ? 0 : Math.max(0, (id === "round" ? Math.min(O.labelRound, th / 2) : th / 2) - l), px = big() ? Math.min(4 + O.labelLine, O.padX) : O.padX, py = big() ? Math.min(4 + O.labelLine, O.padY) : O.padY, room = R > py ? R - Math.sqrt(R * R - (R - py) ** 2) : 0;
        if (id !== "circle") return { w: room > px ? tw + 2 * (room - px) : tw, h: th };
        if (fit !== "own") return { w: tw * Math.SQRT2, h: th * Math.SQRT2 };
        const d = Math.hypot(tw, th); return { w: d, h: d };
      }
      let best = null;
      for (const [x, y, w, h] of s.rooms) {
        let kx, ky, q;
        if (fit === "own") { kx = ky = Math.max(tw / w, th / h); q = { w: s.w * kx, h: s.h * ky }; }
        else if (fit === "all") { kx = tw / w; ky = th / h; q = { w: s.w * kx, h: s.h * ky }; const most = (s.w / s.h) * (s.most || 6); if (q.w / q.h > most) q.h = q.w / most; }
        else { ky = th / h; const [a, b] = s.slice, l = x, r = s.w - x - w; q = { w: Math.max(s.w * ky, tw + (l + r) * ky), h: s.h * ky }; if (l > a || r > s.w - b) continue; q.cx = (l * ky + q.w - r * ky) / 2 / q.w; }
        q.cx ??= (x + w / 2) / s.w; q.cy = (y + h / 2) / s.h; q.cost = q.w * q.h * (1 + Math.max(0, Math.max(q.w / q.h, q.h / q.w) - 12) / 4);
        if (!best || q.cost < best.cost) best = q;
      }
      return best || { w: tw, h: th };
    };
    // a shape as a path that fills w by h, its line kept inside
    const pathOf = (id, w, h) => {
      const s = def(id);
      if (!s) { const r = id === "square" ? 0 : id === "round" ? Math.min(state === "dot" ? (now.box ? O.wrapRound : Math.min(w, h) * 0.28) : O.labelRound, w / 2, h / 2) : id === "circle" ? -1 : Math.min(w, h) / 2; return r < 0 ? boxPath(w, h, w / 2, h / 2) : boxPath(w, h, r, r); }
      const fit = id === labelId() && state === "pill" ? fitOf(s) : "own", k = h / s.h, [a, b] = s.slice || [0, 0];
      const X = fit === "middle" && w > s.w * k * 0.999 ? (x) => (x <= a ? x * k : x >= b ? w - (s.w - x) * k : a * k + (x - a) / (b - a || 1) * (w - (a + s.w - b) * k)) : (x) => x * w / s.w;
      return each(parse(s.d), (x, y) => [X(x), y * k]);
    };
    const inset = (id, w, h, l, turn) => {
      const a = (turn || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), iw = Math.max(0.1, w - l), ih = Math.max(0.1, h - l);
      return each(pathOf(id, iw, ih), (x, y) => { x += l / 2 - w / 2; y += l / 2 - h / 2; return [x * c - y * s + w / 2, x * s + y * c + h / 2]; });
    };

    // ---- painting a path: at rest its own curves, on the way from one shape to the next a blend of the two outlines
    const unit = (list, w, h) => list.map((o) => ({ ...o, pts: o.pts.map(([x, y]) => [x / w, y / h]), c: [o.c[0] / w, o.c[1] / h] }));
    const mix = (m) => {
      if (!from) return goal;
      const n = Math.max(from.length, goal.length), out = [];
      for (let i = 0; i < n; i++) {
        const a = from[i], b = goal[i];
        if (a && b && a.hole === b.hole) out.push({ hole: b.hole, c: [0, 1].map((q) => a.c[q] + (b.c[q] - a.c[q]) * m), pts: a.pts.map((p, j) => [p[0] + (b.pts[j][0] - p[0]) * m, p[1] + (b.pts[j][1] - p[1]) * m]) });
        else for (const [o, k] of [[a, 1 - m], [b, m]]) if (o && k > 0.01) out.push({ ...o, pts: o.pts.map((p) => [o.c[0] + (p[0] - o.c[0]) * k, o.c[1] + (p[1] - o.c[1]) * k]) }); // a part only one of them has shrinks away or grows in
      }
      return out;
    };
    const progress = () => { if (!clock) return 1; const p = clock.effect.getComputedTiming().progress; return p === null ? (clock.playState === "finished" || clock.playState === "idle" ? 1 : 0) : p; };
    const paint = () => {
      if (!art || !goal) return;
      const cs = getComputedStyle(shape), w = parseFloat(cs.width), h = parseFloat(cs.height), l = parseFloat(getComputedStyle(art.p).strokeWidth) || 0, m = progress(); let d; if (!(w > 0 && h > 0)) return;
      if (m === 1 && (!again || spins())) { if (from) spunAt = performance.now(); from = null; }
      if (!from && m === 1) d = write(inset(now.shape, w, h, l, now.turn + (turned = angle())));
      else turned = 0, d = mix(m).map((o) => { const p = o.pts.map(([x, y]) => round(l / 2 + x * (w - l)) + " " + round(l / 2 + y * (h - l))); return "M" + (o.hole ? p.reverse() : p).join("L") + "Z"; }).join("");
      drawAll(art.svg, d);
      // where the inside can be seen through, the shadow is kept to the outside, as a box's is
      const seen = O.glass || O.dotClear || /^transparent$|^#.{8}$/.test(O.fillColor || ""); art.g.style.clipPath = seen ? `path(evenodd, "M-400 -400H${Math.ceil(w) + 400}V${Math.ceil(h) + 400}H-400Z${d}")` : "";
      art.glass.style.clipPath = state === "pill" ? `path("${d}")` : ""; clip.style.clipPath = top && loose ? "" : art.glass.style.clipPath;
    };
    // slow turning begins from the drawn angle once the shape has settled, and the next shape grows out of the angle it is at
    let spunAt = 0, turned = 0; const tilt = (list, w, h, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), f = ([x, y]) => { x = (x - 0.5) * w; y = (y - 0.5) * h; return [(x * c - y * s) / w + 0.5, (x * s + y * c) / h + 0.5]; }; return list.map((o) => ({ ...o, pts: o.pts.map(f), c: f(o.c) })); };
    const spins = () => !quiet() && !still && (state === "pill" ? (now.shape === "pill" ? 0 : O.labelSpin) : now.over ? 0 : O.dotSpin), angle = () => { const v = spins(); return v ? (((performance.now() - spunAt) / 1000) * v) % 360 : 0; };
    const run = () => { if (raf || !art) return; const f = () => { raf = 0; if (!root.isConnected) return; paint(); if (performance.now() < again || (spins() && root.classList.contains("is-shown"))) raf = requestAnimationFrame(f); else { again = 0; paint(); } }; raf = requestAnimationFrame(f); };
    const reshape = (id, w, h, turn, ms) => { // the outline to head for; from wherever it is now
      if (!art) return; const mid = goal && mix(progress()), was = mid && turned ? tilt(mid, now.w, now.h, turned) : mid, key = [id, turn].join(), same = goal && now.key === key && !from && !turned;
      now.shape = id; now.turn = turn; now.key = key; now.w = w; now.h = h; if (ms > 0) turned = 0; goal = unit(outlines(inset(id, w, h, 0, turn)), w, h);
      if (clock) { clock.cancel(); clock = null; }
      if (was && !same && ms > 0) { from = was; clock = shape.animate({ "--cur-m": [0, 1] }, { duration: ms, easing: sp.ease }); clock.id = "cur-shape"; } else from = null;
      again = performance.now() + Math.max(ms, O.pressDur) + 80; paint(); run();
    };

    // ---- words
    const twoLines = (t) => { const w = t.split(" "); if (w.length < 2) return t; let best = t, d = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "), q = Math.abs(a.length - b.length); if (q <= d) { d = q; best = a + "\n" + b; } } return best; };
    const fillWords = (text, icon) => {
      const t = O.lines > 1 ? twoLines(text) : text;
      label.textContent = inkLabel.textContent = probe.textContent = t;
      if (O.arrive === "letters" && !icon) { label.textContent = ""; let i = 0; for (const ch of t) { if (ch === "\n" || ch === " ") { label.append(ch); if (ch === " ") i++; continue; } const s = document.createElement("span"); s.textContent = ch; s.style.setProperty("--i", i++); label.append(s); } label.style.setProperty("--n", Math.max(1, i)); }
      // An optional icon with the label: "arrow" is the collection page's own, the rest are drawn here in the words' colour.
      if (icon === "arrow") for (const n of [label, inkLabel, probe]) n.insertAdjacentHTML("beforeend", '<i class="site-cursor__icon site-cursor__icon-arrow"></i>');
      else if (ICONS[icon]) { const [w, h, d] = ICONS[icon]; for (const n of [label, inkLabel, probe]) n.insertAdjacentHTML("beforeend", `<svg class="site-cursor__icon site-cursor__icon-own" viewBox="0 0 ${w} ${h}" style="aspect-ratio:${w}/${h}"><path d="${d}"/></svg>`); }
      flag("data-bare", !text && !!icon);
    };
    // a still view may sit in something zoomed, so its size is read before the zoom
    const measure = () => { if (!still) { const r = probe.getBoundingClientRect(); return [r.width, r.height]; } const c = getComputedStyle(probe); return [parseFloat(c.width) || O.fontSize * 8, parseFloat(c.height) || O.fontSize * 2]; }; // nothing has a size while its panel is folded away

    // ---- one look to the next. Growing changes the one shape in place. The other ways leave a copy of the old look
    // to fade while the new one arrives.
    const ghosts = [];
    const freeze = (el, copy, keys) => { const c = getComputedStyle(el); for (const k of keys) copy.style[k] = c[k]; copy.style.transition = "none"; };
    const leave = (keys, ms) => {
      const g = shape.cloneNode(true), a = [shape, ...shape.querySelectorAll("*")], b = [g, ...g.querySelectorAll("*")];
      a.forEach((el, i) => freeze(el, b[i], i ? ["opacity", "color", "clipPath", "translate", "fill", "stroke", "strokeWidth", "backgroundColor"] : ["width", "height", "boxShadow", "borderRadius", "color", "translate", "transform", "backgroundColor", "opacity", "filter", "left", "top", "scale"]));
      g.classList.add("is-leaving"); root.insertBefore(g, shape); ghosts.push(g); while (ghosts.length > 2) ghosts.shift().remove();
      const o = +g.style.opacity || 1, an = g.animate({ opacity: [o, 0], ...keys }, { duration: ms, easing: QUART, fill: "forwards" }); an.finished.then(() => { g.remove(); const i = ghosts.indexOf(g); if (i >= 0) ghosts.splice(i, 1); }, () => {});
    };
    let arriving = [];
    const PIVOT = { transformOrigin: ["0 0", "0 0"] }; // the shape hangs from its middle, so turning and popping happen round that and not round where its box began
    const change = (how, ms, apply) => {
      for (const a of arriving) a.cancel(); arriving = [];
      flag("data-roll", how === "unroll" && (state === "pill" ? "shut" : "open"));
      if (quiet() || how === "cut" || how === "fade" || how === "pop") {
        const smooth = !quiet() && how !== "cut" && state; if (smooth) leave(how === "pop" ? { scale: [1, 0.7], ...PIVOT } : {}, ms * 0.35);
        root.classList.add("is-jump"); apply(0); void shape.offsetWidth; paint(); root.classList.remove("is-jump");
        if (smooth) arriving = how === "pop"
          ? [shape.animate({ scale: [0.5, 1], ...PIVOT }, { duration: ms, easing: sp.ease }), shape.animate({ opacity: [0, getComputedStyle(shape).opacity] }, { duration: Math.min(120, ms / 2) })]
          : [shape.animate({ opacity: [0, getComputedStyle(shape).opacity] }, { duration: ms * 0.6, easing: QUART })];
        return;
      }
      apply(ms);
      if (how === "twist" && state) arriving = [shape.animate({ rotate: [state === "pill" ? "-120deg" : "120deg", "0deg"], ...PIVOT }, { duration: ms, easing: sp.ease })];
    };
    const layDot = (ms) => {
      const o = now.over, look = o ? O[o + "Look"] : "same", d = o && !["same", "wrap"].includes(look) ? O[o + "Size"] : O.dot, k = O.dotPress / O.dot, bar = look === "bar", box = look === "wrap" && now.box;
      const id = bar ? "pill" : box ? "round" : (o && O[o + "Shape"]) || O.dotShape, colour = look === "flip" ? "#ffffff" : (o && O[o === "text" ? "textLookColor" : o + "Color"]) || O.dotColor;
      set("--cur-dot-color", colour); flag("data-tint", !!o || root.hasAttribute("data-tinted")); flag("data-tinted", !!o); // the way back is a colour change too
      const solid = Math.min(W, H) / 2; // the fill has to reach the middle of whatever it shrinks from
      const [w, h] = bar ? [Math.max(2, d / 9), d] : box ? box : dotSize(d, id), [hx, hy] = bar || box ? [-w / 2, -h / 2] : holdAt(w, h);
      sizing(W, H, w, h); set("--cur-w", w + "px"); set("--cur-h", h + "px"); set("--cur-w-press", w * k + "px"); set("--cur-h-press", h * k + "px");
      set("--cur-solid", Math.max(solid, Math.min(w, h) / 2) > 29 ? Math.ceil(Math.max(solid, Math.min(w, h) / 2)) + 1 + "px" : null);
      set("--cur-dot-r", box ? O.wrapRound + "px" : id === "square" && !bar ? "0px" : id === "round" && !bar ? round(Math.min(w, h) * 0.28) + "px" : O.labelShape === "round" || O.labelShape === "square" ? round(Math.min(w, h) / 2) + "px" : null); // a true radius, so the corners change along with the size and not after it
      flag("data-over", look !== "same" && (look === "wrap" ? "ring" : look)); flag("data-off", hx + w / 2 || hy + h / 2 || O.side !== "middle"); set("--cur-ox", hx + w / 2 + "px"); set("--cur-oy", hy + h / 2 + "px");
      root.style.mixBlendMode = look === "flip" ? "difference" : O.dotBlend === "normal" ? "" : O.dotBlend; W = w; H = h;
      reshape(id, w, h, bar || box ? 0 : O.dotTurn, ms);
    };
    let loose = false;
    const layLabel = (ms) => {
      fillWords(now.text, now.icon); root.toggleAttribute("data-fill", !!now.fill);
      const id = labelId(), own = O.cardColors?.[now.card]; set("--cur-fill-color", own?.fill || O.fillColor); set("--cur-text-color", own?.text || O.textColor);
      let q = fitLabel(...measure()); const cap = def(id)?.cap;
      // a shape like these keeps the size it is given, and never grows past its cap for the words: they run over its edge instead
      loose = !!cap && Math.max(q.w, q.h) > (big() || cap) + 0.5; if (loose) { const d = def(id), k = (big() || cap) / Math.max(d.w, d.h); q = { w: d.w * k, h: d.h * k }; }
      const s = SIDES[O.side] || SIDES.middle, g = s[0] && s[1] ? O.gap * 0.7071 : O.gap; sizing(W, H, q.w, q.h); W = q.w; H = q.h;
      set("--cur-pill-w", q.w + "px"); set("--cur-pill-h", q.h + "px"); set("--cur-cx", q.cx && Math.abs(q.cx - 0.5) > 0.001 ? q.cx * 100 + "%" : null); set("--cur-cy", q.cy && Math.abs(q.cy - 0.5) > 0.001 ? q.cy * 100 + "%" : null);
      set("--cur-pill-r", id === "pill" ? null : id === "circle" ? "50%" : id === "square" ? "0px" : O.labelRound + "px");
      flag("data-off", O.side !== "middle" || O.dotHold !== "middle"); set("--cur-ox", s[0] * (g + W / 2) + "px"); set("--cur-oy", s[1] * (g + H / 2) + "px");
      root.style.mixBlendMode = O.labelBlend === "normal" ? "" : O.labelBlend;
      reshape(id, W, H, 0, ms);
    };
    // a bouncy spring that shrinks a big label to a small dot would swing it down to nothing and blink; hold that swing
    // to a quarter of the size it lands on. Today's spring swings far less than that, so it is left alone.
    const sizing = (w0, h0, w1, h1) => {
      const peak = sp.peak, keep = Math.min(1, ...[[w0, w1], [h0, h1]].map(([a, b]) => (a - b > 0 && peak > 0 ? (0.25 * b) / ((a - b) * peak) : 1)));
      set("--cur-spring-size", keep < 1 ? `linear(${sp.pts.map((y) => +(y > 1 ? 1 + (y - 1) * keep : y).toFixed(4)).join(", ")})` : null);
    };
    const words = (ms) => set("--cur-word-at", (O.arrive === "none" ? 0 : ms * O.arriveAt) + "ms");
    let later = 0;
    const show = (next, more = {}) => {
      clearTimeout(later); later = 0;
      const was = state, openMs = sp.ms / O.openSpeed, closeMs = sp.ms / O.closeSpeed;
      if (next === "hidden") { root.classList.remove("is-pressed"); state = next; root.dataset.state = next; return; }
      if (next === "pill") {
        const old = now.text + "|" + now.icon, fresh = more.text + "|" + more.icon, // the same words need no change
           opening = was !== "pill", go = (ms) => { state = "pill"; now = { ...now, card: null, box: null, kind: "", ...more, over: "" }; layLabel(ms); root.dataset.state = "pill"; };
        if (!opening && old !== fresh && O.swap === "reopen" && !quiet()) { show("dot", { over: "" }); state = root.dataset.state = "dot"; later = setTimeout(() => show("pill", more), closeMs * 0.45); return; }
        set("--cur-t", (opening ? openMs : sp.ms) + "ms"); words(opening ? openMs : 0);
        if (opening) return change(was && was !== "hidden" ? O.open : "grow", openMs, go);
        const swap = old !== fresh && !quiet() && (O.swap === "fade" || O.swap === "roll" || O.swap === "drop"), gone = swap && label.cloneNode(true);
        if (gone) freeze(label, gone, ["color", "opacity"]);
        go(sp.ms);
        if (gone) {
          const y = O.swap === "fade" ? 0 : Math.min(H, O.fontSize * 2.2) * (O.swap === "roll" ? 1 : -1); clip.insertBefore(gone, ink); gone.style.left = "50%";
          gone.animate({ opacity: [+gone.style.opacity || 1, 0], translate: ["0 0", `0 ${-y}px`] }, { duration: y ? 260 : 100, easing: QUART, fill: "forwards" }).finished.then(() => gone.remove(), () => {});
          label.animate({ opacity: [0, 1], translate: [`0 ${y}px`, "0 0"] }, { duration: y ? 320 : 220, delay: y ? 0 : 80, fill: "backwards", easing: QUART }); // crossing over, the old words are gone before the new ones show
        }
        return;
      }
      const go = (ms) => { state = "dot"; now = { ...now, over: more.over || "", box: more.box || null, text: null }; layDot(ms); root.dataset.state = "dot"; };
      if (was === "pill") { set("--cur-t", closeMs + "ms"); return change(O.close, closeMs, go); }
      set("--cur-t", sp.ms + "ms"); go(was && was !== "hidden" ? sp.ms : 0);
    };
    vars(); { const [w, h] = dotSize(O.dot); set("--cur-w", w + "px"); set("--cur-h", h + "px"); set("--cur-t", sp.ms + "ms"); W = w; H = h; } // a dot until told otherwise, so a label on arrival grows from it
    host.append(root); if (top) root.classList.add("is-words"); else pairUp();
    return {
      root, shape, show(next, more) { last = [next, more]; show(next, more); if (twin) twin.show(next, more); }, paint() { paint(); if (twin) twin.paint(); }, get state() { return state; }, get size() { return [W, H]; }, get ms() { return sp.ms; },
      get offset() { return [parseFloat(root.style.getPropertyValue("--cur-ox")) || 0, parseFloat(root.style.getPropertyValue("--cur-oy")) || 0]; },
      place(x, y) {
        spot = [x, y]; if (twin) twin.place(x, y);
        root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (O.inside && state === "pill") { const [ox, oy] = this.offset, in1 = (c, half, max) => (half * 2 + 16 > max ? 0 : Math.max(8 + half - c, Math.min(0, max - 8 - half - c))); shape.style.left = in1(x + ox, W / 2, innerWidth) + "px"; shape.style.top = in1(y + oy, H / 2, innerHeight) + "px"; }
        else if (shape.style.left) shape.style.left = shape.style.top = "";
      },
      // the size this label would have with other padding, for dragging its edges
      sizeWith(px, py) { const a = [O.padX, O.padY]; O.padX = px; O.padY = py; set("--cur-pad-x", px + "px"); set("--cur-pad-y", py + "px"); const q = fitLabel(...measure()); [O.padX, O.padY] = a; set("--cur-pad-x", a[0] + "px"); set("--cur-pad-y", a[1] + "px"); return [q.w, q.h]; },
      options: O, get loose() { return loose; },
      press(on) { if (twin) twin.press(on); root.classList.toggle("is-pressed", on); if (art) { again = performance.now() + Math.max(sp.ms, O.pressDur) + 80; run(); } },
      // the settings changed: draw the state it is in again, at once
      redraw() { if (!top) queueMicrotask(() => root.isConnected && twin && twin.paint()); vars(); if (!top) pairUp(); clearTimeout(later); later = 0; for (const g of ghosts.splice(0)) g.remove(); for (const a of arriving) a.cancel(); arriving = []; flag("data-roll", false); if (!state || state === "hidden") return; root.classList.add("is-jump"); set("--cur-t", sp.ms + "ms"); state === "pill" ? layLabel(0) : layDot(0); void shape.offsetWidth; paint(); root.classList.remove("is-jump"); },
      remove() { if (twin) twin.remove(); clearTimeout(later); cancelAnimationFrame(raf); root.remove(); },
    };
  };

  // ---- the pointer
  const O = { ...TODAY };
  let v = null, root, held = 0, on = false, forced = false, x = 0, y = 0, px = 0, py = 0, tx = 0, ty = 0, loose = false, vx = 0, vy = 0, raf = 0, last = 0, shown = false, state = "", idle = 0;
  const can = () => forced || fine.matches;
  const paint = () => v.place(x, y);
  // The reference sits on the pointer (lerp 1). Lower trails behind it; swing turns the trail into a loose spring.
  const tick = (now) => {
    if (!root) { raf = 0; return; }
    const dt = last ? Math.min(64, now - last) : 1000 / 60; last = now;
    if (O.swing > 0 && O.lerp < 1 && !reduce.matches) {
      const w = -Math.log(1 - O.lerp) * 60 * (1 + O.swing), c = 2 * (1 - 0.8 * O.swing) * w, n = Math.max(1, Math.ceil(dt / 4)), h = dt / 1000 / n;
      for (let i = 0; i < n; i++) { vx += (w * w * (tx - x) - c * vx) * h; vy += (w * w * (ty - y) - c * vy) * h; x += vx * h; y += vy * h; }
      if (Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && Math.hypot(vx, vy) < 4) { x = tx; y = ty; vx = vy = 0; raf = 0; last = 0; paint(); return; }
      paint(); raf = requestAnimationFrame(tick); return;
    }
    const lerp = loose ? Math.min(O.lerp, 0.24) : O.lerp, k = reduce.matches ? 1 : 1 - Math.pow(1 - lerp, dt / (1000 / 60));
    x += (tx - x) * k; y += (ty - y) * k;
    if (Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1) { x = tx; y = ty; raf = 0; last = 0; if (!frame && !(O.cardPull > 0 && state === "pill")) loose = false; paint(); return; }
    paint(); raf = requestAnimationFrame(tick);
  };
  // The pill is redrawn whenever the element under it changes, not only when the state does: going straight from one
  // card to the next is pill to pill, and the label used to stay the first card's (his catch, 12 Dec: Coming soon
  // over Mondai Framework).
  let stateEl = null, stateOver = "", frame = null; // frame: the link or button it is wrapped round
  // Where the cursor heads for: the pointer, unless something holds it. A frame stays on its link and leans a little towards
  // the pointer; a card with pull draws the shape to its middle. Getting there and back is always a glide.
  const aim = () => {
    const el = frame || (state === "pill" && O.cardPull > 0 && stateEl?.dataset.card ? stateEl : null); tx = px; ty = py;
    if (el && !reduce.matches) { const r = el.getBoundingClientRect(), k = frame ? 0.88 : O.cardPull; tx += (r.left + r.width / 2 - px) * k; ty += (r.top + r.height / 2 - py) * k; loose = true; } else if (el && frame) { const r = el.getBoundingClientRect(); tx = r.left + r.width / 2; ty = r.top + r.height / 2; }
    if ((tx !== x || ty !== y) && !raf) raf = requestAnimationFrame(tick);
  };
  const setState = (next, el, over = "") => {
    if (next === state && (next !== "pill" || el === stateEl) && over === stateOver && (!frame || el === frame)) return;
    state = next; stateEl = next === "pill" ? el : null; stateOver = over;
    document.documentElement.classList.toggle("site-cursor-rest", next === "dot" && !!over && O[over + "Look"] === "system");
    // An optional icon after the label (data-cursor-icon: arrow), and a solid page colour inside the
    // outline (data-cursor-fill) where the cursor crosses a busy screenshot (the Mondai collection).
    const wrap = next === "dot" && over && O[over + "Look"] === "wrap" ? el : null, r = wrap && wrap.getBoundingClientRect(); frame = wrap;
    v.show(next, next === "pill" ? { ...(over ? { text: O[over + "Word"].trim(), icon: O[over + "Icon"] && O[over + "Icon"] !== "none" ? O[over + "Icon"] : null } : wordsOf(el)), fill: el.hasAttribute("data-cursor-fill"), card: over ? null : el.dataset.card, kind: over } : { over, box: r && [r.width + 2 * O.wrapPad, r.height + 2 * O.wrapPad] });
    if (next === "pill") paint();
  };
  const wordsOf = (el) => {
    if (O.card === "shape") return { text: "", icon: null };
    const id = el.dataset.card, text = O.words?.[id] ?? (el.getAttribute("data-cursor-label") || "Learn more"), icon = O.icons?.[id] ?? O.icon ?? el.getAttribute("data-cursor-icon");
    return { text, icon: icon === "none" ? null : icon };
  };
  const KINDS = { link: "a[href]", button: 'button, [role="button"], summary, label, input, select', text: "p, h1, h2, h3, h4, h5, h6, li, blockquote, figcaption, dt, dd" };
  const KINDLOOK = { link: "linkColor", button: "buttonColor", text: "textLookColor" };
  const overWhat = (el) => { const b = el.closest(".button, .button-sm"); for (const k of ["button", "link", "text"]) { const hit = k === "button" ? b || el.closest(KINDS.button) : el.closest(KINDS[k]); if (hit) return O[k + "Look"] !== "same" || O[KINDLOOK[k]] || O[k + "Shape"] ? [k, hit] : []; } return []; };
  const resolve = (el) => {
    if (held) return; // A2: a clicked Learn more stays put and white until the page changes
    if (!el || !el.closest) return setState("dot");
    if (el.closest(TEXT)) return setState("hidden");
    let btn = el.closest(BUTTON);
    // Under 1200 the work cards carry their own Learn more link (his call, 23 Nov), so the cursor stays a dot.
    if (btn && !wide.matches && btn.closest(".work-card")) btn = null;
    if (btn && O.card !== "dot") { const w = wordsOf(btn); if (w.text || w.icon || O.card === "shape") return setState("pill", btn); }
    const [kind, hit] = btn ? [] : overWhat(el);
    if (kind && O[kind + "Look"] === "words" && (O[kind + "Word"].trim() || (O[kind + "Icon"] && O[kind + "Icon"] !== "none"))) return setState("pill", hit, kind);
    setState("dot", hit, kind || "");
  };
  const wake = () => { clearTimeout(idle); root.classList.remove("is-idle"); if (O.idle > 0) idle = setTimeout(() => root && root.classList.add("is-idle"), O.idle * 1000); };
  const move = (e) => {
    if (e.pointerType === "touch") return;
    px = tx = e.clientX; py = ty = e.clientY;
    if (!shown) { shown = true; x = tx; y = ty; vx = vy = 0; root.classList.add("is-shown"); paint(); }
    wake(); resolve(e.target); if (frame || O.cardPull > 0 || loose) aim();
    if (!raf) raf = requestAnimationFrame(tick);
  };
  // Pressed on any click, as the reference does; the button's own press look comes from the same class.
  const down = (e) => { if (e.button === 0 && state !== "hidden" && e.pointerType !== "touch") { wake(); v.press(true); } };
  const up = () => v && v.press(false);
  // A2 (his note, 2 Dec): a click on Learn more turns it white and it stays white until the next page shows,
  // instead of flashing back to the outline on release. Only a plain click that will change the page holds
  // it (not a new tab click or a prevented one). Released on return through back or forward (bfcache), and
  // after 5 s in case the page never changes.
  const release = () => { if (!held) return; clearTimeout(held); held = 0; root && root.classList.remove("is-held"); };
  const click = (e) => {
    if (!O.hold || state !== "pill" || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    root.classList.add("is-held");
    held = setTimeout(release, 5000);
  };
  // His note, 3 Dec: a click that changes page dropped him back to the system arrow. The browser shows its
  // own cursor while a page changes and until the new page knows where the pointer is, and the new page's
  // script only learnt that on the next mouse move. So the pointer's spot travels with the page change
  // (sessionStorage, read once on arrival, ignored after 10 s), the new page draws the cursor there at
  // once, and the cursor rides the page fade as its own layer (view-transition-name, components.css).
  const KEY = "site-cursor-at";
  const carry = () => { if (!shown) return; try { sessionStorage.setItem(KEY, JSON.stringify({ x: px, y: py, t: Date.now() })); } catch {} };
  const arrive = () => {
    let at = null;
    try { at = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch {}
    if (!at || !(Date.now() - at.t < 10000) || !Number.isFinite(at.x) || !Number.isFinite(at.y)) return;
    tx = x = Math.min(innerWidth - 1, Math.max(0, at.x)); ty = y = Math.min(innerHeight - 1, Math.max(0, at.y));
    px = tx; py = ty; shown = true; root.classList.add("is-shown"); paint();
    resolve(document.elementFromPoint(px, py));
  };
  const out = (e) => { if (!e.relatedTarget) { shown = false; root.classList.remove("is-shown"); up(); } };
  // Scrolling moves the page under a still pointer, so look again at what is under it.
  const scroll = () => { if (!shown) return; resolve(document.elementFromPoint(px, py)); if (frame || O.cardPull > 0 || loose) aim(); };
  const motion = () => root && root.classList.toggle("is-reduced", reduce.matches);

  const cross = (e) => { if (!root) return; root.classList.add("is-crossing"); const done = () => root && root.classList.remove("is-crossing"); e.viewTransition ? e.viewTransition.finished.then(done, done) : done(); };
  const start = () => {
    if (on || !can()) return;
    on = true;
    if (!v) { v = view(document.body, O); root = v.root; }
    motion();
    document.documentElement.classList.add("has-site-cursor");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    addEventListener("blur", up);
    addEventListener("click", click);
    addEventListener("pageshow", release);
    document.addEventListener("pointerout", out, { passive: true });
    addEventListener("scroll", scroll, { passive: true, capture: true });
    addEventListener("pagehide", carry);
    addEventListener("pageswap", cross); addEventListener("pagereveal", cross);
    arrive();
  };
  const stop = () => {
    if (!on) return;
    on = false; shown = false; clearTimeout(idle);
    document.documentElement.classList.remove("has-site-cursor", "site-cursor-rest");
    removeEventListener("pointermove", move); removeEventListener("pointerdown", down);
    removeEventListener("pointerup", up); removeEventListener("blur", up);
    removeEventListener("click", click); removeEventListener("pageshow", release); release();
    document.removeEventListener("pointerout", out);
    removeEventListener("scroll", scroll, { capture: true });
    removeEventListener("pagehide", carry);
    removeEventListener("pageswap", cross); removeEventListener("pagereveal", cross);
    if (v) { v.remove(); v = null; root = null; state = ""; }
  };
  const sync = () => (can() ? start() : stop());
  fine.addEventListener("change", sync);
  reduce.addEventListener("change", motion);
  window.SiteCursor = {
    options: O, today: TODAY, icons: Object.keys(ICONS),
    // new settings, live: whatever is on screen is drawn again in place
    set(next) { Object.assign(O, next); if (!v) return; const el = stateEl; frame = null; v.redraw(); if (state === "pill" && el) { state = ""; stateEl = null; stateOver = ""; root.classList.add("is-jump"); const s = O.swap; O.swap = "cut"; resolve(document.contains(el) ? el : null); O.swap = s; v.redraw(); root.classList.remove("is-jump"); } else if (shown && state) { stateOver = "?"; resolve(document.elementFromPoint(px, py)); if (frame || loose) aim(); } if (shown) paint(); },
    // on a touch screen the mouse tool still needs to show it
    always(yes) { forced = !!yes; sync(); },
    release, spring, view: (host, options) => view(host, { ...TODAY, ...options }, true),
    get element() { return root; },
    get state() { return state; },
    get ms() { return v ? v.ms : 0; },
    paint() { v && v.paint(); },
  };
  if (document.documentElement.dataset.siteCursor === "off") return; // a page that only wants the drawing (the mouse tool itself)
  if (document.body) sync(); else addEventListener("DOMContentLoaded", sync);
})();
