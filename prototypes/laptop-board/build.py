# Makes page/index.html, one file with the pictures inside. Usage: python3 build.py   (needs the claude-harness starter and Pillow)
import base64, glob, json, os, subprocess
d = os.path.dirname(os.path.abspath(__file__)); kit = next(p for p in (d + '/../../../ritacompany/claude-harness', d + '/../../../claude-harness') if os.path.exists(p)) + '/skills/tool-defaults/starter'
subprocess.run(['node', kit + '/inline.mjs', d + '/page/src.html', d + '/page/index.html'], check=True); p = open(d + '/page/index.html').read(); b = lambda f, t: f'data:{t};base64,' + base64.b64encode(open(f, 'rb').read()).decode()
p = p.replace('SATOSHI', b(d + '/../../site/assets/fonts/satoshi-500.woff2', 'font/woff2')); imgs = {os.path.basename(f)[:-5]: b(f, 'image/webp') for f in sorted(glob.glob(d + '/page/img/*.webp'))}
import io; from PIL import Image
for f in glob.glob(d + '/reference/*.png'): o = io.BytesIO(); Image.open(f).convert('RGB').crop((3, 3, 364, 276)).save(o, 'WEBP', quality=90); imgs['ref-' + os.path.basename(f)[:-4]] = 'data:image/webp;base64,' + base64.b64encode(o.getvalue()).decode()
i = p.rindex('<script>'); p = p[:i] + '<script>const IMG = ' + json.dumps(imgs) + ';</script>\n' + p[i:]; open(d + '/page/index.html', 'w').write(p); print(len(imgs), 'pictures', len(p) // 1024, 'KB')
