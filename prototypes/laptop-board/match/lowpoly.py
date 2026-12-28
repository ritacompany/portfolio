# Style A, built to match its picture: same camera (solved from the picture's own corners), proportions, parts, light and backdrop.
# Usage: python lowpoly.py <out.png> [match|card] [samples] [scale percent]
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Matrix
out = sys.argv[1]; mode = sys.argv[2] if len(sys.argv) > 2 else 'match'; samples = int(sys.argv[3]) if len(sys.argv) > 3 else 64; pct = int(sys.argv[4]) if len(sys.argv) > 4 else 60
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; rad = math.radians; random.seed(3)
YAW, PIT, ROL, DIST, F, TX, TY = -.4385, .3813, .1158, 31.7036, 8.0494, .4007, 5.322; W, D, H, T = 3.3, 3.28, 2.73, .36; BZ = .19
lin = lambda h: [((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92 for c in [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]] + [1]
def link(o, p=None): sc.collection.objects.link(o); o.parent = p; return o
lid = link(bpy.data.objects.new('lid', None)); lid.location = (0, D / 2 - .12, T + BZ); lid.rotation_euler = (rad(90), 0, 0) # x across, y up, z to the viewer
def mat(c, rough=.45, glow=0, spec=.4, coat=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin(c); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = spec; b.inputs['Coat Weight'].default_value = coat
    if glow: b.inputs['Emission Color'].default_value = lin(c); b.inputs['Emission Strength'].default_value = glow
    return m
def ring(w, h, r, n): return [(sx * (w / 2 - r) + r * math.cos(a), sy * (h / 2 - r) + r * math.sin(a)) for q, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]) for a in [math.pi / 2 * (q + i / n) for i in range(n + 1)]]
def box(w, h, z0, z1, m, x=0, y=0, r=.06, b=.03, n=2, seg=2, hole=None, top=(1, 1), parent=None, bm_mat=None, flat=True):
    bm = bmesh.new(); P = [bm.verts.new((*p, z0)) for p in ring(w, h, r, n)]
    if hole: Q = [bm.verts.new((*p, z0)) for p in ring(*hole, n)]; f = [bm.faces.new((P[i], P[(i + 1) % len(P)], Q[(i + 1) % len(P)], Q[i])) for i in range(len(P))]
    else: f = [bm.faces.new(P)]
    e = [v for v in bmesh.ops.extrude_face_region(bm, geom=f)['geom'] if isinstance(v, bmesh.types.BMVert)]; bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=e)
    for v in e: v.co.x *= top[0]; v.co.y *= top[1]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('b'); bm.to_mesh(me); o = link(bpy.data.objects.new('b', me), parent); o.location = (x, y, 0); o.data.materials.append(m)
    if b: k = o.modifiers.new('b', 'BEVEL'); k.width = b; k.segments = seg; k.limit_method = 'ANGLE'; k.angle_limit = rad(28); k.harden_normals = False
    if bm_mat: o.data.materials.append(bm_mat); k.material = 1
    for p in me.polygons: p.use_smooth = not flat
    return o
# colours read off the picture
base, baseEdge, purple, purpleEdge, side = mat('#f7b4ea', .55), mat('#ffd3f6', .5), mat('#9c4aa6', .55), mat('#d886da', .45), mat('#5a2350', .6)
dark, keyS, keyT = mat('#23153c', .6), mat('#41346f', .55), mat('#8582b8', .5)
# ---- base
box(W, D, 0, T, base, r=.16, b=.055, n=2, bm_mat=baseEdge); box(W - .1, D - .1, -.1, .02, side, r=.14, b=.02)
kx, ky, kw, kh = -.03, .46, W - .36, 1.42; box(kw + .07, kh + .07, T - .01, T + .012, mat('#c874cf', .5), kx, ky, .05, .008); box(kw, kh, T - .02, T + .016, dark, kx, ky, .04, 0)
cols, rows = 14, 5; cw, ch = (kw - .06) / cols, (kh - .06) / rows
def key(x, y, w, h, up=.1): box(w, h, T, T + up, keyS, x, y, .022, .018, 1, 2, top=(.86 if w < .4 else .96, .8), bm_mat=keyT); box(w * (.7 if w < .4 else .93), h * .56, T + up - .004, T + up + .003, keyT, x, y + .008, .02, 0, 1)
for r in range(rows):
    y = ky + kh / 2 - .03 - ch * (r + .5); c = 0
    while c < cols:
        n = 5 if r == rows - 1 and c == 4 else 2 if (r in (1, 2, 3) and c == 12) or (r == 3 and c == 0) else 1; key(kx - kw / 2 + .03 + cw * (c + n / 2), y, cw * n - .032, ch - .036); c += n
