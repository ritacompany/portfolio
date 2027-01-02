// Writes the copy the readers get, from copy.json. Usage: node readers.mjs RUN_DIR
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const here = path.dirname(new URL(import.meta.url).pathname), dir = process.argv[2], c = JSON.parse(fs.readFileSync(path.join(here, 'copy.json'), 'utf8'));
export const lines = (v) => v.passages.flatMap((x) => [x.eyebrow, x.h40, x.h24, ...(x.body || []), ...['steps', 'cards', 'groups', 'pair'].flatMap((k) => (x[k] || []).flatMap((s) => [s.t, s.b])), ]).filter(Boolean);
if (dir && process.argv[1].endsWith("readers.mjs")) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'copy.txt'), Object.entries(c).map(([k, v]) => `=== ${k}\n` + lines(v).join('\n')).join('\n\n') + '\n');
  execFileSync('python3', ['-I', path.join(here, '../../../../cs2/reader-check/number.py'), path.join(dir, 'copy.txt'), path.join(dir, 'copy_num.txt')]);
  fs.copyFileSync(path.join(here, '../../../reader-check/harness-r8/known.md'), path.join(dir, 'known.md')); }
