# A clear moulded desktop computer, copied from the reference photo Chadwick sent, with a modern screen shape carrying the card's own picture.
# Sizes were worked out from the photo: seen from 32 degrees to the side and 18 above. Centimetres.
# Usage: python computer.py <laptop-designer folder> <out.png> key=value...   (spin tip close aim=x,y,z size samples bg)
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); A = dict(finish='clear', tint='#ffffff', deep='0', bg='#bdbebb', spin='32', tip='18', close='1', aim='-.5,0,22.6', size='735', samples='48', blend='', tex=''); des, out = sys.argv[1:3]; A.update(a.split('=', 1) for a in sys.argv[3:])
cdir = os.path.join(here, '../laptop-clear'); sys.argv = [sys.argv[0], des, os.path.join(cdir, 'settings.json'), out]; src = open(os.path.join(cdir, 'clear.py')).read(); exec(compile(src[:src.index('# ---- base: a hollow clear case')], 'clear.py', 'exec')); FROST, IOR, tex = False, 1.49, ''
s_ = open(os.path.join(cdir, 'real/laptop.py')).read(); exec(compile(s_[s_.index('# ---- materials'):s_.index('# ---- moulding')], 'materials', 'exec'))
CASE = poly('case', 0, 0, .035); FINE = poly('fine', 0, 0, .1); KW_, KB_ = solid_('white key', '#e9e8e3', .42, 0, .25, 90, .0015), solid_('black key', '#121214', .42, 0, .25, 90, .0015); GREY = solid_('grey', '#2b2d31', .45); DARK = solid_('dark', '#060607', .34, 0, .1, 30, .002); PLAS = solid_('black', '#08080a', .45, 0, .3, 90, .002); INK = solid_('ink', '#d6d7d3', .6); BLU, ORG, RED2 = solid_('blue', '#3f6fb5', .4), solid_('orange', '#d9925a', .4), solid_('red', '#c0312f', .4)
W, H, D = 48, 34.6, 29; BW, BD, BH, FRONT, REAR = 48, 50.5, 16.6, 5.0, 9.0; BF = -2.6; WL = .9  # monitor, then base: width, depth, block height, front lip, back of the key deck, where the block starts, wall


# ---- shapes
def prism(prof, w, r, m, p, bev, inner=None, seg=6):  # a side profile pushed across the width; `inner` is the hollow
    def one(P, w2, r2):
        n = len(P); Q_ = []
        for i in range(n):  # round the corners of the profile
            a, b, c = Vector(P[i - 1]), Vector(P[i]), Vector(P[(i + 1) % n]); u, v = (a - b).normalized(), (c - b).normalized(); half = math.acos(max(-1, min(1, u.dot(v)))) / 2; cut = min(r2[i] / math.tan(half), (a - b).length * .48, (c - b).length * .48); rr = cut * math.tan(half); o = b + (u + v).normalized() * (rr / math.sin(half)); s, e = b + u * cut - o, b + v * cut - o; t = s.angle_signed(e)
            for k in range(9): f = k / 8 * t; Q_.append(o + Vector((s.x * math.cos(f) + s.y * math.sin(f), -s.x * math.sin(f) + s.y * math.cos(f))))
        bm = bmesh.new(); A_, B_ = [[bm.verts.new((x, q.x, q.y)) for q in Q_] for x in (-w2 / 2, w2 / 2)]; [bm.faces.new((A_[i - 1], A_[i], B_[i], B_[i - 1])) for i in range(len(Q_))]; bm.faces.new(A_); bm.faces.new(B_); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
    L_ = []
    for k, (P, w2, r2, b_) in enumerate([(prof, w, r, bev)] + ([inner] if inner else [])):
        bm = one(P, w2, r2); me = bpy.data.meshes.new('prism'); bm.to_mesh(me); bm.free(); o = link(bpy.data.objects.new('prism', me), p); b = o.modifiers.new('b', 'BEVEL'); b.width = b_; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = rad(50); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data = me; k and me.flip_normals(); L_.append(o)
    if len(L_) > 1: bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in L_]; bpy.context.view_layer.objects.active = L_[0]; bpy.ops.object.join()
    return done(L_[0], m)