box(1.2, .78, T - .01, T + .018, mat('#d98ad8', .4), -.1, -.92, .07, .008); box(1.12, .7, T, T + .022, mat('#b05fb8', .4), -.1, -.92, .06, 0)
for x, y, w, h, c in ((.98, -.52, .32, .32, '#ffc23a'), (1.33, -.52, .34, .32, '#f0483f')): box(w, h, T - .01, T + .075, mat(c, .4), x, y, .05, .025, 2, 3, top=(.93, .93))
bpy.ops.mesh.primitive_cylinder_add(radius=.085, depth=.03, vertices=28, location=(W / 2 - .2, D / 2 - .24, T + .012)); bpy.context.object.data.materials.append(mat('#3b2550', .4)); bpy.ops.mesh.primitive_torus_add(major_radius=.05, minor_radius=.012, location=(W / 2 - .2, D / 2 - .24, T + .03)); bpy.context.object.data.materials.append(mat('#f1a9e6', .4))
for x in (-.98, .92): # hinge blocks
    box(.52, .34, T - .02, T + .2, mat('#ffb6ee', .45), x, D / 2 - .2, .05, .035, 1, 2, top=(.94, .72), bm_mat=baseEdge); box(.4, .2, -.12, .02, mat('#8a3f97', .5), x, -.02, .03, .02, parent=lid)
box(W - .5, .1, T - .05, T + .06, dark, 0, D / 2 - .1, .02, 0)
# ---- lid
cy = H / 2; hole = (W - .37, H - .38, .04); box(W - .06, H - .03, -.3, -.12, side, 0, cy, .15, .05, 3, 3, parent=lid); box(W, H, -.13, .06, purple, 0, cy, .14, .055, 3, 3, hole=hole, parent=lid, bm_mat=purpleEdge)
box(W - .3, H - .3, -.12, -.075, mat('#1f3f6e', .5), 0, cy, .05, 0, parent=lid)
scr = mat('#7ffbff', .6, .5, .15); N, L = scr.node_tree.nodes, scr.node_tree.links; t = N.new('ShaderNodeTexCoord'); g = N.new('ShaderNodeSeparateXYZ'); L.new(t.outputs['Generated'], g.inputs[0]); a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = .62; L.new(g.outputs['X'], a.inputs[0]); b = N.new('ShaderNodeMath'); b.operation = 'MULTIPLY'; b.inputs[1].default_value = .38; L.new(g.outputs['Y'], b.inputs[0]); L.new(b.outputs[0], a.inputs[2]); c = N.new('ShaderNodeValToRGB'); L.new(a.outputs[0], c.inputs[0])
S = [('#5ef4fb', .0), ('#7df9ff', .35), ('#a9fbff', .75), ('#b9f7fb', 1)] if mode == 'match' else [('#2fe64a', 0), ('#46f556', .4), ('#86ff83', .8), ('#a0ff98', 1)]; e = c.color_ramp.elements; e.new(.35); e.new(.75)
for i, (h, q) in enumerate(S): e[i].position = q; e[i].color = lin(h)
[L.new(c.outputs[0], N['Principled BSDF'].inputs[k]) for k in ('Base Color', 'Emission Color')]; box(W - .36, H - .37, -.08, -.05, scr, 0, cy, .03, 0, parent=lid)
if mode == 'match': # the white triangle
    bm = bmesh.new(); P = lambda k: [bm.verts.new((k * .43 * math.cos(rad(q)), k * .43 * math.sin(rad(q)), 0)) for q in (90, 210, 330)]; A, B = P(1.12), P(.42); [bm.faces.new((A[i], A[(i + 1) % 3], B[(i + 1) % 3], B[i])) for i in range(3)]; me = bpy.data.meshes.new('t'); bm.to_mesh(me); o = link(bpy.data.objects.new('t', me), lid); o.location = (.0, cy - .12, -.04); o.data.materials.append(mat('#ffffff', .4, 1.0))
