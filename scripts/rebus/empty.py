import sys
from PIL import Image, ImageStat
# Share of a frame that is empty: split into a 24-column grid of square cells, a cell is empty when its
# pixels barely vary (std dev of luminance under 6). Crop box optional: path[:x0,y0,x1,y1]
for arg in sys.argv[1:]:
    p, _, box = arg.partition(':')
    im = Image.open(p).convert('L')
    if box: im = im.crop(tuple(int(v) for v in box.split(',')))
    w, h = im.size; cell = w // 24; tot = emp = 0
    for y in range(0, h - cell + 1, cell):
        for x in range(0, w - cell + 1, cell):
            tot += 1
            if ImageStat.Stat(im.crop((x, y, x + cell, y + cell))).stddev[0] < 6: emp += 1
    print(f"{p.split('/')[-1]:28s} {w}x{h}  empty {100*emp/tot:4.0f}%")
