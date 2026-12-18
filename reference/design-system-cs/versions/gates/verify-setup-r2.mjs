// Verifies set up for AI round 2 on disk: copy check passes, 40px headlines at three lines, no "check" word in the copy.
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'; import os from 'node:os'; import path from 'node:path';
const dir = 'reference/design-system-cs/design-canvas/project'; const bad = []; const all = [];
for (const v of ['a', 'b', 'c']) {
  const html = fs.readFileSync(`${dir}/setup-${v}.dc.html`, 'utf8').replace(/<(script|helmet)[\s\S]*?<\/\1>/g, '');
  for (const m of html.matchAll(/<(p|h2|h3)\b([^>]*)>([^<]+)<\/\1>/g)) {
    const t = m[3].trim(); all.push(t);
    if (/font-size: 40px/.test(m[2])) { const w = Number((m[2].match(/max-width: (\d+)px/) || [])[1]) || 800; const l = Math.ceil(t.length * 16.8 / w); if (l !== 3) bad.push(`${v} headline ${l} lines`); }
    if (/\bchecks?\b/i.test(t)) bad.push(`${v} uses "check": ${t.slice(0, 40)}`);
  }
}
const tmp = path.join(os.tmpdir(), 'setup-r2.txt'); fs.writeFileSync(tmp, all.join('\n') + '\n');
const r = spawnSync('node', ['reference/cs2/check-copy.mjs', tmp, '--fragments'], { encoding: 'utf8' });
if (!/CS2COPY_PASS/.test(r.stdout)) bad.push('copy check: ' + r.stdout.trim());
if (!/## Round 2 \(18 Dec\)/.test(fs.readFileSync('reference/design-system-cs/versions/set-up-for-ai.md', 'utf8'))) bad.push('versions file has no round 2');
console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'SETUP_R2_OK');
process.exit(bad.length ? 1 : 0);
