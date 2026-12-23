// node stills.cjs BUILT_DIR OUT_DIR   every still the decks use, drawn by the same scenes as the clips.
const { chromium } = require('playwright'), fs = require('fs'), [, , dir, out] = process.argv;
const L = [['a-flat', 'A.draw(0.3,w,h)', 1600, 900], ['a-mid', 'A.draw(2.15,w,h)', 1600, 900], ['a-work', 'A.draw(6.75,w,h)', 1600, 900], ['a-real', 'A.draw(9.9,w,h)', 1600, 900], ['a-end', 'A.draw(15,w,h)', 1600, 900],
  ['hub-flat', 'hub(0,w,h)', 1360, 720], ['hub-tip', 'hub(1,w,h)', 1360, 720], ['b-full', 'B.draw(20,w,h,{still:1})', 1600, 900], ['b-empty', 'B.draw(0.9,w,h)', 1600, 900], ['b-half', 'B.draw(4.0,w,h)', 1600, 900],
  ...[1, 6, 8].map((i) => ['b-up' + i, `B.draw(20,w,h,{still:1,up:${i}})`, 1600, 900]), ...[0, 1, 2, 3].map((i) => ['c-' + i, `C.one(${i},${i === 3 ? 1.55 : 9},w/2,h*.56,w*.0047)`, 900, 900]), ['match', 'match(w,h)', 1664, 620], ['c-row', '[0,1,2,3].map(i=>C.one(i,i===3?1.45:9,w*(.125+i*.25),h*.58,w*.00118)).join("")', 1920, 620]];
(async () => { fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1000 }, deviceScaleFactor: 1.5 }); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + dir + '/tip/index.html'); await p.evaluate(() => document.fonts.ready);
  for (const [n, fn, w, h] of L) { await p.evaluate(([fn, w, h]) => window.still(fn, w, h), [fn, w, h]); await p.locator('#root').screenshot({ path: `${out}/${n}.png` }); }
  console.log(L.length, 'stills'); await b.close(); })();
