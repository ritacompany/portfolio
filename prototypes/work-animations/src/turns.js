// How the objects turn, and what scrolling does to that. Turns are counted: 1 is once all the way round, whole numbers face you.
import { SCRUB, clamp } from './rule.js';
const TAU = Math.PI * 2;
// slower where it faces you and quicker past its back, so the front gets most of the time
export const linger = (t, k) => t - k * Math.sin(TAU * t) / TAU;
const away = (t) => (1 - Math.cos(TAU * t)) / 2; // 0 facing you, 1 with its back to you
// turn t of each kind, as degrees round the object's own axes and pixels up. Scrolling down makes the front travel up, like a wheel under your finger
export const TURNS = {
  still: () => ({ rx: 0, ry: 0, up: 0, back: 0 }),
  tumble: (t, k) => ({ rx: -360 * linger(t, k), ry: 0, up: 0, back: away(linger(t, k)) }),
  spin: (t, k) => ({ rx: 0, ry: 360 * linger(t, k), up: 0, back: away(linger(t, k)) }),
  sway: (t) => ({ rx: 9 * Math.sin(TAU * 2 * t), ry: 20 * Math.sin(TAU * t), up: 7 * Math.sin(TAU * t), back: 0 }),
};
// what the scroll does. s is where the card is: 0 in the middle of the window, minus below it, plus above it, 1 for a whole window
export const SCROLL = {
  flick: {}, // it turns softly by itself, slower in the middle of the window, and scrolling spins it by its speed
  alone: {}, // it turns by itself and scrolling changes nothing
  push: {},  // it turns by itself, scrolling adds to it, and scrolling up sends it the other way
  drive: { at: (s, start, rule) => (s - start) * rule.drive },
  settle: { at: (s, start, rule) => { const lo = Math.min(-.06, start), hi = .24; return s < lo ? -.5 * SCRUB(clamp((lo - s) / rule.rest)) : s > hi ? .5 * SCRUB(clamp((s - hi) / rule.rest)) : 0; } },
};
// one object's turn. It chases where it should be on a spring that knows how fast that is moving, so it never lags, jumps or starts over
export class Turn {
  constructor() { this.t = 0; this.v = 0; }
  tick(dt, want, speed, stiff) { let left = Math.min(dt, .25); while (left > 0) { const h = Math.min(left, 1 / 240); this.v += (stiff * stiff * (want - this.t) + 2 * stiff * (speed - this.v)) * h; this.t += this.v * h; left -= h; }
    if (!speed && Math.abs(want - this.t) < 2e-5 && Math.abs(this.v) < 2e-4) { this.t = want; this.v = 0; return false; } return true; }
  set(t) { this.t = t; this.v = 0; }
}
