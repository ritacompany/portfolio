// The lines that put the screen into the turntable (prototypes/work-animations/src/home.js), kept as exact replacements so the build
// stops when that file changes. Plugging it in for good means making these edits there.
export const PLUG = [
  ["import { FreeLaptop, Laptop, TODAY, clean, renderer } from './laptop.js';", "import { FreeLaptop, Laptop, TODAY, clean, renderer, screenReady } from './laptop.js';"],
  ["w, h, c.o.v.toFixed(3), stats.look].join()", "w, h, c.o.v.toFixed(3), stats.look, L.moment].join()"],
  ["busy ||= going; let by = false;", "busy ||= going; if (L) { const g = own(lap); busy = L.play(reduced ? 0 : dt * O.rate / 1000, { on: lap.on, away: L.away(O.laptop, g), still: reduced }) || busy; } let by = false;"],
  ["const soft = 1 / (O.rule.lap * (O.turn === 'sway' ? .6 : 1));", "const soft = (L ? L.player.drag : 1) / (O.rule.lap * (O.turn === 'sway' ? .6 : 1));"],
  ["let again = false; if (m.rule)", "let again = false; if (m.screen) { O.screen = m.screen; O.own = m.own; L?.setScreen(m.screen, m.own); } if (m.restart) L?.player.restart(); if (m.show) L?.player.show(); if (m.rule)"],
  ["renderer(); L = new FreeLaptop(data, a,", "renderer(); await screenReady(); L = new FreeLaptop(data, a,"],
  ["Laptop.setToday(L, TODAY); stand();", "Laptop.setToday(L, TODAY); L.fresh = () => { drawnAs = ''; kick(); }; L.setScreen(O.screen || {}, O.own); stand();"],
];
export const plug = (s) => { for (const [a, b] of PLUG) { if (s.split(a).length !== 2) throw new Error('home.js of the turntable changed, so look again: ' + a); s = s.replace(a, () => b); } return s.replaceAll("from './rule.js'", "from '../../work-animations/src/rule.js'").replaceAll("from './turns.js'", "from '../../work-animations/src/turns.js'"); };
