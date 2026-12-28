# The laptop in clear acrylic with its insides showing, modelled and rendered in Blender. Sizes come from a designer settings
# file, in their own proportions. The screen is the card's own picture, untouched.
# Usage: python clear.py <laptop-designer folder> <settings.json> <out.png> [studio|dark] [samples] [size] [blend]    (needs: pip install bpy)
import bpy, bmesh, json, math, os, random, sys
from mathutils import Matrix, Vector, Quaternion as Q
des, sf, out = sys.argv[1:4]; room = sys.argv[4] if len(sys.argv) > 4 else 'studio'; samples = int(sys.argv[5]) if len(sys.argv) > 5 else 64; size = int(sys.argv[6]) if len(sys.argv) > 6 else 900
sys.path.insert(0, os.path.join(des, 'blender')); import laptop_from_settings as L
S = json.load(open(sf)); S = S.get('settings', S); rad, pi, R = math.radians, math.pi, random.Random(11)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
lin = lambda h: [((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92 for c in [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]] + [1]
W, D, T = S['width'], S['depth'], S['baseThick']; LH, LT, WALL = S['lidHeight'], S['lidThick'], .2; SPILL = .05  # centimetres, and how much of the screen's green the clear parts pick up


def link(o, p=None): scn.collection.objects.link(o); o.parent = p; return o
def empty(n, p=None): return link(bpy.data.objects.new(n, None), p)


root = empty('root'); base = empty('base', root); lid = empty('lid', root)


# ---- materials
def mat(c, rough=.5, metal=0, coat=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; I = m.node_tree.nodes['Principled BSDF'].inputs; I['Base Color'].default_value = lin(c); I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Coat Weight'].default_value = coat; return m


def clear(rough=0, tint=(1, 1, 1), wavy=0):
    # real glass for what you see; shadows pass through it, so the insides stay lit
    m = bpy.data.materials.new('clear'); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear(); g, t, x, lp, o = [N.new('ShaderNode' + n) for n in ('BsdfGlass', 'BsdfTransparent', 'MixShader', 'LightPath', 'OutputMaterial')]
    g.inputs['IOR'].default_value = 1.49; g.inputs['Roughness'].default_value = rough; g.inputs['Color'].default_value = (*tint, 1); t.inputs[0].default_value = (.96, .97, .97, 1); K.new(lp.outputs['Is Shadow Ray'], x.inputs[0]); K.new(g.outputs[0], x.inputs[1]); K.new(t.outputs[0], x.inputs[2]); K.new(x.outputs[0], o.inputs[0])
    if wavy: n, b, c = N.new('ShaderNodeTexNoise'), N.new('ShaderNodeBump'), N.new('ShaderNodeTexCoord'); n.inputs['Scale'].default_value = .16; n.inputs['Detail'].default_value = 1; K.new(c.outputs['Object'], n.inputs['Vector']); K.new(n.outputs[0], b.inputs['Height']); b.inputs['Strength'].default_value = wavy; b.inputs['Distance'].default_value = 1.2; K.new(b.outputs[0], g.inputs['Normal'])
    return m


def glow(c=None, image=None):
    m = bpy.data.materials.new('glow'); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear(); e, o = N.new('ShaderNodeEmission'), N.new('ShaderNodeOutputMaterial'); K.new(e.outputs[0], o.inputs[0])
    if not image: e.inputs[0].default_value = lin(c); return m
    i = N.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(image)); i.extension = 'CLIP'; x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; K.new(i.outputs[1], x.inputs['Factor']); x.inputs['A'].default_value = lin('#3cf249'); K.new(i.outputs[0], x.inputs['B']); K.new(x.outputs['Result'], e.inputs[0]); lp, b = N.new('ShaderNodeLightPath'), N.new('ShaderNodeMath'); b.operation = 'MAXIMUM'; K.new(lp.outputs['Is Camera Ray'], b.inputs[0]); b.inputs[1].default_value = SPILL; K.new(b.outputs[0], e.inputs[1]); return m


GLASS = clear(0, (.93, .955, .955)); BLACK, SOOT, STEEL, DARKM, WHITE, GOLD, SILV = mat('#0b0b0d', .35, 0, .3), mat('#26272b', .5), mat('#d9dbe0', .16, 1), mat('#5b5e66', .3, 1), mat('#f1efea', .42, 0, .2), mat('#b98a4a', .3, 1), mat('#aeb1b8', .35, 1); RED, BLUE, LABEL = mat('#e5322d', .4), mat('#3f86e8', .4), mat('#d9d7d2', .6)


# ---- shapes
def done(o, m, bevel=0, seg=4, smooth=True):
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = rad(35)
    for p in o.data.polygons: p.use_smooth = smooth
    if smooth: n = o.modifiers.new('n', 'WEIGHTED_NORMAL'); n.keep_sharp = False
    o.data.materials.append(m); return o


def ring(w, h, r, n, cx=0, cy=0): return [(cx + sx * (w / 2 - r) + r * math.cos(a), cy + sy * (h / 2 - r) + r * math.sin(a)) for q, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]) for a in [pi / 2 * (q + i / n) for i in range(n + 1)]]


