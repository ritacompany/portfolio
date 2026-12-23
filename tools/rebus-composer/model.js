// Rebus composer model: every change the tool can make to a board, as plain functions on plain data.
// No DOM here, so each one can be tested on its own. engine.js measures, this file edits.
(function (root) {
  const E = root.RE;
  let seq = Date.now() % 1e7;
  const uid = (p = 'n') => p + (seq++).toString(36);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  const D = Math.PI / 180;

  // ---------- reading a board
  const all = (b) => [...b.rows.flatMap((r) => r.items), ...b.free];
  function find(b, id) {
    for (const row of b.rows) { const i = row.items.findIndex((x) => x.id === id); if (i >= 0) return { it: row.items[i], row, i }; }
    const i = b.free.findIndex((x) => x.id === id); return i >= 0 ? { it: b.free[i], row: null, i } : null;
  }
  const isPic = (i) => i.k === 'p', isText = (i) => i.k === 't', isCut = E.isCut;
  const live = (row) => row.items.filter((i) => !i.off);
  const capOf = (row) => Math.max(0, ...live(row).filter(isText).map((i) => E.size(i).h));
  function cols(W) { // the site grid: 12 columns, then 8, then 4
    const [m, n, g] = W >= 1100 ? [40, 12, 40] : W >= 600 ? [32, 8, 24] : [20, 4, 16];
    const pitch = (W - 2 * m + g) / n; return { m, n, g, pitch, w: pitch - g, at: Array.from({ length: n }, (_, i) => m + i * pitch) };
  }
  // tags in reading order: one entry per unit that has words in the lines
  function tags(b) {
    const by = new Map();
    [...b.rows].sort((p, q) => p.y - q.y).forEach((row) => live(row).forEach((i) => {
      if (isText(i) && /[\p{L}\p{N}]/u.test(i.s)) { if (!by.has(i.u)) by.set(i.u, { u: i.u, rows: [] }); const t = by.get(i.u); if (!t.rows.includes(row)) t.rows.push(row); }
    }));
    return [...by.values()];
  }
  function ownerOf(row, it) { // the tag a picture in a line belongs to: its own word, the one before it, or the next
    const its = live(row), n = its.indexOf(it), has = (x) => isText(x) && /[\p{L}\p{N}]/u.test(x.s);
    if (its.some((x) => has(x) && x.u === it.u)) return it.u;
    for (let k = n - 1; k >= 0; k--) if (has(its[k])) return its[k].u;
    for (let k = n + 1; k < its.length; k++) if (has(its[k])) return its[k].u;
    return null;
  }
  function pictures(b) { // reading order
    const pos = new Map(E.layout(b).map((n) => [n.it.id, n])), out = [];
    b.rows.forEach((row) => live(row).filter(isPic).forEach((it) => out.push({ it, row, u: ownerOf(row, it) })));
    const F = b.free.filter((i) => isPic(i) && !i.off), C = F.some(isCut) ? cellsOf(b) : null, home = (i) => { const c = C && isCut(i) && C.find((c) => c.row && c.mem.includes(i)), t = c && live(c.row).find(isText); return t ? t.u : null; }; // a cutout belongs to the tag whose row it lies in
    F.forEach((it) => out.push({ it, row: null, u: home(it) }));
    return out.sort((p, q) => { const a = pos.get(p.it.id), c = pos.get(q.it.id); return Math.abs(a.cy - c.cy) > 30 ? a.cy - c.cy : a.cx - c.cx; });
  }

  // ---------- words as cells, so a letter can be a letter or a picture
  const styleKey = (i) => [i.f, i.wt, i.fs, i.tr, i.sx, i.sy, i.sl, i.c, i.rot, i.oy].join();
  const seg = (row, u) => { const n = row.items.map((i, k) => (i.u === u ? k : -1)).filter((k) => k >= 0); return n.length ? { a: n[0], items: row.items.slice(n[0], n[n.length - 1] + 1) } : null; };
  // two words of one tag drawn as separate pieces: the gap between them reads as a space
  const spaced = (i, p) => { if (!p || !(isText(i) || i.let) || !(isText(p) || p.let) || (isText(p) && / $/.test(p.s)) || (isText(i) && /^ /.test(i.s))) return false; const t = isText(i) ? i : isText(p) ? p : null; return !!t && (i.gap || 0) > 0.15 * t.fs * t.sx; };
  function cells(row, u) {
    const s = seg(row, u); if (!s) return [];
    return s.items.flatMap((i, n) => [...(spaced(i, s.items[n - 1]) ? [{ ch: ' ', sp: i.gap }] : []), ...(isText(i) ? [...i.s].map((ch, k) => ({ ch, src: i, first: !k })) : [{ ch: i.let || '', pic: i, src: null }])]);
  }
  function build(row, u, cs) {
    const s = seg(row, u); if (!s) return; const out = [], used = new Set(); let cur = null, sp = null;
    for (const c of cs) {
      if (c.sp != null) { sp = c.sp; cur = null; continue; }
      if (c.pic) { if (sp != null) c.pic.gap = sp; sp = null; out.push(c.pic); cur = null; continue; }
      if (cur && styleKey(cur) === styleKey(c.src)) { cur.s += c.ch; continue; }
      cur = { ...c.src, s: c.ch }; if (used.has(c.src.id)) { cur.id = uid('e'); cur.gap = letGap(c.src); } used.add(c.src.id); if (sp != null) cur.gap = sp; else if (out.length && isText(out[out.length - 1]) && cur.gap > 0.15 * cur.fs * cur.sx) cur.gap = letGap(cur); sp = null;
      out.push(cur);
    }
    if (out.length && s.items[0]) out[0].gap = s.items[0].gap;
    row.items.splice(s.a, s.items.length, ...out);
  }
  const letGap = (t) => +(t.tr * t.fs * t.sx * 0.35).toFixed(2);
  const word = (row, u) => cells(row, u).map((c) => c.ch).join('');
  function setWord(row, u, next) { // keeps letter pictures either side of the change
    const cs = cells(row, u), from = cs.map((c) => c.ch), to = [...next]; let p = 0, q = 0;
    while (p < from.length && p < to.length && from[p] === to[p]) p++;
    while (q < from.length - p && q < to.length - p && from[from.length - 1 - q] === to[to.length - 1 - q]) q++;
    const src = (cs.slice(0, p + 1).reverse().find((c) => c.src) || cs.find((c) => c.src) || {}).src; if (!src) return;
    const mid = to.slice(p, to.length - q).map((ch) => ({ ch, src }));
    const r = [...cs.slice(0, p), ...mid, ...cs.slice(cs.length - q)];
    build(row, u, r.length ? r : [{ ch: '', src }]);
  }
  const LET = { O: 'circle', Q: 'circle', C: 'circle', A: 'triangle', V: 'triangle', I: 'pill', L: 'square', T: 'square', D: 'arch', U: 'arch', N: 'arch', E: 'square', S: 'blob' };
  function letterToPic(b, row, u, n, proto) {
    const cs = cells(row, u), c = cs[n]; if (!c || c.pic || !c.ch.trim()) return null;
    const t = c.src, h = E.size(t).h, w = E.size({ ...t, s: c.ch }).w, sh = LET[c.ch.toUpperCase()] || 'square';
    const pic = { k: 'p', id: uid('e'), z: (t.z || 0), w: +Math.max(w * 0.96, h * 0.3).toFixed(2), h: +h.toFixed(2), rot: 0, bg: t.c, gap: letGap(t), oy: t.oy || 0, let: c.ch, u, tag: t.tag, shape: sh, ...(proto || {}) };
    cs[n] = { ch: c.ch, pic, src: null }; build(row, u, cs); return pic;
  }
  function picToLetter(row, u, id) {
    const cs = cells(row, u), n = cs.findIndex((c) => c.pic && c.pic.id === id); if (n < 0) return null;
    const pic = cs[n].pic, near = cs.slice(0, n).reverse().find((c) => c.src) || cs.slice(n).find((c) => c.src);
    if (!near || !pic.let) return null;
    cs[n] = { ch: pic.let, src: near.src }; build(row, u, cs); return { n, pic };
  }

  // ---------- one chip per piece of text: read it, change it, add one, take one out, bring it back
  function pieces(b) {
    const t = tags(b).map((x) => ({ u: x.u, s: x.rows.map((r) => word(r, x.u)).join(' ').replace(/\s+/g, ' ').trim() }));
    b.free.filter((i) => isText(i) && !i.off && i.s.trim()).sort((p, q) => p.cy - q.cy || p.cx - q.cx).forEach((i) => t.push({ u: i.u, s: i.s, small: !!i.lab, free: true })); return t;
  }
  function setPiece(b, u, next) {
    const f = b.free.find((i) => i.u === u && isText(i)); if (f) { f.s = next; return; }
    const rows = [...b.rows].sort((p, q) => p.y - q.y).filter((r) => live(r).some((i) => i.u === u && isText(i))); if (!rows.length) return;
    const L = rows.map((r) => word(r, u)), was = L.join(' '); if (rows.length === 1) { setWord(rows[0], u, next); return; }
    let p = 0, q = 0; while (p < was.length && p < next.length && was[p] === next[p]) p++; while (q < was.length - p && q < next.length - p && was[was.length - 1 - q] === next[next.length - 1 - q]) q++;
    let at = 0; for (let n = 0; n < L.length; n++) { const end = at + L[n].length; if (p <= end && was.length - q <= end) { setWord(rows[n], u, was.slice(at, p) + next.slice(p, next.length - q) + was.slice(was.length - q, end)); return; } at = end + 1; }
    const w = next.split(' '), per = Math.ceil(w.length / rows.length); rows.forEach((r, n) => setWord(r, u, w.slice(n * per, (n + 1) * per).join(' '))); // the change ran over a line end: share the words out again
  }
  function addPiece(b, s, u = uid('u')) {
    const R = pitchRows(b), l = R[R.length - 1], t = l && [...R].reverse().flatMap((r) => r.items).find((i) => isText(i) && !i.off), p = pitch(b) || (l ? capOf(l) * 1.4 : 120), g = cols(b.W);
    const it = { ...(t ? clone(t) : { k: 't', f: 'Satoshi', wt: 500, fs: b.W / 10, tr: -0.03, sx: 1, sy: 1, sl: 0, c: '#f2f1f8', rot: 0 }), id: uid('e'), s, gap: 0, oy: 0, z: Math.max(0, ...all(b).map((i) => i.z || 0)) + 1, u }; delete it.gid; delete it.lock;
    const C = cellsOf(b); if (C) { const W = C.filter((c) => c.row), s = W[W.length - 2] || W[W.length - 1], w = s.row.items.find(isText) || t, y0 = C.end; Object.assign(it, { c: w.c }); shiftBelow(b, y0, s.h); copyCell(b, s, y0, true); const row = { id: uid('r'), al: s.row.al, rot: 0, x: s.row.x, y: 0, items: [it] }; row.y = y0 + midOf(s.row) - s.top + capOf(row) / 2; if (s.row.x0 != null) { row.x0 = s.row.x0; row.al0 = s.row.al0; } b.rows.push(row); return it.id; }
    const y = l ? l.y + p : 160, row = { id: uid('r'), al: l ? l.al : 'l', rot: 0, x: l ? l.x : g.m, y, items: [it] };
    if (row.al === 'l' && !(b.place === 'left' || R.every((r) => Math.abs(r.x - R[0].x) < 2))) { const w = E.size(it).w, prev = l ? l.x : -1, ok = g.at.filter((x) => x + w <= b.W - g.m + 1 && Math.abs(x - prev) > 4); row.x = ok.length ? ok[R.length % ok.length] : g.m; }
    b.rows.push(row); b.H = Math.max(b.H, Math.round(b.H + p)); return it.id;
  }
  function cutPiece(b, u) { // the line closes up; the whole line is kept so it can come back as it was
    const P = pieces(b), n = P.findIndex((x) => x.u === u); if (n < 0) return; b.cut = b.cut || []; const e = { u, s: P[n].s, n, lines: [], free: b.free.filter((i) => i.u === u) }; b.free = b.free.filter((i) => i.u !== u);
    for (const row of [...b.rows]) {
      if (!row.items.some((i) => i.u === u)) continue; const others = tags({ rows: [row] }).some((t) => t.u !== u), y = row.y, p = pitch(b);
      if (others) { const at = row.items.findIndex((i) => i.u === u); e.lines.push({ into: row.id, at, items: row.items.filter((i) => i.u === u) }); row.items = row.items.filter((i) => i.u !== u); continue; }
      const C = cellsOf(b), c = C && C.length > 3 && C.find((x) => x.row === row); b.rows.splice(b.rows.indexOf(row), 1);
      if (c) { b.free = b.free.filter((i) => !c.mem.includes(i)); e.lines.push({ row, cell: { n: C.indexOf(c), top: c.top, h: c.h, mem: c.mem } }); shiftBelow(b, c.top + c.h - 1, -c.h); continue; }
      const shut = !row.loose && !row.rot && p && !b.rows.some((r) => !r.loose && Math.abs(r.y - y) < p * 0.4) && b.rows.some((r) => r.y > y) ? p : 0; e.lines.push({ row, shut }); if (shut) shiftBelow(b, y + 1, -shut);
    }
    b.cut.push(e);
  }
  function uncut(b, u, s) {
    const k = (b.cut || []).findIndex((x) => x.u === u); if (k < 0) { addPiece(b, s, u); return; } const e = b.cut.splice(k, 1)[0];
    e.free.forEach((i) => b.free.push(i));
    e.lines.reverse().forEach((l) => { if (l.cell) { const C = cellsOf(b), n = C ? Math.min(l.cell.n, C.length) : 0, y = !C ? l.cell.top : n < C.length ? C[n].top : C.end, h = C ? med(C.map((x) => x.h)) : l.cell.h, c = { row: l.row, loose: [], top: l.cell.top, h: l.cell.h, mem: l.cell.mem, band: [...l.cell.mem].filter((i) => i.k === 'b').sort((p, q) => q.w - p.w || q.h - p.h)[0] }; shiftBelow(b, y, h); fitCell(c, y, h); b.rows.push(l.row); b.free.push(...l.cell.mem); return; } if (l.row) { if (l.shut) shiftBelow(b, l.row.y - l.shut * 0.5, l.shut); b.rows.push(l.row); return; } const r = b.rows.find((x) => x.id === l.into); if (r) r.items.splice(Math.min(l.at, r.items.length), 0, ...l.items); else addPiece(b, e.s, u); });
  }

  // ---------- lines
  const pitchRows = (b) => [...b.rows].filter((r) => !r.loose && live(r).length).sort((p, q) => p.y - q.y);
  function pitch(b) {
    const C = cellsOf(b); if (C) return med(C.map((c) => c.h)); const y = pitchRows(b).map((r) => r.y), d = y.slice(1).map((v, i) => v - y[i]).filter((v) => v > 4); return d.length ? med(d) : 0;
  }
  function mapY(b, f, k, from = -Infinity) { // moves everything below `from`; tall pieces stretch by k so they still span the same lines
    const cap = med(b.rows.map(capOf).filter(Boolean)) || 100;
    b.rows.forEach((r) => { if (r.y > from) r.y = f(r.y); });
    b.free.forEach((i) => {
      if (i.cy <= from) return; const top = f(i.cy - i.h / 2), bot = f(i.cy + i.h / 2);
      if (!isText(i) && k !== 1 && (i.tall || (i.k === 'b' && i.h > 4) || (i.k !== 'b' && i.h > cap * 1.25))) { i.tall = 1; i.cy = (top + bot) / 2; i.h = Math.max(4, i.h * k); } else i.cy = f(i.cy);
    });
  }
  // ---------- ruled boards: each line sits in a full width cell (a rule or a colour band) and the cells always touch, whatever the spacing
  const midOf = (r) => r.y - capOf(r) / 2, topOf = (i) => i.cy - i.h / 2, endOf = (i) => i.cy + i.h / 2;
  function cellsOf(b) {
    const R = pitchRows(b); if (R.length < 3 || R.some((r) => r.rot)) return null; const step = med(R.slice(1).map((r, n) => r.y - R[n].y)), wide = b.free.filter((i) => i.k === 'b' && !i.off && !i.rot && i.w >= b.W * 0.6 && i.h >= step * 0.5), out = [];
    for (const row of [...R].sort((p, q) => !!p.home - !!q.home)) { const y = midOf(row), c = wide.filter((i) => y >= topOf(i) - 1 && y <= endOf(i) + 1).sort((p, q) => q.h - p.h)[0]; if (c && !out.some((o) => o.band === c)) out.push({ row, band: c, top: topOf(c), h: c.h }); }
    if (out.length < 3 || out.length < R.length * 0.6) return null; const own = new Set(out.map((c) => c.row));
    wide.forEach((i) => { if (i.cell && !out.some((c) => c.band === i)) out.push({ row: null, band: i, top: topOf(i), h: i.h }); }); // a row whose words were moved away or hidden is still a row
    out.sort((p, q) => p.top - q.top);
    out.forEach((c, n) => { const end = n < out.length - 1 ? out[n + 1].top : c.top + c.h; c.mem = b.free.filter((i) => i === c.band || (!wide.includes(i) && i.cy > c.top && i.cy < end)); c.loose = b.rows.filter((r) => !own.has(r) && midOf(r) > c.top && midOf(r) < end); });
    out.end = out[out.length - 1].top + out[out.length - 1].h; out.tail = b.free.filter((i) => i.cy >= out.end && !out.some((c) => c.mem.includes(i))); out.head = b.free.filter((i) => i.cy <= out[0].top);
    return out;
  }
  const markCells = (b) => { (cellsOf(b) || []).forEach((c) => { c.band.cell = 1; }); };
  function fitCell(c, top, h) { // everything in a cell keeps its place in it; small labels keep their distance from the nearer rule
    const k = h / c.h, at = (y) => top + (y - c.top) * k;
    [c.row, ...c.loose].filter(Boolean).forEach((r) => { r.y = at(midOf(r)) + capOf(r) / 2; });
    c.mem.forEach((i) => { if (isText(i)) { i.cy = i.cy - c.top < c.h / 2 ? top + i.cy - c.top : top + h - (c.top + c.h - i.cy); return; } i.cy = at(i.cy); if (isCut(i)) return; if (isPic(i) || i.h > 4) i.h = Math.max(2, i.h * k); });
    c.band.cy = top + h / 2; c.band.h = h; c.top = top; c.h = h;
  }
  function stack(b, C, hOf, top = C[0].top) { // cells one under the other with no space between
    const was = C.end; let y = top; C.forEach((c) => { const h = hOf(c); fitCell(c, y, h); y += h; }); const d = y - was; C.tail.forEach((i) => { i.cy += d; }); C.end = y; b.H = Math.max(120, Math.round(b.H + d));
  }
  const headEnd = (b, C) => Math.max(0, ...C.head.map((i) => (isText(i) ? i.cy : endOf(i))));
  function copyCell(b, c, top, pics) { // rules, fills and an empty picture box for a new line
    const z = {}; c.mem.filter((i) => i.k === 'b' || (pics && isPic(i))).forEach((i) => { const n = { ...clone(i), id: uid('e'), cy: i.cy - c.top + top }; n.u = 'f' + n.id; delete n.gid; delete n.img; delete n.lock; b.free.push(n); }); return z;
  }
  function mend(b, src) { // boards saved while the cells could come apart: close them up again; a picture moved by hand stays where it was put, inside its cell
    const C = cellsOf(b), S = src && cellsOf(src); if (!C || !S || b.W !== src.W) return false; const h = med(C.map((c) => c.h)), split = C.some((c, n) => (n && Math.abs(c.top - C[n - 1].top - C[n - 1].h) > 1.5) || Math.abs(c.h - h) > 1.5); if (!split) return false;
    const of = new Map(src.free.map((i) => [i.id, i])), sr = new Map(S.filter((c) => c.row).map((c) => [c.row.id, c]));
    C.head.forEach((i) => { const o = of.get(i.id); if (o && S.head.includes(o)) { i.cy = o.cy; if (!isText(i)) i.h = o.h; } });
    stack(b, C, () => h, headEnd(b, C) + Math.max(0, S[0].top - headEnd(src, S)));
    C.forEach((c) => {
      const s = c.row && sr.get(c.row.id); if (!s) return; const k = c.h / s.h; c.row.y = c.top + (midOf(s.row) - s.top) * k + capOf(c.row) / 2;
      c.mem.forEach((i) => { const o = of.get(i.id); if (!o || i === c.band || !s.mem.includes(o) || (o.w != null && Math.abs(i.w - o.w) > 1)) return; if (isPic(i) && Math.abs(i.cx - o.cx) > 1) { i.h = o.h * k; i.cy = clamp(i.cy, c.top + i.h / 2, c.top + c.h - i.h / 2); return; } if (isText(i)) { if (Math.abs(i.cx - o.cx) < 1) i.cy = o.cy - s.top < s.h / 2 ? c.top + o.cy - s.top : c.top + c.h - (s.top + s.h - o.cy); } else { i.cy = c.top + (o.cy - s.top) * k; i.h = o.h > 4 || isPic(o) ? o.h * k : o.h; } });
    });
    b.H = Math.round(C.end + (src.H - S.end)); C.tail.forEach((i) => { const o = of.get(i.id); if (o) i.cy = C.end + o.cy - S.end; }); return true;
  }
  function setPitch(b, v) {
    const p = pitch(b); if (!p) return; const C = cellsOf(b); if (C) { stack(b, C, (c) => c.h * v / p); return; }
    const k = v / p, r = pitchRows(b), y0 = r[0].y, y1 = r[r.length - 1].y;
    mapY(b, (y) => (y <= y0 ? y : y0 + (y - y0) * k), k); b.H = Math.max(120, Math.round(b.H + (y1 - y0) * (k - 1)));
  }
  function shiftBelow(b, y, d) { mapY(b, (v) => v + d, 1, y); b.H = Math.max(120, Math.round(b.H + d)); }
  function splitLine(b, row, u, n) { // break a word at cell n on to a new line underneath
    const cs = cells(row, u), i = row.items.findIndex((x) => x.u === u), s = seg(row, u); if (n <= 0 || n >= cs.length) return null;
    const p = pitch(b) || capOf(row) * 1.4; const before = cs.slice(0, n), after = cs.slice(n);
    while (before.length && before[before.length - 1].ch === ' ' && !before[before.length - 1].pic) before.pop();
    while (after.length && after[0].ch === ' ' && !after[0].pic) after.shift();
    if (!before.length || !after.length) return null;
    const C = cellsOf(b), c = C && C.find((x) => x.row === row); if (c) { shiftBelow(b, c.top + c.h - 1, c.h); copyCell(b, c, c.top + c.h, false); } else shiftBelow(b, row.y + 1, p);
    const rest = row.items.slice(s.a + s.items.length); row.items = row.items.slice(0, s.a + s.items.length); // what follows the word goes with its end
    const nr = { id: uid('r'), rot: row.rot || 0, al: row.al, x: row.x, y: row.y + (c ? c.h : p), items: [...clone(s.items), ...rest] };
    nr.items.forEach((x, k) => { if (k < s.items.length) x.id = uid('e'); });
    build(row, u, before);
    const map = new Map(s.items.map((x, k) => [x.id, nr.items[k]]));
    build(nr, u, after.map((c) => (c.sp != null ? c : c.pic ? { ...c, pic: map.get(c.pic.id) } : { ...c, src: map.get(c.src.id) })));
    b.rows.splice(b.rows.indexOf(row) + 1, 0, nr); return nr;
  }
  function joinLine(b, row) { // pull a line up on to the end of the one above
    const r = pitchRows(b), n = r.indexOf(row); if (n < 1) return null; const C = cellsOf(b), c = C && C.find((x) => x.row === row), up = r[n - 1], d = row.y - up.y;
    const lt = [...up.items].reverse().find(isText), ft = row.items.find(isText);
    row.items[0].gap = lt ? E.size({ ...lt, s: 'n n' }).w - E.size({ ...lt, s: 'nn' }).w : 20;
    const same = lt && ft && lt === up.items[up.items.length - 1] && ft === row.items[0] && lt.u === ft.u && styleKey(lt) === styleKey(ft);
    if (same) { lt.s += ' ' + ft.s; row.items.shift(); }
    up.items.push(...row.items); b.rows.splice(b.rows.indexOf(row), 1);
    if (c) { b.free = b.free.filter((i) => !c.mem.includes(i)); c.mem.filter(isPic).forEach((i) => { (b.bin = b.bin || []).push({ free: 1, pic: i }); }); shiftBelow(b, c.top + c.h - 1, -c.h); return up; }
    shiftBelow(b, up.y + 1, -d); return up;
  }

  // ---------- loose and back in line
  const placed = (b, id) => E.layout(b).find((n) => n.it.id === id);
  function wholeRow(row, ids) { const l = live(row); return l.length > 0 && l.every((i) => ids.has(i.id)); }
  function keepAt(b, row, id, was) { const n = placed(b, id); if (n && was) { row.x += was.cx - n.cx; row.y += was.cy - n.cy; } }
  function loosen(b, ids) { // a dragged piece leaves its line and the line closes up
    ids = new Set(ids);
    for (const row of [...b.rows]) {
      if (!row.items.some((i) => ids.has(i.id))) continue;
      if (wholeRow(row, ids)) { if (!row.loose && !row.home) row.home = { x: row.x, y: row.y }; continue; }
      const runs = []; row.items.forEach((i, k) => { if (!ids.has(i.id)) return; const l = runs[runs.length - 1]; if (l && l.end === k - 1) { l.items.push(i); l.end = k; } else runs.push({ at: k, end: k, items: [i] }); });
      const cap0 = capOf(row), was = runs.map((r) => placed(b, r.items[0].id));
      row.items = row.items.filter((i) => !ids.has(i.id));
      runs.forEach((r, n) => {
        const nr = { id: uid('r'), rot: row.rot || 0, al: 'l', x: 0, y: 0, items: r.items, loose: row.loose ? { ...row.loose } : { row: row.id, i: r.at, lift: 0 } };
        const d = (cap0 - capOf(nr)) / 2; if (d) { r.items.filter((i) => !isText(i)).forEach((i) => { i.oy = (i.oy || 0) + d; }); nr.loose.lift = d; }
        b.rows.push(nr); keepAt(b, nr, r.items[0].id, was[n]);
      });
    }
  }
  const canPutBack = (b, ids) => { ids = new Set(ids); return b.rows.some((r) => (r.loose || r.home) && r.items.some((i) => ids.has(i.id))); };
  function putBack(b, ids) {
    ids = new Set(ids);
    for (const row of [...b.rows]) {
      if (!row.items.some((i) => ids.has(i.id))) continue;
      if (row.home) { row.x = row.home.x; row.y = row.home.y; delete row.home; continue; }
      if (!row.loose) continue;
      const to = b.rows.find((r) => r.id === row.loose.row); if (!to) { delete row.loose; continue; }
      row.items.forEach((i) => { if (!isText(i)) i.oy = (i.oy || 0) - (row.loose.lift || 0); });
      to.items.splice(Math.min(row.loose.i, to.items.length), 0, ...row.items); b.rows.splice(b.rows.indexOf(row), 1);
    }
  }
  function intoLine(b, ids) { // a free piece joins the closest line, at the closest spot
    const L = E.layout(b); ids = new Set(ids);
    for (const it of [...b.free]) {
      if (!ids.has(it.id) || (it.k !== 'p' && it.k !== 't')) continue;
      const me = L.find((n) => n.it.id === it.id); if (!me) continue;
      const row = b.rows.filter((r) => live(r).length && !r.loose).sort((p, q) => Math.abs(p.y - capOf(p) / 2 - me.cy) - Math.abs(q.y - capOf(q) / 2 - me.cy))[0]; if (!row) continue;
      const n = row.items.filter((i) => { const p = L.find((x) => x.it.id === i.id); return p && p.cx < me.cx; }).length, cap = capOf(row);
      b.free.splice(b.free.indexOf(it), 1); delete it.cx; delete it.cy; delete it.lab; it.oy = 0; it.gap = +(cap * 0.18).toFixed(1);
      if (isPic(it) && cap && it.h > cap * 1.05) { it.w *= cap / it.h; it.h = cap; }
      row.items.splice(n, 0, it); if (n === 0 && row.items[1]) row.items[1].gap = Math.max(row.items[1].gap || 0, cap * 0.18);
    }
  }

  // ---------- transforms on a selection; ax, ay is the point that stays still, r the angle of the box
  function transform(b, ids, { fx = 1, fy = 1, ax = 0, ay = 0, r = 0, uniform = false }) {
    ids = new Set(ids); const c = Math.cos(r * D), s = Math.sin(r * D);
    const mv = (x, y) => { const dx = x - ax, dy = y - ay, u = (dx * c + dy * s) * fx, v = (-dx * s + dy * c) * fy; return [ax + u * c - v * s, ay + u * s + v * c]; };
    const rs = (i, rot) => {
      const q = Math.abs(((rot - r) % 180 + 180) % 180 - 90) < 45, X = q ? fy : fx, Y = q ? fx : fy;
      if (isText(i)) { if (uniform) i.fs = clamp(i.fs * fx, 4, 2000); else { i.sx = clamp(i.sx * X, 0.05, 20); i.sy = clamp(i.sy * Y, 0.05, 20); } }
      else if (isCut(i)) { const k = Math.abs(X - 1) < 1e-9 ? Y : Math.abs(Y - 1) < 1e-9 ? X : Math.sqrt(X * Y); i.w = Math.max(2, i.w * k); i.h = Math.max(2, i.h * k); } // a cutout never stretches
      else { i.w = Math.max(2, i.w * X); i.h = Math.max(2, i.h * Y); }
    };
    b.rows.forEach((row) => {
      if (!row.items.some((i) => ids.has(i.id))) return; const whole = wholeRow(row, ids);
      row.items.forEach((i, n) => { if (!ids.has(i.id)) return; rs(i, (row.rot || 0) + (i.rot || 0)); if (n && ids.has(row.items[n - 1].id)) i.gap = (i.gap || 0) * fx; i.oy = (i.oy || 0) * fy; });
      if (whole) [row.x, row.y] = mv(row.x, row.y);
    });
    b.free.forEach((i) => { if (!ids.has(i.id)) return; [i.cx, i.cy] = mv(i.cx, i.cy); rs(i, i.rot || 0); });
  }
  function rotate(b, ids, d, ox, oy) {
    ids = new Set(ids); const c = Math.cos(d * D), s = Math.sin(d * D), mv = (x, y) => [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c];
    const nr = (v) => { v = ((v % 360) + 540) % 360 - 180; return +v.toFixed(2); };
    b.rows.forEach((row) => { if (wholeRow(row, ids)) { [row.x, row.y] = mv(row.x, row.y); row.rot = nr((row.rot || 0) + d); } else row.items.forEach((i) => { if (ids.has(i.id)) i.rot = nr((i.rot || 0) + d); }); });
    b.free.forEach((i) => { if (ids.has(i.id)) { [i.cx, i.cy] = mv(i.cx, i.cy); i.rot = nr((i.rot || 0) + d); } });
  }
  function move(b, ids, dx, dy) { // call loosen first when part of a line should come away
    if (dy) delete b.down;
    ids = new Set(ids); b.rows.forEach((r) => { if (wholeRow(r, ids)) { r.x += dx; r.y += dy; } }); b.free.forEach((i) => { if (ids.has(i.id)) { i.cx += dx; i.cy += dy; } });
  }
  function nudge(b, ids, dx, dy) { // arrow keys: a piece slides inside its line and the rest stay put
    if (dy) delete b.down;
    ids = new Set(ids);
    b.rows.forEach((r) => {
      if (wholeRow(r, ids)) { r.x += dx; r.y += dy; return; }
      r.items.forEach((i, n) => {
        if (!ids.has(i.id)) return; i.oy = (i.oy || 0) - dy; if (!dx) return;
        if (!n) r.x += dx; else if (!ids.has(r.items[n - 1].id)) i.gap = (i.gap || 0) + dx;
        const nx = r.items[n + 1]; if (nx && !ids.has(nx.id)) nx.gap = (nx.gap || 0) - dx;
      });
    });
    b.free.forEach((i) => { if (ids.has(i.id)) { i.cx += dx; i.cy += dy; } });
  }
  function box(b, ids) { // bounds of a selection in the shared angle of its pieces
    ids = new Set(ids); const L = E.layout(b).filter((n) => ids.has(n.it.id)); if (!L.length) return null;
    const r = L.every((n) => Math.abs(n.rot - L[0].rot) < 0.01) ? L[0].rot : 0, c = Math.cos(r * D), s = Math.sin(r * D);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    L.forEach((n) => { const t = (n.rot - r) * D, hw = (Math.abs(n.w * Math.cos(t)) + Math.abs(n.h * Math.sin(t))) / 2, hh = (Math.abs(n.w * Math.sin(t)) + Math.abs(n.h * Math.cos(t))) / 2, u = n.cx * c + n.cy * s, v = -n.cx * s + n.cy * c; x0 = Math.min(x0, u - hw); x1 = Math.max(x1, u + hw); y0 = Math.min(y0, v - hh); y1 = Math.max(y1, v + hh); });
    const pt = (u, v) => [u * c - v * s, u * s + v * c], [cx, cy] = pt((x0 + x1) / 2, (y0 + y1) / 2);
    return { r, w: x1 - x0, h: y1 - y0, cx, cy, at: (px, py) => pt((x0 + x1) / 2 + px * (x1 - x0) / 2, (y0 + y1) / 2 + py * (y1 - y0) / 2) };
  }
  const flat = (n) => { const t = n.rot * D, w = Math.abs(n.w * Math.cos(t)) + Math.abs(n.h * Math.sin(t)), h = Math.abs(n.w * Math.sin(t)) + Math.abs(n.h * Math.cos(t)); return { x: n.cx - w / 2, y: n.cy - h / 2, w, h, r: n.cx + w / 2, b: n.cy + h / 2 }; };

  // ---------- type: size, width and height carry the letter pictures with them
  function textBy(b, ids, small) { // the texts a type control acts on
    if (ids && ids.size) return all(b).filter((i) => isText(i) && ids.has(i.id));
    return small ? b.free.filter((i) => isText(i) && i.lab) : [...b.rows.flatMap((r) => r.items).filter(isText), ...b.free.filter((i) => isText(i) && !i.lab)];
  }
  function scaleText(b, list, prop, k, keep) {
    const on = new Set(list.map((i) => i.id)), fx = prop === 'sy' ? 1 : k, fy = prop === 'sx' ? 1 : k;
    const r = pitchRows(b), c0 = r[0] ? capOf(r[0]) : 0;
    b.rows.forEach((row) => {
      const us = new Set(row.items.filter((i) => on.has(i.id)).map((i) => i.u)); if (!us.size) return;
      row.items.forEach((i, n) => {
        const mine = isPic(i) && (i.let ? us.has(i.u) : keep), p = row.items[n - 1];
        if (mine) { i.w = Math.max(2, i.w * fx); i.h = Math.max(2, i.h * fy); i.oy = (i.oy || 0) * fy; }
        if (n && (keep || (p && i.u === p.u && us.has(i.u)))) i.gap = (i.gap || 0) * fx;
      });
    });
    list.forEach((i) => { i[prop] = clamp(i[prop] * k, prop === 'fs' ? 4 : 0.05, prop === 'fs' ? 2000 : 20); if (keep && fy !== 1) i.oy = (i.oy || 0) * fy; });
    if (keep && fy !== 1 && r.length) { const p = pitch(b), d = capOf(r[0]) - c0; if (p) setPitch(b, p * fy); if (!cellsOf(b)) { mapY(b, (y) => y + d, 1); b.H = Math.round(b.H + d); } }
  }
  const upTitle = (s) => s.toLowerCase().replace(/(^|[\s\-&])(\p{L})/gu, (m, a, c) => a + c.toUpperCase());
  function setCase(b, list, how) {
    const f = how === 'upper' ? (s) => s.toUpperCase() : how === 'lower' ? (s) => s.toLowerCase() : upTitle;
    const on = new Set(list);
    b.rows.forEach((r) => r.items.forEach((i, n) => { const p = r.items[n - 1]; if (isPic(i) && i.let && r.items.some((x) => x.u === i.u && on.has(x))) i.let = how === 'upper' || (how === 'title' && !(p && p.u === i.u && !/[\s\-&]$/.test(p.s || p.let || ''))) ? i.let.toUpperCase() : i.let.toLowerCase(); if (!on.has(i)) return; i.s = how === 'title' && i.s && p && p.u === i.u && p.let ? i.s[0].toLowerCase() + f(i.s).slice(1) : f(i.s); }));
    b.free.forEach((i) => { if (on.has(i)) i.s = f(i.s); });
  }

  // ---------- where lines start
  function hits(b, row, x, w) { // loose pictures a line would run over at x
    const cap = capOf(row) || 60; return b.free.some((i) => isPic(i) && !isCut(i) && !i.off && i.cx + i.w / 2 > x - 12 && i.cx - i.w / 2 < x + w + 12 && i.cy + i.h / 2 > row.y - cap && i.cy - i.h / 2 < row.y);
  }
  const rowW = (row) => { let w = 0; live(row).forEach((i, n) => { w += E.size(i).w + (n ? i.gap || 0 : 0); }); return w; };
  function rowBox(b, row) { const w = rowW(row); return { w, l: row.al === 'c' ? row.x - w / 2 : row.al === 'r' ? row.x - w : row.x }; }
  function placeLines(b, how, seed = 1) {
    const g = cols(b.W); let prev = -1;
    pitchRows(b).forEach((row, n) => {
      if (row.x0 == null) { row.x0 = row.x; row.al0 = row.al; }
      if (how === 'drawn') { row.x = row.x0; row.al = row.al0; return; }
      if (how === 'left') { row.al = 'l'; row.x = g.m; return; } if (how === 'right') { row.al = 'r'; row.x = b.W - g.m; return; } if (how === 'centre') { row.al = 'c'; row.x = b.W / 2; return; }
      row.al = 'l'; const w = rowW(row), fit = g.at.map((x, i) => ({ x, i })).filter((c) => c.x + w <= b.W - g.m + 1);
      const ok = fit.filter((c) => !hits(b, row, c.x, w)), pool = (ok.length ? ok : fit).filter((c) => c.i !== prev || (ok.length || fit.length) < 2);
      if (!pool.length) { row.x = g.m; prev = 0; return; }
      const h = Math.abs(Math.sin((n + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1, c = pool[Math.floor(h * pool.length)]; row.x = c.x; prev = c.i;
    });
    b.place = how; if (how === 'stagger') b.seed = seed;
  }
  function toColumns(b) { const g = cols(b.W); pitchRows(b).forEach((r) => { const e = rowBox(b, r).l; if (r.al === 'c' || r.rot) return; if (r.al === 'r') { const t = g.at.map((x) => x + g.w); r.x = t.sort((p, q) => Math.abs(p - r.x) - Math.abs(q - r.x))[0]; } else r.x += [...g.at].sort((p, q) => Math.abs(p - e) - Math.abs(q - e))[0] - e; }); }
  function evenLines(b) {
    const C = cellsOf(b); if (C) { const h = med(C.map((c) => c.h)); stack(b, C, () => h); return; }
    const r = pitchRows(b), ys = [...new Set(r.map((x) => Math.round(x.y / 3) * 3))]; if (ys.length < 3) return;
    const a = r[0].y, z = r[r.length - 1].y, step = (z - a) / (ys.length - 1); r.forEach((x) => { x.y = a + ys.indexOf(Math.round(x.y / 3) * 3) * step; });
  }
  function setMargin(b, m) { const was = margin(b); const k = (b.W - 2 * m) / Math.max(1, b.W - 2 * was); b.rows.forEach((r) => { r.x = r.al === 'c' ? b.W / 2 + (r.x - b.W / 2) * k : m + (r.x - was) * k; }); }
  const margin = (b) => { const r = pitchRows(b); return r.length ? clamp(Math.min(...r.map((x) => rowBox(b, x).l)), 0, b.W * 0.45) : 40; };
  const topSpace = (b) => { const r = pitchRows(b); return r.length ? r[0].y - capOf(r[0]) : 0; };
  // ---------- the lines up and down the frame: margins run to the first capitals and the last baseline, or to the outer rules on a ruled board
  const rests = (b) => b.free.filter((i) => i.k === 'b' && !i.rot && i.h >= b.H * 0.9 && Math.abs(i.cy - b.H / 2) < b.H * 0.05); // full height bars and panels stay as tall as the frame
  const footOf = (b, C) => (C.tail.length ? Math.max(C.end, Math.min(b.H, ...C.tail.map((i) => (isText(i) ? i.cy - i.fs / 2 : topOf(i))))) : b.H);
  const topMargin = (b) => { const C = cellsOf(b); return C ? C[0].top - headEnd(b, C) : topSpace(b); };
  const botMargin = (b) => { const C = cellsOf(b), r = pitchRows(b); return C ? footOf(b, C) - C.end : r.length ? b.H - r[r.length - 1].y : 0; };
  function grow(b, d) { // the frame gets taller or shorter from the bottom; a footer strip goes with it
    const C = cellsOf(b), R = rests(b); d = Math.max(120, Math.round(b.H + d)) - b.H; if (C) C.tail.forEach((i) => { if (!R.includes(i)) i.cy += d; }); b.H += d; R.forEach((i) => { i.cy += d / 2; i.h += d; });
  }
  function slideLines(b, d) {
    const C = cellsOf(b); if (C) { C.forEach((c) => fitCell(c, c.top + d, c.h)); return; }
    const R = rests(b); b.rows.forEach((r) => { r.y += d; }); b.free.forEach((i) => { if (!R.includes(i)) i.cy += d; });
  }
  function setTop(b, v) { const d = v - topMargin(b); if (!cellsOf(b)) delete b.down; if (d > 0) grow(b, d); slideLines(b, d); if (d < 0) grow(b, d); }
  function setBottom(b, v) { if (!cellsOf(b)) delete b.down; grow(b, v - botMargin(b)); }
  function setHeight(b, v) { const d = v - b.H; grow(b, cellsOf(b) ? Math.max(d, -botMargin(b)) : d); } // a frame never cuts through ruled rows
  // ---------- the main text up and down: inside its own row on a ruled board, inside the frame on the others. Nothing else moves
  function roomOf(b, c) { // the part of a row the words can use: below a label strip if the row has one
    const s = b.free.filter((i) => i.k === 'b' && !i.off && i !== c.band && i.w >= b.W * 0.6 && i.h > 4 && i.h < c.h * 0.5 && Math.abs(topOf(i) - c.top) < 1.5)[0]; return { t: s ? endOf(s) : c.top, b: c.top + c.h };
  }
  function holdText(b) {
    const how = b.down, m = b.tm || 0, C = cellsOf(b); if (!how) return;
    const at = (r, z) => (how === 'top' ? z.t + m + capOf(r) : how === 'bottom' ? z.b - m : (z.t + z.b + capOf(r)) / 2);
    if (C) { C.forEach((c) => { if (c.row) c.row.y = at(c.row, roomOf(b, c)); }); return; }
    const R = pitchRows(b); if (!R.length) return; const f = R[0], l = R[R.length - 1], t = f.y - capOf(f);
    if (how === 'both' && l.y - f.y > 4) { const y0 = f.y, k = Math.max(0.05, (b.H - 2 * m - capOf(f)) / (l.y - y0)); R.forEach((r) => { r.y = m + capOf(f) + (r.y - y0) * k; }); return; }
    const d = how === 'bottom' ? b.H - m - l.y : how === 'mid' ? (b.H - l.y - t) / 2 : m - t; R.forEach((r) => { r.y += d; });
  }
  function placeText(b, how) { const C = cellsOf(b); b.down = how; if (b.tm == null) b.tm = C ? Math.round(med(C.map((c) => c.h)) * 0.1) : cols(b.W).m; holdText(b); }
  const bottom = (b) => Math.max(0, ...E.layout(b).filter((n) => !n.it.dec).map((n) => flat(n).b));
  function fitHeight(b) {
    const C = cellsOf(b); if (C) { b.H = Math.round(Math.max(C.end, ...C.tail.map((i) => (isText(i) ? i.cy + i.fs + 8 : endOf(i))))); return; }
    b.H = Math.round(bottom(b) + Math.max(cols(b.W).m, topSpace(b))); }
  function scaleAll(b, k, W) {
    b.rows.forEach((r) => { r.x *= k; r.y *= k; if (r.x0 != null) r.x0 *= k; if (r.home) { r.home.x *= k; r.home.y *= k; } });
    all(b).forEach((i) => {
      if (isText(i)) i.fs *= k; else { i.w *= k; i.h *= k; }
      if (i.cx != null) { i.cx *= k; i.cy *= k; } if (i.gap) i.gap *= k; if (i.oy) i.oy *= k; if (i.ew) i.ew *= k;
      ['br', 'bd', 'cp'].forEach((p) => { if (typeof i[p] === 'string') i[p] = i[p].replace(/(\d*\.?\d+)px/g, (m, v) => (+v > 400 ? m : +(v * k).toFixed(2) + 'px')); });
    });
    b.W = W || Math.round(b.W * k); b.H = Math.round(b.H * k); if (b.tm != null) b.tm *= k;
  }
  const gaps = (b) => b.rows.flatMap((r) => live(r).slice(1).map((i, n) => ({ i, p: live(r)[n] }))).filter(({ i, p }) => i.u !== p.u).map((x) => x.i);
  const gap = (b) => mean(gaps(b).map((i) => i.gap || 0));
  function setGap(b, v) { const d = v - gap(b); gaps(b).forEach((i) => { i.gap = (i.gap || 0) + d; }); }

  // ---------- pictures: how many and how often. Removed ones wait in b.bin, images included.
  function newPic(b, row, u) {
    const ex = pictures(b).map((p) => p.it).filter((p) => !p.let), like = ex.length ? ex[(b.made || 0) % ex.length] : null, cap = capOf(row) || 100;
    b.made = (b.made || 0) + 1; const names = ['circle', 'square', 'arch', 'pill', 'triangle'], t = row.items.find(isText);
    const p = { k: 'p', id: uid('e'), z: t ? t.z : 1, w: cap, h: cap, rot: 0, bg: like ? like.bg : t ? t.c : '#f2f1f8', gap: 0, oy: 0, u: uid('u') };
    if (like) { const f = cap / like.h; p.h = +cap.toFixed(2); p.w = +clamp(like.w * f, cap * 0.5, cap * 1.8).toFixed(2); if (like.shape) p.shape = like.shape; else { if (like.br) p.br = like.br; if (like.cp) p.cp = like.cp; } } else p.shape = names[b.made % names.length];
    return p;
  }
  function addCut(b, u, row) { // one more cutout on a board of cutouts: the next one not used yet, in the wider space beside the words
    const all = pictures(b).map((p) => p.it), like = all.filter(isCut), art = root.REBUS_ART || {}, names = Object.keys(art), used = new Set(all.map((i) => i.img)); if (!like.length || !names.length) return null;
    const key = names.find((n) => !used.has(n)) || names[(b.made || 0) % names.length], a = art[key], h = med(like.map((i) => i.h)), k = Math.sqrt(h * h * 1.1 / (a.w * a.h)), w = a.w * k, q0 = rowBox(b, row), sp = [[q0.l / 2, q0.l], [(q0.l + q0.w + b.W) / 2, b.W - q0.l - q0.w]].sort((p, q) => q[1] - p[1])[0];
    b.made = (b.made || 0) + 1; const { fit, clear, ew, ec, es, sh } = like[0], near = all.some((i) => Math.abs(i.cx - sp[0]) < w * 0.7 && Math.abs(i.cy - midOf(row)) < h * 0.5);
    const p = { k: 'p', id: uid('e'), z: Math.max(...like.map((i) => i.z || 0)), cx: near ? q0.l + q0.w * (0.25 + 0.17 * (b.made % 4)) : sp[0], cy: midOf(row), w, h: a.h * k, rot: (b.made * 5 % 13 - 6) * 1.7, img: key, fit, clear, ew, ec, es, sh, u: uid('u') }; b.free.push(p); return p;
  }
  const between = (b, row) => { const g = gaps(b).map((i) => i.gap || 0).filter((v) => v > 2); return g.length ? med(g) : capOf(row) * 0.18; };
  function fitRow(b, row, was) { // a line that sat inside the margins stays inside them
    const m = cols(b.W).m; if (was > b.W - m + 1 || row.rot) return; const q = rowBox(b, row), over = q.l + q.w - (b.W - m); if (over <= 0) return;
    if (row.al === 'c') return; if (row.al === 'l') { row.x -= Math.min(over, Math.max(0, row.x - m)); }
    const left = rowBox(b, row).l + rowW(row) - (b.W - m); if (left > 0) { const ps = live(row).filter((i) => isPic(i) && !i.let), tw = ps.reduce((s, i) => s + i.w, 0); if (tw > left * 1.3) ps.forEach((i) => { i.w *= (tw - left) / tw; }); }
  }
  function addPic(b, u, where) {
    b.bin = b.bin || []; const t = tags(b).find((x) => x.u === u); if (!t) return null; const row = t.rows[t.rows.length - 1], q0 = rowBox(b, row), was = q0.l + q0.w;
    const n = b.bin.map((x, i) => (x.u === u && (where === 'both' || (where === 'letters') === !!x.pic.let) ? i : -1)).filter((i) => i >= 0).pop();
    if (n != null) return restore(b, b.bin.splice(n, 1)[0]);
    if (where !== 'letters') { const c = addCut(b, u, row); if (c) return c; }
    const lets = cells(row, u).filter((c) => c.pic).length, outs = live(row).filter((i) => isPic(i) && !i.let && ownerOf(row, i) === u).length;
    if (where === 'letters' || (where === 'both' && lets <= outs)) {
      const cs = cells(row, u), order = 'OACIUEDTSNL'; let k = -1;
      for (const ch of order) { k = cs.findIndex((c, i) => !c.pic && c.ch.toUpperCase() === ch && i > 0); if (k >= 0) break; }
      if (k >= 0 && cs.filter((c) => !c.pic && c.ch.trim()).length > 2) { const p = letterToPic(b, row, u, k); if (p) { p.bg = (pictures(b).find((x) => x.it.let && x.it !== p) || { it: p }).it.bg; return p; } }
      if (where === 'letters') return null;
    }
    const s = seg(row, u); let at = s.a + s.items.length; while (row.items[at] && isPic(row.items[at]) && !row.items[at].let) at++;
    const p = newPic(b, row, u); p.gap = +between(b, row).toFixed(2); row.items.splice(at, 0, p); fitRow(b, row, was); return p;
  }
  function restore(b, e) {
    if (e.free) { b.free.push(e.pic); return e.pic; }
    const row = b.rows.find((r) => r.id === e.row && (!e.u || r.items.some((i) => i.u === e.u))) || (tags(b).find((t) => t.u === e.u) || { rows: [] }).rows[0]; if (!row) return null;
    if (e.pic.let) { const cs = cells(row, e.u), c = cs[e.n]; if (c && !c.pic && c.ch.toUpperCase() === e.pic.let.toUpperCase()) { cs[e.n] = { ch: c.ch, pic: e.pic, src: null }; const nx = cs[e.n + 1]; build(row, e.u, cs); if (nx && nx.src && e.next != null) { const i = row.items.indexOf(e.pic); if (row.items[i + 1]) row.items[i + 1].gap = e.next; } return e.pic; } return null; }
    row.items.splice(Math.min(e.at, row.items.length), 0, e.pic); if (e.x != null) row.x = e.x; return e.pic;
  }
  function dropPic(b, id) {
    b.bin = b.bin || []; const f = find(b, id); if (!f) return;
    if (!f.row) { const own = isCut(f.it) ? pictures(b).find((p) => p.it === f.it) : null; b.free.splice(f.i, 1); b.bin.push({ free: 1, u: (own && own.u) || undefined, pic: f.it }); return; }
    const u = ownerOf(f.row, f.it);
    if (f.it.let && f.it.u === u) { const next = f.row.items[f.i + 1], r = picToLetter(f.row, u, id); if (r) { b.bin.push({ u, row: f.row.id, n: r.n, pic: r.pic, next: next ? next.gap : null }); return; } }
    f.row.items.splice(f.i, 1); b.bin.push({ u: u || undefined, row: f.row.id, at: f.i, pic: f.it, x: f.row.x });
    if (!f.row.items.length) b.rows.splice(b.rows.indexOf(f.row), 1);
  }
  function setCount(b, n, where = 'both') {
    let guard = 200, P = pictures(b);
    if (P.length > n) { const c = P.length, keep = new Set(Array.from({ length: n }, (_, i) => Math.min(c - 1, Math.round((i + 0.5) * c / n - 0.5)))); P.filter((_, i) => !keep.has(i)).map((p) => p.it.id).reverse().forEach((id) => dropPic(b, id)); }
    while (pictures(b).length < n && guard--) {
      b.bin = b.bin || []; const e = b.bin.pop(); if (e && restore(b, e)) continue; if (e) continue;
      const T = tags(b); if (!T.length) return; const has = T.map((t) => pictures(b).filter((p) => p.u === t.u).length), lo = Math.min(...has);
      const far = T.map((t, i) => ({ i, d: has[i] > lo ? -1 : Math.min(99, ...has.map((h, k) => (h > lo ? Math.abs(k - i) : 99))) })).sort((p, q) => q.d - p.d || p.i - q.i);
      if (!far.some((f) => f.d >= 0 && addPic(b, T[f.i].u, where)) && !far.some((f) => addPic(b, T[f.i].u, 'between'))) return;
    }
  }
  function setEvery(b, every, each, where = 'both') {
    tags(b).forEach((t, i) => {
      const want = i % every === 0 ? each : 0; let P = pictures(b).filter((p) => p.u === t.u), g = 9;
      const wrong = where === 'both' ? [] : P.filter((p) => (where === 'letters') !== !!p.it.let); wrong.forEach((p) => dropPic(b, p.it.id)); P = P.filter((p) => !wrong.includes(p));
      while (P.length > want) dropPic(b, P.pop().it.id);
      while (pictures(b).filter((p) => p.u === t.u).length < want && g--) if (!addPic(b, t.u, where)) break;
    });
    b.every = every; b.each = each;
  }
  function picHeight(b, list, mode) { // to the capitals, or two lines tall
    list.forEach((it) => {
      const f = find(b, it.id); if (!f) return; const ar = it.w / it.h;
      const near = f.row || [...b.rows].filter((r) => live(r).length).sort((p, q) => Math.abs(p.y - it.cy) - Math.abs(q.y - it.cy))[0]; if (!near) return;
      const cap = capOf(near) || capOf(b.rows.find((r) => capOf(r)) || near) || it.h, p = pitch(b) || cap * 1.4;
      if (mode === 'cap') { it.h = cap; it.w = cap * ar; if (f.row) it.oy = 0; return; }
      const h = cap + p; if (f.row) { it.oy = (cap - h) / 2; it.w = h * Math.min(ar, 1); } else it.w = h * ar; it.h = h;
    });
  }

  // ---------- colour
  const HEX = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, norm = (h) => { h = h.toLowerCase(); return h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h; };
  const PAINT = ['c', 'bg', 'bd', 'svg', 'ec'];
  // every kind of part keeps its own colour rows, so two kinds that share a colour never turn into one
  const PARTS = ['Background', 'Rows', 'Words', 'Small labels', 'Lines', 'Pictures', 'Picture borders', 'Header', 'Header text', 'Header lines', 'Header pattern', 'Shapes', 'Two tone shapes', 'Footer', 'Footer text', 'Footer lines', 'Drawings'];
  function partOf(b) {
    const C = cellsOf(b), band = new Set(C ? C.map((c) => c.band) : []), R = b.rows.filter((r) => live(r).some(isText)), top = C ? Math.min(...C.map((c) => c.top)) : R.length ? Math.min(...R.map((r) => r.y - capOf(r))) : 0, end = C ? Math.max(...C.map((c) => c.top + c.h)) : R.length ? Math.max(...R.map((r) => r.y)) : b.H, inRow = new Set(b.rows.flatMap((r) => r.items));
    return (i, p) => {
      if (isText(i) && !i.lab) return 'Words'; if (isPic(i)) return p === 'ec' ? 'Picture borders' : 'Pictures';
      const at = inRow.has(i) || i.cy == null ? '' : i.cy <= top ? 'Header' : i.cy >= end ? 'Footer' : '', line = p === 'bd' || (p === 'bg' && Math.min(i.w, i.h) <= 3), shade = p === 'bg' && /gradient/.test(i.bg);
      if (isText(i)) return at ? at + ' text' : 'Small labels'; if (i.k === 's' || p === 'svg') return at || 'Drawings'; if (band.has(i) && p === 'bg') return 'Rows';
      return line ? (at ? at + ' lines' : 'Lines') : shade ? (at === 'Header' ? 'Header pattern' : 'Two tone shapes') : at || 'Shapes';
    };
  }
  const shows = (i, p) => typeof i[p] === 'string' && !(p === 'c' && !isText(i)) && !(p === 'ec' && !(i.ew > 0)) && !(p === 'bg' && isCut(i));
  function colours(b, ids) {
    const m = new Map(), part = partOf(b), add = (s, role) => { new Set((String(s).match(HEX) || []).map(norm)).forEach((h) => { const k = role + ' ' + h, e = m.get(k) || { key: k, hex: h, n: 0, role }; e.n++; m.set(k, e); }); };
    if (!ids || !ids.size) add(b.bg, 'Background');
    all(b).forEach((i) => { if (i.off || (ids && ids.size && !ids.has(i.id))) return; PAINT.forEach((p) => { if (shows(i, p)) add(i[p], part(i, p)); }); });
    return [...m.values()].sort((p, q) => PARTS.indexOf(p.role) - PARTS.indexOf(q.role) || q.n - p.n);
  }
  function recolour(b, from, to, ids, role) { // with a role, only that kind of part changes
    const f = (s) => s.replace(HEX, (h) => (norm(h) === from ? to : h)), part = role && partOf(b); let n = 0;
    if ((!ids || !ids.size) && (!role || role === 'Background')) { const v = f(b.bg); if (v !== b.bg) n++; b.bg = v; }
    [...all(b), ...(b.bin || []).map((x) => x.pic)].forEach((i) => { if (ids && ids.size && !ids.has(i.id)) return; PAINT.forEach((p) => { if (typeof i[p] === 'string' && (!role || part(i, p) === role)) { const v = f(i[p]); if (v !== i[p]) n++; i[p] = v; } }); }); return n;
  }

  // ---------- harmony readout
  function harmony(b) {
    const N = 96, h = Math.max(1, Math.round(N * b.H / b.W)), g = new Uint8Array(N * h), k = N / b.W;
    E.layout(b).forEach((n) => { if (n.it.dec) return; const f = flat(n); for (let y = Math.max(0, Math.floor(f.y * k)); y < Math.min(h, Math.ceil(f.b * k)); y++) for (let x = Math.max(0, Math.floor(f.x * k)); x < Math.min(N, Math.ceil(f.r * k)); x++) g[y * N + x] = 1; });
    let c = 0, sx = 0, sy = 0; for (let y = 0; y < h; y++) for (let x = 0; x < N; x++) if (g[y * N + x]) { c++; sx += x + 0.5; sy += y + 0.5; }
    return { white: Math.round((1 - c / g.length) * 100), x: c ? sx / c / N : 0.5, y: c ? sy / c / h : 0.5 };
  }

  // ---------- tablet and phone, three takes each
  const TAKES = {
    T: { A: 'Same as desktop', B: 'Staggered', C: 'Edge to edge' },
    P: { A: 'Staggered', B: 'Edge to edge', C: 'Small and airy' },
  };
  // boards built from ruled rows or colour bands keep one band per tag: words and pictures share it, rules and fills stay where they sat
  function lowest(b) { // where the last full width band ends; bands he pulled in from the edges still count
    const at = (w) => b.free.filter((i) => i.k === 'b' && i.w >= w && i.h > 30).map((i) => i.cy + i.h / 2), full = at(b.W), near = full.length ? full : at(b.W * 0.6); return near.length ? Math.max(...near) : b.H;
  }
  function bands(b, src, W, g, use, mode, p0, k0) {
    const R = [...b.rows].filter((r) => live(r).some(isText)).sort((p, q) => p.y - q.y), cap0 = med(R.map(capOf)), top0 = (r) => r.y - cap0 / 2 - p0 / 2, used = new Set(), rows = [], free = [];
    const words = R.map((r) => { const its = clone(live(r)).filter((i) => isText(i) || i.let); its[0].gap = 0; return its; }), widest = Math.max(...words.map((w) => rowW({ items: w })));
    const share = mode === 'edge' ? 1 : mode === 'airy' ? 0.56 : 0.74, kw = use * share / widest, cap = cap0 * kw, strip = mode === 'edge' ? cap * 1.1 : 0, H = mode === 'edge' ? cap * 2.05 + strip : cap * (mode === 'airy' ? 3.4 : 1.9);
    let y = Math.max(g.m * 1.5, top0(R[0]) * k0); const first = y;
    R.forEach((r, n) => {
      const t0 = top0(r), its = words[n]; let k = kw; if (mode === 'edge') k = use / rowW({ items: its });
      its.forEach((i, m) => { if (isText(i)) { i.fs *= k; if (mode === 'edge') i.sy *= kw / k; } else { i.w *= k; i.h *= kw; } i.gap = m ? (i.gap || 0) * k : 0; i.oy = (i.oy || 0) * kw; });
      const w = rowW({ items: its }), pos = E.layout(src).filter((q) => q.row && q.row.id === r.id && isText(q.it)), left = pos.length ? mean(pos.map((q) => q.cx)) < src.W * 0.5 : true, x = mode === 'edge' || left ? g.m : W - g.m - w;
      const mid = y + (mode === 'edge' ? cap * 0.85 : H / 2); rows.push({ id: uid('r'), rot: 0, al: 'l', x, y: mid + cap / 2, items: its });
      const inl = live(r).filter((i) => isPic(i) && !i.let), loose = b.free.filter((i) => isPic(i) && !isCut(i) && !i.off && i.cy > t0 && i.cy < t0 + p0 && i.h <= p0 * 1.3); loose.forEach((i) => used.add(i.id));
      const cuts = b.free.filter((i) => isCut(i) && !i.off && i.cy > t0 && i.cy < t0 + p0); cuts.forEach((i) => used.add(i.id));
      const at0 = pos.length ? Math.min(...pos.map((q) => q.cx - q.w / 2)) : 0, wide0 = pos.length ? Math.max(...pos.map((q) => q.cx + q.w / 2)) - at0 : 1;
      cuts.sort((p, q) => q.w * q.h - p.w * p.h).slice(0, W < 500 ? 1 : 2).forEach((i) => { const s = mode === 'edge' ? strip * 1.35 / p0 : Math.min(H / p0, kw * 1.25), iw = i.w * s, share = (i.cx - at0) / wide0, over = share >= 0 && share <= 1, L = x - g.m, R = W - g.m - x - w, side = L > R ? x / 2 : (x + w + W) / 2; free.push({ ...clone(i), w: iw, h: i.h * s, ew: (i.ew || 0) * Math.max(s, 0.4), cx: clamp(over ? x + share * w : Math.max(L, R) > iw * 0.6 ? side : share < 0 ? iw / 2 : W - iw / 2, iw * 0.4, W - iw * 0.4), cy: y + (i.cy - t0) / p0 * H }); });
      const pic = [...inl, ...loose].sort((p, q) => q.w * q.h - p.w * p.h).slice(0, 1)[0];
      if (pic) { const sp = cap * 0.35, room = mode === 'edge' ? use : use - w - sp, h = mode === 'edge' ? strip : Math.min(H * 0.86, H * clamp(pic.h / p0, 0.5, 1)), pw = mode === 'edge' ? use : Math.max(room, 0); if (pw >= h * 0.25) { const it = { ...clone(pic), w: pw, h, rot: 0, cx: mode === 'edge' ? W / 2 : left ? W - g.m - pw / 2 : g.m + pw / 2, cy: mode === 'edge' ? y + cap * 1.65 + strip / 2 : mid }; if (typeof it.br === 'string') it.br = it.br.replace(/(\d*\.?\d+)px/g, (m, v) => (+v > 400 ? m : +(v * Math.min(1, h / pic.h)).toFixed(1) + 'px')); delete it.gap; delete it.oy; free.push(it); } }
      b.free.forEach((i) => { if (i.k !== 'b' || i.off || used.has(i.id) || i.w < src.W * 0.6 || i.cy < t0 - 1 || i.cy >= t0 + p0 - 1) return; used.add(i.id); free.push({ ...i, cx: W / 2, w: i.w >= src.W ? W : use, h: i.h > 6 ? i.h / p0 * H : i.h, cy: y + (i.cy - t0) / p0 * H }); });
      y += H;
    });
    b.free.forEach((i) => { if (i.k !== 'b' || i.off || used.has(i.id) || i.w < src.W * 0.6) return; const up = i.cy < top0(R[0]); free.push({ ...i, cx: W / 2, w: i.w >= src.W ? W : use, h: i.h > 6 ? i.h * k0 : i.h, cy: up ? first - (top0(R[0]) - i.cy) * k0 : y + (i.cy - top0(R[R.length - 1]) - p0) * k0 }); });
    b.rows = rows; b.free = free; b.W = W; b.H = Math.round(free.some(isCut) ? y + Math.max(0, src.H - lowest(src)) * k0 : y + g.m * 1.5); delete b.made; return b;
  }
  function derive(src, dev, take) {
    const b = clone(src), W = dev === 'T' ? 768 : 390; delete b.bin; delete b.place; delete b.down; delete b.tm; delete b.cut;
    if (dev === 'T' && take === 'A') { scaleAll(b, W / src.W, W); return b; }
    const g = cols(W), use = W - 2 * g.m, mode = dev === 'T' ? (take === 'B' ? 'stag' : 'edge') : ({ A: 'stag', B: 'edge', C: 'airy' })[take];
    const caps0 = med(b.rows.map(capOf).filter(Boolean)) || 60, p0 = pitch(b) || caps0 * 1.5, ratio = clamp(p0 / caps0, 1.28, 2.1), k0 = W / src.W;
    const wideDec = b.free.filter((i) => i.k === 'b' && i.w >= src.W * 0.6 && !i.off); if (wideDec.length >= 5 && p0 && !b.rows.some((r) => r.rot)) return bands(b, src, W, g, use, mode, p0, k0);
    // one line per tag, whole tags only, pictures travelling with the tag before them
    const lines = [], byU = new Map();
    [...b.rows].sort((p, q) => p.y - q.y || p.x - q.x).forEach((row) => {
      let cur = null;
      live(row).forEach((i) => {
        const txt = isText(i) || i.let; if (!cur || (txt && i.u !== cur.u && cur.items.some((x) => isText(x)))) {
          if (txt && byU.has(i.u) && lines[lines.length - 1] === byU.get(i.u)) { cur = byU.get(i.u); const lt = [...cur.items].reverse().find(isText); i.gap = lt ? lt.fs * lt.sx * 0.24 : 10; } // a tag that ran over two lines is one line here
          else { cur = { u: i.u, y: row.y, cap: capOf(row), items: [] }; lines.push(cur); i.gap = 0; }
        }
        if (txt && isText(i)) { cur.u = i.u; byU.set(i.u, cur); }
        let at = cur.items.length; if (txt) while (at && isPic(cur.items[at - 1]) && !cur.items[at - 1].let) at--; // words of a tag stay together, its pictures go after
        cur.items.splice(at, 0, i);
      });
    });
    b.free.filter((i) => isPic(i) && !i.off).forEach((i) => { const y = i.cy; const n = lines.findIndex((l) => l.y > y); const l = { pic: i, y, items: [i] }; if (n < 0) lines.push(l); else lines.splice(n, 0, l); });
    const wOf = (l) => rowW({ items: l.items }), W1 = (l) => { const t = l.items.filter((i) => isText(i) || i.let); return rowW({ items: t }); };
    const texts = lines.filter((l) => l.items.some(isText)), widest = Math.max(1, ...texts.map(W1));
    const one = Math.min(use / widest, mode === 'airy' ? 1e9 : 1e9) * (mode === 'airy' ? 0.62 : 1);
    const sc = (l, k) => l.items.forEach((i, n) => { if (isText(i)) i.fs *= k; else { i.w *= k; i.h *= k; } i.gap = n ? (i.gap || 0) * k : 0; i.oy = (i.oy || 0) * k; });
    const rows = [], free = [], ymap = []; let y = (mode === 'airy' ? 1.6 : 1) * Math.max(g.m * 1.5, topSpace(b) * k0), n = 0, prev = -1;
    const put = (items, cap, w, dir) => { const fit = g.at.map((x, i) => ({ x, i })).filter((c) => c.x + w <= W - g.m + 1); let x = g.m; const pool = fit.filter((c) => c.i !== prev); if (mode !== 'edge' && pool.length) { const c = dir === 'far' ? pool[pool.length - 1] : pool[[0, 2, 1, 3, 1, 0, 2, 4][n % 8] % pool.length]; x = c.x; prev = c.i; } n++; rows.push({ id: uid('r'), rot: 0, al: 'l', x, y, items }); };
    const step = [];
    lines.forEach((l) => {
      const hasT = l.items.some(isText);
      if (!hasT) { // a picture on its own line
        const i = l.items[0], ar = i.w / i.h, h0 = i.h / (caps0 || 1), capN = caps0 * one; let h = clamp(h0 * capN * (mode === 'airy' ? 1.7 : 1), capN * 1.4, mode === 'airy' ? 190 : 260), w = h * ar; if (w > use) { w = use; h = w / ar; } if (mode === 'edge') { w = use; h = clamp(w / ar, 60, use * 0.75); }
        const it = { ...i, w, h, oy: -h / 2, gap: 0, rot: 0 }; delete it.cx; delete it.cy; const gp = capN * (ratio - 1); y += gp * 0.3; const save = y; y += h; put([{ ...it, oy: h / 2 }], 0, w, 'far'); ymap.push([l.y, save + h]); y += gp * 1.3; return;
      }
      sc(l, one); const out = l.items.filter((i) => isPic(i) && !i.let); let over = wOf(l) - use;
      if (mode === 'airy' && out.length) l.items = l.items.filter((i) => !out.includes(i));
      else if (over > 0 && out.length) { const tw = out.reduce((s, i) => s + i.w, 0), cap = capOf({ items: l.items }); if (tw - over >= cap * 0.45 * out.length) out.forEach((i) => { i.w *= (tw - over) / tw; }); else l.items = l.items.filter((i) => !out.includes(i)); }
      if (l.items[0]) l.items[0].gap = 0;
      if (mode === 'edge') { const cw = wOf(l); sc(l, use / cw); const c = capOf({ items: l.items }), mx = W * 0.3; if (c > mx) l.items.forEach((i) => { if (isText(i)) i.sy *= mx / c; else i.h *= mx / c; }); }
      const cap = capOf({ items: l.items }), gp = mode === 'edge' ? Math.max(10, cap * 0.22) : cap * (ratio - 1) * (mode === 'airy' ? 1.35 : 1);
      y += cap; put(l.items, cap, wOf(l)); ymap.push([l.y, y, cap / (l.cap || cap)]); step.push(gp); y += gp;
      if (out.length && !l.items.includes(out[0])) out.slice(0, 2).forEach((i) => { const ar = i.w / i.h, h = mode === 'airy' ? Math.min(150, 90 / Math.sqrt(ar)) : cap * 1.6, w = Math.min(use * 0.7, h * ar), hh = w / ar; y += hh; put([{ ...i, w, h: hh, gap: 0, oy: hh / 2, rot: 0 }], 0, w, 'far'); y += gp; });
    });
    // rules, bands and small labels follow the line they sat on
    b.free.filter((i) => !isPic(i)).forEach((i) => {
      if (!ymap.length || i.k === 's') return; const near = [...ymap].filter((m) => m[2]).sort((p, q) => Math.abs(p[0] - caps0 / 2 - i.cy) - Math.abs(q[0] - caps0 / 2 - i.cy))[0]; if (!near) return;
      const kk = near[2], wide = i.w >= src.W * 0.6, it = { ...i, cy: near[1] + (i.cy - near[0]) * kk };
      if (isText(i)) { it.fs = clamp(i.fs * k0, 10, 14); it.cx = 0; const w = E.size(it).w; if (w > use) return; it.cx = clamp(i.cx * k0, g.m + w / 2, W - g.m - w / 2); if (rows.some((r) => it.cy > r.y - (capOf(r) || 1e3) - 4 && it.cy < r.y + 4)) return; } // a small label that would land on the words is left out
      else { it.h = i.h > 6 ? i.h * kk : i.h; it.w = wide ? (i.w >= src.W ? W : use) : Math.max(1, i.w * k0); it.cx = wide ? W / 2 : clamp(i.cx * k0, it.w / 2, W - it.w / 2); if (typeof it.br === 'string') it.br = it.br.replace(/(\d*\.?\d+)px/g, (m, v) => (+v > 400 ? m : +(v * kk).toFixed(1) + 'px')); }
      free.push(it);
    });
    b.rows = rows; b.free = free; b.W = W; b.H = Math.round(Math.max(y, bottom(b)) + Math.max(g.m, 24)); delete b.made; return b;
  }

  root.RM = { cellsOf, markCells, mend, topMargin, botMargin, placeText, holdText, roomOf, setBottom, setHeight, pieces, setPiece, addPiece, cutPiece, uncut, uid, clone, clamp, med, mean, all, find, isPic, isCut, isText, live, capOf, cols, tags, ownerOf, pictures, cells, build, word, setWord, letterToPic, picToLetter, pitchRows, pitch, setPitch, shiftBelow, splitLine, joinLine, placed, wholeRow, loosen, canPutBack, putBack, intoLine, transform, rotate, move, nudge, box, flat, textBy, scaleText, setCase, placeLines, toColumns, evenLines, setMargin, margin, topSpace, setTop, fitHeight, scaleAll, gap, setGap, setCount, setEvery, addPic, dropPic, picHeight, colours, recolour, harmony, TAKES, derive, rowW, rowBox, seg };
})(window);
