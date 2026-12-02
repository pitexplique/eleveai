# mediatrice_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, les 5 micros MÉDIATRICE (01/12/2026) :
# mediatrice_definition (M1), mediatrice_construire (M2), mediatrice_propriete (M3), mediatrice_probleme (M4),
# mediatrice_defi (M5, ceinture bleue). Paysage Manim ; le short est un dessin animé Ti Margo
# (prototypes/ti-margo/films/6e-mediatrice*.js).
# Base : cercle_6e_commun.py (lot 1 relu en HD : question au fil des lignes, Ti-Margo évitée, « Mets pause » dans
# la colonne, fin du 26/11, chapitres par dry run) et les outils de géométrie de distance_6e_commun.py (croix,
# segment, codage), IMPORTÉS sans les modifier. Ici : les personnages-métiers du lot (Elsa, Rayan, Alice, Camille,
# Bastien), l'angle droit codé, la médiatrice, l'équerre, la règle, les arcs de compas, le pliage.
# Voix : manim/voix/6e-mediatrice-<ep>.json (validées par Frédéric le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py mediatrice:<ep> (⛔ jamais sans argument)
#   → manim/scripts/6e/mediatrice_<ep>_marques.json.
# Code couleur de la série : le SEGMENT [AB] jaune, la MÉDIATRICE rose (une droite : elle va d'un bord à l'autre),
# le MILIEU M et le codage des moitiés en vert, l'ANGLE DROIT codé en blanc, une droite FAUSSE en rouge.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F401,F403
from cercle_6e_commun import PaysageCercle6e  # noqa: E402,F401
from distance_6e_commun import croix, point, segment, codage_seg, bouts, accolade, droite_par  # noqa: E402,F401

SEG_C = "#facc15"     # le segment, jaune
MED_C = "#f472b6"     # la médiatrice, rose
MIL_C = "#4ade80"     # le milieu et les moitiés, vert
DROIT_C = WHITE       # le codage de l'angle droit
FAUX_C = "#f87171"    # une droite qui n'est PAS la médiatrice
ARC_C = "#7dd3fc"     # les arcs de compas, bleu clair
BOIS, BOIS_F = "#b45309", "#78350f"


def _u(a, b):
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    return (b - a) / max(np.linalg.norm(b - a), 1e-6)


def _n(a, b):
    u = _u(a, b)
    return np.array([-u[1], u[0], 0.0])


# ── les personnages-métiers du lot 2 (médiatrice) ────────────────────────────────────────────

def elsa(s=1.0):
    """Elsa, charpentière : tenue ocre, casque blanc, crayon de charpentier rouge sur l'oreille."""
    p = personne(peau="#f1c27d", tenue="#b45309", cheveux="#422006", longs=True, s=s)
    p.add(casquette(p, "#f8fafc"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 0.9, height=r * 0.16, fill_color="#dc2626", fill_opacity=1, stroke_width=0)
          .rotate(0.5).move_to(c + RIGHT * r * 1.05 + UP * r * 0.2))
    return p


