# symetrie_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, les 6 micros SYMÉTRIE AXIALE (03/12/2026) :
# sym_reconnaitre (S1), sym_axe (S2), sym_point (S3), sym_figure (S4), sym_propriete (S5),
# sym_defi (S6, ceinture bleue). Paysage Manim ; le short est un dessin animé Ti Margo
# (prototypes/ti-margo/films/6e-symetrie*.js).
# Base : mediatrice_6e_commun.py (lot 2 relu en HD : choixn, titre_haut, équerre, règle, angle droit, codage
# des moitiés) et le PLIAGE le long d'un axe quelconque de bissectrice_6e_commun.py, IMPORTÉS sans les modifier.
# Ici : les personnages-métiers du lot (Iris, Jules, Timéo, Lison, Oscar, Mila), l'axe, l'image d'un point
# (construction : perpendiculaire, même distance), l'image d'une figure, le quadrillage, les décors.
# Voix : manim/voix/6e-symetrie-<ep>.json (validées par Frédéric le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:<ep> (⛔ jamais sans argument)
#   → manim/scripts/6e/symetrie_<ep>_marques.json.
# Code couleur de la série : la FIGURE de départ BLEUE, son IMAGE ORANGE, l'AXE rose (comme la médiatrice :
# l'axe est la médiatrice de [AA']), la perpendiculaire de construction en pointillé blanc, le codage des
# distances égales en vert, une construction FAUSSE en rouge. La voix dit « A prime », l'écran écrit A'.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F401,F403
from mediatrice_6e_commun import PaysageMediatrice6e, _u, _n  # noqa: E402,F401
from bissectrice_6e_commun import plier as plier_axe  # noqa: E402,F401

FIG_C = "#60a5fa"     # la figure de départ, bleue
IMG_C = "#fb923c"     # son image, orange
AXE_C = "#f472b6"     # l'axe de symétrie, rose
PERP_C = "#e2e8f0"    # la perpendiculaire de construction (pointillé)
EGAL_C = "#4ade80"    # les distances égales, vert
FAUX_S = "#f87171"    # une construction fausse, rouge
GRILLE_C = "#334155"  # le quadrillage


# ── les personnages-métiers du lot 3 (symétrie) ──────────────────────────────────────────────

def iris(s=1.0):
    """Iris, graphiste : pull violet, lunettes, stylet."""
    p = personne(peau="#f1c27d", tenue="#7c3aed", cheveux="#1f2937", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    for dx in (-0.42, 0.42):
        p.add(Circle(radius=r * 0.26, stroke_color="#111827", stroke_width=3).move_to(c + RIGHT * r * dx + DOWN * r * 0.05))
    p.add(Line(c + LEFT * r * 0.16 + DOWN * r * 0.05, c + RIGHT * r * 0.16 + DOWN * r * 0.05, stroke_color="#111827",
               stroke_width=3))
    return p


def jules(s=1.0):
    """Jules, vitrailliste : tablier de cuir brun, bandeau bleu."""
    p = personne(peau="#e0ac69", tenue="#92400e", cheveux="#78350f", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 2.05, height=r * 0.24, fill_color="#2563eb", fill_opacity=1, stroke_width=0)
          .move_to(c + UP * r * 0.45))
    return p


def timeo(s=1.0):
    """Timéo, ferronnier : tablier noir, gants, casquette grise."""
    p = personne(peau="#8d5524", tenue="#1f2937", cheveux="#111827", s=s)
    p.add(casquette(p, "#6b7280"))
    return p


