// Builds page/ : the turning viewer plus its pictures. Usage: node build.mjs <folder of rendered angles> [python with pillow]
import { execFileSync as run } from 'node:child_process'; import { existsSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), kit = ['../../../ritacompany/claude-harness', '../../../claude-harness'].map((p) => join(here, p, 'skills/tool-defaults/starter')).find(existsSync);
run('node', [join(kit, 'inline.mjs'), join(here, 'src/page.html'), join(here, 'page/index.html')], { stdio: 'inherit' });
if (process.argv[2]) run(process.argv[3] || 'python3', ['-c', `import sys,glob,os
from PIL import Image
os.makedirs(sys.argv[2],exist_ok=True)
for f in sorted(glob.glob(sys.argv[1]+'/*-[0-9][0-9].png')): Image.open(f).convert('RGB').save(os.path.join(sys.argv[2],os.path.basename(f)[:-3]+'webp'),quality=88,method=6)`, process.argv[2], join(here, 'page/turn')], { stdio: 'inherit' });
