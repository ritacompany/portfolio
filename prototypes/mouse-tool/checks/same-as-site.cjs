// The tool's cursor code at its starting values against the untouched site, moment by moment: sizes, places, colours
// and pixels. Run with "control" to see it fail when a value is a little off. Run with "tool" to use the tool's own starting values.
const L = require('./lib.cjs'), path = require('path'), os = require('os'), fs = require('fs'), { execFileSync } = require('child_process');
const control = process.argv.includes('control'), TIMES = [0, 16, 40, 80, 130, 200, 300, 420, 600, 2000];
const root = path.resolve(__dirname, '..'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mouse-'));
for (const a of [[tmp + '/site', '--as-is'], [tmp + '/tool']]) execFileSync('node', [path.join(root, 'build-home.mjs'), ...a], { stdio: 'ignore' });
const look = () => { const q = (s) => document.querySelector(s), c = (e) => getComputedStyle(e), r = q('.site-cursor'), s = r.querySelector('.site-cursor__shape'), l = r.querySelector('.site-cursor__label'), i = r.querySelector('.site-cursor__ink'), b = (e) => { const z = e.getBoundingClientRect(); return [z.x, z.y, z.width, z.height].map((v) => +v.toFixed(2)); };
  return { state: r.dataset.state, shown: c(r).opacity, at: c(r).transform, box: b(s), shadow: c(s).boxShadow, colour: c(s).color, ground: c(s).backgroundColor, round: Math.min(c(s).borderRadius.split('px')[0], 999), press: c(s).transform, words: l.textContent, wordsBox: b(l), wordsShown: c(l).opacity, ink: c(i).clipPath, inkGround: c(i).backgroundColor, inkWords: c(i).color, font: c(l).font, held: r.classList.contains('is-held') }; };
const seek = (t) => { for (const a of document.getAnimations()) { a.pause(); const e = a.effect.getComputedTiming().endTime; a.currentTime = Math.min(t, e - 0.01); } };
const settle = () => { for (const a of document.getAnimations()) try { a.finish(); } catch { a.cancel(); } };
const diff = (p, a, b) => p.evaluate(async ([a, b]) => { const im = async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = new OffscreenCanvas(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; }, [x, y] = [await im(a), await im(b)]; let worst = 0, n = 0; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d > worst) worst = d; if (d > 8) n++; } return [worst, n]; }, [a.toString('base64'), b.toString('base64')]);
L.run(control ? 'control' : 'same as the site', async (ok) => {
  const b = await L.browser(), s1 = await L.serveDir(tmp + '/site'), s2 = await L.serveDir(tmp + '/tool'); let seen = 0, wrong = 0, first = '';
  for (const [w, h] of [[1440, 900], [1024, 800]]) for (const calm of ['no-preference', 'reduce']) {
    const P = await Promise.all([s1, s2].map((s) => L.page(b, s.url + 'page.html', { bare: true,  viewport: { width: w, height: h }, reducedMotion: calm })));
    if (control) await P[1].evaluate((v) => SiteCursor.set(v), process.argv.includes('spring') ? { stiffness: 380 } : { dot: 25 });
    for (const p of P) { await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await p.evaluate(() => { document.getElementById('work').scrollIntoView({ behavior: 'instant', block: 'start' }); addEventListener('click', (e) => e.preventDefault()); }); await p.waitForTimeout(400); }
    const mid = (id) => P[0].evaluate((id) => { const r = document.querySelector(`[data-card=${id}]`).getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; }, id), f = await mid('framework'), d = await mid('design-system'), v = await mid('haven'), away = [60, 60];
    const both = (g) => Promise.all(P.map(g)), to = (q) => both((p) => p.mouse.move(...q));
    const steps = [['dot arrives', () => to(away)], ['dot pressed', () => both((p) => p.mouse.down())], ['dot let go', () => both((p) => p.mouse.up())], ['opens on Framework', () => to(f)], ['moves on it', () => to([f[0] + 30, f[1] + 20])], ['card to card', () => to(d)], ['Coming soon to Haven', () => to(v)], ['pressed on Haven', () => both((p) => p.mouse.down())], ['held after the click', () => both((p) => p.mouse.up())], ['stays held while moving away', () => to(away)], ['let go', () => both((p) => p.evaluate(() => dispatchEvent(new Event('pageshow'))))], ['leaves for the dot', () => to([away[0] + 5, away[1]])], ['opens again', () => to(d)], ['turned back at once', () => to(away), 80], ['and again', () => to(v), 80], ['leaves the window', () => both((p) => p.evaluate(() => document.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, relatedTarget: null }))))]];
    for (const [name, act, half] of steps) {
      if (half) await both((p) => p.evaluate(seek, half)); else await both((p) => p.evaluate(settle)); await act(); await P[0].waitForTimeout(30); let at = 0;
      for (const t of TIMES) {
        await both((p) => p.evaluate(seek, t)); const [m, n] = await both((p) => p.evaluate(look)); seen++;
        const off = Object.keys(m).filter((k) => JSON.stringify(m[k]) !== JSON.stringify(n[k])); if (off.length) { wrong++; first ||= `${w} ${calm}, ${name}, ${t} ms: ${off.map((k) => `${k} ${JSON.stringify(m[k])} / ${JSON.stringify(n[k])}`).join('; ')}`; }
        if (t === 40 || t === 200 || t === 2000) { const c = m.at.match(/[-\d.]+/g).slice(-2).map(Number), clip = { x: Math.max(0, Math.min(w - 260, c[0] - 130)), y: Math.max(0, Math.min(h - 120, c[1] - 60)), width: 260, height: 120 }, [i, j] = await both((p) => p.screenshot({ clip })), [worst, count] = await diff(P[0], i, j); if (count) { wrong++; first ||= `${w} ${calm}, ${name}, ${t} ms: ${count} colour values differ, by ${worst} at most`; } at++; }
      }
    }
    for (const p of P) { if (!control) { const bad = p.bad.filter((e) => !/'#' is not a valid selector/.test(e)); /* the copy's links all lead to #, which the site's own scroll script trips on */ ok('no script errors', !bad.length, bad.join()); }; await p.context().close(); }
  }
  console.log(`${seen} moments compared, ${wrong} differ` + (first ? '. First: ' + first : '')); s1.close(); s2.close(); await b.close(); fs.rmSync(tmp, { recursive: true, force: true });
  control ? ok('a small difference is caught', wrong > 20) : ok('nothing differs', !wrong);
});
