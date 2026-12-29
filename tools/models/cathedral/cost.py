"""What a picture costs: pixels shaded by each level of the cathedral, from the files of the game, without a graphics card.
python3 cost.py <public/models/cathedral> [width height]
A triangle runs the shader for its area plus the pixels its edges touch (4x MSAA), in 2x2 quads. Small triangles therefore cost far more than they cover. 'layers' = shaded / covered."""
import gzip, json, math, sys
import numpy as np
D = sys.argv[1]; W, H = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1280, 720)


def read(f):
    b = gzip.open(f'{D}/{f}').read(); n = int.from_bytes(b[:4], 'little'); h = json.loads(b[4:4 + n]); at = 4 + n; G = {}
    for g in h['groups']:
        F, V = g['faces'], g['verts']; L = np.frombuffer(b, np.uint8, F, at); at += F * 5; q = np.frombuffer(b, np.uint8, V * 6, at).reshape(2, -1); at += V * 6; p = (q[0].astype(np.int32) | q[1].astype(np.int32) << 8).astype(np.uint16).view(np.int16).reshape(3, V)
        P = np.cumsum(p.astype(np.int64), 1).astype(np.int16).T * (h['q'] / 32767); at += 3 * (V if g['vn'] else F) + g['uvs'] * 4; s = np.r_[0, np.cumsum(L)[:-1]]; T = np.concatenate([np.stack([s[L > j], s[L > j] + j - 1, s[L > j] + j], 1) for j in range(2, int(L.max()))]); G[g['name']] = dict(T=P[T], min=np.array(g['min']), max=np.array(g['max']), tris=g['tris'])
    return G


mid, near = read('mid.bin'), read('near.bin'); trim = {'trim', 'gold', 'lace', 'glass', 'lamp'}
def cost(T, c, t, fov, two):
    c = np.array(c, float); f = np.array(t, float) - c; f /= np.linalg.norm(f); r = np.cross(f, (0, 1, 0)); r /= np.linalg.norm(r); u = np.cross(r, f); q = T - c; z = q @ f; ok = (z > .15).all(1); q, z = q[ok], z[ok]; k = H / 2 / math.tan(math.radians(fov) / 2); x, y = q @ r / z * k, q @ u / z * k; a = ((x[:, 1] - x[:, 0]) * (y[:, 2] - y[:, 0]) - (x[:, 2] - x[:, 0]) * (y[:, 1] - y[:, 0])) / 2
    vis = (x.max(1) > -W / 2) & (x.min(1) < W / 2) & (y.max(1) > -H / 2) & (y.min(1) < H / 2) & ((a > 0) | two); x, y, a = x[vis], y[vis], np.abs(a[vis]); e = sum(np.hypot(x[:, i] - x[:, i - 1], y[:, i] - y[:, i - 1]) for i in range(3)); big = np.minimum(1, W * H / np.maximum(a, 1)); a, e = a * big, np.minimum(e, 2 * (W + H)); return len(a), a.sum(), (a + e * .64 + 1).sum(), (a + e * 1.9 + 4).sum()
