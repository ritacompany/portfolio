# Regenerates semplice.md from semplice/grid.json. Run: python3 semplice-render.py
import json, os
here = os.path.dirname(os.path.abspath(__file__))
g = json.load(open(os.path.join(here, 'semplice/grid.json')))
n = lambda u: u.split('//', 1)[1].removeprefix('www.').rstrip('/')
out = ['# Semplice showcase', '',
 'Source: semplice.com/showcase, grid looked at by eye (PLAN.md section 5). The showcase loads 18 sites, then 16 per "Show more" (the plan estimated 36 and 32).',
 'Each showcase card shows a site\'s featured image, not its work grid, so a card that showed a 3D object or render got its site opened to see the real work cards.',
 'Live 3D (canvas) was not found on any opened site; every candidate is rendered.', '',
 f"Grid: {len(g['loads'])} screenshots, {g['loads'][-1]['cards']} cards. Stop: {g['stop'] or 'not yet'}.", '', g.get('note', ''), '',
 '## Candidates', '', '| Site | Card shot | What it is | Fits the sharpened filter | His answer |', '|---|---|---|---|---|']
notes = {o['url']: o['note'] for o in g['opened']}
for c in g['candidates']:
    out.append(f"| {n(c['url'])} | semplice/{c['shot']} | {notes.get(c['url'], '')} | {'yes' if c.get('fits', True) else 'no'} | {c['answer']} |")
for title, v in [('Near misses', 'near miss'), ('Opened, not a match', 'no'), ('Could not open (site refused the headless browser)', 'blocked')]:
    rows = [o for o in g['opened'] if o['verdict'] == v]
    out += ['', f'## {title}', '']
    out += [f"- {n(o['url'])}: {o['note']}" for o in rows] or ['- none']
out += ['', '## Loads', '', '| Load | Cards so far | Flagged by eye |', '|---|---|---|']
out += [f"| {l['n']} | {l['cards']} | {', '.join(n(u) for u in l['flagged']) or 'none'} |" for l in g['loads']]
open(os.path.join(here, 'semplice.md'), 'w').write('\n'.join(out) + '\n')
