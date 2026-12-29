"""Test pictures of the cathedral through the cameras fitted to the photographs, or free ones.
blender -b -P render.py -- <cams.json> <out> [detail=2] [width=960] [samples=24] [names,comma separated] [sun elevation, azimuth from north clockwise, strength]
cams.json: the output of the camera fit {"cam": {name: {f, c, rv, size, pp}}}, or {"view": {name: {c, t, fov, size}}} in the frame of the building. Colours only from the material table unless sheets are given."""
import bpy, json, math, os, sys, time
import numpy as np
from mathutils import Matrix, Vector
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
from kernel import MAT, NAMES
import build as B
a = sys.argv[sys.argv.index('--') + 1:]; cams, out = json.load(open(a[0])), a[1]; D = int(a[2]) if len(a) > 2 else 2; W = int(a[3]) if len(a) > 3 else 960; SPP = int(a[4]) if len(a) > 4 else 24; names = a[5].split(',') if len(a) > 5 and a[5] else None; sun = [float(v) for v in a[6].split(',')] if len(a) > 6 else [42, 200, 3.2]
sheets = os.environ.get('SHEETS'); os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_denoising = True; S.cycles.max_bounces = 4; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', '3'))
try:
    pr = bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX', 'CUDA'):
        pr.compute_device_type = t; pr.get_devices(); g = [d for d in pr.devices if d.type == t]
        if g: S.cycles.device = 'GPU'; [setattr(d, 'use', d.type == t) for d in pr.devices]; print('device', g[0].name); break
