// G2, on a clock run by hand so nothing depends on this machine's speed: real recordings go through today's Lenis and
// through the new scroll. A trackpad must land on the same pixel at every frame. A mouse must be told apart, and its speed
// must never pass the limit whatever it sends.
import { readFileSync } from 'node:fs'; import { join } from 'node:path';
import { chromium, here, site, engine } from './lib.mjs';
const rec = JSON.parse(readFileSync(join(here, 'checks/recordings.json'), 'utf8')).runs;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } });
await p.setContent('<body style="margin:0;height:60000px"></body>');
await p.addScriptTag({ content: readFileSync(join(site, 'vendor/lenis-1.1.20.min.js'), 'utf8') }); await p.addScriptTag({ content: engine() });
const run = (events, set, hz = 60) => p.evaluate(({ events, set, hz }) => {
  scrollTo(0, 20000); const l = new Lenis({ lerp: 0.1, wheelMultiplier: 1 }), w = set && WheelScroll(l, set), rows = [], kinds = []; let i = 0, held = true; const base = 5000;
  const end = events.at(-1)[0] + 3000;
  for (let t = 0; t < end; t += 1000 / hz) {
    while (i < events.length && events[i][0] <= t) {
      const [at, y, x, m, wd] = events[i++], e = new WheelEvent('wheel', { deltaY: y, deltaX: x, deltaMode: m, cancelable: true, bubbles: true });
      Object.defineProperty(e, 'timeStamp', { value: base + at }); Object.defineProperty(e, 'wheelDeltaY', { value: wd });
      document.body.dispatchEvent(e); if (y && !e.defaultPrevented) held = false; if (w && y) kinds.push(w.kind);
    }
    l.raf(base + t); rows.push(l.animatedScroll);
  }
  l.destroy(); return { rows, kinds, held };
}, { events, set, hz });
const top = (rows, hz) => Math.max(...rows.slice(1).map((v, i) => Math.abs(v - rows[i]))) * hz / 900;
let bad = 0; const no = (m) => { bad++; console.log('FAIL', m); };
for (const r of rec) {
  const today = await run(r.events, null), now = await run(r.events, {}), share = now.kinds.filter((k) => k === r.kind).length / now.kinds.length;
  const same = today.rows.every((v, i) => v === now.rows[i]);
  console.log(`${r.name}: read right ${Math.round(share * 100)}% of events, top speed ${top(today.rows, 60).toFixed(1)} then ${top(now.rows, 60).toFixed(1)} screens a second, ${same ? 'same as today' : 'changed'}`);
  if (share < 1) no('read wrong'); if (r.kind === 'pad' && !same) no('a trackpad changed'); if (r.kind === 'wheel' && same) no('a mouse did not change');
}
// anything a wheel could send: size, spacing and direction from a fixed list of seeds, at 60 and 120 frames a second
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; let worst = 0;
for (let k = 0; k < 40; k++) {
  let t = 0; const ev = Array.from({ length: 60 }, () => { t += 4 + rnd() * 60; return [t, (rnd() < 0.1 ? -1 : 1) * (4 + rnd() * 1500), 0, 0, -120]; }), hz = k % 2 ? 60 : 120;
  const r = await run(ev, { device: 'wheel' }, hz); worst = Math.max(worst, top(r.rows, hz)); if (!r.held) no('an event was left to the browser');
}
console.log(`40 made up spins: fastest ${worst.toFixed(3)} screens a second, limit 2.5`); if (worst > 2.501) no('passed the limit');
const wild = Array.from({ length: 12 }, (_, i) => [i * 25, 400, 0, 0, -120]), was = top((await run(wild, null)).rows, 60); console.log(`the same check on today's scroll with a hard flick: ${was.toFixed(1)}`); if (was < 6) no('the check cannot see a fast page');
// one notch still goes the whole way
const one = await run([[0, 100, 0, 0, -120]], { device: 'wheel' }); if (one.rows.at(-1) !== 20100) no('a notch of 100 went ' + (one.rows.at(-1) - 20000));
const small = await run([[0, 4.000244140625, 0, 0, -120]], {}); if (small.rows.at(-1) !== 20004) no('a slow notch went ' + (small.rows.at(-1) - 20000));
// moving already: a notch in the middle of a link's glide or a trackpad's must not stop the page dead, and a page that gets shorter must not leave it running
const more = await p.evaluate(() => {
  const go = (l, t0, n, each) => { const v = []; for (let i = 0; i < n; i++) { each && each(i); l.raf(t0 + i * 1000 / 60); v.push(l.animatedScroll); } return v; }, notch = (y = 100) => document.body.dispatchEvent(new WheelEvent('wheel', { deltaY: y, cancelable: true, bubbles: true }));
  const make = () => { document.body.style.height = '60000px'; scrollTo(0, 5000); const l = new Lenis({ lerp: 0.1 }); WheelScroll(l, { device: 'wheel' }); return l; }, out = {};
  let l = make(); l.scrollTo(9000); let v = go(l, 1000, 200, (i) => i === 6 && notch()); let d = v.slice(1).map((x, i) => x - v[i]); out.glide = Math.max(...d.slice(7).map((x, i) => d[i + 6] - x)) / Math.max(...d); out.done = l.isScrolling === false; l.destroy();
  l = make(); v = go(l, 1000, 200, (i) => { if (i < 12) notch(300); if (i === 14) notch(-100); if (i === 16) notch(100); }); d = v.slice(1).map((x, i) => x - v[i]); out.turn = Math.max(...d.slice(1).map((x, i) => Math.abs(d[i] - x))); l.destroy();
  l = make(); scrollTo(0, 60000); l.resize(); l.scrollTo(l.limit - 1500, { immediate: true }); go(l, 1000, 10, (i) => notch(300)); document.body.style.height = (scrollY + innerHeight + 200) + 'px'; l.dimensions.resize(); go(l, 2000, 200); out.short = l.isScrolling === false; l.destroy(); return out;
});
console.log('already moving:', JSON.stringify(more)); if (!more.done || !more.short || more.glide > 0.5 || more.turn > 16) no('a jolt or a page left running');
// the same mouse and trackpad with the browser zoomed to 110 and 150 percent
for (const z of [1.1, 1.5]) for (const r of rec.filter((x) => /Chrome on a Mac/.test(x.name))) { const k = await p.evaluate(({ r, z }) => { Object.defineProperty(window, 'devicePixelRatio', { value: 2 * z, configurable: true }); const s = WheelScroll.sorter(); return r.events.map((e) => s({ timeStamp: 5000 + e[0], deltaY: e[1] / z, deltaX: 0, deltaMode: 0, wheelDeltaY: Math.trunc(e[4] / z) })); }, { r, z }); if (!k.every((x) => x === r.kind)) no(`zoom ${z}: ${r.name} read as ${k.join(' ')}`); }
await b.close(); if (bad) process.exit(1); console.log('TRACKPAD_SAME');
