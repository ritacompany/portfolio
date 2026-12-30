// When the story runs, as in ../../../laptop-screen/src/player.js: it starts from the M once the screen has come round to you, goes back to
// the M behind the laptop's back and waits while the card is off screen or a flick spins it fast. The story is short enough now to be told
// while the screen faces you, so the turntable keeps its own speed.
import { plan, pace, tidy, name } from './story.js';
const RULE = { start: 62, stop: 92, late: 38, fast: .45 }; // degrees from facing you, and turns in a second
export class Player {
  constructor(S) { this.t = 0; this.last = null; this.spin = 0; this.stay = 0; this.S = tidy(S); this.p = plan(this.S); }
  set(S) { const old = this.p, t = this.t; this.S = tidy(S); this.p = plan(this.S); if (t <= 0) return; const l = Object.keys(old).filter((k) => old[k] <= t), k = l.at(-1); this.t = k ? Math.min(this.p.end - .01, this.p[k] + (t - old[k])) : Math.min(t, this.p.m); } // a new setting carries on from the same beat
  restart() { this.t = 0; this.stay = 0; this.told = false; }
  again() { this.restart(); this.t = Math.max(0, this.p.m - .25); this.force = 9; } // for the tool: now, and not at the next time round
  show(what) { if (!this.S.on) return; this.t = what === 'hand' ? this.p.ring : this.p.done + .4; this.stay = 5; } // the finished week, held for a while, so a colour can be judged. 'hand' is the click, for the pointer
  // dt in seconds; on: the card is in view; away: degrees between the screen's face and your eye. Says whether the clock ran
  tick(dt, { on = true, away = 0 } = {}) {
    if (!on || !this.S.on) { this.last = null; return false; } const going = this.last === null ? 0 : away - this.last, turned = dt > 0 ? Math.abs(going) / 360 / dt : 0; this.last = away; this.spin += (turned - this.spin) * Math.min(1, dt * 8); if (this.force > 0) this.force -= dt;
    if (this.stay > 0) { this.stay -= dt; return true; } const asked = this.force > 0;
    if (away > RULE.stop && !asked) { this.restart(); return false; } if (this.spin > RULE.fast) return false;
    if (this.t === 0 && !asked && (away > RULE.start || (going > 1e-4 && away > RULE.late) || (this.told && this.spin > .004))) return this.told && this.spin > .004; // not when it is about to turn away, and once each time round. A laptop that comes to rest tells it again
    this.t += Math.min(dt, .25) * pace(this.t, this.S, this.p); if (this.t >= this.p.end) { this.t = 0; this.told = true; this.force = 0; } return true;
  }
  get name() { return name(this.t, this.S, this.p); }
}
