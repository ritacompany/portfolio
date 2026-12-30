# Takes the laptop that is already on the site and breaks one corner of its lid into joined pixel clusters.
# Everything else in the file is untouched, so it still loads in the site's own card.
# Usage: python modify.py <laptop.glb in> <laptop.glb out>     (needs: pip install bpy)
import bpy, bmesh, math, sys
from mathutils import Matrix, Vector, noise
src, dst = sys.argv[1], sys.argv[2]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); bpy.context.view_layer.update()
lid = bpy.data.objects['ctmNimOYaZdxEUt']; SHELL = 'hGqoleCIyMRvmMk'
parts = [o for o in lid.children_recursive if o.type == 'MESH' and o.name != SHELL]
# the lid's own space: x across, y up the screen from the hinge, z out of the screen
sc = next(o for o in parts if o.data.materials[0].name == 'screen'); P = [sc.matrix_world @ v.co for v in sc.data.vertices]
lo = min(P, key=lambda p: p.z); hi = max(P, key=lambda p: p.z); up = Vector((0, hi.y - lo.y, hi.z - lo.z)).normalized(); ax = Vector((1, 0, 0)); out = ax.cross(up)
if out.y > 0: out = -out
B = Matrix((ax, up, out)).transposed().to_4x4(); B.translation = lo * 1; B.translation.x = 0; Bi = B.inverted()
Q = [Bi @ (o.matrix_world @ v.co) for o in parts for v in o.data.vertices]; W = max(q.x for q in Q); top = max(q.y for q in Q)
s = 2 * W / 30; nx, ny = 30, 22; oy = top - ny * s; ox = -W
field = lambda i, j: .36 - math.hypot((i / nx - 1) * 1.15, (j / ny - 1) * .85) + noise.noise(Vector((i * .22, j * .22, 7))) * .07
gone = {(i, j) for i in range(nx) for j in range(ny) if field(i + .5, j + .5) > 0}
seeds = [(23.4, 20.6), (26, 19), (28.8, 16.4), (28.4, 13.4), (27.2, 21.6), (29.4, 19.4), (29.6, 21.6), (25.0, 21.8)]
own = {c: min(range(len(seeds)), key=lambda q: max(abs(seeds[q][0] - c[0] - .5), abs(seeds[q][1] - c[1] - .5))) for c in gone}
i0, j0 = min(i for i, _ in gone), min(j for _, j in gone)
def cell(p): return min(nx - 1, max(0, int((p.x - ox) // s))), min(ny - 1, max(0, int((p.y - oy) // s)))
groups = {}
# the screen picture is a flat map, so after cutting it is laid on again from each point's place
uv = sc.data.uv_layers.active.data; A = [(Bi @ (sc.matrix_world @ sc.data.vertices[l.vertex_index].co), uv[l.index].uv.copy()) for l in sc.data.loops]; a0 = min(A, key=lambda q: q[0].x + q[0].y); a1 = max(A, key=lambda q: q[0].x + q[0].y)
lay = lambda p: tuple(a0[1][n] + (a1[1][n] - a0[1][n]) * (p[n] - a0[0][n]) / (a1[0][n] - a0[0][n]) for n in (0, 1))
print('flat map error', max(abs(lay(p)[n] - t[n]) for p, t in A for n in (0, 1)))
def relay(bm): L = bm.loops.layers.uv.active; [setattr(l[L], 'uv', lay(l.vert.co)) for f in bm.faces for l in f.loops]
whole = sc.data.copy()
for o in parts:
    M = Bi @ o.matrix_world; bm = bmesh.new(); bm.from_mesh(o.data); bm.transform(M)
    if o == sc: bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6) # the screen is flat: joined, it cuts without cracks
    near = lambda: list(bm.faces) if o == sc else [f for f in bm.faces if max(v.co.x for v in f.verts) > ox + i0 * s and max(v.co.y for v in f.verts) > oy + j0 * s]
    for n, a in [((1, 0, 0), ox + i * s) for i in range(i0, nx)] + [((0, 1, 0), oy + j * s) for j in range(j0, ny)]:
        f = near(); 
        if f: bmesh.ops.bisect_plane(bm, geom=f + list({e for q in f for e in q.edges}) + list({v for q in f for v in q.verts}), plane_co=[a * c for c in n], plane_no=n, dist=1e-7)
    tag = bm.faces.layers.int.new('piece')
    for f in bm.faces: c = f.calc_center_median(); f[tag] = own.get(cell(c), -1) + 1 if c.x > ox and c.y > oy else 0
    for k in {f[tag] for f in bm.faces} - {0}:
        b2 = bm.copy(); t2 = b2.faces.layers.int['piece']; bmesh.ops.delete(b2, geom=[f for f in b2.faces if f[t2] != k], context='FACES'); relay(b2) if o == sc else None; me = bpy.data.meshes.new('piece'); b2.to_mesh(me); b2.free()
        for m in o.data.materials: me.materials.append(m)
        groups.setdefault(k - 1, []).append(me)
    if any(f[tag] for f in bm.faces): bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[tag]], context='FACES'); relay(bm) if o == sc else None; bm.transform(M.inverted()); bm.to_mesh(o.data)
    bm.free()
