"""Geometry kernel for the cathedral: faces with material, place on the sheets, component. Plain numpy, runs in Blender and outside.
Facade frame: x to the right for somebody who looks at the wall, y up, z out of the wall. World frame: x along the nave (west is -x), z south, y up."""
import math
import numpy as np

PI = math.pi
# name: (layer of the sheets, colour sRGB). Layers: 0 painted wood, 1 painted sheet metal, 2 smooth stained wall, 3 plates and ornaments, 4 granite
MAT = {
    'yellow': (2, '#e8c892'), 'cream': (2, '#ecd5a8'), 'white': (0, '#e9ebec'), 'shade': (0, '#b9bfc8'), 'red': (0, '#d24f49'), 'blue': (0, '#2f8ac4'), 'green': (1, '#61a095'), 'pipe': (1, '#e4e6e7'), 'teal': (1, '#58a8a6'), 'under': (1, '#4a8b67'), 'lap': (1, '#4f8c81'),
    'lime': (1, '#86ba7c'), 'plinth': (0, '#86301f'), 'granite': (4, '#9b9a98'), 'iron': (1, '#24272b'), 'door': (1, '#3c4852'), 'ochre': (0, '#c9932f'), 'darkroof': (1, '#4a7f70'), 'grey': (1, '#8f9596'), 'steel': (1, '#94928c'), 'sand': (4, '#cbbba4'), 'brass': (1, '#a97f36'),
    'ribgold': (1, '#c6a052'), 'pw': (3, '#ffffff'), 'pb': (3, '#ffffff'), 'pg': (3, '#ffffff'), 'pr': (3, '#ffffff'), 'cap': (3, '#ffffff'), 'rosette': (0, '#b3202a'), 'dark': (0, '#1a1c1e'),
    'gold': (-1, '#e7c57c'), 'gap': (0, '#8d92a0'), 'gold2': (-1, '#dcb86c'), 'gold3': (-1, '#efd193'), 'seam': (-1, '#7d6434'), 'glass': (-2, '#8898ab'), 'stain': (-2, '#4b2430'), 'stainp': (-2, '#5a3850'), 'staint': (-2, '#6a5e40'), 'stainb': (-2, '#2a3760'), 'lamp': (-3, '#c9c0ac'), 'lacew': (-4, '#eef0f2'), 'laces': (-4, '#d2d4d0'), 'lacei': (-4, '#6f7274'), 'lacem': (-4, '#3c4146'), 'relief': (-5, '#4a5762'), 'sign': (1, '#1d6b45'), 'laceg': (-1, '#e0ba6c'), 'lacegold': (-1, '#e7c57c'),
}
NAMES = list(MAT); MID = {n: i for i, n in enumerate(NAMES)}


def ear(P):
    """triangles of a simple polygon, counter-clockwise"""
    P = [tuple(p[:2]) for p in P]; I = list(range(len(P)))
    if sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in I) < 0: I.reverse()
    out = []; cr = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); guard = 0
    while len(I) > 3 and guard < 4000:
        n = len(I); done = False
        for k in range(n):
            i, j, l = I[k - 1], I[k], I[(k + 1) % n]; a, b, c = P[i], P[j], P[l]
            if cr(a, b, c) <= 1e-10: continue
            if any(cr(a, b, P[m]) >= -1e-10 and cr(b, c, P[m]) >= -1e-10 and cr(c, a, P[m]) >= -1e-10 for m in I if m not in (i, j, l) and P[m] not in (a, b, c)): continue
            out.append((i, j, l)); I.pop(k); done = True; break
        guard += 1
        if not done: I.pop(min(range(n), key=lambda k: abs(cr(P[I[k - 1]], P[I[k]], P[I[(k + 1) % n]]))))
    if len(I) == 3: out.append(tuple(I))
    return out


