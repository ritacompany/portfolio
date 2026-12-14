// Renders every Darkfolios page and collects the portfolio links (no screenshots).
// node darkfolios-collect.cjs  -> writes darkfolios-pages.json and darkfolios-links.txt
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const pages = {};
  for (let n = 1; n <= 70; n++) {
    const u = n === 1 ? 'https://darkfolios.com/' : `https://darkfolios.com/${n}/`;
    const r = await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => null);
    if (!r || r.status() === 404) { if (n > 61) break; pages[n] = { status: r ? r.status() : 0, links: [] }; continue; }
    for (let i = 0; i < 8; i++) { await p.mouse.wheel(0, 3000); await p.waitForTimeout(400); }
    await p.waitForTimeout(800);
    const links = [...new Set(await p.$$eval('a[href*="ref=darkfolios"]', as => as.map(a => a.href)))];
    pages[n] = { status: r.status(), links };
    console.error(n, links.length);
  }
  await b.close();
  fs.writeFileSync('darkfolios-pages.json', JSON.stringify(pages, null, 1));
  const all = [...new Set(Object.values(pages).flatMap(x => x.links))];
  fs.writeFileSync('darkfolios-links.txt', all.map(u => 'darkfolios\t' + u).join('\n') + '\n');
  console.error('total unique', all.length);
})();
