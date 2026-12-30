# A clear moulded desktop computer, copied from the reference photo Chadwick sent, with a modern screen shape carrying the card's own picture.
# Sizes were worked out from the photo: seen from 32 degrees to the side and 18 above. Centimetres.
# Usage: python computer.py kit <out.png> key=value...   (spin tip close aim=x,y,z size samples bg)
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); A = dict(finish='clear', tint='#ffffff', deep='0', bg='#bdbebb', spin='32', tip='18', close='1', aim='-.5,0,22.6', size='735', samples='48', blend='', tex=os.path.join(here, 'kit/tex'), stage='grey', frames='0', only='', keys='mixed', bold='.95'); des, out = sys.argv[1:3]; A.update(a.split('=', 1) for a in sys.argv[3:])
cdir = os.path.join(here, '../laptop-clear'); sys.argv = [sys.argv[0], des, os.path.join(cdir, 'settings.json'), out]; src = open(os.path.join(cdir, 'clear.py')).read(); exec(compile(src[:src.index('# ---- base: a hollow clear case')], 'clear.py', 'exec')); FROST, IOR, tex = False, 1.49, ''
s_ = open(os.path.join(cdir, 'real/laptop.py')).read(); exec(compile(s_[s_.index('# ---- materials'):s_.index('# ---- moulding')], 'materials', 'exec'))
CASE = poly('case', 0, 0, .035); FINE = poly('fine', 0, 0, .1); KW_, KB_ = solid_('white key', '#e9e8e3', .42, 0, .25, 90, .0015), solid_('black key', '#121214', .42, 0, .25, 90, .0015); GREY = solid_('grey', '#2b2d31', .45); DARK = solid_('dark', '#060607', .34, 0, .1, 30, .002); PLAS = solid_('black', '#08080a', .45, 0, .3, 90, .002); INK = solid_('ink', '#d6d7d3', .6); BLU, ORG, RED2 = solid_('blue', '#3f6fb5', .4), solid_('orange', '#d9925a', .4), solid_('red', '#c0312f', .4)
GLOSS = solid_('gloss', '#09090a', .16, 0, .06, 12, .003, coat=1)
for m_, a_, b_ in ((GLOSS, .3, .3), (DARK, .2, 0), (PLAS, .3, 0)): q_ = m_.node_tree.nodes['Principled BSDF'].inputs; q_['Specular IOR Level'].default_value = a_; q_['Coat Weight'].default_value = b_  # less mirror, so black stays black
JET = solid_('jet', '#030304', .22, 0, .05, 12, .002); JET.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .1
SMOKE = poly('smoke', 0, 0, .05, '#8b8b8c', .32); MIST = poly('mist', .16, .2, 0, '#e4e6e5', .1); CHR = solid_('chrome', '#dfe1e3', .1, 1, .05, 8); SAT = solid_('satin', '#8f9293', .36, .5); PALE = solid_('pale', '#c9cbc8', .45)
EDGE = solid_('edge', '#b9bcbc', .3, .6)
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
# the case is one hollow shell with a well sunk into the key deck, so the keyboard sits down inside it like a real one
U1 = 1.905; KY = .9; WELL = (18.25 * U1 + .5, 6.25 * U1 + .5, 1.45)  # real key spacing, centimetres
ang = math.atan2(REAR - FRONT, BF - 1.1 - yf); kb = empty('kb', base); kb.location = (0, (BF - 1.1 + yf) / 2, (REAR + FRONT) / 2); kb.rotation_euler = (ang, 0, 0)
def take(a, b):
    bpy.context.view_layer.update(); m = a.modifiers.new('x', 'BOOLEAN'); m.object = b; m.operation = 'DIFFERENCE'; m.solver = 'MANIFOLD'; bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(a.evaluated_get(bpy.context.evaluated_depsgraph_get())); a.modifiers.clear(); a.data = me; bpy.data.objects.remove(b); return a
def baked(o): bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data = me; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.calc_volume(signed=True) < 0 and bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return o
case = baked(prism(P, BW, [1.2, 2.6, 2.6, 2.2, 1.6, 1.2], CASE, base, 1.25)); room_ = baked(prism(I, BW - 2 * WL, [.5, 1.7, 1.8, 2.8, .8, .5], CASE, base, .5))
take(case, baked(done(slab('well', WELL[0], WELL[1], .45, -WELL[2], 3, kb, 0, KY, n=8), CASE, .12, 3))); take(room_, baked(done(slab('wall', WELL[0] + .8, WELL[1] + .8, .8, -WELL[2] - .4, 3, kb, 0, KY, n=8), CASE, .12, 3)))
for o_, out_ in ((case, True), (room_, False)):  # skins must face outwards and the hollow inwards, or the plastic renders solid
    bm = bmesh.new(); bm.from_mesh(o_.data); v_ = bm.calc_volume(signed=True); print('shell volume', round(v_), 'loose edges', sum(len(e.link_faces) != 2 for e in bm.edges)); bm.free(); (v_ > 0) != out_ and o_.data.flip_normals()
