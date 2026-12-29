"""
Builds "Plate 65", the lettering on the batteries and the license plate in the pictures of this site.

It is an original drawing, modeled on the way US license plate dies work:
one stroke weight, narrow bodies, flat terminals and softly struck corners.
The name is the character height, in millimeters, that the ranging papers use.

Usage:  pip install fonttools brotli shapely
        python tools/make-font.py assets/fonts/plate65.woff2
        python tools/make-font.py assets/fonts/plate65-narrow.woff2 0.74 95 "Plate 65 Narrow"
"""
import math
import sys

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import LineString, MultiPolygon, Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

UPM = 1000
H = 700          # cap height
S = int(sys.argv[3]) if len(sys.argv) > 3 else 122            # stroke weight
WIDTH = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0      # 1 is normal, less is narrower
FAMILY = sys.argv[4] if len(sys.argv) > 4 else "Plate 65"
Q = 24           # arc segments per quarter turn
CORNER = 13      # how far the die softens an outside corner


# ---------------------------------------------------------------- helpers

def fillet(points, radii, closed=False):
    """A polyline whose corners are replaced by circular arcs."""
    n = len(points)

    def half_angle(i):
        p, a, b = points[i], points[i - 1], points[(i + 1) % n]
        va = (a[0] - p[0], a[1] - p[1])
        vb = (b[0] - p[0], b[1] - p[1])
        la, lb = math.hypot(*va), math.hypot(*vb)
        va, vb = (va[0] / la, va[1] / la), (vb[0] / lb, vb[1] / lb)
        cos = max(-1, min(1, va[0] * vb[0] + va[1] * vb[1]))
        return va, vb, math.acos(cos) / 2

    # How much of each neighboring edge a corner uses up. Two corners that want
    # more than the edge between them share it in proportion.
    use = [0.0] * n
    for i in range(n):
        if radii[i] and (closed or 0 < i < n - 1):
            use[i] = radii[i] / math.tan(half_angle(i)[2])
    for i in range(n if closed else n - 1):
        j = (i + 1) % n
        edge = math.dist(points[i], points[j])
        if use[i] + use[j] > edge:
            f = edge / (use[i] + use[j])
            use[i] *= f
            use[j] *= f

    out = []
    for i, p in enumerate(points):
        if not use[i]:
            out.append(p)
            continue
        va, vb, half = half_angle(i)
        t = use[i]
        r = t * math.tan(half)
        bis = (va[0] + vb[0], va[1] + vb[1])
        lbis = math.hypot(*bis)
        d = r / math.sin(half)
        c = (p[0] + bis[0] / lbis * d, p[1] + bis[1] / lbis * d)
        s = (p[0] + va[0] * t, p[1] + va[1] * t)
        e = (p[0] + vb[0] * t, p[1] + vb[1] * t)
        a0 = math.atan2(s[1] - c[1], s[0] - c[0])
        a1 = math.atan2(e[1] - c[1], e[0] - c[0])
        da = (a1 - a0 + math.pi) % (2 * math.pi) - math.pi
        steps = max(2, int(abs(da) / (math.pi / 2) * Q))
        out += [(c[0] + r * math.cos(a0 + da * k / steps),
                 c[1] + r * math.sin(a0 + da * k / steps)) for k in range(steps + 1)]
    # Two arcs can meet at one point. A repeated point breaks the mitre joins, so drop it.
    clean = [out[0]]
    for q in out[1:]:
        if math.dist(q, clean[-1]) > 0.5:
            clean.append(q)
    if closed:
        while math.dist(clean[-1], clean[0]) <= 0.5:
            clean.pop()
        clean.append(clean[0])
    return clean


def bezier(p0, p1, p2, p3, n=40):
    pts = []
    for i in range(n + 1):
        t = i / n
        m = 1 - t
        pts.append(tuple(m**3 * a + 3 * m * m * t * b + 3 * m * t * t * c + t**3 * d
                         for a, b, c, d in zip(p0, p1, p2, p3)))
    return pts


def stroke(points, w=S):
    return LineString(points).buffer(w / 2, cap_style="flat", join_style="mitre", mitre_limit=3)


