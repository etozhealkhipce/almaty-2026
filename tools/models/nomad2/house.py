"""The low picture over every house of Nomad 2: red = ambient occlusion of the walls among boxes, bows and neighbours, green = dirt where water runs, blue = tone of the plaster.
blender -b -P house.py -- <house.json from export.mjs> <out folder> [pixels, not used] [samples=64]
With views in house.json and the baked sheets beside it (sheets/<name>_col.png …) it also draws test pictures of the finished walls."""
import bpy, base64, json, math, os, sys, time
import numpy as np

plan_f, out = sys.argv[sys.argv.index('--') + 1:][:2]
rest = sys.argv[sys.argv.index('--') + 3:]; SPP = int(rest[1]) if len(rest) > 1 else 64
D = json.load(open(plan_f)); M = D['MAP']; os.makedirs(out, exist_ok=True); sheets = os.path.join(os.path.dirname(os.path.abspath(plan_f)), 'sheets')
T = {'Float32Array': np.float32, 'Uint8Array': np.uint8, 'Int8Array': np.int8, 'Uint16Array': np.uint16, 'Uint32Array': np.uint32}
un = lambda v: np.frombuffer(base64.b64decode(v[1]), T[v[0]])
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_denoising = False
pr = bpy.context.preferences.addons['cycles'].preferences
for t in ('OPTIX', 'CUDA'):
    try:
        pr.compute_device_type = t; pr.get_devices(); g = [d for d in pr.devices if d.type == t]
        if g:
            for d in pr.devices: d.use = d.type == t
            S.cycles.device = 'GPU'; print('device', t, g[0].name); break
    except Exception as e: print(t, e)


