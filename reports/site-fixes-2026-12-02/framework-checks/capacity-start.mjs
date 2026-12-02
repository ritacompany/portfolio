// A10: the capacity demo starts with no extra wait once half the card is on screen. Before 2 Dec it waited
// until 90 percent of the card was on screen, then 0.3 s more. Scrolls at the normal pace (700 px a second)
// and records how much of the card shows on the frame the demo starts.
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const { url, close } = await serve();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${url}/mondai/framework/`, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await page.evaluate(() => {
    const img = document.querySelector('img[data-figma-node="5812:17089"]');
    const seen = (window.__cap = { at: null });
    const frac = () => { const r = img.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / r.height; };
    const tick = () => { if (img.dataset.cdStart === "1" && seen.at === null) seen.at = frac(); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  await page.mouse.move(720, 450);
  for (let i = 0; i < 400; i++) {
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(143);
    const at = await page.evaluate(() => window.__cap.at);
    if (at !== null) break;
  }
  const at = await page.evaluate(() => window.__cap.at);
  console.log(at === null ? "demo never started" : `demo started with ${Math.round(at * 100)}% of the card on screen`);
  if (at !== null && at >= 0.45 && at <= 0.7) console.log("CAPACITY_OK");
} finally { await browser.close(); close(); }
