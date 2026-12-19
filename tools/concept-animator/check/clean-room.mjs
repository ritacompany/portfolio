// G8: nothing of the reference page is in this folder: no images or recordings, no links to her site or assets,
// and none of her page's own identifiers or diagram words. The patterns are kept encoded so this file does not
// carry them either. A positive control proves the scan can fail.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, extname, relative } from 'node:path';

const root = resolve(new URL('.', import.meta.url).pathname, '..');
const enc = ['bmF5YXJh', 'bWFycXVlcw==', 'Y292ZXJfXw==', 'bWFrZUJhcg==', 'ZHMtY292ZXI=', 'QUdFTlRTLm1kIHNheXM=', 'Q29udHJhY3RzIGFuZCBydWxlcw==', 'U2hpcHMsIGFuZCBuZXcgcGFydHM=', 'YmFyX19maWxs', 'Y2FzZS1kZXNpZ24tc3lzdGVt'];
const bad = enc.map((b) => Buffer.from(b, 'base64').toString('utf8').toLowerCase());
const media = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.mp4', '.webm', '.mov', '.avif']);
const problems = [];
const scan = (text) => bad.filter((w) => text.toLowerCase().includes(w));

// positive control: the scanner must catch a planted word
if (!scan('x ' + bad[0] + ' x').length) problems.push('the scanner failed its positive control');

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (name === 'node_modules' || name === '.git') continue;
    const st = statSync(p);
    if (st.isDirectory()) { walk(p); continue; }
    const rel = relative(root, p);
    if (media.has(extname(name).toLowerCase())) problems.push(`${rel}: image or recording in the folder`);
    if (/\.(woff2?|otf|ttf)$/.test(name)) continue;
    const hit = scan(readFileSync(p, 'utf8'));
    if (hit.length) problems.push(`${rel}: carries a word from the reference page (${hit.length})`);
  }
}
walk(root);
if (problems.length) { console.log(problems.join('\n')); console.log(`clean-room failed: ${problems.length}`); process.exit(1); }
console.log('clean-room passed');
