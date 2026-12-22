// Stretch wordmark engine. No dependencies. Give it a config, the pointer and time; it gives back a warp.
//
// The idea: the word is a rubber strip pinned at both ends. A density says how much room each place along
// the word gets. More room at the wide spot means less everywhere else, so the total width never changes.
// The running total of that density is the map from where a point sits in the drawing to where it lands.
(function (root) {
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const mix = (a, b, t) => a + (b - a) * t;
  const N = 480;            // samples along the word when drawing
  const M = 160;            // samples when solving for the wide spot
  const LN2 = Math.log(2);

  // ---- easing, for the load in only
  function bezier(x1, y1, x2, y2) {
    const f = (a, b, t) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
    return (x) => {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; }
      return f(y1, y2, t);
    };
  }
  const EASES = {
    slow: { name: 'Slow down', css: [0.16, 1, 0.3, 1] },
    natural: { name: 'Natural', css: [0.4, 0, 0.2, 1] },
    even: { name: 'Even', css: [0, 0, 1, 1] },
    past: { name: 'Past and back', css: [0.34, 1.5, 0.64, 1] }
  };

  // ---- the pull of the wide spot at a distance d (1 at the centre, a half at `reach`)
  function pull(d, c) {
    const lean = c.lean / 100;                      // to the right when above 0
    const r = Math.max(0.004, (c.reach / 100) * (d > 0 ? 1 + lean * 0.9 : 1 - lean * 0.9));
    return Math.exp(-LN2 * Math.pow(Math.abs(d) / r, c.peak));
  }

  // ---- density along the word. spots: [{ at, a }] with at 0 to 1 and a 0 to 1. Mean is 1.
  function density(c, spots, letters, n, out) {
    const s = clamp(c.stretch / 100, 0, 1);
    let A = 0; for (const p of spots) A = Math.max(A, p.a);
    const strips = c.steps > 0 ? Math.round(64 * Math.pow(4 / 64, c.steps / 100)) : 0; // 64 fine strips down to 4 coarse ones
    let sum = 0;
    for (let i = 0; i < n; i++) {
      let u = (i + 0.5) / n;
      if (strips > 0) u = (Math.floor(u * strips) + 0.5) / strips;
      let e = 0;
      for (const p of spots) if (p.a > 0) e = Math.max(e, (p.a / (A || 1)) * pull(u - p.at, c));
      out[i] = c.way === 'narrow' ? 1 - 0.985 * e : e;
      sum += out[i];
    }
    const mean = sum / n || 1, k = s * A;
    for (let i = 0; i < n; i++) out[i] = 1 - k + (k * out[i]) / mean;
    // whole letters: every letter takes the average of its own stretch and keeps its shape
    const whole = 1 - c.bend / 100;
    if (whole > 0 && letters) {
      for (const [a, b] of letters) {
        const i0 = Math.round(a * n), i1 = Math.round(b * n); let t = 0;
        for (let i = i0; i < i1; i++) t += out[i];
        t /= Math.max(1, i1 - i0);
        for (let i = i0; i < i1; i++) out[i] = mix(out[i], t, whole);
      }
    }
    // nothing ever reaches zero width, so no letter vanishes
    sum = 0; for (let i = 0; i < n; i++) { out[i] = Math.max(out[i], 0.012); sum += out[i]; }
    for (let i = 0; i < n; i++) out[i] *= n / sum;
    return out;
  }
  function total(d, n, out) { out[0] = 0; for (let i = 0; i < n; i++) out[i + 1] = out[i] + d[i] / n; return out; }
  function at(F, n, u) {
    if (u <= 0) return u; if (u >= 1) return 1 + (u - 1);
    const x = u * n, i = Math.floor(x); return F[i] + (F[i + 1] - F[i]) * (x - i);
  }

  const sd = new Float64Array(M), sF = new Float64Array(M + 1);
  // where in the drawing the wide spot has to be so that it lands under the pointer
  function solve(c, p, a, letters) {
    let lo = 0, hi = 1;
    for (let k = 0; k < 13; k++) {
      const m = (lo + hi) / 2;
      total(density(c, [{ at: m, a }], letters, M, sd), M, sF);
      if (at(sF, M, m) < p) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  }

  // ---- follow: glide starts at once and slows down; spring eases in and can go past
  function followConstants(c) {
    const T = Math.max(0.03, c.time / 1000), zeta = 1 - 0.8 * (c.past / 100);
    if (c.follow === 'glide') return { rate: 3 / T };                 // 95 percent there after T
    const w = 4.744 / T; return { stiffness: w * w, damping: 2 * zeta * w, mass: 1, zeta };
  }

  // ---- liquify: a soft brush that pushes the drawn word around, after the stretch. Works in page pixels at the
  // 1461 design width. Every tool fades to nothing at the brush edge, so nothing outside it moves.
  const REF = 1432.6;       // the word's width at the design width
  // blobs: [{ x, y, w, vx, vy }] with the centre in pixels, w its share of the strength and v the travel, -1 to 1
  function liquify(c, blobs, time) {
    const R = c.liqSize / 2, o = Math.pow(2, c.liqOval / 100), rx = R * o, ry = R / o;
    const n = mix(1.5, 4, c.liqSoft / 100), b = 0.9 * (c.liqBloat / 100), ax = c.liqAxis < 0 ? 1 + c.liqAxis / 100 : 1, ay = c.liqAxis > 0 ? 1 - c.liqAxis / 100 : 1;
    const twirl = (c.liqTwirl / 100) * 2.1, push = (c.liqPush / 100) * 0.46, wave = (c.liqRipple / 100) * 0.3 * Math.min(ry, 260);
    const k = (2 * Math.PI) / Math.max(10, c.liqWave), phase = 2 * Math.PI * c.liqRate * time;
    return (x, y) => {
      let mx = 0, my = 0;
      for (const p of blobs) {
        const dx = x - p.x, dy = y - p.y, s = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry);
        if (s >= 1) continue;
        const g = Math.pow(1 - s, n) * p.w;
        mx += dx * b * g * ax; my += dy * b * g * ay;
        if (twirl) { const t = twirl * g, C = Math.cos(t) - 1, Q = Math.sin(t), u = dx / rx, w = dy / ry; mx += (u * C - w * Q) * rx; my += (u * Q + w * C) * ry; }
        if (push) { mx += push * rx * p.vx * g; my += push * ry * p.vy * g; }
        if (wave) my += wave * Math.sin(k * x - phase) * g;
      }
      return [mx, my];
    };
  }
  // keep the outer ends where they are: a point on the margin never moves and none crosses it
  const pin = (d, m) => { const a = Math.abs(m); return a < 1e-6 ? d : d <= 0 ? d : d + m * (1 - Math.exp(-d / a)); };
  function place(c, f, X, Y, W) {
    const [mx, my] = f(X, Y); let x = X + mx;
    if (c.liqHold) x = X < W / 2 ? pin(X, mx) : W - pin(W - X, -mx);
    return [x, Y + my];
  }

  function create(cfg, letters) {
    let c = cfg;
    const st = { x: 0.5, vx: 0, y: 0.5, vy: 0, a: 0, idle: 0, t: 0, out: 0, speed: 0, lastX: 0.5, p: null, intro: Infinity, bx: 0.5, bvx: 0, by: 0.5, bvy: 0, la: 0, lva: 0, lspeed: 0, trail: [] };
    const D = new Float64Array(N), F = new Float64Array(N + 1), DY = new Float64Array(N), FY = new Float64Array(N + 1);
    const shapeP = (p) => {
      // edge margin, then the pointer curve. 1 follows evenly, 3 lingers in the middle and hurries at the ends
      const e = c.margin / 100; p = clamp(p, 0, 1);
      const s = (p - 0.5) * 2; const q = Math.sign(s) * Math.pow(Math.abs(s), c.curve) / 2 + 0.5;
      return mix(e, 1 - e, q);
    };
    function toward(k, vk, target, dt, f = followConstants(c)) {
      if (f.rate) { const n = target + (st[k] - target) * Math.exp(-f.rate * dt); st[vk] = (n - st[k]) / dt; st[k] = n; return; }
      const h = dt / 4;
      for (let i = 0; i < 4; i++) { st[vk] += (f.stiffness * (target - st[k]) - f.damping * st[vk]) * h; st[k] += st[vk] * h; }
    }
    // pointer: { x, y } in 0 to 1 across the word, or null when it is away
    function step(dt, pointer) {
      if (!(dt > 0)) return;
      st.t += dt; if (st.intro < Infinity) st.intro += dt;
      const on = !!pointer;
      if (on) { st.out = 0; if (st.a < 0.004 && !st.p) { st.x = shapeP(pointer.x); st.y = pointer.y; st.vx = st.vy = 0; } st.p = { ...pointer }; }
      else st.out += dt;
      const waiting = !on && st.out < c.wait / 1000;
      const keep = !on && c.leave === 'hold';
      if (st.p) { toward('x', 'vx', shapeP(st.p.x), dt); toward('y', 'vy', clamp(st.p.y, 0, 1), dt); }
      // speed: how fast the wide spot travels, in words per second
      st.speed += (Math.min(1, Math.abs(st.vx) / 1.2) - st.speed) * (1 - Math.exp(-dt / 0.12));
      let goal = st.p && (on || waiting || keep) ? 1 : 0;
      goal *= mix(1, st.speed, c.speed / 100);
      const T = Math.max(0.001, (goal > st.a ? c.enter : c.exit) / 1000 / 3);
      st.a += (goal - st.a) * (1 - Math.exp(-dt / T));
      if (!on && !keep && !waiting && st.a < 0.004) { st.a = 0; st.p = null; }
      const idleGoal = c.idle === 'always' ? 1 : c.idle === 'away' && !on && !waiting && !keep ? 1 : 0;
      const Ti = Math.max(0.001, (idleGoal > st.idle ? c.enter : c.exit) / 1000 / 3);
      st.idle += (idleGoal - st.idle) * (1 - Math.exp(-dt / Ti));
      brush(dt, on, waiting, keep, idleGoal);
    }
    // the brush has its own follow and its own strength, so it can run ahead of the stretch or lag behind it
    function brush(dt, on, waiting, keep, idleGoal) {
      const sweep = 0.5 + (Math.sin((Math.PI * st.t) / Math.max(0.2, c.sweep)) * c.range) / 200;
      const here = on || waiting || keep, p = here && st.p ? st.p : idleGoal ? { x: sweep, y: 0.5 } : null;
      const wob = { follow: 'spring', past: c.liqWobble };
      if (p) {
        const ty = c.liqPath === 'across' ? c.liqLevel / 100 : clamp(p.y, -0.3, 1.3);
        if (Math.abs(st.la) < 0.004 && Math.abs(st.lva) < 0.02) { st.bx = p.x; st.by = ty; st.bvx = st.bvy = 0; st.trail.length = 0; }
        const f = followConstants({ ...wob, time: c.liqTime });
        toward('bx', 'bvx', p.x, dt, f); toward('by', 'bvy', ty, dt, f);
      } else { st.bvx *= Math.exp(-dt / 0.1); st.bvy *= Math.exp(-dt / 0.1); }
      st.lspeed += (Math.min(1, Math.hypot(st.bvx, st.bvy * 0.25) / 0.8) - st.lspeed) * (1 - Math.exp(-dt / 0.12));
      let goal = c.liq && p ? (here ? 1 : c.idleAmount / 100) : 0; goal *= mix(1, st.lspeed, c.liqMove / 100);
      toward('la', 'lva', goal, dt, followConstants({ ...wob, time: goal > st.la ? c.liqIn : c.liqOut }));
      if (!goal && Math.abs(st.la) < 0.002 && Math.abs(st.lva) < 0.02) { st.la = 0; st.lva = 0; }
      st.trail.push([st.t, st.bx, st.by, st.bvx, st.bvy]); while (st.trail.length > 1 && st.trail[1][0] < st.t - c.liqTrail / 1000) st.trail.shift();
    }
    function blobs(H, a) {
      const T = c.liqTrail / 1000, K = T > 0.02 && st.trail.length > 1 ? 7 : 1, out = []; let sum = 0, j = st.trail.length - 1;
      const soft = (v) => v / Math.sqrt(1 + v * v);
      for (let i = 0; i < K; i++) {
        const when = st.t - (T * i) / Math.max(1, K - 1); while (j > 0 && st.trail[j][0] > when + 1e-9) j--;
        const q = st.trail[Math.max(0, j)] || [0, st.bx, st.by, st.bvx, st.bvy], w = 1 - i / K; sum += w;
        out.push({ x: q[1] * REF, y: q[2] * H, w: w * a, vx: soft(q[3] * 1.6), vy: soft(q[4] * 0.5) });
      }
      for (const b of out) b.w /= sum; return out;
    }
    function spots() {
      const list = [];
      if (st.a > 0) list.push({ at: st.x, a: st.a });
      if (st.idle > 0.002) list.push({ at: 0.5 + (Math.sin((Math.PI * st.t) / Math.max(0.2, c.sweep)) * c.range) / 200, a: (st.idle * c.idleAmount) / 100 });
      const T = c.introTime / 1000;
      if (c.intro && st.intro < (c.introWait / 1000) + T) {
        const e = bezier(...EASES[c.introEase].css)(clamp((st.intro - c.introWait / 1000) / T, 0, 1));
        const from = { left: 0, middle: 0.5, right: 1 }[c.introFrom];
        const left = 1 - e;
        for (const p of list) p.a *= clamp(e, 0, 1);
        list.push({ at: left < 0 ? 1 - from : from, a: clamp((Math.abs(left) * c.introAmount) / 100, 0, 1), raw: true });
      }
      return list;
    }
    function frame() {
      const track = c.track / 100;
      const list = spots().filter((s) => s.a > 0.0005).map((s) => {
        const p = clamp(s.at, 0, 1); if (s.raw || track <= 0) return { at: p, a: s.a };
        return { at: mix(p, solve(c, p, s.a, letters), track), a: s.a };
      });
      total(density(list.some((s) => s.a) ? c : { ...c, stretch: 0 }, list, letters, N, D), N, F);
      const v = c.vertical / 100;
      if (v > 0 && st.a > 0) total(density({ ...c, stretch: c.stretch * v, steps: 0, bend: 100, lean: 0, reach: Math.max(c.reach, 12) }, [{ at: clamp(st.y, 0, 1), a: st.a }], null, N, DY), N, FY);
      let hi = 0, lo = Infinity; for (let i = 0; i < N; i++) { if (D[i] > hi) hi = D[i]; if (D[i] < lo) lo = D[i]; }
      const introT = st.intro - c.introWait / 1000;
      const la = st.la * (c.intro && st.intro < Infinity ? clamp(introT / (c.introTime / 1000), 0, 1) : 1);
      // liquid(H): the brush for a word H pixels tall at the design width, or null when there is nothing to do
      const liquid = c.liq && Math.abs(la) > 0.0005 ? (H) => { const f = liquify(c, blobs(H, la), st.t); return (X, Y) => place(c, f, X, Y, REF); } : null;
      return {
        liquid, brush: { x: st.bx, y: st.by, a: la },
        x: (u) => at(F, N, u), y: v > 0 && st.a > 0 ? (u) => at(FY, N, u) : (u) => u,
        density: D, widest: hi, narrowest: lo, still: st.a < 0.001 && !st.la && st.idle < 0.003 && !(c.intro && introT < c.introTime / 1000),
        opacity: c.intro && st.intro < Infinity ? clamp(c.introFade <= 0 ? (introT >= 0 ? 1 : 0) : introT / (c.introFade / 1000), 0, 1) : 1
      };
    }
    return {
      state: st, step, frame, set: (n) => { c = n; },
      reset: () => Object.assign(st, { bx: 0.5, bvx: 0, by: 0.5, bvy: 0, la: 0, lva: 0, lspeed: 0, trail: [], x: 0.5, vx: 0, y: 0.5, vy: 0, a: 0, idle: 0, t: 0, out: 0, speed: 0, p: null, intro: Infinity }),
      load: () => { st.intro = 0; }
    };
  }

  // ---- the word: outlines cut into short pieces so straight diagonals can bend
  function word(font, size, tracking, extra) {
    // tracking: percent of the size after each letter, as Figma has it
    const k = size / 1000, letters = 'CDWK'.split(''), pts = [], spans = []; let pen = 0;
    letters.forEach((ch, i) => {
      const [adv, d] = font[ch];
      const contours = cut(d).map((ct) => ct.map(([x, y]) => [pen + x * k, -y * k]));
      let a = Infinity, b = -Infinity; for (const ct of contours) for (const [x] of ct) { a = Math.min(a, x); b = Math.max(b, x); }
      pts.push(contours); spans.push([a, b]);
      pen += adv * k + ((tracking[i] + extra) / 100) * size + ((font.kern && font.kern[ch + letters[i + 1]]) || 0) * k;
    });
    let y0 = Infinity, y1 = -Infinity; for (const g of pts) for (const ct of g) for (const [, y] of ct) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const x0 = Math.min(...spans.map((s) => s[0])), x1 = Math.max(...spans.map((s) => s[1])), w = x1 - x0;
    const edge = spans.map((s, i) => (i ? (spans[i - 1][1] + s[0]) / 2 : x0)); edge.push(x1);
    return {
      width: w, left: x0, top: y0, height: y1 - y0,
      glyphs: pts.map((g) => g.map((ct) => ct.map(([x, y]) => [(x - x0) / w, (y - y0) / (y1 - y0)]))),
      letters: edge.slice(0, -1).map((e, i) => [(e - x0) / w, (edge[i + 1] - x0) / w])
    };
  }
  function cut(d) {
    const out = []; let cur = null, x = 0, y = 0, sx = 0, sy = 0;
    const re = /([MLHVQZ])([^MLHVQZ]*)/g; let m;
    const line = (nx, ny) => {
      const n = Math.ceil(Math.hypot(nx - x, ny - y) / (nx === x || ny === y ? 10 : 5)) || 1;
      for (let i = 1; i <= n; i++) cur.push([x + ((nx - x) * i) / n, y + ((ny - y) * i) / n]); x = nx; y = ny;
    };
    while ((m = re.exec(d))) {
      const a = (m[2].match(/-?[\d.]+/g) || []).map(Number);
      if (m[1] === 'M') { [x, y] = a; sx = x; sy = y; cur = [[x, y]]; out.push(cur); for (let i = 2; i < a.length; i += 2) line(a[i], a[i + 1]); }
      if (m[1] === 'L') for (let i = 0; i < a.length; i += 2) line(a[i], a[i + 1]);
      if (m[1] === 'H') for (const v of a) line(v, y);
      if (m[1] === 'V') for (const v of a) line(x, v);
      if (m[1] === 'Q') for (let i = 0; i < a.length; i += 4) {
        const [cx, cy, ex, ey] = a.slice(i, i + 4), n = Math.ceil((Math.hypot(cx - x, cy - y) + Math.hypot(ex - cx, ey - cy)) / 4), px = x, py = y;
        for (let j = 1; j <= n; j++) { const t = j / n, q = 1 - t; cur.push([q * q * px + 2 * q * t * cx + t * t * ex, q * q * py + 2 * q * t * cy + t * t * ey]); }
        x = ex; y = ey;
      }
      if (m[1] === 'Z' && (x !== sx || y !== sy)) line(sx, sy);
    }
    return out;
  }
  // draw into a canvas context. box: { x, y, w, h } in the context's units; squash 1 is full height, held at the bottom
  function draw(ctx, w, fr, box, squash) {
    const k = REF / box.w, liq = fr.liquid && fr.liquid(box.h * k);
    ctx.beginPath();
    for (const g of w.glyphs) for (const ct of g) {
      for (let i = 0; i < ct.length; i++) {
        let u = box.w * fr.x(ct[i][0]), q = box.h * fr.y(ct[i][1]);
        if (liq) { const m = liq(u * k, q * k); u = m[0] / k; q = m[1] / k; }
        const X = box.x + u, Y = box.y + box.h - (box.h - q) * squash;
        if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
      }
      ctx.closePath();
    }
    ctx.fill('nonzero');
  }
  root.Stretch = { create, word, draw, density, total, pull, followConstants, bezier, EASES, N, REF, liquify };
})(typeof window === 'undefined' ? globalThis : window);
