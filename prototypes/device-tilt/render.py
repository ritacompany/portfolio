import bpy, sys, math, mathutils, bmesh
a=sys.argv[sys.argv.index('--')+1:]
path, screen_obj, img, out = a[0], a[1], a[2], a[3]
az=float(a[4]); el=float(a[5]); res=int(a[6]); samples=int(a[7]) if len(a)>7 else 128
flipu = len(a)>8 and a[8]=='flipu'
bpy.ops.wm.read_factory_settings(use_empty=True)
if path.endswith('.glb'): bpy.ops.import_scene.gltf(filepath=path)
else: bpy.ops.wm.usd_import(filepath=path)
for o in list(bpy.data.objects):
    if o.type in ('LIGHT','CAMERA'): bpy.data.objects.remove(o)
scr=bpy.data.objects[screen_obj]
# planar UV in world space on the screen's plane
me=scr.data; M=scr.matrix_world
n=mathutils.Vector((0,0,0))
for p in me.polygons: n+= (M.to_3x3()@p.normal)*p.area
n.normalize()
ux=mathutils.Vector((1,0,0)); ux=(ux-n*ux.dot(n)).normalized(); uy=n.cross(ux).normalized()
if uy.z<0: uy=-uy
pts=[M@v.co for v in me.vertices]
us=[p.dot(ux) for p in pts]; vs=[p.dot(uy) for p in pts]
u0,u1,v0,v1=min(us),max(us),min(vs),max(vs)
facing_back = (n.y>0) and ('noflip' not in a)
if facing_back: flipu = not flipu
print('NORMAL',tuple(round(x,3) for x in n),'SCREEN world size', round(u1-u0,4), round(v1-v0,4), 'ratio', round((u1-u0)/(v1-v0),4))
uv=me.uv_layers.new(name='proj'); me.uv_layers.active=uv
for loop in me.loops:
    p=M@me.vertices[loop.vertex_index].co
    u=(p.dot(ux)-u0)/(u1-u0); v=(p.dot(uy)-v0)/(v1-v0)
    uv.data[loop.index].uv=((1-u) if flipu else u, v)
mat=bpy.data.materials.new('screen'); mat.use_nodes=True; nt=mat.node_tree; nt.nodes.clear()
o=nt.nodes.new('ShaderNodeOutputMaterial'); em=nt.nodes.new('ShaderNodeEmission'); tx=nt.nodes.new('ShaderNodeTexImage'); uvn=nt.nodes.new('ShaderNodeUVMap'); uvn.uv_map='proj'
tx.image=bpy.data.images.load(img); tx.interpolation='Cubic'
nt.links.new(uvn.outputs[0],tx.inputs[0]); nt.links.new(tx.outputs[0],em.inputs[0]); em.inputs[1].default_value=float(__import__('os').environ.get('EMIT','1.0')); nt.links.new(em.outputs[0],o.inputs[0])
me.materials.clear(); me.materials.append(mat)
meshes=[o for o in bpy.data.objects if o.type=='MESH']
mn=mathutils.Vector((1e9,)*3); mx=-mn
for ob in meshes:
    for c in ob.bound_box:
        w=ob.matrix_world@mathutils.Vector(c); mn=mathutils.Vector(map(min,mn,w)); mx=mathutils.Vector(map(max,mx,w))
ctr=(mn+mx)/2; r=(mx-mn).length/2
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=samples; sc.cycles.use_denoising=True
sc.view_settings.view_transform='Standard'
sc.render.resolution_x=res; sc.render.resolution_y=int(res*0.8); sc.render.film_transparent=True
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0.6,0.6,0.62,1); w.node_tree.nodes['Background'].inputs[1].default_value=0.35*float(__import__('os').environ.get('LIGHT','1'))
cam=bpy.data.cameras.new('c'); cam.lens=85; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
d=r*6.5; azr=math.radians(az+(180 if facing_back else 0)); elr=math.radians(el)
co.location=ctr+mathutils.Vector((d*math.sin(azr)*math.cos(elr), -d*math.cos(azr)*math.cos(elr), d*math.sin(elr)))
co.rotation_euler=(ctr-co.location).to_track_quat('-Z','Y').to_euler()
for loc,e,s in [((-0.6,-0.6,0.8),45,0.8),((0.7,-0.3,0.5),18,0.8),((0,0.8,0.6),40,0.6),((0.0,-0.2,1.0),20,1.2)]:
    L=bpy.data.lights.new('l','AREA'); L.energy=e*float(__import__('os').environ.get('LIGHT','1')); L.size=s; lo=bpy.data.objects.new('l',L); lo.location=ctr+mathutils.Vector(loc); lo.rotation_euler=(ctr-lo.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(lo)
sc.render.filepath=out; bpy.ops.render.render(write_still=True)
