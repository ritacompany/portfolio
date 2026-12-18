import json
R='/home/user/portfolio/reference/design-system-cs/visual-library'
L=json.load(open(R+'/library.json'));M=json.load(open('mapping.json'))
import sys
LINK=sys.argv[1] if len(sys.argv)>1 else 'pending'
P={p['id']:p for p in L['pages']};CAT=dict(L['cats'])
def name(pid):
    p=P[pid];a=p['author'];return (a if a!='not stated' else pid.capitalize())+', '+p['title']
def vis(pid,f): return next(v for v in P[pid]['visuals'] if v['file']==f)
o=[]
o.append('# CS3 visual library\n')
o.append(f'Browsable page (private): {LINK}\n')
o.append('''18 Dec 2026. Research for the image slots on the CS3 canvas. It answers their note of 18 Dec: a library of how strong design system case studies show things, grouped so each slot can be picked from real precedent. No case study copy is drafted here and the canvas is untouched.

## How this was made, and what to trust

- Two image studies are merged here. The 18 Dec set: 29 pages opened live in a browser (Chromium through Playwright), every existing reference with a usable page plus Linear, Stripe and a few new portfolio pages; 25 kept. The 25 Nov set: the twenty pages of the November visual study (`research/examples/IMAGE-LIBRARY.md` and `VISUAL-EXAMPLES.md` on branch `claude/design-system-cs-images`, private archive https://claude.ai/artifact/54w7Qi9WrT6CzWdshc9a6T), 271 images, merged on 18 Dec after Chadwick asked whether the earlier references were in. Where both sets cover a page (Wise, Musterhall, JPMorgan Chase, Anorbank) the images sit under one study.
- Four categories were added for annotated visuals (a rule with its caption, value to role token chains, name anatomy, components with their parts labelled), because those are the ones that explain a system best. Every image is also flagged annotated or not, and the page can filter to annotated only.
- What each 18 Dec image shows was written by looking at the screenshot. Five Sonnet agents did most pages and I did eleven; I spot checked about 30 of theirs against the images and found them accurate. The 25 Nov descriptions are that session's, also written from the images; on 18 Dec I looked at the 194 annotated ones as thumbnails and nine at full size.
- 25 Nov images carry the November session's device names as their composition. They were not rated one by one: they count as solid (2), and the 19 I checked at full size and would pick are rated strong (3).
- The rating is judgment: 3 is a strong, reusable way to show a design system, 2 is solid, 1 weak, 0 decorative or broken. Only 2 and 3 are in the category lists; every visual is in the per study record at the end.
- The mapping to CS3 sections is my recommendation (inference), checked against `asks/APPROVED.md` A4 and `versions/the-system-i-designed.md`. No Mondai product facts were used beyond what those two files say.
- Screenshots are not in this repo: it is public and they are other people's work. They live only in the private library page; the path given for each entry is its path inside that page.
- Videos and gifs were captured as a single frame; where motion matters it says so.

## The case studies

| Study | Kind | Visuals | Strong | What it does visually |
|---|---|---|---|---|
''')
for p in sorted(L['pages'],key=lambda p:-sum(v['worth']==3 for v in p['visuals'])):
    o.append(f"| [{name(p['id'])}]({p['url']}) | {p['kind']} | {len(p['visuals'])} | {sum(v['worth']==3 for v in p['visuals'])} | {p['visual_strength']} |\n")
o.append('\n## Mapping to the CS3 sections, in the current order\n\nOrder from A4, 18 Dec: hero, the system I designed, setting it up for AI to build from, how it holds my standard, the system at work, what\'s still open, next case study.\n')
for s in M:
    o.append(f"\n### {s['section']}\n\nSlot: {s['slot']}\n")
    if s.get('cats'): o.append('\nCategories: '+', '.join(CAT[c] for c in s['cats'])+'.\n')
    for pid,f,why in s['picks']:
        v=vis(pid,f);o.append(f"\n- **{name(pid)}, {f}.** {v['shows']}. {why} [Page]({P[pid]['url']}). Image in page: `{v['img']}`\n")
    if s.get('also'): o.append('\nAlso worth a look: '+'; '.join(s['also'])+'.\n')
    if s.get('note'): o.append('\n'+s['note']+'\n')
o.append('\n## The library, by category\n\nEach entry: study, what the image shows, composition, where it sits in that story (18 Dec set only), whether it is annotated, rating, link and the path of the image in the private page. Entries listed under a second category are marked "also".\n')
for c,label in L['cats']:
    rows=[]
    for p in L['pages']:
        for v in p['visuals']:
            if v['worth']>=2 and (v['category']==c or v.get('also')==c): rows.append((p,v,v['category']!=c))
    rows.sort(key=lambda r:(r[2],-r[1]['worth']))
    o.append(f"\n### {label} ({len(rows)})\n\n")
    if c=='starting-point':
        o.append('No page in the set shows the material a system started from as its own image. The nearest are the before halves of before and after pairs (see that category) and brand colours shown as a compact tile (Wise 07 and 08 under colour ranges). This is a gap CS3 would fill, not copy.\n')
        continue
    for p,v,al in rows:
        src=f" Image: {v['src']}" if v.get('src') else ''
        o.append(f"- {'(also) ' if al else ''}**{name(p['id'])}**, {v['file']}: {v['shows']}. {v['composition'].capitalize()}{', '+v['story_position'] if v['story_position'] else ''}{', annotated' if v.get('annotated') else ''}, rated {v['worth']}. [Page]({p['url']}).{src} Image in page: `{v['img']}`\n")
o.append('\n## Per study record: every visual\n')
for p in L['pages']:
    o.append(f"\n### {name(p['id'])}\n\n{p['url']}. {p['kind'].capitalize()}. {p['story']}\n\n")
    for v in p['visuals']:
        n=f" Note: {v['note']}" if v.get('note') else ''
        o.append(f"- {v['file']} ({v['worth']}{', '+v.get('from_set') if v.get('from_set') else ''}) {v['shows']}. {v['composition'].capitalize()}; under \"{v['section'] or 'no heading'}\"; {v['story_position'] or 'position not recorded'}; {CAT.get(v['category'],v['category'])}.{n}\n")
o.append('\n## Opened and dropped\n\n')
for k,why in L['dropped'].items(): o.append(f"- {k}: {why}.\n")
open(R+'/LIBRARY.md','w').write(''.join(o))
print(len(''.join(o)))
