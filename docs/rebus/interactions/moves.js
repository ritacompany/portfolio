// The 15 behaviours. Each one takes a fresh copy of the real board and a context:
//   c.root      the board element, always laid out in design pixels (c.W wide) and scaled by c.k()
//   c.rect(el)  where something sits, in design pixels
//   c.loop(fn)  calls fn(dt, t) every frame until the board is swapped out
//   c.on(...)   an event listener that is removed with the board
//   c.follow(f) f({x,y}) for the cursor, or for a finger while it is down; f(null) when it leaves
//   c.view()    the part of the board that is on screen, in design pixels
//   c.touch, c.reduce
// The behaviour comes from the 21st component named above each one. The code is written for these boards.

const PAL = ['#f47f97', '#dfec90', '#01f76c', '#d236fd', '#9090f7'];
const mod = (a, n) => ((a % n) + n) % n, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, p) => a + (b - a) * p;
const sine = p => 0.5 - Math.cos(Math.PI * clamp(p, 0, 1)) / 2, out = p => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
const mk = (tag, css, cls) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (cls) e.className = cls; return e; };
// One spring step. o = {p, v}. Damping of 2 * sqrt(k) settles with no overshoot, which is what words get.
const spring = (o, to, k, d, dt) => { const n = Math.ceil(dt / 0.008), h = dt / n; for (let i = 0; i < n; i++) { o.v += (-k * (o.p - to) - d * o.v) * h; o.p += o.v * h; } };
const inView = (v, y) => y > v.top && y < v.top + v.h;

// Board 51 helpers: every band with its word and where the word rests.
const bands = c => [...c.root.querySelectorAll('.entry')].map((entry, i) => {
  const band = entry.querySelector('.band'), word = entry.querySelector('.big'), r = c.rect(word);
  const kids = [...band.children], at = kids.indexOf(word);
  return { i, entry, band, word, x: r.x, w: r.w, dir: i % 2 ? -1 : 1, leftTile: at > 0, rightTile: at < kids.length - 1 };
});

// Hides a letter under a picture that stands in for it, so moving the picture shows the letter.
function under(c, el) {
  const cs = getComputedStyle(el), wrap = mk('span', `position:relative;display:inline-block;width:${el.offsetWidth}px;height:${el.offsetHeight}px;margin:${cs.margin};vertical-align:${cs.verticalAlign}`);
  const flex = el.classList.contains('ob'); if (flex) { wrap.style.flex = 'none'; wrap.style.display = 'block'; }
  el.replaceWith(wrap); wrap.append(el);
  Object.assign(el.style, { position: 'absolute', left: 0, top: 0, margin: 0 });
  let letter = null;
  if (el.dataset.letter) {
    const strut = () => mk('i', 'display:inline-block;width:0;height:0');
    const s = strut(); wrap.before(s); const line = c.rect(s).y; s.remove();
    letter = mk('span', 'position:absolute;left:-60px;right:-60px;top:0;text-align:center;opacity:0;line-height:1;pointer-events:none;letter-spacing:0');
    letter.setAttribute('aria-hidden', 'true');
    letter.textContent = el.dataset.letter; const s2 = strut(); letter.append(s2); wrap.prepend(letter);
    letter.style.top = line - c.rect(s2).y + 'px'; s2.remove();
  }
  return { wrap, letter };
}

// His idea, 23 Dec: a band changes colour after you leave it, in the direction you left. fade sends it home again.
function wake(c, fade, once) {
  const GREEN = ['#077938', '#f2f1f8'], BLACK = ['#040405', '#f2f1f8'];
  const SETS = once ? [null, [BLACK, BLACK]] : [null, [['#dfec90', '#040405'], ['#9090f7', '#040405']], [['#01f76c', '#040405'], ['#301687', '#f2f1f8']]];
  const rows = bands(c).map(b => { const r = c.rect(b.entry), s = b.entry.style; return { ...b, top: r.y, bot: r.y + r.h, home: [s.background, s.color], set: 0, wipes: [], due: 0, dir: 1 }; });
  const dye = (el, [bg, ink]) => { el.style.background = bg; el.style.color = ink; el.querySelector('.lab').style.borderBottomColor = ink; el.querySelector('.vr').style.background = ink; };
  if (once) for (const r of rows) { r.home = GREEN; dye(r.entry, GREEN); }
  const paint = (r, set, dir, delay) => {
    r.set = set; const col = set ? SETS[set][r.i % 2] : r.home; if (c.reduce) { dye(r.entry, col); return; }
    const el = r.entry.cloneNode(true); el.querySelectorAll('.coat').forEach(x => x.remove()); el.setAttribute('aria-hidden', 'true'); el.classList.add('coat');
    el.style.cssText = 'position:absolute;inset:0;pointer-events:none;will-change:clip-path;clip-path:inset(0 0 100% 0)'; dye(el, col); r.entry.append(el); r.wipes.push({ el, col, dir, t: -delay });
  };
  const leave = (r, dir, delay) => { if (once && r.set) return; r.dir = dir; if (!fade) paint(r, (r.set + 1) % SETS.length, dir, delay); else { if (!r.set) paint(r, 1, dir, delay); r.due = 0.95 + delay; } };
  // The cursor is kept in screen pixels, so scrolling under a still cursor counts as leaving a band too.
  let at = null, was = null, last = 0;
  if (!c.touch) { c.on(c.root, 'pointermove', e => { at = e; }); c.on(c.root, 'pointerleave', e => { at = null; const y = c.at(e).y; last = y > was ? 1 : y < was ? -1 : last; }); }
  c.loop(dt => {
    const v = c.view(), y = c.touch ? (v.line - c.top()) : at ? c.at(at).y : null;
    if (y == null) { if (was != null) { const r = rows.find(r => was >= r.top && was < r.bot); if (r) leave(r, last || 1, 0); was = null; } }
    else {
      if (was != null && y !== was) {
        last = y > was ? 1 : -1; let n = 0;
        // A fast move can jump several bands in one frame. Each one still gets its turn, in order.
        for (const r of last > 0 ? rows : [...rows].reverse()) { const gone = last > 0 ? was < r.bot && y >= r.bot : was >= r.top && y < r.top; if (gone) leave(r, last, n++ * 0.045); }
      }
      was = y;
    }
    for (const r of rows) {
      const on = was != null && was >= r.top && was < r.bot;
      if (r.due && !on && (r.due -= dt) <= 0) { r.due = 0; paint(r, 0, r.dir, 0); }
      for (const w of r.wipes) { w.t += dt; const left = 100 * (1 - out(w.t / 0.5)); w.el.style.clipPath = w.dir > 0 ? `inset(0 0 ${left}% 0)` : `inset(${left}% 0 0 0)`; }
      while (r.wipes.length && r.wipes[0].t >= 0.5) { const w = r.wipes.shift(); dye(r.entry, w.col); w.el.remove(); }
    }
  });
}

