// Screenshot one reference: node scripts/rebus/shoot-ref.mjs <url> <out.png> [scrollY=0] [height=900]
// 1440 wide, scale 1, tries to dismiss cookie banners, waits for lazy images.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [url, out, scrollY = '0', height = '900'] = process.argv.slice(2);
if (!url || !out) { console.error('usage: url out [scrollY] [height]'); process.exit(2); }
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: +height }, deviceScaleFactor: 1,
  userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36' });
try {
  await p.goto(url, { timeout: 45000, waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(4000);
  for (const t of ['Accept all', 'Accept', 'Allow all', 'I agree', 'Got it', 'OK', 'Agree'])
    { const btn = p.getByRole('button', { name: t, exact: true }); if (await btn.count()) { await btn.first().click({ timeout: 2000 }).catch(() => {}); break; } }
  // step through the page so scroll-triggered content renders
  for (let y = 0; y <= +scrollY; y += 400) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(250); }
  await p.evaluate((v) => window.scrollTo(0, v), +scrollY); await p.waitForTimeout(2500);
  await p.screenshot({ path: out });
  console.log('SHOT OK', out, await p.title());
} catch (e) { console.error('SHOT FAIL', e.message.split('\n')[0]); process.exitCode = 1; }
await b.close();
