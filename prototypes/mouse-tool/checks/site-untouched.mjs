// Nothing under site/ or the laptop designer changed since this branch began, committed or not.
import { execSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../../..', import.meta.url)), start = '3ceb2c6', sh = (c) => execSync(c, { cwd }).toString().trim(), dirs = '-- site prototypes/laptop-designer', out = sh(`git diff --name-only ${start} ${dirs}; git status --porcelain ${dirs}`), other = sh(`git diff --name-only ${start}; git ls-files -o --exclude-standard`).split('\n').filter((f) => f && !/^(prototypes\/mouse-tool|docs\/motion\/mouse-tool)\//.test(f));
if (out || other.length) { console.log('changed outside the folder:', out, other.join(' ')); process.exit(1); } console.log('site untouched passed');
