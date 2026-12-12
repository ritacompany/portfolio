// Fails when this branch changed anything under the paths another session owns.
import { execFileSync } from 'node:child_process';
const out = execFileSync('git', ['diff', '--name-only', 'origin/main', '--', 'site/dev/work-grid', 'reports/work-grid-2026-12'], { encoding: 'utf8' })
  + execFileSync('git', ['status', '--porcelain', '--', 'site/dev/work-grid', 'reports/work-grid-2026-12'], { encoding: 'utf8' });
console.log(out.trim() ? `UNTOUCHED_FAIL\n${out}` : 'UNTOUCHED_OK');
process.exit(out.trim() ? 1 : 0);