class K:
    def __init__(s, D=2):
        s.D = D; s.M = [np.eye(4)]; s.comp = 'x'; s.F = []; s.drips = []; s.R = np.random.default_rng(1907)

    # ---- frames
    def push(s, m): s.M.append(s.M[-1] @ m)
    def pop(s): s.M.pop()
    def frame(s, o, right=(1, 0, 0), out=(0, 0, 1)):
        m = np.eye(4); m[:3, 0] = right; m[:3, 1] = (0, 1, 0); m[:3, 2] = out; m[:3, 3] = o; return _F(s, m)
    def move(s, x=0, y=0, z=0, rx=0, ry=0, rz=0, k=1):
        m = np.eye(4); c, d = math.cos(rz), math.sin(rz); A = np.array([[c, -d, 0], [d, c, 0], [0, 0, 1.]]); c, d = math.cos(rx), math.sin(rx); B = np.array([[1, 0, 0], [0, c, -d], [0, d, c.real]]); c, d = math.cos(ry), math.sin(ry); C = np.array([[c, 0, d], [0, 1, 0], [-d, 0, c]])
        m[:3, :3] = C @ B @ A * k; m[:3, 3] = (x, y, z); return _F(s, m)
    def shy(s, x=0, y=0, a=1):
        """a repeated part, fitted by hand: a few millimetres and a fifth of a degree off"""
        e = s.R.normal(0, 1, 5).clip(-2, 2); return s.move(x + e[0] * .004 * a, y + e[1] * .003 * a, e[2] * .003 * a, rz=e[3] * .0022 * a, rx=e[4] * .0025 * a)
    def side(s, ang, d, y=0):
        """frame of a wall whose outward direction has the angle ang in the plan (0 = +x east, 90 = +z south), d metres from the origin"""
        a = math.radians(ang); o = (math.cos(a), 0, math.sin(a)); return s.frame((o[0] * d, y, o[2] * d), (o[2], 0, -o[0]), o)
    def W(s, P): P = np.asarray(P, float).reshape(-1, 3); m = s.M[-1]; return P @ m[:3, :3].T + m[:3, 3]

    # ---- faces
    def add(s, P, faces, mat, uv=None, nrm=None):
        Q = s.W(P); mats = [mat] * len(faces) if isinstance(mat, str) else mat; R = s.M[-1][:3, :3]
        for k, f in enumerate(faces):
            if mats[k] is None: continue
            f = list(f); s.F.append((Q[f], MID[mats[k]], s.comp, None if uv is None else [uv[i] for i in f], None if nrm is None else np.asarray([nrm[i] for i in f]) @ R.T))
    def quad(s, mat, a, b, c, d, uv=None): s.add([a, b, c, d], [(0, 1, 2, 3)], mat, uv)
    def rect(s, mat, x0, y0, x1, y1, z=0, uv=None): s.quad(mat, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), uv)
    def poly(s, mat, P, z=0):
        T = ear(P); s.add([(p[0], p[1], z) for p in P], T, mat)
    def ring3(s, mat, P): s.add(P, [tuple(range(len(P)))], mat)
    def box(s, mat, x0, y0, z0, x1, y1, z1, skip='b', top=None):
        P = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
        A = {'f': (4, 5, 6, 7), 'b': (1, 0, 3, 2), 'r': (5, 1, 2, 6), 'l': (0, 4, 7, 3), 't': (7, 6, 2, 3), 'd': (0, 1, 5, 4)}
        k = [c for c in A if c not in skip]; s.add(P, [A[c] for c in k], [top if c == 't' and top else mat for c in k])
    def bar(s, mat, a, b, t, z0, z1, ends=False):
        """flat bar in the wall plane between two points"""
        dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy) or 1; n = (-dy / l * t / 2, dx / l * t / 2)
        c = [(a[0] - n[0], a[1] - n[1]), (b[0] - n[0], b[1] - n[1]), (b[0] + n[0], b[1] + n[1]), (a[0] + n[0], a[1] + n[1])]; P = [(*p, z1) for p in c] + [(*p, z0) for p in c]
        s.add(P, [(0, 1, 2, 3), (1, 0, 4, 5), (3, 2, 6, 7)] + ([(2, 1, 5, 6), (0, 3, 7, 4)] if ends else []), mat)
    def rod(s, mat, a, b, r, n=5):
        a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.linalg.norm(d)
        if l < 1e-6: return
        d /= l; u = np.cross(d, (0, 1, 0) if abs(d[1]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); v = np.cross(d, u); c = [math.cos(2 * PI * i / n) * u + math.sin(2 * PI * i / n) * v for i in range(n)]
        s.add([a + r * k for k in c] + [b + r * k for k in c], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], mat, nrm=c + c)
    def wall(s, mat, x0, x1, y0, y1, holes=(), z=0):
        X = sorted({x0, x1, *[min(max(v, x0), x1) for h in holes for v in (h[0], h[2])]}); Y = sorted({y0, y1, *[min(max(v, y0), y1) for h in holes for v in (h[1], h[3])]})
        for i in range(len(X) - 1):
            a = None
            for j in range(len(Y) - 1):
                cx, cy = (X[i] + X[i + 1]) / 2, (Y[j] + Y[j + 1]) / 2; solid = not any(h[0] < cx < h[2] and h[1] < cy < h[3] for h in holes)
                if solid and a is None: a = Y[j]
                if not solid and a is not None: s.rect(mat, X[i], a, X[i + 1], Y[j], z); a = None
            if a is not None: s.rect(mat, X[i], a, X[i + 1], y1, z)

    # ---- profiles along paths
    @staticmethod
    def offset(P, d, closed):
        n = len(P); out = []
        for i in range(n):
            a = P[i - 1] if closed or i else None; c = P[(i + 1) % n] if closed or i < n - 1 else None; p = P[i]; N = []
            for u, v in ((a, p), (p, c)):
                if u is None or v is None: continue
                x, y = v[0] - u[0], v[1] - u[1]; l = math.hypot(x, y) or 1; N.append((-y / l, x / l))
            if len(N) == 1: N = N * 2
            k = d / max(.3, 1 + N[0][0] * N[1][0] + N[0][1] * N[1][1]); out.append((p[0] + (N[0][0] + N[1][0]) * k, p[1] + (N[0][1] + N[1][1]) * k))
        return out
    def sweep(s, path, prof, mats, closed=False, plan=False, caps=True, z=0):
        """prof: (out, up) from the foot at the wall outwards and up. plan: path (x, z) seen from above with the outside on its left hand, y = z + up.
        Otherwise the path lies in the wall plane from left to right, 'up' is measured square to it, out = z + out"""
        cols = [];
        for o, u in prof:
            if plan: Q = s.offset(path, o, closed); cols.append([(q[0], z + u, q[1]) for q in Q])
            else: Q = s.offset(path, u, closed); cols.append([(q[0], q[1], z + o) for q in Q])
        n = len(path); m = n if closed else n - 1; P = [p for c in cols for p in c]
        for k in range(len(prof) - 1):
            if mats[k] is None: continue
            s.add(P, [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for i in range(m)], mats[k])
        if caps and not closed:
            pr = [(-p[0], p[1]) for p in prof] + ([(-prof[0][0], prof[-1][1])] if prof[-1][0] != prof[0][0] else []); T = ear(pr)
            for e, rev in ((0, False), (n - 1, True)):
                Q = [cols[k][e] for k in range(len(prof))]
                if len(pr) > len(prof): # the corner at the wall over the foot
                    a = s.offset(path, prof[0][0] if plan else prof[-1][1], closed)[e]; Q.append((a[0], z + prof[-1][1], a[1]) if plan else (a[0], a[1], z + prof[0][0]))
                v = np.subtract(path[1], path[0]) if e == 0 else np.subtract(path[-2], path[-1]); v = np.array([v[0], 0, v[1]]) if plan else np.array([v[0], v[1], 0]); Z = np.asarray(Q, float); nn = sum(np.cross(Z[t[1]] - Z[t[0]], Z[t[2]] - Z[t[0]]) for t in T)
                s.add(Q, [t if np.dot(nn, v) < 0 else t[::-1] for t in T], 'white')  # the end looks away from the moulding
    def teeth(s, path, o0, o1, u0, u1, step, w, mat='white', closed=False, plan=False, z=0):
        if s.D < 2: return
        n = len(path)
        for i in range(n if closed else n - 1):
            a, b = path[i], path[(i + 1) % n]; dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy); c = max(1, round(l / step))
            if l < step: continue
            d = (dx / l, dy / l); nn = (-d[1], d[0])
            cut = [0, 0]
            for e, (p, q) in enumerate(((path[i - 1] if i or closed else None, a), (b, path[(i + 2) % n] if i + 2 < n or closed else None))):  # inner corners: no two teeth in one place
                if plan or p is None or q is None: continue
                v = np.subtract(q, p); v = v / (np.linalg.norm(v) or 1); w1, w2 = (v, d) if e == 0 else (d, v); turn = math.atan2(w1[0] * w2[1] - w1[1] * w2[0], w1[0] * w2[0] + w1[1] * w2[1]); cut[e] = u1 * math.tan(turn / 2) if turn > .1 else 0
            c = max(1, round((l - cut[0] - cut[1]) / step))
            for k in range(c):
                t = cut[0] + (k + .5) * (l - cut[0] - cut[1]) / c
                if plan: m = s.frame((a[0] + d[0] * t, z, a[1] + d[1] * t), (d[0], 0, d[1]), (nn[0], 0, nn[1]))
                else: m = np.eye(4); m[:3, 0] = (*d, 0); m[:3, 1] = (*nn, 0); m[:3, 3] = (a[0] + d[0] * t, a[1] + d[1] * t, z); m = _F(s, m)
                with m: s.box(mat, -w / 2, u0, o0, w / 2, u1, o1, 'bt')
    # ---- round things in the wall plane
    def annulus(s, mat, r0, r1, z0, z1, n, a0=PI, a1=0, cx=0, cy=0, inner=True, outer=None):
        A = [a0 + (a1 - a0) * i / n for i in range(n + 1)]; P = []
        for r, z in ((r0, z1), (r1, z1), (r0, z0), (r1, z0)): P += [(cx + r * math.cos(a), cy + r * math.sin(a), z) for a in A]
        m = n + 1; F = [(i, i + 1, m + i + 1, m + i) for i in range(n)]; M = [mat] * n
        if z0 != z1:
            if inner and r0 > .01: F += [(2 * m + i, 2 * m + i + 1, i + 1, i) for i in range(n)]; M += [mat] * n
            if outer != 'none': F += [(m + i, m + i + 1, 3 * m + i + 1, 3 * m + i) for i in range(n)]; M += [outer or mat] * n
        s.add(P, F, M)
    def disc(s, mat, r, z, n, a0=PI, a1=0, cx=0, cy=0):
        A = [a0 + (a1 - a0) * i / n for i in range(n + 1)]; s.add([(cx, cy, z)] + [(cx + r * math.cos(a), cy + r * math.sin(a), z) for a in A], [(0, i + 2, i + 1) for i in range(n)], mat)
    # ---- faceted bodies round the y axis; r = distance to the flat side
    def revolve(s, mat, prof, n=8, rot=0, smooth=True, scale=True):
        k = 1 / math.cos(PI / n) if scale else 1; m = len(prof); nr = []
        for i in range(m):
            a, c = prof[max(0, i - 1)], prof[min(m - 1, i + 1)]; x, y = c[1] - a[1], a[0] - c[0]; l = math.hypot(x, y) or 1; nr.append((x / l, y / l))
        for j in range(n):
            c0 = rot + 2 * PI * j / n; a0, a1 = c0 + PI / n, c0 - PI / n; P = []; N = []
            for i, (r, y) in enumerate(prof):
                for a in (a0, a1): P.append((r * k * math.cos(a), y, r * k * math.sin(a))); q = c0 if n <= 8 else a; N.append((math.cos(q) * nr[i][0], nr[i][1], math.sin(q) * nr[i][0]))
            s.add(P, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(m - 1)], mat, nrm=N if smooth else None)
    def ribs(s, mat, prof, n, w, h, rot=0, back=.12):
        k = 1 / math.cos(PI / n)
        for j in range(n):
            a = rot + PI / n + 2 * PI * j / n; r, t = np.array([math.cos(a), 0, math.sin(a)]), np.array([math.sin(a), 0, -math.cos(a)]); P = []
            for q, y in prof: c = r * q * k + np.array([0, y, 0]); P += [c - t * w / 2 - r * back, c - t * w / 2 + r * h, c + t * w / 2 + r * h, c + t * w / 2 - r * back]
            F = []
            for i in range(len(prof) - 1): b = 4 * i; F += [(b, b + 1, b + 5, b + 4), (b + 1, b + 2, b + 6, b + 5), (b + 2, b + 3, b + 7, b + 6)]
            s.add(P, F, mat)
    def ball(s, mat, x, y, z, r, n=8, m=4):
        with s.move(x, y, z): s.revolve(mat, [(max(1e-3, r * math.cos(a)), r * math.sin(a)) for a in np.linspace(-PI / 2, PI / 2, m + 1)], n + (n == 8), 0, True, False)
    # ---- roofs with standing seams that run down the slope
    def roof(s, P, mat='green', step=.62, seam=None, phase=.3):
        P = np.asarray(P, float); c = np.zeros(3)
        for i in range(1, len(P) - 1): c += np.cross(P[i] - P[0], P[i + 1] - P[0])
        n = c / np.linalg.norm(c)
        if n[1] < 0: P = P[::-1]; n = -n
        s.ring3(mat, P)
        if s.D < 2 and seam is None: return
        dn = np.array([n[0], 0, n[2]]); l = np.linalg.norm(dn)
        if l < 1e-3: return
        dn /= l; h = np.cross((0, 1, 0), dn); u = P @ h; o = P[0]
        def line(v):
            X = [P[i] + (P[(i + 1) % len(P)] - P[i]) * (v - u[i]) / (u[(i + 1) % len(P)] - u[i]) for i in range(len(P)) if (u[i] - v) * (u[(i + 1) % len(P)] - v) < 0]; return X if len(X) == 2 else None
        V = np.arange(math.ceil((u.min() + .05) / step - phase) * step + phase * step, u.max() - .05, step)
        if s.D > 1 and step < 1:  # cross laps of the sheets, every strip at its own height (47)
            for v in V[:-1]:
                E, Q = line(v + .02), line(v + step - .02)
                if not E or not Q: continue
                E, Q = [sorted(x, key=lambda p: p[1]) for x in (E, Q)]; lo, hi = max(E[0][1], Q[0][1]) + .1, min(E[1][1], Q[1][1]) - .1; sl = l; g = s.R.uniform(.3, 2.2) * sl
                while lo + g < hi:
                    f = lambda e: e[0] + (e[1] - e[0]) * (lo + g - e[0][1]) / (e[1][1] - e[0][1]); a, b = f(E), f(Q); d = np.cross(n, b - a); d = d / np.linalg.norm(d) * .011; t = n * .006; W = [a - d + t, b - d + t, b + d + t, a + d + t]; s.ring3('lap', W if np.dot(np.cross(W[1] - W[0], W[2] - W[0]), n) > 0 else W[::-1]); g += s.R.uniform(1.8, 2.3) * sl
        for v in V:
            X = []
            for i in range(len(P)):
                a, b = u[i], u[(i + 1) % len(P)]
                if (a - v) * (b - v) < 0: X.append(P[i] + (P[(i + 1) % len(P)] - P[i]) * (v - a) / (b - a))
            if len(X) == 2:
                a, b = X; w = h * .014; t = n * .035; f = [(0, 1, 4, 3), (1, 2, 5, 4)] if np.dot(np.cross(t + w, b - a), n) > 0 else [(3, 4, 1, 0), (4, 5, 2, 1)]; s.add([a - w, a + t, a + w, b - w, b + t, b + w], f, mat)


class _F:
    def __init__(s, k, m): s.k, s.m = k, m
    def __enter__(s): s.k.push(s.m); return s.k
    def __exit__(s, *a): s.k.pop()
