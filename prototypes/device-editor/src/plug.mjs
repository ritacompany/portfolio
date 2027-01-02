// The lines that go into a copy of the works section's turning code for this tool: the whole laptop from look/laptop.js, a hand that can take an object on its own
// card, and a pause that goes on from where it stopped. As exact replacements, so the build stops when that code changes.
const LINES = [
  ["from './screen/laptop.js';", "from './screen/laptop.js';\nimport { dress as dressLaptop, put as putLaptop, partAt, phonePartAt, laptopOf } from '../../device-editor/look/laptop.js';"],
  ["L.setScreen(O.screen || {}); stand();", "L.setScreen(O.screen || {}); stats.dressed = dressLaptop(L, undefined, { renderer: renderer(), draw: () => { drawnAs = ''; kick(); } }); stats.look1 = { dress: dressLaptop, put: putLaptop, partAt, phonePartAt, laptopOf, renderer: renderer() }; stand();"],
  // held, an object keeps the size and the stand it had: the mouse coming or going only changes the card
  ["const dial = (c) => (O.move", "const dial = (c) => c.keep ?? (O.move"],
  // a card can be held white from the tool, without anything turning to face you
  ["const on = c.over || c.auto || c.focus; c.el.classList.toggle('is-hover', !!(c.over || c.auto)); if (reduced) { c.g.set(on ? 1 : 0);", "const on = c.over || c.auto || c.focus, lit = on || c.lit; c.el.classList.toggle('is-hover', !!(c.over || c.auto || c.lit)); if (reduced) { c.g.set(lit ? 1 : 0);"],
  ["if (now) c.g.set(on ? 1 : 0); else c.g.to(on ? 1 : 0, k.ms ?? beat(), T, OUT, on ?", "if (now) c.g.set(lit ? 1 : 0); else c.g.to(lit ? 1 : 0, k.ms ?? beat(), T, OUT, lit ?"],
  ["lit: O.touch ?? !mouse ? near && away < 75 : !!(lap.over || lap.auto || lap.focus)", "lit: O.touch ?? !mouse ? near && away < 75 : !!(lap.over || lap.auto || lap.focus || lap.lit)"],
  // standing still it is always drawn whole, also on a slow computer
  ["(stats.rough ? 4 : slow > 1 ? 2 : slow ? 1.4 : 1), over = slow || stats.rough ? 1", "(!moving ? 1 : stats.rough ? 4 : slow > 1 ? 2 : slow ? 1.4 : 1), over = moving && (slow || stats.rough) ? 1"],
  // the close view has the laptop to itself
  ["if (!L || !W) return; const c = lap,", "if (!L || !W || stats.closed) return; const c = lap,"],
  ["function frame(at) { try {", "function frame(at) { if (stats.closed) { raf = 0; return; } try {"],
  // on from where it was held, whatever a hand did. That is then this object's own place behind the others
  ["const place = round - c.i * O.rule.behind;", "const place = round - c.i * O.rule.behind + (c.shift || 0);"],
  ["const met = !!(c.over || c.auto || c.focus || (O.holds", "relax(c, dt); const met = !!(c.over || c.auto || c.focus || (O.holds"],
  ["inView(c); const b = c.back; if (!b) continue;", "inView(c); if (c.aim) { const h = c.hand ||= { x: 0, y: 0 }, k = 1 - Math.exp(-dt / .16), x = c.aim.x - h.x, y = c.aim.y - h.y; if (c.aim.now || Math.abs(x) + Math.abs(y) < .05) { h.x = c.aim.x; h.y = c.aim.y; c.aim = null; } else { h.x += x * k; h.y += y * k; } busy = true; } const b = c.back; if (!b) continue;"],
  ["stats.pause = (on) => { if (!!on === !!O.pause) return; O.pause = !!on; if (!on) { cards.forEach(front); again1 = 1e-6; } kick(); };", `stats.pause = (on) => { if (!!on === !!O.pause) return; O.pause = !!on; if (on) for (const c of cards) c.keep = dial(c); else { pushed = fling = 0; drift = null; lastY = at_(); cards.forEach(goOn); } kick(); };
const relax = (c, dt) => { if (!c.hand) return; c.hand.x *= Math.exp(-dt / .35); if (Math.abs(c.hand.x) < .05) c.hand = null; };
const goOn = (c) => { const h = c.hand || { x: 0, y: 0 }; if (h.y) { const want = TURNS[O.turn](c.turn.t, O.rule.linger).ry + h.y; let lo = want / 360 - 1, hi = lo + 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; TURNS[O.turn](m, O.rule.linger).ry < want ? lo = m : hi = m; } c.turn.set(lo); } c.hand = h.x ? { x: h.x, y: 0 } : null; c.aim = c.back = null; c.line = false; c.off = c.from = 0; c.late = c.long = 1; c.shift = c.turn.t - (round - c.i * O.rule.behind); c.met = false; c.h.set(clamp(c.keep ?? 0)); delete c.keep; turn(c); };
// how it stands, as the turn round its own height and the tip: what the settings say, what the turning did and what the hand did
stats.at = (el) => { const c = cards.find((q) => q.el === el), g = own(c), s = c === lap ? { ...O.stand.framework, rest: { side: O.laptop.turn } } : O.stand[c.kind], p = dial(c); return { base: mix(s.rest.side, s.high.side, p) + (c.turn.t % 1 || spins(c) ? TURNS[O.turn](c.turn.t, O.rule.linger).ry : 0), yaw: 0, tip: c.hand?.x || 0, ry: c.hand?.y || 0 }; };
stats.aim = (el, yaw, tip, now) => { const c = cards.find((q) => q.el === el), a = stats.at(el); if (!O.pause) return; const y = yaw - a.base; c.back = null; c.aim = { x: tip, y: y + 360 * Math.round((a.ry - y) / 360), now }; kick(); };`],
  ["const c = cards.find((q) => q.el === el); if (!c || !O.pause) return; c.back = null;", "const c = cards.find((q) => q.el === el); if (!c || !O.pause) return; c.back = c.aim = null;"],
  ["stats.cards = cards;", "stats.answer = turn; stats.rest = () => REST; stats.cards = cards;"],
];
export const mine = (s) => { for (const [a, b] of LINES) { if (s.split(a).length !== 2) throw new Error(`the works section's turning code changed (${s.split(a).length - 1} times there), so look again: ` + a); s = s.replace(a, () => b); } return s; };
