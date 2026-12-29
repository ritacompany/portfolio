// A pasted SVG becomes a shape here. Nothing of the file itself is ever put on the page: it is read as text, only the
// drawing's own numbers are taken (paths, boxes, circles, polygons and how they are moved), and a new path is written
// from those numbers. Scripts, links, pictures and outside files have no way through, because they are never copied.
const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
// any path text to a list of M, L, C, Q and Z with whole positions; null when it is not a path
export function readPath(text) {
  const out = []; let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, was = '';
  const skip = () => { while (i < text.length && /[\s,]/.test(text[i])) i++; }, num = () => { skip(); const m = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(text.slice(i, i + 40)); if (!m) return NaN; i += m[0].length; return +m[0]; }, flag = () => { skip(); const c = text[i]; if (c !== '0' && c !== '1') return NaN; i++; return +c; };
  while (true) {
    skip(); if (i >= text.length) break; if (/[a-zA-Z]/.test(text[i])) { cmd = text[i++]; if (!(cmd.toUpperCase() in ARGS)) return null; } else if (!cmd || /[zZ]/.test(cmd)) return null;
    const C = cmd.toUpperCase(), rel = C !== cmd, a = []; if (!out.length && C !== 'M') return null;
    for (let k = 0; k < ARGS[C]; k++) a.push(C === 'A' && (k === 3 || k === 4) ? flag() : num()); if (a.some((v) => !Number.isFinite(v))) return null;
    const X = (v) => (rel ? x + v : v), Y = (v) => (rel ? y + v : v);
    if (C === 'M') { x = X(a[0]); y = Y(a[1]); sx = x; sy = y; out.push(['M', x, y]); cmd = rel ? 'l' : 'L'; }
    else if (C === 'L' || C === 'H' || C === 'V') { [x, y] = C === 'L' ? [X(a[0]), Y(a[1])] : C === 'H' ? [X(a[0]), y] : [x, Y(a[0])]; out.push(['L', x, y]); }
    else if (C === 'C' || C === 'S') { const q = C === 'C' ? a : [NaN, NaN, ...a], [x1, y1] = C === 'C' ? [X(q[0]), Y(q[1])] : /[CS]/.test(was) ? [2 * x - px, 2 * y - py] : [x, y], x2 = X(q[2]), y2 = Y(q[3]), ex = X(q[4]), ey = Y(q[5]); out.push(['C', x1, y1, x2, y2, ex, ey]); px = x2; py = y2; x = ex; y = ey; }
    else if (C === 'Q' || C === 'T') { const [x1, y1] = C === 'Q' ? [X(a[0]), Y(a[1])] : /[QT]/.test(was) ? [2 * x - px, 2 * y - py] : [x, y], ex = X(a[a.length - 2]), ey = Y(a[a.length - 1]); out.push(['Q', x1, y1, ex, ey]); px = x1; py = y1; x = ex; y = ey; }
    else if (C === 'A') { const ex = X(a[5]), ey = Y(a[6]); arc(out, x, y, ...a.slice(0, 5), ex, ey); x = ex; y = ey; }
    else { out.push(['Z']); x = sx; y = sy; }
    was = C;
  }
  return out.length > 1 ? out : null;
}
function arc(out, x1, y1, rx, ry, turn, big, sweep, x2, y2) { // the usual turning of an arc into curves
  rx = Math.abs(rx); ry = Math.abs(ry); if (!rx || !ry) { out.push(['L', x2, y2]); return; } if (x1 === x2 && y1 === y2) return;
  const p = turn * Math.PI / 180, c = Math.cos(p), s = Math.sin(p), dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, a = c * dx + s * dy, b = c * dy - s * dx, l = a * a / (rx * rx) + b * b / (ry * ry); if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const k = (big === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))), u = k * rx * b / ry, v = -k * ry * a / rx, cx = c * u - s * v + (x1 + x2) / 2, cy = s * u + c * v + (y1 + y2) / 2;
  const t0 = Math.atan2((b - v) / ry, (a - u) / rx); let d = Math.atan2((-b - v) / ry, (-a - u) / rx) - t0; if (sweep && d < 0) d += 2 * Math.PI; if (!sweep && d > 0) d -= 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(d) / (Math.PI / 2) - 1e-6)), h = d / n, f = 4 / 3 * Math.tan(h / 4), at = (q, r) => [cx + c * rx * q - s * ry * r, cy + s * rx * q + c * ry * r];
  for (let i = 0; i < n; i++) { const p0 = t0 + i * h, p1 = p0 + h, C0 = Math.cos(p0), S0 = Math.sin(p0), C1 = Math.cos(p1), S1 = Math.sin(p1); out.push(['C', ...at(C0 - f * S0, S0 + f * C0), ...at(C1 + f * S1, S1 - f * C1), ...(i === n - 1 ? [x2, y2] : at(C1, S1))]); }
}
export const moved = (segs, m) => segs.map((s) => { const o = [s[0]]; for (let i = 1; i < s.length; i += 2) o.push(m[0] * s[i] + m[2] * s[i + 1] + m[4], m[1] * s[i] + m[3] * s[i + 1] + m[5]); return o; });
const r2 = (v) => Math.round(v * 100) / 100 || 0;
export const writePath = (segs) => segs.map((s) => s[0] + s.slice(1).map(r2).join(' ')).join('');
// each outline on its own, as points, for measuring
function rings(segs) {
  const all = []; let q = null, x = 0, y = 0; for (const s of segs) { if (s[0] === 'M') all.push(q = { segs: [s], pts: [[s[1], s[2]]] }); else { q.segs.push(s); if (s[0] === 'L') q.pts.push([s[1], s[2]]); else if (s[0] !== 'Z') for (let i = 1; i <= 12; i++) { const t = i / 12, u = 1 - t; q.pts.push(s[0] === 'C' ? [u * u * u * x + 3 * u * u * t * s[1] + 3 * u * t * t * s[3] + t * t * t * s[5], u * u * u * y + 3 * u * u * t * s[2] + 3 * u * t * t * s[4] + t * t * t * s[6]] : [u * u * x + 2 * u * t * s[1] + t * t * s[3], u * u * y + 2 * u * t * s[2] + t * t * s[4]]); } } if (s.length > 1) { x = s[s.length - 2]; y = s[s.length - 1]; } }
  for (const r of all) r.area = r.pts.reduce((a, p, i) => { const n = r.pts[(i + 1) % r.pts.length]; return a + p[0] * n[1] - n[0] * p[1]; }, 0) / 2; return all;
}
const inside = (p, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if ((pts[i][1] > p[1]) !== (pts[j][1] > p[1]) && p[0] < (pts[j][0] - pts[i][0]) * (p[1] - pts[i][1]) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c; return c; };
function flip(ring) { // the same outline walked the other way
  const s = ring.segs.filter((q) => q[0] !== 'Z'), P = s.map((q) => q.slice(-2)), out = [['M', ...P[P.length - 1]]]; for (let i = s.length - 1; i > 0; i--) { const q = s[i], to = P[i - 1]; out.push(q[0] === 'C' ? ['C', q[3], q[4], q[1], q[2], ...to] : q[0] === 'Q' ? ['Q', q[1], q[2], ...to] : ['L', ...to]); } return { ...ring, segs: out, area: -ring.area };
}
// one part of the drawing with its outer edges wound one way and its holes the other, so parts can be joined and holes stay holes
function wound(segs, evenodd) {
  let rs = rings(segs).filter((r) => Math.abs(r.area) > 1e-6); if (!rs.length) return [];
  if (evenodd) rs = rs.map((r) => { const deep = rs.filter((o) => o !== r && Math.abs(o.area) > Math.abs(r.area) && inside(r.pts[0], o.pts)).length; return (deep % 2 === 0) === (r.area > 0) ? r : flip(r); });
  else { const big = rs.reduce((a, r) => (Math.abs(r.area) > Math.abs(a.area) ? r : a)); if (big.area < 0) rs = rs.map(flip); }
  return rs.flatMap((r) => [...r.segs.filter((s) => s[0] !== 'Z'), ['Z']]);
}
export const boxOf = (segs) => { const p = rings(segs).flatMap((r) => r.pts); let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const [x, y] of p) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c - a, d - b]; };

