# Hyundai Santa Fe of 2021-2023 (TM after the facelift), made for this game from nothing: no other model was used. Runs inside Blender 4.5 (no window), about 20 seconds:
#   blender -b --factory-startup -P tools/cars/santafe.py -- <folder for the models>/santafe.glb        then import.py and bake.mjs as for any other car, see docs/CARS.md
# The numbers were measured on photographs: the cameras of eleven pictures were solved from the known sizes (4785 x 1900 x 1685 mm, 2765 mm between the axles, tyres 235/55 R19), the lines of the body are where two or more of them agree, to about a centimetre.
#   1 the skin is one function g(x, y, z), below zero inside     2 its four sides are cut into triangles along windows, doors and lamps     3 parts that lie on the skin, grille, lamps, cabin, wheels     4 every material is called like its label in labels.json
# No emblems and no lettering. Metres: x to the side, y up from the road, z back from the middle between the axles.
import bpy, sys, os, math
import numpy as np
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt
A = np.asarray
def slopes(x, y):
    """modified Akima: smooth, and does not swing past the points"""
    x, y = A(x, float), A(y, float); n = len(x)
    if n == 2: return np.full(2, (y[1] - y[0]) / (x[1] - x[0]))
    d = np.diff(y) / np.diff(x); d = np.concatenate([[3 * d[0] - 2 * d[1], 2 * d[0] - d[1]], d, [2 * d[-1] - d[-2], 3 * d[-1] - 2 * d[-2]]]); w = np.abs(np.diff(d)) + np.abs(d[1:] + d[:-1]) / 2
    a, b = w[2:], w[:-2]; return np.where(a + b < 1e-12, 0, (a * d[1:-2] + b * d[2:-1]) / np.maximum(a + b, 1e-12))
def curve(*pts):
    p = A(pts, float); x, y = p[:, 0], p[:, 1]; m = slopes(x, y)
    def f(q):
        q = A(q, float); i = np.clip(np.searchsorted(x, q) - 1, 0, len(x) - 2); h = x[i + 1] - x[i]; t = (q - x[i]) / h; u = np.clip(t, 0, 1); v = (1 + 2 * u) * (1 - u) ** 2 * y[i] + u * (1 - u) ** 2 * h * m[i] + u * u * (3 - 2 * u) * y[i + 1] + u * u * (u - 1) * h * m[i + 1]
        return v + np.where(t < 0, t * h * m[i], 0) + np.where(t > 1, (t - 1) * h * m[i + 1], 0)
    return f
ss = lambda t: (lambda u: u * u * (3 - 2 * u))(np.clip(t, 0, 1))
def smax(a, b, k): h = np.maximum(k - np.abs(a - b), 0); return np.maximum(a, b) + h * h / (4 * k)
WZ, WY = 1.3825, .37
# rows of the side, from the sill up: [y along z, x along z, crease?]
ROWS = [
  [curve((-2.3, .24), (2.4, .24)), curve((-2.3, .80), (-1.9, .82), (-1, .79), (1, .79), (1.9, .83), (2.4, .78)), 0],
  [curve((-2.3, .34), (2.4, .34)), curve((-2.3, .83), (-1.9, .862), (-1, .852), (1, .855), (1.9, .875), (2.4, .83)), 0],
  [curve((-2.3, .43), (2.4, .43)), curve((-2.3, .84), (-1.93, .872), (-1.38, .885), (-.84, .884), (.2, .904), (.95, .896), (1.38, .892), (1.9, .882), (2.4, .835)), 0],
  [curve((-2.3, .56), (-1, .57), (.2, .585), (1, .60), (1.6, .62), (2.4, .62)), curve((-2.3, .84), (-1.93, .872), (-1.38, .887), (-.84, .893), (.2, .914), (.95, .905), (1.38, .893), (1.9, .885), (2.4, .835)), 1],
  [curve((-2.3, .72), (-1, .78), (.2, .80), (1, .82), (1.6, .84), (2.4, .84)), curve((-2.3, .84), (-1.9, .867), (-1.38, .884), (-.84, .871), (.2, .873), (.95, .879), (1.38, .889), (1.9, .866), (2.4, .81)), 0],
  [curve((-2.3, .90), (-1.79, .992), (-1.3, 1.035), (-.84, 1.052), (.2, 1.138), (1.29, 1.163), (1.85, 1.135), (2.4, 1.12)), curve((-2.3, .80), (-1.79, .838), (-1.3, .857), (-.84, .862), (.2, .866), (1.29, .851), (1.85, .834), (2.1, .81), (2.4, .77)), 1],
  [curve((-2.3, 1.03), (-1.6, 1.085), (-1.1, 1.12), (-.84, 1.10), (.2, 1.188), (1.254, 1.256), (1.8, 1.30), (2.4, 1.34)), curve((-2.3, .72), (-1.6, .80), (-1.1, .838), (-.84, .846), (.2, .832), (1.254, .781), (1.8, .728), (2.1, .68), (2.4, .62)), 1],
  [curve((-2.3, 1.6), (2.4, 1.6)), curve((-2.3, .54), (-1, .575), (-.32, .597), (.29, .623), (1.07, .625), (1.6, .60), (2.1, .555), (2.4, .52)), 0],
  [curve((-2.3, 1.76), (2.4, 1.76)), curve((-2.3, .42), (-1, .45), (-.32, .47), (.29, .50), (1.07, .50), (1.6, .48), (2.1, .43), (2.4, .40)), 0]]
def S(z, y):
    z, y = np.broadcast_arrays(A(z, float), A(y, float)); Y = np.stack([r[0](z) for r in ROWS]); X = np.stack([r[1](z) for r in ROWS]); d = np.diff(X, axis=0) / np.diff(Y, axis=0); h = np.diff(Y, axis=0); n = len(ROWS)
    L, R = np.empty_like(X), np.empty_like(X); L[0] = R[0] = d[0]; L[-1] = R[-1] = d[-1]
    for i in range(1, n - 1):
        m = (d[i - 1] * h[i] + d[i] * h[i - 1]) / (h[i] + h[i - 1]); c = ROWS[i][2]; L[i] = m + c * .75 * (d[i - 1] - m); R[i] = m + c * .75 * (d[i] - m)
    i = np.clip((Y[1:-1] <= y).sum(0), 0, n - 2); g = lambda M, j: np.take_along_axis(M, j[None], 0)[0]; y0, H = g(Y, i), g(Y, i + 1) - g(Y, i); t = (y - y0) / H; u = np.clip(t, 0, 1); m0, m1 = g(R, i), g(L, i + 1)
    v = (1 + 2 * u) * (1 - u) ** 2 * g(X, i) + u * (1 - u) ** 2 * H * m0 + u * u * (3 - 2 * u) * g(X, i + 1) + u * u * (u - 1) * H * m1 + np.where(t < 0, t * H * m0, 0) + np.where(t > 1, (t - 1) * H * m1, 0)
    r = np.hypot(np.abs(z) - WZ, y - WY); return v + .031 * ss((.73 - r) / .21) + .009 * ss((.645 - r) / .060) * ss((y - .40) / .14)
nosec = curve((.2, -2.23), (.30, -2.29), (.345, -2.339), (.40, -2.312), (.54, -2.343), (.62, -2.327), (.80, -2.327), (.917, -2.302), (1.005, -2.215), (1.08, -2.08), (1.2, -1.8))
nosex = curve((0, 0), (.2, .012), (.41, .045), (.55, .078), (.65, .122), (.75, .185), (.835, .262), (.88, .335), (.907, .41), (.94, .56), (1.0, .95))
def F(x, y): return nosec(y) + nosex(np.abs(x))
tailc = curve((.2, 2.28), (.30, 2.37), (.36, 2.408), (.46, 2.434), (.60, 2.437), (.70, 2.436), (.76, 2.428), (.95, 2.425), (1.10, 2.417), (1.17, 2.40), (1.235, 2.358), (1.36, 2.252), (1.49, 2.142), (1.53, 2.128), (1.575, 2.140), (1.62, 2.135), (1.75, 2.10))
tailu = curve((0, 0), (.25, .012), (.434, .05), (.55, .095), (.67, .175), (.75, .275), (.82, .43), (.9, .75)); taill = curve((0, 0), (.25, .010), (.45, .035), (.60, .085), (.768, .177), (.85, .275), (.90, .40), (.96, .75))
def B(x, y): x = np.abs(x); w = ss((A(y) - .66) / .30); return tailc(y) - tailu(x) * w - taill(x) * (1 - w)
topc = curve((-2.5, .86), (-2.32, .945), (-2.215, 1.005), (-2.0, 1.062), (-1.7, 1.112), (-1.35, 1.158), (-1.24, 1.180), (-1.19, 1.203), (-1.0, 1.292), (-.70, 1.432), (-.38, 1.577), (-.227, 1.628), (0, 1.660), (.35, 1.683), (.8, 1.688), (1.3, 1.675), (1.77, 1.648), (2.0, 1.612), (2.14, 1.583), (2.4, 1.52))
topk = curve((-2.4, .12), (-1.9, .12), (-1.4, .22), (-1.0, .39), (-.35, .27), (0, .10), (.4, 0), (2.4, 0)); topd = curve((-2.4, .06), (-2.0, .08), (-1.6, .10), (-1.2, .05), (-.8, .0), (-.35, .03), (.1, .09), (.8, .10), (1.6, .10), (2.1, .11), (2.4, .11))
dome = curve((-2.4, .30), (-2.0, .36), (-1.75, .40), (-1.5, .44), (-1.28, .50), (0, .5))
def T(x, z): x2 = A(x, float) ** 2; return .009 * ss((dome(z) + .02 - np.abs(x)) / .045) * ss((z + 2.17) / .25) * ss((-1.22 - z) / .15) + topc(z - topk(z) * x2) - topd(z) * x2 - .10 * np.maximum(np.abs(x) - .62, 0) * ss((-1.05 - z) / .2)
def kst(z): return curve((-2.4, .07), (-1.7, .06), (-1.2, .04), (-.9, .035), (-.3, .05), (.3, .09), (1.8, .09), (2.1, .05), (2.4, .05))(z)
KF = .06
def kb(y): return .05 - .032 * ss((A(y) - 1.30) / .15)
def g(x, y, z):
    a = smax(A(x, float) - S(z, y), A(y, float) - T(x, z), kst(z)); a = smax(a, F(x, y) - z, KF); return smax(a, z - B(x, y), kb(y))
# ---- edges where two sides meet, and points on the skin
def seam_side_top(z, k=None):
    z = A(z, float); c = kst(z) / 4; y = T(np.full_like(z, .7), z) - c; x = np.zeros_like(z)
    for _ in range(60): x = .5 * x + .5 * (S(z, y) - c); y = .5 * y + .5 * (T(x, z) - c)
    return np.stack([x, y, z], 1)
def seam_side_end(y, end):
    y = A(y, float); k = KF if end < 0 else kb(y); z = np.full_like(y, end * 2.1); x = np.full_like(y, .8)
    for _ in range(200): x = .6 * x + .4 * (S(z, y) - k / 4); z = .6 * z + .4 * (F(x, y) + k / 4 if end < 0 else B(x, y) - k / 4)
    return np.stack([x, y, z], 1)
def seam_top_end(x, end):
    x = A(x, float); k = KF if end < 0 else kb(1.55); y = np.full_like(x, 1.0 if end < 0 else 1.55); z = np.full_like(x, end * 2.1)
    for _ in range(200): y = .6 * y + .4 * (T(x, z) - k / 4); z = .6 * z + .4 * (F(x, y) + k / 4 if end < 0 else B(x, y) - k / 4)
    return np.stack([x, y, z], 1)
def triple(end):
    p = np.array([.6, 1.0 if end < 0 else 1.55, end * 2.1]); lo, hi = 0., .1
    for _ in range(16):
        v = (lo + hi) / 2
        for _ in range(60): x, y, z = p; p = .6 * p + .4 * np.array([float(S(z, y)) - v, float(T(x, z)) - v, float(F(x, y)) + v if end < 0 else float(B(x, y)) - v])
        if g(*p[:, None])[0] > 0: lo = v
        else: hi = v
    return p
