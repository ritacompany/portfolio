// node shots.mjs <saved boards file> <interactions folder> <built interactions page>
// Draws every version of the six boards to dist/shots: the original, the saved edit from the composer and the layouts or looks made for the interactions.
import { createRequire } from 'node:module'; import { readFileSync, mkdirSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire('/')('playwright'), here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'dist/shots'); mkdirSync(out, { recursive: true });
const [, , saved, , ix] = process.argv, rec = readFileSync(saved, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((r) => r?.data?.json);
const b = await chromium.launch(), ids = ['Bands', 'NamesDark', 'Names', 'Things', 'Hybrid', 'Stamps'];
for (const kind of ['edited', 'original']) {
  const c = await b.newContext({ viewport: { width: 1440, height: 1000 } }), p = await c.newPage(); p.on('pageerror', (e) => console.log('page error', e.message));
  if (kind === 'edited') await p.addInitScript((r) => r.forEach((d) => localStorage.setItem('rebus:doc:' + d.id, d.json)), rec.map((r) => ({ id: r.id, json: r.data.json })));
  await p.goto(pathToFileURL(join(here, '../rebus-composer/dist/rebus-composer.html')).href); await p.waitForSelector('body[data-ready]');
  for (const id of ids) {
    const s = await p.evaluate(async (id) => { RC.open(id); await new Promise((r) => setTimeout(r, 500)); const b = RC.B(); let o = document.getElementById('shot'); if (!o) { o = document.createElement('div'); o.id = 'shot'; document.body.append(o); } o.style.cssText = `position:fixed;left:0;top:0;z-index:99999;overflow:hidden;width:${b.W}px;height:${b.H}px;background:${b.bg}`; o.innerHTML = RE.html(b); return [b.W, b.H]; }, id);
    await p.setViewportSize({ width: s[0], height: Math.ceil(s[1]) }); await p.waitForTimeout(200);
    await p.locator('#shot').screenshot({ path: join(out, `${id}-${kind}.png`) }); await p.evaluate(() => { document.getElementById('shot').style.display = 'none'; }); await p.setViewportSize({ width: 1440, height: 1000 }); console.log(id, kind, s.join(' by '));
  }
  if (kind === 'edited') { // the light copy of the saved 52b: same layout, colours swapped to the ones on 52
    const h = await p.evaluate(() => { RC.open('NamesDark'); const b = RC.B(), j = JSON.stringify(b).split('#1d1d21').join('@l').split('#f2f1f8').join('@a').split('#040405').join('#f2f1f8').split('@a').join('#040405').split('@l').join('#040405'), n = JSON.parse(j), o = document.getElementById('shot'); o.style.cssText = `position:fixed;left:0;top:0;z-index:99999;overflow:hidden;width:${n.W}px;height:${n.H}px;background:${n.bg}`; o.innerHTML = RE.html(n); return [n.H]; });
    await p.setViewportSize({ width: 1440, height: Math.ceil(h[0]) }); await p.waitForTimeout(300); await p.locator('#shot').screenshot({ path: join(out, 'Names-match.png') }); console.log('Names-match', h.join(' '));
  }
  await c.close();
}
const p = await (await b.newContext({ viewport: { width: 1840, height: 1000 }, reducedMotion: 'no-preference' })).newPage();
for (const [at, name] of [['51G', 'Bands-green'], ['51H', 'Bands-cutouts'], ['58C', 'Things-lines']]) {
  await p.goto(pathToFileURL(ix).href); await p.evaluate((at) => localStorage.setItem('rebus-interactions-v1', JSON.stringify({ at, size: 'desk', panelHidden: true })), at); await p.reload(); await p.waitForTimeout(1500);
  const h = await p.evaluate(() => { const r = document.querySelector('.bd'); r.style.transform = 'none'; document.querySelector('.bars').style.display = 'none'; return r.offsetHeight; }); await p.setViewportSize({ width: 1840, height: h + 20 }); await p.waitForTimeout(300); await p.evaluate(() => { document.querySelector('.bd').style.transform = 'none'; }); await p.locator('.bd').screenshot({ path: join(out, name + '.png') }); await p.setViewportSize({ width: 1840, height: 1000 }); console.log(name, h);
}
await b.close();