def ring(points, w=S):
    p = Polygon(points)
    return p.buffer(w / 2, join_style="mitre", mitre_limit=3).difference(
        p.buffer(-w / 2, join_style="mitre", mitre_limit=3))


def k():
    """Diagonals thin out a little in the narrow cut."""
    return .34 + .66 * WIDTH if WIDTH < 1 else 1


def poly(*pts):
    return Polygon(pts)


def leg(x0, y0, x1, y1, w):
    """A diagonal whose ends are cut flat, w wide measured horizontally."""
    return poly((x0 - w / 2, y0), (x0 + w / 2, y0), (x1 + w / 2, y1), (x1 - w / 2, y1))


def soften(shape):
    r = CORNER
    shape = shape.buffer(-r, quad_segs=10).buffer(2 * r, quad_segs=10).buffer(-r, quad_segs=10)
    return shape.simplify(0.18)


# ------------------------------------------------------------- the glyphs

h = S / 2
B, T = h, H - h            # skeleton bottom and top
M = H / 2                  # skeleton middle


def rect(x0, y0, x1, y1):
    return box(x0, y0, x1, y1)


def bowl(l, r, b, t, rad=None):
    rad = rad or min(r - l, t - b) / 2
    return ring(fillet([(l, b), (l, t), (r, t), (r, b)], [rad] * 4, True))


def glyph_O(w=404):
    l, r = h, w - h
    return bowl(l, r, B, T, (r - l) / 2), w


def glyph_C(w=396, end=212):
    l, r = h, w - h
    rad = (r - l) / 2
    return stroke(fillet([(r, H - end), (r, T), (l, T), (l, B), (r, B), (r, end)],
                         [0, rad, rad, rad, rad, 0])), w


def glyph_G(w=402):
    l, r = h, w - h
    rad = (r - l) / 2
    g = stroke(fillet([(r, H - 208), (r, T), (l, T), (l, B), (r, B), (r, 352)],
                      [0, rad, rad, rad, rad, 0]))
    return unary_union([g, rect(w * .5, 352 - S * .94, w, 352)]), w


def glyph_D(w=402):
    l, r = h, w - h
    rad = (r - l) * .56
    return ring(fillet([(l, B), (l, T), (r, T), (r, B)], [0, 0, rad, rad], True)), w


def glyph_B(w=400):
    l, r, m = h, w - h, 366
    top = ring(fillet([(l, m), (l, T), (r - 14, T), (r - 14, m)], [0, 0, (T - m) / 2, (T - m) / 2], True))
    low = ring(fillet([(l, B), (l, m), (r, m), (r, B)], [0, 0, (m - B) / 2, (m - B) / 2], True))
    return unary_union([top, low]), w


def glyph_P(w=392):
    l, r, m = h, w - h, 318
    rad = (T - m) / 2
    return unary_union([ring(fillet([(l, m), (l, T), (r, T), (r, m)], [0, 0, rad, rad], True)),
                        rect(0, 0, S, H)]), w


def glyph_R(w=404):
    l, r, m = h, w - 6 - h, 336
    rad = (T - m) / 2
    b = ring(fillet([(l, m), (l, T), (r, T), (r, m)], [0, 0, rad, rad], True))
    return unary_union([b, rect(0, 0, S, H), leg(w - 70 * k(), 0, w * .525, m, 138 * k())]), w


def glyph_S(w=392):
    l, r = h, w - h
    rad = (r - l) / 2
    top = fillet([(r, H - 206), (r, T), (l, T), (l, T - rad - 14)], [0, rad, rad, 0])
    low = fillet([(r, B + rad + 14), (r, B), (l, B), (l, 206)], [0, rad, rad, 0])
    y0, y1 = top[-1][1], low[0][1]
    mid = bezier((l, y0), (l, y0 - 128), (r, y1 + 128), (r, y1))
    return stroke(top + mid[1:-1] + low), w


def glyph_A(w=460):
    d = 130 * k()
    c = w / 2
    a = unary_union([leg(d / 2, 0, c, H, d), leg(w - d / 2, 0, c, H, d)])
    return unary_union([a, rect(w * .187, 118, w * .813, 118 + S * .82)]), w


def glyph_V(w=440):
    d = 134 * k()
    return unary_union([leg(w / 2, 0, d / 2, H, d), leg(w / 2, 0, w - d / 2, H, d)]), w


