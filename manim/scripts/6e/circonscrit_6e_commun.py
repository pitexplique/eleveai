# circonscrit_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, les 3 micros CERCLE CIRCONSCRIT (03/12/2026) :
# circonscrit_concourantes (CC1), circonscrit_construire (CC2), circonscrit_defi (CC3, ceinture bleue).
# Paysage Manim ; le short est un dessin animé Ti Margo (prototypes/ti-margo/films/6e-circonscrit*.js).
# Base : mediatrice_6e_commun.py (lot 2 relu en HD : médiatrice, arcs de compas, angle droit, choixn,
# titre_haut) et cercle_6e_commun.py (compas qui tourne, centre, bord), IMPORTÉS sans les modifier.
# Ici : les personnages-métiers du lot (Nina, Gabin, Romane), le centre de trois points, la médiatrice
# prolongée jusqu'au croisement, les tentes, le mât, les rosiers, le puits, les maisons.
# Voix : manim/voix/6e-circonscrit-<ep>.json (validées par Frédéric le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py circonscrit:<ep> (⛔ jamais sans argument)
#   → manim/scripts/6e/circonscrit_<ep>_marques.json.
# Code couleur de la série : le TRIANGLE jaune ; les médiatrices rose ([AB]), violette ([BC]) et bleue ([AC]) ;
# le centre O blanc (point commun) ; les rayons et leurs codages verts ; le cercle circonscrit ORANGE (comme
# le cercle du lot 1) ; ce qui est FAUX en rouge.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F401,F403
from mediatrice_6e_commun import PaysageMediatrice6e, _n, _u  # noqa: E402,F401

MED2_C, MED3_C = "#c084fc", "#38bdf8"   # les médiatrices de [BC] (violette) et de [AC] (bleue)
TRI_C = SEG_C                           # le triangle, jaune
CERC_C = BORD_C                         # le cercle circonscrit, orange
RAY_C = MIL_C                           # les rayons OA, OB, OC, verts


# ── les personnages-métiers du lot 3 (cercle circonscrit) ─────────────────────────────────────

