import { execFileSync } from 'node:child_process';
const g = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
const top = g('rev-parse', '--show-toplevel'), changed = g('-C', top, 'diff', '--name-only', 'origin/main...HEAD', '--', 'site'), local = g('-C', top, 'status', '--porcelain', '--', 'site');
if (changed || local) { console.log('changed under site/:', changed, local); process.exit(1); } console.log('SITE_UNTOUCHED');
