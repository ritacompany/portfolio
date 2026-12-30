// The drawing kit: solid black shapes, a heavy outline round each object and thin lines inside it, seen through one camera.
// The numbers are places on his board: x runs right, y runs down the board, z rises off it. From above, a picture is what the flat board shows. Tipped, it is the same object in the 3D board.
import { createRequire } from "node:module"; import { readFileSync } from "node:fs";
const req = createRequire(process.env.KIT_MODULES ? process.env.KIT_MODULES + "/x.js" : import.meta.url), paper = req("paper/dist/paper-core.js"), opentype = req("opentype.js");
paper.setup(new paper.Size(1000, 1000));
// the camera is the scroll page's own: straight above is turn 90 and tilt 90, tipped is turn 58 and tilt 41
export const ABOVE = [90, 90], TIPPED = [58, 41]; const S = 1; let sa = 1, ca = 0, se = 1, ce = 0, O = [0, 0, 0];
export const camera = ([turn, tilt]) => { const r = Math.PI / 180, z = (v) => Math.abs(v) < 1e-9 ? 0 : v; sa = Math.sin(turn * r); ca = z(Math.cos(turn * r)); se = Math.sin(tilt * r); ce = z(Math.cos(tilt * r)); }; export const at = (x, y, z = 0) => { O = [x, y, z]; };
const turnTo = ([x, y, z]) => [x * sa - y * ca, (x * ca + y * sa) * se - z * ce]; export const iso = ([x, y, z]) => turnTo([x + O[0], y + O[1], z + O[2]]);
const add = (a, b) => a.map((v, i) => v + b[i]), mul = (a, k) => a.map((v) => v * k), vec = (d) => turnTo(d); export { vec };
// ---- surfaces: every flat shape is drawn on one of these, so lettering and details lie on the object
export const plane = (o, u, v) => ({ at: (a, b) => iso(add(o, add(mul(u, a), mul(v, b)))), lift: (n) => plane(add(o, n), u, v), get seen() { const p = turnTo(u), q = turnTo(v); return p[0] * q[1] - p[1] * q[0] > .06; } });
export const top = (z, x = 0, y = 0) => plane([x, y, z], [1, 0, 0], [0, 1, 0]);          // lying flat, what you see from above
export const topAt = (z, x, y, deg) => { const a = deg * Math.PI / 180; return plane([x, y, z], [Math.cos(a), Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0]); };
export const left = (y, x = 0, z = 0) => plane([x, y, z], [1, 0, 0], [0, 0, -1]);        // the front face, edge on from above
export const right = (x, y = 0, z = 0) => plane([x, y, z], [0, -1, 0], [0, 0, -1]);      // the side face, edge on from above
// ---- flat shapes: lists of [M|L|C|Z, points]
const K = .5523;
export const poly = (...p) => [["M", p[0]], ...p.slice(1).map((q) => ["L", q]), ["Z"]];
export const line = (...p) => [["M", p[0]], ...p.slice(1).map((q) => ["L", q])];
export const rect = (x, y, w, h, r = 0) => { if (!r) return poly([x, y], [x + w, y], [x + w, y + h], [x, y + h]); r = Math.min(r, w / 2, h / 2); const k = r * (1 - K), X = x + w, Y = y + h;
  return [["M", [x + r, y]], ["L", [X - r, y]], ["C", [X - k, y], [X, y + k], [X, y + r]], ["L", [X, Y - r]], ["C", [X, Y - k], [X - k, Y], [X - r, Y]], ["L", [x + r, Y]], ["C", [x + k, Y], [x, Y - k], [x, Y - r]], ["L", [x, y + r]], ["C", [x, y + k], [x + k, y], [x + r, y]], ["Z"]]; };
