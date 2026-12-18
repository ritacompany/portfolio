# Shrinks reference screenshots: PNG or JPG in shots/ -> JPG 1440 wide max, quality 78, in place; updates finds.json paths.
import json, os, sys
from PIL import Image
d = sys.argv[1]
finds = json.load(open(os.path.join(d, 'finds.json')))
for f in finds:
    src = os.path.join(d, f['screenshot'])
    base = os.path.splitext(f['screenshot'])[0] + '.jpg'
    dst = os.path.join(d, base)
    im = Image.open(src).convert('RGB')
    if im.width > 1440:
        im = im.resize((1440, round(im.height * 1440 / im.width)))
    im.save(dst, 'JPEG', quality=78, optimize=True)
    if src != dst:
        os.remove(src)
    f['screenshot'] = base
json.dump(finds, open(os.path.join(d, 'finds.json'), 'w'), indent=1, ensure_ascii=False)
print('JPG OK', len(finds))
