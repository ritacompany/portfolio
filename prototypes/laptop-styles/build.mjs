// Puts the page together: page/ plus the site's own section markup, styles, fonts and three.js, read from site/ as it is now.
// Usage: node build.mjs <out dir>
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const out = process.argv[2]; if (!out) { console.error('usage: node build.mjs <out dir>'); process.exit(1); }
const here = dirname(fileURLToPath(import.meta.url)), site = join(here, '../../site');
rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, 'css'), { recursive: true });
for (const d of ['js', 'frames']) cpSync(join(here, 'page', d), join(out, d), { recursive: true });
for (const f of ['three.module.min.js', 'addons/environments/RoomEnvironment.js', 'addons/utils/BufferGeometryUtils.js']) cpSync(join(site, 'vendor/three-0.170', f), join(out, 'vendor/three-0.170', f));
for (const f of ['satoshi-400', 'satoshi-500', 'satoshi-700']) cpSync(join(site, `assets/fonts/${f}.woff2`), join(out, `assets/fonts/${f}.woff2`));
for (const f of ['tokens', 'base', 'work-grid']) writeFileSync(join(out, `css/${f}.css`), readFileSync(join(site, `css/${f}.css`), 'utf8').replace(/url\((["']?)\/assets\//g, 'url($1../assets/'));
cpSync(join(site, 'vendor/three-0.170/LICENSE'), join(out, 'vendor/three-0.170/LICENSE.txt'));
const section = readFileSync(join(site, 'index.html'), 'utf8').match(/<section class="wg"[\s\S]*?<\/section>/)[0]
  .replace(/<a class="wg-card" href="[^"]*"/g, '<div class="wg-card"').replace(/<\/a>/g, '</div>'); // cards do not navigate here
writeFileSync(join(out, 'section.html'), readFileSync(join(here, 'page/section.html'), 'utf8').replace('<!-- SECTION -->', section));
const kit = process.env.STARTER || [join(here, '../../../ritacompany/claude-harness'), join(here, '../../../claude-harness')].map((p) => join(p, 'skills/tool-defaults/starter')).find((p) => { try { return statSync(p); } catch { return false; } });
execFileSync('node', [join(kit, 'inline.mjs'), join(here, 'page/index.html'), join(out, 'index.html')]);
const files = []; (function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(relative(out, p)); } })(out);
console.log('built', files.length, 'files in', out);
