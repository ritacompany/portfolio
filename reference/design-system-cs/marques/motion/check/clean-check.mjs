// G5: nothing of hers is in the folder. No images or recordings, no links to her assets, none of her diagram labels
// in our pages, no dash punctuation in prose. Runs a positive control first so an absence means something.
import fs from 'node:fs';
import path from 'node:path';
import { HERE } from './lib.mjs';

const ROOT = path.join(HERE, '..');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(ROOT);
// distinctive labels from her three diagrams and cover (checked against her page while measuring)
const HERS = ['decision map', 'hand-built menu', 'toggle group', 'pull request', 'agents.md', 'repository', 'the screen ships',
  'design system owner', 'contracts and rules', 'the harness', 'triage list', 'replaced by one', 'becomes a component', 'menu button'];
const hit = text => HERS.filter(s => text.toLowerCase().includes(s));
const dash = text => {
  const prose = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').replace(/https?:\/\/\S+/g, '');
  return /[\u2013\u2014]/.test(prose) || /(^|[^-])--([^-]|$)/m.test(prose.split('\n').filter(l => !/^\s*[-|: ]+\s*$/.test(l)).join('\n'));
};
// positive controls
const ok1 = hit('<text>DECISION MAP</text>').length === 1 && dash('a \u2014 b') && dash('a -- b') && !dash('a | --- | b'.replace(/./g, c => c));
if (!ok1) { console.log('control failed: the matchers cannot see what they look for'); console.log('CLEAN_FAILED'); process.exit(1); }

const fails = [];
for (const f of files) {
  const rel = path.relative(ROOT, f);
  if (/\.(png|jpe?g|gif|webp|webm|mp4|mov|avif|svg)$/i.test(f)) fails.push(`${rel}: media file`);
  if (/measured-.*\.json$/.test(f)) continue; // numbers only
  const text = fs.readFileSync(f, 'utf8');
  if (/nayaramarques\.com\/assets/i.test(text)) fails.push(`${rel}: links to her assets`);
  if (rel.startsWith('rebuild')) { const h = hit(text); if (h.length) fails.push(`${rel}: her labels ${h.join(', ')}`); }
  if (/\.(md|html)$/.test(f) && dash(f.endsWith('.html') ? text.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, '') : text)) fails.push(`${rel}: dash punctuation`);
}
// the measurement files hold only numbers, ids and booleans
for (const f of files.filter(f => /measured-.*\.json$/.test(f))) {
  const strings = [...fs.readFileSync(f, 'utf8').matchAll(/"([^"]*)"/g)].map(m => m[1]).filter(s => s.length > 24 && !/^\d|^matrix|^opacity|^\d{4}-|^one sample per/.test(s));
  if (strings.length) fails.push(`${path.relative(ROOT, f)}: long strings ${strings.slice(0, 3).join(' | ')}`);
}
if (fails.length) { console.log(fails.join('\n')); console.log('CLEAN_FAILED'); process.exit(1); }
console.log(`${files.length} files clean (controls passed).`);
console.log('CLEAN_OK');
