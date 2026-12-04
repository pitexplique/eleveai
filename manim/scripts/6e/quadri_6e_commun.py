# quadri_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, les 9 micros QUADRILATÈRES (04/12/2026) :
#   figure      : vocabulaire (01), nature (02), distinguer (03), defi (04, ceinture bleue) ;
#   propriétés  : lire (05), lien (06), conclusion (07), construire (08), familles (09, ceinture bleue).
# Paysage Manim ; le short est un dessin animé Ti Margo (prototypes/ti-margo/films/6e-quadri*.js).
# Base : symetrie_6e_commun.py (lot 3 relu en HD : choixn sur lignes de base, phrase de réponse régulière,
# ligatures « fi » de _base_ligne, équerre, règle, angle droit, codage), IMPORTÉ sans le modifier.
# Ici : les 9 personnages-métiers du lot, le quadrilatère ABCD, les lettres AUTOUR de la figure (jamais sur un
# trait ni un codage), le codage des côtés (mêmes petits traits), les angles droits (petit carré), les côtés
# parallèles (chevrons), les diagonales, l'étiquette d'une longueur À CÔTÉ d'un côté, la ponctuation collée.
# ⛔⛔ Le dessin ne doit JAMAIS contredire le codage : verifier_codage() (appelé par codages()) écrit
#   « CODAGE FAUX … » dans la sortie si un coin codé droit ne l'est pas, ou si deux côtés de même codage
#   n'ont pas la même longueur. Le dry run doit en compter 0.
# Voix : manim/voix/6e-quadri-<ep>.json (validées par Frédéric le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:<ep> (⛔ jamais sans argument)
#   → manim/scripts/6e/quadri_<ep>_marques.json.
# Code couleur de la série : la figure BLEUE (remplie pâle), les côtés égaux codés en VERT, l'angle droit BLANC,
# les côtés parallèles ORANGE (chevrons), les diagonales VIOLETTES en pointillé, le faux en ROUGE.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F401,F403
from symetrie_6e_commun import PaysageSymetrie6e, regulariser_lignes, _base_ligne, _u, _n  # noqa: E402,F401

QUAD_C = "#60a5fa"    # le quadrilatère, bleu
COTE_C = "#4ade80"    # le codage des côtés égaux, vert
COTE2_C = "#facc15"   # un SECOND codage (côtés égaux entre eux, mais pas aux premiers), jaune
PARA_C = "#fb923c"    # les côtés parallèles (chevrons), orange
DIAG_C = "#c084fc"    # les diagonales, violet
DROIT_Q = "#f8fafc"   # le petit carré de l'angle droit, blanc
FAUX_Q = "#f87171"    # le faux, rouge


# ── les personnages-métiers du lot 4 (quadrilatères) ─────────────────────────────────────────