def glyph_W(w=640):
    d = 124 * k()
    a = [d / 2, w * .295, w / 2, w * .705, w - d / 2]
    return unary_union([leg(a[1], 0, a[0], H, d), leg(a[1], 0, a[2], H, d * .9),
                        leg(a[3], 0, a[2], H, d * .9), leg(a[3], 0, a[4], H, d)]), w


def glyph_M(w=520):
    d = 128 * k()
    v = unary_union([leg(w / 2, 168, S * .56, H, d), leg(w / 2, 168, w - S * .56, H, d)])
    return unary_union([rect(0, 0, S * .97, H), rect(w - S * .97, 0, w, H), v]), w


def glyph_N(w=430):
    d = 140 * k()
    return unary_union([rect(0, 0, S * .97, H), rect(w - S * .97, 0, w, H),
                        leg(w - d / 2, 0, d / 2, H, d)]), w


def glyph_K(w=420):
    a = leg(w * .286, 226, w - 72 * k(), H, 144 * k())
    b = leg(w - 72 * k(), 0, w * .467, 420, 144 * k())
    return unary_union([rect(0, 0, S, H), a.intersection(rect(S * .6, 0, w, H)), b]), w


def glyph_X(w=428):
    d = 142 * k()
    return unary_union([leg(d / 2, 0, w - d / 2, H, d), leg(w - d / 2, 0, d / 2, H, d)]), w


def glyph_Y(w=432):
    d = 128 * k()
    m = 286
    c = w / 2
    return unary_union([leg(c, m, d / 2, H, d), leg(c, m, w - d / 2, H, d), rect(c - d / 2, 0, c + d / 2, m)]), w


def glyph_Z(w=384):
    d = 152 * k()
    return unary_union([rect(8, H - S * .94, w - 4, H), rect(0, 0, w, S * .94),
                        leg(d / 2, S * .5, w - 4 - d / 2, H - S * .5, d)]), w


def glyph_E(w=352):
    a = S * .94
    return unary_union([rect(0, 0, S, H), rect(0, H - a, w, H), rect(0, 0, w, a),
                        rect(0, 356 - a / 2, w - 34, 356 + a / 2)]), w


def glyph_F(w=344):
    a = S * .94
    return unary_union([rect(0, 0, S, H), rect(0, H - a, w, H), rect(0, 330 - a / 2, w - 30, 330 + a / 2)]), w


def glyph_H(w=420):
    a = S * .94
    return unary_union([rect(0, 0, S, H), rect(w - S, 0, w, H), rect(0, 356 - a / 2, w, 356 + a / 2)]), w


def glyph_I(w=0):
    return rect(0, 0, S, H), S


def glyph_J(w=364):
    l, r = h, w - h
    rad = (r - l) / 2
    return stroke(fillet([(r, H), (r, B), (l, B), (l, 214)], [0, rad, rad, 0])), w


def glyph_L(w=334):
    return unary_union([rect(0, 0, S, H), rect(0, 0, w, S * .94)]), w


def glyph_Q(w=404):
    g, _ = glyph_O(w)
    return unary_union([g, leg(w - 14, -46, w - 100, 128, 126)]), w


def glyph_T(w=392):
    return unary_union([rect(0, H - S * .94, w, H), rect(w / 2 - h, 0, w / 2 + h, H)]), w


def glyph_U(w=410):
    l, r = h, w - h
    rad = (r - l) / 2
    return stroke(fillet([(l, H), (l, B), (r, B), (r, H)], [0, rad, rad, 0])), w


# digits --------------------------------------------------------------

def glyph_1(w=232):
    return unary_union([rect(w - S, 0, w, H),
                        poly((0, 560), (0, 446), (w - S + 10, 540), (w - S + 10, H), (w - S - 6, H))]), w


def glyph_2(w=388):
    l, r = h, w - h
    rad = (r - l) / 2
    top = stroke(fillet([(l, 486), (l, T), (r, T), (r, 440)], [0, rad, rad, 0]))
    spine = stroke(bezier((r, 446), (r, 300), (96, 210), (72, S * .5)))
    return unary_union([top, spine.intersection(rect(0, 0, w, H)), rect(0, 0, w, S * .94)]), w