def solve(axis, u, v, lo, hi):
    """depth along the axis where the skin is; u, v the two other coordinates in the order x,y,z without the axis. lo is outside, hi inside"""
    lo, hi = np.full(len(u), float(lo)), np.full(len(u), float(hi)); ins = lambda d: g(*{0: (d, u, v), 1: (u, d, v), 2: (u, v, d)}[axis])
    for _ in range(20): m = (lo + hi) / 2; o = ins(m) > 0; lo = np.where(o, m, lo); hi = np.where(o, hi, m)
    d = (lo + hi) / 2; return np.stack({0: (d, u, v), 1: (u, d, v), 2: (u, v, d)}[axis], 1)
def grad(p, e=.0012):
    x, y, z = p.T; n = np.stack([g(x + e, y, z) - g(x - e, y, z), g(x, y + e, z) - g(x, y - e, z), g(x, y, z + e) - g(x, y, z - e)], 1); return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
# ---- tools
OUT = {}  # label -> [corners (n,3,3)], [normals (n,3,3)]
def put(label, P, N, mirror=True):
    if label == 'none': return # skin under a part that covers it
    P, N = A(P, float).reshape(-1, 3, 3), A(N, float).reshape(-1, 3, 3); ok = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1) > 1e-10; P, N = P[ok], N[ok]
    F = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); f = np.einsum('ij,ikj->i', F, N) < 0; P[f] = P[f][:, ::-1]; N[f] = N[f][:, ::-1]
    if mirror: m = A([-1, 1, 1.]); P, N = np.concatenate([P, (P * m)[:, ::-1]]), np.concatenate([N, (N * m)[:, ::-1]])
    a = OUT.setdefault(label, [[], []]); a[0].append(P); a[1].append(N)
def flat(P): P = A(P, float).reshape(-1, 3, 3); F = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); F /= np.maximum(np.linalg.norm(F, axis=1, keepdims=True), 1e-12); return np.repeat(F[:, None], 3, 1)
def inside(q, poly):
    q, p = A(q), A(poly); r = np.zeros(len(q), bool); x, y = q.T
    for a, b in zip(p, np.roll(p, -1, 0)):
        c = (a[1] > y) != (b[1] > y); r ^= c & (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1] if b[1] != a[1] else 1e-12) + a[0])
    return r
def fine(line, step, closed=False):
    """the same line with points at most a step apart"""
    p = A(line, float); p = np.concatenate([p, p[:1]]) if closed else p; o = []
    for a, b in zip(p, p[1:]): n = max(1, math.ceil(np.linalg.norm((b - a)[:2]) / step)); o += [a + (b - a) * i / n for i in range(n)]
    return A(o if closed else o + [p[-1]])
def far(q, lines):
    d = np.full(len(q), 9.)
    for l in lines:
        for a, b in zip(l[:-1, :2], l[1:, :2]): v = b - a; t = np.clip(((q - a) @ v) / max(v @ v, 1e-12), 0, 1); d = np.minimum(d, np.hypot(*(q - a - t[:, None] * v).T))
    return d
def net(rings, lines, h, rule, wide=1.):
    """triangles over what the rule lets in. rings are closed, lines open; h: distance of the points between them (0: none) -> points, triangles, for every point the index in the input or -1"""
    L = [np.concatenate([r, r[:1]]) for r in rings] + list(lines); pts, ed, src = [], [], []
    for l in L: k = len(pts); pts += [tuple(p[:2]) for p in l]; ed += [(k + i, k + i + 1) for i in range(len(l) - 1)]
    m = len(pts)
    if h:
        a = A(pts); lo, hi = a.min(0), a.max(0); hx = h * wide; u, v = np.meshgrid(np.arange(lo[0], hi[0], hx), np.arange(lo[1], hi[1], h * .866)); u = u + (np.arange(len(u)) % 2)[:, None] * hx / 2; q = np.stack([u.ravel(), v.ravel()], 1); q = q[rule(q)]; q = q[far(q, L) > h * .5]; pts += [tuple(p) for p in q]
    V, _, T, ov, _, _ = delaunay_2d_cdt([Vector(p) for p in pts], ed, [], 0, 1e-5, True); V = A([tuple(v) for v in V]); T = A([t for t in T if len(t) == 3]); T = T[rule(V[T].mean(1))]; return V, T, [next((i for i in o if i < m), -1) for o in ov], A(pts[:m])
def strip(line, w):
    """a line -> the outline of a band of width w along it"""
    p = A(line, float); d = np.gradient(p, axis=0); d = d / np.linalg.norm(d, axis=1, keepdims=True); n = np.stack([-d[:, 1], d[:, 0]], 1) * w / 2; return np.concatenate([p + n, (p - n)[::-1]])
def skin(axis, edge, holes, regions, creases, h, lo, hi, step=.03):
    """one side of the body: seen along the axis, bounded by the 3D line edge. regions: (outline, label, depth, label of the wall); the last one wins"""
    pick = {0: [2, 1], 1: [0, 2], 2: [0, 1]}[axis]; ring = edge[:, pick]; R = [fine(o, step, True) for o, *_ in regions]; H = [fine(o, step, True) for o in holes]
    def rule(q):
        r = inside(q, ring)
        for o in holes: r &= ~inside(q, o)
        return r
    V, T, src, _ = net([ring, *H, *R], [fine(c, step) for c in creases], h, rule); lab, dep, wall = np.full(len(T), 'paint', object), np.zeros(len(T)), np.full(len(T), 'paint', object); C = V[T].mean(1)
    for o, l, d, w in regions: t = inside(C, o); lab[t] = l; dep[t] = d; wall[t] = w
    used = np.unique(T); P = np.zeros((len(V), 3)); P[used] = solve(axis, V[used, 0], V[used, 1], lo, hi) if axis else solve(0, V[used, 1], V[used, 0], lo, hi)
    for i, s in enumerate(src):
        if 0 <= s < len(edge): P[i] = edge[s]
    c = P[T]; g_ = grad((c * .82 + c.mean(1, keepdims=True) * .18).reshape(-1, 3)).reshape(-1, 3, 3); nv = grad(P[used]); NV = np.zeros_like(P); NV[used] = nv; Q = c - NV[T] * dep[:, None, None]
    for l in np.unique(lab.astype(str)): t = lab == l; put(l, Q[t], g_[t])
    seen = {}
    for t, tri in enumerate(T):
        for a, b in ((0, 1), (1, 2), (2, 0)): seen.setdefault((min(tri[a], tri[b]), max(tri[a], tri[b])), []).append(t)
    W = {}
    for (a, b), t in seen.items():
        if len(t) == 2 and abs(dep[t[0]] - dep[t[1]]) > 1e-6:
            i, j = t if dep[t[0]] > dep[t[1]] else t[::-1]; q = [P[a] - NV[a] * dep[j], P[b] - NV[b] * dep[j], P[b] - NV[b] * dep[i], P[a] - NV[a] * dep[i]]; n = P[T[i]].mean(0) - (P[a] + P[b]) / 2; e = P[b] - P[a]; n -= e * (n @ e) / (e @ e); n /= np.linalg.norm(n); w = wall[i] if dep[i] > 0 else wall[j] if dep[j] else wall[i]; n = n if dep[i] > 0 else n; W.setdefault(w if dep[i] > 0 else lab[j], []).append((q, n))
    for l, v in W.items(): put(l, [t for q, n in v for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))], [[n] * 3 for q, n in v for _ in (0, 1)])
def unit(v): v = A(v, float); return v / np.linalg.norm(v)
def panel(outline, look, label, up, h=.05, step=.04, down=.006, lines=(), sub=(), bevel=0, mirror=True, wall=None):
    """a part that lies on the skin: outline as 3D points near the skin, look: the direction it is seen along, up: how high it lies"""
    d = unit(look); a = unit(np.cross([0, 1, 0], d)) if abs(d[1]) < .9 else A([1., 0, 0]); b = np.cross(d, a); M = np.stack([a, b, d]); o = fine(A(outline) @ M.T, step, True)[:, :2]; subs = [(fine(A(s) @ M.T, step, True)[:, :2], l, u) for s, l, u in sub]
    V, T, src, _ = net([o, *[s for s, _, _ in subs]], [], h, lambda q: inside(q, o)); near = -8 * np.ones(len(V)); t0, t1 = np.full(len(V), -4.), np.full(len(V), 4.)
    # from outside inwards until the skin is met
    ts = np.linspace(-3.2, 1.5, 700); hit = np.full(len(V), np.nan)
    for t in ts:
        q = (V[:, [0]] * a + V[:, [1]] * b + t * d); s = g(*q.T) < 0; n = np.isnan(hit) & s; hit[n] = t
    lo, hi = hit - (ts[1] - ts[0]), hit.copy()
    for _ in range(26): m = (lo + hi) / 2; s = g(*(V[:, [0]] * a + V[:, [1]] * b + m[:, None] * d).T) < 0; hi = np.where(s, m, hi); lo = np.where(s, lo, m)
    bad = np.isnan(hit)
    if bad.any(): print('  panel', label, 'misses the skin at', int(bad.sum()), 'points'); hi = np.where(bad, np.nanmean(hi), hi)
    P = V[:, [0]] * a + V[:, [1]] * b + hi[:, None] * d; N = grad(P); C = V[T].mean(1); lab, hgt = np.full(len(T), label, object), np.full(len(T), float(up))
    for s, l, u in subs: t = inside(C, s); lab[t] = l; hgt[t] = u
    Q = P[T] + N[T] * hgt[:, None, None]
    for l in np.unique(lab.astype(str)): put(l, Q[lab == l], N[T][lab == l], mirror)
    count = {}
    for t, tri in enumerate(T):
        for i, j in ((0, 1), (1, 2), (2, 0)): count.setdefault((min(tri[i], tri[j]), max(tri[i], tri[j])), []).append(t)
    for (i, j), t in count.items():
        u0 = max(hgt[k] for k in t); u1 = -down if len(t) == 1 else min(hgt[k] for k in t)
        if u0 - u1 < 1e-6: continue
        k = max(t, key=lambda k: hgt[k]); e = P[j] - P[i]; n = (P[i] + P[j]) / 2 - P[T[k]].mean(0); n -= e * (n @ e) / (e @ e); n /= np.linalg.norm(n); q = [P[i] + N[i] * u0, P[j] + N[j] * u0, P[j] + N[j] * u1, P[i] + N[i] * u1]; put(wall or lab[k], [[q[0], q[1], q[2]], [q[0], q[2], q[3]]], [[n] * 3] * 2, mirror)
def soft(P, deg=35):
    """normals of a heap of triangles: smooth over bends up to deg, sharp above"""
    P = A(P, float).reshape(-1, 3, 3); F = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); U = F / np.maximum(np.linalg.norm(F, axis=1, keepdims=True), 1e-12); at = {}; c = math.cos(math.radians(deg)); N = np.zeros_like(P); K = np.round(P * 2e4).astype(int)
    for i in range(len(P)):
        for j in range(3): at.setdefault(tuple(K[i, j]), []).append(i)
    for i in range(len(P)):
        for j in range(3): q = A(at[tuple(K[i, j])]); q = q[U[q] @ U[i] > c]; n = F[q].sum(0) if len(q) else U[i]; n = n * [0, 1, 1] if abs(P[i, j, 0]) < 1e-5 and abs(n[0]) < .9 * np.linalg.norm(n) else n; N[i, j] = n / max(np.linalg.norm(n), 1e-12)
    return N
