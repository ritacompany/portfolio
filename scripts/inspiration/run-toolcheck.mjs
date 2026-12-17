// Inlines the library (starter kit, data, fonts) and runs the tool-defaults checker on that one file,
// with its screenshots kept out of the repo. Usage: node run-toolcheck.mjs inspiration/index.html
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { copyFileSync, symlinkSync, existsSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
const kit = process.env.TOOL_KIT || '/home/user/ritacompany/claude-harness/skills/tool-defaults';
const src = resolve(process.argv[2] || 'inspiration/index.html');
const out = `${dirname(src)}/.toolcheck.html`;
const a = spawnSync('node', [`${kit}/starter/inline.mjs`, src, out], { stdio: 'inherit' });
if (a.status) process.exit(a.status);
const r = spawnSync('node', [`${kit}/scripts/tool-check.mjs`, out, '--out', `${tmpdir()}/inspiration-toolcheck`], { stdio: 'inherit' });
rmSync(out, { force: true });
process.exit(r.status ?? 1);