def glyph_3(w=390):
    l, r, m = h, w - h, 366
    ra, rb = 127, 133
    a = stroke(fillet([(l, H - 186), (l, T), (r - 12, T), (r - 12, m), (w * .436, m)], [0, ra, ra, ra, 0]))
    b = stroke(fillet([(w * .436, m), (r, m), (r, B), (l, B), (l, 200)], [0, rb, rb, rb, 0]))
    return unary_union([a, b]), w


def glyph_4(w=416):
    a = S * .94
    y = 142
    return unary_union([rect(w - 74 - S, 0, w - 74, H), rect(0, y, w, y + a),
                        leg(74, y + a * .4, w - 74 - S * .56, H, 148)]).intersection(rect(0, 0, w, H)), w


def glyph_5(w=388):
    l, r, m = h, w - h, 430
    a = stroke([(w - 18, T), (l + 6, T), (l - 2, m - 26)])
    b = stroke(fillet([(l - 6, m - 34), (l + 34, m), (r, m), (r, B), (l, B), (l, 196)],
                      [0, 30, (r - l) / 2, (r - l) / 2, (r - l) / 2, 0]))
    return unary_union([a, b]), w


def glyph_6(w=394):
    l, r, m = h, w - h, 404
    rad = (r - l) / 2
    a = stroke(fillet([(r - 4, H - 178), (r - 4, T), (l, T), (l, 240)], [0, rad, rad, 0]))
    return unary_union([a, bowl(l, r, B, m, rad)]), w


def glyph_7(w=378):
    d = 138 * k()
    return unary_union([rect(0, H - S * .94, w, H), leg(118, 0, w - d / 2 - 3, H - S * .4, d)]), w


def glyph_8(w=396):
    l, r, m = h, w - h, 368
    return unary_union([bowl(l + 12, r - 12, m, T, (T - m) / 2), bowl(l, r, B, m, (m - B) / 2)]), w


def glyph_9(w=394):
    from shapely.affinity import rotate
    g, w = glyph_6(w)
    return rotate(g, 180, origin=(w / 2, H / 2)), w


# punctuation ---------------------------------------------------------

D = S * 1.02


def g_period():
    return rect(0, 0, D, D), D


def g_comma():
    return unary_union([rect(0, 0, D, D), poly((D * .32, 8), (D, 8), (D * .55, -104), (0, -104))]), D


def g_colon():
    return unary_union([rect(0, 60, D, 60 + D), rect(0, 392, D, 392 + D)]), D


def g_hyphen():
    return rect(0, 300, 236, 300 + S * .9), 236


def g_endash():
    return rect(0, 300, 380, 300 + S * .9), 380


def g_emdash():
    return rect(0, 300, 640, 300 + S * .9), 640


def g_quote():
    return poly((0, H), (D, H), (D * .82, 452), (D * .22, 452)), D


def g_quotedbl():
    a, w = g_quote()
    from shapely.affinity import translate
    return unary_union([a, translate(a, w + 52)]), 2 * w + 52


def g_exclam():
    return unary_union([rect(0, 0, D, D), poly((0, H), (D, H), (D * .86, 206), (D * .14, 206))]), D


def g_question(w=376):
    l, r = h, w - h
    rad = (r - l) / 2
    c = w / 2 - 6
    top = stroke(fillet([(l, 488), (l, T), (r, T), (r, 420)], [0, rad, rad, 0]))
    hook = stroke(bezier((r, 426), (r, 330), (c, 352), (c, 206)))
    return unary_union([top, hook, rect(c - D / 2, 0, c + D / 2, D)]), w


def g_slash(w=360):
    return leg(60, -40, w - 60, H + 40, 116), w


def g_plus(w=390):
    y = 350
    return unary_union([rect(0, y - S * .46, w, y + S * .46), rect(w / 2 - S * .46, y - w / 2, w / 2 + S * .46, y + w / 2)]), w


def g_equal(w=380):
    return unary_union([rect(0, 218, w, 218 + S * .84), rect(0, 398, w, 398 + S * .84)]), w


