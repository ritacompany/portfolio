    // The harness piece by piece (his words, 30 Dec: "why can't we just do that piece by piece so like as you're scrolling in").
    // Going into a part: its room lights, its own piece crosses to the middle and lands, and only then does everything else fade. The path belongs to the whole board and is gone early in the way in.
    const set = () => use({ ...BASE, "pic.h": 80, "pic.y": 46 }), Q = 2.3363636363636364, LAND = .58;
    // the ten pieces of the middle screen, as the drawing of it has them: x, y, w, d
    const SLOT = [[-210, -57, 122, 10], [-210, -36, 88, 10], [-210, -14, 122, 72], [-66, -57, 132, 52], [-66, 8, 60, 50], [6, 8, 60, 50], [88, -57, 122, 10], [88, -36, 100, 10], [88, -14, 118, 10], [88, 26, 122, 32]].map(([x, y, w, d]) => [(x + w / 2) / Q, (y + d / 2 - 11.52) / Q, w / Q, d / Q]);
    // piece i on its way from its room to its place in the middle: t 0 to 1
    const fly = (r, P, i, t) => { if (t <= 0 || t >= 1) return r; const [x, y] = mid(i), [sx, sy, w, d] = SLOT[i], e = sine(t), up = seg(t, 0, .12), g = document.createElementNS(NS, "g"); g.dataset.piece = i; g.dataset.t = t.toFixed(3); g.setAttribute("opacity", (up * (1 - seg(t, .94, 1))).toFixed(3));
      g.append(...nodes(LineArt.slab(P, mix(x, sx, e) - w / 2, mix(y - 5, sy, e) - d / 2, w, d, mix(24, 5.2, e) + 20 * Math.sin(Math.PI * e), 1.6, 1.4, GREEN, 2.2)).childNodes); r.append(g); return r; };
    const each = (n, i = -1, t = 0) => ALL.map((j) => (j < n ? 1 : j === i ? seg(t, .9, 1) : 0));
    // the way round and how far it has got, seen from the whole board only
    const trace = (r, P, s, o = 1) => { if (o <= .001) return r; const desk = [...r.children].find((c) => c.querySelector("[data-hub]")), front = desk ? desk.nextSibling : null, put = (n) => (front ? r.insertBefore(n, front) : r.append(n)); const way = path(trail(10).map((p) => iso(p, P)), `stroke:#4a5049;stroke-width:1.5;opacity:${o.toFixed(3)}`); way.dataset.way = 1; put(way); if (s > 0) { const l = path(trail(s).map((p) => iso(p, P)), `opacity:${o.toFixed(3)}`); l.dataset.trail = s.toFixed(3); put(l); } return r; };
    // the whole board: n parts done, the path at s, and maybe part i coming in: lit, its object's move u, its piece t
    const whole = (n, s, { i = -1, lit = 0, u = 0, green = 0, t = 0, all = 0, rest = .42, way = 1 } = {}) => { const V = set(), P = cam(V.board), r = tint(board(V, V.board, poses((j) => (j === i ? { o: mix(rest, 1, lit), u, green } : { o: j < n ? 1 : rest, u: j < n ? 1 : 0 })), { o: 1, each: each(n, i, t), all }), all); return fly(trace(r, P, s, way), P, i, t); };
    // Words come from cues, not from the stretches: a cue starts while the camera is still going in and lasts until it is on its way back out (his note, 30 Dec: "as it's zooming in, honestly, like the text should fade in")
    const rest = (w, n, draw, x) => { if (cues.at(-1)?.w !== w) cue(w); add(n * R, "Words hold", draw, { w, ...x }); }, long = (n) => .35 + n * .011, slow = (n) => .8 + n * .015, words = (...t) => count(t.flat(3).join(" "));
    // the names beside the whole board on the way between parts, and how far the work has got
    const LIST = { tag: WORDS.intro.eyebrow, h: "", list: ALL.map((i) => W[i].eyebrow) };
    // the parts the camera goes into: his three, the ones with words of their own ("sure", 28 Dec)
    const CLOSE = { 1: 1, 6: 1, 8: 1 };
    // a short stop has one thing to say: the camera leans in and the rest of the board stays in view, dimmed. A section has more than one, so the camera goes all the way in and everything else goes dark.
    // The briefing is the first, to feel the difference (his question, 2 Jan). Its words are stand ins, marked as such, until it is written
    const SHORT = { 2: { tag: W[2].eyebrow, h: "The headline goes here", b: "Two or three sentences go here, about the one thing this part does.", stand: 1, n: 45 } }, LEAN = slim ? .34 : .5, NEAR = .3;
    // the whole harness stays on screen while the page says what it is: all ten lit, then the parts each passage is about
    const OFF = .22, lit = OPEN.steps.map((p) => KEYS.map((k) => (p.lit.includes(k) ? 1 : OFF))), FIRST = ALL.map((i) => (i ? .42 : 1));
    const shine = (a, b, e, way = 0) => { const V = set(); return trace(board(V, V.board, poses((j) => ({ o: mix(a[j], b[j], sine(e)), u: 0 })), { o: 1, each: Array(10).fill(0), all: 0 }), cam(V.board), 0, way); };
    STEPS.forEach((w, i) => { if (i) { cue(w, y + .1 * M); move(.6, "The light moves on the board", (e) => shine(lit[i - 1], lit[i], e)); } rest(w, long(words(w.h, w.b)), () => shine(lit[i], lit[i], 1)); });
    cue(LIST, y + .2 * M); move(.8, "The path shows", (e) => shine(lit.at(-1), FIRST, e, sine(e)), { at: () => [0, 0] });
    ALL.forEach((i) => { name(i); const p = W[i];
      // o is how much of the rest shows, way how much of the path
      const at1 = (y0, u, g, { o = 0, way = 0, t = 1 } = {}) => { const r = tint(single(set(), y0, u, g, (j) => ({ o: (j < i ? 1 : .42) * o, u: j < i ? 1 : 0 }), { o, each: each(i, i, t), all: 0 }), 0); return fly(trace(r, r.P, i, way), r.P, i, t); };
      if (SHORT[i]) { const w = SHORT[i], up = (e) => yOf(i, "in", Math.max(1e-4, LEAN * e));
        move(.8, "The path leads to the next room", (e) => whole(i, i - 1 + sine(seg(e, 0, .8)), { i, lit: sine(seg(e, .6, 1)) }), { at: (e) => (e < .6 ? [i, -1] : [i, i]) });
        cue(w, y + .2 * 1.5 * M); move(1.5, "Leans in as its piece crosses to the middle", (e) => at1(up(sine(e)), 0, sine(seg(e, .02, .2)), { t: seg(e, .05, .7), o: 1 - (1 - NEAR) * sine(seg(e, .7, 1)), way: 1 - sine(seg(e, .05, .35)) }), { at: () => [i, i] });
        move(.7, "Object moves close by", (e) => at1(up(1), e, 1, { o: NEAR })); rest(w, long(w.n), () => at1(up(1), 1, 1, { o: NEAR }));
        cue(LIST, y + .4 * M); return move(1, "Leans back out", (e) => at1(up(1 - sine(e)), 1, 1 - sine(seg(e, .5, 1)), { o: mix(NEAR, 1, sine(seg(e, .1, .8))), way: sine(seg(e, .6, 1)) }), { at: () => [i + 1, -1] }); }
      if (!CLOSE[i]) return move(1, "Its piece crosses to the middle", (e) => whole(i, i - 1 + sine(seg(e, 0, .34)), { i, lit: i ? sine(seg(e, .2, .4)) : 1, u: seg(e, .34, .8), green: sine(seg(e, .25, .4)) * (1 - sine(seg(e, .85, 1))), t: seg(e, .38, .94) }), { at: (e) => (i && e < .2 ? [i, -1] : e < .94 ? [i, i] : [i + 1, -1]) });
      if (i) move(1, "The path leads to the next room", (e) => whole(i, i - 1 + sine(seg(e, 0, .8)), { i, lit: sine(seg(e, .6, 1)) }), { at: (e) => (e < .6 ? [i, -1] : [i, i]) });
      const w = { h: p.headline, tag: p.eyebrow, b: p.body.join("\n\n") }, still = () => at1(at(i, "move", 1), 1, 1);
      cue(w, y + .18 * 2.4 * M); move(2.4, "Goes in as its piece crosses to the middle", (e) => at1(yOf(i, "in", .3 * e + .7 * e * e), 0, sine(seg(e, .02, .14)), { t: seg(e, .06, LAND), o: 1 - sine(seg(e, LAND, .84)), way: 1 - sine(seg(e, .04, .22)) }), { at: () => [i, i] });
      move(1, "Object moves", (e) => at1(yOf(i, "move", e), e, 1));
      if (i === 1) { const pic = () => at1(at(1, "draw", 1), 1, 1), [c, m] = p.items.map((q) => ({ tag: p.eyebrow, h: q[0], b: q[1], small: 1 }));
        move(1.4, "Lies flat", (e) => at1(yOf(1, "lie", e), 1, 1)); move(1.1, "Picture draws", (e) => at1(yOf(1, "draw", e), 1, 1)); rest(w, long(words(w.h, w.b)), pic);
        cue(c, y + .1 * M); move(.5, "Light moves", pic, { lit: [null, CRIT] }); rest(c, slow(words(c.h, c.b)), pic, { lit: [CRIT, CRIT] }); cue(m, y + .1 * M); move(.5, "Light moves", pic, { lit: [CRIT, MINE] }); rest(m, slow(words(m.h, m.b)), pic, { lit: [MINE, MINE] });
        move(1.1, "Stands back up", (e) => at1(yOf(1, "rise", e), 1, 1), { lit: [MINE, null], quick: .5 }); }
      else { rest(w, long(words(w.h, w.b)), still); const more = { tag: p.eyebrow, h: "", items: p.items, lists: p.lists }; rest(more, slow(words(p.items || p.lists)), still); }
      cue(LIST, y + .5 * 1.4 * M); move(1.4, "Back to the whole board", (e) => at1(yOf(i, "out", e), 1, 1 - sine(seg(e, .5, 1)), { o: sine(seg(e, .3, .75)), way: sine(seg(e, .75, 1)) }), { at: () => [i + 1, -1] }); });
    stop = END.tag; cue(END, y + .45 * 1.4 * M); move(1.4, "The path closes and the screen is whole", (e) => whole(10, 9 + sine(seg(e, 0, .55)), { all: sine(seg(e, .55, 1)) }), { at: () => [10, -1] }); rest(END, long(words(END.h, END.b)) + .4, () => whole(10, 10, { all: 1 })); }
