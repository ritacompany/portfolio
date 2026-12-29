// The eleven objects. Each is built once, on the spot his own flat picture has on the board, then drawn from above or tipped.
// Numbers are board pixels from the middle of his picture: x right, y down the board, z up off it. Things further back or lower are drawn first.
import * as K from "./iso.mjs"; const { top, topAt, left, right, plane, rect, circ, poly, line, arc, words, icon, on, solid, box, rod, shape, mark, fill, cable, group, object, iso, W, B } = K;
export const GREEN = "#6fdc5a", PINK = "#d93df2", ORANGE = "#f04e12";
const lines = (pl, x, y, ws, gap, h = 0) => ws.flatMap((w, i) => h ? on(pl, rect(x, y + i * gap, w, h, h / 2)) : on(pl, line([x, y + i * gap], [x + w, y + i * gap])));
const screws = (pl, l, r = 1.9) => mark("Screws", l.flatMap(([x, y]) => [...on(pl, circ(x, y, r)), ...on(pl, line([x - r * .6, y - r * .6], [x + r * .6, y + r * .6]))]));
const SPARK = "M12 1C13 8 16 11 23 12C16 13 13 16 12 23C11 16 8 13 1 12C8 11 11 8 12 1Z", EYE = "M1 12C5 4.500 19 4.500 23 12C19 19.500 5 19.500 1 12Z";
const check = (pl, x, y, s) => on(pl, line([x, y + s * .5], [x + s * .36, y + s * .86], [x + s, y + s * .1]));
const path3 = (...p) => p.map((q, i) => [i ? "L" : "M", iso(q)]);
const vents = (pl, x, y, n, gap, h) => mark("Vents", Array.from({ length: n }).flatMap((_, i) => on(pl, line([x + i * gap, y], [x + i * gap, y + h]))), { line: "inner" });

// Kept plain on purpose (his words, 29 Dec: "just a little bit too much detail"): no white areas, no words on the objects, no screws, vents or props. If a line does not help say what the thing is, it is not here.
export function net() { const X = 72, Y = 54, Z = 34, sag = 15, z = (x, y) => Z - sag * (1 - (x / X) ** 2) * (1 - (y / Y) ** 2);
  const base = (x, y) => object("Post", [rod("Pole", x, y, 0, 3.6, Z - 2)], { line: "key" }), head = (x, y) => object("Ring", [rod("Ring band", x, y, Z - 2, 7.5, 5)], { line: "key" });
  const strand = (a, b, way) => { const m = way === "x" ? [0, a[1]] : [a[0], 0], dip = 2 * z(...m) - Z, q = [...m, dip], l = (u, v) => u.map((k, i) => k + (v[i] - k) * 2 / 3); return [["M", iso(a)], ["C", iso(l(a, q)), iso(l(b, q)), iso(b)]]; };
  const four = [[-X, -Y], [X, -Y], [-X, Y], [X, Y]];
  return group("The safety net", [group("Posts", four.map((c) => base(...c))), group("Net", [shape("Net edge", on(top(Z), rect(-X, -Y, 2 * X, 2 * Y)), { line: "post", fill: "none" }), mark("Strings across", [1, 2, 3, 4, 5].flatMap((i) => strand([-X, -Y + i * Y / 3, Z], [X, -Y + i * Y / 3, Z], "x")), { line: "inner" }), mark("Strings down", [1, 2, 3, 4, 5, 6, 7].flatMap((i) => strand([-X + i * X / 4, -Y, Z], [-X + i * X / 4, Y, Z], "y")), { line: "inner" })]), group("Rings", four.map((c) => head(...c)))]); }

export function cycle() { const R = 65, T = 13, D = 40, tp = top(T), s = 34, h = 6;
  const key = (name, x, y, art) => { const p = top(T + h, x - s / 2, y - s / 2); return object(name, [box("Key", x - s / 2, y - s / 2, T, s, s, h, { r: 5 }), ...art(p)], { line: "key" }); };
  return group("The cycle", [object("Wheel", [rod("Turntable", 0, 0, 0, R, T)]), object("Centre", [rod("Pin", 0, 0, T, 9, 4)], { line: "key" }),
    key("Checklist", 0, -D, (p) => [mark("Ticks", [...check(p, 7, 8, 7), ...check(p, 7, 18.5, 7)], { line: "key" }), mark("Lines", [...on(p, line([18.5, 12], [27, 12])), ...on(p, line([18.5, 22.5], [27, 22.5]))], { line: "key" })]),
    key("Spark", -D, 0, (p) => [mark("Spark shape", on(p, icon(SPARK, 6.5, 6.5, 21)), { line: "key" })]),
    key("Eye", D, 0, (p) => [mark("Eye outline", on(p, icon(EYE, 5.5, 5.5, 23)), { line: "key" }), mark("Pupil", on(p, circ(17, 17, 3.4)), { line: "key" })]),
    key("Document", 0, D, (p) => [mark("Page", on(p, poly([10, 7], [18.5, 7], [24, 12.5], [24, 27], [10, 27])), { line: "key" }), mark("Page lines", [...on(p, line([14, 17], [20, 17])), ...on(p, line([14, 22], [20, 22]))], { line: "inner" })])]); }

