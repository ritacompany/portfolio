// G3: every rebuild page loads clean at 1440 and 390, exposes seek, is driven by primitives.js, has no
// sideways scroll on a phone, and with reduced motion shows the finished state (every driven element at its
// end value, no bar).
import { createRequire } from 'node:module';
import path from 'node:path';
import { REBUILD } from './lib.mjs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const PAGES = { check: 'check', flow: 'flow', branch: 'branch', cover: 'cover', primitives: null };
const b = await chromium.launch();
let ok = true;
const out = [];
for (const [file, concept] of Object.entries(PAGES)) {
  const url = 'file://' + path.join(REBUILD, file + '.html');
  for (const [label, opts] of [['1440', { viewport: { width: 1440, height: 900 } }], ['390', { ...devices['iPhone 13'] }], ['reduced', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }]]) {
    const c = await b.newContext(opts); const p = await c.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) errs.push(m.text()); });
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(300);
    const r = await p.evaluate(({ concept, label }) => {
      const res = { cm: !!window.CM, usesPrimitives: !![...document.scripts].find(s => /primitives\.js$/.test(s.src)), seek: typeof window.seekAt === 'function', sideways: document.documentElement.scrollWidth > innerWidth + 1 };
      if (concept && label === 'reduced') {
        const C = window.CM, k = window.CONCEPTS[concept], svg = document.querySelector('svg');
        const tl = concept === 'cover' ? C.timeline({}) : C.timeline({ pace: k.pace, moveCap: k.moveCap, dur: k.dur });
        const stubs = new Map(); const q = id => { if (!stubs.has(id)) stubs.set(id, { id, style: {}, setAttribute() {}, getTotalLength: () => 200 }); return stubs.get(id); };
        tl.add(k.build(q));
        let worst = 0, n = 0;
        tl.state(1e9).forEach((v, el) => {
          const real = svg.querySelector('#' + el.id); if (!real) { worst = 9; return; }
          const cs = getComputedStyle(real); n++;
          if (v.opacity != null) worst = Math.max(worst, Math.abs(+cs.opacity - v.opacity));
          if (v.dash != null) worst = Math.max(worst, Math.abs(parseFloat(cs.strokeDashoffset) - v.dash));
        });
        const bar = document.querySelector('.cm-bar');
        res.endErr = worst; res.driven = n; res.barHidden = !bar || bar.hidden || concept === 'cover';
      }
      return res;
    }, { concept, label });
    const pass = !errs.length && r.cm && r.usesPrimitives && r.seek && !r.sideways && (label !== 'reduced' || !concept || (r.endErr < 0.001 && r.driven > 5 && r.barHidden));
    ok = ok && pass;
    out.push(`${file} ${label}: ${pass ? 'pass' : 'FAIL'} ${JSON.stringify(r)}${errs.length ? ' errors: ' + errs.join(' | ') : ''}`);
    await c.close();
  }
}
await b.close();
console.log(out.join('\n'));
console.log(ok ? 'REBUILD_OK' : 'REBUILD_FAILED');
process.exit(ok ? 0 : 1);