def pipe(pts, r, m, p, n=4): o = wire(pts, r, m, p); o.data.splines[0].order_u = n; return o
def loop(w, h, r, z, rad_, m, p, cx=0, cy=0):  # a round bead running along a rounded rectangle
    cu = bpy.data.curves.new('bead', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = rad_; cu.bevel_resolution = 6; P = ring(w, h, r, 10, cx, cy); s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = True
    for a, b in zip(s.points, P): a.co = (*b, z, 1)
    s.use_smooth = True; cu.materials.append(m); return link(bpy.data.objects.new('bead', cu), p)
def boss(x, y, z, p, r=.7, h=1.6, axis='Z'): rod(r, h, x, y, z, FINE, p, axis, 40, .18); drop(r * .5, x, y, z, FINE, p)  # a clear screw post, solid, with an air bubble in it
def funnel(w, h, r, w2, h2, r2, z0, z1, m, p, cx, cy):  # the sloped surround that runs in to the screen
    bm = bmesh.new(); R4 = [[bm.verts.new((*q, z)) for q in ring(a, b, c, 12, cx, cy)] for a, b, c, z in ((w, h, r, z1), (w2, h2, r2, z0), (w2 + .1, h2 + .1, r2, z0 - .7), (w, h, r, z0 - .7))]; k = len(R4[0])
    for a in range(4):
        P, Q_ = R4[a], R4[(a + 1) % 4]; [bm.faces.new((P[i - 1], P[i], Q_[i], Q_[i - 1])) for i in range(k)]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('funnel'); bm.to_mesh(me); bm.free(); return done(link(bpy.data.objects.new('funnel', me), p), m, .16, 5)


# ---- the base: a tall block at the back with a sloping key deck in front, one thick clear shell
yf, yb = -BD / 2, BD / 2; P = [(yb, 0), (yb, BH), (BF, BH), (BF - 1.1, REAR), (yf, FRONT), (yf, 0)]; i_ = WL; I = [(yb - i_, i_), (yb - i_, BH - i_), (BF + i_ * .9, BH - i_), (BF - 1.1 + i_ * .8, REAR - i_ * .9), (yf + i_, FRONT - i_), (yf + i_, i_)]
prism(P, BW, [1.2, 2.6, 2.6, 2.2, 1.6, 1.2], CASE, base, 1.25, (I, BW - 2 * WL, [.5, 1.7, 1.8, 2.8, .8, .5], .5)); [rod(1.0, .26, x, y, -.15, FINE, base, n=40, bevel=.06) for x in (-20, 20) for y in (-21, 21)]
for z, q in ((.95, .85), (2.5, .72), (3.85, .6)): pipe([(-BW / 2 + 1.1, yf + .12, z), (BW / 2 - 1.1, yf + .12, z)], q, FINE, base, 2); [drop(q * 1.02, s * (BW / 2 - 1.1), yf + .12, z, FINE, base) for s in (-1, 1)]  # the thick rolls along the front lip
done(slab('shadow', BW - .5, BD - .3, 1.6, -.95, .0, base, n=8, hole=(BW - 9, BD - 9, 1, 0, 0)), solid_('under', '#0a0a0b', .7), .05, 2)
def hoop(w, h, r_, rad_, at, turn, p): o = loop(w, h, r_, 0, rad_, FINE, p); o.location = at; o.rotation_euler = turn; return o
for s in (-1, 1): hoop(24.5, BH - 3.4, 3.2, .42, (s * (BW / 2 - .5), 11.2, BH / 2), (pi / 2, 0, pi / 2), base); hoop(6.4, BH - 2.4, 2.8, .38, (s * (BW / 2 - .55), .6, BH / 2 - .2), (pi / 2, 0, pi / 2), base)
hoop(BW - 4.6, 6.6, 2.6, .4, (0, BF + .5, 12.4), (pi / 2, 0, 0), base)
for s in (-1, 1): pipe([(s * (BW / 2 + .0), yf + 1.2, FRONT - 1.1), (s * (BW / 2 + .0), BF - 2.6, REAR - 1.2), (s * (BW / 2), BF - .3, REAR - .2), (s * (BW / 2), BF + .7, BH - 2.6), (s * (BW / 2), BF + 2.6, BH - 1.2), (s * (BW / 2), yb - 1.6, BH - 1.2)], .5, FINE, base)
for x in (-BW / 2 + 2.3, BW / 2 - 2.3):
    for y, h in ((yf + 2.3, 2.9), (-9, 5.0), (BF + 3, 14.6), (yb - 2.6, 14.6)): boss(x, y, WL + h / 2, base, .75, h)
    boss(x, yf + 5.2, WL + 1.4, base, .5, 2.8)
for x in (-15, -5, 5, 15): boss(x, yf + 1.7, WL + 1.3, base, .42, 2.6)
for z, w in ((BH - .55, 1.1), (.75, .9)): pipe([(-BW / 2 + 1.4, BF + 1.3 if z > 5 else yf + .5, z), (BW / 2 - 1.4, BF + 1.3 if z > 5 else yf + .5, z)], .3, FINE, base, 2)
for x in (-BW / 2 + .5, BW / 2 - .5): pipe([(x, yf + .7, 1.2), (x, yf + .7, FRONT - .9)], .32, FINE, base, 2); pipe([(x, yb - .6, 1.4), (x, yb - .6, BH - 1.6)], .32, FINE, base, 2)
# what is inside it: drives on the left, a row of dark modules across the front of the block, boards at the bottom
dirs = slab('dk', 1, 1, .2, 0, 1, base); bpy.data.objects.remove(dirs)
def mod(x, y, z, w, e, h, m=PLAS, bev=.14): return done(slab('mod', w, e, .35, z, z + h, base, x, y, n=5), m, bev, 3)
mod(-15.2, 12.6, 2.0, 13.8, 18, 6.2); mod(-14.5, 13.2, 8.35, 12.6, 18, .5, ZINC); mod(-13.8, 12, 9.0, 10.8, 14, 3.4, DARK); mod(-18.4, 3.0, 2.2, 5.4, 2.0, 5.2, DARK); mod(15.5, 14, 1.6, 12.5, 17, 5.4); mod(16.2, 13, 7.3, 9.4, 12, 3.6, DARK); mod(1, 15, 1.6, 15, 15, 3.0, GREY); mod(1, 15, 4.7, 13, 13, 4.2, DARK)
sheet_ = s_[s_.index('def sheet('):s_.index('# ---- keyboard: their own')]; exec(compile(sheet_, 'sheet', 'exec'))
for x, w in ((-12.6, 6.6), (-4.4, 8.4), (5.2, 8.6), (14.2, 7.4)): mod(x, BF + 3.4, 8.6, w, 2.4, 5.4, DARK); box(x, BF + 2.17, 9.3, w - 1.2, .06, 3.8, GREY, base, .02); box(x, BF + 2.12, 10.4, w - 2.4, .06, .5, PLAS, base, .01)
for x in (-14.3, -11.6, 3.6, 6.4): rod(1.05, .5, x, BF + 1.95, 11.2, ZINC, base, 'Y', 44, .1); rod(.72, .6, x, BF + 1.9, 11.2, DARK, base, 'Y', 40, .08); rod(.2, .7, x, BF + 1.86, 11.2, SCREW, base, 'Y', 20, .04)
for i in range(7): rod(.34, 1.9, 9.6 + i * .95, BF + 5.6, 14.6, ZINC if i % 3 else DARK, base, n=28, bevel=.08)
for a, b, c in ((-21, 1.2, 0), (-20.4, 2.4, .8), (20.2, 1.4, .3)): pipe([(a, BF + 4 + b, 2.2), (a - .4, BF + 1.6 + b, 5), (a + .8, BF + 1.4, 9 + c), (a + 1.6, BF + 4, 13.4), (a + 4, BF + 8, 14.2), (a + 5, BF + 14, 13.2)], .24, RUBR, base)
rod(.95, .7, -BW / 2 - .05, -9.6, 4.0, BLU, base, 'X', 40, .12); box(-BW / 2 - .42, -9.6, 3.1, .06, .62, 1.6, ORG, base, .02)
for i in range(5): pipe([(-6 + i * .5, BF + 6, 13.6), (-7 + i * .5, BF + 3.4, 15.2), (-1 + i * .5, BF + 3, 14.9), (4 + i * .3, BF + 7, 14.4)], .11, [RUBR, RUBR, REDP, SCREW, RUBR][i], base)

# smaller things on and around them: slots, screws, coils, ribbon cables, a board standing on edge
for z in (3.0, 3.7, 4.4, 5.1, 5.8, 6.5): box(-22.16, 12.6, z, .08, 15, .22, GREY, base, .02)
for y in (5.2, 20.0): [rod(.3, .16, -22.16, y, z, SCREW, base, 'X', 24, .04) for z in (2.7, 7.5)]
mod(-19.6, 6.4, 9.0, 2.6, 2.6, 3.8, ZINC); [rod(.62, 3.0, -20.6, 9.4 + i * 1.7, 10.6, ZINC if i % 2 else PLAS, base, n=36, bevel=.1) for i in range(5)]; [rod(1.15, .22, -17.4, 14.4, 12.55 + i * .3, COPR if i < 4 else PLAS, base, n=44, bevel=.05) for i in range(6)]
for i in range(12): box(-9.6 + i * .32, 12, 12.5, .1, 9, 1.5, ZINC, base, .01)
for j in range(2): pipe([(-21.3, -1 + j * .6, 1.4), (-21.6, .8 + j * .6, 6.5), (-21.2, 2.6 + j * .5, 11.5), (-19.8, 5, 14.4 - j * .5), (-15, 8, 14.6 - j * .4), (-8, 9, 13.8)], .22, [RUBR, REDP][j], base)
B_ = os.path.join(A['tex'], 'main.png'); PB = picture('board', B_, .42, os.path.join(A['tex'], 'main-h.png')) if A['tex'] else solid_('board', '#10241c', .45)
o = sheet(0, 0, 0, 25, 9, PB, base); o.location = (-1, -13.4, 1.0)
for x, w in ((-12.6, 6.6), (-4.4, 8.4), (5.2, 8.6), (14.2, 7.4)): [rod(.16, .1, x + a * (w / 2 - .35), BF + 2.14, z, SCREW, base, 'Y', 18, .03) for a in (-1, 1) for z in (9.0, 13.5)]; box(x, BF + 2.1, 12.4, w * .5, .05, .16, INK, base, 0)
for x in (-9, .4, 10.0): rod(.42, 3.4, x, BF + 2.7, 11.2, ZINC, base, n=32, bevel=.08); rod(.46, .5, x, BF + 2.7, 12.6, PLAS, base, n=32, bevel=.05)
for i in range(14): x = -20 + i * 2.9; mod(x, BF + 4.2 + (i % 3) * .3, 14.1, 1.5 + (i % 2) * .7, 1.3, .7 + (i % 4) * .2, [PLAS, ZINC, GREY][i % 3], .06)
for i in range(4): mod(-9 + i * 6.2, -14 + (i % 2) * 2.2, 1.06, 3.0 - (i % 2), 2.6, .5, PLAS, .05)

# ---- keys: chunky and slightly dished, white in the middle and black at the ends, in a clear raised tray
ang = math.atan2(REAR - FRONT, BF - 1.1 - yf); kb = empty('kb', base); kb.location = (0, (BF - 1.1 + yf) / 2, (REAR + FRONT) / 2); kb.rotation_euler = (ang, 0, 0)
def key(x, y, w, e, m, h=1.25):
    bm = bmesh.new(); o_ = [(w / 2, e / 2, .2, 0), (w / 2, e / 2, .2, h * .12), (w / 2 - .42, e / 2 - .4, .3, h)]; R3 = [[bm.verts.new((*q, z)) for q in ring(a * 2, b * 2, c, 5)] for a, b, c, z in o_]; k = len(R3[0])
    for a, b in zip(R3, R3[1:]): [bm.faces.new((a[i - 1], a[i], b[i], b[i - 1])) for i in range(k)]
    c = [bm.verts.new((v.co.x * .55, v.co.y * .55, h - .09)) for v in R3[-1]]; [bm.faces.new((R3[-1][i - 1], R3[-1][i], c[i], c[i - 1])) for i in range(k)]; bm.faces.new(c); bm.faces.new(R3[0][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('key'); bm.to_mesh(me); bm.free(); o = link(bpy.data.objects.new('key', me), kb); o.location = (x, y, .3); return done(o, m, .13, 4)
u, g_, KH_ = 2.95, .3, 2.0; ky0 = .2
def row(j): return ky0 + (1.5 - j) * u
for j, (n, x0) in enumerate(((10, -13.0), (10, -12.2), (9, -11.4))): [key(x0 + i * u, row(j), u - g_, u - g_, KW_, KH_) for i in range(n)]
key(1.2, row(3), 8.6 * u, u - g_, KW_, KH_ - .1)
for x, j, w in ((-16.2, 1, 3.6), (-16.3, 2, 4.4), (-15.4, 3, 5.6), (17.0, 0, 2.8), (17.6, 1, 3.8), (17.1, 2, 4.6)): key(x, row(j), w, u - g_, KB_, KH_)
rod(1.0, 1.5, 15.8, row(3) + .1, .95, KB_, kb, 'Z', 44, .2); rod(.72, .5, 15.8, row(3) + .1, 1.85, PLAS, kb, 'Z', 40, .1)
for i in range(13): o = pipe([(-14 + i * 2.2, row(0) + 2.2, .3), (-13.2 + i * 2.2, row(0) + 2.6, 1.0), (-12.2 + i * 2.2, row(0) + 3.0, .3)], .34, FINE, kb, 3)  # a twist of clear plastic behind the keys
done(slab('plate', 40, 4 * u + .3, .6, .02, .16, kb, 0, ky0, n=6), FINE, .04, 2); loop(42.4, 4 * u + 2.0, 1.8, .1, .42, FINE, kb, 0, ky0)

# ---- the monitor. Its own axes: x across, y up, z towards you
mon = empty('mon', root); mon.location = (1.0, -3.4, BH + .75 + H / 2); mon.rotation_euler = (pi / 2, 0, 0); MR = 3.6
done(slab('rear', W - .5, H - .5, MR, -D, -3.0, mon, n=16, inside=(WL, -D + WL, -3.0 - WL)), CASE, 1.7, 9)
SW = 40.0; SH = SW / 1.5157; sx, sy = 0, 0; OW, OH = SW + 3.4, SH + 3.4; px = 18.1; PWD, PHT = 8.4, 23.4
# front frame: two stacked mouldings with a hairline between, so the edge reads as several bright lines, as in the photo
def framed(z0, z1, w, h, r, bev):
    o = slab('frame', w, h, r, z0, z1, mon, n=16, hole=(OW, OH, 2.4, sx, sy)); return done(o, CASE, bev, 6)
framed(-2.95, -1.5, W, H, MR + .1, .7); framed(-1.46, 0, W - .5, H - .5, MR, .7); loop(W - 1.7, H - 1.7, MR - .6, .02, .5, FINE, mon); loop(OW + .5, OH + .5, 2.6, .06, .42, FINE, mon, sx, sy)
funnel(OW - .1, OH - .1, 2.55, SW + .5, SH + .5, 1.5, -2.5, -.25, CASE, mon, sx, sy); loop(SW + 1.0, SH + 1.0, 1.7, -2.2, .24, FINE, mon, sx, sy)
for s, t in ((-1, -1), (1, -1), (-1, 1), (1, 1)): boss(s * (W / 2 - 1.75), t * (H / 2 - 1.75), -4.6, mon, .62, 2.6); boss(s * (W / 2 - 2.4), t * (H / 2 - 2.2), -D + 3.4, mon, .7, 4.6); drop(.55, s * (W / 2 - 1.8), t * (H / 2 - 1.8), -.6, FINE, mon, (1, 1, .5))
for x, z, q in ((-15, -10, 1.3), (12, -8.5, 1.0), (14.5, -20, 1.5), (-4, -5.0, .7), (2, -23, .8)): rod(q, .7, x, H / 2 - .1, z, FINE, mon, 'Y', 44, .3); drop(q * .95, x, H / 2 + .35, z, FINE, mon, (1, .7, 1)); drop(q * .5, x, H / 2 - .5, z, FINE, mon)
for y, z, q in ((8, -24, 1.0), (6.6, -21.4, .55), (-7, -25.5, .9), (-9.4, -23.4, .5)): drop(q, -W / 2 + .1, y, z, FINE, mon, (.6, 1, 1))
pipe([(-W / 2 + 3.5, H / 2 - .5, -15), (-W / 2 + .9, H / 2 - 1.5, -15.6), (-W / 2 + .5, H / 2 - 5, -15.8), (-W / 2 + .5, 6.2, -16.2), (-W / 2 + .3, 4.6, -17.6)], .5, FINE, mon); drop(.75, -W / 2 + .3, 4.6, -17.7, FINE, mon); pipe([(-W / 2 + 4, H / 2 - .8, -9), (-W / 2 + 1.0, H / 2 - 2.4, -8.8), (-W / 2 + .7, H / 2 - 7, -9.6), (-W / 2 + .8, 5, -10.4)], .6, FINE, mon)
for s in (-1, 1): hoop(D - 5.5, H - 1.6, 3.2, .5, (s * (W / 2 - .75), 0, -D / 2 - 1.3), (0, pi / 2, 0), mon)
# the screen: flat and sharp, the card's own picture, edge to edge
done(slab('unit', SW + .44, SH + .44, 1.35, -3.6, -2.62, mon, sx, sy, n=12), PLAS, .02, 2); scr = slab('screen', SW, SH, 1.15, -2.6, -2.59, mon, sx, sy, n=14); scr.data.materials.append(glow(image=os.path.join(des, '../../site/assets/work/laptop-screen.webp'))); uv = scr.data.uv_layers.new(); k = min(SW / L.PIC, SH)
for l in scr.data.loops: v = scr.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (.5 + (v.x - sx) / (k * L.PIC), .5 + (v.y - sy) / k)
# behind the screen: a dark chassis with coils and capacitors, wires looping down the open left side
def mm(x, y, z0, z1, w, h, m=PLAS, r=.4): return done(slab('mm', w, h, r, z0, z1, mon, x, y, n=5), m, .14, 3)
mm(sx, sy, -5.2, -3.7, SW - 1, SH - 1, DARK, 1); mm(-3, 0, -13.5, -5.3, 11, 15, PLAS, 1); mm(-3, 0, -18.5, -13.6, 6.4, 7.6, DARK, 2); rod(1.7, 5, -3, 0, -20.6, ZINC, mon, 'Z', 48, .2); mm(9.6, -1, -11, -5.3, 8, 17, DARK); 
# the tall stack you see through the open left side
mm(-16.6, 1.6, -15.2, -5.4, 9.2, 15, DARK); mm(-17.6, 9.6, -13.6, -7.0, 6.6, 1.5, ZINC); mm(-19.0, 6.2, -16.8, -12.6, 4.6, 4.8, PLAS); mm(-20.9, 3.4, -13.8, -7.4, 1.6, 5.6, GREY, .3); mm(-21.6, 5.0, -12.6, -9.6, .5, 1.3, ZINC, .15); mm(-21.5, 2.2, -11.0, -8.2, .4, .9, RED2, .12); mm(-16.2, -9.6, -13.4, -5.6, 8.0, 5.6, PLAS)
for i, (y, z) in enumerate(((-1.4, -13.6), (-1.6, -11.0), (-1.4, -8.4), (-4.4, -12.6), (-4.6, -9.8))): rod(1.0 - (i % 3) * .14, 2.8, -20.9, y, z, [ZINC, DARK, FINE, DARK, ZINC][i], mon, 'Y', 40, .2); rod(.5, 3.1, -20.9, y, z, SCREW, mon, 'Y', 30, .1)
for i in range(11): mm(-19.8, -7.4 - i * .4, -12.8, -7.0, 2.6, .12, ZINC, .05)
for q in (0, .75): pipe([(-20.6, .6 - q, -14.6), (-21.4, 1.2 + q * .5, -17.4), (-21.6, -1.4, -20.2 - q), (-21.4, -6.4 - q, -21.0 - q), (-21.0, -10.0 - q, -18.6), (-20.4, -10.6 - q * .6, -15.0), (-19.0, -8.0, -12.6)], .27, RUBR, mon)
pipe([(-17, 9.8, -8), (-18.4, 12.0, -9.4), (-12, 12.6, -11), (-3, 11, -12), (2, 7.8, -10)], .2, RUBR, mon); pipe([(-19, 8.8, -13.4), (-18.4, 12.2, -15), (-9, 12.6, -17), (-3, 5, -17)], .13, REDP, mon)

# and on the right side
mm(17.2, -1.5, -14.6, -5.4, 8.6, 17, DARK); mm(18.6, 8.6, -12.8, -7, 6, 2.2, ZINC); mm(21.6, 2.0, -12.6, -8, .5, 5.4, GREY, .3); [mm(20.6, -6.4 - i * .45, -13, -6.6, 2.4, .13, ZINC, .05) for i in range(9)]; [rod(.95, 3.0, 21.0, -3.4, -12.6 + i * 2.3, [ZINC, PLAS, ZINC][i], mon, 'Y', 40, .2) for i in range(3)]
pipe([(21, 5, -13.4), (21.8, 4.4, -17), (21.6, -.5, -20), (21.4, -6, -19), (20.6, -9.4, -14)], .27, RUBR, mon); done(slab('wrap', 3.0, 7.6, 1.2, -14, -6.8, mon, 21.5, 2.4, n=8), FINE, .7, 5)
for z in (2.6, 3.3, 4.0, 4.7, 5.4, 6.1): box(21.8, 14, z, .1, 14, .24, GREY, base, .02)
[rod(.3, .16, 21.8, y, z, SCREW, base, 'X', 24, .04) for y in (6.4, 21.6) for z in (2.2, 6.4)]; [rod(.62, 2.8, 20.2, 8.6 + i * 1.8, 8.6, ZINC if i % 2 else PLAS, base, n=36, bevel=.1) for i in range(6)]
done(slab('wrap', 3.0, 7.6, 1.2, -14.6, -6.4, mon, -21.6, 3.6, n=8), FINE, .7, 5); done(slab('wrap', 2.4, 4.4, 1.0, -13, -7.4, mon, -21.7, -2.6, n=8), FINE, .7, 5)

# ---- camera, matched to the photo
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 0, 1), rad(float(A['spin']))); cam = link(bpy.data.objects.new('c', bpy.data.cameras.new('c'))); scn.camera = cam; e = rad(float(A['tip'])); dist = 210; mid = Vector([float(v) for v in A['aim'].split(',')]); cam.location = mid + Vector((0, -math.cos(e) * dist, math.sin(e) * dist)); cam.rotation_euler = (pi / 2 - e, 0, 0); cam.data.sensor_fit = 'HORIZONTAL'; cam.data.lens_unit = 'FOV'; cam.data.angle = 2 * math.atan(38.5 / dist / float(A['close']) / 1.04); cam.data.clip_end = 3000
s_l = s_[s_.index('def hide(o)'):s_.index("B = lin(A['bg'])")]; exec(compile(s_l, 'studio', 'exec')); B = lin(A['bg'])[:3]; world = bpy.data.worlds.new('w'); scn.world = world; world.use_nodes = True; bg = world.node_tree.nodes['Background'].inputs; bg[0].default_value = (*B, 1); bg[1].default_value = .8; N_, K_ = world.node_tree.nodes, world.node_tree.links; lp_, m_ = N_.new('ShaderNodeLightPath'), N_.new('ShaderNodeMapRange'); m_.inputs['To Min'].default_value = .8; m_.inputs['To Max'].default_value = .05; K_.new(lp_.outputs['Is Glossy Ray'], m_.inputs['Value']); K_.new(m_.outputs[0], bg[1])  # the studio walls are dark, so clear sides do not wash out what is behind them
bm = bmesh.new(); prof = [(-400, 0), (60, 0), (100, 3), (140, 18), (170, 50), (180, 100), (180, 400)]; P_, G_ = [bm.verts.new((-600, y, z - 1.0)) for y, z in prof], [bm.verts.new((600, y, z - 1.0)) for y, z in prof]; [bm.faces.new((P_[i], G_[i], G_[i + 1], P_[i + 1])) for i in range(len(prof) - 1)]; me = bpy.data.meshes.new('sweep'); bm.to_mesh(me); bm.free(); sw_ = link(bpy.data.objects.new('sweep', me)); s = sw_.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 3; m_, N_, K_ = nodes('backdrop'); N_.clear(); tc, sp, mr, em, df, ad, ou = [N_.new('ShaderNode' + n) for n in ('TexCoord', 'SeparateXYZ', 'MixRGB', 'Emission', 'BsdfDiffuse', 'AddShader', 'OutputMaterial')]; K_.new(tc.outputs['Window'], sp.inputs[0]); K_.new(sp.outputs['Y'], mr.inputs['Fac']); mr.inputs['Color1'].default_value = lin('#c4c6c1'); mr.inputs['Color2'].default_value = lin('#a5a7a2'); K_.new(mr.outputs[0], em.inputs[0]); em.inputs[1].default_value = .4; df.inputs[0].default_value = lin('#8f908d'); K_.new(em.outputs[0], ad.inputs[0]); K_.new(df.outputs[0], ad.inputs[1]); K_.new(ad.outputs[0], ou.inputs[0]); done(sw_, m_); sw_.visible_glossy = False
light((80, 20, 130), 90, 90, 84000, '#fffdf8'); light((-40, 90, 120), 90, 40, 90000, '#fbfcff'); light((-100, -60, 60), 14, 90, 26000)
# black boards and white strips just out of shot: this is what draws the dark and bright lines in clear edges
for at, w, h in (((-74, -30, 30), 30, 120), ((0, -110, 2), 240, 16), ((58, -84, 46), 26, 110), ((100, 40, 40), 60, 120), ((-96, 66, 46), 34, 120), ((-30, -76, 92), 90, 26)): panel(at, w, h, '#000000')
for at, w, h, k in (((-58, -62, 34), 6, 110, 6), ((26, -104, 50), 6, 120, 5), ((80, -38, 40), 6, 120, 5), ((0, -104, 20), 200, 5, 4.5)): panel(at, w, h, '#ffffff', k)
q_ = panel((0, 170, 74), 300, 90, '#c9cbc7', 1.5); q_.visible_transmission = False  # a pale wall behind, seen only as a shine on the top
r = scn.render; r.engine = 'CYCLES'; C = scn.cycles; C.device = 'CPU'; C.samples = int(A['samples']); C.use_adaptive_sampling = True; C.adaptive_threshold = .04; C.use_denoising = True; C.denoising_prefilter = 'ACCURATE'; C.max_bounces = 24; C.transmission_bounces = 22; C.transparent_max_bounces = 24; C.glossy_bounces = 6; C.diffuse_bounces = 2; C.caustics_reflective = C.caustics_refractive = False; C.sample_clamp_indirect = 6
scn.view_settings.view_transform = 'Standard'; r.resolution_x, r.resolution_y = int(A['size']), round(int(A['size']) * 976 / 735); r.filepath = os.path.abspath(out)
if A['blend']: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(A['blend']))
else:
    bpy.ops.render.render(write_still=True)
    # the photo's faded print: warm soft blacks, no pure white, little colour. The screen is left exactly as it is
    from bpy_extras.object_utils import world_to_camera_view as see; from PIL import Image, ImageDraw; import numpy as np
    im = Image.open(r.filepath).convert('RGB'); w, h = im.size; bpy.context.view_layer.update(); top = [v.co for v in scr.data.vertices if v.co.z > -2.595]; n = len(top); pts = [see(scn, cam, scr.matrix_world @ c) for c in top]; k = 4; mk = Image.new('L', (w * k, h * k), 0); ImageDraw.Draw(mk).polygon([(q.x * w * k, (1 - q.y) * h * k) for q in pts], fill=255); mk = np.asarray(mk.resize((w, h), 3))[..., None] / 255.
    a = np.asarray(im).astype(float); g = a @ [.3, .59, .11]; f = g[..., None] + (a - g[..., None]) * .6; t = f / 255; lo, hi = np.array([42, 38, 36.]), np.array([236, 239, 238.]); t = np.clip((t - .07) / .88, 0, 1); t = t + .16 * np.sin(2 * np.pi * (t - .5)) * .8; out_ = lo + (hi - lo) * np.clip(t, 0, 1); Image.fromarray((a * mk + out_ * (1 - mk)).round().clip(0, 255).astype('uint8')).save(r.filepath)
