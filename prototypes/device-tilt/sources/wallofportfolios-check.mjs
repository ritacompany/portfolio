#!/usr/bin/env node
// Checks for the Wall of Portfolios source. Usage: node wallofportfolios-check.mjs <tags|probe|record|pushed>
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const here = new URL('.', import.meta.url).pathname;
const read = (f) => readFileSync(here + f, 'utf8');
const sites = read('found/wallofportfolios-sites.tsv').trim().split('\n').map((l) => l.split('\t'));
const fail = (m) => { console.log('FAIL: ' + m); process.exit(1); };
const what = process.argv[2];

if (what === 'tags') {
  // Re-walk every tag page live and compare with the recorded list.
  const live = new Set();
  for (const tag of ['3D', 'Spline', 'Three.js']) {
    let prev = '';
    for (let n = 1; n < 30; n++) {
      const html = await (await fetch(`https://www.wallofportfolios.in/search/skill/${tag}/?page=${n}`)).text();
      const slugs = [...new Set(html.match(/\/portfolios\/[a-z0-9-]+\//g) || [])].sort();
      if (!slugs.length || slugs.join() === prev) { console.log(`${tag}: ${n - 1} pages`); break; }
      prev = slugs.join(); slugs.forEach((s) => live.add(s));
    }
  }
  const rec = new Set(sites.map((r) => r[0]));
  const missing = [...live].filter((s) => !rec.has(s));
  if (live.size < 50) fail(`only ${live.size} designers found live, expected about 90`);
  if (missing.length) fail('not recorded: ' + missing.join(' '));
  console.log(`${live.size} live designers, all recorded`); console.log('tags check passed');
} else if (what === 'probe') {
  const probes = read('found/wallofportfolios-probe.jsonl').trim().split('\n').map(JSON.parse);
  const byUrl = new Map(probes.map((p) => [p.url, p]));
  const noUrl = sites.filter((r) => !/^https?:\/\//.test(r[2] || ''));
  if (noUrl.length) fail('no site link: ' + noUrl.map((r) => r[0]).join(' '));
  const noProbe = sites.filter((r) => !byUrl.has(r[2]));
  if (noProbe.length) fail('not probed: ' + noProbe.map((r) => r[2]).join(' '));
  console.log(`${sites.length} sites with links, all probed`); console.log('probe check passed');
} else if (what === 'record') {
  // Every 3d, maybe or unreachable site must have a row in found/wallofportfolios.md with a verdict.
  const probes = read('found/wallofportfolios-probe.jsonl').trim().split('\n').map(JSON.parse);
  const md = read('found/wallofportfolios.md');
  const host = (u) => new URL(u).hostname.replace(/^www\./, '');
  const need = probes.filter((p) => p.verdict !== 'flat');
  const rows = md.split('\n').filter((l) => l.startsWith('|'));
  const bad = [];
  for (const p of need) {
    const row = rows.find((l) => l.includes(host(p.url)));
    if (!row) { bad.push('no row: ' + host(p.url)); continue; }
    if (!/\b(match|near miss|no 3d in cards|unreachable)\b/i.test(row)) bad.push('no verdict: ' + host(p.url));
    if (/\bmatch\b/i.test(row) && !/\b(yes|no|waiting)\b/i.test(row.split('|').slice(-2).join('|'))) bad.push('match without his answer or waiting: ' + host(p.url));
  }
  if (bad.length) fail(bad.join('; '));
  console.log(`${need.length} flagged sites, all recorded with a verdict`); console.log('record check passed');
} else if (what === 'pushed') {
  execSync('git fetch -q origin', { cwd: here });
  const branch = execSync('git rev-parse --abbrev-ref HEAD', { cwd: here }).toString().trim();
  const diff = execSync(`git diff --name-only origin/${branch} -- found/ wallofportfolios-check.mjs`, { cwd: here }).toString().trim();
  const untracked = execSync('git ls-files --others --exclude-standard -- found/', { cwd: here }).toString().trim();
  if (diff || untracked) fail('not pushed: ' + (diff + ' ' + untracked).trim());
  console.log('pushed check passed');
} else fail('usage: tags|probe|record|pushed');
