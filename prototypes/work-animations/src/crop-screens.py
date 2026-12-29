# Cuts three close views out of the Framework case study's own screens (site/assets/framework), close enough to read at the
# size the laptop has on the card. The capacity card is set on more of its own black, nothing is redrawn. Needs Pillow.
import os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(here, '../../../site/assets/framework/'); R = 1.56
def cut(name, f, x, y, w, h=None):
    im = Image.open(A + f + '.webp').convert('RGB'); h = h or round(w / R); assert x + w <= im.width and y + h <= im.height, name
    im = im.crop((x, y, x + w, y + h)); W = max(w, round(h * R)); c = Image.new('RGB', (W, h), im.getpixel((6, h // 2))); c.paste(im, ((W - w) // 2, 0))
    c.resize((1280, round(1280 / R)), Image.LANCZOS).save(os.path.join(here, 'img', name + '.webp'), quality=90)
cut('capacity', 'timeline@2x', 180, 200, 565, 500)
cut('week', 'schedule-view@2x', 1390, 925, 640)
cut('journey', 'growth-journey@2x', 554, 722, 580)
