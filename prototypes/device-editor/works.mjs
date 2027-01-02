// A folder outside the repo in which the works section can be built with this tool's lines in it, so nothing of it is changed here. works-now/ is its
// newest code (88f7efa on claude/works-section), which went on after this branch began: take that out once it is the same as ../works-section.
import { execFileSync } from 'node:child_process'; import { mkdtempSync, mkdirSync, symlinkSync, readdirSync, cpSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
export const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '../..');
export const esbuild = (...a) => (process.env.ESBUILD ? execFileSync(process.env.ESBUILD, a, { stdio: 'inherit' }) : execFileSync('npx', ['--yes', 'esbuild@0.25.0', ...a], { stdio: 'inherit' }));
export function box() {
  const at = mkdtempSync(join(tmpdir(), 'device-editor-')), all = join(at, 'prototypes'), works = join(all, 'works-section'); mkdirSync(all); for (const d of ['site', 'scripts', 'docs']) symlinkSync(join(root, d), join(at, d)); for (const d of readdirSync(join(root, 'prototypes'))) if (d !== 'works-section') symlinkSync(join(root, 'prototypes', d), join(all, d));
  cpSync(join(root, 'prototypes/works-section'), works, { recursive: true, filter: (f) => !/\/(page|release|shots|versions|audit)$/.test(f) }); cpSync(join(here, 'works-now'), join(works, 'src'), { recursive: true, force: true }); return { at, works, done: () => rmSync(at, { recursive: true, force: true }) };
}
const req = createRequire(import.meta.url);
export const load = (from, to) => { esbuild(from, '--bundle', '--format=cjs', '--loader:.txt=json', '--log-level=error', '--outfile=' + to); return req(to); };
