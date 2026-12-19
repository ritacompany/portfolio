// Gate helper for reports/home-current-version/GATES.md. Prints one PASS or FAIL line per question.
//   node scripts/perf/gate.cjs speed     every Lenis on the site keeps Haven's scroll speed (lerp 0.1, wheel 1)
//   node scripts/perf/gate.cjs same      the scroll linked motion draws the same at every sampled spot as before
//   node scripts/perf/gate.cjs perf      the measured scroll meets the limits below
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../..'), dir = path.join(root, 'reports/home-current-version');
const run = (m) => execFileSync('node', [path.join(__dirname, 'scroll-check.cjs'), m], { encoding: 'utf8', timeout: 400000 }).trim().split('\n').map((l) => JSON.parse(l));
const mode = process.argv[2];
if (mode === 'speed') {
  const files = execFileSync('grep', ['-rl', 'new window.Lenis(', path.join(root, 'site')], { encoding: 'utf8' }).trim().split('\n');
  const bad = [];
  for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/new window\.Lenis\(([^)]*)\)/g)) if (!/lerp:\s*0\.1\b/.test(m[1]) || !/wheelMultiplier:\s*1\b/.test(m[1])) bad.push(f);
  console.log(bad.length || files.length < 3 ? `SPEED FAIL ${files.length} files, off: ${bad.join(' ')}` : `SPEED PASS ${files.length} Lenis setups at lerp 0.1, wheel 1`);
} else if (mode === 'same') {
  const before = fs.readFileSync(path.join(dir, 'sample-before.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const after = run('sample');
  fs.writeFileSync(path.join(dir, 'sample-after.jsonl'), after.map((x) => JSON.stringify(x)).join('\n') + '\n');
  const diffs = [];
  before.forEach((b, i) => b.spots.forEach((s, j) => { if (JSON.stringify(s) !== JSON.stringify(after[i].spots[j])) diffs.push(`${b.page} ${JSON.stringify(s)} -> ${JSON.stringify(after[i].spots[j])}`); }));
  const n = before.reduce((a, b) => a + b.spots.length, 0);
  console.log(diffs.length ? `SAME FAIL\n${diffs.join('\n')}` : `SAME PASS ${n} spots identical`);
} else if (mode === 'perf') {
  const r = run('measure');
  fs.writeFileSync(path.join(dir, 'measure-after.jsonl'), r.map((x) => JSON.stringify(x)).join('\n') + '\n');
  const by = Object.fromEntries(r.map((x) => [x.page, x]));
  const fails = [];
  const want = (ok, msg) => { if (!ok) fails.push(msg); };
  for (const x of r) { want(x.reachedBottom, `${x.page} did not reach the bottom`); want(!x.errors.length, `${x.page} errors ${x.errors.join('; ')}`); want(x.hitTestsPerFrame <= 0.25, `${x.page} hit tests per frame ${x.hitTestsPerFrame}`); }
  want(by['/'].p95 <= 17 && by['/'].slowFrames === 0, `home p95 ${by['/'].p95} slow ${by['/'].slowFrames}`);
  want(by['/mondai/framework/'].p95 <= 17, `framework p95 ${by['/mondai/framework/'].p95}`);
  want(by['/mondai/framework/'].layoutsPerFrame <= 0.6, `framework layouts per frame ${by['/mondai/framework/'].layoutsPerFrame}`);
  want(by['/'].boxReadsPerFrame <= 0.1, `home box reads per frame ${by['/'].boxReadsPerFrame}`);
  console.log(fails.length ? `PERF FAIL\n${fails.join('\n')}` : `PERF PASS ${r.map((x) => `${x.page} p95 ${x.p95} layouts/f ${x.layoutsPerFrame} box reads/f ${x.boxReadsPerFrame} hits/f ${x.hitTestsPerFrame}`).join(', ')}`);
}