def rayan(s=1.0):
    """Rayan, jardinier : tenue verte, chapeau de paille."""
    p = personne(peau="#8d5524", tenue="#15803d", cheveux="#111827", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    bord_ = Ellipse(width=r * 3.0, height=r * 0.55, fill_color="#eab308", fill_opacity=1, stroke_width=0)
    dome = AnnularSector(inner_radius=0, outer_radius=r * 0.85, angle=PI, start_angle=0, fill_color="#eab308",
                         fill_opacity=1, stroke_width=0)
    bord_.move_to(c + UP * r * 0.75)
    dome.move_to(c + UP * r * 1.1)
    p.add(dome, bord_)
    return p


def alice(s=1.0):
    """Alice, ingénieure télécoms : veste bleu ciel, casque de chantier blanc, badge."""
    p = personne(peau="#e0ac69", tenue="#0284c7", cheveux="#111827", longs=True, s=s)
    p.add(casquette(p, "#f8fafc"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(RoundedRectangle(width=r * 0.6, height=r * 0.45, corner_radius=r * 0.08, fill_color="#f8fafc",
                           fill_opacity=1, stroke_width=0).move_to(c + DOWN * r * 2.4 + RIGHT * r * 0.5))
    return p


def camille(s=1.0):
    """Camille, archéologue : chemise beige, chapeau de brousse, pinceau."""
    p = personne(peau="#f1c27d", tenue="#a8a29e", cheveux="#b45309", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    bord_ = Ellipse(width=r * 2.9, height=r * 0.45, fill_color="#78716c", fill_opacity=1, stroke_width=0)
    dome = AnnularSector(inner_radius=0, outer_radius=r * 0.9, angle=PI, start_angle=0, fill_color="#57534e",
                         fill_opacity=1, stroke_width=0)
    bord_.move_to(c + UP * r * 0.75)
    dome.move_to(c + UP * r * 1.12)
    p.add(dome, bord_)
    return p


def bastien(s=1.0):
    """Bastien, sapeur-pompier : tenue bleu marine à bande jaune, casque argent."""
    p = personne(peau="#c68642", tenue="#1e3a8a", cheveux="#111827", s=s)
    p.add(casquette(p, "#d1d5db"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 2.2, height=r * 0.22, fill_color="#facc15", fill_opacity=1, stroke_width=0)
          .move_to(c + DOWN * r * 2.7))
    return p


# ── les outils de la médiatrice ──────────────────────────────────────────────────────────────

def angle_droit(sommet, d1, d2, taille=0.3, couleur=DROIT_C, sw=4):
    """Le petit carré de l'angle droit au sommet, entre les directions d1 et d2 (vecteurs)."""
    s = np.array(sommet, dtype=float)
    a = np.array(d1, dtype=float) / np.linalg.norm(d1) * taille
    b = np.array(d2, dtype=float) / np.linalg.norm(d2) * taille
    return VMobject(stroke_color=couleur, stroke_width=sw).set_points_as_corners([s + a, s + a + b, s + b])


def med_droite(a, b, demi=3.2, couleur=MED_C, sw=7, decal=0.0):
    """La droite perpendiculaire à [ab], au point (milieu + decal le long de ab), longue de 2 × demi.
    decal = 0 : c'est la médiatrice."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    m = (a + b) / 2 + _u(a, b) * decal
    n = _n(a, b)
    return Line(m - n * demi, m + n * demi, stroke_color=couleur, stroke_width=sw)


def droite_penchee(m, angle, demi=3.0, couleur=FAUX_C, sw=7):
    """Une droite qui passe par m, inclinée de `angle` (radians) par rapport à l'horizontale."""
    m = np.array(m, dtype=float)
    d = np.array([np.cos(angle), np.sin(angle), 0.0])
    return Line(m - d * demi, m + d * demi, stroke_color=couleur, stroke_width=sw)


def milieu_pt(a, b, nom="M", sens=DR, fs=36, couleur=MIL_C):
    """Le milieu : une croix verte et sa lettre."""
    m = (np.array(a, dtype=float) + np.array(b, dtype=float)) / 2
    return point(m, nom, sens=sens, fs=fs, couleur=couleur, buff=0.12)


def codage_moities(a, b, n=1, couleur=MIL_C):
    """Les deux moitiés [aM] et [Mb] codées du même trait."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    m = (a + b) / 2
    return VGroup(codage_seg(a, m, n, couleur), codage_seg(m, b, n, couleur))


def equerre(sommet, u, s=1.4, couleur="#e2e8f0", fond="#94a3b8"):
    """Une équerre posée à angle droit : le coin droit en `sommet`, un côté le long de u (le segment),
    l'autre le long de la perpendiculaire (vers le haut de u tourné d'un quart de tour)."""
    o = np.array(sommet, dtype=float)
    u = np.array(u, dtype=float) / np.linalg.norm(u)
    v = np.array([-u[1], u[0], 0.0])
    tri = Polygon(o, o + u * s * 0.75, o + v * s, fill_color=fond, fill_opacity=0.35, stroke_color=couleur,
                  stroke_width=4)
    trou = Polygon(o + u * s * 0.17 + v * s * 0.17, o + u * s * 0.43 + v * s * 0.17, o + u * s * 0.17 + v * s * 0.52,
                   fill_opacity=0, stroke_color=couleur, stroke_width=3)
    return VGroup(tri, trou)


def regle(a, b, unite=0.5, dy=-0.42, ep=0.38, couleur="#fef3c7", trait="#92400e", deborde=0.35):
    """Une règle graduée posée sous [ab] (1 cm = `unite`) : une bande pâle, un trait par cm."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    L = np.linalg.norm(b - a) + 2 * deborde
    bande = Rectangle(width=L, height=ep, fill_color=couleur, fill_opacity=0.92, stroke_color=trait, stroke_width=2)
    n = int(round((L - 2 * deborde) / unite))
    grad = VGroup(*[Line(P(-L / 2 + deborde + k * unite, ep / 2), P(-L / 2 + deborde + k * unite, ep / 2 - ep * 0.45),
                         stroke_color=trait, stroke_width=2) for k in range(n + 1)])
    g = VGroup(bande, grad)
    g.rotate(np.arctan2(b[1] - a[1], b[0] - a[0])).move_to((a + b) / 2 + _n(a, b) * dy)
    return g


def arc_au_compas(scene, c, r, a0, a1, couleur=ARC_C, run_time=0.9, sw=6, h=1.2):
    """Le compas pique en c et trace un ARC de rayon r de l'angle a0 à l'angle a1 (le crayon suit l'arc).
    Renvoie l'arc fini (le compas disparaît)."""
    v = ValueTracker(0.0)
    arc = always_redraw(lambda: Arc(radius=r, start_angle=a0, angle=(a1 - a0) * max(v.get_value(), 0.002),
                                    arc_center=c, color=couleur, stroke_width=sw))
    cp = always_redraw(lambda: compas(r, h, a0 + (a1 - a0) * v.get_value()).shift(c))
    scene.add(arc, cp)
    scene.play(v.animate.set_value(1.0), run_time=run_time, rate_func=smooth)
    arc.clear_updaters()
    cp.clear_updaters()
    fini = Arc(radius=r, start_angle=a0, angle=a1 - a0, arc_center=c, color=couleur, stroke_width=sw)
    scene.remove(arc)
    scene.add(fini)
    scene.play(FadeOut(cp), run_time=0.2)
    return fini


def arcs_mediatrice(scene, a, b, r, ouverture=0.75, couleur=ARC_C, run_time=0.8, h=1.2):
    """Les deux arcs de la construction au compas : depuis a, puis depuis b, même écartement r ;
    chaque arc couvre ± ouverture (radians) autour de la direction de l'autre point. Renvoie (arc_a, arc_b)."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    ang = np.arctan2(b[1] - a[1], b[0] - a[0])
    arc_a = arc_au_compas(scene, a, r, ang - ouverture, ang + ouverture, couleur, run_time, h=h)
    arc_b = arc_au_compas(scene, b, r, ang + PI + ouverture, ang + PI - ouverture, couleur, run_time, h=h)
    return arc_a, arc_b


def croisements(a, b, r):
    """Les 2 points à la distance r de a et de b (r > ab / 2) : en haut et en bas de [ab]."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    m = (a + b) / 2
    d = np.linalg.norm(b - a) / 2
    h = np.sqrt(max(r * r - d * d, 0.0))
    n = _n(a, b)
    return m + n * h, m - n * h


def plier(scene, moitie, x_pli, run_time=1.2):
    """Le pliage le long de la droite verticale x = x_pli : la moitié gauche (ou droite) se retourne sur l'autre."""
    scene.play(moitie.animate.stretch(-1, 0, about_point=np.array([x_pli, 0, 0])), run_time=run_time,
               rate_func=smooth)


def poutre(a, b, ep=0.36, couleur=BOIS, bord_c=BOIS_F):
    """Une poutre en bois de a à b (vue de face), avec des veines."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    L = np.linalg.norm(b - a)
    r = Rectangle(width=L, height=ep, fill_color=couleur, fill_opacity=1, stroke_color=bord_c, stroke_width=3)
    veines = VGroup(*[Line(P(-L / 2 + L * k, -ep * 0.12 + 0.05 * (i % 2)), P(-L / 2 + L * (k + 0.18),
                                                                             -ep * 0.12 + 0.05 * (i % 2)),
                           stroke_color=bord_c, stroke_width=2) for i, k in enumerate(np.linspace(0.05, 0.75, 6))])
    g = VGroup(r, veines)
    g.rotate(np.arctan2(b[1] - a[1], b[0] - a[0])).move_to((a + b) / 2)
    return g


def arbre(s=1.0, feuillage="#16a34a"):
    """Un arbre vu de côté : tronc marron, feuillage rond ; le pied (le point) est en ORIGIN."""
    tronc = Rectangle(width=0.22 * s, height=0.7 * s, fill_color="#78350f", fill_opacity=1, stroke_width=0) \
        .move_to(P(0, 0.35 * s))
    f = VGroup(*[Circle(radius=0.36 * s, fill_color=feuillage, fill_opacity=1, stroke_color="#14532d", stroke_width=2)
                 .move_to(P(dx * s, (0.95 + dy) * s)) for dx, dy in ((-0.25, 0), (0.25, 0), (0, 0.3))])
    return VGroup(tronc, f)


def antenne(s=1.0, couleur="#e2e8f0"):
    """Un pylône d'antenne : le pied en ORIGIN, des croisillons, des ondes en haut."""
    h = 1.6 * s
    g = VGroup(Line(P(-0.3 * s, 0), P(0, h), stroke_color=couleur, stroke_width=4),
               Line(P(0.3 * s, 0), P(0, h), stroke_color=couleur, stroke_width=4))
    for k in range(1, 4):
        y = h * k / 4.4
        x = 0.3 * s * (1 - y / h)
        g.add(Line(P(-x, y), P(x, y), stroke_color=couleur, stroke_width=3))
    for k in (1, 2):
        g.add(Arc(radius=0.18 * s * k, start_angle=-0.6, angle=1.2, arc_center=P(0, h), stroke_color="#fb923c",
                  stroke_width=3))
        g.add(Arc(radius=0.18 * s * k, start_angle=PI - 0.6, angle=1.2, arc_center=P(0, h), stroke_color="#fb923c",
                  stroke_width=3))
    return g


def maison(s=1.0, mur="#fde68a", toit="#b91c1c"):
    """Une petite maison de village : le bas au milieu en ORIGIN."""
    m = Square(0.55 * s, fill_color=mur, fill_opacity=1, stroke_color="#78350f", stroke_width=2).move_to(P(0, 0.275 * s))
    t = Polygon(P(-0.38 * s, 0.55 * s), P(0.38 * s, 0.55 * s), P(0, 0.88 * s), fill_color=toit, fill_opacity=1,
                stroke_width=0)
    p = Rectangle(width=0.16 * s, height=0.26 * s, fill_color="#78350f", fill_opacity=1, stroke_width=0) \
        .move_to(P(0, 0.13 * s))
    return VGroup(m, t, p)


class PaysageMediatrice6e(PaysageCercle6e):
    """La base des 5 paysages médiatrice : celle du cercle 6e (question au fil des lignes, Ti-Margo évitée,
    « Mets pause » dans la colonne, fin du 26/11, CHAP par dry run), ceinture verte (bleue pour le défi)."""
    ceinture = "verte"

    def choix2(self, a, b, fs=28):
        """Un choix sur deux lignes (trop long pour la carte sur une seule) : recopie de cercle_ensemble.py."""
        return self.choixn([a, b], fs)

    def choixn(self, lignes, fs=28, buff=0.08):
        """Un choix sur 2 ou 3 lignes COURTES (relecture HD du 02/12) : aucune carte n'est rétrécie, les trois
        choix gardent la même taille, et la coche de la bonne réponse a sa place à droite."""
        g = VGroup(*[Text(s, font_size=fs, color=WHITE) for s in lignes]).arrange(DOWN, aligned_edge=LEFT, buff=buff)
        for m in g:
            m._bloc = True
        return hors_audit(g)

    def titre_haut(self, s, couleur=JAUNE_TITRE, fs=46, mot=None):
        """Un titre en haut à gauche (piège), posé au mot."""
        tit = self.t(s, fs, couleur)
        gauche(tit, -6.2, 3.05)
        if mot:
            self.au_mot(mot)
        self.play(Write(tit), run_time=0.35)
        return tit