def paul(s=1.0):
    """Paul, fabricant de cerfs-volants : veste jaune, écharpe rouge, casquette bleue."""
    p = personne(peau="#e0ac69", tenue="#eab308", cheveux="#78350f", s=s)
    p.add(casquette(p, "#2563eb"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(RoundedRectangle(width=r * 2.2, height=r * 0.34, corner_radius=r * 0.12, fill_color="#dc2626",
                           fill_opacity=1, stroke_width=0).move_to(c + DOWN * r * 1.25))
    return p


def selma(s=1.0):
    """Selma, mosaïste : tablier turquoise, foulard orange, petits carreaux sur le tablier."""
    p = personne(peau="#c68642", tenue="#0d9488", cheveux="#111827", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 2.05, height=r * 0.26, fill_color="#f97316", fill_opacity=1, stroke_width=0)
          .move_to(c + UP * r * 0.5))
    for k, col in enumerate(("#facc15", "#f472b6", "#60a5fa", "#f8fafc")):
        p.add(Square(side_length=r * 0.32, fill_color=col, fill_opacity=1, stroke_width=0)
              .move_to(c + DOWN * r * (2.7 + 0.42 * (k // 2)) + RIGHT * r * (0.42 * (k % 2) - 0.21)))
    return p


def liam(s=1.0):
    """Liam, vitrier : gilet orange, gants gris, une ventouse à la main."""
    p = personne(peau="#f1c27d", tenue="#ea580c", cheveux="#b45309", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Circle(radius=r * 0.36, fill_color="#94a3b8", fill_opacity=1, stroke_color="#475569", stroke_width=2)
          .move_to(c + DOWN * r * 3.0 + RIGHT * r * 1.7))
    p.add(Rectangle(width=r * 0.18, height=r * 0.6, fill_color="#475569", fill_opacity=1, stroke_width=0)
          .move_to(c + DOWN * r * 2.55 + RIGHT * r * 1.7))
    return p


def ambre(s=1.0):
    """Ambre, joaillière : blouse bordeaux, loupe sur le front, une pierre violette."""
    p = personne(peau="#f1c27d", tenue="#9f1239", cheveux="#1f2937", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 2.05, height=r * 0.16, fill_color="#111827", fill_opacity=1, stroke_width=0)
          .move_to(c + UP * r * 0.55))
    p.add(Circle(radius=r * 0.3, fill_color="#bae6fd", fill_opacity=0.9, stroke_color="#111827", stroke_width=3)
          .move_to(c + UP * r * 0.55 + RIGHT * r * 0.45))
    p.add(Square(side_length=r * 0.55, fill_color="#a855f7", fill_opacity=1, stroke_color=WHITE, stroke_width=2)
          .rotate(PI / 4).move_to(c + DOWN * r * 3.0 + RIGHT * r * 1.6))
    return p


def sacha(s=1.0):
    """Sacha, ébéniste : tablier de cuir brun, crayon derrière l'oreille."""
    p = personne(peau="#8d5524", tenue="#78350f", cheveux="#111827", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 0.14, height=r * 1.1, fill_color="#facc15", fill_opacity=1, stroke_width=0)
          .rotate(0.6).move_to(c + RIGHT * r * 1.05 + UP * r * 0.2))
    return p


def eva(s=1.0):
    """Eva, cartographe : veste verte, une carte roulée sous le bras."""
    p = personne(peau="#e0ac69", tenue="#15803d", cheveux="#b45309", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(RoundedRectangle(width=r * 0.42, height=r * 2.6, corner_radius=r * 0.15, fill_color="#fef3c7",
                           fill_opacity=1, stroke_color="#92400e", stroke_width=2)
          .rotate(0.5).move_to(c + DOWN * r * 3.0 + RIGHT * r * 1.4))
    return p


def robin(s=1.0):
    """Robin, contrôleur qualité dans une usine de carrelage : blouse blanche, casque jaune, planchette."""
    p = personne(peau="#f1c27d", tenue="#e2e8f0", cheveux="#78350f", s=s)
    p.add(casquette(p, "#facc15"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 1.0, height=r * 1.3, fill_color="#92400e", fill_opacity=1, stroke_color="#451a03",
                    stroke_width=2).move_to(c + DOWN * r * 3.0 + RIGHT * r * 1.5))
    p.add(Rectangle(width=r * 0.8, height=r * 1.0, fill_color=WHITE, fill_opacity=1, stroke_width=0)
          .move_to(c + DOWN * r * 3.05 + RIGHT * r * 1.5))
    return p


def lou(s=1.0):
    """Lou, maraîchère : salopette verte, grand chapeau de paille."""
    p = personne(peau="#c68642", tenue="#16a34a", cheveux="#111827", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Ellipse(width=r * 3.2, height=r * 0.5, fill_color="#fde68a", fill_opacity=1, stroke_color="#a16207",
                  stroke_width=2).move_to(c + UP * r * 0.75))
    p.add(AnnularSector(inner_radius=0, outer_radius=r * 0.95, angle=PI, start_angle=0, fill_color="#fde68a",
                        fill_opacity=1, stroke_width=0).move_to(c + UP * r * 1.05))
    return p


def malo(s=1.0):
    """Malo, illustrateur de bandes dessinées : pull rayé bleu, béret noir, crayon."""
    p = personne(peau="#f1c27d", tenue="#1d4ed8", cheveux="#111827", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Ellipse(width=r * 1.9, height=r * 0.55, fill_color="#111827", fill_opacity=1, stroke_width=0)
          .rotate(0.15).move_to(c + UP * r * 0.85))
    p.add(Rectangle(width=r * 0.14, height=r * 1.3, fill_color="#facc15", fill_opacity=1, stroke_width=0)
          .rotate(-0.5).move_to(c + DOWN * r * 3.0 + RIGHT * r * 1.5))
    return p


# ── les points d'un quadrilatère ─────────────────────────────────────────────────────────────

def pts_rect(c, w, h, deg=0):
    """Les sommets A, B, C, D d'un rectangle w × h de centre c, tourné de deg degrés.
    A en bas à gauche, puis on tourne dans le sens inverse des aiguilles d'une montre."""
    c = np.array(c, dtype=float)
    a = np.radians(deg)
    rot = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
    return [c + rot @ np.array(v, dtype=float) for v in ((-w / 2, -h / 2, 0), (w / 2, -h / 2, 0),
                                                          (w / 2, h / 2, 0), (-w / 2, h / 2, 0))]


def pts_carre(c, cote, deg=0):
    return pts_rect(c, cote, cote, deg)


def pts_losange(c, dx, dy, deg=0):
    """Un losange de centre c, de diagonales 2·dx (horizontale) et 2·dy (verticale) avant rotation :
    A en bas, B à droite, C en haut, D à gauche."""
    c = np.array(c, dtype=float)
    a = np.radians(deg)
    rot = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
    return [c + rot @ np.array(v, dtype=float) for v in ((0, -dy, 0), (dx, 0, 0), (0, dy, 0), (-dx, 0, 0))]


def pts_cerf_volant(c, l, h_haut, h_bas, deg=0):
    """Un cerf-volant (quadrilatère quelconque en forme de losange allongé vers le bas) : A en haut, B à droite,
    C en bas, D à gauche ; les baguettes [AC] et [BD] se croisent à h_haut sous A."""
    c = np.array(c, dtype=float)
    a = np.radians(deg)
    rot = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
    return [c + rot @ np.array(v, dtype=float) for v in ((0, h_haut, 0), (l, 0, 0), (0, -h_bas, 0), (-l, 0, 0))]


def centre(pts):
    return sum(np.array(p, dtype=float) for p in pts) / len(pts)


# ── le dessin ────────────────────────────────────────────────────────────────────────────────

def quad(pts, couleur=QUAD_C, op=0.22, sw=6):
    """Le quadrilatère plein (pâle) et son contour."""
    return Polygon(*[np.array(p, dtype=float) for p in pts], fill_color=couleur, fill_opacity=op,
                   stroke_color=couleur, stroke_width=sw)


def dir_sommet(pts, i):
    """La direction qui sort de la figure au sommet i : la bissectrice extérieure de l'angle (unitaire)."""
    n = len(pts)
    p = np.array(pts[i], dtype=float)
    u = p - np.array(pts[i - 1], dtype=float)
    v = p - np.array(pts[(i + 1) % n], dtype=float)
    d = u / np.linalg.norm(u) + v / np.linalg.norm(v)
    if np.linalg.norm(d) < 1e-3:       # angle plat : on sort par le centre
        d = p - centre(pts)
    return d / np.linalg.norm(d)


def noms_sommets(pts, noms="ABCD", fs=40, couleur=WHITE, ecart=0.2):
    """Les lettres AUTOUR de la figure, chacune dehors, sur la bissectrice extérieure de son sommet : la boîte de
    la lettre ne touche ni les côtés ni les codages (décalage = demi-boîte projetée + ecart)."""
    g = VGroup()
    for i, nom in enumerate(noms):
        d = dir_sommet(pts, i)
        t = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD))
        demi = (t.width * abs(d[0]) + t.height * abs(d[1])) / 2
        t.move_to(np.array(pts[i], dtype=float) + d * (demi + ecart + 0.06))
        g.add(t)
    return g


def coins_droits(pts, coins=(0, 1, 2, 3), taille=0.28, couleur=DROIT_Q, sw=4):
    """Les petits carrés d'angle droit aux sommets demandés (indices)."""
    n = len(pts)
    g = VGroup()
    for i in coins:
        p = np.array(pts[i], dtype=float)
        g.add(angle_droit(p, np.array(pts[i - 1], dtype=float) - p, np.array(pts[(i + 1) % n], dtype=float) - p,
                          taille, couleur, sw))
    return g


def codage_cotes(pts, ns, couleurs=None, lg=0.2, ecart=0.12, sw=5):
    """Le codage des côtés : ns[i] petits traits sur le côté i (de pts[i] à pts[i+1]) ; 0 = aucun.
    Couleur par nombre de traits : 1 → vert, 2 → jaune, 3 → vert (sauf couleurs donné)."""
    n = len(pts)
    g = VGroup()
    for i, k in enumerate(ns):
        if not k:
            continue
        coul = (couleurs[i] if couleurs else (COTE_C if k != 2 else COTE2_C))
        g.add(codage_seg(pts[i], pts[(i + 1) % n], k, coul, lg, ecart, sw))
    return g


def chevrons(a, b, n=1, couleur=PARA_C, t=0.18, ecart=0.16, sw=5, pos=0.5):
    """Le signe « parallèle » sur [ab] : n petites pointes de flèche dans le sens a → b."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = (b - a) / np.linalg.norm(b - a)
    v = np.array([-u[1], u[0], 0.0])
    m = a + (b - a) * pos
    g = VGroup()
    for k in range(n):
        q = m + u * ecart * (k - (n - 1) / 2)
        g.add(VMobject(stroke_color=couleur, stroke_width=sw).set_points_as_corners(
            [q - u * t + v * t * 0.8, q, q - u * t - v * t * 0.8]))
    return g


def diagonale(a, b, couleur=DIAG_C, sw=5):
    return DashedLine(np.array(a, dtype=float), np.array(b, dtype=float), color=couleur, stroke_width=sw,
                      dash_length=0.14)


def diagonales(pts, couleur=DIAG_C, sw=5):
    return VGroup(diagonale(pts[0], pts[2], couleur, sw), diagonale(pts[1], pts[3], couleur, sw))


def verifier_codage(pts, droits=(), cotes=(), nom=""):
    """⛔⛔ Le dessin ne contredit jamais le codage : chaque coin codé droit l'est (à 1° près), deux côtés au même
    nombre de traits ont la même longueur (à 2 % près). Écrit « CODAGE FAUX … » sinon (à compter au dry run)."""
    n = len(pts)
    P_ = [np.array(p, dtype=float) for p in pts]
    ok = True
    for i in droits:
        u, v = P_[i - 1] - P_[i], P_[(i + 1) % n] - P_[i]
        ang = np.degrees(np.arccos(np.clip(u @ v / np.linalg.norm(u) / np.linalg.norm(v), -1, 1)))
        if abs(ang - 90) > 1:
            print(f"CODAGE FAUX {nom} : coin {i} codé droit, mesure {ang:.1f}°")
            ok = False
    long_ = [np.linalg.norm(P_[(i + 1) % n] - P_[i]) for i in range(n)]
    for k in set(x for x in cotes if x):
        ls = [long_[i] for i, x in enumerate(cotes) if x == k]
        if max(ls) > min(ls) * 1.02:
            print(f"CODAGE FAUX {nom} : côtés à {k} trait(s) de longueurs {[round(x, 2) for x in ls]}")
            ok = False
    return ok


def codages(pts, droits=(), cotes=(0, 0, 0, 0), nom="", taille=0.28):
    """Les codages d'une figure, VÉRIFIÉS : (petits carrés, traits des côtés)."""
    verifier_codage(pts, droits, cotes, nom)
    return VGroup(coins_droits(pts, droits, taille), codage_cotes(pts, cotes))


def figure_quad(pts, noms="ABCD", droits=(), cotes=(0, 0, 0, 0), couleur=QUAD_C, op=0.22, fs=40, nom="",
                ecart=0.2, taille=0.28):
    """La figure complète : fig[0] = quadrilatère, fig[1] = codages (carrés, traits), fig[2] = lettres."""
    cod = codages(pts, droits, cotes, nom or noms, taille)
    lettres = noms_sommets(pts, noms, fs, WHITE, ecart) if noms else VGroup()
    return VGroup(quad(pts, couleur, op), cod, lettres)


def etiquette_cote(s, a, b, fs=30, couleur=WHITE, dehors=None, ecart=0.16, pos=0.5, audit=True):
    """Une longueur posée À CÔTÉ du segment [ab], jamais dessus : décalage = demi-boîte projetée sur la normale
    + ecart, du côté opposé au point `dehors` (le centre de la figure, en général)."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = (b - a) / max(np.linalg.norm(b - a), 1e-6)
    nrm = np.array([-u[1], u[0], 0.0])
    m = a + (b - a) * pos
    if dehors is not None and (m - np.array(dehors, dtype=float)) @ nrm < 0:
        nrm = -nrm
    t = Text(s, font_size=fs, color=couleur, weight=BOLD)
    if not audit:
        hors_audit(t)
    demi = (t.width * abs(nrm[0]) + t.height * abs(nrm[1])) / 2
    return t.move_to(m + nrm * (demi + ecart))


def coller_ponct(lg, i):
    """La ponctuation lg[i] collée au morceau d'avant, posée sur sa LIGNE DE BASE (une virgule descend sous la
    ligne) ; la suite de la ligne suit (lot 3, symetrie_figure.py : « A' ˏ B' » flottait)."""
    p, c = lg[i - 1], lg[i]
    dx = p.get_right()[0] + 0.03 - c.get_left()[0]
    for m in lg[i:]:
        m.shift(RIGHT * dx)
    base = _base_ligne(p) if isinstance(p, Text) else p.get_bottom()[1]
    if getattr(c, "original_text", "") == ",":
        c.shift(UP * (base + c.height * 0.45 - c.get_top()[1]))
    else:
        c.shift(UP * (base - c.get_bottom()[1]))
    if i + 1 < len(lg):
        dx2 = c.get_right()[0] + 0.22 - lg[i + 1].get_left()[0]
        for m in lg[i + 1:]:
            m.shift(RIGHT * dx2)
    return lg


def etiquette(s, fs=30, couleur=WHITE, fond="#1e293b", bord=None):
    """Une étiquette (le nom écrit par le personnage) : texte sur un cartouche arrondi."""
    t = hors_audit(Text(s, font_size=fs, color=couleur, weight=BOLD))
    r = RoundedRectangle(width=t.width + 0.5, height=t.height + 0.36, corner_radius=0.14, fill_color=fond,
                         fill_opacity=1, stroke_color=bord or couleur, stroke_width=3).move_to(t)
    return VGroup(r, t)


class PaysageQuadri6e(PaysageSymetrie6e):
    """La base des 9 paysages quadrilatères : celle de la symétrie 6e (question au fil des lignes, Ti-Margo évitée,
    « Mets pause » dans la colonne, choixn sur lignes de base, phrase de réponse régulière, titre_haut, fin du
    26/11, CHAP par dry run), ceinture verte (bleue pour quadri-defi et quadri-familles)."""
    ceinture = "verte"
