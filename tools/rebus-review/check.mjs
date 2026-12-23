// Works through every decision in a real browser. --plant breaks the page five ways and expects each to be noticed.
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire('/')('playwright'), here = dirname(fileURLToPath(import.meta.url)), file = join(here, 'dist/rebus-review.html');
const br = await chromium.launch();
async function run(path) {
  const c = await br.newContext({ viewport: { width: 1440, height: 900 } }), p = await c.newPage(), errs = [], bad = []; p.on('pageerror', (e) => errs.push(e.message)); p.setDefaultTimeout(3000);
  await p.addInitScript(() => { window.__db = JSON.parse(localStorage.getItem('fake') || '{}'); window.claude = { use: async (n) => n === 'db' ? { doc: (k) => ({ get: async () => ({ exists: !!__db[k], data: () => __db[k], metadata: {} }), set: async (v) => { __db[k] = v; localStorage.setItem('fake', JSON.stringify(__db)); } }) } : null }; });
  const ok = (t, m) => { if (!t) bad.push(m); };
  try {
    await p.goto(pathToFileURL(path).href); await p.waitForSelector('body[data-ready]');
    const all = await p.evaluate(() => RV.ALL.map((x) => ({ id: x.id, step: x.step, b: x.b.id, vers: x.b.vers.map((v) => [v.k, v.name, !!v.file]), alts: x.ix?.alts.map((a) => [a.k, a.name]) }))); ok(all.length === 11, `${all.length} decisions`);
    const want = [];
    for (const x of all) {
      ok(await p.evaluate(() => RV.st.get().now) === x.id, `next did not reach ${x.id}`);
      if (x.step === 'v') {
        const im = await p.evaluate(async () => { const i = [...document.querySelectorAll('.shot img')]; await Promise.all(i.map((e) => e.decode())); return i.map((e) => [e.naturalWidth, e.getBoundingClientRect().top, e.getBoundingClientRect().right <= document.querySelector('#stage').getBoundingClientRect().right]); });
        ok(im.length === x.vers.filter((v) => v[2]).length && im.every((i) => i[0] === 1440 && i[2] && Math.abs(i[1] - im[0][1]) < 2), `${x.id}: versions are not side by side`);
        if (x.b === '51') { await p.click('[data-zoom=edit]'); ok(await p.locator('.one img').count() === 1, 'full size did not open'); await p.click('#back'); }
        const last = x.vers.at(-1); await p.click(`.ver [data-use=${last[0]}]`); await p.fill('#borrow', `take ${x.b}`); want.push(`Board ${x.id}: ${last[1]}`, `Borrow: take ${x.b}`);
      } else {
        for (const [k] of x.alts) { await p.click(`[data-a=${k}]`); await p.waitForTimeout(60); ok(await p.evaluate(() => { const b = document.querySelector('.bd'); return b && b.offsetHeight > 1000 && b.getBoundingClientRect().width > 700; }), `${x.b}${k} did not draw`); }
        const [k, name] = x.alts[0]; await p.click(`[data-a=${k}]`); await p.click(`#pane [data-use=${k}]`); want.push(`Board ${x.id}: ${k}, ${name}`);
      }
      await p.fill('#note', `note ${x.id}`); want.push(`Note: note ${x.id}`); if (x !== all.at(-1)) await p.click('#next');
    }
    ok(/All 11/.test(await p.textContent('#count')), 'no done state'); await p.waitForTimeout(900);
    await p.reload(); await p.waitForSelector('body[data-ready]'); await p.click('#sendBtn'); await p.waitForSelector('#sendDialog[open]');
    const t = await p.textContent('#sendDialog pre'); for (const w of want) ok(t.includes(w), `send back lost: ${w}`); ok(!/Still open|not decided/.test(t), 'send back says something is open');
    const d = await p.evaluate(() => JSON.parse(localStorage.getItem('fake') || '{}')['review/decisions']); ok(d && d.text === t, 'the account copy is missing or different'); ok(/where I can read/.test(await p.textContent('#sendDialog p')), 'does not say where it is saved');
    // a second device with nothing on it picks the answers up
    await p.evaluate(() => localStorage.removeItem('rebus-review-v1')); await p.reload(); await p.waitForSelector('body[data-ready]'); await p.waitForTimeout(300); ok(await p.evaluate(() => RV.text()) === t, 'another device does not get the answers');
  } catch (e) { bad.push(e.message.split('\n')[0]); }
  if (errs.length) bad.push('script error: ' + errs[0]); await c.close(); return bad;
}
if (process.argv.includes('--plant')) {
  const h = readFileSync(file, 'utf8'), plants = [["'All changes saved'); return true", "'All changes saved'); return false"], ["  Borrow: ${", "  Bor: ${"], ['repeat(var(--c),minmax(0,1fr))', 'minmax(0,1fr)'], ['paint(); } else if (st.get().t) flush', '} else if (0) flush'], ["pick: ans(x.id).pick === k ? '' : k", "pik: k"]];
  const r = await Promise.all(plants.map(async ([a, b], i) => { if (!h.includes(a)) return `plant ${i} no longer fits`; const f = join(here, `dist/plant-${i}.html`); writeFileSync(f, h.replace(a, () => b)); return (await run(f))[0]; }));
  r.forEach((x, i) => console.log(i, x || 'NOT NOTICED')); const n = r.filter((x) => x && !/no longer/.test(x)).length; console.log(n === 5 ? 'plants ok: 5 of 5 caught' : `FAIL: ${n} of 5`); await br.close(); process.exit(n === 5 ? 0 : 1);
}
const bad = await run(file); await br.close(); if (bad.length) { console.log(bad.join('\n')); console.log('FAIL'); process.exit(1); } console.log('review ok: 11 of 11 decisions');
