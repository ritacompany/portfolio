// Was the block's brief written before its versions? Used by case-study-canvas-guard.mjs (fixes/2027-01-01-section-brief.md).
// The brief sits in reference/<case study>/versions/<block>.md under `## Brief: <Block>`, with the four lines below filled in.
// "What he wants" has to quote him, and the quote has to be in the word record or in this chat, so a brief can't be made up
// to pass. Where the repo keeps no word record at all, a quote is enough: there is nothing to hold it against.
import fs from 'node:fs';
import path from 'node:path';

const LINES = ['What he wants', 'A stranger can say', 'Already turned down', 'Read for the sound'];
const flat = (s) => (s.replace(/[‘’]/g, "'").toLowerCase().match(/[a-z0-9']+/g) || []).join(' ');
// Where his words are kept: the word log, a case study's asks/source and message index, and the leadership one's own evidence files.
function record(project, cs) {
  const out = [], add = (d, re) => { if (fs.existsSync(d)) for (const x of fs.readdirSync(d)) if (re.test(x)) out.push(fs.readFileSync(path.join(d, x), 'utf8').replace(/\\n/g, ' ')); };
  const ref = path.join(project, 'reference', cs);
  add(path.join(project, '.claude/harness/words'), /\.md$/); add(path.join(ref, 'asks/source'), /\.md$/); add(path.join(ref, 'handoff-pickup'), /^MESSAGE-INDEX\.json$/); add(ref, /(VERBATIM|WHATS-BROKEN).*\.md$/);
  return flat(out.join(' '));
}
export function briefCheck(project, block, chat = '') {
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
      const quotes = [...said[LINES[0]].matchAll(/["“]([^"”]+)["”]/g)].map((m) => flat(m[1])).filter((q) => q.split(' ').length >= 4), log = record(project, cs), his = `${log} ${flat(chat)}`;
      if (!quotes.some((q) => !log || his.includes(q))) return `the brief in ${cs}/versions/${f} does not quote anything he said about this section that is in the word record or this chat. ${how}`;
      return null;
    }
  }
  return `no brief for "${block}" (## Brief: ${block}, in reference/<case study>/versions/). ${how}`;
}
