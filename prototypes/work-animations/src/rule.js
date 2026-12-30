// The one shared way of moving (docs/motion/work-section/MOVEMENT.md). Every card, and what is on it, reads these.
export const RULE = {
  beat: 668,    // ms. The card's own colour change. Everything is counted in beats
  turn: 9.4,    // degrees round the upright axis, from rest to met, and the same again from away to rest
  grow: 13.5,   // percent bigger when met, and the same smaller when away
  sink: 14,     // percent of the growth that goes below the line it stands on; the rest goes up
  gap: 0.25,    // beats between one card, line or letter and the next
  arrive: 2,    // beats to arrive
  lap: 14,      // seconds for once all the way round, when it turns by itself
  linger: 0.5,  // 0 to 0.9: how much longer it faces you than it shows its back
  behind: 0.04, // turns between one object and the next, so they follow each other
  rejoin: 1.5,  // seconds: how gently it falls back in with the others after the mouse has gone
  behindEdge: 30, // a thin light from above while its back is to you, which draws the outline of a dark lid and the line on it
  behindLight: 2.6, // how much more light falls on the laptop while its back is to you, so a black lid never vanishes on a black card
  calm: 50, // flick: percent slower while the cards are in the middle of the window
  coast: 0.5, // flick: seconds, how long the spin from a scroll runs on. After this long about a third is left
  drive: 1, // turns in one window of scrolling when the scroll drives or flicks it
  rest: 0.56, // how much of a window it turns over when the scroll brings it to rest
  push: 0.8,    // turns that one window of scrolling adds, when scrolling pushes
  chase: 6,     // how firmly an object goes to where it should be. 6 takes about a beat
};
const bezier = (x1, y1, x2, y2) => {
  const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (f(x1, x2, t) < x) lo = t; else hi = t; } return f(y1, y2, t); };
};
export const OUT = bezier(0.25, 1, 0.5, 1);        // --ease-quart-out: anything that arrives, answers or leaves
export const TRAVEL = bezier(0.65, 0, 0.35, 1);    // things that stay in view and travel: the line, the strips, the zoom
export const SCRUB = bezier(0.37, 0, 0.63, 1);     // scroll tied movement
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a, b, t) => a + (b - a) * t;

// a value that moves from where it is; it never jumps and never waits
export class Move {
  constructor(v = 0) { this.v = v; this.on = false; }
  to(v, ms, now, ease = OUT, wait = 0) { if (this.on ? this.b === v : this.v === v) return; Object.assign(this, { a: this.v, b: v, t0: now + wait, ms, ease, on: true }); }
  set(v) { this.v = v; this.on = false; }
  tick(now) { if (!this.on) return false; const t = this.ms > 0 ? (now - this.t0) / this.ms : 1; if (t >= 1) { this.v = this.b; this.on = false; } else if (t > 0) this.v = mix(this.a, this.b, this.ease(t)); return this.on; }
}