export function briefing() { const w = 100, h = 126, t = 7, x0 = -50, y0 = -57, p = top(t + 2, -41, -46);
  return group("The briefing", [object("Board", [box("Backing", x0, y0, 0, w, h, t, { r: 7 })]), solid("Paper", p, rect(0, 0, 82, 106, 2), [0, 0, -2]), mark("Lines on the paper", lines(p, 14, 38, [54, 54, 36], 15), { line: "key" }),
    object("Clip", [box("Clip plate", -22, -62, t, 44, 22, 6, { r: 4 }), box("Clip grip", -10, -69, t, 20, 14, 10, { r: 5 })], { line: "key" })]); }

export function toolbox() { const X = 74, Y = 42, H = 30, t = 6, f = left(Y, -X, H), r = right(X, Y, H);
  const tile = (name, x, art) => { const s = 34, p = top(24, x, -8); return object(name, [box("Tile", x, -8, 6, s, s, 18, { r: 5 }), ...art(p)], { line: "key" }); };
  return group("The toolbox", [group("Case", [shape("Case outline", K.sweep(on(top(H), rect(-X, -Y, 2 * X, 2 * Y, 2)), K.vec([0, 0, -H])), { line: "outline" }), shape("Inside", on(top(H), rect(-X + t, -Y + t, 2 * X - 2 * t, 2 * Y - 2 * t))), mark("Floor", [...path3([-X + t, -Y + t, H], [-X + t, -Y + t, 6]), ...path3([-X + t, Y - t, 6], [-X + t, -Y + t, 6], [X - t, -Y + t, 6])])]),
    group("Tools", [tile("Spark tool", -58, (p) => [mark("Spark shape", on(p, icon(SPARK, 6.5, 6.5, 21)), { line: "key" })]), tile("Layout tool", -17, (p) => [mark("Layout lines", [...on(p, line([8, 11], [17, 11])), ...on(p, line([8, 17.5], [26, 17.5])), ...on(p, line([8, 24], [21, 24]))], { line: "key" })]), tile("Type tool", 24, (p) => [fill("Lettering: Aa", on(p, words("Aa", 17, 23, 18, { mid: true, w: "Medium" })))])]),
    group("Case walls", [shape("Front", on(f, rect(0, 0, 2 * X, H))), shape("Side", on(r, rect(0, 0, 2 * Y, H))), shape("Rim", [...on(top(H), rect(-X, -Y, 2 * X, 2 * Y, 0)), ...on(top(H), poly([-X + t, -Y + t], [-X + t, Y - t], [X - t, Y - t], [X - t, -Y + t]))], { hole: true })]),
    object("Latch", [solid("Latch plate", left(Y + 4, -11, H - 3), rect(0, 0, 22, 11, 2), [0, -4, 0])], { line: "inner" }),
    object("Handle", [box("Left post", -X - 1, -28, H - 14, 7, 7, 28), box("Right post", X - 6, -28, H - 14, 7, 7, 28), box("Handle bar", -X - 3, -29.500, H + 14, 2 * X + 6, 10, 7, { r: 4 })], { line: "key" })]); }

export function dashboard() { const X = 78, Y = 56, H = 16;
  const dial = (name, cx, turn) => { const cy = 18, R = 28, p = top(H + 5), ang = (i) => (160 + i * 55) * Math.PI / 180, tick = []; for (let i = 0; i < 5; i++) { const a = ang(i); tick.push(...on(p, line([cx + 18.5 * Math.cos(a), cy + 18.5 * Math.sin(a)], [cx + 22 * Math.cos(a), cy + 22 * Math.sin(a)]))); } const a = turn * Math.PI / 180;
    return object(name, [rod("Bezel", cx, cy, H, R, 5), mark("Marks", tick, { stroke: GREEN, line: "key" }), mark("Needle", on(p, line([cx, cy], [cx + 16 * Math.cos(a), cy + 16 * Math.sin(a)])), { stroke: GREEN, line: "tick" })], { line: "key" }); };
  return group("The dashboard", [object("Console", [box("Body", -X, -Y, 0, 2 * X, 2 * Y, H, { r: 8 })]), group("Buttons", [0, 1, 2, 3, 4].map((i) => box("Button " + (i + 1), -60 + i * 25.500, -43, H, 18, 15, 4, { r: 3.5 }))), dial("Left dial", -34, 194), dial("Right dial", 34, 318)]); }

