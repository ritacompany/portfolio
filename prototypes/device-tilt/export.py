import bpy, sys, mathutils
a=sys.argv[sys.argv.index('--')+1:]
path, screen_obj, img, out = a[0], a[1], a[2], a[3]
emit=float(a[4]) if len(a)>4 else 1.0
bpy.ops.wm.read_factory_settings(use_empty=True)
if path.endswith('.glb'): bpy.ops.import_scene.gltf(filepath=path)
else: bpy.ops.wm.usd_import(filepath=path)
for o in list(bpy.data.objects):
    if o.type in ('LIGHT','CAMERA'): bpy.data.objects.remove(o)
scr=bpy.data.objects[screen_obj]; me=scr.data; M=scr.matrix_world
n=mathutils.Vector((0,0,0))
for p in me.polygons: n+=(M.to_3x3()@p.normal)*p.area
n.normalize()
ux=mathutils.Vector((1,0,0)); ux=(ux-n*ux.dot(n)).normalized(); uy=n.cross(ux).normalized()
if uy.z<0: uy=-uy
pts=[M@v.co for v in me.vertices]; us=[p.dot(ux) for p in pts]; vs=[p.dot(uy) for p in pts]
u0,u1,v0,v1=min(us),max(us),min(vs),max(vs)
print('SCREEN ratio', round((u1-u0)/(v1-v0),4))
for l in list(me.uv_layers): me.uv_layers.remove(l)
uv=me.uv_layers.new(name='UVMap')
for loop in me.loops:
    p=M@me.vertices[loop.vertex_index].co
    uv.data[loop.index].uv=((p.dot(ux)-u0)/(u1-u0),(p.dot(uy)-v0)/(v1-v0))
mat=bpy.data.materials.new('screen'); mat.use_nodes=True; nt=mat.node_tree
bs=nt.nodes['Principled BSDF']; bs.inputs['Base Color'].default_value=(0,0,0,1); bs.inputs['Roughness'].default_value=0.15
tx=nt.nodes.new('ShaderNodeTexImage'); tx.image=bpy.data.images.load(img)
nt.links.new(tx.outputs[0], bs.inputs['Emission Color']); bs.inputs['Emission Strength'].default_value=emit
me.materials.clear(); me.materials.append(mat)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_image_format='WEBP', export_image_quality=88, export_apply=True)