export const circ = (x, y, r, q = r) => [["M", [x + r, y]], ["C", [x + r, y + q * K], [x + r * K, y + q], [x, y + q]], ["C", [x - r * K, y + q], [x - r, y + q * K], [x - r, y]], ["C", [x - r, y - q * K], [x - r * K, y - q], [x, y - q]], ["C", [x + r * K, y - q], [x + r, y - q * K], [x + r, y]], ["Z"]];
export const arc = (x, y, r, a, b) => { const n = Math.max(1, Math.ceil(Math.abs(b - a) / 90)), s = (b - a) / n * Math.PI / 180, k = 4 / 3 * Math.tan(s / 4), out = []; for (let i = 0; i <= n; i++) { const t = a * Math.PI / 180 + s * i, p = [x + r * Math.cos(t), y + r * Math.sin(t)]; if (!i) out.push(["M", p]); else { const t0 = t - s, q = [x + r * Math.cos(t0), y + r * Math.sin(t0)]; out.push(["C", [q[0] - k * r * Math.sin(t0), q[1] + k * r * Math.cos(t0)], [p[0] + k * r * Math.sin(t), p[1] - k * r * Math.cos(t)], p]); } } return out; };
export const curve = (p, ...c) => [["M", p], ...c.map((q) => ["C", ...q])];
const conv = (cmds, dx, dy, k) => { let c = [0, 0]; const m = (x, y) => [x * k + dx, y * k + dy]; return cmds.map((q) => { if (q.type === "Z") return ["Z"]; const p = m(q.x, q.y); let o; if (q.type === "Q") { const z = m(q.x1, q.y1); o = ["C", c.map((v, i) => v + (z[i] - v) * 2 / 3), p.map((v, i) => v + (z[i] - v) * 2 / 3), p]; } else if (q.type === "C") o = ["C", m(q.x1, q.y1), m(q.x2, q.y2), p]; else o = [q.type, p]; c = p; return o; }); };
const FONT = {}; for (const w of ["Bold", "Medium", "Regular"]) { const b = readFileSync(new URL(`../flat/fonts/Satoshi-${w}.ttf`, import.meta.url)); FONT[w] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); }
export const words = (t, x, y, size, { w = "Bold", mid = false, track = 0 } = {}) => { const f = FONT[w], n = f.getAdvanceWidth(t, size, { letterSpacing: track }); return conv(f.getPath(t, mid ? x - n / 2 : x, y, size, { letterSpacing: track }).commands, 0, 0, 1); };
// an icon from ordinary path data, drawn in a 24 box
export const icon = (d, x, y, size) => { const p = new paper.CompoundPath(d), out = [], k = size / 24, m = (q) => [q.x * k + x, q.y * k + y]; for (const c of p.children) { c.curves.forEach((v, i) => { if (!i) out.push(["M", m(v.point1)]); out.push(v.isStraight() ? ["L", m(v.point2)] : ["C", m(v.point1.add(v.handle1)), m(v.point2.add(v.handle2)), m(v.point2)]); }); if (c.closed) out.push(["Z"]); } p.remove(); return out; };
// ---- putting a shape on a surface
export const raw = (pl, sh) => sh.map(([c, ...p]) => [c, ...p.map((q) => pl.at(q[0], q[1]))]);
export const on = (pl, sh) => pl.seen ? raw(pl, sh) : []; // a face seen edge on has nothing to show
const move = (sh, d) => sh.map(([c, ...p]) => [c, ...p.map((q) => [q[0] + d[0], q[1] + d[1]])]);
export const tipped = () => ce, icons = 1, lean = [0, 0]; const n2 = (v) => +v.toFixed(2), str = (sh) => sh.map(([c, ...p]) => c + p.map((q) => q.map(n2).join(" ")).join(" ")).join("");
const segs = (sh) => { const out = []; let c, s; for (const [k, ...p] of sh) { if (k === "M") { c = s = p[0]; } else if (k === "Z") { if (Math.hypot(c[0] - s[0], c[1] - s[1]) > .01) out.push([c, s]); c = s; } else { out.push([c, ...p]); c = p[p.length - 1]; } } return out; };
// cut curves where they run along the sweep, so a rounded side is exact
const cut = (q, d) => { if (q.length === 2) return [q]; const [a, b, c, e] = q, X = (u, v) => (v[0] - u[0]) * d[1] - (v[1] - u[1]) * d[0], p0 = X(a, b), p1 = X(b, c), p2 = X(c, e), A = p0 - 2 * p1 + p2, B = 2 * (p1 - p0), D = B * B - 4 * A * p0; let ts = Math.abs(A) < 1e-9 ? [-p0 / B] : D < 0 ? [] : [(-B + Math.sqrt(D)) / 2 / A, (-B - Math.sqrt(D)) / 2 / A]; ts = ts.filter((t) => t > .001 && t < .999).sort((x, y) => x - y); if (!ts.length) return [q]; const t = ts[0], l = (u, v) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], ab = l(a, b), bc = l(b, c), ce = l(c, e), m = l(ab, bc), n = l(bc, ce), z = l(m, n); return [[a, ab, m, z], ...cut([z, n, ce, e], d)]; };
export const path = str; const P = (sh) => new paper.CompoundPath({ pathData: typeof sh === "string" ? sh : str(sh), insert: false });
const join = (list) => { let u = null; for (const s of list) { const p = typeof s === "string" || Array.isArray(s) ? P(s) : s; p.fillRule = "nonzero"; u = u ? u.unite(p, { insert: false }) : p.unite(p, { insert: false }); } return u; };
const tidy = (p) => { for (const c of (p.children || [p]).slice()) { if (Math.abs(c.area) < .3) c.remove(); else for (let i = c.segments.length - 1; i >= 0; i--) { const s = c.segments[i], a = s.previous, b = s.next; if (a && b && s.point.getDistance(b.point) < .02) s.remove(); else if (a && b && !s.hasHandles() && a.handleOut.isZero() && b.handleIn.isZero()) { const u = s.point.subtract(a.point), v = b.point.subtract(s.point); if (Math.abs(u.cross(v)) < .02 * (u.length + v.length) && u.dot(v) > 0) s.remove(); } } } return p.pathData; };
export const sweep = (sh, d) => { const parts = [sh, move(sh, d)]; for (const q of segs(sh)) for (const c of cut(q, d)) { const f = c.map((p) => [p[0] + d[0], p[1] + d[1]]).reverse(); parts.push(c.length === 2 ? [["M", c[0]], ["L", c[1]], ["L", f[0]], ["L", f[1]], ["Z"]] : [["M", c[0]], ["C", ...c.slice(1)], ["L", f[0]], ["C", ...f.slice(1)], ["Z"]]); } return tidy(join(parts)); };
// ---- layers
export const W = "#fff", M = "#7e7e84", B = "#000"; // white for the outer edge, M for everything inside it
const st = (o, d) => ({ fill: B, stroke: M, line: "inner", ...d, ...o });
export const shape = (name, sh, o = {}) => ({ name, d: Array.isArray(sh) ? str(sh) : sh, ...st(o) });
export const mark = (name, sh, o = {}) => ({ name, d: Array.isArray(sh) ? str(sh) : sh, fill: "none", stroke: M, line: "fine", skip: true, ...o });
export const fill = (name, sh, colour = M, o = {}) => ({ name, d: str(sh), fill: colour, stroke: "none", skip: true, ...o });
// a solid: the near face, pushed back by d. Its sides, its face and the edges between them
export const solid = (name, pl, sh, d, o = {}) => { const near = raw(pl, sh), v = vec(d), body = sweep(near, v), test = P(near), q = segs(near), q2 = segs(sh), kids = [{ name: "Sides", d: body, ...st({ fill: o.side || B, line: o.line || "inner", stroke: o.edge || M }) }], e = [];
  q.forEach((s, i) => { const p = s[s.length - 1], m = q2[i], n = q2[(i + 1) % q2.length], c = m[m.length - 1], a = m[m.length - 2], b = n[1], t = (b[0] - c[0]) * (c[1] - a[1]) - (b[1] - c[1]) * (c[0] - a[0]), L = Math.hypot(b[0] - c[0], b[1] - c[1]) * Math.hypot(c[0] - a[0], c[1] - a[1]); if (Math.hypot(...v) < .5) return; if (Math.abs(t / L) > .12 && !test.contains(new paper.Point(p[0] + v[0] * .1, p[1] + v[1] * .1))) e.push(["M", p], ["L", [p[0] + v[0], p[1] + v[1]]]); });
  if (e.length) kids.push({ name: "Edges", d: str(e), fill: "none", stroke: o.edgeline || M, line: "inner", skip: true });
  if (pl.seen) kids.push({ name: "Face", d: str(near), ...st({ fill: o.face || B, line: o.line || "inner", stroke: o.edge || M }) }); return { name, kids: kids.concat(o.kids || []) }; };