def relief(outline, look, label, height, lines=(), sub=(), h=.03, step=.03, rim=.004, down=.006, deg=35, wall=None, mirror=True):
    """a part with a shape of its own that lies on the skin. outline, lines (bends) and sub (areas with another label) are 3D points near the skin, look: the direction it is seen along, height(points, distance to the edge): how far it stands out"""
    d = unit(look); a = unit(np.cross([0, 1, 0], d)) if abs(d[1]) < .9 else A([1., 0, 0]); b = np.cross(d, a); M = np.stack([a, b, d]); O = A(outline, float); to = lambda q: (A(q, float) @ M.T)[:, :2]; o = fine(to(O), step, True)
    E = O.copy(); E[np.abs(E[:, 0]) < 1e-4, 0] = -.04 # a part that goes on over the middle has no edge there
    e = fine(to(E), step, True); inner = [shrink(to(E), rim)] if rim else []; subs = [(fine(to(s), step, True), l) for s, l in sub]; V, T, _, _ = net([o, *inner, *[s for s, _ in subs]], [fine(to(l), step) for l in lines], h, lambda q: inside(q, o))
    w = O @ d; ts = np.arange(w.min() - .12, w.max() + .12, .008); hit = np.full(len(V), np.nan); at = lambda s: V[:, [0]] * a + V[:, [1]] * b + s * d
    for s in ts: n = np.isnan(hit) & (g(*at(s).T) < 0); hit[n] = s
    lo, hi = hit - (ts[1] - ts[0]), hit.copy()
    for _ in range(15): m = (lo + hi) / 2; s = g(*at(m[:, None]).T) < 0; hi = np.where(s, m, hi); lo = np.where(s, lo, m)
    bad = np.isnan(hit) & np.isin(np.arange(len(V)), T)
    if bad.any(): print('  relief', label, 'misses the skin at', int(bad.sum()), 'points')
    hi = np.where(np.isnan(hi), np.nanmean(hi), hi); P = at(hi[:, None]); N = grad(P); Q = P + N * A(height(P, far(V, [np.concatenate([e, e[:1]])])), float).reshape(-1, 1); q = Q[T]; F = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]); f = np.einsum('ij,ij->i', F, N[T].mean(1)) < 0; q[f] = q[f][:, ::-1]; n = soft(q, deg); C = V[T].mean(1); lab = np.full(len(T), label, object)
    for s, l in subs: lab[inside(C, s)] = l
    for l in np.unique(lab.astype(str)): put(l, q[lab == l], n[lab == l], mirror)
    count = {}
    for k, tri in enumerate(T):
        for i, j in ((0, 1), (1, 2), (2, 0)): count.setdefault((min(tri[i], tri[j]), max(tri[i], tri[j])), []).append(k)
    for (i, j), k in count.items():
        if len(k) > 1 or max(abs(P[i, 0]), abs(P[j, 0])) < 1e-3: continue
        c = P[j] - P[i]; n = (P[i] + P[j]) / 2 - P[T[k[0]]].mean(0); n -= c * (n @ c) / (c @ c); n /= np.linalg.norm(n); q = [Q[i], Q[j], P[j] - N[j] * down, P[i] - N[i] * down]; put(wall or lab[k[0]], [[q[0], q[1], q[2]], [q[0], q[2], q[3]]], [[n] * 3] * 2, mirror)
def smooth3(p, n):
    p = A(p, float); t = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]); return np.stack([curve(*zip(t, p[:, i]))(np.linspace(0, t[-1], n)) for i in range(3)], 1)
def beside(base, line, m=600):
    """for every point of base the nearest one on the line, never going back; the ends meet the ends"""
    q = smooth3(line, m); k = np.linalg.norm(base[:, None] - q[None], axis=2).argmin(1); k[0], k[-1] = 0, m - 1; k = np.minimum(np.maximum.accumulate(k), m - 1); u = k.astype(float)
    for _ in range(12): u[1:-1] = (u[:-2] + 2 * u[1:-1] + u[2:]) / 4
    f = np.clip(u, 0, m - 1.001); i = f.astype(int); f = (f - i)[:, None]; return q[i] * (1 - f) + q[i + 1] * f
def loft(curves, rows, label, deg=32, cap=(0, 0), mirror=True):
    """a long part drawn as a band: curves run along it (the same number of points in each), rows cross it: (curve, share of the way to the next one, how far it stands out: a number or one per point, label of the band that follows)"""
    G = []
    for i, k, h, *_ in rows: i, k = (i - 1, 1.) if i == len(curves) - 1 else (i, k); p = settle(curves[i] * (1 - k) + curves[i + 1] * k); h = np.broadcast_to(A(h, float), len(p)); G.append(p + grad(p) * h[:, None])
    G = A(G); m = G.shape[1]; P, L = [], []
    for e, j in ((cap[0], 0), (cap[1], m - 1)):
        if e: c = settle(G[:, j]); G = np.concatenate([G, (c - grad(c) * .005)[:, None]], 1) if j else np.concatenate([(c - grad(c) * .005)[:, None], G], 1)
    # normals: always smooth along the band, across it only where it bends less than deg
    Q = np.cross(G[1:, 1:] - G[:-1, :-1], G[1:, :-1] - G[:-1, 1:]); C = (G[1:, 1:] + G[:-1, :-1] + G[1:, :-1] + G[:-1, 1:]) / 4; Q = -Q if np.einsum('ijk,ijk->', Q, grad(C.reshape(-1, 3)).reshape(C.shape)) < 0 else Q; W = np.concatenate([Q[:, :1], Q[:, 1:] + Q[:, :-1], Q[:, -1:]], 1); one = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12); U = one(W); co = math.cos(math.radians(deg)); mid = np.abs(G[..., 0]) < 1e-5
    def nn(i, j, e):
        k = i - 1 if e == 0 else i + 1; n = W[i, j] + W[k, j] if 0 <= k < len(W) and U[i, j] @ U[k, j] > co else W[i, j]; n = n * [0, 1, 1] if mid[i + e, j] else n; return one(n)
    for i in range(len(G) - 1):
        l = rows[i][3] if len(rows[i]) > 3 else label
        for j in range(G.shape[1] - 1):
            v = (G[i, j], nn(i, j, 0)), (G[i, j + 1], nn(i, j + 1, 0)), (G[i + 1, j + 1], nn(i, j + 1, 1)), (G[i + 1, j], nn(i, j, 1))
            for q in ((0, 1, 2), (0, 2, 3)) if np.linalg.norm(v[0][0] - v[2][0]) < np.linalg.norm(v[1][0] - v[3][0]) else ((0, 1, 3), (1, 2, 3)): P.append([v[c][0] for c in q]); L.append((l, [v[c][1] for c in q]))
    for l in {l for l, _ in L}: put(l, [p for p, q in zip(P, L) if q[0] == l], [q[1] for q in L if q[0] == l], mirror)
def pad(up, w=.005): return lambda p, e: up * np.sqrt(np.clip(1 - (1 - np.clip(e / w, 0, 1)) ** 2, 0, 1)) # a flat top with a round edge
def cut(P, N, f):
    """triangles cut along f = 0 (f is linear): the parts with f > 0 and with f < 0"""
    o = ([], []), ([], [])
    for p, n in zip(A(P, float), A(N, float)):
        v = A([f(q) for q in p])
        for (OP, ON), s in zip(o, (1, -1)):
            w = v * s; R, S_ = [], []
            for i in range(3):
                j = (i + 1) % 3
                if w[i] >= 0: R.append(p[i]); S_.append(n[i])
                if w[i] * w[j] < 0: k = w[i] / (w[i] - w[j]); R.append(p[i] + (p[j] - p[i]) * k); m = n[i] + (n[j] - n[i]) * k; S_.append(m / np.linalg.norm(m))
            for i in range(1, len(R) - 1): OP.append((R[0], R[i], R[i + 1])); ON.append((S_[0], S_[i], S_[i + 1]))
    return o
def shell(rings, label=None):
    """a skin over rings with the same number of points -> triangles, normals"""
    R = A(rings, float); P = []; m = R.shape[1]
    for i in range(len(R) - 1):
        for j in range(m): k = (j + 1) % m; P += [(R[i, j], R[i, k], R[i + 1, k]), (R[i, j], R[i + 1, k], R[i + 1, j])]
    P = A(P); P = P[np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1) > 1e-9]; F = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); out = np.einsum('ij,ij->', F, P.mean(1) - R.reshape(-1, 3).mean(0)); P = P if out > 0 else P[:, ::-1]; return P, soft(P, 50)
def board(poly, z, label, n=(0, 0, -1), mirror=True):
    """a flat piece facing the front or the rear: outline in x, y"""
    o = A(poly, float); V, T, _, _ = net([o], [], 0, lambda q: inside(q, o)); f = z if callable(z) else (lambda x, y: np.full(len(x), z)); P = np.stack([V[:, 0], V[:, 1], f(V[:, 0], V[:, 1])], 1); put(label, P[T], np.tile(A(n, float), (len(T), 3, 1)), mirror)
def tunnel(poly, z0, z1, label, inward=True, mirror=True, step=.06):
    """the walls of a hole whose outline is given in x, y"""
    o = fine(poly, step, True); c = o.mean(0); Z0, Z1 = (z if callable(z) else (lambda x, y, z=z: np.full(len(x), z)) for z in (z0, z1)); a, b = np.column_stack([o, Z0(*o.T)]), np.column_stack([o, Z1(*o.T)])
    for i in range(len(o)):
        j = (i + 1) % len(o)
        if mirror and abs(o[i, 0]) < 1e-6 and abs(o[j, 0]) < 1e-6: continue
        e = o[j] - o[i]; n = A([-e[1], e[0]]); m = (o[i] + o[j]) / 2; t = inside((m + n / np.linalg.norm(n) * 1e-4)[None], o)[0]; n = n if t == inward else -n; n = A([*n / np.linalg.norm(n), 0]); put(label, [[a[i], a[j], b[j]], [a[i], b[j], b[i]]], [[n] * 3] * 2, mirror)
def tube(path, sect, label, up=(0, 1, 0), smooth=False, mirror=True, caps=True, scale=None):
    """a cross-section (a, b) carried along a path: a to the side, b up"""
    p = A(path, float); s = A(sect, float); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); a = np.cross(np.tile(A(up, float), (len(p), 1)), t); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(t, a); k = np.ones(len(p)) if scale is None else A(scale, float); R = p[:, None] + (a[:, None] * s[None, :, :1] + b[:, None] * s[None, :, 1:]) * k[:, None, None]; m = len(s); mid = R.mean(1); e = np.roll(s, -1, 0) - s; ar = np.sum(s[:, 0] * np.roll(s[:, 1], -1) - np.roll(s[:, 0], -1) * s[:, 1]); ns = np.stack([e[:, 1], -e[:, 0]], 1) * np.sign(ar); ns /= np.linalg.norm(ns, axis=1, keepdims=True); W = a[:, None] * ns[None, :, :1] + b[:, None] * ns[None, :, 1:]
    if smooth: WV = W + np.roll(W, 1, 1); WV /= np.linalg.norm(WV, axis=2, keepdims=True)
    P, N = [], []
    for i in range(len(p) - 1):
        for j in range(m):
            k2 = (j + 1) % m; q = (R[i, j], R[i, k2], R[i + 1, k2], R[i + 1, j]); n = (WV[i, j], WV[i, k2], WV[i + 1, k2], WV[i + 1, j]) if smooth else (W[i, j], W[i, j], W[i + 1, j], W[i + 1, j]); P += [(q[0], q[1], q[2]), (q[0], q[2], q[3])]; N += [(n[0], n[1], n[2]), (n[0], n[2], n[3])]
    if caps:
        for i, sg in ((0, -1), (-1, 1)):
            for j in range(1, m - 1): P.append((R[i, 0], R[i, j], R[i, j + 1])); N.append([t[i] * sg] * 3)
    put(label, P, N, mirror)
def ball(c, r, label, n=(14, 8), power=(1, 1), keep=None, mirror=True, turn=None):
    """a rounded box: an ellipsoid with squared corners"""
    u = np.linspace(0, math.tau, n[0] + 1); v = np.linspace(-math.pi / 2, math.pi / 2, n[1] + 1); sg = lambda t, e: np.sign(t) * np.abs(t) ** e; U, V = np.meshgrid(u, v); f = lambda e1, e2: np.stack([sg(np.cos(V), e1) * sg(np.cos(U), e2), sg(np.sin(V), e1), sg(np.cos(V), e1) * sg(np.sin(U), e2)], -1); Q = f(*power); NN = f(2 - power[0], 2 - power[1]) / A(r); NN /= np.maximum(np.linalg.norm(NN, axis=2, keepdims=True), 1e-9); X = Q * A(r)
    if turn is not None: X = X @ A(turn).T; NN = NN @ A(turn).T
    X = X + A(c); P, N = [], []
    for i in range(n[1]):
        for j in range(n[0]):
            for t in (((i, j), (i, j + 1), (i + 1, j + 1)), ((i, j), (i + 1, j + 1), (i + 1, j))):
                q = [X[a] for a in t]
                if keep is None or keep(np.mean(q, 0)): P.append(q); N.append([NN[a] for a in t])
    put(label, P, N, mirror)
def box(lo, hi, label, mirror=True):
    lo, hi = A(lo, float), A(hi, float); P, N = [], []
    for ax in range(3):
        for s in (0, 1): a, b = [i for i in range(3) if i != ax]; q = np.zeros((4, 3)); q[:, ax] = (lo, hi)[s][ax]; q[:, a] = [lo[a], hi[a], hi[a], lo[a]]; q[:, b] = [lo[b], lo[b], hi[b], hi[b]]; n = np.zeros(3); n[ax] = 2 * s - 1; P += [q[[0, 1, 2]], q[[0, 2, 3]]]; N += [[n] * 3] * 2
    put(label, P, N, mirror)
