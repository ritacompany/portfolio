// Shared helpers for the concept animator checks: find Playwright, open the tool, read the active player.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const require = createRequire(import.meta.url);
let pw;
const roots = [undefined, process.cwd()];
try { roots.push(execSync('npm root -g', { encoding: 'utf8' }).trim()); } catch {}
for (const r of roots) {
  try { pw = r ? require(require.resolve('playwright', { paths: [r] })) : require('playwright'); break; } catch {}
}
if (!pw) { console.log('Playwright is not installed here, so the check could not run.'); process.exit(3); }

export const chromium = pw.chromium;
export const shotsDir = resolve(tmpdir(), 'concept-animator-shots');
export const fileUrl = (p) => pathToFileURL(resolve(p)).href;

export async function launch() {
  try { return await chromium.launch(); }
  catch { return await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless', '--no-sandbox'] }); }
}

// a fresh page on the tool; errors are collected so a check can fail on any of them
export async function openTool(browser, file, { width = 1440, height = 900, reduce = false, storage = null } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: 'dark', reducedMotion: reduce ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  if (storage) await page.addInitScript((s) => { try { localStorage.setItem('concept-animator-v1', s); } catch (e) {} }, storage);
  await page.goto(fileUrl(file));
  await page.waitForFunction(() => window.__CA && window.__CA.players().length > 0);
  await page.waitForTimeout(400);
  return { ctx, page, errors };
}

export const main = (page) => page.evaluate(() => { const p = window.__CA.players(); const m = p[p.length - 1]; return { t: m.t, total: m.total, steps: m.steps.length }; });

// the drawn state of the main preview: every node's opacity and transform, every line's dash offset
export const drawn = (page, sel = '#frames .fwrap:last-child') => page.evaluate((sel) => {
  const root = document.querySelector(sel);
  return {
    nodes: [...root.querySelectorAll('.ca__node')].map((g) => [+(+g.style.opacity).toFixed(3), g.style.transform || 'none']),
    links: [...root.querySelectorAll('.ca__links path[stroke-dashoffset]')].map((p) => +(+p.getAttribute('stroke-dashoffset')).toFixed(3)),
  };
}, sel);

export function fail(msgs, name) {
  if (msgs.length) { console.log(msgs.join('\n')); console.log(`${name} failed: ${msgs.length} problem(s)`); process.exit(1); }
}