def slab(name, w, h, r, z0, z1, p, cx=0, cy=0, n=10, inside=None, hole=None):
    # a rounded plate; inside (inset, z0, z1) hollows it out, hole (w, h, r, cx, cy) goes right through
    bm = bmesh.new()
    def solid(pts, a, b, flip=False, cut=None):
        A, B = [bm.verts.new((*q, a)) for q in pts], [bm.verts.new((*q, b)) for q in pts]; k = len(pts); F = []
        for i in range(k): j = (i + 1) % k; F.append(bm.faces.new((A[i], A[j], B[j], B[i])))
        if cut:
            C, E = [bm.verts.new((*q, a)) for q in cut], [bm.verts.new((*q, b)) for q in cut]
            for i in range(k): j = (i + 1) % k; F += [bm.faces.new((C[j], C[i], E[i], E[j])), bm.faces.new((A[j], A[i], C[i], C[j])), bm.faces.new((B[i], B[j], E[j], E[i]))]
        else: F += [bm.faces.new(A[::-1]), bm.faces.new(B)]
        if flip: [f.normal_flip() for f in F]
    solid(ring(w, h, r, n, cx, cy), z0, z1, cut=ring(hole[0], hole[1], hole[2], n, hole[3], hole[4]) if hole else None)
    if inside: i, a, b = inside; solid(ring(w - 2 * i, h - 2 * i, max(.1, r - i), n, cx, cy), a, b, True)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return link(bpy.data.objects.new(name, me), p)