def g_percent(w=640):
    t = S * .78
    def o(x, y, ww=236, hh=330):
        rr = (ww - t) / 2
        return ring(fillet([(x + t/2, y + t/2), (x + t/2, y + hh - t/2), (x + ww - t/2, y + hh - t/2), (x + ww - t/2, y + t/2)], [rr]*4, True), t)
    return unary_union([o(0, H - 330), o(w - 236, 0), leg(w * .27, 0, w * .73, H, 104)]), w


def g_ampersand(w=486):
    m = 392
    top = bowl(h + 36, 306 - 0, m, T, 108)
    low = stroke(fillet([(w - 62, 300), (w - 78, B), (h, B), (h, m - 16), (190, m)], [0, 168, 168, 120, 0]))
    diag = leg(w - 66, 0, 132, m + 40, 146)
    return unary_union([top, low, diag]), w


def g_parenleft(w=226):
    return stroke(bezier((w - h, H + 46), (h - 18, 520), (h - 18, 180), (w - h, -46))), w


def g_parenright(w=226):
    from shapely.affinity import scale
    g, _ = g_parenleft(w)
    return scale(g, -1, 1, origin=(w / 2, 0)), w


def g_middot():
    return rect(0, 300, D, 300 + D), D


def g_multiply(w=350):
    from shapely.affinity import rotate
    g, _ = g_plus(w)
    return rotate(g, 45, origin=(w / 2, 350)), w


def g_arrow(w=560):
    y = 350
    a = S * .9
    head = unary_union([stroke([(w - 262, y + 208), (w - 62, y), (w - 262, y - 208)], a)])
    return unary_union([rect(0, y - a / 2, w - 90, y + a / 2), head]), w


def g_numbersign(w=470):
    a = S * .72
    return unary_union([leg(140, 40, 186, H - 40, a), leg(300, 40, 346, H - 40, a),
                        rect(20, 214, w - 30, 214 + a), rect(40, 408, w - 10, 408 + a)]), w


FLAT, ROUND, SLANT = 48, 38, 14
GLYPHS = {}


def add(name, codes, fn, lsb, rsb):
    GLYPHS[name] = (codes, fn, lsb, rsb)


for ch, l, r in [
    ("A", SLANT, SLANT), ("B", FLAT, ROUND), ("C", ROUND, 30), ("D", FLAT, ROUND), ("E", FLAT, 26),
    ("F", FLAT, 18), ("G", ROUND, 44), ("H", FLAT, FLAT), ("I", FLAT, FLAT), ("J", 24, FLAT),
    ("K", FLAT, 10), ("L", FLAT, 16), ("M", FLAT, FLAT), ("N", FLAT, FLAT), ("O", ROUND, ROUND),
    ("P", FLAT, 24), ("Q", ROUND, ROUND), ("R", FLAT, 18), ("S", 30, 30), ("T", 16, 16),
    ("U", 46, 46), ("V", SLANT, SLANT), ("W", 16, 16), ("X", 12, 12), ("Y", 10, 10), ("Z", 24, 24),
]:
    add(ch, [ord(ch), ord(ch.lower())], globals()["glyph_" + ch], l, r)

DIGIT_NAMES = "zero one two three four five six seven eight nine".split()
for i, n in enumerate(DIGIT_NAMES):
    fn = (lambda w=396: glyph_O(w)) if i == 0 else globals()[f"glyph_{i}"]
    add(n, [0x30 + i], fn, 34, 34 if i != 1 else 46)

for name, codes, fn in [
    ("period", [0x2E], g_period), ("comma", [0x2C], g_comma), ("colon", [0x3A], g_colon),
    ("hyphen", [0x2D, 0x2011], g_hyphen), ("endash", [0x2013], g_endash), ("emdash", [0x2014], g_emdash),
    ("quotesingle", [0x27, 0x2019, 0x2018], g_quote), ("quotedbl", [0x22, 0x201C, 0x201D], g_quotedbl),
    ("exclam", [0x21], g_exclam), ("question", [0x3F], g_question), ("slash", [0x2F], g_slash),
    ("plus", [0x2B], g_plus), ("equal", [0x3D], g_equal), ("percent", [0x25], g_percent),
    ("ampersand", [0x26], g_ampersand), ("parenleft", [0x28], g_parenleft), ("parenright", [0x29], g_parenright),
    ("periodcentered", [0xB7, 0x2022], g_middot), ("multiply", [0xD7], g_multiply),
    ("arrowright", [0x2192], g_arrow), ("numbersign", [0x23], g_numbersign),
]:
    add(name, codes, fn, 34, 34)

