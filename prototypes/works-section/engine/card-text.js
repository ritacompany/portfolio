// The words on a work card. They come in under the arrow when the card turns white and leave when it turns back.
// Plain code, no library: about 6 KB over the wire. Styles: card-text.css.
//
// How it works. The real words are laid out once, whole, and never move. A look decides what stands in each letter's place while it is
// not there yet. Every letter (or strip) has one number, q: 0 is not there, 1 is there. Coming in moves q up, leaving moves it down,
// each letter from wherever it is, so turning back halfway or coming straight back can never jump. Nothing runs at rest.
//
//   CardText.set({ look: 'flicker', ms: 620 });   words for a card: data-go="View case study" on it, or set({ words: { framework: '…' } })
(function () {
  const TODAY = {
    on: true, look: 'flicker', ms: 600, stagger: 0.1, order: 'right', strength: 0.8, rate: 24, delay: 90,
    leave: 'back', leaveMs: 240, signs: 'mixed', pixel: 2, parts: 6, arrow: true, caret: false, again: 0,
    words: {}, size: 14, weight: 500, caps: 'none', track: -0.01, lead: 0.5, lines: 'auto', ink: null, place: 'under', gap: 8, x: 0, y: 0, touch: 'once', rate1: 1,
  };
  const o = { ...TODAY }, section = document.querySelector('.wg'), calm = matchMedia('(prefers-reduced-motion: reduce)'), noHover = matchMedia('(hover: none)');
  if (!section) return;
  const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; }, clamp = (v) => Math.max(0, Math.min(1, v));
  // a number between 0 and 1 that is always the same for the same letter at the same moment
  const chance = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const SIGNS = { mixed: 'ABDEFHKLNPRSTXYZ0123456789#%&/<>+=*', letters: 'abcdefghikmnoprstuvxyzABDEFGHKLNPRSTXYZ', numbers: '0123456789', code: '{}[]()<>/\\|=+*;:#_$!?', binary: '01' };
  let forced = null; const touch = () => (forced === null ? noHover.matches : forced);

  const cards = [...section.querySelectorAll('.wg-card')].map((card, n) => {
    const root = el('span', 'wg-go is-off'), box = el('span', 'wg-go__box'), said = el('span', 'wg-go__say'); root.setAttribute('aria-hidden', 'true'); root.append(box);
    const old = card.querySelector(':scope > .visually-hidden'); const had = old?.textContent || ''; if (old) old.remove(); card.append(root, said); // the words are said once, by this file
    return { n, card, id: card.dataset.card, root, box, said, had, arrow: card.querySelector('.wg-card__arrow'), on: false, seen: false, age: 0, out: 0, alpha: 1, seed: n + 1, units: [], letters: [], q: [], num: null, clock: 0 };
  });
  const wordsOf = (c) => String(o.words[c.id] ?? c.card.dataset.go ?? c.card.dataset.cursorLabel ?? '').trim();

  // ---- laying the words out. Only when a setting, the width or the fonts change
  function build(c) {
    const text = wordsOf(c), parts = text.split(/\s+/).filter(Boolean); c.said.textContent = o.on ? text : c.had; c.text = text; hideRest(c); c.root.classList.remove('is-held');
    Object.assign(c.root.dataset, { place: o.place, look: o.look });
    const st = c.root.style, set = (k, v) => (v === null ? st.removeProperty(k) : st.setProperty(k, v)); set('--go-size', o.size); set('--go-weight', o.weight); set('--go-caps', o.caps); set('--go-track', o.track + 'em'); set('--go-lead', o.lead); set('--go-gap', o.gap); set('--go-x', o.x); set('--go-y', o.y); set('--go-ink', o.ink);
    const tags = c.card.querySelector('.wg-card__tags'); if (o.place === 'foot' && tags) set('--go-tags', tags.getBoundingClientRect().height + 'px');
    const max = Math.min(3, parts.length), want = o.lines === 'auto' ? 1 : Math.min(+o.lines, max);
    for (let n = want; n <= Math.max(want, max); n++) { lay(c, split(parts, n)); if (o.lines !== 'auto' || fits(c)) break; }
    const b = c.box.getBoundingClientRect(); c.w = b.width; c.h = b.height;
    c.letters.forEach((l) => { const r = l.i.getBoundingClientRect(); l.x = r.left - b.left; l.y = r.top - b.top; l.w = r.width; l.h = r.height; l.at = Math.round(r.left); l.cut = [l.at - r.left, Math.round(r.right) - l.at]; });
    c.units = o.look === 'slices' ? strips(c) : c.letters; const all = c.on || c.q.some((v) => v > 0); c.q = c.units.map(() => (all && c.on ? 1 : 0)); c.num = o.look === 'count' ? (c.on ? 1 : 0) : null; c.ranks = null; c.lift = null; c.mask = null; c.shape = shape(c);
    draw(c);
  }
  const shape = (c) => [c.text, o.look, c.units.length, c.w].join();
  // even lines: the split whose longest line is shortest
  function split(words, n) { if (n >= words.length) return words; let best = null, len = 1e9; const go = (i, left, acc) => { if (left === 1) { const l = [...acc, words.slice(i).join(' ')], m = Math.max(...l.map((s) => s.length)); if (m < len) { len = m; best = l; } return; } for (let k = i + 1; k <= words.length - left + 1; k++) go(k, left - 1, [...acc, words.slice(i, k).join(' ')]); }; go(0, n, []); return best; }
  function lay(c, lines) {
    c.box.textContent = ''; c.letters = []; c.lines = lines;
    for (const t of lines) { const l = el('span', 'wg-go__line'); for (const ch of t) { const i = el('i'), s = el('span'), b = el('b'); s.textContent = ch; i.append(s, b); l.append(i); c.letters.push({ i, s, b, ch, gap: ch === ' ' }); } c.box.append(l); }
    c.caret = el('b', 'wg-go__caret'); c.count = el('b', 'wg-go__num'); c.box.append(c.caret, c.count); c.canvas = null;
  }
  // beside the name and the kind of work there has to be room, or the words go on more lines
  function fits(c) {
    const b = c.box.getBoundingClientRect(), card = c.card.getBoundingClientRect(), near = (r) => r.width && r.bottom > b.top - 4 && r.top < b.bottom + 4 && r.right > b.left - 12 && r.left < b.right + 12;
    if (b.left < card.left + 8 || b.right > card.right - 4) return false;
    return ![...c.card.querySelectorAll('.wg-card__name,.wg-card__kind')].some((e) => { const r = document.createRange(); r.selectNodeContents(e); return near(r.getBoundingClientRect()); });
  }
  function strips(c) {
    const n = Math.max(2, Math.round(o.parts)), src = [...c.box.querySelectorAll('.wg-go__line')].map((l) => l.cloneNode(true)), pad = c.h * .35, H = c.h + pad * 2, one = H / n;
    return Array.from({ length: n }, (_, k) => { const s = el('span', 'wg-go__strip'); s.style.width = c.w + 'px'; for (const l of src) s.append(l.cloneNode(true)); s.style.clipPath = `inset(${(k * one - pad).toFixed(2)}px -4px ${(c.h + pad - (k + 1) * one).toFixed(2)}px -4px)`; s.style.visibility = 'hidden'; c.box.append(s); return { strip: s, x: 0, y: k * one }; });
  }

  // ---- who goes first. Rank 0 starts first
  function rank(c, seed) {
    const u = c.units, x = (i) => (u[i].strip ? u[i].y / (c.h || 1) : u[i].x / (c.w || 1)), key = { left: x, right: (i) => -x(i), middle: (i) => Math.abs(x(i) - .5), edges: (i) => .5 - Math.abs(x(i) - .5), random: (i) => chance(i, 7, seed) }[o.order] || x;
    // typing goes line by line; everything else crosses all lines at once
    const line = (i) => (o.look === 'typed' ? Math.round(u[i].y) * 10 : 0), idx = u.map((_, i) => i).sort((a, b) => line(a) - line(b) || key(a) - key(b) || a - b), r = []; idx.forEach((i, k) => { r[i] = k; }); return r;
  }
  // how long one letter takes and how long after the one before it starts, so that all of it takes ms
  const pace = (n, ms) => { const s = o.look === 'typed' ? Math.max(.5, o.stagger) : o.stagger, d = ms / (1 + s * Math.max(0, n - 1)); return [Math.max(1, d), s * d]; };

  // ---- one step in time
  function step(c, dt) {
    c.clock += dt; const n = c.units.length; if (!n) return false; c.ranks ||= rank(c, c.seed); let busy = false; const counts = c.num !== null, share = counts ? .55 : 0;
    if (c.on) {
      c.age += dt; if (c.alpha < 1) { c.alpha = clamp(c.alpha + dt / 80); busy = true; }
      const t = c.age - c.wait, [d, gap] = pace(n, o.ms * (1 - share)); if (counts && c.num < 1) { if (t >= 0) c.num = clamp(c.num + dt / (o.ms * share)); busy = true; }
      if (!counts || c.num >= 1) { if (counts && c.from === null) c.from = c.age; const at = counts ? c.age - c.from : t; for (let i = 0; i < n; i++) if (c.q[i] < 1) { busy = true; if (c.q[i] > 0 || at >= c.ranks[i] * gap) c.q[i] = clamp(c.q[i] + dt / d); } }
    } else {
      c.out += dt; c.from = null; if (!c.q.some((v) => v > 0) && !c.num) { c.alpha = 1; return false; } busy = true;
      if (o.leave === 'back') { const [d, gap] = pace(n, o.leaveMs * (1 - share)); let left = false; for (let i = 0; i < n; i++) if (c.q[i] > 0) { if (c.out >= (n - 1 - c.ranks[i]) * gap || c.q[i] < 1) c.q[i] = clamp(c.q[i] - dt / d); left ||= c.q[i] > 0; } if (counts && !left) c.num = clamp(c.num - dt / Math.max(1, o.leaveMs * share)); }
      else { c.alpha = o.leave === 'cut' ? 0 : clamp(c.alpha - dt / Math.max(1, o.leaveMs)); if (!c.alpha) { c.q.fill(0); if (counts) c.num = 0; c.alpha = 1; } }
    }
    return busy;
  }

  // ---- drawing. Each look says what stands in a letter's place at q
  const show = (e, v) => { const s = v >= 1 ? '' : String(v); if (e.style.opacity !== s) e.style.opacity = s; };
  const plain = (l) => { if (l.b.className) { l.b.className = ''; l.b.removeAttribute('style'); l.b.textContent = ''; l.was = ''; } };
  const pen = document.createElement('canvas').getContext('2d');
  function signFor(c, l, i, tick) { // a sign that is not wider than the letter it stands in for
    const set = SIGNS[o.signs] || SIGNS.mixed; if (l.tried !== o.signs) { const f = getComputedStyle(c.root); pen.font = `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; const w = [...set].map((s) => [s, pen.measureText(s).width]).sort((a, b) => a[1] - b[1]), ok = w.filter((s) => s[1] <= l.w * 1.12); l.set = (ok.length > 2 ? ok : w.slice(0, 4)).map((s) => s[0]); l.tried = o.signs; } return l.set[Math.floor(chance(i, tick, c.seed) * l.set.length)];
  }
  const topOf = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().top; }; // a sign stands on the same line as the letter it stands in for
  const BLOCK = ['conic-gradient(currentColor 25%,transparent 0)', 'repeating-conic-gradient(currentColor 0 25%,transparent 0 50%)', 'conic-gradient(currentColor 75%,transparent 0)', 'linear-gradient(currentColor 0 0)'];
  const block = (l, level, faint) => { const p = Math.max(1, o.pixel), key = 'k' + level + faint + p; if (l.was === key) return; l.was = key; l.b.className = 'is-block'; l.b.style.cssText = `background:${BLOCK[level]} ${-(l.at % (2 * p))}px 0/${2 * p}px ${2 * p}px;opacity:${faint};left:${l.cut[0].toFixed(2)}px;right:auto;width:${l.cut[1]}px`; };
  const LOOKS = {
    // every letter is a light that does not catch at once
    flicker(c, tick) { c.letters.forEach((l, i) => { const q = c.q[i], on = chance(i, tick, c.seed) < .2 + .8 * q; show(l.s, q <= 0 ? 0 : q >= 1 ? 1 : on ? 1 : +((1 - o.strength) * .7).toFixed(2)); }); },
    // signs run through until each letter is found. Strength is how much of a letter's time is spent looking
    decode(c, tick) { c.letters.forEach((l, i) => { const q = c.q[i], end = .15 + .85 * o.strength; if (l.gap || q <= 0 || q >= end) { plain(l); show(l.s, q > 0 ? 1 : 0); return; } show(l.s, 0); const t = signFor(c, l, i, tick); if (l.was !== t) { l.was = t; l.b.className = 'is-sign'; l.b.textContent = t; if (c.lift === null) c.lift = topOf(l.s) - topOf(l.b); l.b.style.top = c.lift + 'px'; } l.b.style.opacity = (.45 + .55 * q).toFixed(2); }); },
    // a loading bar runs over a faint track and leaves the letters behind it. Strength is how long the full part is
    bar(c) { const any = c.q.some((v) => v > 0), solid = .25 + .7 * o.strength; c.letters.forEach((l, i) => { const q = c.q[i]; if (!any || q >= 1) { plain(l); show(l.s, q >= 1 ? 1 : 0); return; } show(l.s, 0); block(l, q >= 1 - solid ? 3 : q > (1 - solid) * .6 ? 2 : q > (1 - solid) * .25 ? 1 : 0, q > 0 ? 1 : .5); }); },
    // the words are a picture that loads: few big pixels first, then more and smaller ones
    pixels(c, tick) { pixels(c, tick); },
    // strips of the words come from both sides, in steps, and lock into one line. Strength is how far they come
    slices(c) { const done = c.q.every((v) => v >= 1), any = c.q.some((v) => v > 0), em = parseFloat(getComputedStyle(c.root).fontSize), [d] = pace(c.q.length, o.ms), steps = Math.max(2, Math.round(d * o.rate / 1000)); c.root.classList.toggle('is-held', !done); c.letters.forEach((l) => show(l.s, 1)); c.units.forEach((u, k) => { const q = Math.floor(c.q[k] * steps + .001) / steps, far = (chance(k, 3, c.seed) * .7 + .3) * (chance(k, 5, c.seed) < .5 ? -1 : 1); u.strip.style.visibility = any && !done && c.q[k] > 0 ? 'visible' : 'hidden'; u.strip.style.transform = `translateX(${(far * o.strength * 5 * em * (1 - q) ** 2).toFixed(2)}px)`; for (const i of u.strip.querySelectorAll('i')) i.style.visibility = 'inherit'; }); },
    // a block types the words. Strength is how bright the newest letters are against the settled ones
    typed(c) { let next = -1, last = -1, lo = 1e9, hi = -1; c.letters.forEach((l, i) => { const q = c.q[i], r = c.ranks ? c.ranks[i] : i; show(l.s, q > .5 ? 1 : 0); if (q > .5) { if (r > hi) { hi = r; last = i; } } else if (r < lo) { lo = r; next = i; } });
      const l = c.letters[next >= 0 ? next : last], on = c.q.some((v) => v > 0) && l && (next >= 0 || c.ending); c.caret.classList.toggle('is-on', !!on); c.caret.classList.toggle('is-blink', !!on && next < 0 && !calm.matches); if (on) { const back = o.order === 'right', x = next >= 0 ? (back ? l.x + l.w : l.x) : back ? l.x - 2 : l.x + l.w + 2; c.caret.style.left = x.toFixed(1) + 'px'; c.caret.style.top = l.y + l.h * .1 + 'px'; c.caret.style.bottom = 'auto'; c.caret.style.height = l.h * .8 + 'px'; c.caret.style.translate = back ? '-100% 0' : ''; } },
    // it counts to a hundred like a loader, then the words are there
    count(c, tick) { const letters = c.q.some((v) => v > 0), on = c.num > 0 && !letters; c.count.classList.toggle('is-on', on); if (on) { const v = Math.round((1 - (1 - c.num) ** 2) * 100) + '%'; if (c.count.textContent !== v) c.count.textContent = v; } LOOKS.flicker(c, tick); },
  };
  function pixels(c, tick) {
    const live = c.q.some((v) => v > 0 && v < 1), dpr = Math.min(3, devicePixelRatio || 1), pad = Math.ceil(c.h * .4); c.letters.forEach((l, i) => show(l.s, c.q[i] >= 1 ? 1 : 0)); if (!live) { if (c.canvas) c.canvas.hidden = true; return; }
    if (!c.mask) { const W = Math.ceil((c.w + pad * 2) * dpr), H = Math.ceil((c.h + pad * 2) * dpr), m = document.createElement('canvas'), g = m.getContext('2d', { willReadFrequently: true }), f = getComputedStyle(c.root); m.width = W; m.height = H; g.scale(dpr, dpr); g.font = `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; g.textBaseline = 'alphabetic'; const up = f.textTransform; for (const l of c.letters) { const a = g.measureText('x'), t = up === 'uppercase' ? l.ch.toUpperCase() : up === 'lowercase' ? l.ch.toLowerCase() : l.ch; g.fillText(t, l.x + pad, l.y + pad + l.h * a.fontBoundingBoxAscent / (a.fontBoundingBoxAscent + a.fontBoundingBoxDescent)); }
      const d = g.getImageData(0, 0, W, H).data, s = new Float32Array((W + 1) * (H + 1)); for (let y = 0; y < H; y++) { let r = 0; for (let x = 0; x < W; x++) { r += d[(y * W + x) * 4 + 3] / 255; s[(y + 1) * (W + 1) + x + 1] = s[y * (W + 1) + x + 1] + r; } } c.mask = { W, H, s, pad, dpr }; if (!c.canvas) { c.canvas = el('canvas'); c.box.append(c.canvas); } c.canvas.width = W; c.canvas.height = H; c.canvas.style.cssText = `left:${-pad}px;top:${-pad}px;width:${W / dpr}px;height:${H / dpr}px`; }
    const { W, H, s } = c.mask, g = c.canvas.getContext('2d'), sum = (x0, y0, x1, y1) => s[y1 * (W + 1) + x1] - s[y0 * (W + 1) + x1] - s[y1 * (W + 1) + x0] + s[y0 * (W + 1) + x0]; c.canvas.hidden = false; g.clearRect(0, 0, W, H); g.fillStyle = getComputedStyle(c.root).color;
    // from four times the pixel size down to half of it. Strength is how many of the pixels are still missing on the way
    const sizes = [4, 3, 2, 1.4, 1, .7].map((k) => Math.max(1, Math.round(o.pixel * k * dpr)));
    c.letters.forEach((l, i) => { const q = c.q[i]; if (q <= 0 || q >= 1 || l.gap) return; const z = sizes[Math.min(sizes.length - 1, Math.floor(q * sizes.length))], x0 = Math.floor((l.x + pad) * dpr / z), x1 = Math.ceil((l.x + l.w + pad) * dpr / z); for (let y = 0; y * z < H; y++) for (let x = x0; x < x1; x++) { const a = Math.max(x * z, Math.round((l.x + pad) * dpr)), b = Math.min(W, (x + 1) * z, Math.round((l.x + l.w + pad) * dpr)), t = y * z, u = Math.min(H, t + z); if (b <= a) continue; if (sum(a, t, b, u) / ((b - a) * (u - t)) > .3 && chance(x * 131 + y, tick, c.seed) > (1 - q) * o.strength * .7) g.fillRect(a, t, b - a, u - t); } });
  }
  function hideRest(c) { clearTimeout(c.end); clearTimeout(c.idle); c.ending = false; if (c.arrow) c.arrow.style.opacity = ''; }
  function draw(c) {
    const tick = Math.floor(c.clock * o.rate / 1000), any = c.q.some((v) => v > 0) || c.num > 0; c.root.classList.toggle('is-off', !any); (LOOKS[o.look] || LOOKS.flicker)(c, tick);
    const gone = !c.on && o.leave !== 'back', a = gone && o.leave === 'flicker' && c.alpha > 0 && c.alpha < 1 ? (chance(9, tick, c.seed) < c.alpha ? 1 : 0) : c.alpha; c.root.style.opacity = a >= 1 ? '' : a.toFixed(3);
    // the arrow catches with them, at the start
    if (c.arrow) { const t = c.age - c.wait, v = o.arrow && c.on && t > 0 && t < o.ms * .45 && c.fresh && !calm.matches && c.q.some((x) => x < 1) ? (chance(77, tick, c.seed) < .5 ? '0' : '') : ''; if (c.arrow.style.opacity !== v) c.arrow.style.opacity = v; }
  }

  // ---- one loop for all cards. It stops the moment nothing changes
  let raf = 0, last = 0; const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  function frame() { raf = 0; const now = performance.now(), dt = Math.min(1000, Math.max(0, now - last)) * o.rate1; last = now; let busy = false; for (const c of cards) { if (!c.busy) continue; c.busy = step(c, dt); draw(c); busy ||= c.busy; if (!c.busy && c.on) rest(c); } if (busy) raf = requestAnimationFrame(frame); }
  // settled: the block blinks twice more or stays, and now and then a letter flickers when that is asked for
  function rest(c) {
    if (o.look === 'typed' && !calm.matches) { c.ending = true; draw(c); if (!o.caret) c.end = setTimeout(() => { c.ending = false; draw(c); }, 1400); }
    if (o.again > 0 && !calm.matches) { const go = () => { c.idle = setTimeout(() => { if (!c.on || c.busy) return; const l = c.letters.filter((q) => !q.gap), some = [0, 1, 2].map(() => l[Math.floor(Math.random() * l.length)]); let k = 0; const blink = () => { some.forEach((q) => q && show(q.s, k % 2 ? 1 : .1)); if (++k < 4) c.idle = setTimeout(blink, 60); else { some.forEach((q) => q && show(q.s, 1)); go(); } }; blink(); }, o.again * 1000); }; go(); }
  }
  function turn(c, on, now) {
    if (on === c.on && !now) return; c.on = on; hideRest(c); if (!o.on) return;
    if (now || calm.matches) { c.q.fill(on ? 1 : 0); if (c.num !== null) c.num = on ? 1 : 0; c.alpha = 1; c.busy = false; c.fresh = false; draw(c); return; }
    const some = c.q.some((v) => v > 0) || c.num > 0; if (on) { c.age = 0; c.from = null; c.fresh = !some; c.wait = some ? 0 : o.delay; if (!some) { c.seed = 1 + Math.floor(Math.random() * 1e6); c.ranks = null; } } else c.out = 0;
    c.busy = true; kick();
  }

  // ---- when. With a mouse or the keyboard: with the card's own colour. On a touch screen there is no hover: once, when the card is in view
  const lit = (c) => c.card.classList.contains('is-hover') || c.card.matches(':focus-visible'), wants = (c) => o.on && (lit(c) || (touch() && (o.touch === 'there' || (o.touch === 'once' && c.seen))));
  const look = (c, now) => turn(c, wants(c), now);
  for (const c of cards) { new MutationObserver(() => look(c)).observe(c.card, { attributes: true, attributeFilter: ['class'] }); for (const e of ['focus', 'blur']) c.card.addEventListener(e, () => look(c)); }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { for (const e of es) { const c = cards.find((q) => q.card === e.target); if (e.isIntersecting && !c.seen && touch()) { c.seen = true; look(c); } } }, { rootMargin: '-12% 0px -22% 0px', threshold: .55 }) : null;
  const watch = () => { io?.disconnect(); for (const c of cards) { c.seen = false; if (io) io.observe(c.card); else c.seen = true; } }; watch();
  const anew = () => { for (const c of cards) { build(c); look(c, true); } };
  calm.addEventListener?.('change', anew); noHover.addEventListener?.('change', () => { watch(); anew(); });
  let widths = ''; new ResizeObserver(() => { const w = cards.map((c) => c.card.clientWidth).join(); if (w !== widths) { widths = w; anew(); } }).observe(section); document.fonts?.ready.then(anew); anew();

  window.CardText = {
    today: TODAY, options: o, cards, build: anew,
    set(p) { const lay = JSON.stringify([o.look, o.words, o.size, o.weight, o.caps, o.track, o.lead, o.lines, o.ink, o.place, o.gap, o.x, o.y, o.parts, o.pixel, o.on, o.signs]); Object.assign(o, p); const now = JSON.stringify([o.look, o.words, o.size, o.weight, o.caps, o.track, o.lead, o.lines, o.ink, o.place, o.gap, o.x, o.y, o.parts, o.pixel, o.on, o.signs]); if (now !== lay) anew(); for (const c of cards) { c.ranks = null; look(c); if (c.on && !c.busy) { hideRest(c); rest(c); } } },
    // how it is on a screen without a mouse, for trying it on one that has a mouse. null goes back to what the screen is
    touch(v) { forced = v; watch(); for (const c of cards) look(c, true); },
  };
})();