def mesh(name, pos, idx):
    p = pos.reshape(-1, 3); v = np.stack([p[:, 0], -p[:, 2], p[:, 1]], 1).astype(np.float32); me = bpy.data.meshes.new(name); n = len(idx)
    me.vertices.add(len(v)); me.vertices.foreach_set('co', v.ravel()); me.loops.add(n); me.loops.foreach_set('vertex_index', idx.astype(np.int32)); me.polygons.add(n // 3); me.polygons.foreach_set('loop_start', np.arange(0, n, 3, dtype=np.int32)); me.update(calc_edges=True); o = bpy.data.objects.new(name, me); S.collection.objects.link(o); return o


def uv(o, name, val, idx): l = o.data.uv_layers.new(name=name); l.data.foreach_set('uv', val.reshape(-1, 2)[idx].astype(np.float32).ravel())


walls, parts = [], []
for i, k in enumerate(D['kit']):
    pos, idx, ax, hm, tint, u = un(k['pos']), un(k['index']).astype(np.int64), un(k['ax']).reshape(-1, 4), un(k['hm']) / 65535, un(k['tint']).reshape(-1, 4), un(k['uv']); F = idx.reshape(-1, 3); w = ax[F[:, 0], 1] > 0
    for part, on in ((walls, w), (parts, ~w)):
        J = F[on].ravel(); o = mesh(f'k{i}{"wp"[part is parts]}', pos, J); uv(o, 'sheet', u, J); uv(o, 'map', hm, J)
        a = o.data.attributes.new('lay', 'INT', 'FACE'); lay = ax[F[on][:, 0], 0].astype(np.int32); a.data.foreach_set('value', lay); c = o.data.color_attributes.new('tint', 'FLOAT_COLOR', 'CORNER'); q = np.ones((len(J), 4), np.float32); q[:, :3] = tint[J][:, :3] / 128; c.data.foreach_set('color', q.ravel())
        for l in range(len(D['LAY'])): o.data.materials.append(None)
        o.data.polygons.foreach_set('material_index', lay); part.append(o)
m = D['main']; pos, idx, ax, col = un(m['pos']), un(m['index']).astype(np.int64), un(m['ax']).reshape(-1, 4), un(m['col']).reshape(-1, 4); F = idx.reshape(-1, 3); glass = ax[F[:, 0], 1] == 1
rest_o = mesh('rest', pos, F[~glass].ravel()); glass_o = mesh('glass', pos, F[glass].ravel()); c = rest_o.data.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER'); q = np.ones((len(F[~glass]) * 3, 4), np.float32); q[:, :3] = (col[F[~glass].ravel()][:, :3] / 255) ** 2.2; c.data.foreach_set('color', q.ravel())

# ---- occlusion, baked into the second coordinates
W, H = M['w'], M['h']; w0 = bpy.data.worlds.new('w'); S.world = w0; w0.light_settings.distance = 3.2; im = bpy.data.images.new('ao', W, H, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
im.pixels.foreach_set(np.ones(W * H * 4, np.float32))
bm = bpy.data.materials.new('bake'); bm.use_nodes = True; tx = bm.node_tree.nodes.new('ShaderNodeTexImage'); tx.image = im; bm.node_tree.nodes.active = tx; t0 = time.time(); S.cycles.samples = SPP * 2
for o in walls:
    for l in range(len(D['LAY'])): o.data.materials[l] = bm
    o.data.uv_layers.active = o.data.uv_layers['map']; o.data.uv_layers['map'].active_render = True; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='AO', use_clear=False, margin=3)
ao = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(ao); ao = ao.reshape(H, W, 4); cover = ao[..., 0] < .995; ao = np.where(cover, ao[..., 0], 1); print('AO', round(time.time() - t0, 1), 's, covered', round(float(cover.mean()), 3), 'mean', round(float(ao[cover].mean()), 3))

# ---- dirt: water comes off the ends of sills, off the foot of the boxes and off the mouldings and leaves dark streaks; seeded, so that every bay gets its own
R = np.random.default_rng(1893); px = M['px']; dirt = np.zeros((H, W), np.float32); yy = np.arange(H)[:, None]
soft = lambda n, k: np.convolve(R.random(n + 2 * k), np.ones(k) / k, 'same')[k:n + k]
for x, y, w in D['DRIPS']:
    a, b = max(0, int((x - .06) * px)), min(W, int((x + w + .06) * px) + 1); n = b - a; top = int(y * px); long = w > 3
    if n < 2 or top < 2: continue
    u = np.linspace(0, 1, n); edge = np.clip(1 - np.minimum(u, 1 - u) * w / .22, 0, 1) if not long else np.zeros(n)
    amp = (.16 + .75 * edge * R.uniform(.35, 1.1) + .25 * R.random(n) ** 2) * R.uniform(.45, 1.15); ln = (R.uniform(.5, 1.5) + 1.3 * edge * R.random()) * (.55 + .9 * R.random(n))
    if long: k = soft(n, 7); amp = np.clip((k - .5) * 3.4, 0, .5) + .05; ln = .35 + 1.5 * np.clip(k - .4, 0, 1) * 2 * R.random(n)
    h = int(3.4 * px); r = np.arange(h)[:, None] / px; f = np.clip(1 - r / ln[None], 0, 1) ** 1.4 * amp[None]; lo = max(0, top - h); part = f[:top - lo][::-1]; dirt[lo:top, a:b] = 1 - (1 - dirt[lo:top, a:b]) * (1 - np.clip(part, 0, .85))
def noise(sx, sy):
    g = R.random((H // sy + 3, W // sx + 3)).astype(np.float32); y, x = np.mgrid[0:H, 0:W]; x = x / sx; y = y / sy; i, j = x.astype(int), y.astype(int); a, b = x - i, y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return (g[j, i] * (1 - a) + g[j, i + 1] * a) * (1 - b) + (g[j + 1, i] * (1 - a) + g[j + 1, i + 1] * a) * b
row = D['TOP'] + .8 + 2.2 + .4; foot = (yy / px) % row - .2 - 2.2; dirt = np.clip(dirt + np.clip(1 - np.abs(foot - .1) / .55, 0, 1) * (.25 + .5 * noise(9, 7)), 0, 1)
tone = .5 * noise(42, 30) + .3 * noise(13, 40) + .2 * noise(5, 60); hard = noise(4, 24); dirt *= .7 + .5 * hard
rgb = np.ones((H, W, 4), np.float32); rgb[..., 0], rgb[..., 1], rgb[..., 2] = ao, np.clip(dirt, 0, 1), np.clip(tone, 0, 1)
o8 = bpy.data.images.new('house', W, H); o8.colorspace_settings.name = 'Non-Color'; o8.pixels.foreach_set(rgb.ravel()); o8.filepath_raw = os.path.join(out, 'house.png'); o8.file_format = 'PNG'; o8.save()

# ---- test pictures
if D['views'] and os.path.isdir(sheets):
    hm = bpy.data.images.load(os.path.join(out, 'house.png')); hm.colorspace_settings.name = 'Non-Color'
    for name, l in D['LAY'].items():
        m = bpy.data.materials.new(name); m.use_nodes = True; n, k = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']; uvn = n.new('ShaderNodeUVMap'); uvn.uv_map = 'sheet'; uvm = n.new('ShaderNodeUVMap'); uvm.uv_map = 'map'
        def tex(kind, data, node=uvn, im=None):
            t = n.new('ShaderNodeTexImage'); t.image = im or bpy.data.images.load(os.path.join(sheets, f'{name}_{kind}.png'), check_existing=True)
            if data: t.image.colorspace_settings.name = 'Non-Color'
            k.new(node.outputs[0], t.inputs[0]); return t.outputs[0]
        def mul(a, c): x = n.new('ShaderNodeVectorMath'); x.operation = 'MULTIPLY'; k.new(a, x.inputs[0]); k.new(c, x.inputs[1]); return x.outputs[0]
        at = n.new('ShaderNodeVertexColor'); at.layer_name = 'tint'; c = mul(tex('col', 0), at.outputs[0])
        if l < 3:
            s = n.new('ShaderNodeSeparateColor'); k.new(tex('', 1, uvm, hm), s.inputs[0]); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[7].default_value = (.42, .38, .33, 1); k.new(s.outputs[1], x.inputs[0]); k.new(c, x.inputs[6]); c = x.outputs[2]
        k.new(c, b.inputs['Base Color']); k.new(tex('rough', 1), b.inputs['Roughness']); nm = n.new('ShaderNodeNormalMap'); nm.uv_map = 'sheet'; k.new(tex('nor', 1), nm.inputs['Color']); k.new(nm.outputs[0], b.inputs['Normal'])
        for o in walls + parts: o.data.materials[l] = m
    for o, rough, base in ((rest_o, .8, None), (glass_o, .04, (.035, .042, .05, 1))):
        m = bpy.data.materials.new('r'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
        if base: b.inputs['Base Color'].default_value = base; b.inputs['IOR'].default_value = 2
        else: a = m.node_tree.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'col'; m.node_tree.links.new(a.outputs[0], b.inputs['Base Color'])
        o.data.materials.append(m)
    w0.use_nodes = True; nt = w0.node_tree; sk = nt.nodes.new('ShaderNodeTexSky'); sk.sky_type = 'NISHITA'; sk.sun_elevation = math.radians(47); sk.sun_rotation = math.radians(235); sk.sun_intensity = .5; nt.links.new(sk.outputs[0], nt.nodes['Background'].inputs[0]); nt.nodes['Background'].inputs[1].default_value = .12
    S.view_settings.view_transform = 'AgX'; S.render.resolution_x, S.render.resolution_y = 1280, 800; S.cycles.samples = SPP * 2; S.cycles.use_denoising = True
    from mathutils import Vector
    for v in D['views']:
        cam = bpy.data.objects.new(v['name'], bpy.data.cameras.new('c')); S.collection.objects.link(cam); f = lambda p: Vector((p[0], -p[2], p[1])); cam.location = f(v['cam']); cam.rotation_euler = (f(v['to']) - f(v['cam'])).to_track_quat('-Z', 'Y').to_euler(); cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(v['fov']); S.camera = cam; S.render.filepath = os.path.join(out, 'view-' + v['name'] + '.png'); t0 = time.time(); bpy.ops.render.render(write_still=True); print('VIEW', v['name'], round(time.time() - t0, 1), 's', flush=True)
