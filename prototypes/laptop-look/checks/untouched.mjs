// This branch only adds prototypes/laptop-look. Nothing under site/ and none of the other tools is changed.
import { execSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../../..', import.meta.url)), start = 'f883ba6', out = execSync(`git diff --name-only ${start}; git ls-files -o --exclude-standard`, { cwd }).toString().trim().split('\n').filter((f) => f && !f.startsWith('prototypes/laptop-look/'));
if (out.length) { console.log('changed outside the folder:', out.join(' ')); process.exit(1); } console.log('untouched passed');