export const box = (name, x, y, z, w, d, h, o = {}) => solid(name, top(z + h), rect(x, y, w, d, o.r || 0), [0, 0, -h], o);
export const rod = (name, x, y, z, r, h, o = {}) => solid(name, top(z + h), circ(x, y, r), [0, 0, -h], o);
export const ball = (name, p, r, o = {}) => { const c = iso(p); return shape(name, circ(c[0], c[1], r * S * 1.12), o); };
export const cable = (name, sh, w = 3.2) => ({ name, d: str(sh), cable: w, skip: true });
export const group = (name, kids, o = {}) => ({ name, kids: kids.filter(Boolean), ...o });
const solids = (n) => n.skip ? [] : n.kids ? n.kids.flatMap(solids) : n.d && n.fill !== "none" ? [n.d] : [];
// an object: everything inside it, with one heavy line round the lot
export const object = (name, kids, o = {}) => { kids = kids.flat().filter(Boolean); const body = kids.flatMap(solids); if (!body.length) return { name, kids }; return { name, kids: [{ name: "Outline", d: tidy(join(body)), fill: B, stroke: o.stroke || W, line: o.line || "outline" }, ...kids] }; };
export const bounds = (n) => { let b = null; const go = (q) => { if (q.kids) q.kids.forEach(go); else if (q.d) { const p = P(q.d).bounds; b = b ? b.unite(p) : p; } }; go(n); return b; };
// layers with nothing to show from this camera are left out
export const trim = (n) => n.kids ? ((k) => k.length ? { ...n, kids: k } : null)(n.kids.map(trim).filter(Boolean)) : n.d ? n : null;
const shift = (n, m) => n.kids ? { ...n, kids: n.kids.map((k) => shift(k, m)) } : (() => { const p = P(n.d); p.transform(m); return { ...n, d: p.pathData.replace(/-?\d+\.\d+/g, (v) => n2(+v)) }; })();
export const nudge = (n, x, y) => shift(n, new paper.Matrix(1, 0, 0, 1, x, y));
export const WEIGHT = { outline: 3.4, post: 2.4, key: 1.3, tick: 2.4, inner: .9, fine: .6 };
// outline is 3.4 because its inner half sits behind the object
const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
export const svg = (n, pad = "") => { const id = `data-name="${esc(n.name)}"`; if (n.kids) return `${pad}<g ${id}>\n${n.kids.map((k) => svg(k, pad + " ")).join("\n")}\n${pad}</g>`;
  if (n.cable) return `${pad}<g ${id}><path data-name="Cable outline" class="cable" d="${n.d}" fill="none" stroke="${M}" stroke-width="${n.cable + 1.8}" stroke-linecap="round"/><path data-name="Cable inside" d="${n.d}" fill="none" stroke="#000" stroke-width="${n.cable - .2}" stroke-linecap="round"/></g>`;
  const w = n.stroke === "none" || !n.stroke ? `stroke="none"` : `class="${n.line}" stroke="${n.stroke}" stroke-width="${n.w || WEIGHT[n.line]}" stroke-linejoin="round" stroke-linecap="round"${n.dash ? ` stroke-dasharray="${n.dash}"` : ""}`; return `${pad}<path ${id} d="${n.d}" fill="${n.fill}"${(/Lettering/.test(n.name) || n.hole) ? ' fill-rule="evenodd"' : ""} ${w}/>`; };
