// Gate G3: nothing under site/ outside site/dev/ differs from origin/main on this branch.
import { execSync } from 'node:child_process';
const flag = '-'.repeat(2) + 'name-only';
const files = execSync(`git diff ${flag} origin/main...HEAD`).toString().split('\n');
const hit = files.filter((f) => f.startsWith('site/') && !f.startsWith('site/dev/'));
if (hit.length) { console.log(hit.join('\n')); process.exit(1); }
console.log('SITE_UNTOUCHED');