const MOVES = {
  '51D': c => wake(c, false),
  '51E': c => wake(c, true),
  // His second note, 23 Dec: green first, black once you have left, and it stays black.
  '51G': c => wake(c, false, true),
  // F and G in one, his yes on 23 Dec. The cutouts go first, so the pink bars are gone before the bands are copied.
  '51H'(c) { MOVES['51F'](c); wake(c, false, true); },

  // 21st: Marquee. The looping track, with the pictures on it and the words held still.
  '51A'(c) {
    if (c.reduce) return;
    const S = 1120, n = Math.ceil((c.W + 700) / S) + 1;
    const rows = bands(c).map(b => {
      const left = c.rect(b.band.children[0]).x, v = (118 + mod(b.i * 37, 60)) * b.dir;
      b.band.querySelectorAll('.tile').forEach(t => t.remove());
      b.word.style.marginLeft = b.x + 'px';
      const tiles = Array.from({ length: n }, () => {
        const t = mk('span', 'position:absolute;left:0;bottom:0;width:600px;margin:0;overflow:hidden;will-change:transform', 'tile');
        const w = b.word.cloneNode(true); w.setAttribute('aria-hidden', 'true');
        w.style.cssText = 'position:absolute;left:0;bottom:0;margin:0 0 -0.07em;color:#040405;will-change:transform';
        t.append(w); b.band.append(t); return { t, w };
      });
      return { ...b, tiles, v, off: b.leftTile ? left + 250 : b.x + b.w + 24 };
    });
    c.loop((dt, t) => {
      for (const r of rows) r.tiles.forEach((o, j) => {
        const x = mod(r.off + r.v * t + j * S + 640, n * S) - 640;
        o.t.style.transform = `translate3d(${x}px,0,0)`; o.w.style.transform = `translate3d(${r.x - x}px,0,0)`;
      });
    });
  },

  // 21st: Marquee again, with his things as magazine cutouts. They pass in front, so a picture stands in for letters.
  '51F'(c) {
    const SETS = [['box', 'chrome-shades', 'cat-a'], ['boots', 'lion', 'can'], ['scoop', 'spring', 'thorn-shades'], ['chrome-shades', 'flower', 'mic'], ['cat-b', 'cap', 'cat-a'], ['can', 'choker', 'box'], ['mic', 'cat-b', 'boots'], ['flower', 'inkblot', 'chrome-shades'], ['spring', 'thorn-shades', 'lion'], ['choker', 'mic', 'scoop'], ['inkblot', 'boots', 'cap']];
    const lay = mk('div', 'position:absolute;inset:0;pointer-events:none;z-index:1'); lay.setAttribute('aria-hidden', 'true');
    const K = 0.41, rows = bands(c).map(b => {
      const r = c.rect(b.band), y = r.y + r.h / 2, names = SETS[b.i];
      b.band.querySelectorAll('.tile').forEach(t => t.remove()); b.word.style.marginLeft = b.x + 'px';
      const pics = names.map((n, j) => { const im = CUTS[n], el = new Image(); el.src = im.src; el.alt = ''; const w = im.w * K, h = im.h * K; el.style.cssText = `position:absolute;left:0;top:${y - h / 2}px;width:${w}px;height:${h}px;max-width:none;will-change:transform`; lay.append(el); return { el, w, a: (mod(b.i * 5 + j * 7, 13) - 6) * 1.7 }; });
      // Start in the wider gap beside the word, which is also where they rest with less motion on.
      const right = c.W - b.x - b.w, gap = right > b.x ? b.x + b.w + Math.max(right / 2, pics[0].w * 0.45) : Math.min(b.x / 2, b.x - pics[0].w * 0.45);
      return { pics, gap, v: (74 + mod(b.i * 37, 52)) * b.dir };
    });
    const obj = c.root.querySelector('.obj'); obj.style.zIndex = 2; obj.before(lay);
    const put = (p, x) => { p.el.style.transform = `translate3d(${(x - p.w / 2).toFixed(2)}px,0,0) rotate(${p.a}deg)`; };
    if (c.reduce) { for (const r of rows) r.pics.forEach((p, j) => { if (j) p.el.remove(); else put(p, r.gap); }); return; }
    const L = c.W * 1.95;
    c.loop((dt, t) => { for (const r of rows) r.pics.forEach((p, j) => put(p, mod(r.gap + r.v * t + j * L / 3 + 180, L) - 180)); });
  },

  // 21st: Scroll Velocity Text. Its scroll speed reading, used to push each band off its mark and let it come home.
  '51B'(c) {
    if (c.reduce) return;
    const rows = bands(c).map(b => {
      const trk = mk('div', 'position:relative;display:flex;align-items:flex-end;flex:none;height:100%;will-change:transform;transform-origin:0 100%');
      trk.append(...b.band.childNodes); b.band.append(trk);
      if (!b.leftTile) trk.prepend(mk('span', 'position:absolute;left:-624px;bottom:0;width:600px', 'tile'));
      if (!b.rightTile) trk.append(mk('span', `width:600px;margin-left:${Math.max(24, c.W - b.x - b.w + 4)}px`, 'tile'));
      return { trk, dir: b.dir, s: { p: 0, v: 0 }, k: 60 + mod(b.i * 29, 50) };
    });
    let last = c.top(), v = 0;
    c.loop(dt => {
      const now = c.top(), raw = (last - now) / Math.max(dt, 0.001); last = now;
      v += (clamp(raw, -4000, 4000) - v) * (1 - Math.exp(-dt * 14));
      for (const r of rows) {
        spring(r.s, r.dir * clamp(v * 0.26, -420, 420), r.k, 2 * Math.sqrt(r.k), dt);
        const lean = clamp(r.s.p * 0.03, -10, 10);
        r.trk.style.transform = Math.abs(r.s.p) < 0.1 ? 'none' : `translate3d(${r.s.p}px,0,0) skewX(${-lean}deg)`;
      }
    });
  },

  // 21st: Infinite Drag + Scroll Gallery. Drag with momentum on a track that wraps.
  '51C'(c) {
    const col = n => n === 0 || n === 1 ? '#f47f97' : PAL[mod(n < 0 ? n : n - 1, PAL.length)];
    const rows = bands(c).map(b => {
      const gapL = b.leftTile ? 24 : b.x + 24, gapR = b.rightTile ? 24 : Math.max(24, c.W - b.x - b.w + 4), P = b.w + gapR + 600 + gapL;
      b.band.replaceChildren();
      const trk = mk('div', 'position:absolute;inset:0;will-change:transform');
      const items = [-2, -1, 0, 1, 2].map(j => {
        const g = mk('div', 'position:absolute;left:0;top:0;height:100%'), t = mk('span', `position:absolute;left:${b.x - gapL - 600}px;bottom:0;width:600px;margin:0`, 'tile'), w = b.word.cloneNode(true);
        w.style.cssText = `position:absolute;left:${b.x}px;bottom:0;margin:0 0 -0.07em`; if (j) w.setAttribute('aria-hidden', 'true');
        g.append(t, w); trk.append(g); return { g, t, n: null };
      });
      b.band.append(trk);
      const r = { ...b, P, x: 0, go: null, drag: null };
      r.paint = () => {
        const home = Math.round(-r.x / P);
        trk.style.transform = `translate3d(${r.x + home * P}px,0,0)`;
        items.forEach((o, j) => { const n = home + j - 2; if (o.n !== n) { o.n = n; o.t.style.background = col(n); o.g.style.transform = `translateX(${(j - 2) * P}px)`; } });
      };
      const kick = () => {
        const from = r.go ? r.go.to : Math.round(r.x / P) * P, to = from + b.dir * P;
        if (c.reduce) { r.x = to; r.paint(); return; }
        r.go = { kind: 'ease', from: r.x, to, t: 0, d: 1.35 };
      };
      const el = b.entry; el.style.cursor = 'grab'; el.style.touchAction = 'pan-y';
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Spin ' + b.word.textContent);
      c.on(el, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kick(); } });
      c.on(el, 'pointerdown', e => { if (e.button) return; r.drag = { id: e.pointerId, x0: e.clientX, from: r.x, moved: false, log: [[performance.now(), r.x]] }; r.go = null; });
      c.on(window, 'pointermove', e => {
        const d = r.drag; if (!d || d.id !== e.pointerId) return;
        const dx = (e.clientX - d.x0) / c.k();
        if (!d.moved && Math.abs(e.clientX - d.x0) < 5) return;
        if (!d.moved) { d.moved = true; el.style.cursor = 'grabbing'; try { el.setPointerCapture(e.pointerId); } catch {} }
        r.x = d.from + dx; d.log.push([performance.now(), r.x]); if (d.log.length > 6) d.log.shift(); r.paint();
      });
      const up = e => {
        const d = r.drag; if (!d || d.id !== e.pointerId) return; r.drag = null; el.style.cursor = 'grab';
        const rest = Math.round(r.x / P) * P;
        if (!d.moved) { if (e.type === 'pointerup') kick(); else r.go = { kind: 'ease', from: r.x, to: rest, t: 0, d: 0.4 }; return; }
        const a = d.log[0], z = d.log[d.log.length - 1], v = performance.now() - z[0] > 90 ? 0 : (z[1] - a[1]) / Math.max(0.016, (z[0] - a[0]) / 1000);
        let to = Math.round((r.x + v * 0.55) / P) * P;
        if (c.reduce) { r.x = to; r.paint(); return; }
        // Glide out at the speed of the throw and land with the word back on its mark.
        const tau = Math.abs(v) > 200 && Math.sign(to - r.x) === Math.sign(v) ? clamp((to - r.x) / v, 0.16, 0.62) : 0.18;
        r.go = { kind: 'glide', from: r.x, to, t: 0, tau };
      };
      c.on(window, 'pointerup', up); c.on(window, 'pointercancel', up);
      r.paint(); return r;
    });
    c.loop(dt => {
      for (const r of rows) {
        const g = r.go; if (!g) continue; g.t += dt;
        if (g.kind === 'ease') { r.x = mix(g.from, g.to, sine(g.t / g.d)); if (g.t >= g.d) { r.x = g.to; r.go = null; } }
        else { r.x = g.to + (g.from - g.to) * Math.exp(-g.t / g.tau); if (Math.abs(r.x - g.to) < 0.4) { r.x = g.to; r.go = null; } }
        r.paint();
      }
    });
  },

  // 21st: Flap Board. Letters fold over in halves until they reach the right one.
  '52bA'(c) {
    if (c.reduce) return;
    const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', cv = document.createElement('canvas').getContext('2d'); cv.font = '500 116px Satoshi';
    const wide = {}; for (const a of ABC) wide[a] = cv.measureText(a).width;
    const greys = ['#2a2a2f', '#38383d', '#1f1f24'];
    const rows = [...c.root.querySelectorAll('.row')].map((row, i) => {
      const nm = row.querySelector('.nm'), text = nm.textContent.toUpperCase(), R = c.rect(nm), node = nm.firstChild, y = R.y + R.h / 2;
      const cells = [...text].map((ch, j) => {
        if (ch === ' ' || ch === '-') return null;
        const g = document.createRange(); g.setStart(node, j); g.setEnd(node, j + 1); const q = c.box(g.getBoundingClientRect());
        return { ch, j, x: q.x - R.x, w: q.w };
      }).filter(Boolean);
      nm.style.opacity = 0;
      return { row, nm, cells, y, seen: false, run: null, ph: row.querySelector('.ph'), tone: i };
    });
    const start = (r, first, delay) => {
      const lay = mk('span', 'position:absolute;inset:0;display:block'); lay.setAttribute('aria-hidden', 'true');
      const H = 116, half = H / 2, glyph = 'position:absolute;left:0;width:100%;text-align:center;letter-spacing:0;line-height:116px;height:116px;display:block;';
      const parts = r.cells.map((l, q) => {
        const near = [...ABC].filter(a => Math.abs(wide[a] - wide[l.ch]) < 14 && a !== l.ch), n = 5 + mod(q * 7 + r.tone * 3, 6);
        const seq = [first ? '' : l.ch]; for (let z = 1; z < n; z++) seq.push(near.length ? near[mod(q * 5 + z * 3 + r.tone, near.length)] : l.ch); seq.push(l.ch);
        const cell = mk('span', `position:absolute;left:${l.x}px;top:0;width:${l.w + 5}px;height:${H}px`);
        const mkHalf = (bot, bg) => { const h = mk('span', `position:absolute;left:0;right:0;top:${bot ? half : 0}px;height:${half}px;overflow:hidden;${bg ? 'background:#040405;' : ''}transform-origin:50% ${bot ? 0 : 100}%`); h.append(mk('span', glyph + `top:${bot ? -half : 0}px`)); cell.append(h); return h; };
        const p = { cell, seq, t0: q * 0.034, top: mkHalf(0), bot: mkHalf(1), ft: mkHalf(0, 1), fb: mkHalf(1, 1), step: -1 };
        lay.append(cell); return p;
      });
      if (r.run) r.run.lay.remove();
      r.nm.style.opacity = 1; r.nm.style.color = 'transparent'; lay.style.color = '#f2f1f8'; r.nm.append(lay);
      r.run = { lay, parts, t: -(delay || 0), flip: false }; r.seen = true;
    };
    const say = (h, x) => { if (h.firstChild.textContent !== x) h.firstChild.textContent = x; };
    const D = 0.072; let wait = 0, turn = 0;
    c.loop(dt => {
      const v = c.view(); let busy = false, d = 0;
      for (const r of rows) if (!r.seen && inView(v, r.y)) { start(r, true, d); d += 0.16; }
      for (const r of rows) {
        const u = r.run; if (!u) continue; busy = true; u.t += dt; let done = true;
        const pt = clamp(u.t / 0.5, 0, 1); r.ph.style.transform = `scaleY(${Math.abs(1 - 2 * sine(pt)).toFixed(3)})`;
        if (pt > 0.5 && !u.flip) { u.flip = true; r.ph.style.background = greys[mod(++r.tone, 3)]; }
        for (const p of u.parts) {
          const q = (u.t - p.t0) / D, i = clamp(Math.floor(q), 0, p.seq.length - 2), f = clamp(q - i, 0, 1), cur = p.seq[i], next = p.seq[i + 1];
          if (q < p.seq.length - 1) done = false;
          say(p.top, next); say(p.bot, f >= 1 ? next : cur);
          if (f < 0.5) { say(p.ft, cur); p.ft.style.visibility = 'visible'; p.fb.style.visibility = 'hidden'; p.ft.style.transform = `perspective(500px) rotateX(${-90 * Math.pow(f * 2, 2)}deg)`; }
          else { say(p.fb, next); p.ft.style.visibility = 'hidden'; p.fb.style.visibility = f >= 1 ? 'hidden' : 'visible'; p.fb.style.transform = `perspective(500px) rotateX(${90 * (1 - out(f * 2 - 1))}deg)`; }
        }
        if (done && pt >= 1) { u.lay.remove(); r.nm.style.color = ''; r.ph.style.transform = ''; r.run = null; }
      }
      if (busy) { wait = 0; return; }
      wait += dt;
      if (wait > 1.6) { const on = rows.filter(r => inView(v, r.y)); if (on.length) start(on[mod(turn++, on.length)], false); wait = 0; }
    });
  },

  // 21st: Lens reveal. A hard edged circle that shows a second layer, here the light board 52 underneath.
  '52bB'(c) {
    const lay = c.copy('b52'); lay.setAttribute('aria-hidden', 'true');
    lay.style.cssText += ';position:absolute;left:0;top:0;pointer-events:none;will-change:clip-path;z-index:3';
    c.root.append(lay);
    const R = c.phone ? 230 : 215, x = { p: c.W / 2, v: 0 }, y = { p: 0, v: 0 }, r = { p: R * 0.75, v: 0 }; let at = null, first = true;
    c.follow(p => { at = p; });
    c.loop(dt => {
      const v = c.view(), tx = at ? at.x : c.W / 2, ty = at ? at.y : v.top + Math.min(v.h, c.root.offsetHeight) * 0.42;
      if (first || c.reduce) { x.p = tx; y.p = ty; r.p = R; first = false; }
      else { const k = at ? 420 : 60, d = 2 * Math.sqrt(k); spring(x, tx, k, d, dt); spring(y, ty, k, d, dt); spring(r, at ? R * 1.12 : R, 180, 27, dt); }
      lay.style.clipPath = `circle(${r.p.toFixed(1)}px at ${x.p.toFixed(1)}px ${y.p.toFixed(1)}px)`;
    });
  },

  // 21st: Row Expand. One row opens in place; the picture travels out of its cell and fills the space.
  '52bC'(c) {
    c.root.style.height = 'auto'; const big = c.phone ? 560 : 520; let open = null;
    const rows = [...c.root.querySelectorAll('.row')].map((row, i) => {
      const ph = row.querySelector('.ph'), a = c.rect(ph), b = c.rect(row), H = b.h, from = { x: a.x - b.x, y: a.y - b.y, w: a.w, h: a.h };
      const hold = mk('span', `display:block;flex:none;width:${a.w}px;height:${a.h}px`); ph.replaceWith(hold);
      row.style.position = 'relative'; row.append(ph); row.style.alignItems = 'flex-start'; row.style.alignContent = 'flex-start';
      for (const k of row.children) if (k !== ph && !c.phone) k.style.height = H - 1 + 'px';
      const plus = mk('span', 'position:absolute;left:14px;bottom:14px;width:26px;height:26px;pointer-events:none'); plus.innerHTML = '<i style="position:absolute;left:0;top:12px;width:26px;height:2px;background:#f2f1f8"></i><i style="position:absolute;left:12px;top:0;width:2px;height:26px;background:#f2f1f8"></i>';
      if (c.phone) plus.style.transform = 'scale(1.6)', plus.style.left = plus.style.bottom = '26px';
      ph.append(plus); ph.style.position = 'absolute'; ph.style.transition = 'background .15s';
      const r = { row, ph, plus, H, from, s: { p: 0, v: 0 }, to: 0 };
      r.paint = () => {
        const p = r.s.p; row.style.height = H + big * p + 'px';
        ph.style.left = mix(from.x, 16, p) + 'px'; ph.style.top = mix(from.y, H, p) + 'px'; ph.style.width = mix(from.w, c.W - 32, p) + 'px'; ph.style.height = mix(from.h, big - 16, p) + 'px';
        plus.style.rotate = 45 * p + 'deg';
      };
      const nm = row.querySelector('.nm').textContent;
      row.style.cursor = 'pointer'; row.tabIndex = 0; row.setAttribute('role', 'button'); row.setAttribute('aria-expanded', 'false'); row.setAttribute('aria-label', nm + ', open the picture');
      const flip = () => { const was = open; if (was) { was.to = 0; was.row.setAttribute('aria-expanded', 'false'); } open = was === r ? null : r; if (open) { r.to = 1; row.setAttribute('aria-expanded', 'true'); } };
      c.on(row, 'click', flip); c.on(row, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      if (!c.touch) { c.on(row, 'pointerenter', () => { ph.style.background = '#46464c'; }); c.on(row, 'pointerleave', () => { ph.style.background = ''; }); }
      r.paint(); return r;
    });
    c.loop(dt => { for (const r of rows) { if (r.s.p === r.to && !r.s.v) continue; if (c.reduce) { r.s.p = r.to; r.s.v = 0; } else { spring(r.s, r.to, 130, 22.8, dt); if (Math.abs(r.s.p - r.to) < 0.0008 && Math.abs(r.s.v) < 0.01) { r.s.p = r.to; r.s.v = 0; } } r.paint(); } });
  },

  // 21st: Reorder items. Things swap seats on a timer; here two pictures cross over the lines.
  '58A'(c) {
    if (c.reduce) return;
    const SX = 0.78, els = [...c.root.querySelectorAll('.blk .ob, .blk .x')];
    const slots = els.map(e => { const r = c.rect(e); return { x: r.x + r.w / 2, y: r.y + r.h / 2, w: e.offsetWidth, h: e.offsetHeight }; });
    const obs = els.map((el, i) => ({ el, i, slot: i, line: el.closest('.l'), x: slots[i].x, y: slots[i].y, s: 1 }));
    const put = o => { const h = slots[o.i]; o.el.style.translate = `${(o.x - h.x) / SX}px ${o.y - h.y}px`; o.el.style.scale = o.s; };
    const fit = (o, q) => { const a = slots[o.i], b = slots[q]; return Math.sqrt((b.w * b.h) / (a.w * a.h)); };
    let go = null, wait = 0.7, turn = 0;
    c.loop(dt => {
      if (!go) {
        if ((wait -= dt) > 0) return;
        const v = c.view(), on = obs.filter(o => inView({ top: v.top + 60, h: v.h - 120 }, slots[o.slot].y)).sort((a, b) => slots[a.slot].y - slots[b.slot].y);
        if (on.length < 2) { wait = 0.3; return; }
        const i = mod(turn * 2 + 1, on.length), a = on[i], b = on[mod(i + 1 + (turn % 2), on.length)]; turn++;
        if (a === b) { wait = 0.1; return; }
        go = { t: 0, a: { o: a, from: { ...slots[a.slot] }, to: b.slot, s0: a.s, s1: fit(a, b.slot), side: 1 }, b: { o: b, from: { ...slots[b.slot] }, to: a.slot, s0: b.s, s1: fit(b, a.slot), side: -1 } };
        for (const m of [go.a, go.b]) m.o.line.style.zIndex = 3;
      }
      go.t += dt / 1.15; const p = sine(go.t);
      for (const m of [go.a, go.b]) {
        const z = slots[m.to], dx = z.x - m.from.x, dy = z.y - m.from.y, L = Math.hypot(dx, dy) || 1, arc = Math.sin(Math.PI * p) * Math.min(150, L * 0.35) * m.side;
        m.o.x = mix(m.from.x, z.x, p) - (dy / L) * arc; m.o.y = mix(m.from.y, z.y, p) + (dx / L) * arc; m.o.s = mix(m.s0, m.s1, p); put(m.o);
      }
      if (go.t >= 1) { for (const m of [go.a, go.b]) { m.o.slot = m.to; m.o.line.style.zIndex = ''; } go = null; wait = 0.75; }
    });
  },

  // 21st: Mouse Following Eyes. The angle to the cursor, given to every picture.
  '58B'(c) {
    const els = [...c.root.querySelectorAll('.blk .ob, .blk .x, .birds')].map(el => {
      const r = c.rect(el), bg = el.style.background || '', o = { el, x: r.x + r.w / 2, y: r.y + r.h / 2, a: { p: 0, v: 0 }, u: { p: 0, v: 0 } };
      if (!el.style.transform) el.style.transformOrigin = '50% 100%';
      if (el.dataset.letter === 'a' && bg.includes('55%')) o.eye = 1;
      if (el.dataset.letter === 'o') o.eye = 2;
      return o;
    });
    let at = null; c.follow(p => { at = p; });
    c.loop((dt, t) => {
      const v = c.view(), tx = at ? at.x : c.W / 2, ty = at ? at.y : v.top + v.h / 2;
      for (const o of els) {
        if (o.y < v.top - 250 || o.y > v.top + v.h + 250) continue;
        const dx = tx - o.x, dy = ty - o.y, near = 1 / (1 + Math.hypot(dx, dy) / 900);
        const idle = c.reduce || (!at && !c.touch), lean = idle ? 0 : clamp(dx / 260, -1, 1) * 30 * near, rise = idle ? 0 : clamp(-dy / 420, -1, 1) * 0.16 * near;
        spring(o.a, lean, 150, 17, dt); spring(o.u, rise, 150, 17, dt);
        o.el.style.rotate = o.a.p.toFixed(2) + 'deg'; o.el.style.scale = `1 ${(1 + o.u.p).toFixed(4)}`;
        if (o.eye) {
          const L = Math.hypot(dx, dy) || 1, q = Math.min(1, L / 160), ex = (dx / L) * q, ey = (dy / L) * q;
          o.el.style.background = o.eye === 1 ? `radial-gradient(circle at ${50 + ex * 17}% ${55 + ey * 14}%, #040405 0 12%, #dfec90 13% 34%, transparent 35%), radial-gradient(circle at 50% 55%, #f2f1f8 0 52%, transparent 53%), #9090f7`
            : `radial-gradient(circle at ${50 + ex * 27}% ${50 + ey * 27}%, #f2f1f8 0 10%, #01f76c 11%)`;
        }
      }
    });
  },

  // 21st: Spring Element. A draggable thing tied to its place by a drawn spring.
  '58C'(c) {
    const SX = 0.78, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:4');
    const coil = (x1, y1, x2, y2) => {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 12) return '';
      const n = 9, ux = dx / L, uy = dy / L, d = L / n, amp = clamp(34 - L * 0.045, 9, 30); let s = `M${x1} ${y1}`;
      for (let i = 0; i < n; i++) { const a = i * d, m = a + d / 2, e = a + d, P = (l, o) => `${(x1 + ux * l - uy * o).toFixed(1)} ${(y1 + uy * l + ux * o).toFixed(1)}`; s += `C${P(a + d * 0.6, 0)} ${P(m + 9, amp)} ${P(m, amp)}C${P(m - 9, amp)} ${P(e - d * 0.6, 0)} ${P(e, 0)}`; }
      return s;
    };
    const obs = [...c.root.querySelectorAll('.blk .ob, .blk .x')].map(el => {
      const line = el.closest('.l'), { wrap, letter } = under(c, el), r = c.rect(wrap);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('fill', 'none'); path.setAttribute('stroke', '#f2f1f8'); path.setAttribute('stroke-width', c.phone ? 5 : 3); path.setAttribute('stroke-linecap', 'round'); svg.append(path);
      const o = { el, line, letter, path, cx: r.x + r.w / 2, cy: r.y + r.h / 2, x: { p: 0, v: 0 }, y: { p: 0, v: 0 }, drag: null, hop: 0, live: false, size: Math.min(r.w, r.h) };
      el.style.cursor = 'grab'; el.style.touchAction = 'none';
      if (letter) { el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Lift the picture to show the letter ' + el.dataset.letter); c.on(el, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.hop = 1.1; o.live = true; } }); }
      c.on(el, 'pointerdown', e => { if (e.button) return; e.preventDefault(); o.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, bx: o.x.p, by: o.y.p, tx: o.x.p, ty: o.y.p, moved: false }; o.live = true; o.hop = 0; el.style.cursor = 'grabbing'; try { el.setPointerCapture(e.pointerId); } catch {} });
      c.on(el, 'pointermove', e => { const d = o.drag; if (!d || d.id !== e.pointerId) return; const mx = (e.clientX - d.x0) / c.k(), my = (e.clientY - d.y0) / c.k(); if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 5) d.moved = true; d.tx = d.bx + mx; d.ty = d.by + my; });
      const up = e => { const d = o.drag; if (!d || d.id !== e.pointerId) return; o.drag = null; el.style.cursor = 'grab'; if (!d.moved && e.type === 'pointerup') o.hop = 1.1; };
      c.on(el, 'pointerup', up); c.on(el, 'pointercancel', up);
      return o;
    });
    c.root.append(svg);
    c.loop(dt => {
      for (const o of obs) {
        if (!o.live) continue;
        if (o.drag) { const d = o.drag; o.x.v = (d.tx - o.x.p) / Math.max(dt, 0.008); o.y.v = (d.ty - o.y.p) / Math.max(dt, 0.008); o.x.p = d.tx; o.y.p = d.ty; }
        else {
          if (o.hop > 0) o.hop -= dt; const ty = o.hop > 0 ? -o.size * 1.15 : 0;
          if (c.reduce) { o.x.p = 0; o.y.p = ty; o.x.v = o.y.v = 0; }
          else { o.x.v = clamp(o.x.v, -5000, 5000); o.y.v = clamp(o.y.v, -5000, 5000); spring(o.x, 0, 200, 13, dt); spring(o.y, ty, 200, 13, dt); }
          if (!ty && Math.hypot(o.x.p, o.y.p) < 0.3 && Math.hypot(o.x.v, o.y.v) < 4) { o.x.p = o.y.p = o.x.v = o.y.v = 0; o.live = false; }
        }
        const far = Math.hypot(o.x.p, o.y.p);
        o.el.style.translate = `${o.x.p / SX}px ${o.y.p}px`; o.line.style.zIndex = o.live ? 3 : '';
        if (o.letter) o.letter.style.opacity = clamp((far / o.size - 0.12) * 4, 0, 1);
        o.path.setAttribute('d', far > 30 ? coil(o.cx, o.cy, o.cx + o.x.p, o.cy + o.y.p) : '');
      }
    });
  },

  // 21st: Path morphing. One outline turning into the next, hold, repeat.
  '58.5A'(c) {
    if (c.reduce) return;
    const arc = (cx, cy, r, a0, a1) => Array.from({ length: 25 }, (_, i) => { const a = mix(a0, a1, i / 24); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }), Q = Math.PI / 2;
    const rr = (w, h, r) => { const f = Math.min(1, w / Math.max(1, r[0] + r[1]), h / Math.max(1, r[1] + r[2]), w / Math.max(1, r[2] + r[3]), h / Math.max(1, r[3] + r[0])); r = r.map(x => x * f); return [...arc(r[0], r[0], r[0], -2 * Q, -Q), ...arc(w - r[1], r[1], r[1], -Q, 0), ...arc(w - r[2], h - r[2], r[2], 0, Q), ...arc(r[3], h - r[3], r[3], Q, 2 * Q)]; };
    const F = 9999, shape = {
      oval: (w, h) => Array.from({ length: 96 }, (_, i) => { const a = i / 96 * 4 * Q; return [w / 2 + Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2]; }),
      tri: (w, h) => [[w / 2, 0], [w, h], [0, h]], box: (w, h) => [[0, 0], [w, 0], [w, h], [0, h]], gem: (w, h) => [[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]],
      arch: (w, h) => rr(w, h, [F, F, 0, 0]), pill: (w, h) => rr(w, h, [F, F, F, F]), side: (w, h) => rr(w, h, [0, F, F, 0]), soft: (w, h) => { const r = Math.min(w, h) * 0.3; return rr(w, h, [r, r, r, r]); }, bowl: (w, h) => rr(w, h, [0, 0, F, F]), leaf: (w, h) => rr(w, h, [F, 0, F, 0])
    };
    // Every outline is read from the centre at the same angles, so any one can turn into any other.
    const ring = (poly, w, h, angs) => angs.map(a => { const dx = Math.cos(a), dy = Math.sin(a); let best = 0; for (let i = 0; i < poly.length; i++) { const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length], ax = x1 - w / 2, ay = y1 - h / 2, ex = x2 - x1, ey = y2 - y1, det = dx * ey - dy * ex; if (Math.abs(det) < 1e-9) continue; const t = (ax * ey - ay * ex) / det, s = (ax * dy - ay * dx) / det; if (t > best && s >= -1e-6 && s <= 1.000001) best = t; } return best; });
    const SEQ = { o: ['oval', 'soft', 'gem', 'pill'], a: ['tri', 'arch', 'tri', 'soft'], e: ['oval', 'arch', 'box', 'tri', 'pill', 'leaf', 'bowl', 'gem'], two: ['side', 'arch', 'oval', 'leaf', 'tri', 'soft'] };
    const items = [...c.root.querySelectorAll('.e,.x,.two')].map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight, st = el.getAttribute('style'), r = c.rect(el), kind = el.classList.contains('two') ? 'two' : el.dataset.letter || 'e';
      const now = st.includes('polygon') ? 'tri' : st.includes('50%') ? 'oval' : st.includes('0 999px') ? 'side' : st.includes('0 0') ? 'arch' : st.includes('999px') ? 'pill' : 'box';
      const base = Math.atan2(h, w), angs = [...Array.from({ length: 72 }, (_, q) => q / 72 * 4 * Q), base, 2 * Q - base, 2 * Q + base, 4 * Q - base].sort((a, b) => a - b);
      let seq = SEQ[kind]; const at = seq.indexOf(now); seq = at < 0 ? [now, ...seq] : [...seq.slice(at), ...seq.slice(0, at)];
      return { el, w, h, angs, y: r.y, rings: seq.map(s => ring(shape[s](w, h), w, h, angs)), i, last: '' };
    });
    const hold = 0.85, go = 0.95;
    c.loop((dt, t) => {
      const v = c.view();
      for (const o of items) {
        if (o.y > v.top + v.h + 100 || o.y + o.h < v.top - 100) continue;
        const q = Math.max(0, (t - 0.5 - o.y / 1500) / (hold + go)), n = Math.floor(q), p = sine((q - n) * (hold + go) / go), a = o.rings[n % o.rings.length], b = o.rings[(n + 1) % o.rings.length], key = q ? n + ':' + p.toFixed(3) : '0';
        if (key === o.last) continue; o.last = key;
        o.el.style.borderRadius = 0;
        o.el.style.clipPath = 'polygon(' + o.angs.map((g, i) => { const m = mix(a[i], b[i], p); return `${(o.w / 2 + Math.cos(g) * m).toFixed(1)}px ${(o.h / 2 + Math.sin(g) * m).toFixed(1)}px`; }).join(',') + ')';
      }
    });
  },

  // 21st: Scroll Image Reveal, the circle one. A shape opens with the scroll until it fills the frame.
  '58.5B'(c) {
    if (c.reduce) return;
    c.root.style.isolation = 'isolate'; const H = c.root.offsetHeight, inks = ['#f2f1f8', '#040405', '#f2f1f8'];
    const items = [...c.root.querySelectorAll('.two')].map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight, x = el.offsetLeft, y = el.offsetTop, lay = mk('span', `position:absolute;inset:0;background:${inks[i]};will-change:clip-path`, 'grow');
      const m = Math.min(w, h), rad = i === 0 ? s => `0 ${m / 2 * s}px ${m / 2 * s}px 0` : i === 1 ? s => `${w / 2 * s}px ${w / 2 * s}px 0 0` : s => `${w / 2 * s}px / ${h / 2 * s}px`;
      const need = Math.max(...[[0, 0], [c.W, 0], [0, H], [c.W, H]].map(([a, b]) => Math.max(Math.abs(a - x - w / 2) / (w / 2), Math.abs(b - y - h / 2) / (h / 2)))) * 1.75;
      el.replaceWith(lay); return { lay, x, y, w, h, rad, need, i, el };
    });
    // The words are drawn as the opposite of whatever is behind them, so they stay readable at every edge.
    c.root.querySelectorAll('.r').forEach(r => { r.style.mixBlendMode = 'difference'; r.style.zIndex = 2; });
    const hex = [[56, 56, 61], [242, 241, 248], [4, 4, 5]];
    c.loop(() => {
      const q = c.progress(H);
      for (const o of items) {
        const p = clamp((q - 0.03 - o.i * 0.335) / 0.27, 0, 1), s = 1 + (o.need - 1) * Math.pow(p, 2.4), cx = o.x + o.w / 2, cy = o.y + o.h / 2, a = hex[0], b = hex[o.i === 1 ? 2 : 1], m = clamp(p * 5, 0, 1);
        // Before its turn a shape has to show against the ground the last one left behind.
        const rest = o.i === 1 ? [200, 199, 206] : a, prev = o.i === 0 ? 1 : clamp((q - 0.03 - (o.i - 1) * 0.335) / 0.27, 0, 1), base = a.map((z, j) => mix(z, rest[j], clamp(prev * 3 - 2, 0, 1)));
        o.lay.style.background = `rgb(${base.map((z, j) => Math.round(mix(z, b[j], m)))})`;
        o.lay.style.clipPath = `inset(${cy - o.h / 2 * s}px ${c.W - cx - o.w / 2 * s}px ${H - cy - o.h / 2 * s}px ${cx - o.w / 2 * s}px round ${o.rad(s)})`;
      }
    });
  },

  // 21st: Sortable List. Pick a row up, or tap it to send it to the top.
  '58.5C'(c) {
    const rows = [...c.root.querySelectorAll('.r')], step = 150; let order = rows.map((_, i) => i), held = null;
    const st = rows.map((el, i) => ({ el, i, s: { p: 0, v: 0 } })), dim = '#77777d';
    const light = i => rows.forEach((el, j) => { el.style.color = i == null || i === j ? '' : dim; });
    const place = (i, to) => { order = order.filter(x => x !== i); order.splice(to, 0, i); };
    rows.forEach((el, i) => {
      const o = st[i], name = el.textContent.trim();
      Object.assign(el.style, { cursor: 'grab', transitionProperty: 'color', transitionDuration: '.15s', zIndex: 2 });
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Move this row to the top');
      c.on(el, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); place(i, 0); } });
      if (!c.touch) { c.on(el, 'pointerenter', () => { if (!held) light(i); }); c.on(el, 'pointerleave', () => { if (!held) light(null); }); }
      let timer = 0;
      const lift = d => { d.up = true; light(i); el.style.zIndex = 5; el.style.cursor = 'grabbing'; try { el.setPointerCapture(d.id); } catch {} };
      c.on(el, 'pointerdown', e => {
        if (e.button) return; held = { i, id: e.pointerId, y0: e.clientY, x0: e.clientX, base: o.s.p, y: o.s.p, up: false, t: performance.now(), finger: e.pointerType === 'touch' };
        if (held.finger) { const d = held; timer = setTimeout(() => { if (held === d) lift(d); }, 220); }
      });
      // A finger scrolls the page until the row has been held for a moment.
      c.on(el, 'touchmove', e => { if (held && held.up) e.preventDefault(); }, { passive: false });
      c.on(el, 'pointermove', e => {
        const d = held; if (!d || d.i !== i || d.id !== e.pointerId) return; const dy = e.clientY - d.y0;
        if (!d.up) { if (d.finger || Math.hypot(dy, e.clientX - d.x0) < 5) return; lift(d); }
        d.y = d.base + dy / c.k(); const slot = clamp(Math.round((i * step + d.y) / step), 0, rows.length - 1);
        if (order.indexOf(i) !== slot) place(i, slot);
      });
      const drop = e => {
        const d = held; clearTimeout(timer); if (!d || d.i !== i || d.id !== e.pointerId) return; held = null; el.style.cursor = 'grab';
        if (!d.up && e.type === 'pointerup') { el.style.zIndex = 5; place(i, 0); }
        setTimeout(() => { if (!held) el.style.zIndex = 2; }, 450); light(c.touch ? null : i);
      };
      c.on(el, 'pointerup', drop); c.on(el, 'pointercancel', drop);
    });
    c.loop(dt => {
      for (const o of st) {
        if (held && held.up && held.i === o.i) { o.s.p = held.y; o.s.v = 0; }
        else { const to = (order.indexOf(o.i) - o.i) * step; if (c.reduce) { o.s.p = to; o.s.v = 0; } else spring(o.s, to, 170, 26, dt); }
        o.el.style.translate = `0 ${o.s.p.toFixed(2)}px`;
      }
    });
  },

  // 21st: Rubber stamp. Lift, press, a small squash, and the page gives a little.
  '59A'(c) {
    if (c.reduce) return;
    const inks = ['#d2142a', '#01f76c', '#9090f7', '#dfec90', '#d236fd', '#f47f97', '#301687'], wall = c.root.querySelector('.k');
    const els = [...wall.querySelectorAll('.s1')].map((el, i) => { const r = c.rect(el); el.style.position = 'relative'; return { el, i, y: r.y + r.h / 2, ink: inks.findIndex(h => el.getAttribute('style').includes(h)), tilt: 0 }; });
    let cur = -1, go = null, wait = 0.5, jolt = 0;
    c.loop(dt => {
      jolt = Math.max(0, jolt - dt); wall.style.translate = `0 ${(Math.sin(jolt / 0.16 * Math.PI) * 5).toFixed(2)}px`;
      if (!go) {
        if ((wait -= dt) > 0) return; const v = c.view(), on = els.filter(o => inView({ top: v.top + 40, h: v.h - 80 }, o.y)); if (!on.length) { wait = 0.3; return; }
        const o = on.find(x => x.i > cur) || on[0]; cur = o.i; go = { o, t: 0, hit: false, from: o.tilt, tilt: (mod(cur * 5, 7) - 3) * 2.2 };
      }
      go.t += dt; const { o, t } = go; let s, y, a;
      if (t < 0.2) { const p = out(t / 0.2); s = mix(1, 1.5, p); y = -34 * p; a = mix(go.from, go.tilt * 2.2, p); }
      else if (t < 0.29) { const p = Math.pow((t - 0.2) / 0.09, 2); s = mix(1.5, 0.9, p); y = mix(-34, 0, p); a = mix(go.tilt * 2.2, go.tilt, p); }
      else { if (!go.hit) { go.hit = true; jolt = 0.16; let n = mod(o.ink + 1 + mod(o.i, 3), inks.length); const near = [els[o.i - 1], els[o.i + 1]].filter(Boolean).map(z => z.ink); while (near.includes(n) || n === o.ink) n = mod(n + 1, inks.length); o.ink = n; o.el.style.background = inks[n]; } s = mix(0.9, 1, out((t - 0.29) / 0.16)); y = 0; a = go.tilt; }
      o.el.style.zIndex = 2; o.el.style.scale = s; o.el.style.translate = `0 ${y}px`; o.el.style.rotate = a + 'deg';
      if (t > 0.46) { o.tilt = go.tilt; o.el.style.zIndex = ''; go = null; wait = 0.24; }
    });
  },

  // 21st: Image Trail. The cursor leaves pictures behind it, under the words here.
  '59B'(c) {
    const src = [...c.root.querySelectorAll('.s1')].map(e => e.getAttribute('style')).filter(s => !s.includes('#301687')).map(s => ({ bg: s.match(/background: (#\w+)/)[1], w: +s.match(/width: (\d+)/)[1], h: +s.match(/height: (\d+)/)[1], r: (s.match(/border-radius: ([^;]+)/) || [])[1], cp: (s.match(/clip-path: ([^;]+)/) || [])[1] }));
    const lay = mk('div', 'position:absolute;inset:0;overflow:hidden;pointer-events:none'); lay.setAttribute('aria-hidden', 'true'); c.root.prepend(lay);
    const live = []; let last = null, n = 0, lap = 0;
    const drop = (x, y) => {
      const s = src[mod(n * 5, src.length)], el = mk('span', `position:absolute;left:${x - s.w * 0.75}px;top:${y - s.h * 0.75}px;width:${s.w * 1.5}px;height:${s.h * 1.5}px;background:${s.bg};${s.r ? `border-radius:${s.r};` : ''}${s.cp ? `clip-path:${s.cp};` : ''}rotate:${mod(n * 47, 50) - 25}deg;scale:.6`); n++;
      lay.append(el); live.push({ el, t: 0 }); if (live.length > 26) live.shift().el.remove();
    };
    const to = p => { if (!last) { last = p; drop(p.x, p.y); return; } let d = Math.hypot(p.x - last.x, p.y - last.y); while (d > 95) { const q = 95 / d; last = { x: mix(last.x, p.x, q), y: mix(last.y, p.y, q) }; drop(last.x, last.y); d = Math.hypot(p.x - last.x, p.y - last.y); } };
    let used = false; c.follow(p => { if (p) { if (!used) { used = true; last = null; } to(p); } else last = null; });
    c.loop((dt, t) => {
      // One pass by itself at the start, so nobody has to guess.
      if (!used && !c.reduce && t > 0.4 && t < 2) { const v = c.view(), p = (t - 0.4) / 1.6; to({ x: mix(-60, c.W + 60, sine(p)), y: v.top + Math.min(v.h, 1100) * (0.45 + 0.22 * Math.sin(p * 6)) }); }
      for (let i = live.length - 1; i >= 0; i--) { const o = live[i]; o.t += dt; if (o.t > 1.5) { o.el.remove(); live.splice(i, 1); continue; } o.el.style.scale = c.reduce ? 1 : o.t < 0.14 ? mix(0.6, 1, out(o.t / 0.14)) : o.t < 0.95 ? 1 : 1 - Math.pow((o.t - 0.95) / 0.55, 2); }
    });
  },

  // 21st: Gravity Tags. Fall, collide, pile up; the pointer pushes the pile.
  '59C'(c) {
    const obs = [...c.root.querySelectorAll('.s1')].map((el, i) => { const { wrap, letter } = under(c, el), r = c.rect(wrap); el.style.zIndex = 3; return { el, letter, hx: r.x + r.w / 2, hy: r.y + r.h / 2, r: (r.w + r.h) / 4 * 0.92, x: 0, y: 0, vx: 0, vy: 0, a: 0, i, out: false }; });
    let state = 'home', floor = 0, at0 = 0, back = 0, at = null, still = 0;
    c.root.style.cursor = 'pointer'; c.root.tabIndex = 0; c.root.setAttribute('role', 'button'); c.root.setAttribute('aria-label', 'Drop the pictures and show the letters');
    c.follow(p => { at = p; });
    const home = () => { state = 'back'; back = 0; for (const o of obs) o.from = { x: o.x, y: o.y, a: o.a }; };
    const hit = p => {
      if (state === 'down') return home(); if (state !== 'home') return;
      const v = c.view(); floor = Math.min(v.top + v.h, c.root.offsetHeight) - 6; at0 = v.top; still = 0; let any = false;
      for (const o of obs) { o.out = o.hy > v.top - 60 && o.hy < floor; if (!o.out) continue; any = true; const dx = o.hx - p.x, dy = o.hy - p.y, L = Math.hypot(dx, dy) + 60; o.x = o.y = o.a = 0; o.vx = dx / L * 380 + (mod(o.i * 53, 90) - 45); o.vy = -260 - 60000 / (L + 120); if (c.reduce) { o.x = 0; o.y = 0; } }
      if (any) state = 'down';
    };
    let press = null;
    c.on(c.root, 'pointerdown', e => { press = [e.clientX, e.clientY]; });
    c.on(c.root, 'click', e => { if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 8) return; hit(c.at(e)); });
    c.on(c.root, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const v = c.view(); hit({ x: c.W / 2, y: v.top + v.h / 2 }); } });
    c.loop(dt => {
      if (state === 'home') return; const on = obs.filter(o => o.out);
      if (c.reduce) { if (state === 'back') { state = 'home'; for (const o of on) { o.el.style.opacity = 1; if (o.letter) o.letter.style.opacity = 0; o.out = false; } } else for (const o of on) { o.el.style.opacity = o.letter ? 0 : 1; if (o.letter) o.letter.style.opacity = 1; } return; }
      if (state === 'down') {
        if (Math.abs(c.view().top - at0) > c.view().h * 0.45) home();
        const n = 4, h = Math.min(dt, 0.033) / n;
        for (let q = 0; q < n; q++) {
          for (const o of on) {
            o.vy += 3600 * h; o.x += o.vx * h; o.y += o.vy * h; let X = o.hx + o.x, Y = o.hy + o.y;
            if (at && !c.touch) { const dx = X - at.x, dy = Y - at.y, L = Math.hypot(dx, dy); if (L < 170 && L > 1) { o.vx += dx / L * (1 - L / 170) * 9000 * h; o.vy += dy / L * (1 - L / 170) * 9000 * h; } }
            if (X < o.r) { o.x += o.r - X; o.vx *= -0.35; } if (X > c.W - o.r) { o.x -= X - c.W + o.r; o.vx *= -0.35; }
            if (Y > floor - o.r) { o.y -= Y - floor + o.r; o.vy = Math.abs(o.vy) < 90 ? 0 : o.vy * -0.32; o.vx *= 1 - 3 * h; }
            o.a += o.vx * h / o.r * 57.3 * 0.8;
          }
          for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) {
            const a = on[i], b = on[j], dx = b.hx + b.x - a.hx - a.x, dy = b.hy + b.y - a.hy - a.y, L = Math.hypot(dx, dy) || 1, over = a.r + b.r - L; if (over <= 0) continue;
            const ux = dx / L, uy = dy / L; a.x -= ux * over / 2; a.y -= uy * over / 2; b.x += ux * over / 2; b.y += uy * over / 2;
            const v = (b.vx - a.vx) * ux + (b.vy - a.vy) * uy; if (v < 0) { const m = -v * 0.62; a.vx -= ux * m; a.vy -= uy * m; b.vx += ux * m; b.vy += uy * m; }
          }
        }
        for (const o of on) { o.vx *= 0.995; if (Math.hypot(o.vx, o.vy) < 14) o.vx *= 0.8; }
      } else {
        back += dt; let done = true;
        for (const o of on) { const p = clamp((back - mod(o.i * 5, 11) * 0.018) / 0.6, 0, 1), e = sine(p); if (p < 1) done = false; o.x = o.from.x * (1 - e); o.y = o.from.y * (1 - e) - Math.sin(Math.PI * e) * 60; o.a = o.from.a * (1 - e); }
        if (done) state = 'home';
      }
      for (const o of on) { o.el.style.translate = `${o.x.toFixed(1)}px ${o.y.toFixed(1)}px`; o.el.style.rotate = o.a.toFixed(1) + 'deg'; if (o.letter) o.letter.style.opacity = clamp(Math.hypot(o.x, o.y) / 70 - 0.3, 0, 1); if (state === 'home') o.out = false; }
    });
  }
};
