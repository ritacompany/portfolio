// Merge the sorted bookmarks, his notes, element tags, capture facts and site breakdowns into
// inspiration/data.js, which the database page reads (window.INSPO).
// Usage: node build-data.mjs [captureDir]
// Text copied from a site (its title and description) keeps its words; only dash and Oxford comma
// punctuation is changed so the library holds his copy rules everywhere it shows text.
function tidyQuote(t) {
  if (!t) return t;
  return t.replace(/\s*[\u2014\u2013]\s*/g, ', ').replace(/\s+-\s+/g, ', ').replace(/\s*--\s*/g, ', ').replace(/,(\s+(?:and|or)\s)/g, '$1').replace(/,\s*,/g, ',').replace(/^,\s*|,\s*$/g, '').trim();
}
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
const root = new URL('../../', import.meta.url).pathname;
const capDir = process.argv[2] || `${root}inspiration/data/capture`;
const cand = JSON.parse(readFileSync(`${root}inspiration/data/candidates.json`, 'utf8'));
const notes = JSON.parse(readFileSync(`${root}scripts/inspiration/notes.json`, 'utf8'));

export const TYPES = [
  ['nav', 'Navigation'], ['button', 'Buttons and links'], ['hover', 'Hover effects'], ['cursor', 'Cursor'],
  ['scroll', 'Scroll and reveal'], ['textmotion', 'Text motion'], ['type', 'Typography'], ['layout', 'Layout and alignment'],
  ['frame', 'Framing and borders'], ['card', 'Project lists and cards'], ['transition', 'Page transitions and loaders'],
  ['background', 'Backgrounds and texture'], ['image', 'Images and media'], ['footer', 'Footer'], ['colour', 'Colour and mood'],
  ['casestudy', 'Case study structure'],
];
const RULES = [
  ['nav', /\bnav|navigation|menu|notch|header/i], ['button', /button|\bbtn\b|toggle/i],
  ['hover', /hover|magnetic|\blens\b|spotlight|unfocused|image flip|fold|hanging|ripple effect|water ripple|chroma/i],
  ['cursor', /cursor|pointer|trail/i],
  ['scroll', /scroll|parallax|reveal|sticky|stacking|staggered|zoom|marquee|ticker|progress|lenis|horizontal|container scroll/i],
  ['textmotion', /text|letter|scramble|split|decrypt|highlight|underline|word|sentence|shimmer|curved|typing|fluid text|number effect|breathing/i],
  ['type', /typograph|variable font|font/i],
  ['transition', /transition|preloader|loader|loading|skeleton|radial/i],
  ['background', /background|gradient|shader|wave|dither|particle|glow|rays|globe|pattern|mosaic|droplets|orb|liquid bars|ascii|led matrix|blur|neon|metal flow|viscosity|tsunami|smooth shift|bend|gravity|elastic/i],
  ['frame', /border|\bframe\b|lightboard/i],
  ['card', /card|gallery|showcase|slider|carousel|list|accordion|bookshelf|portfolio|canvas|faq|projects/i],
  ['footer', /footer/i], ['image', /image|video|media|mockup|iphone|photo|doodle|icons|3d/i],
  ['layout', /landing|hero|section|grid|bento|page/i],
];
// Read by hand where the title alone sorts it wrong.
const OVERRIDES = { b701: ['hover', 'image'], b725: ['background'], b727: ['type', 'textmotion'], b742: ['scroll'], b743: ['button'],
  b764: ['image'], b816: ['transition', 'image'], b944: ['transition', 'textmotion'], b1025: ['casestudy', 'layout'], b706: ['card', 'scroll'],
  b1117: ['background'], b1084: ['hover', 'textmotion'], b1083: ['hover', 'textmotion'], b1069: ['hover', 'card'], b533: ['layout', 'scroll'],
  b1048: ['layout'], b532: ['layout', 'background'], b29: ['button', 'hover'], b30: ['button', 'hover'] };
function tagsFor(c) {
  if (OVERRIDES[c.id]) return OVERRIDES[c.id];
  const s = `${c.title.replace(/Framer( University| Marketplace| Resource)?|Canvas UI|Community Components|Fancy Components|React Bits Pro|Lightswind UI|Skiper UI|Cult UI|Pixco Articles/g, '')} ${notes[c.id] || ''}`;
  const t = RULES.filter(([, re]) => re.test(s)).map(([k]) => k);
  if (/webinteractions\.gallery.*section/.test(c.url)) t.push('scroll');
  if (/webinteractions\.gallery.*hover/.test(c.url)) t.push('hover');
  if (/dribbble|landingfolio|uplabs/.test(c.url) && !t.length) t.push('layout');
  if (/uiverse\.io/.test(c.url)) t.push('background');
  return [...new Set(t)];
}