def nina(s=1.0):
    """Nina, animatrice de colonie : t-shirt orange, casquette verte, sifflet au cou."""
    p = personne(peau="#e0ac69", tenue="#f97316", cheveux="#422006", longs=True, s=s)
    p.add(casquette(p, "#16a34a"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Line(c + DOWN * r * 1.05 + LEFT * r * 0.35, c + DOWN * r * 1.9, stroke_color="#e2e8f0", stroke_width=2),
          Line(c + DOWN * r * 1.05 + RIGHT * r * 0.35, c + DOWN * r * 1.9, stroke_color="#e2e8f0", stroke_width=2),
          RoundedRectangle(width=r * 0.5, height=r * 0.26, corner_radius=r * 0.08, fill_color="#94a3b8",
                           fill_opacity=1, stroke_width=0).move_to(c + DOWN * r * 1.95))
    return p


def gabin(s=1.0):
    """Gabin, paysagiste : tenue vert foncé, casquette beige."""
    p = personne(peau="#f1c27d", tenue="#166534", cheveux="#78350f", s=s)
    p.add(casquette(p, "#d6d3d1"))
    return p


def romane(s=1.0):
    """Romane, puisatière : combinaison bleue, casque jaune avec lampe frontale."""
    p = personne(peau="#8d5524", tenue="#1d4ed8", cheveux="#111827", longs=True, s=s)
    p.add(casquette(p, "#facc15"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Circle(radius=r * 0.2, fill_color="#fef9c3", fill_opacity=1, stroke_color="#a16207", stroke_width=2)
          .move_to(c + UP * r * 0.78))
    return p


# ── la géométrie ────────────────────────────────────────────────────────────────────────────

def centre_3(a, b, c):
    """Le point à égale distance de a, b, c (le croisement des médiatrices)."""
    ax, ay, bx, by, cx, cy = a[0], a[1], b[0], b[1], c[0], c[1]
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return np.array([ux, uy, 0.0])


def med_par(o, p, q, au_dela=1.0, en_deca=1.0, couleur=MED_C, sw=6):
    """La médiatrice de [pq], qui passe par o : du côté du milieu prolongée de au_dela, de l'autre de en_deca."""
    o, p, q = (np.array(x, dtype=float) for x in (o, p, q))
    m = (p + q) / 2
    u = _n(p, q)
    if np.dot(m - o, u) < 0:
        u = -u
    if np.linalg.norm(m - o) < 1e-6:
        return Line(m - u * en_deca, m + u * au_dela, stroke_color=couleur, stroke_width=sw)
    return Line(o - u * en_deca, m + u * au_dela, stroke_color=couleur, stroke_width=sw)


def sur_cercle(o, r, deg):
    """Le point du cercle de centre o et de rayon r, à l'angle deg (degrés)."""
    a = np.radians(deg)
    return np.array(o, dtype=float) + r * np.array([np.cos(a), np.sin(a), 0.0])


def pointille(p, q, couleur=RAY_C, sw=5):
    return DashedLine(np.array(p, dtype=float), np.array(q, dtype=float), color=couleur, stroke_width=sw,
                      dash_length=0.14)


def triangle(a, b, c, couleur=TRI_C, sw=5):
    return Polygon(a, b, c, stroke_color=couleur, stroke_width=sw, fill_opacity=0)


def tri_nomme(a, b, c, sa=DL, sb=DR, sc=UP, fs=32, couleur=TRI_C, sw=5, noms="ABC"):
    """Le triangle et ses trois sommets nommés (croix + lettre)."""
    return VGroup(triangle(a, b, c, couleur, sw), point(a, noms[0], sa, fs), point(b, noms[1], sb, fs),
                  point(c, noms[2], sc, fs))


def centre_o(o, sens=RIGHT, fs=34, nom="O"):
    """Le point commun O : un gros point blanc et sa lettre."""
    d = Dot(o, radius=0.1, color=WHITE)
    t = hors_audit(Text(nom, font_size=fs, color=WHITE, weight=BOLD)).next_to(d, sens, buff=0.12)
    return VGroup(d, t)


def etiquette_cote(s, a, b, fs=26, couleur=RAY_C, cote=1, ecart=0.16, pos=0.5):
    """(relecture HD 03/12) Une étiquette À CÔTÉ du segment [ab], jamais dessus : etiquette_seg ne décale que de la
    demi-HAUTEUR du texte, si bien que sur un segment oblique le coin de l'étiquette (texte large) retombait sur le
    trait. Ici on décale de la demi-largeur de la boîte PROJETÉE sur la normale, plus `ecart` (cote = +1 à gauche
    du sens a → b) ; pos = l'endroit du segment (0,5 = le milieu)."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = (b - a) / max(np.linalg.norm(b - a), 1e-6)
    n = np.array([-u[1], u[0], 0]) * cote
    e = etiquette_seg(s, a, b, fs, couleur, cote, 0.0)
    demi = (e.width * abs(n[0]) + e.height * abs(n[1])) / 2
    return e.move_to(a + (b - a) * pos + n * (demi + ecart))


# ── les décors ──────────────────────────────────────────────────────────────────────────────

def tente(s=1.0, toile="#f97316", ombre="#c2410c"):
    """Une tente canadienne vue de face : le bas au milieu en ORIGIN."""
    t = Polygon(P(-0.5 * s, 0), P(0.5 * s, 0), P(0, 0.62 * s), fill_color=toile, fill_opacity=1,
                stroke_color=ombre, stroke_width=3)
    porte = Polygon(P(-0.14 * s, 0), P(0.14 * s, 0), P(0, 0.36 * s), fill_color=ombre, fill_opacity=1, stroke_width=0)
    return VGroup(t, porte)


def mat_drapeau(s=1.0, drap="#ef4444"):
    """Un mât et son drapeau : le pied en ORIGIN."""
    m = Line(P(0, 0), P(0, 1.3 * s), stroke_color="#e2e8f0", stroke_width=5)
    d = Polygon(P(0, 1.3 * s), P(0.55 * s, 1.15 * s), P(0, 1.0 * s), fill_color=drap, fill_opacity=1, stroke_width=0)
    return VGroup(m, d)


def rosier(s=1.0, fleur="#f43f5e"):
    """Un rosier vu de dessus : une touffe verte, trois roses ; le centre en ORIGIN."""
    g = VGroup(*[Circle(radius=0.2 * s, fill_color="#15803d", fill_opacity=1, stroke_color="#14532d", stroke_width=2)
                 .move_to(P(dx * s, dy * s)) for dx, dy in ((-0.13, 0), (0.13, 0), (0, 0.13), (0, -0.12))])
    g.add(*[Circle(radius=0.08 * s, fill_color=fleur, fill_opacity=1, stroke_width=0).move_to(P(dx * s, dy * s))
            for dx, dy in ((-0.1, 0.05), (0.12, -0.04), (0.02, 0.16))])
    return g


def puits(s=1.0):
    """Un puits vu de face : la margelle en pierre, le toit ; le bas au milieu en ORIGIN."""
    m = Rectangle(width=0.7 * s, height=0.36 * s, fill_color="#a8a29e", fill_opacity=1, stroke_color="#57534e",
                  stroke_width=2).move_to(P(0, 0.18 * s))
    pierres = VGroup(*[Line(P(-0.35 * s, y * s), P(0.35 * s, y * s), stroke_color="#57534e", stroke_width=2)
                       for y in (0.12, 0.24)])
    poteaux = VGroup(*[Line(P(x * s, 0.36 * s), P(x * s, 0.8 * s), stroke_color="#78350f", stroke_width=4)
                       for x in (-0.3, 0.3)])
    toit = Polygon(P(-0.44 * s, 0.78 * s), P(0.44 * s, 0.78 * s), P(0, 1.02 * s), fill_color="#b91c1c",
                   fill_opacity=1, stroke_width=0)
    seau = Rectangle(width=0.14 * s, height=0.12 * s, fill_color="#64748b", fill_opacity=1, stroke_width=0) \
        .move_to(P(0, 0.56 * s))
    corde = Line(P(0, 0.62 * s), P(0, 0.78 * s), stroke_color="#fde68a", stroke_width=2)
    return VGroup(m, pierres, poteaux, toit, corde, seau)


def _base_ligne(t):
    """Ligne de base d'une ligne de texte (Text, ou VGroup de Text pour une ligne coupée) : le bas de la
    première lettre sans jambage. (04/12) Avec une ligature (« fi » de « figure », « ffi » de « suffit »), le nombre
    de glyphes diffère du nombre de lettres : on lit quand même la première lettre sans jambage placée AVANT tout
    « f » (jusque-là les indices concordent) ; avant, la ligne entière était sautée et retombait sur le bas de sa boîte."""
    parts = [t] if isinstance(t, Text) else [m for m in t.submobjects if isinstance(m, Text)]
    for p in parts:
        lettres = [c for c in getattr(p, "text", "") if not c.isspace()]
        ligature = len(lettres) != len(p.submobjects)
        for m, c in zip(p.submobjects, lettres):
            if ligature and c == "f":
                break   # (04/12) ligature « fi », « ffi », « fl » : glyphes et lettres ne concordent plus après le « f »
            if c not in "gjpqyçQ,;()[]/|'’":
                return m.get_bottom()[1]
    return t.get_bottom()[1]


def regulariser_lignes(g):
    """(03/12, relecture HD du lot 3) Lignes d'une phrase posées par boîtes : une ligne à jambage écartait la
    suivante (« O est à égale distance des » / « trois sommets : » / « OC = OA, 5 m. »). On les repose sur
    leur LIGNE DE BASE, avec un pas régulier (celui de deux lignes à jambages), le haut du bloc ne bouge pas."""
    lignes = list(g.submobjects)
    if len(lignes) < 2:
        return g
    haut = g.get_top()[1]
    bases = [_base_ligne(l) for l in lignes]
    t0 = lignes[0] if isinstance(lignes[0], Text) else next(m for m in lignes[0].submobjects if isinstance(m, Text))
    fs = t0.font_size   # taille réelle (après mise à l'échelle) ; pas d'une phrase en 34 à buff 0,16
    pas = (Text("dp", font_size=34).height + 0.16) * fs / 34
    for i, l in enumerate(lignes):
        l.shift(UP * (bases[0] - i * pas - bases[i]))
    g.shift(UP * (haut - g.get_top()[1]))
    return g


class PaysageCirconscrit6e(PaysageMediatrice6e):
    """La base des 3 paysages cercle circonscrit : celle de la médiatrice 6e (question au fil des lignes,
    Ti-Margo évitée, choixn, titre_haut, fin du 26/11, CHAP par dry run), ceinture verte (bleue pour le défi)."""
    ceinture = "verte"

    def _disposer_q(self, question, choix, phrase):
        """La phrase de réponse reposée sur ses lignes de base (interligne régulier, relecture HD du 03/12)."""
        r = super()._disposer_q(question, choix, phrase)
        regulariser_lignes(r[5])
        return r

    def col(self, mob, y, xl=None):
        """(03/12, relecture -ql) col() RÉTRÉCIT en silence un texte qui dépasse x = 6,7 : on le signale
        au dry run (« SERRE »), pour couper la ligne ou décaler la colonne au lieu de l'écrire en petit."""
        xl_ = self.XL if xl is None else xl
        largeur = mob.width
        if xl_ + largeur > 6.45:
            t = self.renderer.time
            print(f"SERRE {int(t // 60):02d}:{t % 60:04.1f} droite {xl_ + largeur:.2f}", flush=True)
        return super().col(mob, y, xl)

    def trois_med(self, a, b, c, o, au=0.5, en=0.6, sw=6):
        """Les trois médiatrices, chacune prolongée au-delà de O et de son milieu."""
        return VGroup(med_par(o, a, b, au, en, MED_C, sw), med_par(o, b, c, au, en, MED2_C, sw),
                      med_par(o, a, c, au, en, MED3_C, sw))