def layers(L, c, t, fov, w=400):
    """parts drawn one after the other into a small depth buffer: how often a pixel runs the shader, in this order"""
    h = w * H // W; Z = np.full((h, w), 1e9); n = 0; c = np.array(c, float); f = np.array(t, float) - c; f /= np.linalg.norm(f); r = np.cross(f, (0, 1, 0)); r /= np.linalg.norm(r); u = np.cross(r, f); k = h / 2 / math.tan(math.radians(fov) / 2)
    for T, two in L:
        q = T - c; z = q @ f; ok = (z > .3).all(1); q, z = q[ok], z[ok]; x, y = q @ r / z * k + w / 2, h / 2 - q @ u / z * k; a = (x[:, 1] - x[:, 0]) * (y[:, 2] - y[:, 0]) - (x[:, 2] - x[:, 0]) * (y[:, 1] - y[:, 0]); g = (x.max(1) > 0) & (x.min(1) < w) & (y.max(1) > 0) & (y.min(1) < h) & (np.abs(a) > 1e-6) & (two | (a < 0)); 
        for X, Y, I, A in zip(x[g], y[g], 1 / z[g], a[g]):
            x0, x1, y0, y1 = max(0, math.ceil(X.min() - .5)), min(w - 1, math.floor(X.max() - .5)), max(0, math.ceil(Y.min() - .5)), min(h - 1, math.floor(Y.max() - .5))
            if x1 < x0 or y1 < y0: continue
            gx, gy = np.arange(x0, x1 + 1) + .5, (np.arange(y0, y1 + 1) + .5)[:, None]; b1 = ((gx - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (gy - Y[0])) / A; b2 = ((X[1] - X[0]) * (gy - Y[0]) - (gx - X[0]) * (Y[1] - Y[0])) / A; d = 1 / np.maximum(1e-6, I[0] + b1 * (I[1] - I[0]) + b2 * (I[2] - I[0])); S = Z[y0:y1 + 1, x0:x1 + 1]; m = (b1 >= 0) & (b2 >= 0) & (b1 + b2 <= 1) & (d < S); n += int(m.sum()); S[m] = d[m]
    return n / max(1, int((Z < 1e8).sum()))


def outer(T):
    """faces that lie furthest out in the direction they look to come first: the order the loader uses"""
    n = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; m = (T.min((0, 1)) + T.max((0, 1))) / 2; return T[np.argsort(-((T.mean(1) - m) * n).sum(1), kind='stable')]


V = {'door 5 m': ((-44.6, 1.75, -3.2), (-37, 3.6, .4), 62), 'west 15 m': ((-51, 1.75, 3.5), (-34, 8.5, 0), 66), 'south 13 m': ((8, 2.4, 29), (-1.5, 7, 15), 62), 'north 12 m': ((0, .7, -31), (0, 5, -14), 62), 'square 45 m': ((-80, 1.7, 10), (-30, 12, 0), 58)}
for n, (c, t, fov) in V.items():
    e = np.array(c); P = [(float(np.linalg.norm(np.maximum(0, np.maximum(g['min'] - e, e - g['max'])))), k) for k, g in near.items()]; s = sum(g['tris'] for g in mid.values()); on = set()
    for d, k in sorted(P):
        m = near[k]['tris'] - mid[k]['tris']
        if d < 22 and s + m <= 150000: on.add(k); s += m
    print(f'\n{n}: near {"".join(sorted(on)) or "-"}, {s} triangles of {sum(g["tris"] for g in mid.values())} middle; draw calls {len(mid)}')
    for lab, pick in (('all middle', lambda k: mid[k]), ('as drawn', lambda k: near[k] if k in on else mid[k])):
        for part, keys in (('walls', [k for k in mid if k not in trim]), ('trim', [k for k in mid if k in trim])):
            R = np.array([cost(pick(k)['T'], c, t, fov, k in trim) for k in keys]).sum(0); print(f'   {lab:10s} {part:5s} triangles in view {int(R[0]):7d}  pixels {R[1] / 1e6:5.2f} M  shaded {R[2] / 1e6:5.2f} M  with quads {R[3] / 1e6:5.2f} M  layers {R[3] / max(1, R[1]):.1f}')
    far = lambda k: float(np.linalg.norm(np.maximum(0, np.maximum(mid[k]['min'] - e, e - mid[k]['max']))))
    pick = lambda k: near[k] if k in on else mid[k]; q = lambda K: [(pick(k)['T'], k in trim) for k in K]; print('   shader runs per covered pixel: by name', round(layers(q(sorted(mid)), c, t, fov), 2), '  nearest part first', round(layers(q(sorted(mid, key=lambda k: (k in trim, far(k)))), c, t, fov), 2), '  and outer faces first', round(layers([(outer(T), b) for T, b in q(sorted(mid, key=lambda k: (k in trim, far(k))))], c, t, fov), 2))
