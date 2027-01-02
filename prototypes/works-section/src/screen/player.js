// When the story runs. The laptop rests on the M. It plays while the card is highlighted, once the screen has come round to you, and stays
// on the finished week for as long as you stay. When the mouse leaves, the week closes and the M comes back; come back halfway and it opens
// again from where it was. Chadwick, 30 December: "it should just stay as the M in the window, and then when you highlight, then it does the thing".
import { plan, pace, tidy, name } from './story.js';
const FACE = 45, BACK = 1.4; // degrees from facing you when it may start, and how much quicker it goes back
export class Player {
  constructor(S) { this.t = 0; this.held = null; this.stay = 0; this.S = tidy(S); this.p = plan(this.S); }
  set(S) { const old = this.p, on = (t) => { if (t <= 0) return 0; const k = Object.keys(old).filter((q) => old[q] <= t).at(-1); return k ? Math.min(this.p.end - .01, this.p[k] + (t - old[k])) : Math.min(t, this.p.m); }; this.S = tidy(S); this.p = plan(this.S); this.t = on(this.t); if (this.held !== null) this.held = on(this.held); } // a new setting carries on from the same beat
  get content() { return this.held ?? this.t; } // what the week shows: while it closes, that stays as it was
  reset() { this.t = 0; this.held = null; this.stay = 0; }
  restart() { this.reset(); }
  show(what) { if (!this.S.on) return; this.held = null; this.t = what === 'hand' ? this.p.ring : this.p.done + .4; this.stay = 5; } // for the tool: held for a while, so a colour can be judged. 'hand' is the click, for the pointer
  // dt in seconds; on: the card is in view; lit: it is highlighted; away: degrees between the screen's face and your eye. Says whether the clock ran
  tick(dt, { on = true, lit = false, away = 0 } = {}) {
    if (!on || !this.S.on) { this.reset(); return false; } if (this.stay > 0) { this.stay -= dt; return true; } const p = this.p, d = Math.min(dt, .25);
    if (lit) {
      if (this.held !== null) { this.t -= d * BACK; if (this.t <= p.shut) { this.t = this.held; this.held = null; } return true; } // it was closing: open again
      if (this.t === 0 && away > FACE) return true; const rest = p.done + .4; if (this.S.end === 'stay' && this.t >= rest && this.t < p.shut) { this.t = rest; return false; }
      const was = this.t; this.t += d * pace(this.t, this.S, p); if (this.S.end === 'stay' && was < rest && this.t > rest) this.t = rest; if (this.t >= p.end) this.reset(); return true;
    }
    if (this.t <= p.m) { const was = this.t; this.t = 0; return was > 0; }
    if (this.held === null && this.t < p.open + .6) { this.t = Math.max(0, this.t - d * BACK); if (this.t <= p.m) this.t = 0; return true; } // hardly open: the same way back
    if (this.held === null && this.t < p.shut) { this.held = this.t; this.t = p.shut; }
    this.t += d; if (this.t >= p.end) this.reset(); return true;
  }
  get name() { return name(this.t, this.S, this.p, this.content); }
}