// the screen starts empty, as his does: the scroll fills it one piece at a time
export function screen() { const X = 232, Y = 75, T = 12;
  return group("AI draws the screen here", [object("Screen", [box("Screen case", -X, -Y, 0, 2 * X, 2 * Y, T, { r: 14 }), mark("Glass", on(top(T), rect(-X + 8, -Y + 8, 2 * X - 16, 2 * Y - 16, 7)), { line: "inner" })])]); }

export function notebook() { const X = 75, Y = 51, zt = 11, p = top(zt), page = (n, x) => object(n, [0, 1].map((i) => box("Sheet " + (2 - i), x, -Y + 4, 4 + i * 3.5, X - 8, 2 * Y - 8, 3.5)), { line: "inner" });
  const at = [0, 1, 2, 3, 4].map((i) => -34 + i * 17), ring = (y, i) => ({ name: "Ring " + (i + 1), d: K.path(K.raw(plane([0, y, zt - 1], [1, 0, 0], [0, 0, -1]), arc(0, 0, 9, 180, 360))), cable: 2.2, skip: true });
  return group("The notebook", [object("Cover", [box("Cover board", -X, -Y, 0, 2 * X, 2 * Y, 4, { r: 5 })]), page("Left page", -X + 4), page("Right page", 4), mark("Left page lines", lines(p, -X + 14, -28, [40, 40, 28, 40], 18), { line: "key" }), mark("Right page lines", lines(p, 20, -28, [40, 26], 18), { line: "key" }), group("Rings", at.map(ring))]); }

export function finalSay() { const X = 86, Y = 43, H = 9, z = H + 4, p = top(z), cw = 49, cards = [-77.5, -24.5, 28.5], cy = -9, q = top(z + 8);
  const card = (n, i, art) => object(n, [box("Card body", cards[i], -33, H, cw, 66, 4, { r: 4 }), ...art], { line: "key" }), text = (i, ws) => [mark("Card lines", lines(p, cards[i] + 10, -15, ws, 15), { line: "key" })];
  return group("The final say", [object("Tray", [box("Tray body", -X, -Y, 0, 2 * X, 2 * Y, H, { r: 8 })]), card("Left card", 0, text(0, [29, 29, 18])), card("Middle card", 1, [mark("Card lines", lines(p, cards[1] + 10, 21, [29], 9), { line: "key" })]), card("Right card", 2, text(2, [29, 29, 18])),
    object("Person", [solid("Counter", q, circ(0, cy, 16), [0, 0, -8], { edge: PINK }), mark("Person head", on(q, circ(0, cy - 4.500, 4)), { stroke: PINK, line: "key" }), mark("Person body", on(q, [["M", [-8, cy + 8.5]], ["C", [-8, cy + .5], [8, cy + .5], [8, cy + 8.5]]]), { stroke: PINK, line: "key" })], { line: "key", stroke: PINK })]); }

export function testDrive() { const X = 89, y0 = -13, D = 52, T = 5, tp = top(T), cy = 13, wd = 34, ox = -78, Yf = cy + wd / 2, side = left(Yf, ox, T), p = (x, z) => [x, -z];
  const body = [p(0, 7), p(0, 23), p(10, 24), p(18, 36), p(46, 36), p(58, 24), p(80, 20), p(80, 7)], wheel = (n, x, y, d = 3) => object(n, [solid("Tyre", left(y, ox, T), circ(x, -8.5, 8.5), [0, -d, 0]), shape("Hub", on(left(y, ox, T), circ(x, -8.5, 3.2)))], { line: "key" });
  const l = Math.hypot(12, 12), ws = plane([ox + 46, Yf, T + 36], [0, -1, 0], [12 / l, 0, -12 / l]);
  const lamp = (n, x) => object(n, [rod("Lamp pole", x, -33, 0, 2, 36), rod("Lamp head", x, -33, 36, 7.5, 5)], { line: "key" });
  return group("The test drive", [group("Road lights", [lamp("Light 1", -50), lamp("Light 2", 0), lamp("Light 3", 50)]), object("Road", [box("Road slab", -X, y0, 0, 2 * X, D, T, { r: 3 })]), mark("Road dashes", [0, 1, 2].flatMap((i) => on(tp, line([16 + i * 25, cy], [28 + i * 25, cy]))), { line: "key" }),
    object("Car", [wheel("Far back wheel", 17, cy - wd / 2 + 1, 4), wheel("Far front wheel", 63, cy - wd / 2 + 1, 4), solid("Car body", side, poly(...body), [0, -wd, 0]), shape("Windscreen", on(ws, rect(4, 2.5, wd - 8, 12, 2))), shape("Windows", on(side, poly(p(15, 24.500), p(20.500, 32.500), p(44, 32.500), p(52, 24.500)))), wheel("Back wheel", 17, Yf + 3), wheel("Front wheel", 63, Yf + 3)])]); }

