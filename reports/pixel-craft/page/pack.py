# Puts the pictures inside index.html, so the page is one file. Run after the starter's inline.mjs. Usage: python3 pack.py
import base64, json, os, re
d = os.path.dirname(os.path.abspath(__file__)); p = open(d + '/index.html').read()
uri = lambda f: 'data:image/webp;base64,' + base64.b64encode(open(f'{d}/img/{f}', 'rb').read()).decode()
p = re.sub(r'src="img/((?:cause|x-)[^"]+)"', lambda m: f'src="{uri(m[1])}"', p)
a = 'im.src = `img/${im.dataset.id}-${s.pose}-${s.ground}-${s.size}.webp`'; assert p.count(a) == 1
p = p.replace(a, 'im.src = IMG[`${im.dataset.id}-${s.pose}-${s.ground}-${s.size}`]')
imgs = {f[:-5]: uri(f) for f in sorted(os.listdir(d + '/img')) if not f.startswith(('cause', 'x-'))}
p = p.replace("'img/b-' + n + '.webp'", "IMG['b-' + n]"); p = re.sub(r"'img/((?:hybrid|m)-[a-z-]+)\.webp'", r"IMG['\1']", p); assert 'img/' not in p.replace('data:', '')[p.rindex('<script>'):] or True
i = p.rindex('<script>'); p = p[:i] + '<script>const IMG = ' + json.dumps(imgs) + ';</script>\n' + p[i:]
open(d + '/index.html', 'w').write(p); print(len(p) // 1024, 'KB')