def on(z, y): z, y = np.atleast_1d(A(z, float)), np.atleast_1d(A(y, float)); return solve(0, y, z, 1.15, 0)
def onx(x, y, end): x, y = np.atleast_1d(A(x, float)), np.atleast_1d(A(y, float)); return solve(2, x, y, end * 2.9, end * .9)
def settle(p):
    for _ in range(4): p = p - grad(p) * g(*p.T)[:, None] / np.maximum(1, 1)
    return p
# ---- edges between the four sides
H = .038; tf, tr = triple(-1), triple(1); n = lambda a, b, s=.035: max(2, math.ceil(abs(b - a) / s)) + 1; BF, BR, BS = .288, .295, .272
top = np.concatenate([[tf], seam_side_top(np.linspace(tf[2], tr[2], n(tf[2], tr[2]))[1:-1]), [tr]]); sf = np.concatenate([[tf], seam_side_end(np.linspace(tf[1], BF, n(tf[1], BF))[1:], -1)]); sr = np.concatenate([[tr], seam_side_end(np.linspace(tr[1], BR, n(tr[1], BR))[1:], 1)]); xf = np.linspace(tf[0], 0, n(tf[0], 0)); tfs = np.concatenate([[tf], seam_top_end(xf[1:], -1)]); xr = np.linspace(tr[0], 0, n(tr[0], 0)); trs = np.concatenate([[tr], seam_top_end(xr[1:], 1)])
top, sf, sr, tfs, trs = [settle(p) for p in (top, sf, sr, tfs, trs)]; tfs[-1, 0] = trs[-1, 0] = 0
RA = .455
def bottom(z0, z1, y0, y1): z = np.linspace(z0, z1, n(z0, z1, .05)); return on(z, np.linspace(y0, y1, len(z)))
def archline(zc, y0, y1):
    a0, a1 = math.asin((y0 - WY) / RA), math.asin((y1 - WY) / RA); t = np.linspace(a0, math.pi - a1, 46); return on(zc + np.cos(t) * RA, WY + np.sin(t) * RA)
r1, r2 = archline(WZ, BR, BS), archline(-WZ, BS, BF); b1 = bottom(sr[-1, 2], r1[0, 2], BR, BR)[1:-1]; b2 = bottom(r1[-1, 2], r2[0, 2], BS, BS)[1:-1]; b3 = bottom(r2[-1, 2], sf[-1, 2], BF, BF)[1:-1]
side = np.concatenate([top, sr[1:], b1, r1, b2, r2, b3, sf[::-1][:-1]])
def centre(axis, a, b):
    k = 2 if axis == 1 else 1; t = np.linspace(a[k], b[k], n(a[k], b[k]))[1:-1]; o = np.zeros_like(t); p = solve(1, o, t, 2.2, .5) if axis == 1 else solve(2, o, t, (-1 if axis == -2 else 1) * 2.9, (-1 if axis == -2 else 1) * .9); p[:, 0] = 0; return p
bf = onx(np.linspace(sf[-1, 0], 0, 20)[1:], np.full(19, BF), -1); br = onx(np.linspace(sr[-1, 0], 0, 20)[1:], np.full(19, BR), 1)
front = np.concatenate([tfs[::-1], sf[1:], bf, centre(-2, bf[-1], tfs[-1])]); rear = np.concatenate([trs[::-1], sr[1:], br, centre(2, br[-1], trs[-1])]); roof = np.concatenate([tfs[::-1], top[1:], trs[1:], centre(1, trs[-1], tfs[-1])])
# ---- the side: windows, doors, plastic
smooth = lambda pts, k=60: (lambda t, p: np.stack([curve(*zip(t, p[:, i]))(np.linspace(0, t[-1], k)) for i in (0, 1)], 1))(np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(A(pts), axis=0), axis=1))]), A(pts, float))
def shrink(poly, w):
    p = A(poly, float); a = np.roll(p, 1, 0); b = np.roll(p, -1, 0); d1, d2 = p - a, b - p; d1 /= np.linalg.norm(d1, axis=1, keepdims=True); d2 /= np.linalg.norm(d2, axis=1, keepdims=True); s = np.sign(np.sum(p[:, 0] * b[:, 1] - b[:, 0] * p[:, 1])); m = np.stack([-(d1 + d2)[:, 1], (d1 + d2)[:, 0]], 1) * s; m /= np.linalg.norm(m, axis=1, keepdims=True); c = np.sum(m * np.stack([-d1[:, 1], d1[:, 0]], 1) * s, 1); return p + m * (A(w) / np.maximum(c, .5))[:, None]
WU = smooth([(-.945, 1.142), (-.73, 1.264), (-.60, 1.345), (-.45, 1.425), (-.30, 1.492), (-.15, 1.543), (.047, 1.580), (.29, 1.598), (.70, 1.605), (1.075, 1.598), (1.45, 1.578), (1.588, 1.556), (1.66, 1.522), (1.70, 1.475), (1.700, 1.425), (1.66, 1.372), (1.585, 1.325), (1.42, 1.285), (1.25, 1.2545)], 54); WIN = np.concatenate([WU, smooth([(1.25, 1.2545), (.75, 1.222), (.2, 1.187), (-.35, 1.160), (-.945, 1.142)], 24)[1:-1]]); _w = np.clip(1 - np.hypot(WIN[:, 0] - 1.69, WIN[:, 1] - 1.45) / .24, 0, 1); GL = shrink(WIN, .013 + .013 * _w); GI = shrink(WIN, .021 + .013 * _w) # the bright frame grows broader round the rear corner
def cut_poly(poly, a, b, keep):
    """what is left of a polygon on one side of the line a-b"""
    a, b = A(a, float), A(b, float); nn = A([-(b - a)[1], (b - a)[0]]) * keep; f = lambda p: (p - a) @ nn; o = []
    for p, q in zip(poly, np.roll(poly, -1, 0)):
        if f(p) >= 0: o.append(p)
        if f(p) * f(q) < 0: o.append(p + (q - p) * f(p) / (f(p) - f(q)))
    return A(o)
gf = cut_poly(cut_poly(GI, (.213, 1.58), (.112, 1.19), 1 if False else -1), (-.775, 1.30), (-.765, 1.10), 1); sail = cut_poly(GI, (-.775, 1.30), (-.765, 1.10), -1)
gr = cut_poly(cut_poly(GI, (.335, 1.60), (.235, 1.18), 1), (1.010, 1.60), (1.082, 1.23), -1); gq = cut_poly(GI, (1.083, 1.60), (1.262, 1.24), 1)
cuts = [[(-.862, 1.150), (-.838, 1.085), (-.858, .96), (-.866, .82), (-.850, .70), (-.845, .55), (-.845, .44), (-.838, .272)], [(.262, 1.25), (.222, 1.180), (.212, 1.135), (.200, 1.0), (.192, .862), (.187, .70), (.186, .58), (.186, .50), (.190, .42), (.190, .272)], [(1.251, 1.262), (1.288, 1.195), (1.303, 1.12), (1.285, 1.03), (1.245, .925), (1.224, .85), (1.206, .79)], [(-1.861, .918), (-1.762, .826), (-1.655, .715)], [(1.985, .945), (1.926, .864), (1.775, .775)]]; cuts += [[(2.16, 1.290), (2.11, 1.325), (2.055, 1.375), (1.985, 1.43), (1.915, 1.495), (1.85, 1.555)]]
flap = smooth([(1.47, 1.075), (1.50, 1.092), (1.56, 1.096), (1.64, 1.092), (1.665, 1.07), (1.665, 1.01), (1.655, .955), (1.625, .938), (1.55, .936), (1.485, .942), (1.468, .965), (1.468, 1.02), (1.47, 1.075)], 34); ring = lambda zc, r, k=44: np.stack([zc + np.cos(np.linspace(0, math.tau, k, endpoint=False)) * r, WY + np.sin(np.linspace(0, math.tau, k, endpoint=False)) * r], 1)
ell = lambda c, r, k=18: np.stack([c[0] + np.cos(np.linspace(0, math.tau, k, endpoint=False)) * r[0], c[1] + np.sin(np.linspace(0, math.tau, k, endpoint=False)) * r[1]], 1)
LAMP = A([(.432, 1.092, 2.369), (.438, 1.110, 2.365), (.453, 1.121, 2.359), (.484, 1.128, 2.346), (.541, 1.137, 2.320), (.615, 1.147, 2.274), (.669, 1.153, 2.232), (.703, 1.157, 2.195), (.769, 1.165, 2.087), (.797, 1.168, 1.995), (.810, 1.167, 1.917), (.819, 1.156, 1.884), (.836, 1.120, 1.856), (.839, 1.109, 1.854), (.837, 1.103, 1.885), (.822, 1.091, 1.955), (.814, 1.080, 1.994), (.812, 1.066, 2.007), (.816, 1.036, 2.002), (.824, .997, 1.980), (.833, .952, 1.952), (.804, .959, 2.037), (.780, .965, 2.093), (.770, .976, 2.114), (.761, .996, 2.130), (.753, 1.011, 2.143), (.668, 1.020, 2.248), (.579, 1.030, 2.311), (.524, 1.037, 2.338), (.493, 1.045, 2.350), (.466, 1.060, 2.360), (.446, 1.071, 2.366), (.434, 1.074, 2.369)])
MOULD = [(-.803, .462), (-.597, .491), (.119, .513), (.50, .523), (.58, .521), (.72, .488), (.842, .486), (.836, .461), (.55, .470), (.119, .450), (-.41, .430), (-.80, .434)]
RM = A([(.740, .598, 2.278), (.784, .598, 2.247), (.814, .569, 2.212), (.838, .546, 2.174), (.854, .539, 2.143), (.917, .527, 1.925), (.915, .495, 1.925), (.859, .504, 2.129), (.823, .508, 2.197), (.813, .513, 2.212), (.791, .536, 2.239)]); ARM = [(.509, .538), (.581, .551), (.70, .474), (.783, .422)]; s2 = lambda P: P[:, [2, 1]]
regs = [(WIN, 'chrome', -.002, 'chrome'), (GL, 'blk', .004, 'blk'), (gf, 'glass', .006, 'blk'), (gr, 'dark', .006, 'blk'), (gq, 'dark', .006, 'blk'),
  ([(-1.0, .425), (-.41, .428), (.119, .448), (.55, .468), (.83, .459), (1.0, .46), (1.0, .2), (-1.0, .2)], 'clad', 0, 'clad'), (MOULD, 'none', 0, 'none'),
  ([(1.70, .530), (1.93, .534), (2.04, .541), (2.136, .549), (2.4, .558), (2.4, .2), (1.70, .2)], 'clad', -.004, 'clad'), ([(-2.3, .372), (-1.93, .380), (-1.75, .380), (-1.75, .2), (-2.3, .2)], 'clad', 0, 'clad'), ([(-2.3, .421), (-1.905, .421), (-1.905, .374), (-2.3, .36)], 'none', 0, 'none'), (shrink(s2(LAMP), .004), 'none', 0, 'none'), (s2(RM), 'none', 0, 'none')]
