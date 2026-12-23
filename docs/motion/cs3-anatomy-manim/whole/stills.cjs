// node stills.cjs BUILT_DIR OUT   every still the deck uses, drawn by the same scenes as the films.
const { chromium } = require('playwright'), fs = require('fs'), [, , dir, out] = process.argv;
const L = [['whole', 'Place.whole(w,h)', 1920, 1080], ['plan', 'Place.plan(w,h)', 1600, 900], ['ten', 'sheetTen(99,w,h)', 1920, 1000], ['line', 'Line.whole(w,h,1060,50,80)', 1920, 560], ['line-close', 'Line.close(6,8.9,w,h)', 1600, 900], ['line-strip', 'Line.close(6,8.9,w,h)', 1440, 640], ['stack', 'Stack.still(w,h,-1,{x:.17})', 1600, 900], ['stack-out', 'Stack.still(w,h,6)', 1600, 900],
  ...[[1, '02'], [6, '07'], [8, '09']].map(([i, n]) => ['room' + n, `Place.close(${i},${i === 6 ? .57 : 1},w,h,235)`, 1360, 561])];
(async () => { fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1.5 }); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + dir + '/ten/index.html'); await p.evaluate(() => document.fonts.ready);
  for (const [n, fn, w, h] of L) { await p.evaluate(([fn, w, h]) => window.still(fn, w, h), [fn, w, h]); await p.locator('#root').screenshot({ path: `${out}/${n}.png` }); }
  console.log(L.length, 'stills'); await b.close(); })();