# a solid core, so a cut edge shows metal and not a hole
back = min(q.z for q in Q if q.y > .05); front = min((Bi @ p).z for p in P) - .0011; core = bpy.data.materials.new('core'); core.use_nodes = True; b = core.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (.048, .044, .05, 1); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = .38
def slab(S, inset=.00035):
    bm = bmesh.new(); V = {}
    def v(i, j):
        if (i, j) not in V: V[i, j] = bm.verts.new((min(ox + i * s, W - .0012), min(oy + j * s, top - .0012), back + inset))
        return V[i, j]
    f = [bm.faces.new((v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1))) for i, j in sorted(S)]; e = bmesh.ops.extrude_face_region(bm, geom=f)
    bmesh.ops.translate(bm, vec=(0, 0, front - back - inset), verts=[q for q in e['geom'] if isinstance(q, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(1), verts=bm.verts, edges=bm.edges); me = bpy.data.meshes.new('core'); bm.to_mesh(me); bm.free(); me.materials.append(core); return me
def add(me, parent, name): o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.parent = parent; return o
rim = {(i, j) for i in range(nx) for j in range(ny) if (i, j) not in gone and any((i + a, j + c) in gone for a in (-1, 0, 1) for c in (-1, 0, 1))}
def holder(name): h = add(None, lid, name); h.matrix_parent_inverse = Matrix(); h.matrix_local = lid.matrix_world.inverted() @ B; return h
add(slab(rim), holder('corner_edge'), 'edge')['core'] = 1
# the uncut screen, just behind: the card shows it once the corner has closed, so no seam is left
w = add(whole, sc.parent, 'whole'); w.matrix_parent_inverse = sc.matrix_parent_inverse.copy(); w.matrix_world = Matrix.Translation(-out * .0001) @ sc.matrix_world; w['whole'] = 1
for k, L in groups.items():
    cx, cy = seeds[k]; far = max(0, field(cx, cy)) / .36; ex, ey = cx / nx - .74, cy / ny - .56; u = s / .11
    h = holder('corner'); p = add(None, h, f'piece_{k}'); c0 = Vector((ox + cx * s, oy + cy * s, 0)); p.location = c0
    p['move'] = [u * (.05 + ex * (.5 + 1.5 * far)), u * (.06 + ey * (.35 + 1.1 * far)), u * .10 * far * math.sin(k * 2.1)]; p['spin'] = [far * .35 * math.sin(k * 3.3), far * .4 * math.cos(k * 1.7), far * .22 * math.sin(k * 5.1)]
    for q, me in enumerate(L + [slab({c for c, g in own.items() if g == k})]): e = add(me, p, f'p{k}_{q}'); e.location = -c0; e.update_tag(); (e.__setitem__('core', 1) if q == len(L) else None)
bpy.ops.export_scene.gltf(filepath=dst, export_format='GLB', export_extras=True, export_image_format='AUTO'); print('pieces', len(groups), 'cells', len(gone), 'thick', round(front - back, 4), 'W', round(W, 3), 'top', round(top, 3))
