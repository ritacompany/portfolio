// G1: a hard flick on the real pages, today's scroll against the new one. On Home it also reads how fast the about panel closes.
import { serve, site, chromium, engine, PAGES, drive, peak, travel, wait } from './lib.mjs';
const s = await serve(site), b = await chromium.launch(); let bad = 0;
const flick = Array.from({ length: 12 }, (_, i) => ({ at: i * 25, dy: 400 }));
for (const [name, url] of Object.entries(PAGES)) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(s.url + url); await p.addScriptTag({ content: engine() }); await wait(1500);
  await p.evaluate(() => { window.L = (window.__hm || window.__haven || window.__mm).lenis; window.W = WheelScroll(L, { device: 'wheel', on: false }); });
  const out = {};
  for (const on of [false, true]) {
    await p.evaluate((on) => { W.set({ on }); L.scrollTo(0, { immediate: true }); }, on); await wait(300);
    // Home: how fast the about panel closes when the flick lands in it
    if (name === 'home') await p.evaluate(() => { const a = document.querySelector('.ab'); L.scrollTo(a.getBoundingClientRect().top + scrollY - 100, { immediate: true }); window.__w = []; const el = a.querySelector('[data-closes]'); window.__go = true; (function f(t) { window.__w.push([t, el.getBoundingClientRect().width]); if (window.__go) requestAnimationFrame(f); })(performance.now()); });
    await wait(200); const r = await drive(p, flick, 2200); out[on] = peak(r) / 900;
    const panel = name === 'home' ? await p.evaluate(() => { window.__go = false; const w = window.__w; let m = 0, j = 0; w.forEach((x, i) => { while (x[0] - w[j][0] > 60) j++; const d = x[0] - w[j][0]; if (d >= 40) m = Math.max(m, Math.abs(x[1] - w[j][1]) / d * 1000); }); return Math.round(m / innerWidth * 10) / 10; }) : null;
    console.log(`${name} ${on ? 'new' : 'today'}: top ${out[on].toFixed(1)} screens a second, went ${(travel(r) / 900).toFixed(1)} screens${panel ? `, about panel closes at up to ${panel} screen widths a second` : ''}`);
  }
  if (out.true > 2.85) { bad++; console.log('FAIL over the limit'); } if (name !== 'home' && out.false < 6) { bad++; console.log('FAIL today should be fast'); }
  await p.close();
}
await b.close(); s.close(); if (bad) process.exit(1); console.log('SPEED_OK');
