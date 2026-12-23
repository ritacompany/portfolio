// The outline of a picture, read from its transparent edge, as three paths a border can be drawn along.
//   smooth  follows the edge closely, holes included
//   cut     straight scissor cuts round the whole thing, small gaps closed over
//   torn    the same outline with a ragged edge
// Everything is in a small picture space (w by h); the engine scales it to the size on the board.
(function (root) {
  const SIDE = 320, PAD = 30;
  function near(on, W, H) { // distance from every pixel to the closest one that is on (Felzenszwalb, exact)
    const big = 1e9, g = new Float64Array(W * H), n = Math.max(W, H), f = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
    for (let i = 0; i < g.length; i++) g[i] = on(i) ? 0 : big;
    const pass = (len, at) => {
      for (let q = 0; q < len; q++) f[q] = g[at(q)]; let k = 0; v[0] = 0; z[0] = -big * 9; z[1] = big * 9;
      for (let q = 1; q < len; q++) { let s; do { s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k]); } while (s <= z[k] && --k >= 0); k++; v[k] = q; z[k] = s; z[k + 1] = big * 9; }
      k = 0; for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; g[at(q)] = (q - v[k]) ** 2 + f[v[k]]; }
    };
    for (let x = 0; x < W; x++) pass(H, (q) => q * W + x); for (let y = 0; y < H; y++) pass(W, (q) => y * W + q);
    for (let i = 0; i < g.length; i++) g[i] = Math.sqrt(g[i]); return g;
  }
  function loops(F, W, H, iso) { // marching squares; the inside is always on the same hand, so holes come out with the opposite area
    const next = new Map(), t = (a, b) => { const d = b - a; return Math.abs(d) < 1e-9 ? 0.5 : (iso - a) / d; };
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
      const i = y * W + x, a = F[i], b = F[i + 1], c = F[i + W + 1], d = F[i + W], k = (a >= iso) | ((b >= iso) << 1) | ((c >= iso) << 2) | ((d >= iso) << 3); if (!k || k === 15) continue;
      const T = [2 * i, x + t(a, b), y], R = [2 * (i + 1) + 1, x + 1, y + t(b, c)], B = [2 * (i + W), x + t(d, c), y + 1], L = [2 * i + 1, x, y + t(a, d)], S = (p, q) => next.set(p[0], [p, q[0]]);
      switch (k) { case 1: S(L, T); break; case 2: S(T, R); break; case 3: S(L, R); break; case 4: S(R, B); break; case 5: S(L, T); S(R, B); break; case 6: S(T, B); break; case 7: S(L, B); break; case 8: S(B, L); break; case 9: S(B, T); break; case 10: S(T, R); S(B, L); break; case 11: S(B, R); break; case 12: S(R, L); break; case 13: S(R, T); break; case 14: S(T, L); break; }
    }
    const out = []; while (next.size) { let k = next.keys().next().value; const l = []; while (next.has(k)) { const [p, n] = next.get(k); next.delete(k); l.push([p[1], p[2]]); k = n; } if (l.length > 5) out.push(l); }
    return out;
  }
  const area = (l) => { let s = 0; for (let i = 0, j = l.length - 1; i < l.length; j = i++) s += l[i][0] * l[j][1] - l[j][0] * l[i][1]; return s / 2; };
  function thin(l, e) { // fewer points, never further than e from the line
    const cut = (a) => { if (a.length < 3) return a; const p = a[0], q = a[a.length - 1], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1e-9; let m = 0, k = 0; for (let i = 1; i < a.length - 1; i++) { const d = Math.abs(dx * (a[i][1] - p[1]) - dy * (a[i][0] - p[0])) / L; if (d > m) { m = d; k = i; } } return m > e ? [...cut(a.slice(0, k + 1)).slice(0, -1), ...cut(a.slice(k))] : [p, q]; };
    let far = 0, k = 0; l.forEach((p, i) => { const d = Math.hypot(p[0] - l[0][0], p[1] - l[0][1]); if (d > far) { far = d; k = i; } }); return [...cut(l.slice(0, k + 1)).slice(0, -1), ...cut([...l.slice(k), l[0]]).slice(0, -1)];
  }
  function ragged(l, step, amp) { // points every so often, pushed out by a repeatable amount
    const out = [], dir = area(l) > 0 ? 1 : -1; let s = 7, left = 0; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); if (!L) continue; let d = left; while (d < L) { const o = amp * rnd() ** 1.4; out.push([p[0] + dx * d / L - dy / L * o * dir, p[1] + dy * d / L + dx / L * o * dir]); d += step * (0.5 + rnd()); } left = d - L; }
    return out;
  }
  const path = (ls) => ls.map((l) => 'M' + l.map((p) => `${(p[0] - PAD + 0.5).toFixed(1)} ${(p[1] - PAD + 0.5).toFixed(1)}`).join('L') + 'Z').join('');
  function trace(im, iw, ih) {
    const k = SIDE / Math.max(iw, ih), w = Math.max(4, Math.round(iw * k)), h = Math.max(4, Math.round(ih * k)), W = w + PAD * 2, H = h + PAD * 2, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, PAD, PAD, w, h); const D = x.getImageData(0, 0, W, H).data, A = new Float64Array(W * H); let clear = 0;
    for (let i = 0; i < A.length; i++) A[i] = D[i * 4 + 3]; for (let yy = PAD; yy < PAD + h; yy++) for (let xx = PAD; xx < PAD + w; xx++) if (A[yy * W + xx] < 200) clear++;
    const min = w * h * 0.002, big = (ls, holes) => ls.filter((l) => (holes || area(l) > 0) && Math.abs(area(l)) > min);
    let sm = big(loops(A, W, H, 100), true); if (!sm.length) sm = [[[PAD, PAD], [PAD, PAD + h], [PAD + w, PAD + h], [PAD + w, PAD]]];
    const R = SIDE * 0.05, d1 = near((i) => A[i] >= 100, W, H), d2 = near((i) => d1[i] > R, W, H); let whole = big(loops(d2, W, H, R)); if (!whole.length) whole = sm.filter((l) => area(l) > 0); if (!whole.length) whole = sm;
    return { w, h, alpha: clear > w * h * 0.01, smooth: path(sm.map((l) => thin(l, 0.4))), cut: path(whole.map((l) => thin(l, SIDE * 0.013))), torn: path(whole.map((l) => ragged(thin(l, 1), SIDE * 0.016, SIDE * 0.022))) };
  }
  root.RX = { trace, STYLES: ['smooth', 'cut', 'torn'] };
})(window);
