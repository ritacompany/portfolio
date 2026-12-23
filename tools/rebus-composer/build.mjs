// Makes dist/rebus-composer.html: one file with the fonts, boards and scripts inside.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'dist/rebus-composer.html'); mkdirSync(dirname(out), { recursive: true });
const font = (css) => css.replace(/url\((fonts\/[^)]+)\)/g, (m, p) => `url(data:font/${p.endsWith('2') ? 'woff2' : 'woff'};base64,${readFileSync(join(here, p)).toString('base64')})`);
let h = readFileSync(join(here, 'index.html'), 'utf8');
h = h.replace(/<link rel="stylesheet" href="([\w.]+)">/g, (m, p) => `<style>\n${font(readFileSync(join(here, p), 'utf8'))}</style>`);
h = h.replace(/<script src="([\w.]+)"><\/script>/g, (m, p) => `<script>\n${readFileSync(join(here, p), 'utf8').replace(/"(art\/[\w-]+\.webp)"/g, (x, a) => `"data:image/webp;base64,${readFileSync(join(here, a)).toString('base64')}"`).replace(/<\/script/gi, '<\\/script')}</script>`);
writeFileSync(out, h); console.log(`built ${out} (${Math.round(h.length / 1024)} KB)`);
