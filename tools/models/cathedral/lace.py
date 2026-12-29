"""Openwork of the cathedral as one picture with holes: crestings, wrought scrolls, cut crosses. Drawn by hand after photographs, white on transparent; the colour comes from the vertices.
python3 lace.py <out.png>    CELLS = place of every pattern (u0, v0, u1, v1), v upwards"""
import math, sys
S = 1024; PI = math.pi
BOX = {'crest': (0, 0, 512, 244), 'rail': (0, 256, 256, 512), 'grille': (256, 256, 512, 704), 'mesh': (520, 256, 776, 512), 'gablecrest': (520, 0, 1016, 216), 'gcross': (784, 256, 1016, 536), 'snow': (784, 544, 1016, 904), 'dormercrest': (0, 712, 360, 968), 'kcross': (368, 712, 512, 912), 'bracket': (520, 520, 776, 728), 'valance': (520, 736, 776, 806), 'fleur': (520, 816, 776, 984), 'flower': (0, 524, 116, 640), 'pboard': (124, 524, 248, 640), 'fin': (784, 912, 860, 1016)}
CELLS = {n: ((a + 1) / S, 1 - (d - 1) / S, (c - 1) / S, 1 - (b + 1) / S) for n, (a, b, c, d) in BOX.items()}


def draw():
    from PIL import Image, ImageDraw
    k = 4; im = Image.new('L', (S * k, S * k), 0); g = None; last = [None, None]
    def cell(n):
        nonlocal g
        if last[0]: b = tuple(v * k for v in BOX[last[0]]); im.paste(last[1].crop(b), b)
        if not n: return
        last[0], last[1] = n, Image.new('L', (S * k, S * k), 0); g = ImageDraw.Draw(last[1])
        a, b, c, d = BOX[n]; w, h = c - a, d - b
        P = lambda x, y: ((a + x * w) * k, (d - y * h) * k)
        class C:
            W, H = w, h
            def line(s, pts, t): q = [P(*p) for p in pts]; g.line(q, 255, int(t * k), 'curve'); [g.ellipse((x - t * k / 2, y - t * k / 2, x + t * k / 2, y + t * k / 2), 255) for x, y in (q[0], q[-1])]
            def ring(s, x, y, r, t): X, Y = P(x, y); g.ellipse((X - r * k, Y - r * k, X + r * k, Y + r * k), 255); r -= t; g.ellipse((X - r * k, Y - r * k, X + r * k, Y + r * k), 0)
            def dot(s, x, y, r, v=255): X, Y = P(x, y); g.ellipse((X - r * k, Y - r * k, X + r * k, Y + r * k), v)
            def ell(s, x, y, rx, ry, v=255): X, Y = P(x, y); g.ellipse((X - rx * w * k, Y - ry * h * k, X + rx * w * k, Y + ry * h * k), v)
            def poly(s, pts, v=255): g.polygon([P(*p) for p in pts], v)
            def spiral(s, x, y, r, a0, turn, t, r1=.12): s.line([(x + r * (1 - (1 - r1) * i / 30) * math.cos(a0 + turn * i / 30) / w, y + r * (1 - (1 - r1) * i / 30) * math.sin(a0 + turn * i / 30) / h) for i in range(31)], t)
        return C()
    c = cell('crest')  # rails, posts with small crosses, two rows of rings with a dot, slanting braces (47, 48)
    for y in (.05, .15, .80): c.line([(0, y), (1, y)], 10)
    for x in (0, .5, 1): c.line([(x, 0), (x, .93)], 13); c.dot(x, .93, 10); c.line([(x - .025, .86), (x + .025, .86)], 8)
    for o in (0, .5):  # one section: wide arc, two rings high in the middle, one low at each side, small rings by the posts, rays from the middle of the foot
        c.line([(o + .25 + .235 * math.cos(PI * i / 24), .15 + .60 * math.sin(PI * i / 24)) for i in range(25)], 7); c.line([(o + .25, .15), (o + .25, .78)], 8)
        for q in (-1, 1): c.line([(o + .25, .15), (o + .25 + q * .10, .42)], 7); c.line([(o + .25, .15), (o + .25 + q * .20, .34)], 7); c.ring(o + .25 + q * .068, .57, 29, 19); c.ring(o + .25 + q * .165, .34, 29, 19); c.ring(o + .25 + q * .205, .67, 19, 8)
    c = cell('rail')
    # lyre of curls round a rod with a ring under the hand rail (2024, from the square)
    c.line([(.5, 0), (.5, .86)], 6); c.ring(.5, .93, 15, 5); c.line([(0, 0), (0, 1)], 6); c.line([(1, 0), (1, 1)], 6)
    for q in (-1, 1):
        for v in (-1, 1):
            c.line([(.5 + q * (.02 + .30 * math.sin(PI * .62 * i / 24)), .45 + v * .34 * (1 - math.cos(PI * .62 * i / 24)) / 1.37) for i in range(25)], 5)
            c.spiral(.5 + q * .19, .45 + v * .285, 26, 0 if q > 0 else PI, q * v * 7.5, 5, .2); c.spiral(.5 + q * .37, .45 + v * .13, 20, PI if q > 0 else 0, -q * v * 7, 4.5, .2); c.line([(.5 + q * .30, .45 + v * .22), (.5 + q * .40, .45 + v * .36)], 4)
        c.dot(.5 + q * .05, .45, 8)
    c = cell('grille')  # sheaves of rods with curled ends (43)
    for cx in (.02, .5, .98):
        for cy, h in ((.5, .16), (.79, .10), (.21, .10)):
            for s in (-1, 1): c.line([(cx, cy - h), (cx, cy + h)], 3.4); c.line([(cx + s * .075, cy - h), (cx + s * .025, cy), (cx + s * .075, cy + h)], 3.4); c.line([(cx + s * .04, cy - h), (cx + s * .012, cy), (cx + s * .04, cy + h)], 3); c.spiral(cx + s * .14, cy - h * .62, 14, PI if s > 0 else 0, -s * 5.5, 3.6); c.spiral(cx + s * .14, cy + h * .62, 14, PI if s > 0 else 0, s * 5.5, 3.6)
        c.line([(cx - .1, .5), (cx + .1, .5)], 7)
    c = cell('mesh')
    for i in range(-8, 9): c.line([(i / 8, 0), (i / 8 + 1, 1)], 3.2); c.line([(i / 8 + 1, 0), (i / 8, 1)], 3.2)
    c = cell('gablecrest')  # half round cut board with a wave at both ends (47)
    A = [(.5 + .36 * math.cos(t), .12 + .82 * math.sin(t)) for t in [PI * i / 40 for i in range(41)]]; c.poly(A); c.poly([(.03, .02), (.97, .02), (.97, .2), (.03, .2)]); c.dot(.045, .2, 20); c.dot(.955, .2, 20); c.dot(.045, .2, 7, 0); c.dot(.955, .2, 7, 0)
    for i in range(7):
        t = PI * (i + .5) / 7; x, y = .5 + .25 * math.cos(t), .14 + .56 * math.sin(t); c.dot(x, y, 26, 0); u, v = .5 + .13 * math.cos(t), .14 + .30 * math.sin(t); c.dot(u, v, 14, 0)
    for i in range(7): t = PI * (i + .5) / 7; c.dot(.5 + .185 * math.cos(t), .14 + .44 * math.sin(t), 8, 0); c.line([(.5, .15), (.5 + .33 * math.cos(t), .15 + .75 * math.sin(t))], 7)
    c.poly([(.44, .18), (.56, .18), (.5, .46)]); c.dot(.5, .3, 6, 0)
    c = cell('gcross')  # cut cross with trefoil ends over two curls (47, 48)
    N = lambda *q: [((x - 55) / 490, 1 - (y - 45) / 945) for x, y in q]; e = lambda x, y, rx, ry, v=0: c.ell(*N((x, y))[0], rx / 490, ry / 945, v)
    for m in (0, 1):  # both halves
        f = (lambda *q: N(*q)) if not m else (lambda *q: N(*[(588 - x, y) for x, y in q])); g2 = (lambda x: x) if not m else (lambda x: 588 - x)
        e(g2(182), 815, 66, 92, 255); e(g2(178), 818, 38, 58); e(g2(236), 238, 52, 50, 255); e(g2(232), 236, 27, 25); e(g2(236), 366, 52, 50, 255); e(g2(238), 356, 24, 20); e(g2(108), 938, 50, 48, 255)
        c.poly(f((294, 690), (294, 850), (175, 985), (120, 985), (150, 905), (225, 850), (232, 700))); c.poly(f((294, 395), (240, 400), (220, 520), (242, 650), (232, 710), (294, 710)))
        c.poly(f((73, 232), (150, 262), (215, 268), (215, 335), (150, 345), (80, 378), (104, 303))); c.poly(f((214, 65), (262, 112), (294, 45), (294, 200), (245, 200))); e(g2(108), 938, 14, 13)
    e(294, 300, 82, 78, 255); c.poly(N((294, 385), (318, 450), (270, 450)), 0); c.poly(N((294, 100), (312, 140), (294, 180), (276, 140)), 0); [c.poly(N((x - 42, 304), (x, 292), (x + 42, 304), (x, 318)), 0) for x in (150, 438)]
    c = cell('kcross')  # cross on the keel gable (48): four stars on a drilled disc, spikes between, stem of rings
    N = lambda *q: [((x - 52) / 468, 1 - (y - 35) / 645) for x, y in q]; e = lambda x, y, rx, ry, v=0: c.ell(*N((x, y))[0], rx / 468, ry / 645, v); X, Y = 286, 253
    for a, b in ((400, 148), (170, 146), (411, 360), (172, 366)): c.line(N((X, Y), (a, b)), 3.6)
    e(X, Y, 102, 102, 255)
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        e(X + dx * 70, Y + dy * 68, 44, 44, 255)
        if dy != 1: u, v = X + dx * 150, Y + dy * 142; c.poly(N((u + 82, v), (u + 22, v + 20), (u, v + 84), (u - 22, v + 20), (u - 82, v), (u - 22, v - 20), (u, v - 84), (u + 22, v - 20))); e(u, v, 30, 30, 255)
    for y in (390, 465): e(X + 4, y, 47, 46, 255)
    c.poly(N((262, 330), (312, 330), (330, 480), (342, 540), (330, 600), (344, 625), (344, 680), (252, 680), (252, 625), (266, 600), (252, 540), (262, 480)))
    slots = [(X + dx * d, Y + dy * d * .97) for d in (70, 150) for dx, dy in ((1, 0), (-1, 0), (0, -1))] + [(X, Y + 66), (X + 4, 390), (X + 4, 465)]
    for u, v in slots: h = abs(v - Y) < 5; [e(u + (0 if h else q * 11), v + (q * 11 if h else 0), 18 if h else 6, 6 if h else 18) for q in (-1, 1)]
    for i in range(4): t = PI / 4 + PI / 2 * i; e(X + 55 * math.cos(t), Y + 55 * math.sin(t), 9, 9); e(X + 14 * math.cos(t), Y + 14 * math.sin(t), 6, 6)
    c = cell('snow')  # cross like a snowflake on a cut stem (48, 45)
    for i in range(8): t = PI / 4 * i; r = .36 if i % 2 == 0 else .26; c.line([(.5, .74), (.5 + r * math.cos(t), .74 + r * .66 * math.sin(t))], 13); c.dot(.5 + r * math.cos(t), .74 + r * .66 * math.sin(t), 13); [c.line([(.5 + r * .62 * math.cos(t), .74 + r * .41 * math.sin(t)), (.5 + r * .85 * math.cos(t + q), .74 + r * .56 * math.sin(t + q))], 8) for q in (-.32, .32)]
    c.ring(.5, .74, 26, 11); c.line([(.5, 0), (.5, .55)], 16); c.ring(.36, .24, 25, 10); c.ring(.64, .24, 25, 10); c.line([(.2, .02), (.8, .02)], 12); c.line([(.25, .02), (.5, .4), (.75, .02)], 11)
    c = cell('dormercrest')  # board with three round holes, a hollow line above, a tall end with a point (45)
    c.poly([(0, .1), (1, .1), (1, .95), (.96, .62), (.6, .62), (.3, .56), (0, .56)]); [c.dot(x, .34, 46, 0) for x in (.17, .45, .73)]; [c.dot(x, y, 7, 0) for x in (.31, .59, .87) for y in (.2, .47)]; c.dot(.965, .95, 14); c.poly([(.93, 0), (1, 0), (1, .2), (.93, .2)])
    c = cell('bracket')  # lace of the canopy brackets
    c.poly([(0, 1), (1, 1), (1, .88), (.55, .74), (.24, .5), (.1, .2), (.08, 0), (0, 0)])
    for x, y, r in ((.12, .82, 17), (.32, .82, 15), (.52, .87, 11), (.7, .92, 7), (.1, .6, 12), (.24, .66, 9), (.07, .4, 8), (.05, .22, 5)): c.dot(x, y, r, 0)
    c = cell('valance'); c.poly([(0, 1), (1, 1), (1, .5), (0, .5)]); [c.poly([(i / 8, .55), ((i + 1) / 8, .55), ((i + .5) / 8, .02)]) for i in range(8)]; [c.dot((i + .5) / 8, .62, 6, 0) for i in range(8)]
    c = cell('fleur')  # leaf ornament on the canopy (03, 47)
    c.poly([(.5, 1), (.58, .8), (.54, .72), (.66, .74), (.7, .56), (.6, .52), (.72, .42), (.84, .44), (.88, .28), (.98, .22), (1, .02), (0, .02), (.02, .22), (.12, .28), (.16, .44), (.28, .42), (.4, .52), (.3, .56), (.34, .74), (.46, .72), (.42, .8)])
    for x, y, r in ((.5, .6, 10), (.38, .26, 13), (.62, .26, 13), (.2, .17, 9), (.8, .17, 9), (.5, .22, 9)): c.dot(x, y, r, 0)
    c = cell('flower')  # twelve petals with a hole each on a stem (48)
    c.line([(.5, 0), (.5, .5)], 9)
    for i in range(12): t = PI * (i + .5) / 6 - PI / 2; c.line([(.5, .53), (.5 + .33 * math.cos(t), .53 + .33 * math.sin(t))], 6); c.dot(.5 + .36 * math.cos(t), .53 + .36 * math.sin(t), 11)
    c.dot(.5, .53, 13)
    for i in range(12): t = PI * (i + .5) / 6 - PI / 2; c.dot(.5 + .37 * math.cos(t), .53 + .37 * math.sin(t), 3.4, 0)
    c.dot(.5, .53, 4, 0)
    c = cell('pboard')  # cut board with hollow flanks and drilled rows (48)
    c.poly([(.02, 0), (.98, 0), (1, .06), (.97, .13), (.90, .15), (.80, .15), (.70, .24), (.62, .40), (.60, .58), (.68, .66), (.66, .78), (.58, .80), (.56, 1), (.44, 1), (.42, .80), (.34, .78), (.32, .66), (.40, .58), (.38, .40), (.30, .24), (.20, .15), (.10, .15), (.03, .13), (0, .06)])
    for x, y, q in ((.5, .70, 4), (.42, .68, 3), (.58, .68, 3), (.43, .30, 2.6), (.57, .30, 2.6), (.38, .20, 2.6), (.62, .20, 2.6), (.33, .10, 2.6), (.67, .10, 2.6), (.5, .10, 4), (.5, .22, 3), (.5, .44, 3)): c.dot(x, y, q, 0)
    c = cell('fin')  # corner board: post with a scroll towards the middle (48)
    c.line([(.05, 0), (.05, .96)], 6); c.poly([(0, .45), (.30, .42), (.55, .48), (.95, .44), (.98, .52), (.70, .60), (.42, .66), (.26, .80), (.16, .98), (0, 1)])
    for x, y, q in ((.16, .80, 4), (.20, .68, 4), (.34, .56, 4), (.60, .53, 3)): c.dot(x, y, q, 0)
    cell(None); a = im.resize((S, S), Image.LANCZOS); out = Image.new('RGBA', (S, S), (255, 255, 255, 0)); out.putalpha(a); return out


if __name__ == '__main__': draw().save(sys.argv[1])
