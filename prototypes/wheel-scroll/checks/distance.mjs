// Chadwick, 30 Dec: "it's not actually adjusting the speed. It's just adjusting like how far a scroll goes." So: their own recorded
// flicks, one by one. Top speed and Weight must never change where a flick ends, only how long it takes. Distance must only change where.
import { readFileSync } from 'node:fs'; import { join } from 'node:path'; import { chromium, here, site, engine } from './lib.mjs';
const flicks = JSON.parse(readFileSync(join(here, 'checks/own-mouse.json'), 'utf8')).flicks, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1121, height: 648 } });
await p.setContent('<body style="margin:0;height:60000px"></body>'); await p.addScriptTag({ content: readFileSync(join(site, 'vendor/lenis-1.1.20.min.js'), 'utf8') }); await p.addScriptTag({ content: engine() });
const run = (set) => p.evaluate(({ flicks, set }) => flicks.map((ev) => {
  scrollTo(0, 20000); const l = new Lenis({ lerp: 0.1 }); if (set) WheelScroll(l, set); const r = []; let i = 0;
  for (let t = 0; t < 7000; t += 1000 / 60) { while (i < ev.length && ev[i][0] <= t) { const e = new WheelEvent('wheel', { deltaY: ev[i][1], cancelable: true, bubbles: true }); Object.defineProperty(e, 'timeStamp', { value: 9000 + ev[i][0] }); Object.defineProperty(e, 'wheelDeltaY', { value: ev[i][4] }); document.body.dispatchEvent(e); i++; } l.raf(5000 + t); r.push(Math.abs(l.animatedScroll - 20000)); }
  l.destroy(); const far = r.at(-1); return { far, half: r.findIndex((x) => x >= far / 2) / 60, most: r.findIndex((x) => x >= far * 0.9) / 60, top: Math.max(...r.slice(1).map((x, k) => x - r[k])) * 60 / 648 };
}), { flicks, set });
let bad = 0; const no = (m) => { bad++; console.log('FAIL', m); }, mean = (r, k) => r.reduce((a, x) => a + x[k], 0) / r.length;
const today = await run(null), line = (n, r) => console.log(`${n.padEnd(16)} goes ${Math.round(mean(r, 'far'))} px, half way in ${mean(r, 'half').toFixed(2)} s, 90 percent in ${mean(r, 'most').toFixed(2)} s, fastest ${Math.max(...r.map((x) => x.top)).toFixed(1)} screens a second`);
line('Today', today); // 6 px: Lenis rounds its target to a whole pixel at each of up to six events
const far = (r, times = 1) => r.every((x, i) => Math.abs(x.far - today[i].far * times) <= 6);
let last = null; for (const top of [6, 4, 2.5, 1.5, 1]) { const r = await run({ top }); line('Top speed ' + top, r); if (!far(r)) no('the distance changed'); if (last && mean(r, 'most') <= mean(last, 'most') * 1.05) no('it did not get slower'); if (Math.max(...r.map((x) => x.top)) > top) no('over the top speed'); last = r; }
last = null; for (const weight of [1, 3, 5, 7, 10]) { const r = await run({ weight }); line('Weight ' + weight, r); if (!far(r)) no('the distance changed'); if (last && mean(r, 'half') <= mean(last, 'half') * 1.05) no('it did not get heavier'); last = r; }
for (const distance of [0.5, 1.5]) { const r = await run({ distance }); line('Distance ' + distance, r); if (!far(r, distance)) no('the distance is off'); }
await b.close(); if (bad) process.exit(1); console.log('DISTANCE_KEPT');