EYE = A([(-.137, .001), (-.112, .012), (-.075, .021), (-.03, .026), (.02, .026), (.075, .020), (.112, .011), (.137, .001), (.118, -.024), (.082, -.045), (.035, -.058), (-.015, -.060), (-.065, -.051), (-.108, -.029)]) # the hollow behind a door handle: along the door, up
HND = [(.018, 1.0655, .072), (1.092, 1.0965, .080)]; eye = [np.stack([c + EYE[:, 0], y + EYE[:, 1] + EYE[:, 0] * k], 1) for c, y, k in HND]; regs += [(e, 'none', 0, 'none') for e in eye]
regs += [([(2.125, 1.300), (2.11, 1.325), (2.055, 1.375), (1.985, 1.43), (1.915, 1.495), (1.888, 1.521), (1.95, 1.540), (2.06, 1.553), (2.4, 1.553), (2.4, 1.300)], 'blk', .003, 'blk')]
u_ = np.concatenate([[(.543, .932, -2.215), (.557, .940, -2.204), (.595, .948, -2.182), (.639, .958, -2.149), (.685, .967, -2.109), (.729, .976, -2.055), (.768, .985, -1.97), (.803, .994, -1.86), (.829, 1.000, -1.757)]]); l_ = np.concatenate([[(.543, .932, -2.215), (.568, .921, -2.215), (.607, .911, -2.203), (.647, .911, -2.181), (.698, .912, -2.140), (.750, .915, -2.085)], on([-2.02, -1.95, -1.875, -1.835, -1.79], [.916, .917, .921, .943, .975]), [(.829, 1.000, -1.757)]]); u_ = smooth3(u_, 26); l_ = beside(u_, l_); UP_, LO_ = u_, l_; DRL = np.concatenate([LO_, UP_[::-1][1:-1]])
regs += [(s2(DRL), 'none', 0, 'none')] + [(strip(smooth(c, 24), .008), 'blk', .010, 'blk') for c in cuts] + [(np.concatenate([flap, shrink(flap[:-1], .007)[::-1]]), 'blk', .007, 'blk')]
regs += [(ring(s * WZ, .522), 'clad', -.005, 'clad') for s in (-1, 1)]
line = lambda i, a, b: [(z, float(ROWS[i][0](z))) for z in np.linspace(a, b, 60)]
skin(0, side, [], regs, [line(3, -.86, .93), line(5, -1.75, 1.9), line(6, -.9, 1.3)] + [np.stack([s * WZ + np.cos(q) * k, WY + np.sin(q) * k], 1) for s in (-1, 1) for k in (.590, .617, .645) for q in [np.linspace(.22, math.pi - .22, 60)]], H, 1.2, 0)
# ---- the front
GR = [(0, .913), (.249, .910), (.393, .905), (.451, .901), (.496, .890), (.531, .871), (.553, .859), (.553, .698), (.509, .682), (.465, .655), (.421, .626), (.395, .613), (.356, .608), (0, .609)]; HL = [(.553, .860), (.677, .862), (.765, .858), (.800, .852), (.818, .839), (.828, .815), (.838, .718), (.777, .720), (.692, .719), (.617, .711), (.569, .702), (.553, .698)]
CT, CF, CB = [(0, .609), (.356, .608), (.395, .613), (.421, .626), (.465, .655), (.509, .682), (.553, .698), (.569, .702), (.617, .711), (.692, .719), (.777, .720), (.846, .714)], [(0, .584), (.247, .584), (.399, .585), (.430, .594), (.465, .617), (.509, .652), (.553, .683), (.617, .697), (.718, .703), (.846, .700)], [(.846, .686), (.799, .687), (.719, .684), (.631, .676), (.581, .663), (.554, .647), (.518, .619), (.478, .583), (.452, .564), (.421, .553), (.386, .550), (.247, .551), (0, .551)]; CH = CT + CB # the bright frame below the grille: upper edge, bend, lower edge
LG = [(0, .488), (.248, .488), (.423, .485), (.540, .489), (.623, .393), (.605, .379), (.550, .369), (.424, .363), (.250, .366), (0, .367)]
BT, BE = [(.511, .530), (.520, .538), (.558, .545), (.583, .548), (.599, .543), (.656, .504), (.749, .436), (.784, .412), (.808, .405), (.850, .405)], [(.823, .369), (.774, .361), (.738, .345), (.703, .320), (.672, .300), (.631, .300), (.561, .320), (.390, .325), (.371, .306), (.252, .304), (0, .304)]; BC = [(0, .361), (.249, .361), (.345, .360), (.380, .356), (.402, .349), (.558, .348), (.594, .352), (.618, .365), (.632, .383)] # the blade of the bumper: upper edge, lower edge, the bar below the lower grille
up3 = lambda q, e: np.column_stack([A(q), onx(*A(q).T, e)[:, 2]])
AT = [(.511, .530), (.545, .543), (.583, .548), (.618, .531), (.656, .504), (.703, .469), (.749, .436), (.784, .412), (.815, .404), (.848, .405)]; AB = [(.514, .5265), (.560, .4715), (.603, .4195), (.622, .394), (.634, .356), (.653, .314), (.703, .320), (.740, .346), (.777, .361), (.823, .369)]
a_, b_ = (np.concatenate([up3(q, -1), on([-1.98, -1.905], y)]) for q, y in ((AT, [.414, .423]), (AB, [.374, .368]))); k = np.linspace(0, 11, 40); a_, b_ = (np.stack([np.interp(k, range(12), q[:, i]) for i in range(3)], 1) for q in (a_, b_))
for q in (a_, b_):
    for _ in range(3): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
ARMT, ARMB = a_, b_; BL = np.concatenate([a_[:, :2], b_[::-1][:, :2]]); BR_ = BE[4:] + BC[:-1] + [(.66, .38), (.66, .32)]
VT = [(.843, .672), (.826, .645), (.812, .615), (.808, .592), (.814, .565), (.826, .535), (.840, .500), (.844, .55), (.845, .62)]
fr = [([(0, .370), (.250, .369), (.424, .366), (.550, .372), (.605, .382), (.630, .400), (.70, .345), (.80, .376), (.95, .382), (.95, .2), (0, .2)], 'clad', 0, 'clad'), (BL, 'none', 0, 'none'), (CH, 'none', 0, 'none'), (HL, 'lens', .003, 'blk'), (VT, 'blk', .030, 'blk'), (DRL[:, :2], 'none', 0, 'none')]
skin(2, front, [GR, LG], fr, [], H, -2.9, -.6)
def table(f, u, v):
    U, V = np.meshgrid(u, v, indexing='ij'); W = f(U.ravel(), V.ravel()).reshape(U.shape)
    def at(a, b):
        a, b = np.atleast_1d(A(a, float)), np.atleast_1d(A(b, float)); i = np.clip((a - u[0]) / (u[1] - u[0]), 0, len(u) - 1.001); j = np.clip((b - v[0]) / (v[1] - v[0]), 0, len(v) - 1.001); k, l = i.astype(int), j.astype(int); i, j = i - k, j - l
        return (W[k, l] * (1 - i) + W[k + 1, l] * i) * (1 - j) + (W[k, l + 1] * (1 - i) + W[k + 1, l + 1] * i) * j
    return at
zF = table(lambda x, y: onx(x, y, -1)[:, 2], np.arange(0, .955, .006), np.arange(.26, 1.02, .006)); zB = table(lambda x, y: onx(x, y, 1)[:, 2], np.arange(0, .90, .01), np.arange(.30, 1.12, .01)); xS = table(lambda z, y: on(z, y)[:, 0], np.arange(-2.0, 2.05, .02), np.arange(.28, 1.2, .02))
# ---- hood, windscreen, roof
hood = [(.803, -1.775), (.806, -1.6), (.800, -1.4), (.790, -1.22), (.777, -1.10), (.772, -1.02)]; wb = [(0, -1.195), (.25, -1.178), (.45, -1.130), (.62, -1.058), (.757, -.975)]; WS = wb + [(.715, -.80), (.672, -.63), (.628, -.46), (.592, -.32), (.35, -.362), (0, -.385)]; wi = [(0, -1.12), (.25, -1.105), (.45, -1.06), (.60, -1.0), (.712, -.93), (.678, -.79), (.638, -.63), (.597, -.47), (.560, -.352), (.35, -.392), (0, -.415)]
tp = [(WS, 'blk', .003, 'blk'), (wi, 'glass', .004, 'blk'), ([(0, -1.235), (.25, -1.218), (.45, -1.170), (.62, -1.098), (.745, -1.03), (.757, -.975)] + wb[::-1][1:], 'blk', .012, 'blk'), ([(0, -.375), (.35, -.352), (.535, -.315), (.528, 0), (.52, .6), (.505, 1.32), (.35, 1.345), (0, 1.355)], 'blk', 0, 'blk'), (strip(smooth([(0, -2.19), (.303, -2.172), (.538, -2.148), (.665, -2.112)], 20), .007), 'blk', .009, 'blk'), (strip(hood, .007), 'blk', .009, 'blk'), (DRL[:, [0, 2]], 'none', 0, 'none'), (strip([(0, .28), (.525, .27)], .008), 'blk', .006, 'blk'), (strip(smooth([(0, 1.875), (.30, 1.862), (.46, 1.835), (.60, 1.80)], 14), .007), 'blk', .008, 'blk')]
skin(1, roof, [], tp, [[(.36, -2.0), (.40, -1.75), (.44, -1.5), (.50, -1.28)]], H, 2.3, .3)
# ---- the rear
RG = [(0, 1.226), (.18, 1.226), (.481, 1.238), (.60, 1.270), (.655, 1.300), (.80, 1.300), (.80, 1.553), (0, 1.553)]; ri = [(0, 1.240), (.18, 1.240), (.47, 1.252), (.585, 1.284), (.628, 1.312), (.622, 1.39), (.598, 1.455), (.30, 1.484), (0, 1.490)]; LID = smooth([(.652, 1.300), (.682, 1.255), (.690, 1.158), (.668, 1.021), (.646, .913), (.591, .807), (.530, .752), (.45, .737), (.25, .735), (0, .735)], 44)
RF = [(0, .664), (.248, .657), (.309, .654), (.520, .645), (.662, .639), (.706, .636), (.737, .627), (.770, .612), (.706, .611), (.519, .618), (.309, .625), (0, .635)]; ST = [(0, 1.099), (.393, 1.099), (.434, 1.096), (.434, 1.073), (.393, 1.071), (0, 1.072)]
FR = [(0, .576), (.245, .568), (.307, .564), (.468, .560), (.545, .553), (.598, .538), (.636, .511), (.688, .460), (.728, .405), (.757, .358), (.768, .337)] # the bright line round the insert of the bumper
RD = [(0, .535), (.243, .527), (.305, .524), (.338, .522), (.365, .514), (.397, .496), (.431, .478), (.465, .472), (.676, .466)]; R2 = [(0, .507), (.242, .501), (.304, .492), (.336, .480), (.384, .461), (.437, .453), (.514, .452), (.686, .452)]; SK = RD + [(.684, .458), (.724, .403), (.752, .357), (.762, .338), (.285, .352), (0, .364)]; VE = [(0, .572), (.245, .564), (.307, .560), (.468, .556), (.543, .549), (.594, .535), (.631, .508), (.676, .466)] + RD[::-1][1:]
rr = [(RG, 'blk', .003, 'blk'), (ri, 'dark', .005, 'blk'), ([(0, 1.536), (.17, 1.535), (.17, 1.550), (0, 1.551)], 'taild', .001, 'blk'), (strip(LID, .008), 'blk', .010, 'blk'), ([(0, .704), (.249, .698), (.310, .696), (.520, .690), (.639, .677), (.689, .660), (.742, .634), (.776, .612), (.807, .582), (.835, .559), (.857, .549), (.95, .541), (.95, .2), (0, .2)], 'clad', -.004, 'clad'), (RF, 'tail', .003, 'blk'), (strip([(.305, .66), (.305, .62)], .004), 'taild', .003, 'blk'), (VE, 'blk', .030, 'blk'), (SK, 'none', 0, 'none'), (shrink(LAMP[:, :2], .004), 'none', 0, 'none'), (ST, 'none', 0, 'none'), (RM[:, :2], 'none', 0, 'none')]
skin(2, rear, [], rr, [], H, 2.95, .6)
# ---- parts that lie on the skin
x_, y_ = (lambda q: A(q)[:, 0]), (lambda q: A(q)[:, 1]); up3 = lambda q, e: np.column_stack([A(q), onx(*A(q).T, e)[:, 2]])
def lens(p, e): return .008 * np.sqrt(np.clip(1 - (1 - np.clip(e / .012, 0, 1)) ** 2, 0, 1)) + .004 * np.clip(1 - np.abs(p[:, 1] - 1.0895) / .035, 0, 1)
LL = [(.436, 1.092, 2.368), (.586, 1.089, 2.303), (.672, 1.089, 2.241), (.716, 1.087, 2.192), (.757, 1.085, 2.132), (.785, 1.083, 2.06)]; band_ = lambda q, w: np.concatenate([A(q) + [0, w / 2, 0], (A(q) - [0, w / 2, 0])[::-1]])
tick = lambda p, w=.0032, a=.004, b=.030: A([(p[0] - w, p[1] + b, p[2]), (p[0] + w, p[1] + b, p[2] - w), (p[0] + w, p[1] + a, p[2] - w), (p[0] - w, p[1] + a, p[2])]); bend = [(.757, 1.140, 2.115), (.772, 1.090, 2.090), (.788, 1.040, 2.062), (.803, .995, 2.030), (.812, .962, 2.012)]
relief(LAMP, (-.70, 0, -.714), 'tail', lens, h=.026, step=.022, rim=.006, deg=40, wall='blk', lines=[LL], sub=[
  ([(.462, 1.076, 2.360), (.579, 1.073, 2.309), (.660, 1.072, 2.252), (.661, 1.036, 2.253), (.579, 1.044, 2.311), (.493, 1.050, 2.350), (.474, 1.063, 2.357)], 'taild'), ([(.677, 1.070, 2.240), (.712, 1.068, 2.199), (.735, 1.059, 2.169), (.750, 1.041, 2.146), (.758, 1.022, 2.135), (.677, 1.031, 2.240)], 'lampd'), ([(.679, 1.061, 2.237), (.712, 1.058, 2.199), (.729, 1.050, 2.176), (.740, 1.034, 2.160), (.679, 1.038, 2.237)], 'rev'),
  (np.concatenate([A(bend) + [-.002, 0, .003], (A(bend) + [.002, 0, -.003])[::-1]]), 'taild'), (band_(LL, .0028), 'steel'), (tick((.488, 1.0915, 2.348), b=.020), 'taild'), (tick((.519, 1.091, 2.336), b=.022), 'taild'), (tick((.549, 1.090, 2.322), b=.024), 'taild'), (tick((.578, 1.0895, 2.307), b=.026), 'taild'), (tick((.610, 1.089, 2.287), b=.028), 'taild'), (tick((.640, 1.089, 2.266), b=.030), 'taild'),
  ([(.6665, 1.158, 2.234), (.6715, 1.158, 2.230), (.6705, 1.012, 2.246), (.6655, 1.012, 2.250)], 'blk')])
