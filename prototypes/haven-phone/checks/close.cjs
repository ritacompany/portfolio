// Close pictures of the camera area on the phone as the site draws it today. Usage: node checks/close.cjs <out folder>
const fs = require('fs'), path = require('path'), lib = require('./lib.cjs');
const out = path.resolve(process.argv[2] || 'shots'); fs.mkdirSync(out, { recursive: true });
(async () => {
  const s = await lib.serveDir(path.resolve(__dirname, '../../../site')), b = await lib.browser();
  const x = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }), p = await x.newPage(); p.on('pageerror', (e) => console.log(e.message));
  await p.goto(s.url + 'index.html'); await p.evaluate(() => document.querySelector('.wg__grid').scrollIntoView({ behavior: 'instant', block: 'center' }));
  await p.waitForFunction(() => window.__workDevices?.find((d) => d.kind === 'phone')?.screenIs === 'his', null, { timeout: 90000 }); await p.waitForTimeout(500);
  const card = p.locator('[data-card=haven]'); await card.screenshot({ path: out + '/before-card.png' }); await card.hover(); await p.waitForTimeout(3500); await card.screenshot({ path: out + '/before-hover.png' });
  for (const [n, ry, rx, y] of lib.CLOSE) fs.writeFileSync(`${out}/before-${n}.png`, await lib.closeUp(p, ry, rx, y));
  await b.close(); s.close();
})();
