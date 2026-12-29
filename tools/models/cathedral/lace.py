"""Openwork of the cathedral as one picture with holes: crestings, wrought scrolls, cut crosses. Drawn by hand after photographs, white on transparent; the colour comes from the vertices.
python3 lace.py <out.png>    CELLS = place of every pattern (u0, v0, u1, v1), v upwards"""
import math, sys
S = 1024; PI = math.pi
BOX = {'crest': (0, 0, 512, 244), 'rail': (0, 256, 256, 512), 'grille': (256, 256, 512, 704), 'mesh': (520, 256, 776, 512), 'gablecrest': (520, 0, 1016, 216), 'gcross': (784, 256, 1016, 536), 'snow': (784, 544, 1016, 904), 'dormercrest': (0, 712, 496, 968), 'bracket': (520, 520, 776, 728), 'valance': (520, 736, 776, 806), 'fleur': (520, 816, 776, 984)}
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
            def poly(s, pts, v=255): g.polygon([P(*p) for p in pts], v)
            def spiral(s, x, y, r, a0, turn, t, r1=.12): s.line([(x + r * (1 - (1 - r1) * i / 30) * math.cos(a0 + turn * i / 30) / w, y + r * (1 - (1 - r1) * i / 30) * math.sin(a0 + turn * i / 30) / h) for i in range(31)], t)
        return C()
    c = cell('crest')  # rails, posts with small crosses, two rows of rings with a dot, slanting braces (47, 48)
    for y in (.04, .80): c.line([(0, y), (1, y)], 15)
    for x in (0, .5, 1): c.line([(x, 0), (x, .96)], 14); c.line([(x - .04, .89), (x + .04, .89)], 12)
    for i in range(8): x = (i + .5) / 8; y = .25 if i % 2 else .58; c.line([(i / 8, .05), ((i + 1) / 8, .78)], 8) if i % 2 == 0 else None; c.ring(x, y, 37, 15); c.dot(x, y, 15)
    c = cell('rail')
    for x, sx in ((.5, -1), (.5, 1)):
        for y, sy in ((.5, 1), (.5, -1)): c.spiral(x + sx * .24, y + sy * .24, 50, PI * (.5 if sx * sy > 0 else 1.5), sx * sy * 9, 9); c.spiral(x + sx * .13, y + sy * .10, 24, 0, sx * sy * 7, 8)
    c.ring(.5, .5, 22, 9); c.line([(0, 0), (0, 1)], 10); c.line([(1, 0), (1, 1)], 10); c.line([(.5, 0), (.5, .4)], 8); c.line([(.5, .6), (.5, 1)], 8)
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
    c.line([(.5, .1), (.5, .95)], 26); c.line([(.2, .66), (.8, .66)], 24)
    for x, y in ((.5, .95), (.2, .66), (.8, .66)): c.dot(x, y, 17)
    for i in range(4): t = PI / 4 + PI / 2 * i; c.poly([(.5, .66), (.5 + .20 * math.cos(t) - .04 * math.sin(t), .66 + .17 * math.sin(t) + .04 * math.cos(t)), (.5 + .27 * math.cos(t), .66 + .23 * math.sin(t)), (.5 + .20 * math.cos(t) + .04 * math.sin(t), .66 + .17 * math.sin(t) - .04 * math.cos(t))])
    c.dot(.5, .66, 9, 0)
    for s in (-1, 1): c.line([(.5, .34), (.5 + s * .2, .26), (.5 + s * .22, .12), (.5 + s * .4, .02)], 18); c.dot(.5 + s * .4, .055, 14); c.dot(.5 + s * .4, .055, 5, 0)
    c.line([(.3, .14), (.7, .14)], 12)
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
    cell(None); a = im.resize((S, S), Image.LANCZOS); out = Image.new('RGBA', (S, S), (255, 255, 255, 0)); out.putalpha(a); return out


if __name__ == '__main__': draw().save(sys.argv[1])