else:
    C = [((226, 886), (380, 645), (470, 484), (594, 484)), ((594, 484), (750, 484), (860, 816), (1024, 816)), ((1024, 816), (1188, 816), (1298, 484), (1454, 484)), ((1454, 484), (1578, 484), (1668, 645), (1822, 886))]; bz = lambda c, t: tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * e + t ** 3 * d for a, b, e, d in zip(*c)); w = W - .62
    P = [Vector(((x - 1024) / 2048 * w, (665 - y) / 2048 * w, 0)) for q, k in enumerate(C) for x, y in (bz(k, i / 5) for i in range(0 if q == 0 else 1, 6))]; r = 178 / 4096 * w; bm = bmesh.new(); L_, R_ = [], []
    for i, p in enumerate(P): d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); n = Vector((-d.y, d.x, 0)) * r; L_.append(bm.verts.new(p + n)); R_.append(bm.verts.new(p - n))
    f = [bm.faces.new((L_[i], R_[i], R_[i + 1], L_[i + 1])) for i in range(len(P) - 1)]; bmesh.ops.translate(bm, vec=(0, 0, .09), verts=[v for v in bmesh.ops.extrude_face_region(bm, geom=f)['geom'] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('m'); bm.to_mesh(me); o = link(bpy.data.objects.new('m', me), lid); o.location = (0, cy, -.05); o.data.materials.append(mat('#17101f', .45)); k = o.modifiers.new('b', 'BEVEL'); k.width = .014; k.segments = 2
# camera block on top
box(1.2, .4, -.12, .13, mat('#a852b4', .5), .02, H + .06, .06, .04, 1, 2, top=(.93, .82), parent=lid, bm_mat=mat('#d583dc', .45)); box(.56, .2, .12, .145, mat('#f2a8ec', .4), .16, H + .07, .03, .012, 1, 2, parent=lid)
for x, w in ((.10, .07), (.19, .07), (.29, .1)): box(w, .085, .14, .158, mat('#24123a', .25), x, H + .07, .03, 0, 3, parent=lid)
# ---- camera, solved from the picture
R = lambda ax, q: Matrix.Rotation(q, 3, ax); M = R('Z', ROL) @ R('X', -(math.pi / 2 - PIT)) @ R('Z', -YAW); cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('c'))); cam.matrix_world = Matrix.Translation(M.transposed() @ Vector((0, 0, DIST))) @ M.transposed().to_4x4(); cam.data.angle = 2 * math.atan(768 / (F * 1000)); cam.data.clip_end = 200; sc.camera = cam; bpy.context.view_layer.update()
if mode == 'match': cam.data.shift_x = -TX * 100 / 1536; cam.data.shift_y = TY * 100 / 1536; sc.render.resolution_x, sc.render.resolution_y = 1536, 1200
else: # the whole laptop, centred, from the same side
    sc.render.resolution_x = sc.render.resolution_y = 1500; cam.data.angle = 2 * math.atan(768 / (F * 1000) * .92); from bpy_extras.object_utils import world_to_camera_view as wc; Q = [wc(sc, cam, o.matrix_world @ Vector(c)) for o in sc.objects if o.type == 'MESH' for c in o.bound_box]; x0, x1, y0, y1 = min(q.x for q in Q), max(q.x for q in Q), min(q.y for q in Q), max(q.y for q in Q); cam.data.angle = 2 * math.atan(math.tan(cam.data.angle / 2) * max(x1 - x0, y1 - y0) / .9); bpy.context.view_layer.update(); Q = [wc(sc, cam, o.matrix_world @ Vector(c)) for o in sc.objects if o.type == 'MESH' for c in o.bound_box]; cam.data.shift_x = (min(q.x for q in Q) + max(q.x for q in Q)) / 2 - .5; cam.data.shift_y = (min(q.y for q in Q) + max(q.y for q in Q)) / 2 - .5
# ---- light: soft and high from the right front, a pink kick from the left, violet fill
mid = Vector((0, 0, 1.4))
def area(loc, s, e, c): l = bpy.data.lights.new('l', 'AREA'); l.size = s; l.energy = e; l.color = lin(c)[:3]; o = link(bpy.data.objects.new('l', l)); o.location = mid + Vector(loc); o.rotation_euler = (mid - o.location).to_track_quat('-Z', 'Y').to_euler()
area((4.4, -4.6, 4.2), 1.4, 640, '#fff2ec'); area((-1.5, -6.5, 1.6), 3.5, 130, '#ffb8f0'); area((-4.5, 1.5, 3.5), 2, 60, '#ff9ad8'); area((3.5, 4.5, 3.5), 2, 160, '#9a7bff')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#8a63c8'); w.node_tree.nodes['Background'].inputs[1].default_value = .3
r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.device = 'CPU'; r.film_transparent = True; sc.view_settings.view_transform = 'Standard'; r.resolution_percentage = pct; r.filepath = os.path.abspath(out); bpy.ops.render.render(write_still=True)
if '--blend' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(out)[:-4] + '.blend')
