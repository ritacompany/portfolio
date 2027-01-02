// The thin line round the screen: whole and even at the furthest zoom, its own colour, and older saves keep their look.
// Usage: node lid-edge.cjs
const { open } = require('./lib.cjs');
(async () => { const fails = [];
  for (const dpr of [1, 2]) { const { b, p } = await open(1440, 820, { deviceScaleFactor: dpr });
    const r = await p.evaluate(async () => {
      const cv = document.getElementById('viewA'), shot = () => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, W = cv.width, lum = (d, i) => (d[i] + d[i + 1] + d[i + 2]) / 3 * d[i + 3] / 255;
      __designer.set({ cRim: '#908b92', cBack: '#908b92' }); await __designer.settle(); const a = shot(), H = cv.height, green = (d, i) => d[i + 1] > 200 && d[i] < 120; let x0 = W, x1 = 0;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x++) if (green(a, (y * W + x) * 4)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
      // walk along the top of the lid: how much light the line holds in each column, from the card down to the green
      const line = (d) => { const o = []; const pad = (x1 - x0) * .06; for (let x = Math.ceil(x0 + pad); x < x1 - pad; x++) { let y = 0; while (y < H && !green(d, (y * W + x) * 4)) y++; if (Math.abs(x - (x0 + x1) / 2) < (x1 - x0) * .08) continue; let s = 0; for (let q = Math.max(0, y - Math.round(W * .02)); q < y - 1; q++) s += Math.max(0, lum(d, (q * W + x) * 4) - 14); o.push(s); } o.sort((m, n) => m - n); return [o[Math.floor(o.length * .02)], o[o.length >> 1]]; };
      const whole = line(a); __designer.set({ cRim: '#3a383b', cBack: '#3a383b' }); await __designer.settle(); const c = shot(); __designer.set({ cBack: '#ff2020' }); await __designer.settle(); const d = shot(); let moved = 0, red = 0; for (let i = 0; i < c.length; i += 4) { if (Math.abs(c[i] - d[i]) > 8) moved++; if (d[i] > 90 && d[i + 1] < 60) red++; }
      return { whole, moved, red }; });
    console.log('at', dpr + 'x', 'faintest part of the line against its middle:', (r.whole[0] / r.whole[1]).toFixed(2), 'pixels of lid back seen from the front:', r.moved); if (!(r.whole[0] / r.whole[1] > .6)) fails.push('line breaks at ' + dpr); if (r.moved > 20 * dpr * dpr) fails.push('lid back shows in front'); if (p.bad.length) fails.push(p.bad[0]);
    if (dpr === 1) { const o = await p.evaluate(() => { const s = { ...__designer.S, cBack: '#908b92' }; delete s.cRim; delete s.rim; localStorage.setItem([...Object.keys(localStorage)].find((k) => k.includes('laptop-designer')), JSON.stringify({ s, from: 'today', at: 1, home: 1, versions: [], gone: [], compare: '', open: {} })); }); await p.reload(); await p.waitForFunction(() => window.__designer); const s = await p.evaluate(() => [__designer.S.cRim, __designer.S.rim]); console.log('an older save opens with', s.join(' ')); if (s[0] !== '#908b92') fails.push('older save lost its edge colour'); await p.evaluate(() => __designer.settle()); await p.screenshot({ path: process.argv[2] || '/dev/null', type: 'png' }).catch(() => {}); }
    await b.close(); }
  console.log(fails.length ? 'lid edge FAILED: ' + fails.join(' | ') : 'lid edge passed'); process.exit(fails.length ? 1 : 0); })();
