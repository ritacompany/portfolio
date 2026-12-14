"""Sort a Chrome bookmarks export into portfolio inspiration classes.
Usage: python3 -I classify.py <bookmarks.html> <out.json>
Classes: site (a real website to pick apart), element (one component, shot or demo),
source (a gallery or library to browse for more), out (not portfolio detail inspiration).
Only site, element and source entries are written out; personal folders never leave the export."""
import re, html, json, sys
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

src = open(sys.argv[1], encoding='utf-8').read()
stack, rows, pending = [], [], None
tok = re.compile(r'<H3[^>]*>(.*?)</H3>|<DL>|</DL>|<A ([^>]*)>(.*?)</A>', re.S | re.I)
for m in tok.finditer(src):
    t = m.group(0).upper()
    if t.startswith('<H3'): pending = html.unescape(m.group(1))
    elif t == '<DL>': stack.append(pending or ''); pending = None
    elif t == '</DL>':
        if stack: stack.pop()
    else:
        href = re.search(r'HREF="([^"]*)"', m.group(2), re.I)
        rows.append({'i': len(rows), 'folder': ' / '.join(s for s in stack if s and s != 'Bookmarks Bar'),
                     'title': html.unescape(m.group(3)).strip(), 'url': html.unescape(href.group(1)) if href else ''})

def r(a, b): return list(range(a, b + 1))
SITE = set([473, 478, 479, 481, 482] + r(484, 489) + r(492, 500) + [502, 503] + r(504, 518)
           + [524, 525, 529, 541, 542, 441, 554, 555, 730, 874, 875, 876]
           + [894, 895, 897, 898, 899, 900, 907, 908, 909, 910, 911, 912, 920] + r(921, 942)
           + [943, 954, 955] + r(1026, 1036) + [1060, 1061, 1063, 1064, 1065, 1066]
           + [1129, 1130, 1131, 1132, 1134, 1137, 1138, 1143, 1144, 1145, 1146, 1466, 1467, 1468])
ELEMENT = set([14, 15, 16, 17, 29, 30, 132] + r(520, 523) + [531, 532, 533] + r(534, 540) + [553, 387]
              + [i for i in r(675, 735) if i not in (686, 730)] + [738, 742, 743, 744, 745, 746, 747, 749, 750]
              + r(751, 776) + r(813, 822) + r(944, 953) + [1025] + r(1044, 1059)
              + [i for i in r(1067, 1127) if i != 1100] + [1128])
SOURCE = set([i for i in r(427, 469) if i != 441]
             + [470, 471, 472, 476, 477, 480, 483, 490, 491, 501, 519, 526, 527, 528, 530] + r(543, 552)
             + r(607, 615) + [641, 646, 649, 655, 658, 659] + [20, 31, 737, 739, 740, 741, 748, 806, 807, 811]
             + [877, 896, 1062, 1100] + r(1459, 1465))
assert not (SITE & ELEMENT or SITE & SOURCE or ELEMENT & SOURCE), 'a bookmark is in two classes'

def norm(u):
    s = urlsplit(u)
    q = [(k, v) for k, v in parse_qsl(s.query) if not re.match(r'(utm_|ref$|via$|aff$|srsltid|rel$|pins_|cjdata)', k)]
    host = s.netloc.lower().removeprefix('www.')
    path = s.path.rstrip('/') or '/'
    return urlunsplit(('https', host, path, urlencode(q), ''))

def project(folder):
    for key, name in [('Projects / Portfolio', 'Portfolio'), ('Brochure website', 'Mondai brochure'),
                      ('Rita / Mondai', 'Mondai'), ('Haven', 'Haven'), ('Shift', 'Shift'),
                      ('Design System CS', 'Design system case study'), ('Framer', 'Framer'),
                      ('Inspiration', 'Inspiration'), ('Archive', 'Archive')]:
        if key in folder: return name
    return 'Toolkit' if 'Designer Toolkit' in folder else 'Loose'

out, seen, counts = [], {}, {'site': 0, 'element': 0, 'source': 0, 'out': 0, 'duplicate': 0}
for row in rows:
    cls = 'site' if row['i'] in SITE else 'element' if row['i'] in ELEMENT else 'source' if row['i'] in SOURCE else 'out'
    if cls == 'out': counts['out'] += 1; continue
    key = norm(row['url'])
    if key in seen:
        counts['duplicate'] += 1
        seen[key]['alsoIn'].append(row['folder']); continue
    rec = {'id': f"b{row['i']}", 'cls': cls, 'title': row['title'], 'url': row['url'], 'folder': row['folder'],
           'project': project(row['folder']), 'alsoIn': []}
    seen[key] = rec; out.append(rec); counts[cls] += 1
json.dump(out, open(sys.argv[2], 'w'), indent=1, ensure_ascii=False)
total = sum(counts.values())
print(' '.join(f'{k}={v}' for k, v in counts.items()), f'total={total}')
print(f'CLASSIFIED {total}/{len(rows)}' if total == len(rows) else f'MISMATCH {total}/{len(rows)}')