const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function transform(t) {
  let m = [1, 0, 0, 1, 0, 0]; for (const [, f, q] of (t || '').matchAll(/(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g)) { const a = (q.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []).map(Number), D = Math.PI / 180;
    if (f === 'matrix' && a.length === 6) m = mul(m, a); else if (f === 'translate') m = mul(m, [1, 0, 0, 1, a[0] || 0, a[1] || 0]); else if (f === 'scale') m = mul(m, [a[0] ?? 1, 0, 0, a[1] ?? a[0] ?? 1, 0, 0]);
    else if (f === 'rotate') { const r = (a[0] || 0) * D, c = Math.cos(r), s = Math.sin(r), x = a[1] || 0, y = a[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -x, -y]); } else if (f === 'skewX') m = mul(m, [1, 0, Math.tan((a[0] || 0) * D), 1, 0, 0]); else if (f === 'skewY') m = mul(m, [1, Math.tan((a[0] || 0) * D), 0, 1, 0, 0]); }
  return m;
}
const n = (e, k, d = 0) => { const v = parseFloat(e.getAttribute(k)); return Number.isFinite(v) ? v : d; };
function geometry(e) {
  const k = e.localName; if (k === 'path') return readPath(e.getAttribute('d') || '');
  if (k === 'rect') { const x = n(e, 'x'), y = n(e, 'y'), w = n(e, 'width'), h = n(e, 'height'); if (!(w > 0 && h > 0)) return null; let rx = n(e, 'rx', NaN), ry = n(e, 'ry', NaN); if (Number.isNaN(rx)) rx = ry; if (Number.isNaN(ry)) ry = rx; rx = Math.min(rx || 0, w / 2); ry = Math.min(ry || 0, h / 2); return readPath(rx && ry ? `M${x + rx} ${y}H${x + w - rx}A${rx} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${rx} ${ry} 0 0 1 ${x + w - rx} ${y + h}H${x + rx}A${rx} ${ry} 0 0 1 ${x} ${y + h - ry}V${y + ry}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`); }
  if (k === 'circle' || k === 'ellipse') { const x = n(e, 'cx'), y = n(e, 'cy'), a = k === 'circle' ? n(e, 'r') : n(e, 'rx'), b = k === 'circle' ? a : n(e, 'ry'); return a > 0 && b > 0 ? readPath(`M${x} ${y - b}A${a} ${b} 0 0 1 ${x} ${y + b}A${a} ${b} 0 0 1 ${x} ${y - b}Z`) : null; }
  if (k === 'polygon' || k === 'polyline') { const p = (e.getAttribute('points') || '').match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []; return p.length >= 4 ? readPath('M' + p.slice(0, p.length - p.length % 2).join(' ') + (k === 'polygon' ? 'Z' : '')) : null; }
  return null; // a line has nothing inside it
}
const SKIP = new Set(['defs', 'clippath', 'mask', 'symbol', 'style', 'title', 'desc', 'metadata', 'lineargradient', 'radialgradient', 'pattern', 'filter', 'marker', 'animate', 'animatetransform', 'animatemotion', 'set']);
const no = (why) => ({ ok: false, why });
// what comes back: { ok, d, w, h, notes } or { ok: false, why }
export function readSvg(source) {
  const text = String(source || '').trim(), notes = []; if (!text) return no('There is nothing here yet. Paste an SVG, or drop an SVG file.');
  if (text.length > 400000) return no('This file is very large for a cursor. Simplify the drawing (in Figma: Flatten, or Simplify vector) and try again.');
  let parts = [], view = null, saw = {};
  if (/^[Mm]\s*[-+.\d]/.test(text)) { const p = readPath(text); if (!p) return no('This looks like the inside of a path, but part of it is missing. Copy the whole SVG and try again.'); parts = [{ segs: wound(p, false) }]; }
  else {
    if (!/<svg[\s>]/i.test(text)) return no(/^<\?xml|^</.test(text) ? 'There is no SVG in this file. It should have <svg near the start.' : 'This is not an SVG. In Figma: right click the shape, Copy as, Copy as SVG, then paste here.');
    let doc = new DOMParser().parseFromString(/<svg[^>]*\sxmlns=/i.test(text) ? text : text.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"'), 'image/svg+xml'), svg = doc.querySelector('parsererror') ? null : doc.documentElement;
    if (!svg || svg.localName !== 'svg') { if (!/<\/svg\s*>|<svg[^>]*\/>/i.test(text)) return no('The end of this SVG is missing. Copy all of it, from <svg to </svg>.'); svg = new DOMParser().parseFromString(text, 'text/html').querySelector('svg'); } if (!svg) return no('This SVG is damaged and cannot be read. Export it again and try once more.');
    const vb = (svg.getAttribute('viewBox') || '').match(/[-+]?[\d.]+(?:e[-+]?\d+)?/gi)?.map(Number); view = vb?.length === 4 ? vb : n(svg, 'width') && n(svg, 'height') ? [0, 0, n(svg, 'width'), n(svg, 'height')] : null;
    const css = {}; for (const st of svg.getElementsByTagName('style')) for (const [, sel, body] of st.textContent.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const s of sel.split(',')) { const c = /^\s*\.([\w-]+)\s*$/.exec(s); if (c) css[c[1]] = (css[c[1]] || '') + ';' + body; }
    const prop = (e, k) => { const from = (t) => [...(t || '').matchAll(new RegExp('(?:^|;)\\s*' + k + '\\s*:\\s*([^;!]+)', 'gi'))].pop()?.[1].trim(), cls = (e.getAttribute('class') || '').split(/\s+/).map((c) => from(css[c])).filter(Boolean).pop(); return from(e.getAttribute('style')) ?? cls ?? e.getAttribute(k) ?? undefined; };
    let count = 0; const walk = (e, m, up, deep) => {
      if (++count > 6000 || deep > 60) { saw.big = true; return; } const k = e.localName.toLowerCase(); if (k === 'script') { saw.script = true; return; } if (k === 'image') { saw.image = true; return; } if (k === 'text') { if (e.textContent.trim()) saw.text = true; return; } if (k === 'use') { saw.use = true; return; } if (k === 'foreignobject') { saw.other = true; return; } if (SKIP.has(k)) return;
      if ([...e.attributes].some((a) => /^on/i.test(a.name))) saw.script = true; if (e.hasAttribute('mask') || (e.hasAttribute('clip-path') && k !== 'g')) saw.mask = true;
      const now = { ...up }; for (const q of ['fill', 'stroke', 'fill-rule', 'visibility']) { const v = prop(e, q); if (v !== undefined && v !== 'inherit') now[q] = v; } if (prop(e, 'display') === 'none' || now.visibility === 'hidden' || prop(e, 'opacity') === '0') return;
      const t = mul(m, transform(e.getAttribute('transform')));
      if (['svg', 'g', 'a', 'switch'].includes(k)) { for (const c of e.children) walk(c, t, now, deep + 1); return; }
      if (k === 'line') { saw.open = true; return; } const g = geometry(e); if (!g) { if (k === 'path') saw.bad = true; return; }
      const filled = now.fill !== 'none' && now.fill !== 'transparent' && prop(e, 'fill-opacity') !== '0', lined = now.stroke && now.stroke !== 'none', segs = moved(g, t);
      if (filled) parts.push({ segs: wound(segs, now['fill-rule'] === 'evenodd'), rect: k === 'rect' }); else if (lined) { const closed = rings(segs).filter((r) => { const a = r.pts[0], b = r.pts[r.pts.length - 1], [, , w, h] = boxOf(r.segs); return r.segs.some((s) => s[0] === 'Z') || Math.hypot(a[0] - b[0], a[1] - b[1]) < Math.max(w, h) * 0.02; }); if (closed.length) { saw.line = true; parts.push({ segs: wound(closed.flatMap((r) => r.segs), false) }); } else saw.open = true; }
    }; walk(svg, [1, 0, 0, 1, 0, 0], { fill: 'black', stroke: 'none', 'fill-rule': 'nonzero' }, 0);
  }
  if (saw.big) return no('This drawing has thousands of parts, too many for a cursor. Simplify it (in Figma: Flatten) and try again.');
  parts = parts.filter((p) => p.segs.length);
  if (view && parts.length > 1) { const [a, b, w, h] = boxOf(parts[0].segs); if (parts[0].segs.filter((s) => s[0] !== 'Z').length <= 9 && Math.abs(a - view[0]) < view[2] * .01 && Math.abs(b - view[1]) < view[3] * .01 && w > view[2] * .98 && h > view[3] * .98) { parts.shift(); notes.push('The plain background behind the drawing was left out.'); } }
  if (!parts.length) return no(saw.image ? 'This SVG only holds a picture (a photo or a PNG), so it has no shape to use. Export the drawing itself as SVG.' : saw.text ? 'This SVG is made of typed letters, which need their font to show. Turn them into shapes first (in Figma: Flatten, or Outline text), then paste it again.' : saw.open ? 'This SVG is drawn with open lines, so there is no inside to fill. Turn the lines into shapes first (in Figma: Outline stroke), then paste it again.' : saw.use ? 'This SVG points to copies of a drawing kept somewhere else. Flatten it before you copy it.' : saw.bad ? 'The path in this SVG is damaged. Export it again and try once more.' : 'This SVG has no shape in it.');
  if (saw.script) notes.push('It had code in it. The tool threw that away and kept only the drawing.'); if (saw.image) notes.push('A picture inside it was left out.'); if (saw.text) notes.push('Typed letters were left out. Outline them first if you want them.'); if (saw.open) notes.push('Open lines were left out, because they have no inside.'); if (saw.line) notes.push('It was drawn as an outline, so the tool filled in the inside.'); if (saw.mask) notes.push('The tool ignored a mask in it.'); if (saw.use) notes.push('Copied parts were left out. Flatten it first if something is missing.');
  let segs = parts.flatMap((p) => p.segs); const cmds = segs.length, [x, y, w, h] = boxOf(segs); if (!(w > 0 && h > 0) || ![x, y, w, h].every(Number.isFinite)) return no('This SVG has no inside to fill.');
  if (cmds > 2500) return no(`This drawing has ${cmds.toLocaleString('en')} points, too many for a cursor. Simplify it and keep it under 2,500.`); if (Math.max(w / h, h / w) > 12) return no('This shape is so thin that it would look like a line. Use one that is less than 12 times as long as it is wide.');
  const k = 100 / Math.max(w, h); segs = moved(segs, [k, 0, 0, k, -x * k, -y * k]); return { ok: true, d: writePath(segs), w: r2(w * k), h: r2(h * k), notes };
}
export const safePath = (d) => typeof d === 'string' && d.length < 200000 && /^[MLCQZ\d.\s-]+$/.test(d) && d[0] === 'M';
