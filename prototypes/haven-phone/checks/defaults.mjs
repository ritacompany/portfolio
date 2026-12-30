// The checker of the tool-defaults skill, in the works section's copy: that one leaves the 3D out and waits longer for a click, because
// without a graphics card a click takes seconds and the original then reports a side panel that does fold. checks/tool.cjs folds both for real.
import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const L = createRequire(import.meta.url)('./lib.cjs'), at = (f) => fileURLToPath(new URL(f, import.meta.url)), s = await L.serveDir(L.dir);
spawn('node', [at('../../works-section/checks/tool-check.mjs'), s.url + 'index.html', '--out', at('../tool-check-shots')], { stdio: 'inherit' }).on('exit', (c) => process.exit(c));