relief(on(*A(MOULD).T), (-1, 0, 0), 'satin', lambda p, e: np.clip(e / .006, 0, 1) * (.012 - .45 * np.clip(p[:, 1] - np.interp(p[:, 2], [-.41, .119, .55, .836], [.447, .474, .492, .472]), 0, 1)), h=0, rim=.006, lines=[on([-.70, -.41, .119, .55, .80], [.448, .447, .474, .492, .474])])
p_, q_ = (np.stack([np.interp(np.linspace(0, 5, 22), range(6), A(q)[:, i]) for i in range(3)], 1) for q in ([(.740, .599, 2.278), (.784, .598, 2.247), (.814, .569, 2.212), (.838, .546, 2.174), (.866, .536, 2.10), (.917, .527, 1.925)], [(.744, .594, 2.275), (.768, .565, 2.258), (.791, .536, 2.239), (.818, .510, 2.204), (.859, .504, 2.129), (.915, .495, 1.925)]))
for q in (p_, q_):
    for _ in range(3): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
loft([p_, q_], [(0, 0, -.005), (0, .12, .006), (0, .66, .014), (0, .88, .008), (1, 0, -.005)], 'satin', cap=(1, 1))
f3 = lambda q: up3(q, -1); c_ = smooth3(f3(CF), 40); loft([beside(c_, f3(CT)), c_, beside(c_, f3(CB[::-1]))], [(0, 0, -.006), (0, .14, .005), (1, 0, .014), (1, .10, .0135), (1, .88, .008), (2, 0, -.005)], 'satin', cap=(0, 1))
loft([ARMT, ARMB], [(0, 0, -.005), (0, .06, .011), (0, .13, .016), (0, .55, .017), (0, .86, .015), (0, .95, .009), (1, 0, -.006)], 'satin', cap=(0, 1), deg=70)
b_ = smooth3(f3([(0, .338), (.372, .338), (.402, .335), (.558, .334), (.600, .336), (.642, .342)]), 34); w_ = np.interp(b_[:, 0], [.590, .630], [1, .3]); loft([beside(b_, f3(BC[:-2] + [(.618, .365), (.644, .376)])), b_, beside(b_, f3([(.642, .301), (.631, .300), (.561, .320), (.390, .325), (.371, .306), (.252, .304), (0, .304)][::-1]))], [(0, 0, -.012), (0, .30, .004 * w_), (1, 0, .012 * w_), (1, .16, .012 * w_), (1, .86, .003), (2, 0, -.006)], 'satin')
loft([UP_, LO_], [(0, 0, -.004, 'blk'), (0, .05, .003, 'lampd'), (0, .13, .004, 'lamp'), (0, .44, .003, 'lampd'), (0, .50, .005, 'drl'), (0, .84, .005, 'lampd'), (0, .95, .003, 'blk'), (1, 0, -.004)], 'lampd')
s_ = smooth3(up3([(0, 1.0985), (.393, 1.0985), (.436, 1.0955)], 1), 14); loft([s_, beside(s_, up3([(0, 1.0715), (.393, 1.0705), (.436, 1.0725)], 1))], [(0, 0, -.004), (0, .10, .004), (0, .30, .007), (0, .66, .006, 'taild'), (0, .90, .002, 'taild'), (1, 0, -.005)], 'tail')
# a bowl behind every handle, the bar over it, a bright line along the bar
for e_, (c0, y0, k0) in zip(eye, HND):
    relief(on(*e_.T), (-1, 0, 0), 'paint', lambda p, e: -.030 * ss(e / .030) - .001, h=.018, step=.02, rim=.012, down=0, deg=60); a, b = on([c0 - .137, c0 + .137], [y0 - .137 * k0, y0 + .137 * k0]); d = unit(b - a); u = unit(A([0, 1, 0]) - d * d[1]); o = np.cross(u, d); o = o if o[0] > 0 else -o; c = on([c0], [y0])[0]; arc = lambda t: a * (1 - t) / 2 + b * (1 + t) / 2 + o * ((c - (a + b) / 2) @ o * (1 - t * t))
    s = np.linspace(-.985, .985, 15); w = np.sqrt(1 - np.abs(s) ** 2.6); th = np.linspace(0, math.tau, 12, endpoint=False); P, N = shell([[arc(t) + o * (.004 + .011 * math.cos(q)) * k + u * (.0175 * math.sin(q) * k - .003) for q in th] for t, k in zip(s, np.maximum(w, .16))])
    lo_, hi_ = cut(P, N, lambda p: (p - c) @ u - .0035); put('satin', *lo_); put('paint', *hi_)
# ---- headlamps
hz = lambda d: (lambda x, y: zF(x, y) + d); tunnel(HL, hz(.003), hz(.060), 'lampd'); board(HL, hz(.060), 'lampd'); w = shrink(HL, .0075); V, tr_, _, _ = net([fine(HL, .05, True), fine(w, .05, True)], [], 0, lambda q: inside(q, HL) & ~inside(q, w)); put('blk', np.column_stack([V, zF(*V.T) + .0025])[tr_], [[(0, 0, -1)] * 3] * len(tr_))
def rrect(x0, x1, y0, y1, r, k=3): return A([(cx + math.cos(t) * r, cy + math.sin(t) * r) for cx, cy, a in ((x1 - r, y1 - r, 0), (x0 + r, y1 - r, 1), (x0 + r, y0 + r, 2), (x1 - r, y0 + r, 3)) for t in np.linspace(a, a + 1, k + 1) * math.pi / 2])
def rim_(o, i, d, label): # a flat ring between two outlines with the same number of points
    a, b = (np.column_stack([q, zF(*q.T) + d]) for q in (o, i)); n = len(o); put(label, [t for j in range(n) for t in ((a[j], a[(j + 1) % n], b[(j + 1) % n]), (a[j], b[(j + 1) % n], b[j]))], [[(0, 0, -1)] * 3] * 2 * n)
for bar in ([(.717, .853), (.701, .853), (.686, .724), (.699, .724)], [(.693, .854), (.677, .854), (.666, .722), (.679, .722)]): board(bar, hz(.010), 'drl'); tunnel(bar, hz(.010), hz(.05), 'lampd', inward=False)
for x0, x1, cx in ((.566, .655, .607), (.722, .812, .762)):
    q = rrect(x0, x1, .784, .843, .012); i = rrect(x0 + .0035, x1 - .0035, .7875, .8395, .010); rim_(q, i, .014, 'chrome'); tunnel(i, hz(.014), hz(.05), 'dsteel', step=1); board(i, hz(.048), 'lampd')
    c = ell((cx, .8135), (.030, .025), 16); c2 = ell((cx, .8135), (.0265, .0215), 16); rim_(c, c2, .020, 'chrome'); tunnel(c, hz(.020), hz(.05), 'dsteel', inward=False, step=1)
    eye_ = lambda ks, l: (lambda P, N: (lambda f: put(l, np.where(f, P[:, ::-1], P), np.where(f, -N[:, ::-1], N)))((N[:, :, 2].mean(1) > 0)[:, None, None]))(*shell([np.column_stack([A([cx, .8135]) + (c2 - A([cx, .8135])) * k, zF(*(A([cx, .8135]) + (c2 - A([cx, .8135])) * k).T) + .024 - .017 * math.sqrt(1 - k * k)]) for k in ks])); eye_((1, .92, .78, .58), 'lampd'); eye_((.58, .3, .02), 'beam') # a glass ball, only its middle is bright by day
    q = rrect(x0 + .001, x1 - .001, .735, .764, .006, 2); i = rrect(x0 + .004, x1 - .004, .738, .761, .005, 2); rim_(q, i, .016, 'chrome'); tunnel(i, hz(.016), hz(.042), 'dsteel', step=1); board(i, hz(.040), 'lamp'); board([(x0 + .006, .7475), (x1 - .006, .7475), (x1 - .006, .7445), (x0 + .006, .7445)], hz(.030), 'chrome')
# ---- grilles: a T hangs from every shelf, the foot of each stands before the shelf below
def reach(poly, y):
    p = A(poly); x = [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) for a, b in zip(p, np.roll(p, -1, 0)) if (a[1] > y) != (b[1] > y)]; return max(x) if x else 0
def lattice(ring, rows, px, py, sh, sl, nk, fall, z0, back, main, edge, side, e=.0022, x0=0):
    """rows: [height of the shelf, 0 or .5: where the Ts stand]; sh: thickness of a shelf, sl: half of the widest part of a foot, nk: half of the leg, fall: height of the slope between them"""
    ring = A(ring); depth = lambda v: np.where(v < sh, z0 + back - back * np.clip(v, 0, sh) / sh, np.interp(v, [sh, sh + fall, py], [z0, z0 - .003, z0 - .0075]))
    for s, o in rows:
        for i in range(0, 14):
            c = (i + o) * px
            if c - px / 2 > ring[:, 0].max(): break
            tee = lambda k: A([(-px / 2, 0), (-px / 2, -sh + k), (-sl + k * .4, -sh + k), (-nk + k, -sh - fall + k * .4), (-nk + k, -py - sh * .55), (nk - k, -py - sh * .55), (nk - k, -sh - fall + k * .4), (sl - k * .4, -sh + k), (px / 2, -sh + k), (px / 2, 0)]) + [c, s]
            big, small = tee(0), tee(e); V, T, _, _ = net([big, small, ring], [A([(-px / 2, -sh), (px / 2, -sh)]) + [c, s], A([(-nk, -sh - fall), (nk, -sh - fall)]) + [c, s]], 0, lambda q: inside(q, big) & inside(q, ring) & (q[:, 0] > x0))
            if not len(T): continue
            v = s - V[:, 1]; P = np.column_stack([V, zF(*V.T) + depth(v)])[T]; m = inside(V[T].mean(1), small); N = flat(P); N[N[:, 0, 2] > 0] *= -1; put(main, P[m], N[m]); put(edge, P[~m], np.tile(unit((0, -.35, -.94)), (int((~m).sum()), 3, 1)))
            for a, b in zip(big[1:-1], big[2:]):
                if not (inside(A([(a + b) / 2]), ring)[0] and (a[0] + b[0]) / 2 > x0): continue
                q = fine([a, b], .2); p = np.column_stack([q, zF(*q.T) + depth(s - q[:, 1])]); w = b - a; n = A([w[1], -w[0], 0]); n /= np.linalg.norm(n); n = -n if inside(((a + b) / 2 + n[:2] * 1e-4)[None], big)[0] else n; r_ = p + [0, 0, .024]; put(side, [(p[0], p[1], r_[1]), (p[0], r_[1], r_[0])], [[n] * 3] * 2)
