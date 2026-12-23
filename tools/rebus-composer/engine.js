// Rebus composer engine: turns a board (plain data) into placed boxes, and placed boxes into HTML.
// Every text box is trimmed: its height is cap top to baseline and its width is the ink advance without trailing tracking.
//
// board = { W, H, bg, rows: [row], free: [item], pad }
// row   = { id, x, y, al: 'l'|'c'|'r', rot, items }   x is the anchor edge, y is the baseline
// item  = text { k:'t', s, f, wt, fs, tr, sx, sy, sl, c } | picture { k:'p', w, h, ... } | shape { k:'b' } | drawing { k:'s', svg }
//   in a row: gap (space before), oy (up from the cap middle for pictures, from the baseline for text)
//   free:     cx, cy (centre)
(function (root) {
  const FAM = { Satoshi: 'Satoshi, sans-serif', 'Instrument Serif': '"Instrument Serif", serif', UnifrakturMaguntia: 'UnifrakturMaguntia, serif', 'ui-monospace': 'ui-monospace, Menlo, monospace' };
  const fam = (f) => FAM[f] || `"${f}", sans-serif`;
  const cv = document.createElement('canvas').getContext('2d');
  let memo = new Map();
  const reset = () => { memo = new Map(); };
  // metrics at 100px, so every size shares one measurement
  function face(f, wt) {
    const k = f + wt; if (memo.has(k)) return memo.get(k);
    cv.font = `${wt} 100px ${fam(f)}`; cv.letterSpacing = '0px';
    const m = cv.measureText('H');
    const r = { cap: m.actualBoundingBoxAscent / 100, asc: m.fontBoundingBoxAscent / 100, desc: m.fontBoundingBoxDescent / 100 };
    memo.set(k, r); return r;
  }
  function run(s, f, wt) {
    const k = f + wt + '|' + s; if (memo.has(k)) return memo.get(k);
    cv.font = `${wt} 100px ${fam(f)}`;
    const m = cv.measureText(s || ' ');
    const r = { w: m.width / 100, lsb: -m.actualBoundingBoxLeft / 100, n: [...s].length };
    memo.set(k, r); return r;
  }
  function size(it) {
    if (it.k !== 't') return { w: it.w, h: it.h };
    const r = run(it.s, it.f, it.wt), c = face(it.f, it.wt);
    return { w: Math.max(1, (r.w + (r.n - 1) * it.tr) * it.fs * it.sx), h: c.cap * it.fs * it.sy };
  }
  const D = Math.PI / 180;
  function layout(b) {
    const out = [];
    for (const row of b.rows) {
      const its = row.items.filter((i) => !i.off); if (!its.length) continue;
      const sz = its.map(size);
      const cap = Math.max(0, ...its.map((i, n) => (i.k === 't' ? sz[n].h : 0)));
      let w = 0; its.forEach((i, n) => { w += sz[n].w + (n ? i.gap : 0); });
      let x = row.al === 'c' ? -w / 2 : row.al === 'r' ? -w : 0;
      if (b.optical && row.al !== 'c') { // hang the side bearing so the ink meets the margin
        const e = row.al === 'l' ? its[0] : null;
        if (e && e.k === 't') x -= run(e.s, e.f, e.wt).lsb * e.fs * e.sx;
      }
      const cs = Math.cos((row.rot || 0) * D), sn = Math.sin((row.rot || 0) * D);
      its.forEach((i, n) => {
        if (n) x += i.gap;
        const { w: iw, h } = sz[n], lx = x + iw / 2, ly = i.k === 't' ? -h / 2 - (i.oy || 0) : -cap / 2 - (i.oy || 0);
        x += iw;
        out.push({ it: i, row, w: iw, h, cx: row.x + lx * cs - ly * sn, cy: row.y + lx * sn + ly * cs, rot: (row.rot || 0) + (i.rot || 0) });
      });
    }
    for (const i of b.free) if (!i.off) { const s = size(i); out.push({ it: i, row: null, w: s.w, h: s.h, cx: i.cx, cy: i.cy, rot: i.rot || 0 }); }
    out.sort((p, q) => (p.it.z || 0) - (q.it.z || 0));
    return out;
  }
  const n2 = (v) => +(+v).toFixed(2);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const SHAPES = {
    square: {}, rounded: { br: '14%' }, circle: { br: '50%' }, pill: { br: '999px' }, arch: { br: '999px 999px 0 0' },
    half: { br: '999px 999px 0 0', ratio: 2 }, quarter: { br: '100% 0 0 0' }, triangle: { cp: 'polygon(50% 0,100% 100%,0 100%)' },
    diamond: { cp: 'polygon(50% 0,100% 50%,50% 100%,0 50%)' },
    star: { cp: 'polygon(50% 2%,57% 20%,75% 9%,73% 29%,95% 28%,81% 43%,99% 55%,78% 61%,88% 80%,67% 77%,65% 98%,51% 83%,38% 98%,34% 78%,13% 84%,22% 65%,2% 56%,20% 45%,7% 28%,28% 29%,26% 9%,44% 20%)' },
    blob: { br: '40% 60% 50% 50%' },
  };
  // a cutout is an image shown whole with nothing behind it: its border follows the image, not the box
  const isCut = (i) => i.k === 'p' && !!i.img && !!i.clear && i.fit === 'contain';
  const shadowOf = (v) => `filter:drop-shadow(${n2(v * 0.012)}px ${n2(v * 0.03)}px ${n2(v * 0.045)}px rgba(0,0,0,${n2(0.12 + v * 0.0042)}));`;
  // css for the box itself; img(id) gives a url for an uploaded picture
  function boxCss(n) {
    const i = n.it; let s = '';
    if (i.op != null && i.op !== 1) s += `opacity:${n2(i.op)};`;
    if (isCut(i)) return s + (i.sh ? shadowOf(i.sh) : '');
    if (i.k === 'p' || i.k === 'b') {
      const sh = i.shape && SHAPES[i.shape];
      const br = sh ? sh.br : i.br, cp = sh ? sh.cp : i.cp;
      if (br) s += `border-radius:${br};`; if (cp) s += `clip-path:${cp};`;
      if (!(i.img && i.clear)) s += `background:${i.bg || 'transparent'};`;
      if (i.bd) s += i.bd + ';';
    }
    return s;
  }
  function cutout(n, img) {
    const i = n.it, u = img && img(i.img), flip = i.flip ? 'transform:scaleX(-1);' : ''; if (!u) return '';
    const e = i.ew > 0 && img.edge ? img.edge(i.img) : null; let line = '';
    if (e) { // twice the thickness, because the image covers the inner half of the line
      const k = Math.max(e.w / n.w, e.h / n.h), how = RE_EDGE.includes(i.es) ? i.es : 'smooth', join = how === 'smooth' ? 'round' : how === 'cut' ? 'miter' : 'bevel', c = esc(i.ec || '#fcfbf7');
      line = `<svg aria-hidden="true" data-edge="${how}" viewBox="0 0 ${e.w} ${e.h}" style="position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible;${flip}"><path d="${e[how]}" fill="${c}" fill-rule="evenodd" stroke="${c}" stroke-width="${n2(i.ew * 2 * k)}" stroke-linejoin="${join}" stroke-miterlimit="3"/></svg>`;
    }
    return line + `<img alt="" draggable="false" src="${u}" style="position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:contain;${flip}">`;
  }
  const RE_EDGE = ['smooth', 'cut', 'torn'];
  function boxEdge(n) { // a picture box keeps its border inside its own shape
    const i = n.it; if (i.k !== 'p' || !(i.ew > 0)) return ''; const sh = i.shape && SHAPES[i.shape], cp = sh ? sh.cp : i.cp, c = esc(i.ec || '#fcfbf7'), poly = /^polygon\((.*)\)$/.exec(cp || '');
    if (poly) { const px = (v, s) => (v.endsWith('%') ? parseFloat(v) / 100 * s : parseFloat(v)), pts = poly[1].split(',').map((p) => { const [a, b] = p.trim().split(/\s+/); return `${n2(px(a, n.w))},${n2(px(b, n.h))}`; }).join(' '); return `<svg aria-hidden="true" data-edge="box" viewBox="0 0 ${n2(n.w)} ${n2(n.h)}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;display:block"><polygon points="${pts}" fill="none" stroke="${c}" stroke-width="${n2(i.ew * 2)}"/></svg>`; }
    return `<i data-edge="box" style="position:absolute;inset:0;box-sizing:border-box;border:${n2(Math.min(i.ew, n.w / 2, n.h / 2))}px solid ${c};border-radius:inherit"></i>`;
  }
  function inner(n, img) {
    const i = n.it;
    if (i.k === 't') {
      const c = face(i.f, i.wt), A = Math.round(c.asc * i.fs), B = Math.round(c.desc * i.fs), base = (i.fs - A - B) / 2 + A; // browsers round both, so the baseline lands here in a 1em line
      const tf = `${i.sl ? `skewX(${-i.sl}deg) ` : ''}scale(${+i.sx.toFixed(4)},${+i.sy.toFixed(4)})`;
      return `<span style="position:absolute;left:0;bottom:0;height:${n2(c.cap * i.fs)}px;transform:${tf};transform-origin:0 100%"><span style="display:block;margin-top:${n2(c.cap * i.fs - base)}px;font:${i.wt} ${n2(i.fs)}px/1 ${esc(fam(i.f))};letter-spacing:${+i.tr.toFixed(4)}em;color:${i.c};white-space:pre;text-transform:none">${esc(i.s)}</span></span>`;
    }
    if (i.k === 's') return i.svg;
    if (isCut(i)) return cutout(n, img);
    if (i.k === 'p' && i.img) {
      const u = img && img(i.img); if (!u) return boxEdge(n);
      return `<img alt="" draggable="false" src="${u}" style="position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:${i.fit || 'cover'};object-position:${n2(i.px ?? 50)}% ${n2(i.py ?? 50)}%;transform:scale(${n2(i.zoom || 1)}) ${i.flip ? 'scaleX(-1)' : ''};transform-origin:${n2(i.px ?? 50)}% ${n2(i.py ?? 50)}%">` + boxEdge(n);
    }
    return boxEdge(n);
  }
  const place = (n) => `left:${n2(n.cx - n.w / 2)}px;top:${n2(n.cy - n.h / 2)}px;width:${n2(n.w)}px;height:${n2(n.h)}px;${n.rot ? `transform:rotate(${n2(n.rot)}deg);` : ''}`;
  const clip = (n) => (n.it.k === 'p' && !isCut(n.it) ? 'overflow:hidden;' : '');
  function html(b, img) {
    return layout(b).map((n) => {
      const i = n.it, a = i.k === 'p' ? ' data-picture-slot' + (i.let ? ` data-letter="${esc(i.let.toLowerCase())}"` : '') : i.k === 't' && i.lab ? ' data-label' : '';
      return `<div${a} data-i="${esc(i.id)}" style="position:absolute;box-sizing:border-box;${place(n)}${boxCss(n)}${clip(n)}">${inner(n, img)}</div>`;
    }).join('\n');
  }
  root.RE = { layout, size, face, run, html, inner, boxCss, place, clip, isCut, fam, SHAPES, reset, n2, esc };
})(window);
