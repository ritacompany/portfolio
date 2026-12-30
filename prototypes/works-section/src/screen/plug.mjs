// The lines that put the screen into the turntable (../../../work-animations/src/home.js), as exact replacements on a copy, so the build
// stops when that file changes. They are the laptop screen session's own, without the one that slowed the turning down.
import { PLUG } from '../../../laptop-screen/plug.mjs';
const MINE = PLUG.filter(([a]) => !a.startsWith('const soft =')).map(([a, b]) => [a, b.replace("from './laptop.js'", "from './screen/laptop.js'").replace('L?.player.restart()', 'L?.player.again(); if (m.face !== undefined) O.face = m.face')]);
MINE.push(['const met = !!(c.over || c.auto || c.focus), goes', 'const met = !!(c.over || c.auto || c.focus || (O.face && c === lap)), goes']); // the tool can hold the laptop still, facing you
export const plug = (s) => { if (MINE.length !== PLUG.length) throw new Error('the plug changed, look again'); for (const [a, b] of MINE) { if (s.split(a).length !== 2) throw new Error('home.js of the turntable changed, so look again: ' + a); s = s.replace(a, () => b); } return s.replaceAll("from './rule.js'", "from '../../work-animations/src/rule.js'").replaceAll("from './turns.js'", "from '../../work-animations/src/turns.js'"); };
