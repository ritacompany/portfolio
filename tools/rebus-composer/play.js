// The interactions that can be tried on a board in full screen. They run on whatever the board looks like now, his edits included.
//   RP.list(id)   the choices for a board, or none
//   RP.start(o)   o = { root, page, scroll, b, k, key, img }: root is the board at its own size, scaled by k. Returns a function that stops it.
// First built on the Rebus interactions page from 21st components: Flap Board, Lens reveal, Row Expand, Reorder items, Mouse Following Eyes and Spring Element.
(function (root) {
  const E = root.RE, M = root.RM, clamp = M.clamp, mod = (a, n) => ((a % n) + n) % n, mix = (a, b, p) => a + (b - a) * p, ease = (p) => 0.5 - Math.cos(Math.PI * clamp(p, 0, 1)) / 2, out = (p) => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
  const spring = (o, to, k, d, dt) => { const n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n; for (let i = 0; i < n; i++) { o.v += (-k * (o.p - to) - d * o.v) * h; o.p += o.v * h; } };
  const mk = (css, tag = 'div') => { const e = document.createElement(tag); e.style.cssText = css; return e; };
  const NAMES = [
    { k: 'flip', name: 'Flip board', short: 'Flip', say: 'Letters fold over until each tag is spelled out' }, { k: 'lens', name: 'Light lens', short: 'Lens', say: 'A circle follows you and shows the light version' }, { k: 'open', name: 'Open a row', short: 'Open', say: 'Click a row and its picture grows under the tag' }];
  const THINGS = [
    { k: 'swap', name: 'Trade places', short: 'Swap', say: 'Every couple of seconds two pictures swap seats' }, { k: 'lean', name: 'Lean to you', short: 'Lean', say: 'Every picture leans toward the cursor' }, { k: 'pull', name: 'Pull one out', short: 'Pull', say: 'Drag a picture off the board and it springs back' }];
  const IDIOT = [{ k: 'strike', name: 'Hidden idiot', short: 'Hidden', say: 'Cat dad is third. When it reaches the middle of the screen it flickers, and Occasional idiot shows from behind it, crossed out' }];
  const FOR = { Now51: IDIOT, Bands: IDIOT, Now52b: NAMES, NamesDark: NAMES, Now58: THINGS, Things: THINGS };

  // jk in Covered By Your Grace (Kimberly Geswein, SIL Open Font License), as outlines
  const MARK = '#ffffff', INK = '#040405', J = 'M-116 165Q-116 136 -110 124Q-104 111 -95 110Q-86 110 -74 118Q-63 126 -50 136Q-36 146 -22 156Q-9 165 4 167Q32 167 50 148Q68 128 78 100Q89 73 92 43Q96 13 96 -7Q96 -9 96 -14Q96 -18 94 -33Q93 -48 91 -78Q89 -107 84 -157Q80 -207 74 -282Q67 -358 57 -466Q57 -481 64 -491Q72 -501 88 -501Q108 -501 121 -496Q134 -490 145 -471Q145 -459 146 -444Q147 -430 149 -408Q151 -385 154 -352Q158 -318 162 -270Q167 -221 172 -154Q178 -86 184 4Q184 37 178 72Q173 107 159 138Q145 170 121 194Q97 219 61 230Q55 228 49 231Q43 234 37 234Q17 234 -6 230Q-29 226 -51 218Q-73 210 -90 196Q-108 183 -116 165Z', DOT = 'M10 -728Q10 -744 22 -750Q35 -755 47 -755Q66 -755 83 -744Q100 -733 100 -710Q100 -697 86 -692Q73 -686 63 -686Q56 -686 47 -690Q38 -693 30 -699Q21 -705 16 -712Q10 -720 10 -728Z', K = 'M238 37Q238 32 237 20Q236 8 236 -6Q235 -19 234 -30Q234 -42 234 -47Q233 -75 234 -132Q234 -189 234 -258Q235 -326 236 -398Q237 -470 237 -530Q237 -589 236 -628Q236 -667 234 -668Q234 -678 241 -688Q248 -699 259 -697Q267 -697 278 -694Q288 -692 297 -687Q306 -682 312 -674Q319 -667 319 -656V-364H323L438 -495Q445 -504 452 -516Q458 -528 465 -539Q472 -550 481 -559Q490 -568 504 -571Q525 -566 540 -557Q555 -548 555 -525Q555 -523 554 -518Q552 -514 551 -512Q548 -508 538 -496Q529 -485 508 -458Q486 -432 450 -388Q413 -345 356 -276L365 -271L559 -251Q572 -249 582 -236Q593 -224 593 -213Q593 -193 578 -184Q564 -176 547 -174Q546 -178 540 -178Q535 -179 513 -181Q491 -183 446 -188Q402 -192 323 -204L327 34Q327 54 320 64Q313 75 289 75Q271 75 258 64Q244 52 238 37Z';

  const PLAY = {
    strike(c) { // Occasional idiot lies behind Cat dad: the same row, filled in the green of the top band with everything on it black, already crossed out
      const h = c.hide; if (!h) return; const find = () => E.layout(h.b).filter((n) => n.row), row = h.b.rows[0]; let w = find(); const fs = w[0].it.fs, edge = Math.max(...h.b.free.filter((i) => i.k === 'b').map((i) => i.cx + i.w / 2), c.b.W * 0.6);
      const over = Math.max(...w.map((n) => n.cx + n.w / 2)) - fs * 0.11 + 590 * fs * 0.12 / 125 - edge; if (over > 0) { row.x -= over; w = find(); } // the words step aside when jk would run off the colour
      const x0 = Math.min(...w.map((n) => n.cx - n.w / 2)), x1 = Math.max(...w.map((n) => n.cx + n.w / 2)), y = w[0].cy;
      const s = fs * 0.12 / 125, at = x1 - fs * 0.11, a = x0 - fs * 0.1, z = x1 - fs * 0.24, P = (p, d) => `${(a + (z - a) * p).toFixed(1)} ${(y + fs * d).toFixed(1)}`;
      const lay = mk('position:absolute;inset:0;pointer-events:none;z-index:6;visibility:hidden'); lay.dataset.play = 'strike'; lay.setAttribute('role', 'img'); lay.setAttribute('aria-label', 'Occasional idiot, crossed out, with jk written beside it');
      lay.innerHTML = E.html(h.b, c.img) + `<svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" fill="none" stroke="${MARK}" stroke-linecap="round" aria-hidden="true"><path class="ln" stroke-width="${(fs * 0.078).toFixed(1)}" d="M${P(0, 0.05)}C${P(0.2, -0.03)} ${P(0.34, 0.07)} ${P(0.5, 0.01)}S${P(0.82, -0.05)} ${P(1, -0.02)}"/><path class="jk" fill="${MARK}" stroke="none" d="${J}${K}${DOT}" transform="translate(${at.toFixed(1)} ${(y + fs * 0.3).toFixed(1)}) rotate(-5) scale(${s.toFixed(5)})"/></svg>`;
      // pictures leaning in from the rows above and below stay in front of the green; Cat dad's own go while it is covered
      const C = (M.cellsOf(c.b) || []).find((q) => q.row && q.row.id === h.over), own = new Set(C ? C.mem.map((o) => o.id) : []), mine = c.nodes.filter((n) => own.has(n.it.id) && n.it.k === 'p' || n.row && n.row.id === h.over).map((n) => c.el(n.it.id)).filter(Boolean);
      c.pics.forEach((n) => { if (!own.has(n.it.id) && n.cy + n.h > h.top && n.cy - n.h < h.top + h.h) c.el(n.it.id).style.zIndex = 7; }); c.root.append(lay);
      // it goes off as the row reaches the middle of the screen and again each time the row comes back there. A row that can't get to the middle goes off at the nearest scroll to it, and a board with nothing to scroll repeats every few seconds
      // three blinks in about half a second, the middle one long enough to read; never more than three flashes a second, one plain change when motion is reduced
      const END = 0.6, lit = c.reduce ? (t) => t >= 0 && t < END : (t) => (t >= 0 && t < 0.07) || (t > 0.13 && t < 0.44) || (t > 0.5 && t < END); let t = END, was = false, armed = true, prev = 0, rest = 0.4;
      c.loop((dt) => {
        const v = c.view(), max = Math.max(0, c.scroll.scrollHeight / c.k - v.h), d = v.top - clamp(y - v.h / 2, 0, max); t += dt; rest -= dt;
        if (Math.abs(d) > v.h * 0.1 || (v.top < 1 && Math.abs(d) > v.h * 0.05) || (max < 1 && t > END + 4)) armed = true;
        if (rest <= 0 && t > 1 && armed && c.sees(y) && (Math.abs(d) < v.h * 0.05 || (d * prev < 0 && Math.abs(prev) > v.h * 0.05 && Math.abs(d) < v.h * 0.15))) { t = 0; armed = false; } prev = d;
        const on = lit(t); if (on === was) return; was = on; lay.style.visibility = on ? 'visible' : 'hidden'; lay.dataset.on = on ? '1' : ''; mine.forEach((e) => { e.style.visibility = on ? 'hidden' : ''; });
      });
    },
    flip(c) {
      if (c.reduce) return; const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', wide = {}, first = c.words[0] && c.words[0].it; if (!first) return; for (const a of ABC) wide[a] = E.run(a, first.f, first.wt).w;
      const rows = c.words.map((n, r) => {
        const i = n.it, e = c.el(i.id), up = i.s === i.s.toUpperCase(), cells = [...i.s].map((ch, j, all) => (/[a-z]/i.test(ch) ? { ch, j, x: (E.run(all.slice(0, j).join(''), i.f, i.wt).w * (j ? 1 : 0) + j * i.tr) * i.fs * i.sx, w: E.run(ch, i.f, i.wt).w * i.fs * i.sx } : null)).filter(Boolean), pics = c.pics.filter((p) => Math.abs(p.cy - n.cy) < c.step * 0.6);
        return { n, i, e, up, cells, pics, r, y: n.cy, seen: false, run: null };
      });
      const begin = (r, blank, wait) => {
        const pad = r.n.h * 0.16, H = r.n.h + pad * 2, lay = mk(`position:absolute;inset:0`); lay.setAttribute('aria-hidden', 'true'); lay.dataset.play = 'flip';
        const letter = (ch) => (ch ? E.inner({ it: { ...r.i, s: r.up ? ch : ch.toLowerCase() }, w: 1, h: r.n.h }) : '');
        const parts = r.cells.map((l, q) => {
          const L = l.ch.toUpperCase(), near = [...ABC].filter((a) => Math.abs(wide[a] - wide[L]) < 0.13 && a !== L), n = 5 + mod(q * 7 + r.r * 3, 6), seq = [blank ? '' : L]; for (let z = 1; z < n; z++) seq.push(near.length ? near[mod(q * 5 + z * 3 + r.r, near.length)] : L); seq.push(L);
          const cell = mk(`position:absolute;left:${l.x}px;top:${-pad}px;width:${l.w}px;height:${H}px`), half = (low, back) => { const h = mk(`position:absolute;left:-6%;right:-6%;top:${low ? H / 2 : 0}px;height:${H / 2}px;overflow:hidden;${back ? `background:${c.b.bg};` : ''}transform-origin:50% ${low ? 0 : 100}%`), g = mk(`position:absolute;left:5.35%;top:${pad - (low ? H / 2 : 0)}px;width:100%;height:${r.n.h}px`); h.append(g); cell.append(h); h.g = g; return h; };
          const p = { seq, t0: q * 0.034, top: half(0), low: half(1), ft: half(0, 1), fl: half(1, 1) }; lay.append(cell); return p;
        });
        if (r.run) r.run.lay.remove(); r.word = r.e.firstElementChild; r.word.style.visibility = 'hidden'; r.e.append(lay); r.run = { lay, parts, letter, t: -(wait || 0) }; r.seen = true;
      };
      const say = (h, x, r) => { if (h.ch !== x) { h.ch = x; h.g.innerHTML = r.run.letter(x); } }, D = 0.072; let idle = 0, turn = 0;
      c.stop(() => rows.forEach((r) => { if (r.word) r.word.style.visibility = ''; }));
      c.loop((dt) => {
        let busy = false, d = 0; for (const r of rows) if (!r.seen && c.sees(r.y)) { begin(r, true, d); d += 0.16; }
        for (const r of rows) {
          const u = r.run; if (!u) continue; busy = true; u.t += dt; let done = true; const p0 = clamp(u.t / 0.5, 0, 1); r.pics.forEach((p) => { c.el(p.it.id).style.scale = `1 ${Math.abs(1 - 2 * ease(p0)).toFixed(3)}`; });
          for (const p of u.parts) {
            const q = (u.t - p.t0) / D, i = clamp(Math.floor(q), 0, p.seq.length - 2), f = clamp(q - i, 0, 1), cur = p.seq[i], next = p.seq[i + 1]; if (q < p.seq.length - 1) done = false; say(p.top, next, r); say(p.low, f >= 1 ? next : cur, r);
            if (f < 0.5) { say(p.ft, cur, r); p.ft.style.visibility = 'visible'; p.fl.style.visibility = 'hidden'; p.ft.style.transform = `perspective(500px) rotateX(${-90 * (f * 2) ** 2}deg)`; } else { say(p.fl, next, r); p.ft.style.visibility = 'hidden'; p.fl.style.visibility = f >= 1 ? 'hidden' : 'visible'; p.fl.style.transform = `perspective(500px) rotateX(${90 * (1 - out(f * 2 - 1))}deg)`; }
          }
          if (done && p0 >= 1) { u.lay.remove(); r.word.style.visibility = ''; r.pics.forEach((p) => { c.el(p.it.id).style.scale = ''; }); r.run = null; }
        }
        if (busy) { idle = 0; return; } idle += dt; if (idle > 1.6) { const on = rows.filter((r) => c.sees(r.y)); if (on.length) begin(on[mod(turn++, on.length)], false); idle = 0; }
      });
    },
    lens(c) { // the same board with its two main colours changed over, so both layers always line up
      const b = M.clone(c.b), T = '#0a0b0c', A = c.words[0] ? c.words[0].it.c : '#f2f1f8', B = b.bg; M.recolour(b, B, T); M.recolour(b, A, B); M.recolour(b, T, A); M.recolour(b, '#1d1d21', B); M.recolour(b, '#2a2a2f', '#c9c9d4');
      const lay = mk(`position:absolute;left:0;top:0;width:${b.W}px;height:${b.H}px;background:${b.bg};pointer-events:none;z-index:3`); lay.dataset.play = 'lens'; lay.setAttribute('aria-hidden', 'true'); lay.innerHTML = E.html(b, c.img); c.root.append(lay);
      const R = Math.min(215, c.b.W * 0.36), x = { p: 0, v: 0 }, y = { p: 0, v: 0 }, r = { p: R * 0.75, v: 0 }; let first = true;
      c.loop((dt) => { const v = c.view(), a = c.at(), tx = a ? a.x : c.b.W / 2, ty = a ? a.y : v.top + Math.min(v.h, c.b.H) * 0.42; if (first || c.reduce) { x.p = tx; y.p = ty; r.p = R; first = false; } else { const k = a ? 420 : 60, d = 2 * Math.sqrt(k); spring(x, tx, k, d, dt); spring(y, ty, k, d, dt); spring(r, a ? R * 1.12 : R, 180, 27, dt); } lay.style.clipPath = `circle(${r.p.toFixed(1)}px at ${x.p.toFixed(1)}px ${y.p.toFixed(1)}px)`; });
    },
    open(c) {
      const C = M.cellsOf(c.b); if (!C) return; const L = E.layout(c.b), W = c.b.W, m = W < 500 ? 12 : 16, big = W < 500 ? W * 0.8 : W * 0.36; let open = null;
      const rows = C.filter((q) => q.row).map((q) => {
        const pic = c.pics.filter((n) => n.cy > q.top && n.cy < q.top + q.h).sort((p, n) => Math.min(n.w, W - n.cx + n.w / 2) * n.h - Math.min(p.w, W - p.cx + p.w / 2) * p.h)[0], e = pic && c.el(pic.it.id), under = L.filter((n) => n.cy > q.top + q.h - 1 && n.it !== q.band).map((n) => c.el(n.it.id)), word = M.live(q.row).filter(M.isText).map((i) => i.s).join(' ');
        const hot = mk(`position:absolute;left:0;top:${q.top}px;width:${W}px;height:${q.h}px;cursor:pointer;z-index:4`); hot.tabIndex = 0; hot.setAttribute('role', 'button'); hot.setAttribute('aria-expanded', 'false'); hot.setAttribute('aria-label', word + ', open the picture'); hot.dataset.play = 'open'; c.root.append(hot);
        const r = { q, pic, e, under, hot, band: c.el(q.band.id), s: { p: 0, v: 0 }, to: 0 }; if (!pic) { hot.remove(); return null; }
        const plus = mk(`position:absolute;left:${Math.max(0, pic.cx - pic.w / 2) + 14}px;top:${q.top + q.h - 40}px;width:24px;height:24px;pointer-events:none;z-index:5;background:linear-gradient(#f2f1f8 0 0) 50%/24px 2px no-repeat,linear-gradient(#f2f1f8 0 0) 50%/2px 24px no-repeat;mix-blend-mode:difference`); c.root.append(plus); r.plus = plus; r.y0 = pic.cy - pic.h / 2; r.x0 = pic.cx - pic.w / 2;
        const flip = () => { const was = open; if (was) { was.to = 0; was.hot.setAttribute('aria-expanded', 'false'); } open = was === r ? null : r; if (open) { r.to = 1; hot.setAttribute('aria-expanded', 'true'); } };
        c.on(hot, 'click', flip); c.on(hot, 'keydown', (k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); flip(); } }); return r;
      }).filter(Boolean);
      const paint = () => {
        const drop = new Map(), all = rows.reduce((s, r) => s + r.s.p * big, 0);
        rows.forEach((r) => { const p = r.s.p, d = p * big; r.under.forEach((e) => drop.set(e, (drop.get(e) || 0) + d)); r.band.style.height = r.q.h + d + 'px'; r.d = d; });
        c.nodes.forEach((n) => { const e = c.el(n.it.id); e.style.translate = drop.get(e) ? `0 ${drop.get(e).toFixed(2)}px` : ''; });
        rows.forEach((r, i) => { const before = rows.slice(0, i).reduce((s, x) => s + x.d, 0), p = r.s.p, n = r.pic; r.band.style.translate = before ? `0 ${before.toFixed(2)}px` : ''; r.hot.style.translate = r.plus.style.translate = `0 ${before.toFixed(2)}px`; r.plus.style.rotate = 45 * p + 'deg'; r.e.style.left = mix(r.x0, m, p) + 'px'; r.e.style.top = mix(r.y0, r.q.top + r.q.h, p) + 'px'; r.e.style.width = mix(n.w, W - m * 2, p) + 'px'; r.e.style.height = mix(n.h, big - m, p) + 'px'; });
        c.page.style.height = (c.b.H + all) * c.k + 'px'; c.root.style.height = c.b.H + all + 'px';
      };
      paint(); c.loop((dt) => { let busy = false; for (const r of rows) { if (r.s.p === r.to && !r.s.v) continue; busy = true; if (c.reduce) { r.s.p = r.to; r.s.v = 0; } else { spring(r.s, r.to, 130, 22.8, dt); if (Math.abs(r.s.p - r.to) < 0.0008 && Math.abs(r.s.v) < 0.01) { r.s.p = r.to; r.s.v = 0; } } } if (busy) paint(); });
    },
    swap(c) {
      if (c.reduce) return; const obs = c.pics.map((n, i) => ({ n, i, slot: i, e: c.el(n.it.id), x: n.cx, y: n.cy, s: 1 })), at = (i) => c.pics[i], fit = (o, q) => Math.sqrt(at(q).w * at(q).h / (o.n.w * o.n.h)); let go = null, wait = 0.7, turn = 0;
      const put = (o) => { o.e.style.translate = `${(o.x - o.n.cx).toFixed(2)}px ${(o.y - o.n.cy).toFixed(2)}px`; o.e.style.scale = o.s.toFixed(4); };
      c.loop((dt) => {
        if (!go) {
          if ((wait -= dt) > 0) return; const on = obs.filter((o) => c.sees(at(o.slot).cy, 40)).sort((p, q) => at(p.slot).cy - at(q.slot).cy); if (on.length < 2) { wait = 0.3; return; }
          const i = mod(turn * 2 + 1, on.length), p = on[i], q = on[mod(i + 1 + (turn % 2), on.length)]; turn++; if (p === q) { wait = 0.1; return; } go = { t: 0, m: [[p, q.slot, 1], [q, p.slot, -1]].map(([o, to, side]) => ({ o, to, side, x: o.x, y: o.y, s0: o.s, s1: fit(o, to) })) }; go.m.forEach((x) => { x.z = x.o.e.style.zIndex; x.o.e.style.zIndex = 3; });
        }
        go.t += dt / 1.15; const p = ease(go.t); for (const x of go.m) { const z = at(x.to), dx = z.cx - x.x, dy = z.cy - x.y, L = Math.hypot(dx, dy) || 1, arc = Math.sin(Math.PI * p) * Math.min(150, L * 0.35) * x.side; x.o.x = mix(x.x, z.cx, p) - dy / L * arc; x.o.y = mix(x.y, z.cy, p) + dx / L * arc; x.o.s = mix(x.s0, x.s1, p); put(x.o); }
        if (go.t >= 1) { go.m.forEach((x) => { x.o.slot = x.to; x.o.e.style.zIndex = x.z; }); go = null; wait = 0.75; }
      });
    },
    lean(c) {
      const obs = c.pics.map((n) => { const e = c.el(n.it.id); e.style.transformOrigin = '50% 100%'; const g = n.it.img ? null : /radial-gradient\(circle at ([\d.]+)% ([\d.]+)%/.exec(n.it.bg || ''); return { n, e, g, a: { p: 0, v: 0 }, u: { p: 0, v: 0 } }; });
      c.loop((dt) => { const v = c.view(), a = c.at(), tx = a ? a.x : c.b.W / 2, ty = a ? a.y : v.top + v.h / 2; for (const o of obs) { if (!c.sees(o.n.cy, -250)) continue; const dx = tx - o.n.cx, dy = ty - o.n.cy, near = 1 / (1 + Math.hypot(dx, dy) / 900), idle = c.reduce || (!a && !c.touch); spring(o.a, idle ? 0 : clamp(dx / 260, -1, 1) * 30 * near, 150, 17, dt); spring(o.u, idle ? 0 : clamp(-dy / 420, -1, 1) * 0.16 * near, 150, 17, dt); o.e.style.rotate = o.a.p.toFixed(2) + 'deg'; o.e.style.scale = `1 ${(1 + o.u.p).toFixed(4)}`; if (o.g) { const L = Math.hypot(dx, dy) || 1, q = Math.min(1, L / 160) * 17; o.e.style.background = o.n.it.bg.replace(o.g[0], `radial-gradient(circle at ${clamp(+o.g[1] + dx / L * q, 12, 88).toFixed(1)}% ${clamp(+o.g[2] + dy / L * q, 12, 88).toFixed(1)}%`); } } });
    },
    pull(c) {
      const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:4'); svg.dataset.play = 'pull'; const ink = c.words[0] ? c.words[0].it.c : '#f2f1f8';
      const coil = (x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 12) return ''; const n = 9, ux = dx / L, uy = dy / L, d = L / n, amp = clamp(34 - L * 0.045, 9, 30) * Math.min(1, c.b.W / 1000 + 0.2); let s = `M${x1} ${y1}`; for (let i = 0; i < n; i++) { const a = i * d, m = a + d / 2, e = a + d, P = (l, o) => `${(x1 + ux * l - uy * o).toFixed(1)} ${(y1 + uy * l + ux * o).toFixed(1)}`; s += `C${P(a + d * 0.6, 0)} ${P(m + 9, amp)} ${P(m, amp)}C${P(m - 9, amp)} ${P(e - d * 0.6, 0)} ${P(e, 0)}`; } return s; };
      const obs = c.pics.map((n) => {
        const i = n.it, e = c.el(i.id), path = document.createElementNS(NS, 'path'); path.setAttribute('fill', 'none'); path.setAttribute('stroke', ink); path.setAttribute('stroke-width', c.b.W < 500 ? 2 : 3); path.setAttribute('stroke-linecap', 'round'); svg.append(path); let letter = null;
        if (i.let && n.row) { const like = n.row.items.find((t) => M.isText(t) && t.u === i.u) || n.row.items.find(M.isText); if (like) { const s = like.s === like.s.toUpperCase() ? i.let.toUpperCase() : i.let.toLowerCase(), it = { ...like, s, rot: 0 }, z = E.size(it), base = n.row.y; letter = mk(`position:absolute;left:${n.cx - z.w / 2}px;top:${base - z.h}px;width:${z.w}px;height:${z.h}px;opacity:0;pointer-events:none;z-index:1`); letter.setAttribute('aria-hidden', 'true'); letter.dataset.play = 'letter'; letter.innerHTML = E.inner({ it, w: z.w, h: z.h }); c.root.append(letter); } }
        const o = { n, e, path, letter, x: { p: 0, v: 0 }, y: { p: 0, v: 0 }, drag: null, hop: 0, live: false, size: Math.min(n.w, n.h), z: e.style.zIndex }; e.style.cursor = 'grab'; e.style.touchAction = 'none'; e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', i.let ? 'Lift the picture to show the letter ' + i.let : 'Lift the picture');
        c.on(e, 'keydown', (k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); o.hop = 1.1; o.live = true; } });
        c.on(e, 'pointerdown', (v) => { if (v.button) return; v.preventDefault(); o.drag = { id: v.pointerId, x0: v.clientX, y0: v.clientY, bx: o.x.p, by: o.y.p, tx: o.x.p, ty: o.y.p, moved: false }; o.live = true; o.hop = 0; e.style.cursor = 'grabbing'; try { e.setPointerCapture(v.pointerId); } catch (x) {} });
        c.on(e, 'pointermove', (v) => { const d = o.drag; if (!d || d.id !== v.pointerId) return; if (Math.hypot(v.clientX - d.x0, v.clientY - d.y0) > 5) d.moved = true; d.tx = d.bx + (v.clientX - d.x0) / c.k; d.ty = d.by + (v.clientY - d.y0) / c.k; });
        const up = (v) => { const d = o.drag; if (!d || d.id !== v.pointerId) return; o.drag = null; e.style.cursor = 'grab'; if (!d.moved && v.type === 'pointerup') o.hop = 1.1; }; c.on(e, 'pointerup', up); c.on(e, 'pointercancel', up); return o;
      });
      c.root.append(svg);
      c.loop((dt) => { for (const o of obs) { if (!o.live) continue; if (o.drag) { const d = o.drag, h = Math.max(dt, 0.008); o.x.v = (d.tx - o.x.p) / h; o.y.v = (d.ty - o.y.p) / h; o.x.p = d.tx; o.y.p = d.ty; } else { if (o.hop > 0) o.hop -= dt; const ty = o.hop > 0 ? -o.size * 1.15 : 0; if (c.reduce) { o.x.p = 0; o.y.p = ty; o.x.v = o.y.v = 0; } else { o.x.v = clamp(o.x.v, -5000, 5000); o.y.v = clamp(o.y.v, -5000, 5000); spring(o.x, 0, 200, 13, dt); spring(o.y, ty, 200, 13, dt); } if (!ty && Math.hypot(o.x.p, o.y.p) < 0.3 && Math.hypot(o.x.v, o.y.v) < 4) { o.x.p = o.y.p = o.x.v = o.y.v = 0; o.live = false; } }
        const far = Math.hypot(o.x.p, o.y.p); o.e.style.translate = `${o.x.p.toFixed(2)}px ${o.y.p.toFixed(2)}px`; o.e.style.zIndex = o.live ? 5 : o.z; if (o.letter) o.letter.style.opacity = clamp((far / o.size - 0.12) * 4, 0, 1); o.path.setAttribute('d', far > 30 ? coil(o.n.cx, o.n.cy, o.n.cx + o.x.p, o.n.cy + o.y.p) : ''); } });
    },
  };
  // the board as an interaction shows it, worked out on a copy: for 51 the Occasional idiot row leaves the list and comes back as what lies behind Cat dad
  function prep(b, key) {
    if (key !== 'strike') return { b }; b = M.clone(b); const C = M.cellsOf(b), says = (c, re) => c.row && re.test(c.row.items.map((i) => i.s || '').join(' ')), n = C ? C.findIndex((c) => says(c, /occasional|idiot/i)) : -1; if (n < 0) return { b };
    const h = C[n], cat = C.find((c) => says(c, /cat\s*dad/i)) || C[n + 1] || C[n - 1], end = h.top + h.h, num = (i) => M.isText(i) && /^\d\d$/.test(i.s.trim()), v = +(h.mem.find(num) || { s: 99 }).s, green = (C.head.filter((i) => i.k === 'b' && i.bg && i.w > b.W * 0.6).sort((p, q) => q.h - p.h)[0] || {}).bg || '#01f76c';
    const out = new Set(h.mem); b.rows = b.rows.filter((r) => r !== h.row); b.free = b.free.filter((i) => !out.has(i)); C.forEach((c) => c !== h && c.mem.forEach((i) => { if (num(i) && +i.s > v) i.s = String(+i.s - 1).padStart(2, '0'); }));
    const last = Math.max(0, ...C.head.filter(num).map((i) => +i.s)); b.free = b.free.filter((i) => !(C.head.includes(i) && num(i) && +i.s === last)); b.rows.forEach((r) => { if (r.y > end) r.y -= h.h; }); b.free.forEach((i) => { if (i.cy > end) i.cy -= h.h; }); b.H -= h.h;
    const top = cat.top > h.top ? cat.top - h.h : cat.top, d = top - h.top, mine = [...h.mem, ...h.row.items]; h.row.y += d; h.mem.forEach((i) => { i.cy += d; }); const n0 = cat.mem.find(num), n1 = h.mem.find(num); if (n0 && n1) n1.s = n0.s;
    mine.forEach((i) => { if (M.isText(i)) i.c = INK; else if (i === h.band) { i.bg = green; i.cy = top + cat.h / 2; i.h = cat.h; } else if (i.k === 'b') { if (i.bg && !/^#[0-9a-f]{6}00$|transparent/i.test(i.bg)) i.bg = INK; if (i.bd) i.bd = i.bd.replace(/#[0-9a-f]{3,8}/gi, INK); } });
    return { b, hide: { b: { ...b, rows: [h.row], free: h.mem }, over: cat.row.id, top, h: cat.h } };
  }
  function start(o) {
    const off = [], ends = [], nodes = E.layout(o.b), els = new Map([...o.root.children].map((e) => [e.dataset.i, e])); let on = true, raf = 0, last = 0, cur = null; const loops = [];
    const words = nodes.filter((n) => n.it.k === 't' && !n.it.lab && n.row), pics = nodes.filter((n) => n.it.k === 'p');
    const listen = (e, t, f, opt) => { e.addEventListener(t, f, opt); off.push(() => e.removeEventListener(t, f, opt)); }, view = () => ({ top: o.scroll.scrollTop / o.k, h: o.scroll.clientHeight / o.k }), touch = matchMedia('(pointer:coarse)').matches;
    const ys = words.map((n) => n.cy).sort((a, b) => a - b), step = ys.length > 1 ? (ys[ys.length - 1] - ys[0]) / (ys.length - 1) : o.b.H;
    listen(o.scroll, 'pointermove', (e) => { cur = e; }); listen(o.scroll, 'pointerdown', (e) => { cur = e; }); listen(o.scroll, 'pointerleave', () => { cur = null; }); listen(o.scroll, 'pointerup', () => { if (touch) cur = null; }); listen(o.scroll, 'pointercancel', () => { cur = null; });
    const c = { ...o, nodes, words, pics, step, touch, view, on: listen, el: (id) => els.get(id), loop: (f) => loops.push(f), stop: (f) => ends.push(f), reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
      at: () => { if (!cur) return null; const r = o.root.getBoundingClientRect(); return { x: (cur.clientX - r.left) / o.k, y: (cur.clientY - r.top) / o.k }; }, sees: (y, m = 0) => { const v = view(); return y > v.top + m && y < v.top + v.h - m; } };
    PLAY[o.key](c); const tick = (t) => { if (!on) return; const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; loops.forEach((f) => f(dt)); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick);
    return () => { on = false; cancelAnimationFrame(raf); off.forEach((f) => f()); ends.forEach((f) => f()); };
  }
  // what a board plays until he picks something else: 51 has its hidden row because he asked for it, the others wait for his pick
  root.RP = { list: (id) => FOR[id] || [], prep, first: (id) => (FOR[id] === IDIOT && id === 'Now51' ? 'strike' : ''), start };
})(window);
