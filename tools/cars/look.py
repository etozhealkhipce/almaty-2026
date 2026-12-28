# Draws what look.mjs has read: one row per car, one column per view. Not called by hand.
import bpy, sys, json, math, os
import numpy as np
from mathutils import Vector
J = json.load(open(sys.argv[-1])); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; W, H = 560, 330; lin = lambda h: [((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5)]
S.render.engine = 'CYCLES'; S.cycles.samples = 8; S.cycles.use_denoising = True; S.cycles.max_bounces = 3; S.cycles.transparent_max_bounces = 12; S.render.resolution_x = W; S.render.resolution_y = H; S.view_settings.view_transform = 'AgX'
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; t = w.node_tree; sky = t.nodes.new('ShaderNodeTexSky'); sky.sun_elevation = .75; sky.sun_rotation = 2.4; sky.sun_intensity = .5; t.links.new(sky.outputs[0], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = .16
def mat(name, col=None, rough=.4, metal=0, alpha=1, coat=0, attr=False, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Alpha'].default_value = alpha; b.inputs['Coat Weight'].default_value = coat
    if attr: a = t.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'c'; t.links.new(a.outputs[0], b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value = (*col, 1)
    geo = t.nodes.new('ShaderNodeNewGeometry'); mix = t.nodes.new('ShaderNodeMixShader'); tr = t.nodes.new('ShaderNodeBsdfTransparent'); t.links.new(geo.outputs['Backfacing'], mix.inputs[0]); t.links.new(b.outputs[0], mix.inputs[1]); t.links.new(tr.outputs[0], mix.inputs[2]); t.links.new(mix.outputs[0], t.nodes['Material Output'].inputs[0]) # the game does not draw backs either: a hole here is a hole there
    return m
M = {'paint': mat('paint', lin(J['colour']), .35, .3, 1, 1), 'plain': mat('plain', rough=.5, attr=True), 'metal': mat('metal', rough=.2, metal=.9, attr=True), 'lampm': mat('lampm', rough=.1, attr=True), 'glass': mat('glass', [.004, .006, .006], .04, 0, .55), 'dark': mat('dark', [.002, .002, .002], .04, 0, .85), 'lens': mat('lens', [.03, .03, .03], .03, 0, .16), 'plate': mat('plate', [.8, .8, .78], .5), 'city': mat('city', [1, 1, 1], .4, .32, 1, 1), 'board': mat('board', [.9, .3, .02], .5), 'ground': mat('ground', [.11, .108, .1], .9)}
def city():
    """the livery of the city bus, the same drawing as lv=3 in the paint shader of src/cars.js: green below a wave, a white line, yellow above"""
    t = M['city'].node_tree; g = t.nodes.new('ShaderNodeNewGeometry'); x = t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(g.outputs['Position'], x.inputs[0])
    def m(op, a, b):
        n = t.nodes.new('ShaderNodeMath'); n.operation = op
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: t.links.new(v, n.inputs[i])
        return n.outputs[0]
    z, y = x.outputs['Y'], x.outputs['Z']; w = m('SUBTRACT', y, m('ADD', m('ADD', m('MULTIPLY', m('SINE', m('ADD', m('MULTIPLY', z, .62), .4), 0), .2), 1.02), m('MULTIPLY', z, -.045)))
    r = t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.interpolation = 'CONSTANT'; e = r.color_ramp.elements; e[0].color = (.055, .36, .075, 1); e[1].position = .5; e[1].color = (.93, .93, .93, 1); q = e.new(.63); q.color = (.86, .62, .03, 1); t.links.new(m('ADD', w, .5), r.inputs[0]); t.links.new(r.outputs[0], t.nodes['Principled BSDF'].inputs['Base Color'])
city()
order = list(M); G = lambda p: (-p[..., [0]], p[..., [2]], p[..., [1]])
def mesh(name, P, N, I, mi, C=None):
    P, N = (np.concatenate([-a[:, [0]], a[:, [2]], a[:, [1]]], 1) for a in (P, N)); me = bpy.data.meshes.new(name); me.from_pydata(P.tolist(), [], I.reshape(-1, 3).tolist()); [me.materials.append(M[k]) for k in order]; me.polygons.foreach_set('material_index', mi)
    if C is not None: a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([C, np.ones((len(C), 1))], 1).ravel())
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set_from_vertices(N.tolist()); o = bpy.data.objects.new(name, me); S.collection.objects.link(o); return o
bpy.ops.mesh.primitive_plane_add(size=300); bpy.context.object.data.materials.append(M['ground']); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera = cam; cam.data.clip_start = .05
V = {'34': (-.62, .16), 'r34': (math.pi + .62, .2), 'side': (-math.pi / 2, .06), 'front': (0, .06), 'rear': (math.pi, .08), 'l34': (.62, .16), 'eye': (-.8, .22), 'top': (-.7, .9)}; rows = []
for K in J['cars']:
    objs = []
    for part, q in K['parts'].items():
        P, N, I = np.array(q['P'], float).reshape(-1, 3), np.array(q['N'], float).reshape(-1, 3), np.array(q['I'], int); f = I.reshape(-1, 3)[:, 0]
        if part == 'paint': mi = np.full(len(f), order.index('city' if K.get('livery') == 3 else 'paint')); C = None
        elif part == 'glass': r = np.array(q['C']).reshape(-1, 3)[f, 0]; mi = np.where(r > .9, order.index('glass'), np.where(r > .4, order.index('lens'), order.index('dark'))); C = None
        else: C = np.array(q['C']).reshape(-1, 3); w = np.array(q['W'])[f]; mi = np.where((w == -7) | (w > 5), order.index('metal'), np.where(np.isin(w, [-2, -3, -5, -8, -9, -6]), order.index('lampm'), order.index('plain')))
        objs.append(mesh(K['name'] + part, P, N, I, mi, C))
    for fr, y, z, tilt in [p[:4] for p in K['plate']]: e = 1 if fr else -1; c, d = .056 * math.cos(tilt), .056 * math.sin(tilt); objs.append(mesh('plate', np.array([[.26 * e, y - c, z - d * e], [-.26 * e, y - c, z - d * e], [-.26 * e, y + c, z + d * e], [.26 * e, y + c, z + d * e]]), np.array([[0, 0, -e]] * 4, float), np.array([0, 1, 2, 0, 2, 3]), np.array([order.index('plate')] * 2)))
    for y, z, w2, h2, back in K.get('boards', []): e = -1 if back else 1; objs.append(mesh('board', np.array([[w2 * e, y - h2, z], [-w2 * e, y - h2, z], [-w2 * e, y + h2, z], [w2 * e, y + h2, z]]), np.array([[0, 0, -e]] * 4, float), np.array([0, 1, 2, 0, 2, 3]), np.array([order.index('board')] * 2)))
    row = []
    for v in J['views']:
        if v == 'grille': cam.data.angle = math.radians(24); c = Vector((0, -K['L'] / 2, max(.72, K['H'] * .34))); cam.location = c + Vector((-.35, -2.6, .3)) # for emblems
        elif v == 'boot': cam.data.angle = math.radians(30); c = Vector((0, K['L'] / 2, K['H'] * (.62 if K['H'] < 2 else .45))); cam.location = c + Vector((-.3, 2.6, .25)) # lettering on the lid
        elif v == 'helm': x, y, z = K['driver'][:3]; cam.data.angle = math.radians(65); c = Vector((-x, z - .6, y + .16)); cam.location = Vector((-x - .1, z - .12, y + .42)) # the steering wheel as the driver sees it
        elif v in ('hub', 'cap'): r, z = K['wheel']; cam.data.angle = math.radians(30 if v == 'hub' else 11); c = Vector((K['W'] / 2, z, r)); cam.location = c + Vector((r * 4.6, -r * 1.2, r * .5)) # one front wheel
        elif v[0] == '@': q = [float(t) for t in v[1:].split('/')]; cam.data.angle = math.radians(q[6]); c = Vector((-q[3], q[5], q[4])); cam.location = Vector((-q[0], q[2], q[1])) # a free camera, for the steering wheel
        elif v in ('nose', 'tail'): sg = -1 if v == 'nose' else 1; cam.data.angle = math.radians(40); c = Vector((0, sg * K['L'] / 2, max(.75, K['H'] * .38))); cam.location = c + Vector((-.9, sg * max(2.6, K['H'] * 1.35), .45)) # for badges and plates
        else: a, e = V[v]; d = K['L'] * 2.15 if v != 'eye' else 5.5; cam.data.angle = math.radians(27 if v != 'eye' else 50); c = Vector((0, 0, K['H'] * .46)); cam.location = c + Vector((math.sin(a) * math.cos(e) * d, -math.cos(a) * math.cos(e) * d, math.sin(e) * d))
        cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler()
        S.render.filepath = J['out'] + '.tmp.png'; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(S.render.filepath); px = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(px); row.append(px.reshape(H, W, 4)); bpy.data.images.remove(im)
    rows.append(np.concatenate(row, 1)); [bpy.data.objects.remove(o) for o in objs]
A = np.concatenate(rows[::-1], 0); im = bpy.data.images.new('out', A.shape[1], A.shape[0]); im.pixels.foreach_set(A.ravel()); im.filepath_raw = J['out']; im.file_format = 'PNG'; im.save(); os.remove(J['out'] + '.tmp.png')