tunnel(GR, hz(0), hz(.075), 'blk'); board(GR, hz(.072), 'mesh'); w = shrink([(-.04, .913)] + GR[1:-1] + [(-.04, .609)], .005); V, tr_, _, _ = net([A(GR), w], [], 0, lambda q: inside(q, GR) & ~inside(q, w)); put('dsteel', np.column_stack([V, zF(*V.T) + .003])[tr_], [[unit((0, .3, -1))] * 3] * len(tr_))
lattice(GR, [(.9217 - .0464 * k, .5 * (k % 2)) for k in range(7)], .1168, .0464, .0078, .0290, .0100, .0165, .006, .020, 'dsteel', 'steel', 'blk')
for y in np.arange(.625, .905, .0232): e = reach(GR, y) - .004; xs = np.linspace(0, e, 5); q = lambda d, s: np.stack([xs, np.full(5, y + d), zF(xs, np.full(5, y)) + s], 1); a, b = q(.002, .058), q(-.002, .058); put('under', [t for i in range(4) for t in ((a[i], b[i], b[i + 1]), (a[i], b[i + 1], a[i + 1]))], [[(0, .5, -.8)] * 3] * 8) # the shutters behind it
tunnel(LG, hz(0), hz(.06), 'blk'); board(LG, hz(.058), 'mesh'); RB = [(0, .488), (.066, .488), (.066, .367), (0, .367)]; board(RB, hz(.010), 'clad'); tunnel(RB, hz(.010), hz(.058), 'blk', inward=False)
lattice(LG, [(.4925 - .0288 * k, .5 * (k % 2)) for k in range(5)], .0680, .0288, .0040, .0150, .0036, .0085, .012, .014, 'clad2', 'grey', 'blk', .0012, .066)
board([(0, .375), (.600, .377), (.600, .335), (0, .335)], hz(.008), 'clad') # behind the joint of the grille and the bar
for ring_, d in ((GR, .080), (LG, .064)): o = fine(shrink(ring_, -.02), .05, True); V, tr_, _, _ = net([o], [], .06, lambda q: inside(q, o)); P = np.column_stack([V, zF(np.abs(V[:, 0]), V[:, 1]) + d])[tr_]; put('blk', P, [[(0, 0, -1)] * 3] * len(P)) # behind the grilles: no light comes through at their corners
t_ = smooth3(f3(CT), 40); loft([t_ + [0, .005, 0], t_ - [0, .012, 0]], [(0, 0, -.008), (1, 0, -.008)], 'blk')
for y in (.632, .592, .552): board([(.800, y + .003), (.850, y + .003), (.850, y - .003), (.800, y - .003)], hz(.010), 'grey')
# ---- the insert of the rear bumper
c = smooth(FR, 26); relief(up3(strip(c, .010), 1), (0, 0, -1), 'satin', pad(.007, .004), h=0, rim=.003, step=.05)
def skid(p, e):
    x, y = p[:, 0], p[:, 1]; a, b = np.interp(x, x_(RD), y_(RD)), np.interp(x, x_(R2), y_(R2)); f = ss((.62 - x) / .16); low = np.interp(x, [0, .285, .762], [.364, .352, .338]); r = np.empty(len(x))
    for i in range(len(x)): r[i] = np.interp(y[i], [low[i], .408, .424, b[i] - .014, b[i], a[i]], [.002, .006 + .010 * f[i], .004 + .004 * f[i], .006, .015, -.016])
    return r * np.clip(np.hypot(np.maximum(.76 - x - (y - .34) * .72, 0), 0) / .03, .15, 1)
relief(up3(SK, 1), (0, 0, -1), 'steel', skid, h=.030, rim=0, step=.03, deg=28, lines=[up3(R2, 1), up3([(0, .422), (.30, .428), (.511, .421), (.592, .414)], 1), up3([(0, .408), (.296, .408), (.459, .408), (.592, .413)], 1)], sub=[(up3(RD + R2[::-1], 1), 'satin')])
for y in (.545, .529, .513, .497, .481):
    x0, x1 = np.interp(-y, [-.522, -.514, -.496, -.478], [.335, .365, .397, .431]), min(.665, float(np.interp(-y, [-.553, -.538, -.511, -.466], [.545, .590, .628, .672]))); xs = np.linspace(x0 if y < .522 else .33, x1, 6); q = lambda d, s: np.column_stack([xs, np.full(6, y + d), zB(xs, np.full(6, y)) - s]); a, b, c = q(.0045, .024), q(0, .010), q(-.0045, .024); P = A([t for u, v in ((a, b), (b, c)) for i in range(5) for t in ((u[i], v[i], v[i + 1]), (u[i], v[i + 1], u[i + 1]))]); N = flat(P); N[N[:, 0, 2] < 0] *= -1; put('clad2', P, N)
board([(0, .572), (.245, .564), (.307, .560), (.33, .559), (.33, .524), (.243, .527), (0, .535)], lambda x, y: zB(x, y) - .012, 'clad', (0, 0, 1))
# ---- handles, mirrors, rails, fin, wipers
oct_ = lambda a, b, k=8: np.stack([np.cos(np.arange(k) / k * math.tau + math.pi / k) * a, np.sin(np.arange(k) / k * math.tau + math.pi / k) * b], 1)
MC = A([.948, 1.236, -.600]); yaw = math.radians(8); TY = A([[math.cos(yaw), 0, math.sin(yaw)], [0, 1, 0], [-math.sin(yaw), 0, math.cos(yaw)]]); glob = lambda q: A(q, float) @ TY.T + MC # local: outwards, up, back
eg = smooth([(-.104, .030), (-.092, .062), (-.060, .080), (-.015, .084), (.035, .073), (.075, .050), (.102, .018), (.113, -.018), (.110, -.044), (.088, -.060), (.040, -.071), (-.030, -.080), (-.080, -.079), (-.100, -.060), (-.106, -.015), (-.104, .030)], 27)[:-1]; cm = A([-.012, -.002])
ringm = lambda k, z, dy=0: np.column_stack([cm + (eg - cm) * k + [0, dy], np.full(len(eg), z) + (cm + (eg - cm) * k)[:, 0] * .22]); P, N = shell([ringm(*q) for q in ((.93, .040), (.985, .030), (1, .012), (1, -.010), (.965, -.038), (.88, -.064), (.72, -.086), (.48, -.101), (.22, -.108), (.01, -.110))]); up_, low_ = cut(P, N, lambda p: p[1] + .036 - .10 * p[0]); sig, cap = cut(*up_, lambda p: -.016 + .10 * p[0] - p[1]); s1, s2_ = cut(*sig, lambda p: p[0] - .030)
turnm = lambda a: (glob(A(a[0]).reshape(-1, 3)).reshape(-1, 3, 3), (A(a[1]).reshape(-1, 3) @ TY.T).reshape(-1, 3, 3)); put('mirrorp', *turnm(cap)); put('mirrorp', *turnm(s2_)); put('lamp', *turnm(s1)); put('mirror', *turnm(low_))
q = ringm(.93, .040); q2 = ringm(.86, .034); m = len(q); put('mirror', *turnm(([t for i in range(m) for t in ((q[i], q[(i + 1) % m], q2[(i + 1) % m]), (q[i], q2[(i + 1) % m], q2[i]))], [[(0, 0, 1)] * 3] * 2 * m))); put('glassm', *turnm(([(q2[0], q2[i], q2[i + 1]) for i in range(1, m - 1)], [[(0, 0, 1)] * 3] * (m - 2))))
P, N = shell([[(p[0], p[1], p[2]) for p in r_] for r_ in (glob([(-.085, -.062, .020), (.030, -.062, .015), (.020, -.066, -.070), (-.075, -.066, -.075)]), glob([(-.090, -.086, .012), (.005, -.086, .010), (-.002, -.088, -.068), (-.085, -.088, -.072)]), A([(.872, 1.118, -.590), (.898, 1.120, -.600), (.893, 1.112, -.700), (.860, 1.108, -.715)]), A([(.840, 1.090, -.585), (.868, 1.092, -.600), (.866, 1.086, -.705), (.835, 1.082, -.720)]))]); put('mirror', P, N)
RZ = [-.285, -.23, -.12, .05, .35, .80, 1.20, 1.50, 1.70, 1.80, 1.86]; ry = curve((-.285, 1.572), (-.23, 1.604), (-.12, 1.644), (.05, 1.676), (.35, 1.700), (.80, 1.708), (1.20, 1.700), (1.50, 1.676), (1.70, 1.644), (1.80, 1.619), (1.86, 1.600)); rx = curve((-.285, .577), (.05, .577), (.80, .574), (1.50, .556), (1.86, .530)); RP = np.stack([rx(RZ), ry(RZ), RZ], 1)
tube(RP - [0, .012, 0], [(-.014, -.030), (.018, -.032), (.017, .004), (.008, .012), (-.010, .012), (-.015, .004)], 'satin'); lowr = RP.copy(); lowr[:, 1] = (RP[:, 1] - .024 + solve(1, RP[:, 0], RP[:, 2], 2.3, .5)[:, 1]) / 2
for i in range(1, len(RP) - 2): a, b = RP[i], RP[i + 1]; ya, yb = solve(1, A([a[0], b[0]]), A([a[2], b[2]]), 2.3, .5)[:, 1] - .01; [put('blk', [[(a[0] + s * .006, ya, a[2]), (b[0] + s * .006, yb, b[2]), (b[0] + s * .006, b[1] - .02, b[2])], [(a[0] + s * .006, ya, a[2]), (b[0] + s * .006, b[1] - .02, b[2]), (a[0] + s * .006, a[1] - .02, a[2])]], [[(s, 0, 0)] * 3] * 2) for s in (-1, 1)]
fin = lambda s: A([(s * .022, 1.655, 1.640), (s * .024, 1.640, 1.825), (s * .005, 1.720, 1.812), (s * .005, 1.720, 1.790)]); f = fin(1); put('paint', [f[[0, 1, 2]], f[[0, 2, 3]], (f[1], f[1] * [-1, 1, 1], f[2]), (f[0], f[3], f[0] * [-1, 1, 1])], flat([f[[0, 1, 2]], f[[0, 2, 3]], (f[1], f[1] * [-1, 1, 1], f[2]), (f[0], f[3], f[0] * [-1, 1, 1])]) * A([1, 1, 1, -1])[:, None, None] if False else [[unit((.9, .3, 0))] * 3, [unit((.9, .3, 0))] * 3, [(0, .3, .95)] * 3, [unit((0, .9, -.4))] * 3]); put('paint', [(f[2], f[2] * [-1, 1, 1], f[3]), (f[3], f[2] * [-1, 1, 1], f[3] * [-1, 1, 1])], [[(0, 1, 0)] * 3] * 2, False)
def wiper(p, w=.012, lift=.012): q = A(p, float); y = solve(1, np.abs(q[:, 0]), q[:, 1], 2.3, .5)[:, 1] + lift; tube(np.stack([q[:, 0], y, q[:, 1]], 1), [(-w / 2, -.006), (w / 2, -.006), (w / 4, .007), (-w / 4, .007)], 'blk', mirror=False)
wiper([(-.62, -1.045), (-.35, -1.128), (-.05, -1.165)]); wiper([(.02, -1.170), (.30, -1.140), (.55, -1.065)])
rw = onx([0, .10, .30], [1.262, 1.270, 1.292], 1) + [0, 0, .014]; tube(rw, [(-.012, -.006), (.012, -.006), (.006, .009), (-.006, .009)], 'blk', mirror=False); ball(rw[0], (.028, .022, .020), 'blk', (10, 6), mirror=False)
# ---- underneath
def plate_y(ring2, y, label, up=-1): V, T, _, _ = net([A(ring2)], [], 0, lambda q: inside(q, ring2)); P = np.stack([V[:, 0], np.full(len(V), y), V[:, 1]], 1); put(label, P[T], [[(0, up, 0)] * 3] * len(T))
plate_y(np.concatenate([bf[::-1][:, [0, 2]], b3[::-1][:, [0, 2]], [(.60, r2[-1, 2]), (.60, -1.2), (0, -1.2)]]), BF, 'under'); plate_y(np.concatenate([br[::-1][:, [0, 2]], b1[:, [0, 2]], [(.60, r1[0, 2]), (.60, 1.2), (0, 1.2)]]), BR, 'under'); plate_y(np.concatenate([[(0, r1[-1, 2]), ], b2[:, [0, 2]], [(0, r2[0, 2])]]), BS, 'under'); plate_y([(0, -1.3), (.60, -1.3), (.60, 1.3), (0, 1.3)], .285, 'under')
for zc in (-WZ, WZ):
    t = np.linspace(-.18, math.pi + .18, 17); zz, yy = zc + np.cos(t) * (RA + .002), WY + np.sin(t) * (RA + .002)
    for i in range(16): xo = on([zz[i], zz[i + 1]], [max(yy[i], .29), max(yy[i + 1], .29)])[:, 0] - .004; q = A([(xo[0], yy[i], zz[i]), (xo[1], yy[i + 1], zz[i + 1]), (.58, yy[i + 1], zz[i + 1]), (.58, yy[i], zz[i])]); m = (t[i] + t[i + 1]) / 2; put('under', [q[[0, 1, 2]], q[[0, 2, 3]]], [[(0, -math.sin(m), -math.cos(m))] * 3] * 2); put('under', [((.58, WY, zc), (.58, yy[i], zz[i]), (.58, yy[i + 1], zz[i + 1]))], [[(1, 0, 0)] * 3])