export function checkpoint() { const X = 88, T = 5, y0 = -16, D = 62, tp = top(T), s = 44, by = -66, H = 40, f = left(by + s, -s / 2, H), r = right(s / 2, by + s, H), az = 27, arm = top(az + 5, -3.5, -9), len = 67, bh = H + 6;
  const bands = [16, 33, 50];
  return group("The checkpoint", [object("Road", [box("Road slab", -X, y0, 0, 2 * X, D, T, { r: 3 }), mark("Road dashes", [-74, -48, 30, 56].flatMap((x) => on(tp, line([x, 15], [x + 13, 15]))), { line: "key" })]),
    object("Booth", [box("Booth walls", -s / 2, by, 0, s, s, H), shape("Window", on(f, rect(7, 8, s - 14, 14, 1.5))), shape("Side window", on(r, rect(7, 8, s - 14, 14, 1.5))), box("Booth roof", -s / 2 - 4, by - 4, H, s + 8, s + 8, 6, { r: 5 })], { line: "key" }),
    object("Stop light", [rod("Stop lamp", 0, by + s / 2, bh, 10.5, 9, { side: ORANGE, face: ORANGE, edge: B })], { line: "inner", stroke: B }),
    object("Barrier", [box("Barrier post", -8, -21, 0, 16, 12, az + 9, { r: 2.5 }), box("Arm rest", -5, 51, 0, 10, 8, az - 1, { r: 2 }), solid("Arm", arm, rect(0, 0, 7, len), [0, 0, -6]), fill("Arm bands", bands.flatMap((b) => on(arm, rect(0, b, 7, 7)))), fill("Arm bands, side", bands.flatMap((b) => on(right(3.5, 0, az + 5), rect(9 - b - 7, 0, 7, 6))))], { line: "key" })]); }

export function conductor() { const tilted = (x, y, z, w, h, k) => plane([x - w / 2, y - h * k / 2, z + h * Math.sqrt(1 - k * k) / 2], [1, 0, 0], [0, k, -Math.sqrt(1 - k * k)]);
  const card = (n, x, y, ws) => { const k = .78, w = 50, h = 34, d = tilted(x, y, 26, w, h, k); return object(n, [rod("Card foot", x, y + 2, 0, 8, 3), rod("Card pole", x, y + 2, 3, 2, 18), solid("Card body", d, rect(0, 0, w, h, 4), [0, 0, -3.500]), mark("Card lines", lines(d, 10, 12, ws, 10), { line: "key" })], { line: "key" }); };
  const S = [0, 38], k = .86, desk = tilted(S[0], S[1] - 1, 34, 60, 38, k), a = [16, 40, 40], e = [48, 4, 58], g = (t) => iso(a.map((v, i) => v + (e[i] - v) * t));
  return group("The conductor", [card("Middle card", 2, -45, [30, 20]), card("Right card", 61, -20, [30, 20]), card("Left card", -60, -8, [30, 20]), object("Podium", [box("Step", S[0] - 38, S[1] - 25, 0, 76, 50, 8, { r: 5 })]),
    object("Music stand", [rod("Stand pole", S[0], S[1], 8, 2.6, 20), solid("Desk", desk, rect(0, 0, 60, 38, 4), [0, 0, -3.500])], { line: "key" }), group("Baton", [{ name: "Baton stick", d: K.path([["M", g(0)], ["L", g(1)]]), fill: "none", stroke: W, line: "tick", skip: true }])]); }

export const PICTURES = { "The safety net": net, "The cycle": cycle, "The briefing": briefing, "The toolbox": toolbox, "The dashboard": dashboard, "AI draws the screen here": screen, "The notebook": notebook, "The final say": finalSay, "The test drive": testDrive, "The checkpoint": checkpoint, "The conductor": conductor };
