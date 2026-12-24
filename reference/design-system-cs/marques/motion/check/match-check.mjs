// G4: each rebuild page, seeked in the browser to the moments of her recording, against her measured values.
// Reads the real painted style of our elements, so it tests the pages, not only the spec.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { HERE, REBUILD, MAP } from './lib.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const TOL_O = 0.06, TOL_PX = 1;
const data = JSON.parse(fs.readFileSync(path.join(HERE, 'measured-timelines.json'), 'utf8'));
const other = JSON.parse(fs.readFileSync(path.join(HERE, 'measured-other.json'), 'utf8'));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1200 } });
await p.addInitScript(() => { window.__RENDER__ = true; });
let ok = true; const out = [];

const readAll = (times, names) => {
  const svg = document.querySelector('svg');
  return times.map(t => {
    window.seekAt(t);
    return names.map(n => {
      const el = svg.querySelector('#' + n); const cs = getComputedStyle(el);
      const m = new DOMMatrix(cs.transform === 'none' ? undefined : cs.transform);
      return [+cs.opacity, m.e, m.f, m.a, parseFloat(cs.strokeDashoffset) || 0];
    });
  });
};

await p.addInitScript(`window.__readAll = ${readAll.toString()}`);
for (const [fig, [concept, MAPPED]] of Object.entries(MAP)) {
  await p.goto('file://' + path.join(REBUILD, concept + '.html'));
  const ids = data.ids[fig];
  const dur = await p.evaluate(c => { const k = window.CONCEPTS[c]; return Math.round(k.dur * k.pace); }, concept);
  const rows = data.out[fig].filter((r, i) => r[0] >= 0 && r[0] <= dur + 2000 && i % 3 === 0);
  const names = ids.map(id => MAPPED[id]);
  // each sample against ours at the same moment and one frame either side (the sampler reads at frame time)
  const times = rows.flatMap(r => [r[0], r[0] - 17, r[0] + 17]);
  const vals = await p.evaluate(([t, n]) => window.__readAll(t, n), [times, names]);
  let wo = 0, wpx = 0, at = null, who = null;
  rows.forEach((r, i) => {
    let best = null;
    for (let d = 0; d < 3; d++) {
      const ours = vals[i * 3 + d]; let o = 0, px = 0, w = null;
      ids.forEach((id, k) => {
        const [mo, mx, my, ms] = r[2 + k], [vo, vx, vy, vs] = ours[k];
        const eo = Math.abs(mo - vo); if (eo > o) { o = eo; w = id; }
        px = Math.max(px, Math.abs(mx - vx), Math.abs(my - vy), Math.abs(ms - vs) * 22);
      });
      if (!best || o + px / 20 < best.o + best.px / 20) best = { o, px, w };
    }
    if (best.o > wo) { wo = best.o; at = r[0]; who = best.w; } wpx = Math.max(wpx, best.px);
  });
  const pass = wo < TOL_O && wpx < TOL_PX;
  ok = ok && pass;
  out.push(`${concept}.html vs her ${fig}: ${rows.length} moments. Max opacity difference ${wo.toFixed(3)} (at ${at} ms, ${who}), max move ${wpx.toFixed(2)} px. ${pass ? 'pass' : 'FAIL'}`);
}

// cover: cards and lines
{
  await p.goto('file://' + path.join(REBUILD, 'cover.html'));
  const end = await p.evaluate(() => window.CONCEPTS.cover.plan.end);
  const rows = other.cover.rows.filter((r, i) => r[0] <= end + 300 && i % 2 === 0);
  const names = [0, 1, 2, 3, 4].map(i => 'card' + i).concat([0, 1, 2, 3, 4, 5, 6].map(k => 'line' + k));
  const times = rows.flatMap(r => [-34, -17, 0, 17, 34].map(d => r[0] + d));
  const vals = await p.evaluate(([t, n]) => window.__readAll(t, n), [times, names]);
  let wo = 0, wpx = 0, wd = 0;
  rows.forEach(([t, slices, ink], i) => {
    let best = null;
    for (let d = 0; d < 5; d++) {
      const ours = vals[i * 5 + d]; let o = 0, px = 0, dash = 0;
      slices.forEach(([so, sy], k) => { o = Math.max(o, Math.abs(ours[k][0] - so)); px = Math.max(px, Math.abs(ours[k][2] - sy)); });
      ink.forEach((dv, k) => { dash = Math.max(dash, Math.abs(ours[5 + k][4] - dv)); });
      if (!best || o + px / 20 + dash < best.o + best.px / 20 + best.dash) best = { o, px, dash };
    }
    wo = Math.max(wo, best.o); wpx = Math.max(wpx, best.px); wd = Math.max(wd, best.dash);
  });
  const pass = wo < TOL_O && wpx < TOL_PX && wd < TOL_O;
  ok = ok && pass;
  out.push(`cover.html vs her cover: ${rows.length} moments within two frames. Max opacity difference ${wo.toFixed(3)}, max move ${wpx.toFixed(2)} px, max draw ${wd.toFixed(3)}. ${pass ? 'pass' : 'FAIL'}`);
}
await b.close();
console.log(out.join('\n'));
console.log(ok ? 'MATCH_OK' : 'MATCH_FAILED');
process.exit(ok ? 0 : 1);
