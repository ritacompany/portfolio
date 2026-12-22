# Side by side: reference screenshot (left) next to the board's first screen at the same scale (middle) and the
# whole board scaled to the same height (right). Usage: python3 scripts/rebus/sbs.py <board png> <reference jpg> <out png>
import sys
from PIL import Image, ImageDraw
b = Image.open(sys.argv[1]).convert('RGB'); r = Image.open(sys.argv[2]).convert('RGB')
H = 900
r = r.resize((1440, int(r.height * 1440 / r.width)))
top = b.crop((0, 0, 1440, min(b.height, r.height)))
whole = b.resize((int(b.width * r.height / b.height), r.height))
W = r.width + 40 + top.width + 40 + whole.width
c = Image.new('RGB', (W, r.height + 40), (255, 255, 255))
c.paste(r, (0, 40)); c.paste(top, (r.width + 40, 40)); c.paste(whole, (r.width + 80 + top.width, 40))
d = ImageDraw.Draw(c)
d.text((8, 10), 'REFERENCE', fill=(0, 0, 0)); d.text((r.width + 48, 10), 'BOARD, FIRST SCREEN', fill=(0, 0, 0)); d.text((r.width + 88 + top.width, 10), 'BOARD, WHOLE', fill=(0, 0, 0))
c = c.resize((W // 2, (r.height + 40) // 2))
c.save(sys.argv[3])
