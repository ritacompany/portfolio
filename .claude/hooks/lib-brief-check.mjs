// Was the block's brief written before its versions? Used by case-study-canvas-guard.mjs (fixes/2027-01-01-section-brief.md).
// The brief sits in reference/<case study>/versions/<block>.md under `## Brief: <Block>`, with the four lines below filled in.
// "What he wants" has to quote him, and the quote has to be in the word record, so a brief can't be made up to pass.
import fs from 'node:fs';
import path from 'node:path';
import { flat, record } from './lib-reader-check.mjs';

const LINES = ['What he wants', 'A stranger can say', 'Already turned down', 'Read for the sound'];
// A case study from before the word log keeps his words in files of its own, such as the leadership one's verbatim evidence.
const notes = (dir) => ' ' + fs.readdirSync(dir).filter((x) => /(VERBATIM|WHATS-BROKEN).*\.md$/.test(x)).map((x) => flat(fs.readFileSync(path.join(dir, x), 'utf8'))).join(' ');
export function briefCheck(project, block) {
  const ref = path.join(project, 'reference'), how = `Step 3 of the case-study-canvas skill says how to write it. If he hasn't talked about this section, ask him what it's for first.`;
  for (const cs of fs.existsSync(ref) ? fs.readdirSync(ref) : []) {
    const dir = path.join(ref, cs, 'versions');
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
      const part = fs.readFileSync(path.join(dir, f), 'utf8').split(/^(?=#{1,2} )/m).find((s) => flat(s.split('\n')[0].replace(/^#+ /, '')) === flat(`Brief ${block}`));
      if (!part) continue;
      const said = Object.fromEntries(LINES.map((k) => [k, (part.match(new RegExp(`^- \\**${k}:?\\**:?[ \\t]*(.*(?:\\n(?!- |#).*)*)`, 'mi')) || [])[1] || '']));
      const empty = LINES.filter((k) => flat(said[k]).split(' ').length < 3);
      if (empty.length) return `the brief in ${cs}/versions/${f} has nothing under: ${empty.join(', ')}. ${how}`;
      const quotes = [...said[LINES[0]].matchAll(/["“]([^"”]+)["”]/g)].map((m) => flat(m[1])).filter((q) => q.split(' ').length >= 4), his = record(project, cs) + notes(path.join(ref, cs));
      if (!quotes.some((q) => his.includes(q))) return `the brief in ${cs}/versions/${f} does not quote anything he said about this section that is in the word record. ${how}`;
      return null;
    }
  }
  return `no brief for "${block}" (## Brief: ${block}, in reference/<case study>/versions/). ${how}`;
}