# ---- the cabin
def sheet(f, us, vs, label, n):
    for a, b in zip(us, us[1:]):
        for c, d in zip(vs, vs[1:]): q = A([f(a, c), f(b, c), f(b, d), f(a, d)]); put(label, [q[[0, 1, 2]], q[[0, 2, 3]]], [[n] * 3] * 2)
sheet(lambda z, y: (float(xS(z, y)[0]) - .075, y, z), np.linspace(-.92, 1.95, 9), [.33, .62, .95, 1.125], 'in1', (-1, 0, 0)); sheet(lambda x, z: (x, float(solve(1, A([x]), A([z]), 2.3, .5)[0, 1]) - .045, z), [0, .28, .53], np.linspace(-.30, 1.95, 7), 'in3', (0, -1, 0)); sheet(lambda x, z: (x, .33, z), [0, .4, .80], [-.95, .2, 2.15], 'in0', (0, 1, 0))
def lining(): # pillars and the frame of the windows as they are seen from inside
    o = A([(-.97, 1.105), (-.2, 1.105), (.6, 1.105), (1.4, 1.105), (1.98, 1.105), (1.98, 1.30), (1.86, 1.46), (1.72, 1.555), (1.45, 1.605), (1.07, 1.618), (.30, 1.618), (.05, 1.60), (-.15, 1.565), (-.30, 1.515), (-.45, 1.447), (-.60, 1.367), (-.78, 1.265), (-.97, 1.15)]); thin = lambda q: q[np.linspace(0, len(q) - 1, 16).round().astype(int)]; hs = [thin(q) for q in (gf, gr, gq)]
    def rule(q):
        r = inside(q, o)
        for x in hs: r &= ~inside(q, x)
        return r
    V, T, _, _ = net([o, *hs], [], 0, rule); P = on(V[:, 0], np.minimum(V[:, 1], 1.618)); N = grad(P); N[:, 2] *= .3; put('in2', (P - N * .028)[T], -N[T])
lining()
tube([(0, 0, 0), (.45, 0, 0), (.70, 0, .03)], [(1.02, 1.128), (.90, 1.108), (.72, 1.060), (.66, .985), (.70, .90), (.78, .60), (1.0, .60)], 'in0', up=(0, 1, 0), caps=False)
box((0, .33, -.75), (.115, .74, .62), 'in0'); box((0, .74, .10), (.105, .84, .60), 'in1'); board([(0, 1.115), (.17, 1.115), (.17, .985), (0, .985)], -.655, 'in0', (0, 0, 1))
rot = lambda d: (lambda c, s: A([[1, 0, 0], [0, c, -s], [0, s, c]]))(math.cos(math.radians(d)), math.sin(math.radians(d)))
for x, z in ((.375, 0), (.40, .92)): w = .245 if z == 0 else .36; ball((x, .60, .02 + z), (w, .11, .28), 'in1', (12, 6), (.5, .5)); ball((x, .93, .34 + z), (w - .01, .37, .085), 'in1', (12, 8), (.5, .5), turn=rot(17)); ball((x, 1.345, .475 + z * .99), (.13, .085, .05), 'in1', (10, 6), (.6, .6), turn=rot(12))
a = np.linspace(0, math.tau, 19); SW = A([-.375, .965, -.42]); TW = rot(-24); q = np.stack([np.cos(a) * .185, np.sin(a) * .185, np.zeros(19)], 1) @ TW.T + SW
for i in range(18): tube(q[[i, i + 1]], oct_(.015, .015, 5), 'in0', up=TW[:, 2], mirror=False, caps=False)
ball(SW + TW @ A([0, 0, -.015]), (.065, .055, .025), 'in0', (10, 6), mirror=False)
for d in (0, 180, 270): t = math.radians(d); tube(A([[math.cos(t) * .05, math.sin(t) * .05, -.01], [math.cos(t) * .18, math.sin(t) * .18, 0]]) @ TW.T + SW, [(-.018, -.006), (.018, -.006), (.018, .006), (-.018, .006)], 'in2', up=TW[:, 2], mirror=False, caps=False)
tube([SW + TW @ A([0, 0, -.02]), (-.375, .90, -.70)], oct_(.035, .035, 6), 'in0', mirror=False, caps=False)
# ---- wheels: five broad polished blades with a thin tail, arms to the rim and thin lines between them, all on a black star. Millimetres, as seen from the right side, one fifth of it
BLADE = [(252, 35), (157, 22), (130, -27), (79, -35), (78, -41), (250, -25)]; ARMO = [(160, 30), (178, 31), (233, 115)]; ARMI = [(100, 236), (166, 199), (184, 180), (208, 110)]; THIN = [(154, 33), (146, 26), (79, 103), (84, 113)]
WX, RR, TW_ = .826, .3705, .235; face = curve((0, -.050), (.045, -.048), (.080, -.036), (.110, -.026), (.150, -.017), (.21, -.010), (.252, -.006), (.27, -.004)); XO = WX + TW_ / 2 - .004
def wheel(zc, s):
    put2 = lambda l, P, N: put(l, np.stack([A(P, float)[..., 2], A(P, float)[..., 1] + RR, -A(P, float)[..., 0] + zc], -1) * [s, 1, 1], np.stack([A(N, float)[..., 2], A(N, float)[..., 1], -A(N, float)[..., 0]], -1) * [s, 1, 1], False)
    dx = lambda p, d=0: XO + face(np.linalg.norm(p, axis=-1)) + d
    def piece(poly, label, back, wall, d=0, h=0):
        o = fine(A(poly, float), .05, True); V, T, _, _ = net([o], [], h, lambda q: inside(q, o)); P = np.column_stack([V, dx(V, d)]); f = flat(P[T]); f[f[:, 0, 2] < 0] *= -1; put2(label, P[T], f)
        for a, b in zip(o, np.roll(o, -1, 0)):
            e = b - a; m = A([e[1], -e[0], 0]); m /= np.linalg.norm(m); m = m if not inside(((a + b) / 2 + m[:2] * 1e-4)[None], o)[0] else -m; a0, b0, a1, b1 = (*a, dx(a, d)), (*b, dx(b, d)), (*a, dx(a, d) - back), (*b, dx(b, d) - back); put2(wall, [(a0, b0, b1), (a0, b1, a1)], [[m] * 3] * 2)
    for k in range(5):
        t = k * math.tau / 5; R = A([[math.cos(t), math.sin(t)], [-math.sin(t), math.cos(t)]]); r = lambda p: A(p, float) * 1.05 / 1000 @ R; arc = [(math.cos(a) * 259, math.sin(a) * 259) for a in np.radians(np.linspace(26.5, 67.5, 8))]
        piece(r(BLADE), 'rim', .028, 'rimd'); piece(r(ARMO[:2] + [(233, 116)] + arc[0:] + ARMI), 'rim', .026, 'rimd', -.001); piece(r(THIN), 'rim', .012, 'rimk')
        piece(r([(0, 0), (150, 29), (81, 108), (math.cos(math.radians(72)) * 150 - math.sin(math.radians(72)) * 29, math.sin(math.radians(72)) * 150 + math.cos(math.radians(72)) * 29)]), 'rimk', .03, 'rimk', -.007); piece(r([(150, 29), (252, 33), (248, -22), (130, -25)]), 'rimk', .02, 'rimk', -.012) # the black star under the bright faces
        b = r([(math.cos(math.radians(38 + 0)) * 57.15, math.sin(math.radians(38)) * 57.15)])[0]; h = np.stack([b[0] + np.cos(np.arange(6) * math.tau / 6) * .0105, b[1] + np.sin(np.arange(6) * math.tau / 6) * .0105], 1); piece(h, 'rim', .02, 'rimd', .004)
    def turn(prof, label, k=28, out=1):
        a = np.linspace(0, math.tau, k + 1); p = A(prof, float); d = np.diff(p, axis=0); nn = np.stack([-d[:, 1], d[:, 0]], 1) * out; nn /= np.linalg.norm(nn, axis=1, keepdims=True); P, N = [], []; vn = np.concatenate([nn[:1], nn[:-1] + nn[1:], nn[-1:]]); vn /= np.linalg.norm(vn, axis=1, keepdims=True)
        for i in range(len(p) - 1):
            for a0, a1 in zip(a, a[1:]): c = lambda j, t: (p[j, 0] * math.cos(t), p[j, 0] * math.sin(t), p[j, 1]); w = lambda j, t: (vn[j, 0] * math.cos(t), vn[j, 0] * math.sin(t), vn[j, 1]); P += [(c(i, a0), c(i, a1), c(i + 1, a1)), (c(i, a0), c(i + 1, a1), c(i + 1, a0))]; N += [(w(i, a0), w(i, a1), w(i + 1, a1)), (w(i, a0), w(i + 1, a1), w(i + 1, a0))]
        put2(label, P, N)
    C, w = WX, TW_ / 2; turn([(.030, XO - .040), (.0295, XO - .046)], 'rimd', 16); piece(ell((0, 0), (.0295, .0295), 16), 'rimk', .012, 'rimd', .010)
    turn([(.2775, XO - .004), (.2665, XO - .003)], 'rim', 40, 1); turn([(.2665, XO - .003), (.263, XO - .014), (.258, XO - .035), (.246, C - .09)], 'rimk', 30, -1); turn([(.10, C - .030), (.165, C - .030)], 'disc', 24, 1); turn([(.165, C - .030), (.165, C - .055)], 'disc', 24, 1); turn([(.001, C - .060), (.25, C - .060)], 'hole', 24, 1)
    turn([(.277, XO - .006), (.281, C + w - .005), (.292, C + w + .001), (.294, C + w + .003), (.318, C + w + .002), (.338, C + w - .005), (.340, C + w - .009), (.352, C + w - .016), (.363, C + w - .029), (.3685, C + w - .044), *[(q, C + c + d) for c in (.052, 0, -.052) for q, d in ((RR, .006), (RR - .0065, .0035), (RR - .0065, -.0035), (RR, -.006))], (.3685, C - w + .042), (.355, C - w + .018), (.300, C - w), (.262, C - w + .012)], 'tyre', 44, 1)
for zc in (-WZ, WZ):
    for s in (1, -1): wheel(zc, s)
def save(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for l, (P, N) in OUT.items():
        P, N = np.concatenate(P), np.concatenate(N); to = lambda a: np.stack([-a[..., 0], a[..., 2], a[..., 1]], -1).reshape(-1, 3); v, inv = np.unique(np.round(to(P), 5), axis=0, return_inverse=True); f = inv.reshape(-1, 3); ok = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2]); f = f[ok]; n = to(N).reshape(-1, 3, 3)[ok]; me = bpy.data.meshes.new(l); me.from_pydata(v.tolist(), [], f.tolist()); m = bpy.data.materials.get(l) or bpy.data.materials.new(l); me.materials.append(m); me.polygons.foreach_set('use_smooth', [True] * len(f)); me.normals_split_custom_set(n.reshape(-1, 3).tolist()); bpy.context.scene.collection.objects.link(bpy.data.objects.new(l, me))
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=False, export_materials='EXPORT'); print('triangles', {l: sum(len(p) for p in a[0]) for l, a in OUT.items()}, sum(sum(len(p) for p in a[0]) for a in OUT.values()))
save(sys.argv[sys.argv.index('--') + 1])
