// Bundles one file with everything it needs inside it.
import { execFileSync } from 'node:child_process'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), three = join(here, '../../site/vendor/three-0.170');
export const pack = (from, to) => { const a = [from, '--bundle', '--format=iife', '--charset=utf8', '--legal-comments=inline', '--log-level=error', '--loader:.webp=dataurl', '--loader:.woff2=dataurl', `--alias:three=${three}/three.module.min.js`, `--alias:three/addons=${three}/addons`, `--outfile=${to}`]; execFileSync(process.env.ESBUILD || 'npx', process.env.ESBUILD ? a : ['--yes', 'esbuild@0.25.0', ...a], { stdio: 'inherit' }); };
