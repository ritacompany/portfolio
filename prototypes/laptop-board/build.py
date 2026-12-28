# Makes page/index.html, one file with the pictures inside. Usage: python3 build.py   (needs the claude-harness starter)
import base64, glob, json, os, subprocess
d = os.path.dirname(os.path.abspath(__file__)); kit = next(p for p in (d + '/../../../ritacompany/claude-harness', d + '/../../../claude-harness') if os.path.exists(p)) + '/skills/tool-defaults/starter'
subprocess.run(['node', kit + '/inline.mjs', d + '/page/src.html', d + '/page/index.html'], check=True); p = open(d + '/page/index.html').read(); b = lambda f, t: f'data:{t};base64,' + base64.b64encode(open(f, 'rb').read()).decode()
p = p.replace('SATOSHI', b(d + '/../../site/assets/fonts/satoshi-500.woff2', 'font/woff2')); imgs = {os.path.basename(f)[:-5]: b(f, 'image/webp') for f in sorted(glob.glob(d + '/page/img/*.webp'))}
i = p.rindex('<script>'); p = p[:i] + '<script>const IMG = ' + json.dumps(imgs) + ';</script>\n' + p[i:]; open(d + '/page/index.html', 'w').write(p); print(len(imgs), 'pictures', len(p) // 1024, 'KB')
