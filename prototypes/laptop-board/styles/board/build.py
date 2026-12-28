# Makes page/index.html, one file with the pictures inside. Usage: python3 build.py   (needs the claude-harness starter)
import base64, glob, os, re, subprocess, io
from PIL import Image
d = os.path.dirname(os.path.abspath(__file__)); kit = next(p for p in (d + '/../../../ritacompany/claude-harness', d + '/../../../claude-harness') if os.path.exists(p)) + '/skills/tool-defaults/starter'
subprocess.run(['node', kit + '/inline.mjs', d + '/page/src.html', d + '/page/index.html'], check=True); p = open(d + '/page/index.html').read(); b = lambda x, t: f'data:{t};base64,' + base64.b64encode(x).decode()
p = p.replace('SATOSHI', b(open(d + '/../../site/assets/fonts/satoshi-500.woff2', 'rb').read(), 'font/woff2'))
import json; imgs = {os.path.basename(f)[:-5]: b(open(f, 'rb').read(), 'image/webp') for f in glob.glob(d + '/page/img/*.webp')}
for f in glob.glob(d + '/reference/*.png'): o = io.BytesIO(); Image.open(f).convert('RGB').save(o, 'WEBP', quality=90); imgs['ref-' + os.path.basename(f)[:-4]] = b(o.getvalue(), 'image/webp')
p = p.replace('src="img/${id}-rest.webp"', 'src="${IMG[id + \'-rest\']}"').replace('src="img/${id}-hover.webp"', 'src="${IMG[id + \'-hover\']}"').replace('src="ref/${l[0]}.webp"', 'src="${IMG[\'ref-\' + l[0]]}"').replace('src="ref/${id}.webp"', 'src="${IMG[\'ref-\' + id]}"')
p = re.sub(r'src="img/([a-z-]+)[.]webp"', lambda m: 'src="${IMG[\'' + m[1] + '\']}"', p)
i = p.rindex('<script>'); p = p[:i] + '<script>const IMG = ' + json.dumps(imgs) + ';</script>\n' + p[i:]; assert 'src="img/' not in p and 'src="ref/' not in p; open(d + '/page/index.html', 'w').write(p); print(len(imgs), 'pictures', len(p) // 1024, 'KB')
