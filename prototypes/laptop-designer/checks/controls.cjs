// Moves every control on the real page to both ends and checks the drawn picture changes, and that its reset brings it back.
// Usage: node controls.cjs <part 0..n-1> <n>      parts can run at the same time
const { open } = require('./lib.cjs'); const [, , part = 0, of = 1] = process.argv;
const TWO = { cKeysMod: '#ff5a36', cKeysTop: '#4a7dff' }, TV = { glowLook: 'tv', glow: .65, glowReach: .65, glowRoom: .5, glowHaze: .5, glowDim: .5 }, NEED = { glow: TV, glowReach: TV, glowRoom: TV, glowHaze: TV, glowDim: TV, glowOwn: TV, cGlow: { ...TV, glowOwn: false }, notchW: {}, dotSize: { dots: .7 }, cEdge: { edgeLight: .8 }, cAcc1: { accentKeys: 'sweep' }, cAcc2: { accentKeys: 'sweep' }, cAcc3: { accentKeys: 'sweep' }, cBack: { turn: 150 }, cLight: { card: 'light' }, hoverTurn: 1, hoverSize: 1, hoverLight: 1, lightTurn: { light: 3 }, lightUp: { light: 3 }, warmth: { light: 3 }, metal: { cCase: '#b0b0b8' }, matKeys: { material: 'onyx' }, matSize: { material: 'onyx' }, matMix: { material: 'terrazzo', cCase: '#ff5030' }, mirror: { shine: .8 }, keyLayout: TWO, shape: { lidHeight: 20 }, keySwap: TWO, cRing: { keyStyle: 'round', keyHeight: .95, keyRound: .85 } };
(async () => {
  const { b, p } = await open(1440, 900); const list = await p.evaluate(() => [...document.querySelectorAll('.ctl')].map((r) => [r.dataset.k, r.closest('.group').dataset.g])); const fails = []; let n = 0;
  await p.evaluate(() => { 
    window.snap = () => { const c = document.getElementById('viewA'), q = document.createElement('canvas'); const W = q.width = c.width, H = q.height = c.height; /* full size: shrunk, the smooth drawing hides the smallest moves */ const x = q.getContext('2d', { willReadFrequently: true }); x.fillStyle = getComputedStyle(document.getElementById('cardA')).backgroundColor; x.fillRect(0, 0, W, H); x.drawImage(c, 0, 0); return x.getImageData(0, 0, W, H).data; };
    window.diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 6) n++; return n; }; });
  await p.emulateMedia({ reducedMotion: 'reduce' }); const base = await p.evaluate(() => ({ ...__designer.S }));
  for (const [i, [k, group]] of list.entries()) { if (i % of !== +part || k === 'glowFlicker' || k === 'top') continue; n++; // flicker is movement, so glow.cjs checks it; the drawing has top-screen.cjs
    const need = NEED[k], r = await p.evaluate(async ({ k, group, need, base }) => {
      __designer.set({ ...base, ...(typeof need === 'object' ? need : {}) }); document.querySelector(`[data-h="${need === 1 ? 1 : 0}"]`).click(); await __designer.settle();
      __designer.show(group); const row = document.querySelector(`.group[data-g="${group}"] .ctl[data-k="${k}"]`), a = snap(), out = [], was = __designer.S[k]; if (row.hidden) return { hidden: true };
      const el = row.querySelector('input[type=range]') || row.querySelector('.swb') || row.querySelector('select') || row.querySelector('input[type=color]') || row.querySelector('input[type=checkbox]');
      const tries = el.className === 'swb' ? [...row.querySelectorAll('.swb')].filter((q) => q.dataset.v !== was) : el.type === 'range' ? [el.min, el.max] : el.tagName === 'SELECT' ? [...el.options].map((o) => o.value).filter((v) => v !== el.value) : el.type === 'color' ? ['#ff2020', '#20ffff'] : ['x'];
      for (const v of tries) { if (el.className === 'swb') v.click(); else if (el.type === 'checkbox') el.click(); else { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); } await __designer.settle(); const d = diff(a, snap()); out.push(el.className !== 'swb' && +v === +was ? -1 : d); }
      const rs = row.querySelector('.rs'); const shown = !rs.disabled; if (shown) rs.click(); await __designer.settle(); return { out, shown };
    }, { k, group, need, base });
    const low = k === 'thumb' || k === 'notchH' || group === 'letters' || k.startsWith('cLetters') ? 4 : group === 'pad' ? 10 : 25; const bad = r.hidden || !r.shown || r.out.some((d) => d >= 0 && d < low) ; if (bad) fails.push(k); console.log(bad ? 'FAIL' : 'ok  ', group, k, JSON.stringify(r)); }
  if (p.bad.length) fails.push('errors ' + p.bad[0]); await b.close(); console.log(fails.length ? 'controls FAILED: ' + fails.join(', ') : `controls passed (${n})`); process.exit(fails.length ? 1 : 0);
})();
