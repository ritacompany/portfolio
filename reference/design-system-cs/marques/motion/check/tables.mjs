// Prints the timeline tables in ANALYSIS.md from concepts.js, so the spec and the code cannot drift apart.
import { load, stubs } from './lib.mjs';
const { CM, CONCEPTS } = load();
const kind = tr => {
  const k = tr.kf; const props = [...new Set(k.flatMap(x => Object.keys(x).filter(p => !['offset', 'ease'].includes(p))))];
  if (tr.pace === 'hold') return ['startAs', props.map(p => `${p} ${k[0][p]}`).join(', ')];
  const desc = props.map(p => `${p} ${k.map(x => x[p]).filter(v => v != null).join(' > ')}`).join('; ');
  return [k.length > 2 ? 'multi' : 'move', desc];
};
const only = process.argv[2];
for (const name of ['check', 'flow', 'branch']) {
  if (only && only !== name) continue;
  const c = CONCEPTS[name]; const { q } = stubs();
  const tl = CM.timeline({ pace: c.pace, moveCap: c.moveCap, dur: c.dur, marks: c.marks }).add(c.build(q));
  console.log(`\n### ${name}: ${tl.dur} ms played, authored ${c.dur} ms\n`);
  console.log('| Element | Kind | Starts (ms) | Lasts (ms) | Ease | Values |\n|---|---|---|---|---|---|');
  tl.tracks.forEach(raw => { const tr = tl.scaled(raw); const [k, d] = kind(raw); if (k === 'startAs' && tr.at === 0 && tr.dur <= 2) { console.log(`| ${raw.el.name} | start state | 0 | | | ${d} |`); return; } console.log(`| ${raw.el.name} | ${k === 'startAs' ? 'start state (held)' : k} | ${tr.at} | ${tr.dur} | ${k === 'multi' ? 'linear overall, step per segment' : k === 'startAs' ? '' : raw.ease} | ${d} |`); });
  console.log('\nSteps (bar marks, ms played): ' + tl.marks.map(([t]) => t).join(', '));
}
if (!only || only === 'cover') {
  const c = CONCEPTS.cover; const p = c.plan;
  console.log('\n### cover\n\n| Step | Starts (ms) | Lasts (ms) | Lines into it (start, length, duration) | Card rises at (ms) |\n|---|---|---|---|---|');
  c.steps.forEach((s, i) => { const ls = c.lines.filter(l => l.step === i).map(l => `${(p.starts[i] + (l.at || 0)).toFixed(0)}, ${l.len} u, ${l.dur.toFixed(0)}`).join('; ') || 'none'; console.log(`| ${i + 1} | ${p.starts[i].toFixed(0)} | ${p.stepMs(i).toFixed(0)} | ${ls} | ${(p.starts[i] + p.lead(i) * 0.75).toFixed(0)} |`); });
  console.log(`\nEnds at ${p.end.toFixed(0)} ms.`);
}