def box(x, y, z, w, d, h, m, p, bevel=.05, turn=0): o = slab('box', w, d, min(.06, w * .2, d * .2), 0, h, p, n=2); o.location = (x, y, z); o.rotation_euler = (0, 0, turn); return done(o, m, min(bevel, h * .3, w * .2, d * .2), 2)
def rod(r, h, x, y, z, m, p, axis='Z', n=32, bevel=0):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r, depth=h); me = bpy.data.meshes.new('rod'); bm.to_mesh(me); bm.free(); o = link(bpy.data.objects.new('rod', me), p); o.location = (x, y, z); o.rotation_euler = {'X': (0, pi / 2, 0), 'Y': (pi / 2, 0, 0), 'Z': (0, 0, 0)}[axis]; return done(o, m, bevel or r * .12, 3)
def drop(r, x, y, z, m, p, sq=(1, 1, 1)): bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=20, radius=r); me = bpy.data.meshes.new('drop'); bm.to_mesh(me); bm.free(); o = link(bpy.data.objects.new('drop', me), p); o.location = (x, y, z); o.scale = sq; return done(o, m)
def wire(pts, r, m, p, flat=1):
    cu = bpy.data.curves.new('wire', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 6; s = cu.splines.new('NURBS'); s.points.add(len(pts) - 1); s.order_u = 4; s.use_endpoint_u = True
    for a, b in zip(s.points, pts): a.co = (*b, 1)
    cu.materials.append(m); o = link(bpy.data.objects.new('wire', cu), p); return o
def screw(x, y, z, p, r=.24, down=1.4): # a clear post with a steel screw in it, like the bosses in moulded cases
    rod(r * 2.1, down, x, y, z - down / 2 - .05, GLASS, p, bevel=.12); rod(r, .18, x, y, z - .12, STEEL, p, bevel=.05); rod(r * .5, down * .8, x, y, z - down * .5, SILV, p, n=20)


# ---- base: a hollow clear case, everything else sits inside it
cr = S['corner']; E = max(.12, S['edge']); done(slab('case', W, D, cr, 0, T, base, n=16, inside=(WALL, WALL, T - WALL)), GLASS, E, 5); fl = WALL + .02; H = T - 2 * WALL - .04  # room inside
for x in (-W / 2 + 2.2, W / 2 - 2.2):
    for y in (-D / 2 + 2.0, D / 2 - 2.0): rod(.55, .12, x, y, -.07, SOOT, base, n=40)
# keyboard: their own flat keys, set into the case
ks = dict(S, material='none', letters=True); [ks.setdefault(k, v) for k, v in dict(matKeys=False, matSize=1, matMix=0, mirror=0).items()]
d = L.Sizes(ks); done(slab('tray', d.kw + .5, d.kh + .5, .28, T - .42, T - .1, base, d.kx, d.ky), BLACK, .02, 2); done(slab('well', d.kw + .5, d.kh + .5, .28, T - .1, T + .012, base, d.kx, d.ky), mat('#0d0e10', .55), .01, 2); parts, tops = L.keys(ks); KEY = mat('#17181b', .5); up_ = .03
for m in parts:
    me = bpy.data.meshes.new(m.name); me.from_pydata([(a, b, c + up_) for a, b, c in m.p], [], [(i, i + 1, i + 2) for i in range(0, len(m.p), 3)]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set(m.n); me.materials.append(KEY); link(bpy.data.objects.new(m.name, me), base)
who = []; glyphs = L.letters(ks, tops, who); ink_ = glow('#b9bcc2')
area = lambda l: sum(l[i - 1][0] * l[i][1] - l[i][0] * l[i - 1][1] for i in range(len(l)))
def within(p, l): return sum((l[i - 1][1] > p[1]) != (l[i][1] > p[1]) and p[0] < (l[i][0] - l[i - 1][0]) * (p[1] - l[i - 1][1]) / (l[i][1] - l[i - 1][1]) + l[i - 1][0] for i in range(len(l))) % 2
import pathops
def merged(loops):
    # some letters are drawn as strokes that cross themselves: merge them into clean outlines first (outers one way round, holes the other)
    z, k = loops[0][0][2], 1000.; path = pathops.Path(); pen = path.getPen()
    for l in loops: pen.moveTo((l[0][0] * k, l[0][1] * k)); [pen.lineTo((a[0] * k, a[1] * k)) for a in l[1:]]; pen.closePath()
    path.simplify(fix_winding=True); out = [[(x / k, y / k, z) for x, y in [a for _, q in c.segments for a in q]] for c in path.contours]; out = [l[:-1] if l[0] == l[-1] else l for l in out if len(l) > 2]
    if not out: return loops
    big = max(out, key=lambda l: abs(area(l))); return [l[::-1] for l in out] if area(big) > 0 else out
for loops in map(merged, [[l for l in g if len(l) > 2] for g in glyphs if any(len(l) > 2 for l in g)]):
    # strokes overlap, so each is filled by itself, with only its own holes cut out
    for l in [l for l in loops if area(l) < 0] or loops:
        cu = bpy.data.curves.new('l', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
        for k in [l] + [h for h in loops if h is not l and area(h) > 0 and within(h[0], l)]: q = cu.splines.new('POLY'); q.points.add(len(k) - 1); q.use_cyclic_u = True; [setattr(p, 'co', (a[0], a[1], 0, 1)) for p, a in zip(q.points, k)]
        cu.materials.append(ink_); o = link(bpy.data.objects.new('l', cu), base); o.location.z = l[0][2] + up_ + .004
# trackpad: a thin line of an edge and a light frost, at its real size
done(slab('pad', d.pw, d.ph, .5, T - .05, T + .012, base, d.px, d.py), clear(.12), .015, 2)
# ---- inside, laid out the way a thin laptop is: flat cells in front, one long board behind, everything small and in rows
PCB, INKY = mat('#0f1513', .38, 0, .4), mat('#121316', .45, 0, .25)
def cell(x, y, w, e, h=.5): box(x, y, fl, w, e, h, INKY, base, .06); box(x, y + e / 2 - .28, fl + h, w - .5, .2, .012, DARKM, base, 0); box(x - w / 2 + 1.0, y - e / 2 + .5, fl + h, 1.2, .34, .008, LABEL, base, 0)
for i in range(4): cell((i - 1.5) * 3.9, -D / 2 + 5.2, 3.76, 8.4, .5)
box(0, -D / 2 + 9.62, fl + .1, 15.2, .3, .04, GOLD, base, .005)
for sx in (-1, 1): # speakers: long slim boxes down each side under a fine steel mesh
    x = sx * (W / 2 - 1.05); box(x, 1.4, fl, 1.15, 17.6, min(H, .8), INKY, base, .08); box(x, 1.4, fl + min(H, .8), .8, 16.8, .02, DARKM, base, 0)
    for i in range(110):
        for j in range(4): rod(.038, .012, x - .27 + j * .18, -6.8 + i * .15 + (j % 2) * .075, fl + min(H, .8) + .026, INKY, base, n=8, bevel=.002)
box(0, 4.9, fl + .12, W - 6.4, 9.6, .08, PCB, base, .01); boardz = fl + .2
def chip(x, y, w, e, h=.14, m=None, legs=True):
    box(x, y, boardz, w, e, h, m or INKY, base, .02); n = int(w / .13)
    if legs:
        for i in range(n):
            for s_ in (-1, 1): box(x - w / 2 + .1 + i * (w - .2) / max(1, n - 1), y + s_ * (e / 2 + .05), boardz, .05, .12, .04, SILV, base, 0)
chip(0, 5.2, 3.4, 3.4, .16, STEEL, False); chip(0, 5.2, 2.2, 1.7, .22, DARKM, False)
for x in (-3.4, 3.4):
    for y in (4.0, 6.4): chip(x, y, 1.5, 1.9)
for i in range(4): chip(-9.6 + i * 1.5, 1.4, 1.1, .8); chip(9.6 - i * 1.5, 1.4, 1.1, .8)
for y0, n_ in ((2.35, 60), (2.6, 60), (8.6, 70), (8.9, 70), (.7, 64)):
    for i in range(n_):
        x = -W / 2 + 4.2 + i * (W - 8.4) / (n_ - 1)
        if abs(x) > 1.9 or y0 > 8 or y0 < 2: box(x, y0, boardz, .13, .2, .07, GOLD if (i * 7 + int(y0 * 10)) % 5 == 0 else SILV if (i * 3) % 4 else BLACK, base, .005)
for sx in (-1, 1): # flat fans with fine blades, and one flat heat pipe to each
    x, y = sx * 10.6, 5.4; rod(2.75, min(.62, H * .5), x, y, boardz + .3, INKY, base, n=96, bevel=.03); rod(2.5, .02, x, y, boardz + .62, DARKM, base, n=96, bevel=.005); rod(.7, .05, x, y, boardz + .65, STEEL, base, n=64, bevel=.01)
    for i in range(54): a = i / 54 * 2 * pi; box(x + 1.6 * math.cos(a), y + 1.6 * math.sin(a), boardz + .63, 1.7, .025, .05, SILV, base, 0, a + .55)
    box(sx * 5.4, 7.6, boardz + .2, 9.4, .7, .1, SILV, base, .03)
    for i in range(3): box(sx * (W / 2 - 3.0), 1.2 + i * 1.5, fl + .12, 1.0, .92, .36, STEEL, base, .04)
for sx in (-1, 1): box(sx * 3.1, -1.1, fl + .55, .9, 3.6, .02, mat('#2a2b2f', .4), base, 0)  # flat ribbon cables
# the two palm rests: a board each, laid out in rows, so there is something fine to look at through the clear top
for sx in (-1, 1):
    cx, y0 = sx * 12.05, -D / 2 + 1.1; box(cx, y0 + 4.5, fl + .12, 7.6, 9.0, .08, PCB, base, .01)
    for yy in (0.35, 8.6): [box(cx - 3.5 + i * .175, y0 + yy, boardz, .1, .2, .05, GOLD if i % 6 else SILV, base, 0) for i in range(41)]
    chip(cx - 1.7 * sx, y0 + 6.5, 2.5, 2.5, .13); box(cx - 1.7 * sx, y0 + 6.5, boardz + .13, 1.5, .16, .006, LABEL, base, 0); box(cx - 1.7 * sx - .3, y0 + 6.2, boardz + .13, .9, .1, .006, LABEL, base, 0)
    for i in range(3): chip(cx + 1.75 * sx, y0 + 4.9 + i * 1.25, 1.9, .82, .11)
    for i in range(9): rod(.17, .3, cx - 3.2 + i * .42, y0 + 4.1, boardz + .15, SILV, base, n=28, bevel=.02)
    for i in range(6): box(cx - 3.1 + i * .62, y0 + 3.3, boardz, .5, .5, .2, DARKM, base, .03)
    chip(cx - .1 * sx, y0 + 1.9, 3.1, 1.2, .12); box(cx + 2.75 * sx, y0 + 2.2, boardz, 1.3, 2.2, .26, STEEL, base, .03)
    for q in range(5):
        for i in range(34): box(cx - 3.5 + i * .21, y0 + (.75, 1.05, 2.8, 5.0, 8.2)[q], boardz, .09, .14, .05, (SILV, INKY, SILV, GOLD, INKY)[(i * 3 + q) % 5], base, 0) if q in (0, 1, 4) or i % 3 == 0 else None
def tiny(x, y, z, p): rod(.2, z - .1, x, y, z / 2 + .02, clear(), p, n=32, bevel=.02); rod(.11, .05, x, y, z + .0, STEEL, p, n=24, bevel=.01)
for x in (-W / 2 + .62, 0, W / 2 - .62):
    for y in (-D / 2 + .62, D / 2 - .62): tiny(x, y, T - WALL - .02, base)
# ---- lid: a thin clear shell round the screen, with an even clear edge
lid.location = (0, D / 2 - .52, T + .02); lid.rotation_euler = (rad(180 - S['lidAngle']), 0, 0); cy, LW, RIM = LH / 2 + .25, W, .62
done(slab('lidcase', LW, LH, cr, -LT, 0, lid, 0, cy, n=16, inside=(WALL * .8, -LT + WALL * .8, -WALL * .8)), GLASS, min(E, LT * .3), 5)
uw, uh = LW - 2 * RIM, LH - 2 * RIM - 1.1; uy = cy + .55; done(slab('unit', uw, uh, .62, -LT + WALL + .08, .012, lid, 0, uy, n=12), BLACK, .015, 2); sw, sh = uw - .7, uh - .7
scr = slab('screen', sw, sh, .36, .014, .02, lid, 0, uy, n=12); scr.data.materials.append(glow(image=os.path.join(des, '../../site/assets/work/laptop-screen.webp'))); uv = scr.data.uv_layers.new(); k = min(sw / L.PIC, sh)
# the picture keeps its size; plain green, the picture's own, fills any strip left over
for l in scr.data.loops: v = scr.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (.5 + v.x / (k * L.PIC), .5 + (v.y - uy) / k)
done(slab('notch', S['notchW'], S['notchH'], .16, .02, .026, lid, 0, uy + sh / 2 - S['notchH'] / 2 + .02), BLACK, 0)
# the strip under the screen: one slim board with small parts in a row
box(0, cy - LH / 2 + .95, -LT + WALL + .1, LW - 3.4, .8, .06, PCB, lid, .01)
for i in range(90):
    x = -LW / 2 + 2.2 + i * (LW - 4.4) / 89
    if i % 9 == 4: box(x, cy - LH / 2 + .95, -LT + WALL + .16, .62, .42, .1, INKY, lid, .01)
    elif i % 9 not in (3, 5): box(x, cy - LH / 2 + (.78 if i % 2 else 1.12), -LT + WALL + .16, .12, .18, .06, GOLD if i % 7 == 0 else SILV, lid, .004)
rod(.26, W * .72, 0, D / 2 - .5, T + .0, INKY, base, 'X', 48, .03)
for sx in (-1, 1): rod(.3, 3.0, sx * 10.2, D / 2 - .5, T + .0, STEEL, base, 'X', 48, .03)

# ---- pose and camera
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 0, 1), rad(-27)); bpy.context.view_layer.update(); cam = link(bpy.data.objects.new('c', bpy.data.cameras.new('c'))); scn.camera = cam; e = rad(21); dist = 150; mid = Vector((0, 2.5, 9.6)); cam.location = mid + Vector((0, -math.cos(e) * dist, math.sin(e) * dist)); cam.rotation_euler = (pi / 2 - e, 0, 0); cam.data.lens_unit = 'FOV'; cam.data.angle = rad(20.5); cam.data.clip_end = 2000


# ---- the room. Clear things are drawn by what they bend, so there are bright panels and black ones around it
def panel(at, w, h, m, look=(0, 0, 6), seen=False): bpy.ops.mesh.primitive_plane_add(size=1, location=at); o = bpy.context.object; o.scale = (w, h, 1); o.rotation_euler = (Vector(look) - Vector(at)).to_track_quat('Z', 'Y').to_euler(); o.data.materials.append(m); o.visible_camera = seen; o.visible_shadow = False; o.visible_diffuse = False; return o
def light(at, w, h, power, c='#ffffff'): l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y, l.energy, l.color = w, h, power, lin(c)[:3]; o = link(bpy.data.objects.new('l', l)); o.location = at; o.rotation_euler = (Vector((0, 0, 6)) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); return o


world = bpy.data.worlds.new('w'); scn.world = world; world.use_nodes = True; bg = world.node_tree.nodes['Background'].inputs; ink = glow('#020202')
if room == 'studio':
    bm = bmesh.new(); prof = [(-220, 0), (60, 0), (95, 4), (120, 16), (135, 38), (140, 70), (140, 260)]; A, B = [bm.verts.new((-320, y, z - .24)) for y, z in prof], [bm.verts.new((320, y, z - .24)) for y, z in prof]; [bm.faces.new((A[i], B[i], B[i + 1], A[i + 1])) for i in range(len(prof) - 1)]; me = bpy.data.meshes.new('sweep'); bm.to_mesh(me); sw_ = link(bpy.data.objects.new('sweep', me)); s = sw_.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 3; done(sw_, mat('#a2a5a4', .95)); bg[0].default_value = (.62, .64, .64, 1); bg[1].default_value = .3
    light((-62, -20, 88), 34, 34, 72000); light((85, 16, 55), 14, 90, 42000); light((10, 75, 80), 90, 12, 24000); light((-80, 60, 30), 10, 70, 26000); panel((0, -70, 7), 120, 12, ink); panel((-60, -8, 6), 60, 9, ink); shine = glow('#ffffff'); panel((-58, -34, 16), 6, 70, shine); panel((40, -80, 34), 50, 5, shine); [panel(a, w, h, ink) for a, w, h in (((-66, 24, 24), 22, 90), ((-40, -66, 18), 12, 80), ((62, -52, 18), 22, 80), ((0, -95, 66), 140, 18), ((70, 58, 30), 24, 100), ((0, 60, 58), 120, 12))]
else:
    bg[0].default_value = (.02, .02, .024, 1); bg[1].default_value = 1; light((-60, 10, 60), 14, 80, 60000, '#f4f6ff'); light((64, 34, 44), 12, 90, 70000, '#ffffff'); light((0, 60, 70), 110, 10, 50000); light((-24, -70, 80), 40, 20, 62000); w_ = glow('#ffffff'); panel((-95, -6, 12), 4, 70, w_); panel((72, 6, 22), 4, 90, w_); panel((0, 80, 96), 130, 5, w_)
r = scn.render; r.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = samples; scn.cycles.use_denoising = True; scn.cycles.max_bounces = 24; scn.cycles.transmission_bounces = 22; scn.cycles.transparent_max_bounces = 24; scn.cycles.glossy_bounces = 8; scn.cycles.diffuse_bounces = 2; scn.cycles.caustics_reflective = scn.cycles.caustics_refractive = False; scn.cycles.sample_clamp_indirect = 6; r.film_transparent = room == 'dark'; scn.cycles.film_transparent_glass = False
scn.view_settings.view_transform = 'Standard'; r.resolution_x, r.resolution_y = size, round(size * .95); r.filepath = os.path.abspath(out)
if len(sys.argv) > 7: bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(os.path.abspath(out))[0] + '.blend')
bpy.ops.render.render(write_still=True)