KERN = {
    "A": {"T": -46, "V": -40, "W": -28, "Y": -52, "O": -10, "C": -10, "G": -10, "Q": -10, "U": -6},
    "L": {"T": -58, "V": -52, "W": -36, "Y": -64, "O": -12, "C": -12, "G": -12, "U": -6},
    "T": {"A": -46, "O": -14, "C": -14, "G": -14, "J": -44, "period": -56, "comma": -56, "hyphen": -34},
    "V": {"A": -40, "O": -12, "C": -12, "G": -12, "J": -32, "period": -56, "comma": -56},
    "W": {"A": -28, "O": -8, "J": -20, "period": -36, "comma": -36},
    "Y": {"A": -52, "O": -24, "C": -24, "G": -24, "S": -12, "J": -44, "period": -64, "comma": -64},
    "P": {"A": -40, "J": -46, "period": -74, "comma": -74},
    "F": {"A": -34, "J": -46, "period": -66, "comma": -66},
    "R": {"T": -12, "V": -14, "Y": -18},
    "K": {"O": -20, "C": -20, "G": -20},
    "O": {"A": -10, "V": -12, "Y": -24, "X": -14, "T": -14},
    "D": {"A": -10, "V": -10, "Y": -20, "X": -12, "T": -10},
    "one": {"one": -8},
}


def main(out):
    names = [".notdef", "space"] + list(GLYPHS)
    cmap, glyphs, metrics = {0x20: "space", 0xA0: "space"}, {}, {}

    def draw(shape):
        pen = TTGlyphPen(None)
        if shape is not None:
            polys = shape.geoms if isinstance(shape, MultiPolygon) else [shape]
            for p in polys:
                p = orient(p, sign=-1)                 # TrueType: outer contours run clockwise
                for r in [p.exterior, *p.interiors]:
                    pts = [(round(x), round(y)) for x, y in r.coords[:-1]]
                    pts = [q for i, q in enumerate(pts) if q != pts[i - 1]]
                    pen.moveTo(pts[0])
                    for q in pts[1:]:
                        pen.lineTo(q)
                    pen.closePath()
        return pen.glyph()

    from shapely.affinity import translate
    glyphs[".notdef"] = draw(ring([(60, 60), (60, 640), (340, 640), (340, 60)], 40))
    metrics[".notdef"] = (400, 40)
    glyphs["space"] = draw(None)
    metrics["space"] = (round(214 * WIDTH), 0)
    for name, (codes, fn, l, r) in GLYPHS.items():
        d = getattr(fn, "__defaults__", None)
        shape, w = fn(d[0] * WIDTH) if d else fn()
        l, r = l * (.35 + .65 * WIDTH), r * (.35 + .65 * WIDTH)
        shape = soften(translate(shape, l))
        glyphs[name] = draw(shape)
        metrics[name] = (round(w + l + r), round(shape.bounds[0]))
        for c in codes:
            cmap[c] = name

    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(names)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=820, descent=-180)
    fb.setupNameTable({"familyName": FAMILY, "styleName": "Regular",
                       "uniqueFontIdentifier": FAMILY.replace(" ", "") + "-1.0", "fullName": FAMILY,
                       "psName": FAMILY.replace(" ", ""), "version": "Version 1.000",
                       "designer": "Drawn for manognya86.github.io/Portfolio"})
    fb.setupOS2(sTypoAscender=820, sTypoDescender=-180, sTypoLineGap=0, usWinAscent=860, usWinDescent=200,
                sCapHeight=H, sxHeight=H, usWeightClass=700)
    fb.setupPost()
    lines = [f"  pos {a} {b} {v};" for a, d in KERN.items() for b, v in d.items()]
    addOpenTypeFeaturesFromString(fb.font, "feature kern {\n" + "\n".join(lines) + "\n} kern;")
    fb.save(out.rsplit(".", 1)[0] + ".ttf")
    fb.font.flavor = "woff2"
    fb.save(out)
    print("glyphs", len(names), "->", out)


if __name__ == "__main__":
    main(sys.argv[1])
