#!/usr/bin/env node
// Builds page/index.html, one file with everything in it but the copy of the home page. Usage: node build.mjs
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), site = join(here, '../../site'), tmp = join(here, 'page/.app.js'), read = (p) => readFileSync(join(here, p), 'utf8'), safe = (s) => s.replace(/<\/script/g, '<\\/script'); mkdirSync(join(here, 'page'), { recursive: true });
execFileSync(process.env.ESBUILD || 'npx', [...(process.env.ESBUILD ? [] : ['--yes', 'esbuild@0.25.0']), join(here, 'src/app.js'), '--bundle', '--format=iife', '--charset=utf8', '--log-level=error', `--outfile=${tmp}`], { stdio: 'inherit' });
const app = safe(readFileSync(tmp, 'utf8')); rmSync(tmp);
// the label's own font and the few colours it needs, straight from the site
const fonts = [400, 500, 700].map((w) => `@font-face{font-family:"Satoshi";src:url(data:font/woff2;base64,${readFileSync(join(site, `assets/fonts/satoshi-${w}.woff2`)).toString('base64')}) format("woff2");font-weight:${w}}`).join('\n');
const all = readFileSync(join(site, 'css/tokens.css'), 'utf8'), tokens = ':root{' + ['--neutral-000', '--neutral-100', '--neutral-900', '--font', '--ease-quart-out'].map((n) => { const m = all.match(new RegExp(n + ':\\s*([^;]+);')); if (!m) throw new Error('no ' + n); return `${n}:${m[1]}`; }).join(';') + '}';
const parts = { FONTS: fonts, TOKENS: tokens, CURSOR: read('engine/site-cursor.css').replaceAll(/::view-transition[^{]*\{[^}]*\}/g, ''), LOOK: read('src/look.css'), ENGINE: safe(read('engine/site-cursor.js')), APP: app };
let html = read('src/page.html'); for (const [k, v] of Object.entries(parts)) html = html.replace(`>${k}<`, () => `>${v}<`);
const mid = join(here, 'vendor/kit/.page.html'); writeFileSync(mid, html); execFileSync('node', [join(here, 'vendor/kit/inline.mjs'), mid, join(here, 'page/index.html')], { stdio: 'inherit' }); rmSync(mid);
// the big set of shapes comes from the private swipe repo beside this one; without it the tool still works with its own shapes
const pack = process.env.SHAPE_PACK || join(here, '../../../swipe/resources/abstract-shapes/pack.json'); if (existsSync(pack)) writeFileSync(join(here, 'page/pack.js'), 'window.__shapePack=' + readFileSync(pack, 'utf8') + ';'); else if (!existsSync(join(here, 'page/pack.js'))) console.log('no shape pack found, so the abstract shapes are left out: attach ritacompany/swipe');
