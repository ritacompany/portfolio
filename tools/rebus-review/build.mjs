// node build.mjs <interactions folder> <harness starter folder>   (run shots.mjs first)
// The live interactions, their boards and their phone layouts come straight from the interactions page, so nothing is redrawn here.
import { readFileSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), [, , ix, kit] = process.argv, tmp = join(resolve(ix), '../.review-build'), out = join(here, 'dist/rebus-review.html');
const dec = JSON.parse(readFileSync(join(here, 'decisions.json'), 'utf8')), shots = {};
for (const f of dec.flatMap((b) => b.vers.map((v) => v.file)).filter(Boolean)) { const p = join(here, 'dist/shots', f + '.webp'); if (!existsSync(p)) throw new Error('missing ' + p); shots[f] = 'data:image/webp;base64,' + readFileSync(p).toString('base64'); }
const src = readFileSync(join(ix, 'page.html'), 'utf8'), cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error(`the interactions page changed: no ${a}`); return src.slice(i, j); };
const css = cut('@font-face', ':root{--rw') + cut('.bd{transform-origin', '.gap{') + cut('/* phone layouts', '/* panel */'), mount = cut('const draw = (cls', 'const words = ()');
try {
  cpSync(ix, tmp, { recursive: true });
  writeFileSync(join(tmp, 'page.html'), readFileSync(join(here, 'page.html'), 'utf8').replace('/*IXCSS*/', () => css).replace('/*MOUNT*/', () => mount).replace('/*DEC*/[]', () => JSON.stringify(dec)));
  console.log(execFileSync('node', [join(tmp, 'build.mjs'), kit, out]).toString().trim());
} finally { rmSync(tmp, { recursive: true, force: true }); }
writeFileSync(out, readFileSync(out, 'utf8').replace('/*SHOTS*/{}', () => JSON.stringify(shots)));