def lison(s=1.0):
    """Lison, peintre en décor : salopette blanche tachée de couleurs, foulard rouge."""
    p = personne(peau="#f1c27d", tenue="#f1f5f9", cheveux="#b45309", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    for (dx, dy, col) in ((-0.3, -2.6, "#ef4444"), (0.35, -3.1, "#3b82f6"), (-0.1, -3.6, "#22c55e"), (0.45, -2.2, "#eab308")):
        p.add(Circle(radius=r * 0.16, fill_color=col, fill_opacity=1, stroke_width=0).move_to(c + RIGHT * r * dx + UP * r * dy))
    p.add(Rectangle(width=r * 2.05, height=r * 0.24, fill_color="#dc2626", fill_opacity=1, stroke_width=0)
          .move_to(c + UP * r * 0.5))
    return p


def oscar(s=1.0):
    """Oscar, architecte : veste bleu marine, rouleau de plans sous le bras."""
    p = personne(peau="#c68642", tenue="#1e3a8a", cheveux="#111827", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(RoundedRectangle(width=r * 0.4, height=r * 2.6, corner_radius=r * 0.15, fill_color="#bfdbfe", fill_opacity=1,
                           stroke_color="#1e3a8a", stroke_width=2).rotate(0.5).move_to(c + DOWN * r * 3.0 + RIGHT * r * 1.4))
    return p


def mila(s=1.0):
    """Mila, maçonne : tenue grise, casque de chantier orange, truelle."""
    p = personne(peau="#8d5524", tenue="#6b7280", cheveux="#111827", longs=True, s=s)
    p.add(casquette(p, "#f97316"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Polygon(c + DOWN * r * 2.6 + RIGHT * r * 1.6, c + DOWN * r * 3.3 + RIGHT * r * 2.1,
                  c + DOWN * r * 3.3 + RIGHT * r * 1.1, fill_color="#cbd5e1", fill_opacity=1, stroke_width=0))
    return p


# ── la géométrie de la symétrie ──────────────────────────────────────────────────────────────

def refl(p, o=ORIGIN, deg=90):
    """L'image du point p par la symétrie d'axe la droite (o, angle deg)."""
    p, o = np.array(p, dtype=float), np.array(o, dtype=float)
    a = np.radians(deg)
    u = np.array([np.cos(a), np.sin(a), 0.0])
    d = p - o
    return o + 2 * (d @ u) * u - d


def refl_x(p, x_axe):
    """L'image de p par l'axe VERTICAL x = x_axe."""
    p = np.array(p, dtype=float)
    return np.array([2 * x_axe - p[0], p[1], p[2] if len(p) > 2 else 0.0])


def image_mob(mob, o=ORIGIN, deg=90, couleur=None):
    """La copie retournée d'une figure (tous ses points passent par la symétrie)."""
    m = mob.copy()
    m.apply_function(lambda q: refl(q, o, deg))
    if couleur:
        m.set_color(couleur)
    return m


def axe_v(x, y0=-3.4, y1=3.4, nom="d", couleur=AXE_C, sw=6, fs=36, haut=True):
    """L'axe vertical x = x, de y0 à y1, et sa lettre (en haut à droite) ; axe[0] = ligne, axe[1] = lettre."""
    ln = Line(P(x, y0), P(x, y1), stroke_color=couleur, stroke_width=sw)
    g = VGroup(ln)
    if nom:
        t = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD, slant=ITALIC))
        t.next_to(P(x, y1 if haut else y0), RIGHT, buff=0.12).shift(DOWN * 0.25 if haut else UP * 0.25)
        g.add(t)
    return g


def pli_v(x, y0, y1, couleur=AXE_C, sw=6):
    """Le pli : la même droite, en pointillé."""
    return DashedLine(P(x, y0), P(x, y1), color=couleur, stroke_width=sw, dash_length=0.18)


def perp_pointillee(a, b, couleur=PERP_C, sw=4):
    return DashedLine(np.array(a, dtype=float), np.array(b, dtype=float), color=couleur, stroke_width=sw,
                      dash_length=0.12)


def construire_image(scene, a, x_axe, nom="A", fs=34, couleur=FIG_C, couleur_img=IMG_C, rt=0.5, codage=1,
                     angle=True, sens_img=None, sens_a=None):
    """La construction de l'image du point a par l'axe vertical x = x_axe : la perpendiculaire en pointillé,
    l'angle droit au pied H, les deux distances codées (vert), puis A'. Renvoie le VGroup (perp, angle, codage, A')."""
    a = np.array(a, dtype=float)
    h = P(x_axe, a[1])
    a2 = refl_x(a, x_axe)
    cote = 1 if a2[0] > a[0] else -1
    perp = perp_pointillee(a + RIGHT * cote * -0.0, a2)
    scene.play(Create(perp), run_time=rt)
    g = VGroup(perp)
    if angle:
        ad = angle_droit(h, RIGHT * -cote, UP, 0.22)
        scene.play(Create(ad), run_time=0.25)
        g.add(ad)
    if codage:
        cod = VGroup(codage_seg(a, h, codage, EGAL_C), codage_seg(h, a2, codage, EGAL_C))
        scene.play(Create(cod), run_time=0.3)
        g.add(cod)
    sens_img = sens_img if sens_img is not None else (RIGHT if cote > 0 else LEFT)
    p2 = point(a2, nom + "'", sens_img, fs, couleur_img, buff=0.14)
    scene.play(FadeIn(p2, scale=1.5), run_time=0.35)
    g.add(p2)
    return g


def quadrillage(x0, y0, nx, ny, a=0.5, couleur=GRILLE_C, sw=2):
    """Un quadrillage de nx × ny carreaux de côté a, coin bas-gauche (x0, y0)."""
    g = VGroup()
    for i in range(nx + 1):
        g.add(Line(P(x0 + i * a, y0), P(x0 + i * a, y0 + ny * a), stroke_color=couleur, stroke_width=sw))
    for j in range(ny + 1):
        g.add(Line(P(x0, y0 + j * a), P(x0 + nx * a, y0 + j * a), stroke_color=couleur, stroke_width=sw))
    return g


def poly(pts, couleur=FIG_C, op=0.45, sw=5):
    return Polygon(*[np.array(p, dtype=float) for p in pts], fill_color=couleur, fill_opacity=op, stroke_color=couleur,
                   stroke_width=sw)


def aile(c, s=1.0, couleur="#60a5fa", sens=-1):
    """Une aile de papillon accrochée à l'axe en c (sens = -1 : à gauche, +1 : à droite) :
    grande aile du haut, petite aile du bas, deux taches."""
    c = np.array(c, dtype=float)
    k = sens
    haut = Polygon(c + P(0, 0.15) * s, c + P(k * 0.7, 1.35) * s, c + P(k * 1.75, 1.55) * s, c + P(k * 2.05, 0.75) * s,
                   c + P(k * 1.2, 0.05) * s, fill_color=couleur, fill_opacity=0.85, stroke_color=WHITE, stroke_width=3)
    bas = Polygon(c + P(0, -0.05) * s, c + P(k * 1.15, -0.2) * s, c + P(k * 1.55, -0.95) * s, c + P(k * 0.75, -1.35) * s,
                  c + P(k * 0.15, -0.8) * s, fill_color=couleur, fill_opacity=0.7, stroke_color=WHITE, stroke_width=3)
    t1 = Circle(radius=0.22 * s, fill_color="#fde047", fill_opacity=1, stroke_width=0).move_to(c + P(k * 1.3, 0.85) * s)
    t2 = Circle(radius=0.14 * s, fill_color="#fde047", fill_opacity=1, stroke_width=0).move_to(c + P(k * 0.85, -0.6) * s)
    return VGroup(haut, bas, t1, t2)


def corps_papillon(c, s=1.0):
    c = np.array(c, dtype=float)
    corps = Ellipse(width=0.22 * s, height=2.3 * s, fill_color="#1f2937", fill_opacity=1, stroke_color=WHITE,
                    stroke_width=2).move_to(c)
    ant = VGroup(*[Line(c + P(0, 1.1) * s, c + P(k * 0.45, 1.65) * s, stroke_color=WHITE, stroke_width=3) for k in (-1, 1)])
    return VGroup(corps, ant)


def feuille(c, w, h, couleur="#f8fafc", op=0.12):
    """Une feuille de papier (le support du pliage)."""
    return Rectangle(width=w, height=h, fill_color=couleur, fill_opacity=op, stroke_color=GRAY_B,
                     stroke_width=3).move_to(np.array(c, dtype=float))


def rosace(c, r=0.32, couleur="#fbbf24"):
    """Une rosace de portail : 6 pétales autour d'un rond."""
    c = np.array(c, dtype=float)
    g = VGroup(*[Ellipse(width=r * 0.9, height=r * 0.42, stroke_color=couleur, stroke_width=4)
                 .rotate(k * PI / 3).move_to(c + r * 0.5 * np.array([np.cos(k * PI / 3), np.sin(k * PI / 3), 0]))
                 for k in range(6)])
    g.add(Circle(radius=r * 0.22, fill_color=couleur, fill_opacity=1, stroke_width=0).move_to(c))
    return g


def portail(x_axe, y_bas, l=2.6, h=2.8, couleur="#94a3b8"):
    """Un portail en fer à deux battants, symétrique par rapport à x = x_axe : barreaux, traverse, pointes."""
    g = VGroup()
    for k in (-1, 1):
        x0, x1 = x_axe, x_axe + k * l
        g.add(Line(P(x0, y_bas), P(x1, y_bas), stroke_color=couleur, stroke_width=5),
              Line(P(x0, y_bas + h * 0.55), P(x1, y_bas + h * 0.55), stroke_color=couleur, stroke_width=4))
        for i in range(1, 7):
            x = x_axe + k * l * i / 6.5
            hh = h * (0.78 + 0.22 * (1 - i / 6.5))
            g.add(Line(P(x, y_bas), P(x, y_bas + hh), stroke_color=couleur, stroke_width=4),
                  Triangle(fill_color=couleur, fill_opacity=1, stroke_width=0).scale(0.08).move_to(P(x, y_bas + hh + 0.06)))
        g.add(Line(P(x1, y_bas), P(x1, y_bas + h * 0.8), stroke_color=couleur, stroke_width=8))
    return g


def porte(x_axe, y_bas, l=1.5, h=2.8, couleur="#92400e"):
    """Une porte en bois, centrée sur l'axe."""
    p = Rectangle(width=l, height=h, fill_color=couleur, fill_opacity=1, stroke_color="#451a03", stroke_width=4) \
        .move_to(P(x_axe, y_bas + h / 2))
    pan = VGroup(*[RoundedRectangle(width=l * 0.32, height=h * 0.36, corner_radius=0.06, stroke_color="#451a03",
                                    stroke_width=3).move_to(P(x_axe + dx * l * 0.22, y_bas + h * dy))
                   for dx in (-1, 1) for dy in (0.3, 0.72)])
    return VGroup(p, pan)


def fenetre(c, w, h, couleur="#e2e8f0", vitre="#7dd3fc"):
    """Une fenêtre : cadre clair, vitre bleue, croisillons."""
    c = np.array(c, dtype=float)
    v = Rectangle(width=w, height=h, fill_color=vitre, fill_opacity=0.55, stroke_color=couleur, stroke_width=6).move_to(c)
    cr = VGroup(Line(c + UP * h / 2, c + DOWN * h / 2, stroke_color=couleur, stroke_width=4),
                Line(c + LEFT * w / 2, c + RIGHT * w / 2, stroke_color=couleur, stroke_width=4))
    return VGroup(v, cr)


def jardiniere(c, s=1.0):
    """Une jardinière vue de dessus : un bac brun et trois fleurs."""
    c = np.array(c, dtype=float)
    b = RoundedRectangle(width=0.9 * s, height=0.45 * s, corner_radius=0.08, fill_color="#92400e", fill_opacity=1,
                         stroke_color="#451a03", stroke_width=3).move_to(c)
    fl = VGroup(*[Circle(radius=0.11 * s, fill_color=col, fill_opacity=1, stroke_width=0).move_to(c + RIGHT * dx * s)
                  for dx, col in ((-0.25, "#f472b6"), (0, "#facc15"), (0.25, "#f472b6"))])
    return VGroup(b, fl)


def banc(c, s=1.0):
    """Un banc vu de dessus : trois lattes."""
    c = np.array(c, dtype=float)
    return VGroup(*[Rectangle(width=0.36 * s, height=1.1 * s, fill_color="#a16207", fill_opacity=1,
                              stroke_color="#713f12", stroke_width=2).move_to(c + RIGHT * dx * s) for dx in (-0.2, 0, 0.2)])


def croix_rouge(c, t=0.45, sw=10):
    """Une grande croix rouge (« faux »)."""
    c = np.array(c, dtype=float)
    return VGroup(Line(c + P(-t, -t), c + P(t, t), stroke_color=ROUGE_ERREUR, stroke_width=sw),
                  Line(c + P(-t, t), c + P(t, -t), stroke_color=ROUGE_ERREUR, stroke_width=sw))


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


class PaysageSymetrie6e(PaysageMediatrice6e):
    """La base des 6 paysages symétrie : celle de la médiatrice 6e (question au fil des lignes, Ti-Margo évitée,
    « Mets pause » dans la colonne, choixn, titre_haut, fin du 26/11, CHAP par dry run), ceinture verte
    (bleue pour sym_defi)."""
    ceinture = "verte"

    def _disposer_q(self, question, choix, phrase):
        """La phrase de réponse reposée sur ses lignes de base (interligne régulier, relecture HD du 03/12)."""
        r = super()._disposer_q(question, choix, phrase)
        regulariser_lignes(r[5])
        return r

    def choixn(self, lignes, fs=28, buff=0.08):
        """Comme la médiatrice, mais lignes posées sur leur LIGNE DE BASE avec un pas régulier (aperçu du 03/12 :
        « doivent se / superposer » se tassaient, l'arrange par boîtes dépend des jambages)."""
        g = VGroup(*[Text(s, font_size=fs, color=WHITE) for s in lignes])
        pas = Text("dp", font_size=fs).height + buff - 0.06   # même pas que deux lignes à jambages, écart 0,02

        def base(t, s):
            for m, c in zip(t.submobjects, [c for c in s if not c.isspace()]):
                if c not in "gjpqyçQ,;()[]/|'’":
                    return m.get_bottom()[1]
            return t.get_bottom()[1]

        b0 = base(g[0], lignes[0])
        for i, (t, s) in enumerate(zip(g, lignes)):
            t.align_to(g[0], LEFT)
            t.shift(UP * (b0 - i * pas - base(t, s)))
        for m in g:
            m._bloc = True
        return hors_audit(g)
