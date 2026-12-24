// Checks for GATES.md. node check.mjs <pushed|sessions>
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
const what = process.argv[2];
const sh = (c) => execSync(c, { encoding: 'utf8' }).trim();
if (what === 'pushed') {
  const br = sh('git rev-parse --abbrev-ref HEAD');
  sh(`git fetch -q origin ${br}`);
  const bad = ['PLAN.md', 'probe.mjs'].filter((f) => {
    const path = sh('git rev-parse --show-prefix') + f;
    let remote = ''; try { remote = sh(`git show FETCH_HEAD:${path}`); } catch { return true; }
    return remote !== readFileSync(f, 'utf8').trim();
  });
  if (bad.length) { console.log('differs on origin: ' + bad.join(', ')); process.exit(1); }
  console.log('pushed check passed');
} else if (what === 'sessions') {
  if (!existsSync('sessions.json')) { console.log('no sessions.json'); process.exit(1); }
  const s = JSON.parse(readFileSync('sessions.json', 'utf8'));
  const want = ['framer', 'wallofportfolios', 'darkdesign', 'darkfolios', 'semplice'];
  const missing = want.filter((k) => !/^session_\w+/.test(s[k] || ''));
  if (missing.length) { console.log('missing: ' + missing.join(', ')); process.exit(1); }
  console.log('sessions check passed');
} else { console.log('usage: node check.mjs <pushed|sessions>'); process.exit(2); }
