// Draws screens/haven-welcome.html at the phone screen's texture size (1320 x 2868) into page/assets/screens/.
const path = require('path'), fs = require('fs');
let chromium;
for (const where of [undefined, '/opt/node22/lib/node_modules', '/usr/local/lib/node_modules', '/usr/lib/node_modules']) {
  try { chromium = (where ? require(require.resolve('playwright', { paths: [where] })) : require('playwright')).chromium; break; } catch {}
}
(async () => {
  const out = path.join(__dirname, '../page/assets/screens'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3 });
  await p.goto('file://' + path.join(__dirname, 'haven-welcome.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.locator('#s').screenshot({ path: path.join(out, 'haven-welcome.png') });
  await b.close();
})();
