// The shapes that come with the tool. Each is a path in its own size; finish() then finds the clear boxes inside it where
// words can sit. fit: middle keeps both ends and stretches between the two slice lines, all stretches the whole shape, own
// keeps its proportion. Circle, pill, rounded square and square are drawn by the cursor code itself.
import { readPath, writePath, moved, boxOf, safePath } from './svg.js';
const round = (n, a, b, tip = 0) => { // a wheel of n points between two circles; tip rounds them
  const p = []; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? b : a, t = Math.PI * i / n - Math.PI / 2; p.push([50 + r * Math.cos(t), 50 + r * Math.sin(t)]); } if (!tip) return 'M' + p.map((q) => q.join(' ')).join('L') + 'Z';
  const at = (q, o, k) => [q[0] + (o[0] - q[0]) * k, q[1] + (o[1] - q[1]) * k]; return p.map((q, i) => { const u = at(q, p[(i - 1 + p.length) % p.length], tip), v = at(q, p[(i + 1) % p.length], tip); return (i ? 'L' : 'M') + u.join(' ') + 'Q' + q.join(' ') + ' ' + v.join(' '); }).join('') + 'Z'; };
const squircle = () => { const p = []; for (let i = 0; i < 72; i++) { const t = Math.PI * 2 * i / 72, c = Math.cos(t), s = Math.sin(t); p.push([50 + 50 * Math.sign(c) * Math.abs(c) ** .5, 50 + 50 * Math.sign(s) * Math.abs(s) ** .5].join(' ')); } return 'M' + p.join('L') + 'Z'; };
const petals = (n) => { const R = 38, r = R * Math.sin(Math.PI / n) * 1.04, p = []; for (let i = 0; i < n; i++) { const t = 2 * Math.PI * (i - .5) / n - Math.PI / 2; p.push([50 + R * Math.cos(Math.PI / n) * Math.cos(t) , 50 + R * Math.cos(Math.PI / n) * Math.sin(t)]); } return `M${p[0].join(' ')}` + p.map((_, i) => `A${r} ${r} 0 0 1 ${p[(i + 1) % n].join(' ')}`).join('') + 'Z'; };
// how far each may be stretched before it stops looking like itself
const MOST = { squircle: 9, diamond: 2.4, blob: 2.4, flower: 1.9, burst: 1.8, star: 1.5, spark: 1.5, heart: 1.6, drop: 1.4, cloud: 2.2 };
const RAW = [
  ['ticket', 'Ticket', 'M6 0H94A6 6 0 0 1 100 6V15A7 7 0 0 0 100 29V38A6 6 0 0 1 94 44H6A6 6 0 0 1 0 38V29A7 7 0 0 0 0 15V6A6 6 0 0 1 6 0Z', 'middle', [12, 88]],
  ['tag', 'Tag', 'M7 0H72Q76 0 78.5 3L97 19Q100 22 97 25L78.5 41Q76 44 72 44H7A7 7 0 0 1 0 37V7A7 7 0 0 1 7 0Z', 'middle', [10, 70]],
  ['bubble', 'Bubble', 'M14 0H86A14 14 0 0 1 100 14V32A14 14 0 0 1 86 46H34L20 58Q18 59.5 18 57V46H14A14 14 0 0 1 0 32V14A14 14 0 0 1 14 0Z', 'middle', [36, 84]],
  ['cut', 'Cut corners', 'M12 0H88L100 12V32L88 44H12L0 32V12Z', 'middle', [14, 86]],
  ['hexagon', 'Hexagon', 'M25 0H75L100 43.300L75 86.600H25L0 43.300Z', 'middle', [26, 74]],
  ['squircle', 'Soft square', squircle(), 'all'],
  ['diamond', 'Diamond', 'M50 0L100 50L50 100L0 50Z', 'all'],
  ['blob', 'Blob', 'M58 2C78 4 98 20 99 44C100 66 90 80 74 91C56 103 30 99 15 85C1 71 -3 52 5 35C10 23 18 22 28 13C37 5 46 1 58 2Z', 'all'],
  ['flower', 'Flower', petals(8), 'all'],
  ['burst', 'Burst', round(14, 50, 40, .18), 'all'],
  ['star', 'Star', round(5, 50, 25, .14), 'all'],
  ['spark', 'Spark', 'M50 0C54 32 68 46 100 50C68 54 54 68 50 100C46 68 32 54 0 50C32 46 46 32 50 0Z', 'all'],
  ['heart', 'Heart', 'M50 92C20 70 0 52 0 28C0 11 12 0 27 0C37 0 45 5 50 14C55 5 63 0 73 0C88 0 100 11 100 28C100 52 80 70 50 92Z', 'all'],
  ['drop', 'Drop', 'M50 0C62 22 84 42 84 68A34 34 0 0 1 16 68C16 42 38 22 50 0Z', 'all'],
  ['cloud', 'Cloud', 'M24 62A24 22 0 0 1 17 19A20 20 0 0 1 45 9A24 22 0 0 1 82 17A23 23 0 0 1 80 62Z', 'all'],
  ['cat', 'Cat', 'M10 2Q12 0 15 2L34 15Q50 10 66 15L85 2Q88 0 90 2Q97 24 96 48C96 74 76 90 50 90C24 90 4 74 4 48Q3 24 10 2Z', 'own'],
  ['plus', 'Plus', 'M36 0H64V36H100V64H64V100H36V64H0V36H36Z', 'own', null, 'dot'],
  ['ring', 'Ring', 'M50 0A50 50 0 0 1 50 100A50 50 0 0 1 50 0ZM50 22A28 28 0 0 0 50 78A28 28 0 0 0 50 22Z', 'own', null, 'dot'],
  ['pointer', 'Pointer', 'M3 1L62 57Q65 60 61 61L37 63L51 93Q52 96 49 97L41 100Q38 101 37 98L24 67L6 83Q2 86 2 81L0 3Q0 -1 3 1Z', 'own', null, 'dot'],
];
export const BOXES = [['circle', 'Circle'], ['pill', 'Pill'], ['round', 'Rounded'], ['square', 'Square']];
// the biggest clear box of several proportions, near the middle where it can be
const G = 110, CLEAR = [.7, 1, 1.6, 2.6, 4, 6.5, 10];
export function finish(q) {
  const { d, w, h } = q, k = G / Math.max(w, h), W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k)), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.scale(W / w, H / h); g.fill(new Path2D(d)); const px = g.getImageData(0, 0, W, H).data, sum = new Int32Array((W + 1) * (H + 1)); let full = 0;
  for (let y = 0; y < H; y++) { let row = 0; for (let x = 0; x < W; x++) { if (px[(y * W + x) * 4 + 3] > 250) { row++; full++; } sum[(y + 1) * (W + 1) + x + 1] = sum[y * (W + 1) + x + 1] + row; } }
  const clear = (x0, y0, x1, y1) => x0 >= 0 && y0 >= 0 && x1 <= W && y1 <= H && sum[y1 * (W + 1) + x1] - sum[y0 * (W + 1) + x1] - sum[y1 * (W + 1) + x0] + sum[y0 * (W + 1) + x0] === (x1 - x0) * (y1 - y0), rooms = [];
  for (const a of CLEAR) { let best = null; for (let cy = 1; cy < H; cy++) for (let cx = 1; cx < W; cx++) { const off = Math.hypot((cx - W / 2) / W, (cy - H / 2) / H), fits = (r) => { const hw = r * Math.sqrt(a) / 2, hh = r / Math.sqrt(a) / 2; return clear(Math.floor(cx - hw), Math.floor(cy - hh), Math.ceil(cx + hw), Math.ceil(cy + hh)); }; let lo = 0, hi = G * 1.5; const need = best ? best.score / Math.max(.05, 1 - off * 1.4) : 2; if (!fits(need)) continue; lo = need; for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; if (fits(m)) lo = m; else hi = m; } const score = lo * Math.max(.05, 1 - off * 1.4); if (!best || score > best.score + .01) best = { score, cx, cy, w: lo * Math.sqrt(a), h: lo / Math.sqrt(a) }; }
    if (best && best.w * best.h > W * H * .012) { let { cx, cy } = best; if (Math.abs(cx - W / 2) < 1.6) cx = W / 2; if (Math.abs(cy - H / 2) < 1.6) cy = H / 2; const s = .985; rooms.push([(cx - best.w * s / 2) / W * w, (cy - best.h * s / 2) / H * h, best.w * s / W * w, best.h * s / H * h].map((v) => Math.round(v * 100) / 100)); } }
  // the longest straight stretch: columns that look the same as their neighbour, so the shape can be made longer there
  let slice = q.slice; if (slice === undefined) { const same = (x) => { for (let y = 0; y < H; y++) if ((px[(y * W + x) * 4 + 3] > 127) !== (px[(y * W + x - 1) * 4 + 3] > 127)) return false; return true; }; let run = 0, best = [0, 0]; for (let x = 1; x <= W; x++) { if (x < W && same(x)) run++; else { if (run > best[1] - best[0]) best = [x - 1 - run, x - 1]; run = 0; } } if (best[1] - best[0] > W * .12) { const t = (best[1] - best[0]) * .12 + 1, r = (v) => Math.round(v / W * w * 100) / 100; slice = [r(best[0] + t), r(best[1] - t)]; } }
  return { ...q, rooms, full: full / (W * H), ...(slice ? { slice } : {}) };
}
const tidy = (d) => { const s = readPath(d), [x, y, w, h] = boxOf(s), r = (v) => Math.round(v * 100) / 100; return { d: writePath(moved(s, [1, 0, 0, 1, -x, -y])), w: r(w), h: r(h), dx: x }; };
export const OWN = Object.fromEntries(RAW.map(([id, name, d, fit, slice, only]) => { const t = tidy(d); return [id, finish({ id, name, d: t.d, w: t.w, h: t.h, fit, most: MOST[id] || 6, slice: slice ? slice.map((v) => v - t.dx) : null, dot: true, label: only !== 'dot' })]; }));
// a shape that comes from the store or a file is checked again before it is used
export function check(q) {
  const id = String(q?.id || ''); if (!/^(own-[a-z0-9]{1,24}|abs-\d{1,3}-\d)$/.test(id) || !safePath(q.d) || !(q.w > 0 && q.w <= 101) || !(q.h > 0 && q.h <= 101)) return null;
  let s = finish({ id, name: String(q.name || 'My shape').slice(0, 40), d: q.d, w: +q.w, h: +q.h, fit: 'own', mine: true, at: +q.at || 0 }), roomy = s.rooms.length > 0; if (s.slice) s.fit = 'middle'; return { ...s, dot: q.dot !== false || !roomy, label: roomy && q.label !== false, roomy };
}

// the big set (Abstract Shapes by Woohoo), from pack.js beside the page. It is not in this repo: see README.md
export const isPack = (id) => /^abs-\d{1,3}-\d$/.test(id);
export const readPack = (p) => { const out = new Map(); (p?.shapes || []).forEach((v, i) => v.forEach(([d, w, h, rooms], k) => { if (safePath(d)) out.set(`abs-${i + 1}-${k + 1}`, { id: `abs-${i + 1}-${k + 1}`, n: i + 1, of: v.length, name: 'Abstract ' + (i + 1) + (v.length > 1 ? ', version ' + (k + 1) : ''), d, w, h, rooms, fit: 'own', slice: null, cap: 260, dot: true, label: rooms.length > 0 }); })); return out; };