except Exception as e: print('cpu', str(e)[:60])
t0 = time.time(); k = B.build(D); CULL = os.environ.get('CULL')  # CULL=1: backs are turned as in bake.py and left out as in the game
import backs; backs.settle(k)
if CULL: backs.turn(k)
print('built', len(k.F), round(time.time() - t0, 1))
V, I, L, M, U, Nr = [], [], [], [], [], []; n = 0
for P, m, c, uv, nr in k.F: V.append(P); I.extend(range(n, n + len(P))); L.append(len(P)); M.append(m); n += len(P); U.append(np.array(uv, float) if uv is not None else np.zeros((len(P), 2))); Nr.append(nr)
V = np.concatenate(V); V = np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1); me = bpy.data.meshes.new('c'); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel()); me.loops.add(len(I)); me.loops.foreach_set('vertex_index', np.array(I, np.int32)); me.polygons.add(len(L)); me.polygons.foreach_set('loop_start', np.r_[0, np.cumsum(L)[:-1]].astype(np.int32)); me.polygons.foreach_set('material_index', np.array(M, np.int32)); me.update(calc_edges=True)
nv = np.concatenate([np.asarray(n, float) if n is not None else np.zeros((len(p[0]), 3)) for n, p in zip(Nr, k.F)]); nv = np.stack([nv[:, 0], -nv[:, 2], nv[:, 1]], 1); me.normals_split_custom_set(nv.astype(np.float32).tolist())
me.uv_layers.new(name='u').data.foreach_set('uv', np.concatenate(U).astype(np.float32).ravel()); o = bpy.data.objects.new('c', me); S.collection.objects.link(o)
lin = lambda h: tuple((lambda v: v / 12.92 if v < .04045 else ((v + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)) + (1,)
lp = os.path.join(out, 'lace.png'); import lace as LA
if not os.path.exists(lp): lp = os.environ.get('LACE', '')
im = bpy.data.images.load(lp) if lp and os.path.exists(lp) else None; pl = bpy.data.images.load(os.environ['PLATES']) if os.environ.get('PLATES') else None
for nm in NAMES:
    ly, col = MAT[nm]; m = bpy.data.materials.new(nm); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = .5 if ly == 1 else .7; q = m.node_tree
    if ly == -2: b.inputs['Base Color'].default_value = tuple((int(MAT[nm][1][q:q + 2], 16) / 255) ** 2.2 for q in (1, 3, 5)) + (1,); b.inputs['Roughness'].default_value = .05
    if ly == -1: b.inputs['Base Color'].default_value = lin(col); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = .34
    if ly < 0 and im:
        t = q.nodes.new('ShaderNodeTexImage'); t.image = im; q.links.new(t.outputs['Alpha'], b.inputs['Alpha']); x = q.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[7].default_value = lin(col); q.links.new(t.outputs[0], x.inputs[6]); q.links.new(x.outputs[2], b.inputs['Base Color'])
    if ly == 3 and pl:
        t = q.nodes.new('ShaderNodeTexImage'); t.image = pl; x = q.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[7].default_value = lin(col); q.links.new(t.outputs[0], x.inputs[6]); q.links.new(x.outputs[2], b.inputs['Base Color'])
    if CULL and ly >= 0:
        g = q.nodes.new('ShaderNodeNewGeometry'); x = q.nodes.new('ShaderNodeMixShader'); y = q.nodes.new('ShaderNodeBsdfTransparent'); z = [n for n in q.nodes if n.type == 'OUTPUT_MATERIAL'][0]; q.links.new(g.outputs['Backfacing'], x.inputs[0]); q.links.new(b.outputs[0], x.inputs[1]); q.links.new(y.outputs[0], x.inputs[2]); q.links.new(x.outputs[0], z.inputs[0])
    me.materials.append(m)
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.62, .72, .86, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .9
sl = bpy.data.lights.new('s', 'SUN'); sl.energy = sun[2]; sl.angle = .01; so = bpy.data.objects.new('s', sl); S.collection.objects.link(so); el, az = math.radians(sun[0]), math.radians(sun[1]); d = Vector((math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el))); so.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
gp = bpy.data.meshes.new('g'); gp.from_pydata([(-300, 300, -9.5 - .3), (-300, -300, 9.5 - .3), (300, -300, 9.6), (300, 300, -9.4)], [], [(0, 1, 2, 3)]); go = bpy.data.objects.new('g', gp); gm = bpy.data.materials.new('g'); gm.use_nodes = True; gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.25, .25, .23, 1); gp.materials.append(gm); S.collection.objects.link(go)
S.view_settings.view_transform = 'Standard'; S.view_settings.exposure = -.35
tob = lambda p: Vector((p[0], -p[2], p[1]))
for nm, c in {**cams.get('cam', {}), **cams.get('view', {})}.items():
    if names and nm not in names: continue
    cd = bpy.data.cameras.new(nm); co = bpy.data.objects.new(nm, cd); S.collection.objects.link(co); cd.clip_end = 1000; cd.clip_start = .05; w0, h0 = c['size']; cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36
    if 'f' in c:
        from scipy_free import rotvec
        R = rotvec(c['rv']); r, dn, fw = R; X, Y, Z = tob(r), tob(-dn), tob(-fw); co.matrix_world = Matrix(((X[0], Y[0], Z[0], c['c'][0]), (X[1], Y[1], Z[1], -c['c'][2]), (X[2], Y[2], Z[2], c['c'][1]), (0, 0, 0, 1))); cd.lens = 36 * c['f'] / w0; cd.shift_x = -c['pp'][0] / w0; cd.shift_y = c['pp'][1] / w0
    else: co.location = tob(c['c']); co.rotation_euler = (tob(c['t']) - tob(c['c'])).to_track_quat('-Z', 'Y').to_euler(); cd.angle = math.radians(c['fov'])
    S.camera = co; S.render.resolution_x = W; S.render.resolution_y = round(W * h0 / w0); q = c.get('crop')
    if q: S.render.use_border = True; S.render.use_crop_to_border = True; S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = q[0] / w0, q[2] / w0, 1 - q[3] / h0, 1 - q[1] / h0
    else: S.render.use_border = False
    S.render.filepath = os.path.join(out, nm + '.png'); t0 = time.time(); bpy.ops.render.render(write_still=True); print('VIEW', nm, round(time.time() - t0, 1), 's', flush=True)