bpy.ops.object.select_all(action='DESELECT'); case.select_set(True); room_.select_set(True); bpy.context.view_layer.objects.active = case; bpy.ops.object.join(); [setattr(f, 'use_smooth', True) for f in case.data.polygons]; case.data.set_sharp_from_angle(angle=rad(38))
[rod(1.0, .26, x, y, -.15, FINE, base, n=40, bevel=.06) for x in (-20, 20) for y in (-21, 21)]
for z, q in ((.95, .85), (2.5, .72), (3.85, .6)): pipe([(-BW / 2 + 1.1, yf + .12, z), (BW / 2 - 1.1, yf + .12, z)], q, FINE, base, 2); [drop(q * 1.02, s * (BW / 2 - 1.1), yf + .12, z, FINE, base) for s in (-1, 1)]  # the thick rolls along the front lip
done(slab('shadow', BW - .5, BD - .3, 1.6, -.95, .0, base, n=8, hole=(BW - 3.4, BD - 3.4, 1, 0, 0)), solid_('under', '#0a0a0b', .7), .05, 2)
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
s_h = s_[s_.index('def sheet('):s_.index('# ---- keyboard: their own')]; exec(compile(s_h, 'sheet', 'exec'))
def cbox(x, y, z, w, e, h, m=FINE, bev=.4): return mod(x, y, z, w, e, h, m, bev)
def cyl(q, h, x, y, z, m, ax='Z', b=None): return rod(q, h, x, y, z, m, base, ax, 44, b or q * .16)
# one glossy black drive floating on the left with open space round it, a smoked end you can half see through, a smaller block under it
mod(-16.2, 12.4, 5.6, 9.6, 17, 5.0, JET, .16); mod(-16.2, 2.7, 5.7, 9.4, 2.2, 4.8, SMOKE, .16); mod(-16.2, 1.2, 5.6, 9.6, .7, 5.0, JET, .1); mod(-15.0, 13.2, 1.7, 6.2, 11, 3.8, JET, .2); mod(-15.0, 6.6, 1.8, 6.0, 1.9, 3.6, CHR, .14)
box(-21.03, 14, 7.0, .06, 9, .08, CHR, base, 0); box(-21.03, 14, 9.6, .06, 12, .06, SAT, base, 0); [cyl(.22, .14, -21.05, y, z, CHR, 'X') for y in (5, 20) for z in (6.3, 9.9)]
for z in (5.62, 10.56): box(-21.0, 12.4, z, .09, 16.6, .07, EDGE, base, 0)
for y in (9.5, 16.5): box(-21.03, y, 5.8, .06, .07, 4.6, EDGE, base, 0)
mod(-20.6, 18.4, 6.6, 1.1, 3.4, 2.8, SMOKE, .1); mod(-20.7, 6.4, 6.6, .9, 3.0, 2.6, SAT, .1)
cbox(-16.4, 15.6, 10.75, 7.4, 8, 1.3, FINE, .5); cyl(1.0, 3.6, -18.2, 7.4, 12.6, FINE); cyl(.62, 3.2, -18.2, 7.4, 12.4, SMOKE); cyl(.9, 3.0, -15.4, 8.6, 12.2, CHR); hoop(5.2, 4.0, 1.9, .42, (-13.6, 4.4, 11.2), (0, 0, 0), base); hoop(4.0, 3.0, 1.4, .2, (-13.6, 4.4, 11.7), (0, 0, 0), base); drop(.8, -19.8, 3.4, 11.4, FINE, base)
for y, w in ((7.2, 1.0), (13.0, 2.6)): box(-21.05, y, 8.0, .05, w, .5, SAT, base, .01)
[box(-21.05, 12.0 + i * .34, 6.4, .05, .12, 1.0, CHR, base, 0) for i in range(8)]; [drop(.42, -21.4, y, z, FINE, base, (.6, 1, 1.3)) for y, z in ((10.4, 8.8), (15.2, 7.2), (19.6, 9.6))]
# melted folds where the monitor sits down into the base: loose loops of clear plastic running round the seam
Rf = random.Random(4)
for q in range(6):
    cu = bpy.data.curves.new('fold', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .24 + Rf.random() * .34; cu.bevel_resolution = 5; P_ = ring(W + .2 - q * .9, 2 * 13.6 - q * .7, 3.2, 5, 1.0, 10.2); n_ = [P_[0]]
    for a in P_[1:] + P_[:1]:
        b = n_[-1]; k_ = max(1, int(math.hypot(a[0] - b[0], a[1] - b[1]) / 4.2)); n_ += [(b[0] + (a[0] - b[0]) * f / k_, b[1] + (a[1] - b[1]) * f / k_) for f in range(1, k_ + 1)]
    sp_ = cu.splines.new('NURBS'); sp_.points.add(len(n_) - 2); sp_.use_cyclic_u = True; sp_.order_u = 4
    for pt, a in zip(sp_.points, n_): pt.co = (a[0] + Rf.uniform(-.42, .42), a[1] + Rf.uniform(-.42, .42), BH + .15 + Rf.uniform(-.25, .5), 1); pt.radius = Rf.uniform(.55, 1.35)
    cu.materials.append(FINE); link(bpy.data.objects.new('fold', cu), base)
for x, y, q in ((-22.6, 2, 1.0), (-22.8, 9, .7), (-21.8, 18, .85), (-14, -3.0, .6), (4, -3.1, .75), (17, -3.0, .65), (24.0, 6, .9), (24.0, 15, .7)): drop(q, x, y, BH + .35, FINE, base, (1.2, 1.2, .8))
# a stack of clear bottles low on the near corner, where the photo is busiest
for x, y, q, h in ((-19.2, -.8, 1.35, 6.0), (-16.4, -1.0, .95, 4.4), (-20.4, 1.6, .7, 8)): cyl(q, h, x, y, 1.1 + h / 2, FINE, b=q * .5); cyl(q * .55, h * .6, x, y, 1.3 + h * .3, [CHR, SMOKE, FINE][int(q * 7) % 3])
pipe([(-20.8, -2.4, 1.6), (-21.4, -.9, 4.4), (-20.6, -.6, 9.4), (-18.6, .2, 12.6), (-14.8, 2.0, 13.6), (-11, 3.0, 12.4)], .3, FINE, base); pipe([(-18, -2.6, 1.4), (-17.4, -1.6, 4.4), (-15.4, -.6, 8.0), (-13.6, .4, 9.0)], .2, RUBR, base)
# across the front of the block: one slim unit in four different finishes, stopping short so the right side stays clear
yF = BF + 2.5
mod(-9.4, yF + .9, 8.2, 8.4, 1.8, 5.2, GLOSS, .14); mod(-2.6, yF + 1.0, 8.4, 4.8, 1.7, 4.9, SMOKE, .14); mod(3.6, yF + 1.0, 8.2, 6.8, 1.8, 5.2, GLOSS, .14); mod(-2.6, yF + 3.0, 9.0, 3.6, 1.2, 3.4, PALE, .12)
for x in (-11.4, -8.4): cyl(1.12, .5, x, yF - .15, 11.0, FINE, 'Y', .16); cyl(.86, .3, x, yF - .02, 11.0, CHR, 'Y'); cyl(.6, .4, x, yF - .06, 11.0, PLAS, 'Y'); cyl(.16, .5, x, yF - .1, 11.0, CHR, 'Y')
box(-6.4, yF - .04, 9.0, .9, .06, 3.4, SAT, base, .02); box(-9.6, yF - .04, 12.7, 6.6, .05, .1, CHR, base, 0)
mod(.7, yF + .2, 9.3, 1.0, .9, 3.4, CHR, .12); cbox(3.8, yF - .2, 11.0, 4.6, .7, 1.5, FINE, .24); box(3.8, yF - .06, 9.3, 4.4, .06, .9, SAT, base, .03); [box(2.0 + i * .5, yF - .1, 9.45, .2, .05, .6, PLAS, base, 0) for i in range(8)]; box(4, yF - .04, 12.9, 5.4, .05, .09, INK, base, 0)
for x, z, q in ((-13.6, 9.4, .55), (.7, 8.6, .5), (7.0, 9.2, .62), (-5.6, 13.6, .42)): drop(q, x, yF - .3, z, FINE, base)
# a hanging cluster of small clear and dark parts, then nothing: the last stretch is just clear plastic
for x, z, q, h, m in ((9.4, 12.6, 1.0, 2.6, GLOSS), (11.4, 12.2, .8, 3.4, FINE), (12.8, 13.0, .9, 1.9, CHR), (14.6, 12.4, .75, 3.0, SMOKE), (10.6, 10.0, .5, 1.6, FINE), (13.8, 10.2, .42, 1.8, PLAS)): cyl(q, h, x, yF + 1.4, z, m)
[drop(.5 - i * .05, 9.2 + i * 1.3, yF + .9, 10.6 - (i % 2) * .8, FINE, base) for i in range(5)]; cyl(.45, 6.6, 12.2, yF + 1.8, 14.6, SAT, 'X')
# further back: pale and see-through, so light comes through from behind
mod(2, 17, 1.7, 12, 9, 2.0, PALE, .2); mod(1, 17.5, 4.0, 8, 7, 4.6, MIST, .4); mod(-4.6, 11, 1.8, 3.2, 3.2, 5.4, SAT, .2); [cyl(.55, 3.0, -1.6 + i * 1.4, 10.6, 3.4, [CHR, FINE, PLAS, FINE, CHR, SMOKE][i]) for i in range(6)]
mod(15.6, 15, 1.7, 9.6, 12, 3.4, GLOSS, .18); mod(15.6, 15, 5.4, 8.4, 10.6, .7, CHR, .1); cbox(15.4, 15, 6.4, 7.6, 9.4, 3.2, FINE, .6); mod(15.0, 15, 6.9, 4.2, 5.4, 1.8, SAT, .2); [cyl(.6, 2.6, 19.4, 6.0 + i * 1.7, 7.6, [CHR, FINE, SMOKE, CHR][i]) for i in range(4)]; pipe([(19.6, 4, 2), (20.8, 2.4, 6), (20.4, 2.6, 11), (18, 5, 13.4), (13, 8, 13)], .26, RUBR, base)
cyl(.95, .7, -BW / 2 - .05, -9.6, 4.0, BLU, 'X', .12); drop(.8, -BW / 2 - .35, -9.6, 4.0, ORG, base, (.3, 1, 1))
for y, q in ((-14, .5), (-7.4, .7)): cyl(q, 3.0, -20.6, y, 2.6, FINE); drop(q * .7, -20.6, y, 2.4, FINE, base)

# ---- the keyboard: a full layout at real size. Tall dished keycaps, each row cut to its own height and slope, printed, on switches you can see from the side
PB = picture('board', os.path.join(A['tex'], 'main.png'), .42, os.path.join(A['tex'], 'main-h.png')) if A['tex'] else solid_('board', '#10241c', .45)
CAP, CAPB = solid_('cap', '#dcdad2', .5, 0, .35, 150, .0011), solid_('cap black', '#131314', .5, 0, .35, 150, .0011); INKD, INKL = solid_('print dark', '#161618', .55), solid_('print light', '#eeeeea', .55); CAPG = solid_('cap grey', '#85878a', .5, 0, .35, 150, .0011)
SCULPT = [(1.34, -.20), (1.34, -.20), (1.16, -.11), (1.06, .0), (1.12, .10), (1.12, .10)]  # height and slope, back row to front
glyph_ = {}
def loops_of(c, thin=False):  # one letter as clean flat triangles, 1 unit tall
    key_ = (c, thin)
    if key_ in glyph_: return glyph_[key_]
    import pathops
    A_, B_ = L.DATA['thin'].get(c), L.DATA['heavy'].get(c)
    if not A_: glyph_[key_] = (.3, [], []); return glyph_[key_]
    k = float(A['bold']) * (.62 if thin else 1); mix_ = lambda a, b: a + (b - a) * k; path = pathops.Path(); pen = path.getPen()
    for a, b in zip(A_[1], B_[1]):
        q = [(mix_(u[0], v[0]) * 1000, mix_(u[1], v[1]) * 1000) for u, v in zip(a, b)]
        if len(q) > 2: pen.moveTo(q[0]); [pen.lineTo(z) for z in q[1:]]; pen.closePath()
    path.simplify(fix_winding=True); cu = bpy.data.curves.new('g', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    for c_ in path.contours:
        q = [z for _, w in c_.segments for z in w]; q = q[:-1] if q and q[0] == q[-1] else q
        if len(q) > 2: sp = cu.splines.new('POLY'); sp.points.add(len(q) - 1); sp.use_cyclic_u = True; [setattr(a, 'co', (z[0] / 1000, z[1] / 1000, 0, 1)) for a, z in zip(sp.points, q)]
    o = link(bpy.data.objects.new('g', cu)); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); glyph_[key_] = (mix_(A_[0], B_[0]), [tuple(v.co) for v in me.vertices], [tuple(f.vertices) for f in me.polygons]); bpy.data.objects.remove(o); return glyph_[key_]
def dense(w, h, r, n):  # a rounded outline with points along its straight sides too, so the dished top is a true curve
    P_ = ring(w, h, r, n); out_ = []
    for a, b in zip(P_, P_[1:] + P_[:1]): k_ = 9 if math.hypot(a[0] - b[0], a[1] - b[1]) > .3 * min(w, h) or (n == 5 and P_.index(a) % 6 == 5) else 1; out_ += [(a[0] + (b[0] - a[0]) * f / k_, a[1] + (b[1] - a[1]) * f / k_) for f in range(k_)]
    return out_
prints = {0: ([], []), 1: ([], [])}
def keycap(x, y, wu, row, label, dark, sit):
    dark = {'white': False, 'grey': False, 'black': True}.get(A['keys'], dark); body = CAPG if A['keys'] == 'grey' else CAPB if dark else CAP
    w, e = wu * U1 - .095, U1 - .095; h, sl = SCULPT[row]; tw, te = w - .52, e - .56; space = label == ' '; dish = -.05 if space else .085; hx, hy = tw / 2, te / 2
    top = lambda a, b: h - b * sl - dish * (1 - min(1, ((a / hx) ** 2 if wu < 1.4 else 0) + (b / hy) ** 2)); bm = bmesh.new(); R_ = []
    for k in range(7): t = k / 6; q = t ** .8; R_.append([(a, b, t * (h - .07 - b * sl) if t else 0) for a, b in dense(w + (tw + .1 - w) * q, e + (te + .1 - e) * q, .13 + .12 * q, 5)])
    for k in (1, 2, 3): t = k / 3 * pi / 2; g = .1 * (1 - math.sin(t)); R_.append([(a, b, top(a, b) - .06 * (1 - math.sin(t))) for a, b in dense(tw + g, te + g, .25, 5)])
    for f in (.94, .86, .76, .64, .5, .35, .18): R_.append([(a * f, b * f, top(a * f, b * f)) for a, b in dense(tw, te, .25, 5)])
    V = [[bm.verts.new(v) for v in r_] for r_ in R_]
    for A_, B_ in zip(V, V[1:]): [bm.faces.new((A_[i - 1], A_[i], B_[i], B_[i - 1])) for i in range(len(A_))]
    bm.faces.new(V[-1]); bm.faces.new(V[0][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('cap'); bm.to_mesh(me); bm.free(); [setattr(f, 'use_smooth', True) for f in me.polygons]; me.materials.append(body); o = link(bpy.data.objects.new('cap', me), kb); o.location = (x, y, sit)
    pv, pf = prints[1 if dark or A['keys'] == 'grey' else 0]
    def word(s, size, px, py, al):  # print follows the dished top
        small = size < .35; ad = [loops_of(c, small)[0] * size + (.022 if small else .012) for c in s]; u_ = px - sum(ad) * (.5 if al == 0 else 0 if al < 0 else 1)
        for c, n in zip(s, ad): _, vs, fs = loops_of(c, small); b0 = len(pv); pv.extend([(x + u_ + a * size, y + py + b * size, sit + top(u_ + a * size, py + b * size) + .006) for a, b, _ in vs]); pf.extend([tuple(b0 + i for i in f) for f in fs]); u_ += n
    if isinstance(label, tuple): word(label[0], .42, -hx + .15, hy - .46, -1); word(label[1], .42, -hx + .15, -hy + .13, -1)
    elif label in ('up', 'down', 'left', 'right'): a0 = dict(up=1, left=2, down=3, right=0)[label] * pi / 2; b0 = len(pv); pv.extend([(x + .17 * math.cos(a0 + q * 2 * pi / 3), y + .17 * math.sin(a0 + q * 2 * pi / 3), sit + top(0, 0) + .012) for q in range(3)]); pf.append((b0, b0 + 1, b0 + 2))
    elif len(label) == 1 and label != ' ': word(label, .62, -hx + .15, hy - .60, -1)
    elif label.strip(): word(label, .31, -hx + .1, -hy + .15 if wu > 1.1 else hy - .36, -1)
    if label in ('F', 'J'): box(x, y - hy + .2, sit + top(0, -hy + .2) - .01, .36, .05, .035, body, kb, .01)
    if label == 'caps lock': rod(.055, .04, x + hx - .2, y + hy - .2, sit + top(hx - .2, hy - .2) + .0, solid_('led', '#e9efe9', .3), kb, n=16, bevel=.01)
    for q in ([0] if wu < 2 else [-(3.0 if space else .62) * U1, 0, (3.0 if space else .62) * U1]):  # the switch under it
        big = q == 0; box(x + q, y, -WELL[2] + .12, 1.42 if big else .7, 1.42 if big else .9, .5, PLAS if big else MIST, kb, .06); box(x + q, y, -WELL[2] + .6, 1.02 if big else .4, 1.02 if big else .5, .16, SMOKE if big else CHR, kb, .05); box(x + q, y, -WELL[2] + .7, .42, .42, .34, ORG if big else CHR, kb, .03)
X0, Y0 = -18.25 / 2 * U1, KY + 6.25 / 2 * U1; SIT = -WELL[2] + .82
def run(row, items, x=0.):
    y = Y0 - (row + .5 + (.25 if row else 0)) * U1
    for it in items:
        if isinstance(it, (int, float)): x += it; continue
        lab, wu, dk = it; keycap(X0 + (x + wu / 2) * U1, y, wu, row, lab, dk, SIT); x += wu
k1 = lambda s, d_=False: [(c, 1, d_) for c in s]; two = lambda a, b: [(p_, 1, False) for p_ in zip(a, b)]; m = lambda n, w: (n, w, True)
run(0, [m('esc', 1), 1] + [m('F%d' % i, 1) for i in (1, 2, 3, 4)] + [.5] + [('F%d' % i, 1, False) for i in (5, 6, 7, 8)] + [.5] + [m('F%d' % i, 1) for i in (9, 10, 11, 12)] + [.25] + [m(n, 1) for n in ('print', 'scroll', 'pause')])
run(1, two('~!@#$%^&*()_+', '`1234567890-=') + [m('delete', 2), .25] + [m(n, 1) for n in ('insert', 'home', 'PG UP')])
run(2, [m('tab', 1.5)] + k1('QWERTYUIOP') + two('{}', '[]') + [(('|', '\\'), 1.5, True), .25] + [m(n, 1) for n in ('clear', 'end', 'PG DN')])
run(3, [m('caps lock', 1.75)] + k1('ASDFGHJKL') + two(':"', ";'") + [m('return', 2.25)])
run(4, [m('shift', 2.25)] + k1('ZXCVBNM') + two('<>?', ',./') + [m('shift', 2.75), 1.25, m('up', 1)])
run(5, [m('control', 1.25), m('option', 1.25), m('command', 1.25), (' ', 6.25, False), m('command', 1.25), m('option', 1.25), m('fn', 1.25), m('control', 1.25), .25, m('left', 1), m('down', 1), m('right', 1)])
for k_, (pv, pf) in prints.items(): me = bpy.data.meshes.new('print'); me.from_pydata(pv, [], pf); me.materials.append(INKL if k_ else INKD); link(bpy.data.objects.new('print', me), kb)
done(slab('plate', WELL[0] - .12, WELL[1] - .12, .4, -WELL[2] + .4, -WELL[2] + .52, kb, 0, KY, n=6), solid_('plate', '#5c5f61', .38, .9, .2, 6, .003, stretch=(1, 30, 1)), .02, 2); o = sheet(0, KY, 0, WELL[0] - .3, WELL[1] - .3, PB, kb); o.location.z = -WELL[2] + .05
for x in (-WELL[0] / 2 + .32, -6.2, 6.2, WELL[0] / 2 - .32): [rod(.13, .07, x, KY + s_y * (WELL[1] / 2 - .22), -WELL[2] + .55, CHR, kb, n=20, bevel=.02) for s_y in (-1, 1)]
loop(WELL[0] + .35, WELL[1] + .35, .6, .02, .13, FINE, kb, 0, KY)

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
done(slab('unit', SW + .44, SH + .44, 1.35, -3.6, -2.62, mon, sx, sy, n=12), PLAS, .02, 2); scr = slab('screen', SW, SH, 1.15, -2.6, -2.59, mon, sx, sy, n=14); scr.data.materials.append(glow(image=os.path.join(here, '../../site/assets/work/laptop-screen.webp'))); uv = scr.data.uv_layers.new(); k = min(SW / L.PIC, SH)
for l in scr.data.loops: v = scr.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (.5 + (v.x - sx) / (k * L.PIC), .5 + (v.y - sy) / k)
# behind the screen: a dark chassis with coils and capacitors, wires looping down the open left side
def mm(x, y, z0, z1, w, h, m=PLAS, r=.4): return done(slab('mm', w, h, r, z0, z1, mon, x, y, n=5), m, .14, 3)
mm(sx, sy, -5.2, -3.7, SW - 1, SH - 1, DARK, 1); mm(-3, 0, -13.5, -5.3, 9, 10, GREY, 1); mm(-3, 0, -20.5, -13.6, 3.0, 3.0, DARK, 1.2); rod(1.0, 5, -3, 0, -20.6, ZINC, mon, 'Z', 48, .2); mm(9.6, -1, -11, -5.3, 8, 17, DARK); 
# the tall stack you see through the open left side: a glossy black spine with clear pods, a bulb and drops moulded over it
sm = lambda x, y, z0, z1, w, h, m=PLAS, r=.4: done(slab('mm', w, h, r, z0, z1, st, x, y, n=5), m, .14, 3)
st = empty('stack', mon); st.location = (0, 0, -3.8)
def mrod(q, h, x, y, z, m, ax='Z', b=None): return rod(q, h, x, y, z, m, st, ax, 44, b or q * .16)
sm(-16.4, -1.2, -12.0, -5.4, 7.6, 21, GLOSS); sm(-17.0, .8, -15.2, -12.1, 5.6, 12.6, GLOSS); sm(-17.6, 8.6, -15.4, -10.2, 4.6, 3.4, MIST, .5); sm(-20.1, 8.4, -13.6, -12.6, .1, .8, RED2, .04); sm(-17.4, 11.4, -13.6, -9, 3.6, 1.4, CHR)
for x, y, z0, z1, w, h in ((-20.6, 4.0, -14.8, -8.2, 1.7, 5.2),): done(slab('pod', w, h, .8, z0, z1, st, x, y, n=8), FINE, .5, 5); sm(x + .3, y, z0 + 1.2, z1 - 1.2, .5, h - 1.8, SMOKE, .2)
for y, z, q, h in ((-1.6, -13.2, .95, 3.0), (-.6, -9.8, .6, 2.2), (-5.4, -9.4, .8, 2.4)): mrod(q, h, -20.8, y, z, FINE, 'Y', q * .8); mrod(q * .45, h * .7, -20.8, y - .2, z, CHR, 'Y')
for y, z, q in ((1.0, -8.0, .55), (-3.4, -11.6, .42), (6.9, -9.2, .5), (-4.4, -7.6, .6)): drop(q, -20.8, y, z, FINE, st, (.7, 1.5, 1))
mrod(1.15, 1.3, -21.0, -4.4, -14.6, PLAS, 'X', .3); sm(-18.6, -8.0, -13.6, -7.4, 3.4, 3.0, SMOKE); mrod(.8, 4.4, -19.4, -11.2, -9.6, FINE, 'Y'); mrod(.4, 3.4, -19.4, -11.2, -9.6, CHR, 'Y'); mrod(1.0, .7, -19.4, -13.2, -9.6, CHR, 'Y'); [sm(-20.6, 1.0 - i * .34, -7.6, -5.9, .5, .12, CHR, .04) for i in range(12)]
pipe([(-21.4, -4.3, -14.8), (-21.8, -3.8, -17.0), (-21.8, -6.4, -19.0), (-21.6, -9.6, -18.4), (-21.6, -9.4, -17.0), (-21.6, -5.6, -15.4)], .23, RUBR, st); pipe([(-21.4, -4.6, -14.8), (-21.6, -5.4, -16.4), (-21.4, -9.4, -16.0), (-20.8, -13.2, -13.2), (-20.0, -13.8, -10.6), (-19.4, -12.6, -9.2)], .23, RUBR, st)
pipe([(-19, 9.8, -14.4), (-19.6, 12.6, -13.6), (-18, 14.6, -11), (-15, 15.2, -8)], .42, FINE, st)
mm(-16.6, -1.0, -9.6, -5.4, 7.4, 20, GLOSS); mm(-19.9, 7.0, -8.6, -6, 1.0, 4.6, SAT, .3); mm(-20.4, -8.4, -9.0, -6.2, .8, 5.0, CHR, .2)
# from behind: a copper winding, a small round board on the neck, sockets, fine wiring
for i in range(9): rod(3.9 - i * .16, .3, -3, 0, -13.9 - i * .42, COPR if i % 4 else PLAS, mon, 'Z', 64, .1)
rod(2.6, .3, -3, 0, -21.4, solid_('neck', '#1d3a2c', .45), mon, 'Z', 48, .05); [rod(.24, 1.1, -3 + 1.7 * math.cos(a), 1.7 * math.sin(a), -21.9, CHR, mon, 'Z', 20, .06) for a in [i * pi / 4 for i in range(8)]]; rod(.8, 1.4, -3, 0, -22.2, FINE, mon, 'Z', 36, .25)
for a, b in ((-1, .3), (1, -.2), (-.6, -.8)): pipe([(-3 + a * 1.5, b * 2, -22.2), (-3 + a * 4, b * 5 + 1, -22.6), (-3 + a * 7.4, b * 7 - 1, -19), (-3 + a * 8.6, b * 9, -13), (-3 + a * 8, b * 8, -9)], .19, RUBR if a < 0 else REDP, mon)
for x, y, w, h, m_ in ((6.2, 6.4, 3.4, 2.4, SAT), (6.4, 2.8, 2.8, 2.8, GLOSS), (10.6, -5.6, 3.0, 3.4, CHR), (-9.4, -6.4, 3.4, 2.6, SAT), (2.6, -6.2, 3.0, 1.8, PALE)): mm(x, y, -13.2, -10.6, w, h, m_)
for i in range(6): rod(.55, 2.4, 5.6 + i * 1.35, -10.2, -11.6, [CHR, FINE, PLAS, SAT, FINE, CHR][i], mon, 'Z', 32, .1)
for i in range(10): mm(8.2, 9.6 - i * .36, -13.0, -9.0, 5.2, .13, SAT, .05)
for x, w, m_ in ((-19, 2.2, CHR), (-15.6, 3.0, PLAS), (-11.6, 2.0, SAT), (-8.6, 2.0, SAT), (-4.4, 3.6, PLAS), (.6, 2.2, CHR)): mod(x, yb - 1.9, 2.0, w, 1.2, 1.5, m_, .1); box(x, yb - 1.26, 2.4, w * .6, .06, .7, PLAS if m_ is not PLAS else CHR, base, .03)
rod(2.5, .8, -13.6, yb - 2.2, 7.6, PLAS, base, 'Y', 60, .15); rod(2.1, .9, -13.6, yb - 2.2, 7.6, SMOKE, base, 'Y', 60, .1); [box(-13.6 + 1.2 * math.cos(a), yb - 1.7, 7.5 + 1.2 * math.sin(a), 1.5, .1, .2, SAT, base, .02) for a in [i * pi / 3.5 for i in range(7)]]; rod(.6, 1.0, -13.6, yb - 2.1, 7.6, CHR, base, 'Y', 36, .12)

# and on the right side
mm(17.0, -1.5, -13.0, -5.4, 7.6, 18, GLOSS); mm(18.4, 0, -15.6, -13.1, 5.0, 9, SMOKE); mm(18.6, 8.6, -12.8, -7, 6, 2.2, ZINC); mm(21.2, 2.0, -12.0, -8, .5, 5.4, SAT, .3); [mm(20.6, -6.4 - i * .45, -13, -6.6, 2.4, .13, ZINC, .05) for i in range(9)]; [rod(.95, 3.0, 21.0, -3.4, -12.6 + i * 2.3, [ZINC, PLAS, ZINC][i], mon, 'Y', 40, .2) for i in range(3)]
pipe([(21, 5, -13.4), (21.8, 4.4, -17), (21.6, -.5, -20), (21.4, -6, -19), (20.6, -9.4, -14)], .27, RUBR, mon); done(slab('wrap', 3.0, 7.6, 1.2, -14, -6.8, mon, 21.5, 2.4, n=8), FINE, .7, 5)


# ---- camera, matched to the photo
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 0, 1), rad(float(A['spin']))); cam = link(bpy.data.objects.new('c', bpy.data.cameras.new('c'))); scn.camera = cam; e = rad(float(A['tip'])); dist = 210; mid = Vector([float(v) for v in A['aim'].split(',')]); cam.location = mid + Vector((0, -math.cos(e) * dist, math.sin(e) * dist)); cam.rotation_euler = (pi / 2 - e, 0, 0); cam.data.sensor_fit = 'HORIZONTAL'; cam.data.lens_unit = 'FOV'; cam.data.angle = 2 * math.atan(38.5 / dist / float(A['close']) / 1.04); cam.data.clip_end = 3000
s_l = s_[s_.index('def hide(o)'):s_.index("B = lin(A['bg'])")]; exec(compile(s_l, 'studio', 'exec')); B = lin(A['bg'])[:3]; world = bpy.data.worlds.new('w'); scn.world = world; world.use_nodes = True; bg = world.node_tree.nodes['Background'].inputs; bg[0].default_value = (*B, 1); bg[1].default_value = .8; N_, K_ = world.node_tree.nodes, world.node_tree.links; lp_, m_ = N_.new('ShaderNodeLightPath'), N_.new('ShaderNodeMapRange'); m_.inputs['To Min'].default_value = {'black': .012, 'white': .8}.get(A['stage'], .8); m_.inputs['To Max'].default_value = {'black': .03}.get(A['stage'], .07); K_.new(lp_.outputs['Is Glossy Ray'], m_.inputs['Value']); K_.new(m_.outputs[0], bg[1])  # the studio walls are dark, so clear sides do not wash out what is behind them
bm = bmesh.new(); prof = [(-400, 0), (60, 0), (100, 3), (140, 18), (170, 50), (180, 100), (180, 400)]; P_, G_ = [bm.verts.new((-600, y, z - 1.0)) for y, z in prof], [bm.verts.new((600, y, z - 1.0)) for y, z in prof]; [bm.faces.new((P_[i], G_[i], G_[i + 1], P_[i + 1])) for i in range(len(prof) - 1)]; me = bpy.data.meshes.new('sweep'); bm.to_mesh(me); bm.free(); sw_ = link(bpy.data.objects.new('sweep', me)); s = sw_.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 3; m_, N_, K_ = nodes('backdrop'); N_.clear(); tc, sp, mr, em, df, ad, ou = [N_.new('ShaderNode' + n) for n in ('TexCoord', 'SeparateXYZ', 'MixRGB', 'Emission', 'BsdfDiffuse', 'AddShader', 'OutputMaterial')]; dark, lite = A['stage'] == 'black', A['stage'] == 'white'; K_.new(tc.outputs['Window'], sp.inputs[0]); K_.new(sp.outputs['Y'], mr.inputs['Fac']); mr.inputs['Color1'].default_value = lin('#ffffff' if lite else '#c4c6c1'); mr.inputs['Color2'].default_value = lin('#ffffff' if lite else '#a5a7a2'); K_.new(mr.outputs[0], em.inputs[0]); em.inputs[1].default_value = 0 if dark else 1.0 if lite else .4; df.inputs[0].default_value = lin('#000000' if dark or lite else '#8f908d'); K_.new(em.outputs[0], ad.inputs[0]); K_.new(df.outputs[0], ad.inputs[1]); K_.new(ad.outputs[0], ou.inputs[0]); done(sw_, m_); sw_.visible_glossy = False
light((80, 20, 130), 90, 90, 135000 if A['stage'] == 'black' else 84000, '#fffdf8'); light((-40, 90, 120), 90, 40, 90000, '#fbfcff'); light((-100, -60, 92), 14, 90, 30000)
# black boards and white strips just out of shot: this is what draws the dark and bright lines in clear edges
for at, w, h in (((-74, -30, 30), 30, 120), ((0, -110, 2), 240, 16), ((58, -84, 46), 26, 110), ((100, 40, 40), 60, 120), ((-96, 66, 46), 34, 120), ((-30, -76, 92), 90, 26)): panel(at, w, h, '#000000')
for at, w, h, k in (((-58, -62, 92), 6, 116, 6.5), ((26, -104, 92), 6, 116, 5.5), ((80, -38, 92), 5, 116, 5), ((0, -104, 40), 200, 7, 5)): panel(at, w, h, '#ffffff', k)  # all above eye level: flat sides look down at the floor, so only curved edges catch these
q_ = panel((0, 170, 74), 300, 90, '#c9cbc7', 1.5); q_.visible_transmission = False  # a pale wall behind, seen only as a shine on the top
r = scn.render; r.use_persistent_data = True; r.engine = 'CYCLES'; C = scn.cycles; C.device = 'CPU'; C.samples = int(A['samples']); C.use_adaptive_sampling = True; C.adaptive_threshold = .04; C.use_denoising = True; C.denoising_prefilter = 'ACCURATE'; C.max_bounces = 24; C.transmission_bounces = 22; C.transparent_max_bounces = 24; C.glossy_bounces = 6; C.diffuse_bounces = 2; C.caustics_reflective = C.caustics_refractive = False; C.sample_clamp_indirect = 6
scn.view_settings.view_transform = 'Standard'; r.resolution_x, r.resolution_y = int(A['size']), round(int(A['size']) * 976 / 735); r.filepath = os.path.abspath(out)
if A['blend']: bpy.ops.file.pack_all(), bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(A['blend']), compress=True)
else:
    from bpy_extras.object_utils import world_to_camera_view as see; from PIL import Image, ImageDraw; import numpy as np
    def finish_print():
        # the photo's faded print: warm soft blacks, no pure white, little colour. The screen is left exactly as it is
        im = Image.open(r.filepath).convert('RGB'); w, h = im.size; bpy.context.view_layer.update(); M = scr.matrix_world; facing = (M.to_3x3() @ Vector((0, 0, 1))).normalized().dot((cam.location - M.translation).normalized()); a = np.asarray(im).astype(float); mk = np.zeros((h, w, 1))
        if facing > .3: k = 4; pts = [see(scn, cam, M @ v.co) for v in scr.data.vertices if v.co.z > -2.595]; q = Image.new('L', (w * k, h * k), 0); ImageDraw.Draw(q).polygon([(c.x * w * k, (1 - c.y) * h * k) for c in pts], fill=255); mk = np.asarray(q.resize((w, h), 3))[..., None] / 255.
        mk = np.maximum(mk, np.clip((a[..., 1:2] - np.maximum(a[..., :1], a[..., 2:]) - 60) / 60, 0, 1)); g = a @ [.3, .59, .11]; f = g[..., None] + (a - g[..., None]) * .6; t = np.clip((f / 255 - .07) / (.925 if A['stage'] == 'white' else .88), 0, 1) if A['stage'] != 'black' else np.clip(f - 4, 0, 255) / 251 * 1.12; t = t + .16 * np.sin(2 * np.pi * (t - .5)) * .8 if A['stage'] != 'black' else t; t = np.clip(t, 0, 1) ** {'black': .74, 'white': 1.15}.get(A['stage'], .86)
        lo, hi = {'black': ([0, 0, 0], [250, 251, 251]), 'white': ([30, 28, 28], [255, 255, 255])}.get(A['stage'], ([36, 34, 33], [246, 248, 247])); lo, hi = np.array(lo, float), np.array(hi, float); Image.fromarray((a * mk + (lo + (hi - lo) * t) * (1 - mk)).round().clip(0, 255).astype('uint8')).save(r.filepath)
    n = int(A['frames'])
    for i in range(max(1, n)):  # frames=48 makes a full turn, one picture per step; only=a-b does part of it
        if n:
            a_, b_ = [int(v) for v in A['only'].split('-')] if A['only'] else (0, n - 1); f_ = os.path.abspath(out).replace('.png', f'-{i:02d}.png')
            if not a_ <= i <= b_ or os.path.exists(f_): continue
            r.filepath = f_; root.rotation_quaternion = Q((0, 0, 1), rad(float(A['spin']) - i * 360 / n))
        bpy.ops.render.render(write_still=True); finish_print()
