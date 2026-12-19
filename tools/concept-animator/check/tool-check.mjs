// Runs the tool-defaults checker on the published single file, with screenshots kept out of the repo.
// The checker lives in the harness repo (ritacompany/claude-harness, skills/tool-defaults/scripts/tool-check.mjs).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';

const here = resolve(new URL('.', import.meta.url).pathname, '..');
const candidates = [
  process.env.TOOL_CHECK,
  '/home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs',
  resolve(here, '../../../claude-harness/skills/tool-defaults/scripts/tool-check.mjs'),
].filter(Boolean);
const checker = candidates.find(existsSync);
if (!checker) { console.log('The tool-defaults checker was not found. Clone ritacompany/claude-harness or set TOOL_CHECK.'); process.exit(3); }
const out = resolve(tmpdir(), 'concept-animator-tool-check');
const r = spawnSync(process.execPath, [checker, resolve(here, 'dist/concept-animator.html'), '--out', out], { encoding: 'utf8' });
process.stdout.write(r.stdout || ''); process.stderr.write(r.stderr || '');
process.exit(r.status == null ? 1 : r.status);
