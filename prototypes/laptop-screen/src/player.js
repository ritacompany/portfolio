// When the story runs. The laptop turns, so the screen is not always there to be seen:
// - it starts from the M once the screen has come round to you, and runs while you can see it;
// - it goes back to the M behind the laptop's back, where nobody sees it, so every time round you get the whole story once;
// - it waits while the card is off screen and while a flick spins the laptop fast;
// - the laptop turns more slowly until the story is told, or it would turn away before the click (drag);
// - if the laptop stays facing you, the browser closes and the M comes back in view.
import { plan, pace, tidy, name } from './story.js';
const RULE = { start: 62, stop: 92, late: 38, fast: .45 }; // degrees from facing you, and turns in a second
export class Player {
  constructor(S) { this.t = 0; this.last = null; this.spin = 0; this.stay = 0; this.set(S); }
  set(S) { const was = this.S, had = was && this.where(); this.S = tidy(S); this.p = plan(this.S); if (was && had && this.t > 0) { const q = this.p; this.t = Math.min(q.end - .01, q[had[0]] + had[1]); } }
  // which beat it is in, so a new setting carries on from the same beat
  where() { const p = this.p, l = ['m', 'desk', 'go', 'mark', 'done', 'shut', 'back'].filter((k) => p[k] <= this.t); return l.length ? [l.at(-1), this.t - p[l.at(-1)]] : null; }
  restart() { this.t = 0; this.stay = 0; }
  show() { this.t = this.p.done + .9; this.stay = 6; } // the whole desktop, held for a while: for the page where a background is chosen
  // dt in seconds; on: the card is in view; away: degrees between the screen's face and your eye, 90 is edge on. Says whether the clock ran
  tick(dt, { on = true, away = 0 } = {}) {
    if (!on) { this.last = null; return false; } const going = this.last === null ? 0 : away - this.last, turned = dt > 0 ? Math.abs(going) / 360 / dt : 0; this.last = away; this.spin += (turned - this.spin) * Math.min(1, dt * 8);
    if (away > RULE.stop) { this.restart(); this.told = false; return false; } if (this.spin > RULE.fast) return false;
    if (this.t === 0 && (away > RULE.start || (going > 1e-4 && away > RULE.late) || (this.told && this.spin > .004))) return false; // not when it is about to turn away, and once each time round
    if (this.stay > 0) { this.stay -= dt; return true; }
    this.t += Math.min(dt, .25) * pace(this.t, this.S, this.p); if (this.t >= this.p.end) { this.t = 0; this.told = true; } return true;
  }
  // how much of its soft turn the laptop keeps at this moment
  get drag() { return this.t > 0 && this.t < this.p.out + .4 ? 1 - this.S.slow / 100 : 1; }
  get name() { return name(this.t, this.S, this.p); }
}
