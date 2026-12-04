# quadri_prop_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES : les outils en plus de la fille PROPRIÉTÉS
# (04/12/2026), pour 05 lire (Sacha), 06 lien (Eva), 07 conclusion (Robin), 08 construire (Lou),
# 09 familles (Malo, ceinture bleue). Importe le socle quadri_6e_commun.py SANS le modifier (personnages,
# pts_rect / pts_losange, figure_quad avec codages VÉRIFIÉS, etiquette_cote, chevrons, diagonales).
# Ici : la fiche / le message (cadre arrondi), le tour d'une figure (baguette, clôture, bordure), la croix
# rouge, le losange de côté donné (qui s'aplatit en gardant ses côtés), la case de BD.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_6e_commun import *  # noqa: E402,F401,F403
from quadri_6e_commun import PaysageQuadri6e  # noqa: E402,F401

TOUR_C = "#f97316"   # le tour (baguette, clôture, bordure), orange vif


def arr(p):
    return np.array(p, dtype=float)


def pts_losange_cote(c, a, deg):
    """Un losange de côté a, d'angle deg en A (en bas à gauche), [AB] horizontal : A, B, C, D (sens direct)."""
    c = arr(c)
    t = np.radians(deg)
    u, v = P(a, 0), P(a * np.cos(t), a * np.sin(t))
    pts = [ORIGIN, u, u + v, v]
    g = sum(pts) / 4
    return [c + p - g for p in pts]


def tour(pts, couleur=TOUR_C, sw=14):
    """Le tour de la figure, qui part de pts[0] : on le joue avec Create."""
    v = VMobject(stroke_color=couleur, stroke_width=sw)
    v.set_points_as_corners([arr(p) for p in list(pts) + [pts[0]]])
    return v


def croix_r(c, t=0.35, sw=9):
    c = arr(c)
    return VGroup(Line(c + P(-t, -t), c + P(t, t), stroke_color=ROUGE_ERREUR, stroke_width=sw),
                  Line(c + P(-t, t), c + P(t, -t), stroke_color=ROUGE_ERREUR, stroke_width=sw))


def fiche(lignes, fs=32, titre=None, couleur=WHITE, bord="#38bdf8", fond="#1e293b", w=None, audit=True):
    """Une fiche (ou un message) : cadre arrondi, titre coloré, lignes. fiche[0] = cadre, fiche[1] = textes."""
    g = VGroup()
    if titre:
        g.add(Text(titre, font_size=fs, color=bord, weight=BOLD))
    for s in lignes:
        g.add(Text(s, font_size=fs, color=couleur))
    g.arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    if not audit:
        hors_audit(g)
    cadre = RoundedRectangle(width=max(w or 0, g.width + 0.5), height=g.height + 0.45, corner_radius=0.16,
                             fill_color=fond, fill_opacity=1, stroke_color=bord, stroke_width=4)
    g.move_to(cadre).align_to(cadre, LEFT).shift(RIGHT * 0.25)
    return VGroup(cadre, g)


def nom_sur(texte, c, fs=32, couleur=WHITE):
    """Un nom écrit SUR une figure, sur une pastille sombre (lisible par-dessus le dessin)."""
    t = hors_audit(Text(texte, font_size=fs, color=couleur, weight=BOLD)).move_to(arr(c))
    f = RoundedRectangle(width=t.width + 0.3, height=t.height + 0.24, corner_radius=0.1, fill_color=BLACK,
                         fill_opacity=0.78, stroke_width=0).move_to(t)
    return VGroup(f, t)


def briller(g, k=1.5, couleur=None):
    """Faire briller des codages SUR PLACE : chaque trait, chaque petit carré grossit autour de son propre centre
    (aperçu du 04/12 : Indicate sur tout le groupe écartait les codages du centre, jusqu'au bord de l'écran)."""
    feuilles = [m for m in g.family_members_with_points() if isinstance(m, VMobject)]
    return AnimationGroup(*[Indicate(m, scale_factor=k, color=couleur or m.get_color()) for m in feuilles])
