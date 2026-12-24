// Passes when the library is committed and the branch on GitHub matches the local commit.
import { execSync } from 'node:child_process';
const sh = (c) => execSync(c, { encoding: 'utf8' }).trim();
const dirty = sh('git status --porcelain inspiration scripts/inspiration');
const branch = sh('git branch --show-current');
const local = sh('git rev-parse HEAD');
const remote = sh(`git ls-remote origin refs/heads/${branch}`).split(/\s/)[0];
if (dirty) { console.log(`uncommitted:\n${dirty}`); process.exit(1); }
if (local !== remote) { console.log(`branch ${branch}: local ${local} remote ${remote || 'missing'}`); process.exit(1); }
console.log(`${branch} at ${local.slice(0, 7)}\nPUSHED OK`);
