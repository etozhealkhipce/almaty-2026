# Blender: one model as it was downloaded -> .cache-props/<kind>.bin (triangles) and two pictures (colour, roughness and shade in the corners). Called by add.mjs, not by hand.
# What the fields of models.json mean stands in README.md.
import bpy, sys, os, re, json, math, struct
import numpy as np
from mathutils import Vector, Matrix
kind, src, cache = sys.argv[sys.argv.index('--') + 1:][:3]; J = json.load(open(os.environ.get('MODELS') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models.json')))[kind]
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
(bpy.ops.wm.usd_import if src.endswith(('usda', 'usdc', 'usd')) else bpy.ops.import_scene.gltf)(filepath=src)
hit = lambda l, n: any(re.search(e if isinstance(e, str) else e[0], n) for e in l)
# ---- one mesh in metres: front to +Y, middle at 0, 0, foot at 0
dg = bpy.context.evaluated_depsgraph_get(); keep = []
for o in [o for o in S.objects if o.type == 'MESH']:
    if J.get('only') and not re.search(J['only'], o.name): continue
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); me.transform(o.matrix_world); n = bpy.data.objects.new('p', me); keep.append(n)
    if o.matrix_world.determinant() < 0: me.flip_normals()
for o in list(S.objects): bpy.data.objects.remove(o)
for o in keep: S.collection.objects.link(o); o.select_set(True)
bpy.context.view_layer.objects.active = keep[0]
if len(keep) > 1: bpy.ops.object.join()
o = bpy.context.object; me = o.data; me.transform(Matrix.Rotation(math.radians(J.get('yaw', 0)), 4, 'Z'))
def box(): P = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); return P.min(0), P.max(0)
lo, hi = box(); k = J['scale'] if 'scale' in J else [J['size'][1] / (hi - lo)['xyz'.index(J['size'][0])]] * 3
me.transform(Matrix.Diagonal((*k, 1)) @ Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2])))
import bmesh
b = bmesh.new(); b.from_mesh(me); mats = [m.name if m else '' for m in me.materials]
bmesh.ops.delete(b, geom=[f for f in b.faces if hit(J.get('drop', []), mats[f.material_index])], context='FACES')
bmesh.ops.triangulate(b, faces=b.faces); bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0004); bmesh.ops.dissolve_degenerate(b, edges=b.edges, dist=.0002); bmesh.ops.triangulate(b, faces=b.faces); n0 = len(b.faces); b.to_mesh(me); b.free()
if n0 > J['tris'][0]: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = J['tris'][0] / n0; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
# ---- colours of flat paints, our own poster
def bsdf(m): return next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if m and m.use_nodes else None
def unlink(t, s): [t.links.remove(l) for l in list(s.links)]
for m in me.materials:
    n = bsdf(m)
    for e, c in J.get('paint', []):
        if re.search(e, m.name): unlink(m.node_tree, n.inputs['Base Color']); n.inputs['Base Color'].default_value = (*c, 1)
    if hit(J.get('poster', []), m.name):
        W, H = 256, 512; y, x = np.mgrid[0:H, 0:W] / np.array([H, W]).reshape(2, 1, 1); g = np.stack([.75 - .45 * y, .22 + .2 * y, .1 + .45 * y], -1); r = lambda f, s: .5 * np.sin(x * f + s) + .3 * np.sin(x * f * 2.3 + s * 2) + .2 * np.abs(np.sin(x * f * 4.1 + s))
        for base, amp, col in ((.55, .12, (.75, .78, .85)), (.42, .1, (.16, .24, .36)), (.25, .07, (.05, .14, .09))): g = np.where((y < base + amp * r(7, base * 9))[..., None], np.array(col), g)
        im = bpy.data.images.new('poster', W, H); im.pixels.foreach_set(np.concatenate([np.clip(g[::-1], 0, 1) ** (1 / 2.2), np.ones((H, W, 1))], -1).astype(np.float32).ravel()); t = next(q for q in m.node_tree.nodes if q.type == 'TEX_IMAGE' and any(l.to_socket.name in ('Base Color', 'Emission Color', 'Color') for s in q.outputs for l in s.links)); t.image = im
# foreign lettering: a clean piece of the same panel is laid over it in every picture of the material, with soft edges
    for e, (x, y, w, h), (sx, sy) in J.get('patch', []):
        if not re.search(e, m.name): continue
        for im in {q.image for q in m.node_tree.nodes if q.type == 'TEX_IMAGE' and q.image}:
            W, H = im.size; a = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(H, W, 4); k = W / 1024; X, Y, w_, h_, SX, SY = (int(v * k) for v in (x, y, w, h, sx, sy)); t = lambda n: np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / (12 * k), 0, 1)
            g = np.minimum.outer(t(h_), t(w_))[..., None]; r0, r1 = H - Y - h_, H - SY - h_; a[r0:r0 + h_, X:X + w_] = a[r0:r0 + h_, X:X + w_] * (1 - g) + a[r1:r1 + h_, SX:SX + w_].copy() * g; im.pixels.foreach_set(a.ravel()); im.update()
