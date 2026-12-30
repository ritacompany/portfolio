# Saves the clear laptop as one 3D file for the page. It builds clear.py's model, then joins the pieces by what they are made of.
# Usage: python export.py <laptop-designer folder> settings.json <out.glb>     (needs: pip install bpy)
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.abspath(sys.argv[3]); src = open(os.path.join(here, 'clear.py')).read(); src = src[:src.index('# ---- pose and camera')]; __file__ = os.path.join(here, 'clear.py'); exec(compile(src, 'clear.py', 'exec'))
GLASS.name = 'glass'; ink_.name = 'letters'
# a slim metal band round each half, for the materials that pair metal with a clear body
METAL = mat('#d9dbe0', .05, 1); METAL.name = 'band'
done(slab('band', W + .02, D + .02, cr, .34, T - .34, base, n=16, hole=(W - .06, D - .06, cr - .04, 0, 0)), METAL, .015, 2); done(slab('band2', LW + .02, LH + .02, cr, -LT + .24, -.24, lid, 0, cy, n=16, hole=(LW - .06, LH - .06, cr - .04, 0, cy)), METAL, .015, 2)
names = {id(BLACK): 'black', id(SOOT): 'soot', id(STEEL): 'steel', id(DARKM): 'darkmetal', id(GOLD): 'gold', id(SILV): 'silver', id(LABEL): 'label', id(PCB): 'board', id(INKY): 'chip', id(KEY): 'keys'}
for v in list(globals().values()):
    if isinstance(v, bpy.types.Material) and id(v) in names: v.name = names[id(v)]
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
def tidy(o):  # tiny parts lose their bevels, which nobody can see and every phone would have to draw
    big = max(o.dimensions) if o.type == 'MESH' else 9
    for m in o.modifiers:
        if m.type == 'BEVEL' and big < 1.3: m.show_viewport = m.show_render = False
for o in scn.objects: tidy(o)
dg.update(); bags = {}
for o in list(scn.objects):
    if o.type not in ('MESH', 'CURVE'): continue
    p = o.parent; ev = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=dg)
    if not me.polygons: continue
    m = o.data.materials[0]; k = (p.name, 'screen' if o.name == 'screen' else 'pad' if o.name == 'pad' else m.name if not m.name.startswith('clear') else 'post'); q = bpy.data.objects.new('x', me); scn.collection.objects.link(q); q.matrix_world = p.matrix_world.inverted() @ o.matrix_world; bags.setdefault(k, []).append((q, m)); bpy.data.objects.remove(o)
total = 0
for (p, k), L_ in bags.items():
    bpy.ops.object.select_all(action='DESELECT'); [q.select_set(True) for q, _ in L_]; bpy.context.view_layer.objects.active = L_[0][0]
    if len(L_) > 1: bpy.ops.object.join()
    q = bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); q.name = f'{p}-{k}'; q.data.materials.clear(); m = L_[0][1]; m.name = k; q.data.materials.append(m); [setattr(f, 'material_index', 0) for f in q.data.polygons]; q.parent = bpy.data.objects[p]; q.matrix_parent_inverse.identity(); n = sum(len(f.vertices) - 2 for f in q.data.polygons); total += n; print(q.name, n)
print('triangles', total); bpy.data.objects['root'].scale = (1, 1, 1)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=False, export_yup=True, export_image_format='NONE', export_materials='EXPORT', export_cameras=False, export_lights=False, export_animations=False)