const shotsDir = `${root}inspiration/shots`;
const shotFiles = existsSync(shotsDir) ? new Set(readdirSync(shotsDir)) : new Set();
function cleanName(t) {
  let n = t.replace(/&#x27;/g, "'");
  n = n.split(/ \| | · | – | — | - | : /)[0].replace(/:$/, '');
  n = n.replace(/: (Free|Premium) .*$/, '').replace(/ - (Fancy Components|Lightswind UI|Framer Component.*)$/, '').replace(/^React (.*) Component$/, '$1');
  n = n.replace(/ by Framer University$/, '').replace(/ \(copy\)$/, '').replace(/ in Framer$/, '').replace(/ Component for Framer$/, '').replace(/ for Framer$/, '');
  return n.trim();
}
function sourceKind(f) {
  for (const [re, k] of [[/Portfolios/, 'Portfolio galleries'], [/Galleries/, 'Website galleries'], [/Layouts, Grids|Layout Databases|Magazine/, 'Layouts and sections'],
    [/Landing/, 'Landing page galleries'], [/Mobile|Mondai \/ Inspiration/, 'App galleries'], [/Web Animation/, 'Interaction galleries'],
    [/Design Patterns|Style-Specific/, 'Pattern and style galleries'], [/UI Details|Component|Framer|Buttons/, 'Component libraries']]) if (re.test(f)) return k;
  return 'Other places to look';
}
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const items = cand.map((c) => {
  const it = { id: c.id, cls: c.cls, title: c.title, name: cleanName(c.title), host: host(c.url), url: c.url, folder: c.folder, project: c.project, alsoIn: c.alsoIn };
  if (notes[c.id]) { it.note = notes[c.id]; it.name = it.host; }
  if (c.cls === 'source') it.kind = sourceKind(c.folder);
  const fp = `${capDir}/facts/${c.id}.json`;
  if (existsSync(fp)) {
    const f = JSON.parse(readFileSync(fp, 'utf8'));
    it.captured = !f.error; if (f.error) it.unreachable = /TUNNEL|NAME_NOT_RESOLVED|CONNECTION/.test(f.error) ? 'the address no longer answers' : /Timeout|timed out/i.test(f.error) ? 'it took too long to load' : 'it failed to load';
    if (f.facts) { it.pageTitle = tidyQuote(f.facts.title); it.description = tidyQuote(f.facts.description); }
    // a page that answered with an error or a bot wall has no screen worth showing
    if ((f.status && f.status >= 400) || /you have been blocked|just a moment|attention required|access denied|page not found|security checkpoint|verify you are human|upstream request failed|proxy only accepts/i.test(`${f.facts?.title || ''} ${f.facts?.h1 || ''}`)) { it.captured = false; it.unreachable = it.unreachable || `the site answered with ${f.status >= 400 ? 'error ' + f.status : 'a bot check'}`; it.noShots = true; }
    if (f.facts && c.cls === 'site') it.facts = f.facts;
    it.hovers = (f.hovers || []).filter((h) => !h.error && shotFiles.has(`${c.id}-hov-${h.kind}-a.webp`));
  }
  it.shots = it.noShots ? [] : ['top', 's1', 's2', 'end', 'm'].filter((s) => shotFiles.has(`${c.id}-${s}.webp`));
  if (it.noShots) { it.hovers = []; delete it.noShots; }
  const bp = `${root}inspiration/data/breakdowns/${c.id}.json`;
  if (existsSync(bp)) { const b = JSON.parse(readFileSync(bp, 'utf8')); it.summary = b.summary; it.elements = b.elements || []; if (b.blocked) { it.blocked = b.blocked; it.shots = []; it.hovers = []; it.unreachable = it.unreachable || 'the page loaded but showed nothing to pick apart'; } }
  if (c.cls === 'element') it.tags = tagsFor(c);
  if (c.cls === 'site') it.tags = [...new Set((it.elements || []).map((e) => e.type))];
  return it;
});
const data = { built: new Date().toISOString().slice(0, 10), types: TYPES, items };
writeFileSync(`${root}inspiration/data.js`, `window.INSPO = ${JSON.stringify(data)};\n`);
const n = (k) => items.filter((i) => i.cls === k).length;
console.log(`data.js: ${items.length} items (${n('site')} sites, ${n('element')} elements, ${n('source')} sources), ${items.filter((i) => i.note).length} with his notes`);
