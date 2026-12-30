# Draws the fine print the parts wear: a circuit board and a battery label. Real boards are mostly traces, vias and tiny white marks, not rows of blocks.
# Usage: python textures.py <folder>
import math, random, sys, os
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
FONT = next((p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf') if os.path.exists(p)), None)
F = lambda s: ImageFont.truetype(FONT, s) if FONT else ImageFont.load_default(s)


def board(name, w, h, seed, mask=(13, 40, 31), px=150):
    R = random.Random(seed); W, H = int(w * px), int(h * px); im = Image.new('RGB', (W, H), mask); hi = Image.new('L', (W, H), 90); d, b = ImageDraw.Draw(im), ImageDraw.Draw(hi); lite = tuple(int(c * 1.55 + 6) for c in mask)
    def path(x, y, n, step):  # a trace runs straight, turns 45 degrees, runs on
        a = R.choice([0, 2, 4, 6]); P = [(x, y)]
        for _ in range(n):
            L = R.uniform(.3, 1) * step; x += math.cos(a * math.pi / 4) * L; y += math.sin(a * math.pi / 4) * L; P.append((x, y)); a = (a + R.choice([-1, 1, 0])) % 8
        return P
    for _ in range(int(w * h * 1.6)):  # bundles of parallel traces
        P = path(R.uniform(0, W), R.uniform(0, H), R.randint(2, 6), px * 1.6); k = R.choice([1, 2, 4, 6, 8]); g = R.choice([5, 6, 7])
        for i in range(k): q = [(x + i * g, y + i * g * .8) for x, y in P]; d.line(q, fill=lite, width=2, joint='curve'); b.line(q, fill=130, width=2); [(d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=(150, 118, 62)), d.ellipse((x - 1.6, y - 1.6, x + 1.6, y + 1.6), fill=(12, 16, 14))) for x, y in (q[0], q[-1])]
    for _ in range(int(w * h * 14)): x, y = R.uniform(0, W), R.uniform(0, H); d.ellipse((x - 2.4, y - 2.4, x + 2.4, y + 2.4), fill=R.choice([lite, (120, 96, 52)]))
    white = (196, 204, 198)
    for _ in range(int(w * h * 3.2)):  # small parts, drawn: outline, two solder ends, a part number
        x, y = R.uniform(10, W - 60), R.uniform(10, H - 40); s = R.choice([7, 9, 12]); v = R.random() < .5; a, c = (s * 2.4, s) if v else (s, s * 2.4)
        d.rectangle((x, y, x + a, y + c), fill=R.choice([(20, 20, 22), (74, 58, 44), (26, 27, 30)])); b.rectangle((x, y, x + a, y + c), fill=235)
        for e in (0, 1): d.rectangle((x + (a - s * .5) * e, y, x + (a - s * .5) * e + s * .5, y + c) if v else (x, y + (c - s * .5) * e, x + a, y + (c - s * .5) * e + s * .5), fill=(172, 174, 176))
        if R.random() < .5: d.text((x, y - 13), R.choice('RCLDQU') + str(R.randint(1, 399)), fill=white, font=F(10))
    im.save(f'{out}/{name}.png'); hi.save(f'{out}/{name}-h.png')


def battery(name, w, h, seed, px=150):
    R = random.Random(seed); W, H = int(w * px), int(h * px); im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); ink = (206, 207, 208, 235); x, y = int(W * .07), int(H * .62)
    d.text((x, y), 'Rechargeable Li-ion polymer battery', fill=ink, font=F(26)); y += 40
    for t in ('11.4 V    52.8 Wh    4 630 mAh', 'Do not puncture, crush, heat or short circuit.', 'Replace only with the same type.', 'Dispose of according to local rules.'): d.text((x, y), t, fill=ink, font=F(17)); y += 25
    y += 12; bx = x
    while bx < x + W * .34: g = R.choice([2, 2, 3, 5]); d.rectangle((bx, y, bx + g, y + 44), fill=ink); bx += g + R.choice([2, 3, 4])
    q = 5; ox, oy = W - x - 21 * q, y - 60
    for i in range(21):
        for j in range(21):
            eye = any(abs(i - a) <= 3 and abs(j - c) <= 3 for a, c in ((3, 3), (17, 3), (3, 17))); on = R.random() < .48
            if eye: a, c = min(((3, 3), (17, 3), (3, 17)), key=lambda p: abs(i - p[0]) + abs(j - p[1])); m = max(abs(i - a), abs(j - c)); on = m in (3, 1, 0)
            if on: d.rectangle((ox + i * q, oy + j * q, ox + i * q + q - 1, oy + j * q + q - 1), fill=ink)
    im.save(f'{out}/{name}.png')


board('pad', 15.4, 9.5, 3); board('main', 28, 10, 8); board('strip', 30, 1.2, 5); battery('cell-a', 8.4, 8.8, 1); battery('cell-b', 8.4, 8.8, 2); print('drawn')
