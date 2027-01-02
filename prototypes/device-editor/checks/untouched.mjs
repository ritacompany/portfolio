// This branch only adds prototypes/device-editor. Nothing under site/ and none of the other tools is changed.
import { execSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../../..', import.meta.url)), out = execSync('git diff --name-only 037fa18; git ls-files -o --exclude-standard', { cwd }).toString().trim().split('\n').filter((f) => f && !f.startsWith('prototypes/device-editor/'));
if (out.length) { console.log('changed outside the folder:', out.join(' ')); process.exit(1); } console.log('untouched passed');
