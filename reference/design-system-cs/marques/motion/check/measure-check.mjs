// G2: her measured frames against the spec in concepts.js (which ANALYSIS.md tabulates).
// Diagrams: every frame of the first play, up to the end of the hold. Cover: every frame until it ends.
import fs from 'node:fs';
import path from 'node:path';
import { HERE, load, stubs, MAP, compare } from './lib.mjs';

const TOL_O = 0.06, TOL_PX = 1;
const { CM, CONCEPTS } = load();
const data = JSON.parse(fs.readFileSync(path.join(HERE, 'measured-timelines.json'), 'utf8'));
let ok = true;
const lines = [];

for (const [fig, [concept, MAPPED]] of Object.entries(MAP)) {
  const c = CONCEPTS[concept];
  const { els, q } = stubs();
  const tl = CM.timeline({ pace: c.pace, moveCap: c.moveCap, dur: c.dur, marks: c.marks }).add(c.build(q));
  const ids = data.ids[fig];
  const rows = data.out[fig].filter(r => r[0] >= 0 && r[0] <= tl.dur + 2000);
  let wo = 0, wpx = 0, eo = 0, epx = 0, at = null, worst = null;
  rows.forEach(r => {
    const { exact, best } = compare(tl, r[0], r.slice(2), ids, MAPPED, els);
    if (exact.o > eo) eo = exact.o; if (exact.px > epx) epx = exact.px;
    if (best.o > wo) { wo = best.o; at = r[0]; worst = best.worst; } if (best.px > wpx) wpx = best.px;
  });
  const pass = wo < TOL_O && wpx < TOL_PX && rows.length > 100;
  ok = ok && pass;
  lines.push(`${fig} (${concept}): ${rows.length} frames over ${tl.dur} ms. Within one frame: max opacity error ${wo.toFixed(3)} (at ${at} ms, ${worst}), max move error ${wpx.toFixed(2)} px. Exact time: ${eo.toFixed(3)}, ${epx.toFixed(2)} px. ${pass ? 'pass' : 'FAIL'}`);
}

// cover
{
  const other = JSON.parse(fs.readFileSync(path.join(HERE, 'measured-other.json'), 'utf8'));
  const c = CONCEPTS.cover;
  const { els, q } = stubs();
  const tl = CM.timeline({}).add(c.build(q));
  const lensOk = other.cover.lens.every((L, k) => Math.abs(L - c.lines[k].len) < 0.5);
  let wo = 0, wd = 0, wpx = 0, wf = 0, at = null;
  const rows = other.cover.rows.filter(r => r[0] <= c.plan.end + 300);
  rows.forEach(([t, slices, ink, fill]) => {
    let bestScore = Infinity, best = null;
    for (const d of [0, -17, 17, -34, 34]) {
      const st = tl.state(t + d);
      let o = 0, px = 0, dash = 0;
      slices.forEach(([so, sy], i) => { const v = st.get(els['card' + i]) || {}; o = Math.max(o, Math.abs((v.opacity ?? 1) - so)); px = Math.max(px, Math.abs((v.y ?? 0) - sy)); });
      ink.forEach((dv, k) => { const v = st.get(els['line' + k]) || {}; dash = Math.max(dash, Math.abs((v.dash ?? 0) - dv)); });
      // the bar: linear through each step
      let k = 0; c.plan.starts.forEach((s, i) => { if (t + d >= s) k = i; });
      const a = c.plan.starts[k], b = k + 1 < c.plan.starts.length ? c.plan.starts[k + 1] : c.plan.end;
      const fm = Math.min(1, (k + Math.min(1, (t + d - a) / (b - a))) / c.plan.starts.length);
      const f = Math.abs(fm - fill);
      const score = o + px / 20 + dash + f;
      if (score < bestScore) { bestScore = score; best = { o, px, dash, f }; }
    }
    if (best.o > wo) { wo = best.o; at = t; } wpx = Math.max(wpx, best.px); wd = Math.max(wd, best.dash); wf = Math.max(wf, best.f);
  });
  const pass = lensOk && wo < TOL_O && wpx < TOL_PX && wd < TOL_O && wf < TOL_O && rows.length > 100;
  ok = ok && pass;
  lines.push(`cover: ${rows.length} frames over ${c.plan.end.toFixed(0)} ms (steps start ${c.plan.starts.map(s => s.toFixed(0)).join(', ')}). Line lengths match: ${lensOk}. Within two frames (steps wait on setTimeout): max opacity error ${wo.toFixed(3)} (at ${at} ms), max move ${wpx.toFixed(2)} px, max draw error ${wd.toFixed(3)}, max bar error ${wf.toFixed(3)}. ${pass ? 'pass' : 'FAIL'}`);
}

// entrance
{
  const other = JSON.parse(fs.readFileSync(path.join(HERE, 'measured-other.json'), 'utf8'));
  const e = CM.easeFn('settle');
  const rows = other.enter.rows;
  // her clock starts on the first frame where the class is set; the transition starts on the next style pass
  let best = null;
  for (let off = 0; off <= 40; off += 1) {
    let w = 0, wy = 0;
    rows.forEach(([t, o, y]) => { const p = Math.max(0, Math.min(1, (t - off) / 600)); w = Math.max(w, Math.abs(e(p) - o)); wy = Math.max(wy, Math.abs(12 * (1 - e(p)) - y)); });
    if (!best || w + wy / 20 < best.w + best.wy / 20) best = { off, w, wy };
  }
  const pass = best.w < TOL_O && best.wy < TOL_PX && /0\.6s/.test(other.enter.transition);
  ok = ok && pass;
  lines.push(`entrance: ${rows.length} frames, 600 ms settle ease, 12 px. Start offset ${best.off} ms, max opacity error ${best.w.toFixed(3)}, max move ${best.wy.toFixed(2)} px. ${pass ? 'pass' : 'FAIL'}`);
}

console.log(lines.join('\n'));
console.log(ok ? 'MEASURE_OK' : 'MEASURE_FAILED');
process.exit(ok ? 0 : 1);