mats = [m.name if m else '' for m in me.materials]; cls = np.array([1 if hit(J.get('glass', []), mats[p.material_index]) else 2 if hit(J.get('glow', []), mats[p.material_index]) else 0 for p in me.polygons], np.uint8)
# ---- new flat map of the whole thing, every face with its own place
old = me.uv_layers.active; uv = me.uv_layers.new(name='atlas', do_init=False)
for l in me.uv_layers: l.active_render = old is not None and l.name == old.name
me.uv_layers.active = uv; uv = me.uv_layers['atlas']; me.uv_layers.active = uv
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.006, area_weight=0, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
# parts that are hardly seen (goods behind dark glass) give their room in the picture to the others
if J.get('dense'):
    U = np.empty(len(me.loops) * 2, np.float32); me.uv_layers['atlas'].uv.foreach_get('vector', U); U = U.reshape(-1, 2)
    for p in me.polygons:
        for e, k in J['dense']:
            if re.search(e, mats[p.material_index]): U[p.loop_start:p.loop_start + p.loop_total] *= k
    me.uv_layers['atlas'].uv.foreach_set('vector', U.ravel()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
# ---- pictures: colour as light, roughness, shade in the corners with the ground below
T = J['tex']; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; w = bpy.data.worlds.new('w'); S.world = w; w.light_settings.distance = .5
def bake(kindof, how, samples):
    im = bpy.data.images.new(kindof, T, T, float_buffer=False); im.colorspace_settings.name = 'sRGB' if kindof == 'c' else 'Non-Color'; S.cycles.samples = samples
    for m in me.materials: t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; m.node_tree.nodes.active = t
    bpy.ops.object.bake(type=how, margin=6, use_clear=True); px = np.empty(T * T * 4, np.float32); im.pixels.foreach_get(px); return px.reshape(T, T, 4)[..., :3]
for i, m in enumerate(me.materials):
    if m is None or not m.use_nodes: me.materials[i] = m = bpy.data.materials.new('m%d' % i); m.use_nodes = True
R = bake('r', 'ROUGHNESS', 1); bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, -.002)); g = bpy.context.object; g.select_set(False); o.select_set(True); bpy.context.view_layer.objects.active = o
A = bake('a', 'AO', 24); bpy.data.objects.remove(g)
for m in me.materials:
    t = m.node_tree; n = bsdf(m); e = t.nodes.new('ShaderNodeEmission'); out = next(q for q in t.nodes if q.type == 'OUTPUT_MATERIAL'); s = n and n.inputs['Base Color'] or next((q.inputs['Color'] for q in t.nodes if 'Color' in q.inputs and q.type in ('EMISSION', 'BSDF_DIFFUSE') and q is not e), None)
    if n and not s.links and max(s.default_value[:3]) < .004 and n.inputs['Emission Color'].links: s = n.inputs['Emission Color']
    if s and s.links: t.links.new(s.links[0].from_socket, e.inputs[0])
    elif s: e.inputs[0].default_value = s.default_value
    unlink(t, out.inputs[0]); t.links.new(e.outputs[0], out.inputs[0])
C = bake('c', 'EMIT', 1)
# ---- file
me.calc_loop_triangles(); n = len(me.loop_triangles); L = np.empty(n * 3, np.int32); me.loop_triangles.foreach_get('loops', L); V = np.empty(n * 3, np.int32); me.loop_triangles.foreach_get('vertices', V); pi = np.empty(n, np.int32); me.loop_triangles.foreach_get('polygon_index', pi)
P = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', P); N = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get('vector', N); U = np.empty(len(me.loops) * 2, np.float32); me.uv_layers['atlas'].uv.foreach_get('vector', U)
P, N, U = P.reshape(-1, 3)[V], N.reshape(-1, 3)[L], U.reshape(-1, 2)[L]; P, N = (np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1) for a in (P, N)); lo, hi = P.min(0), P.max(0)
img = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)[::-1].tobytes(); h = json.dumps(dict(n=n, tex=T, lo=lo.tolist(), hi=hi.tolist(), was=n0)).encode(); h += b' ' * (-len(h) % 4)
open(os.path.join(cache, kind + '.bin'), 'wb').write(struct.pack('<I', len(h)) + h + P.astype('<f4').tobytes() + N.astype('<f4').tobytes() + U.astype('<f4').tobytes() + img(C) + img(np.stack([A[..., 0], R[..., 0], R[..., 0]], -1)) + cls[pi].tobytes())
print('IMPORTED', kind, 'triangles', n0, '->', n, 'size', ' x '.join('%.2f' % v for v in hi - lo))
