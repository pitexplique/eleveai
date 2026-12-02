# bissectrice_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 2 (01/12/2026), le socle des 5 micros BISSECTRICE + ANGLES :
# bissectrice_definition (B1), bissectrice_construire (B2), bissectrice_probleme (B3), bissectrice_defi (B4),
# angle_relations (A1 : adjacents, supplémentaires, opposés par le sommet). Paysage Manim ; le short est un
# dessin animé Ti Margo (prototypes/ti-margo/films/6e-bissectrice*.js et 6e-angle-relations*.js).
# Base : cercle_6e_commun.py (lot 1, relu : questions au fil des lignes, Ti-Margo évitée, fin du 26/11,
# CHAP par dry run), IMPORTÉ sans le modifier ; outils d'angle de canvas_angles.py (lecture seule : Rapporteur).
# Voix : manim/voix/6e-bissectrice-<ep>.json, 6e-angle-relations.json (validées par Frédéric le 01/12, Julie −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py bissectrice:<ep>  (angle:relations pour A1)
#   → manim/scripts/6e/bissectrice_<ep>_marques.json, angle_relations_marques.json (⛔ jamais sans argument).
# Notation : la voix dit « l'angle x O y », « la demi-droite O z » ; l'écran écrit l'angle AVEC CHAPEAU
#   (angle_nom("x", "O", "y")) et [Oz) (dd_nom("O", "z")).
# Code couleur de la série : les côtés BLEUS, le sommet ROUGE (comme les angles 6e), la bissectrice VERTE ;
# deux angles ÉGAUX en CYAN (même couleur, même codage « / »), deux angles DIFFÉRENTS orange et rose.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F401,F403
from cercle_6e_commun import PaysageCercle6e  # noqa: E402,F401
from canvas_angles import Rapporteur, polaire, COTE, SOMMET  # noqa: E402,F401

BISSEC_C = "#4ade80"    # la bissectrice, verte
EGAL_C = "#22d3ee"      # deux angles égaux, cyan
ANG1_C = "#fb923c"      # un angle (différent), orange
ANG2_C = "#f472b6"      # l'autre angle (différent), rose
MUR_C = "#94a3b8"       # un mur, gris
FOND_ETIQ = "#0b1120"


def d2r(deg):
    return np.deg2rad(deg)


def pp(o, deg, r):
    """Le point à distance r de o, dans la direction deg (degrés, sens maths)."""
    return polaire(deg, r, o)


# ── les personnages-métiers du lot 2 (bissectrice + angles) ───────────────────────────────────

def victor(s=1.0):
    """Victor, éclairagiste : tee-shirt noir, casque audio (il règle les projecteurs en régie)."""
    p = personne(peau="#f1c27d", tenue="#1f2937", cheveux="#78350f", s=s)
    p.add(casque_audio(p))
    return p


def louise(s=1.0):
    """Louise, menuisière : salopette marron, crayon sur l'oreille (cheveux longs)."""
    p = personne(peau="#e0ac69", tenue="#92400e", cheveux="#111827", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Line(c + RIGHT * r * 0.75 + UP * r * 0.55, c + RIGHT * r * 1.45 + UP * r * 0.15, color="#facc15",
               stroke_width=6 * s))
    return p


def adam(s=1.0):
    """Adam, carreleur : tenue grise, casquette bleue."""
    p = personne(peau="#8d5524", tenue="#6b7280", cheveux="#111827", s=s)
    p.add(casquette(p, "#2563eb"))
    return p


def rose(s=1.0):
    """Rose, couturière : robe violette, mètre ruban jaune autour du cou."""
    p = personne(peau="#f1c27d", tenue="#7c3aed", cheveux="#b45309", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    for dx in (-0.55, 0.55):
        p.add(Line(c + DOWN * r * 1.05 + RIGHT * r * dx * 0.6, c + DOWN * r * 2.6 + RIGHT * r * dx,
                   color="#facc15", stroke_width=6 * s))
    return p


def ilyes(s=1.0):
    """Ilyes, coiffeur : tunique noire, cheveux courts bruns."""
    p = personne(peau="#c68642", tenue="#0f172a", cheveux="#3f2a14", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Line(c + DOWN * r * 1.15 + LEFT * r * 0.5, c + DOWN * r * 1.15 + RIGHT * r * 0.5, color="#e5e7eb",
               stroke_width=5 * s))
    return p


# ── les écritures : l'angle avec chapeau, la demi-droite [Oz) ──────────────────────────────────

def angle_nom(a, o, b, fs=36, couleur=WHITE, chapeau=None):
    """« x̂Oy » : les trois lettres (le sommet en rouge) sous un chapeau large. Hors audit (pas de nombre)."""
    g = VGroup(Text(a, font_size=fs, color=couleur, weight=BOLD), Text(o, font_size=fs, color=SOMMET, weight=BOLD),
               Text(b, font_size=fs, color=couleur, weight=BOLD)).arrange(RIGHT, buff=0.05 * fs / 36)
    for m in g:
        m.align_to(g, DOWN)
    h = fs / 36 * 0.16
    haut = g.get_top()[1] + 0.07 * fs / 36
    xg, xd = g.get_left()[0] + 0.02, g.get_right()[0] - 0.02
    ch = VMobject(stroke_color=chapeau or couleur, stroke_width=3.2 * fs / 36)
    ch.set_points_as_corners([P(xg, haut), P((xg + xd) / 2, haut + h), P(xd, haut)])
    r = VGroup(g, ch)
    return hors_audit(r)


def chapeauter(m, noms=("xOy", "xOz", "zOy", "yOz", "zOx", "xOt", "tOy")):
    """Pose le chapeau (large) sur chaque nom d'angle de trois lettres trouvé dans un Text (questions, choix,
    phrases écrites en texte simple). Le chapeau est ajouté AU Text : il bouge et s'efface avec lui."""
    if not isinstance(m, Text) or getattr(m, "_chapeau", False):
        return m
    s = m.original_text.replace(" ", "")
    if len(s) != len(m.submobjects):
        return m
    for nom in noms:
        i = s.find(nom)
        while i >= 0:
            ch = m.submobjects[i:i + 3]
            # (relecture HD 02/12) le chapeau reste sur les 3 lettres : il ne couvre plus la virgule ou le point
            # qui suit (le bras du « y » dépasse à droite), et il est plus bas (il ne touche plus la ligne du dessus)
            xg = ch[0].get_left()[0] + 0.12 * ch[0].width
            xd = ch[-1].get_right()[0] - 0.3 * ch[-1].width
            hh = max(c.get_top()[1] for c in ch)
            h = max(0.07, m.font_size / 36 * 0.12)
            cap = VMobject(stroke_color=ch[1].get_fill_color(), stroke_width=max(2.0, 3.2 * m.font_size / 36))
            cap.set_points_as_corners([P(xg, hh + 0.04), P((xg + xd) / 2, hh + 0.04 + h), P(xd, hh + 0.04)])
            cap._pas_audit = cap.sans_synchro = True
            m.add(cap)
            i = s.find(nom, i + 3)
    m._chapeau = True
    return m


def dd_nom(o, z, fs=36, couleur=BISSEC_C):
    """« [Oz) » : une demi-droite d'origine O. Hors audit."""
    return hors_audit(Text(f"[{o}{z})", font_size=fs, color=couleur, weight=BOLD))


_PLATS = set("abcdefhiklmnorstuvwxzABCDEFGHIKLMNOPRSTUVWXYZ0123456789")


def ligne_de_base(m):
    """La ligne de base d'un morceau : le bas de sa 1re lettre sans jambe (ni « [ », « ) », « g », « y »…).
    Un angle_nom : le bas de son O."""
    if isinstance(m, Text):
        s = m.original_text.replace(" ", "")
        if len(m.submobjects) >= len(s):
            for c, g in zip(s, m.submobjects):
                if c in _PLATS:
                    return g.get_bottom()[1]
        return m.get_bottom()[1]
    if isinstance(m, VGroup) and len(m) == 2 and isinstance(m[0], VGroup) and len(m[0]) == 3             and all(isinstance(x, Text) for x in m[0]):
        return ligne_de_base(m[0][1])
    return m.get_bottom()[1]


def morceaux_ligne(items, fs=34, buff=0.16, t=None):
    """Une ligne de morceaux : un texte (str ou (str, couleur)) ou un Mobject (angle_nom, dd_nom…), tous posés
    sur la MÊME ligne de base (relecture HD 02/12 : « [Oz) » en gras montait au-dessus de la ligne)."""
    out = VGroup()
    for it in items:
        if isinstance(it, Mobject):
            out.add(it)
        elif isinstance(it, tuple):
            out.add(t(it[0], fs, it[1]) if t else Text(it[0], font_size=fs, color=it[1]))
        else:
            out.add(t(it, fs) if t else Text(it, font_size=fs))
    out.arrange(RIGHT, buff=buff)
    base = ligne_de_base(out[0])
    for m in out:
        m.shift(UP * (base - ligne_de_base(m)))
    return out


# ── les dessins d'angle ────────────────────────────────────────────────────────────────────────

def demi(o, deg, L=3.0, couleur=COTE, sw=7):
    """Une demi-droite (un côté) de o, direction deg, longueur L."""
    return Line(o, pp(o, deg, L), color=couleur, stroke_width=sw)


def sommet_pt(o, nom="O", sens=None, fs=34, couleur=SOMMET):
    d = Dot(o, radius=0.09, color=couleur)
    if not nom:
        return VGroup(d)
    t = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD))
    t.next_to(d, sens if sens is not None else DL, buff=0.1)
    return VGroup(d, t)


def lettre_cote(o, deg, L, nom, fs=32, couleur=WHITE, cote=1, ecart=0.32):
    """La lettre d'un côté (x, y, z…), au bout du côté, décalée sur le côté (cote = +1 : à gauche du sens)."""
    b = pp(o, deg, L * 0.92)
    t = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD))
    t.move_to(pp(b, deg + 90 * cote, ecart))
    return t


def secteur(o, d1, d2, r=0.9, couleur=EGAL_C, op=0.35):
    """La surface de l'angle de d1 à d2 (degrés)."""
    a1, a2 = min(d1, d2), max(d1, d2)
    return AnnularSector(inner_radius=0, outer_radius=r, angle=d2r(a2 - a1), start_angle=d2r(a1), arc_center=o,
                         fill_color=couleur, fill_opacity=op, stroke_width=0)


def arc_angle(o, d1, d2, r=0.9, couleur=EGAL_C, sw=6):
    a1, a2 = min(d1, d2), max(d1, d2)
    return Arc(radius=r, start_angle=d2r(a1), angle=d2r(a2 - a1), arc_center=o, color=couleur, stroke_width=sw)


def codage(o, d1, d2, r=0.9, n=1, couleur=WHITE, sw=4, L=0.22):
    """Le codage « / » (ou « // ») au milieu de l'arc : deux angles qui ont le même codage sont égaux."""
    m = (d1 + d2) / 2
    g = VGroup()
    for k in range(n):
        dm = m + (k - (n - 1) / 2) * 5.0
        c = pp(o, dm, r)
        g.add(Line(pp(c, dm, -L / 2), pp(c, dm, L / 2), color=couleur, stroke_width=sw))
    return g


def angle_marque(o, d1, d2, r=0.9, couleur=EGAL_C, op=0.35, n=0, sw=6):
    """Secteur + arc (+ codage n traits) : un angle « colorié »."""
    g = VGroup(secteur(o, d1, d2, r, couleur, op), arc_angle(o, d1, d2, r, couleur, sw))
    if n:
        g.add(codage(o, d1, d2, r, n))
    return g


def coin_droit(o, d1, d2, c=0.38, couleur=EGAL_C, sw=5):
    """Le petit carré d'un angle droit, de d1 à d2 (d2 = d1 + 90)."""
    u, v = pp(ORIGIN, d1, 1), pp(ORIGIN, d2, 1)
    return VMobject(stroke_color=couleur, stroke_width=sw).set_points_as_corners(
        [o + u * c, o + (u + v) * c, o + v * c])


def etiq_angle(s, o, d1, d2, r=1.35, fs=30, couleur=WHITE, fond=True, audit=False):
    """L'étiquette d'une mesure, sur le milieu de l'angle, à r du sommet, HORS des côtés, sur un fond sombre."""
    t = Text(s, font_size=fs, color=couleur, weight=BOLD)
    t.move_to(pp(o, (d1 + d2) / 2, r))
    g = t
    if fond:
        bg = RoundedRectangle(width=t.width + 0.16, height=t.height + 0.12, corner_radius=0.06, fill_color=FOND_ETIQ,
                              fill_opacity=0.85, stroke_width=0).move_to(t)
        g = VGroup(bg, t)
    return g if audit else hors_audit(g)


def plier(scene, mob, o, deg_axe, run_time=1.4, rate_func=smooth):
    """Le PLIAGE : mob se replie le long de l'axe (o, deg_axe), comme une feuille qu'on plie (symétrie
    axiale jouée en 3D vue de face : la distance à l'axe passe de d à -d). mob est modifié."""
    o = np.array(o, dtype=float)
    u = pp(ORIGIN, deg_axe, 1.0)
    base = mob.copy()

    def f(m, a):
        k = 1 - 2 * a
        for sm, sb in zip(m.family_members_with_points(), base.family_members_with_points()):
            pts = sb.points.copy()
            d = pts - o
            proj = np.outer(d @ u, u)
            sm.points = o + proj + k * (d - proj)
    scene.play(UpdateFromAlphaFunc(mob, f), run_time=run_time, rate_func=rate_func)
    return mob


def tourner_dd(scene, mob, o, delta, run_time=1.0):
    """Tourne mob (une demi-droite…) de delta degrés autour du sommet o."""
    scene.play(Rotate(mob, angle=d2r(delta), about_point=o), run_time=run_time)
    return mob


# ── les objets des métiers ─────────────────────────────────────────────────────────────────────

def mur(o, deg, L=3.2, ep=0.22, couleur=MUR_C):
    """Un mur vu de dessus : une bande épaisse grise, de o dans la direction deg."""
    a, b = np.array(o, dtype=float), pp(o, deg, L)
    n = pp(ORIGIN, deg + 90, ep / 2)
    return Polygon(a - n, b - n, b + n, a + n, fill_color=couleur, fill_opacity=1, stroke_color="#475569",
                   stroke_width=2)


def projecteur(o, deg, s=1.0, couleur="#1f2937"):
    """Un projecteur de scène posé en o, tourné vers deg : le corps, la lentille jaune, le pied."""
    corps = RoundedRectangle(width=0.7 * s, height=0.42 * s, corner_radius=0.08 * s, fill_color=couleur,
                             fill_opacity=1, stroke_color="#64748b", stroke_width=3)
    lent = Ellipse(width=0.14 * s, height=0.38 * s, fill_color="#fde047", fill_opacity=1, stroke_width=0) \
        .move_to(RIGHT * 0.36 * s)
    g = VGroup(corps, lent).rotate(d2r(deg), about_point=ORIGIN)
    return g.shift(np.array(o) + pp(ORIGIN, deg, 0.35 * s))


def faisceau(o, deg, demi_ouv=9, L=3.0, couleur="#fde047", op=0.28):
    """Le faisceau de lumière : un cône pâle autour de la direction deg."""
    return AnnularSector(inner_radius=0.25, outer_radius=L, angle=d2r(2 * demi_ouv), start_angle=d2r(deg - demi_ouv),
                         arc_center=o, fill_color=couleur, fill_opacity=op, stroke_width=0)


def baguette(o, deg, L=3.0, ep=0.34, couleur="#b45309"):
    """Une baguette de bois (cadre), de o dans la direction deg, avec deux veines."""
    a, b = np.array(o, dtype=float), pp(o, deg, L)
    n = pp(ORIGIN, deg + 90, ep / 2)
    g = VGroup(Polygon(a - n, b - n, b + n, a + n, fill_color=couleur, fill_opacity=1, stroke_color="#78350f",
                       stroke_width=2))
    for k in (-0.3, 0.25):
        g.add(Line(a + n * k * 2 + pp(ORIGIN, deg, 0.3), b + n * k * 2 - pp(ORIGIN, deg, 0.3), color="#92400e",
                   stroke_width=2))
    return g


def carreaux(o, deg1, deg2, n=4, a=0.55, couleur="#e2e8f0"):
    """Le carrelage du coin : une grille de carreaux pâles dans l'angle (d'un coin droit)."""
    u, v = pp(ORIGIN, deg1, a), pp(ORIGIN, deg2, a)
    g = VGroup()
    for i in range(n):
        for j in range(n):
            c0 = np.array(o) + u * i + v * j
            g.add(Polygon(c0, c0 + u, c0 + u + v, c0 + v, fill_color=couleur, fill_opacity=0.18,
                          stroke_color="#64748b", stroke_width=1.5))
    return g


def ciseaux(o, deg1, deg2, L=2.6, couleur="#cbd5e1", anneau=0.32):
    """Des ciseaux ouverts : deux lames qui se croisent en o (la vis), chacune d'un bout à l'autre."""
    g = VGroup()
    for d in (deg1, deg2):
        a, b = pp(o, d, L), pp(o, d + 180, L * 0.55)
        g.add(Line(b, a, color=couleur, stroke_width=9))
        g.add(Circle(radius=anneau, color="#f97316", stroke_width=6).move_to(pp(o, d + 180, L * 0.55 + anneau - 0.02)))
    g.add(Dot(o, radius=0.1, color="#475569"))
    return g


class PaysageBissectrice6e(PaysageCercle6e):
    """La base des 5 paysages bissectrice + angles : celle du cercle 6e (questions au fil des lignes,
    Ti-Margo évitée, fin du 26/11, CHAP), ceinture verte (bleue pour bissectrice_defi)."""
    ceinture = "verte"

    def choix2(self, a, b, fs=28):
        """Un choix sur deux lignes (trop long pour la carte) : recopie de mediatrice_6e_commun.py."""
        g = VGroup(Text(a, font_size=fs, color=WHITE), Text(b, font_size=fs, color=WHITE)).arrange(
            DOWN, aligned_edge=LEFT, buff=0.32)  # (place pour le chapeau de xOy : relecture HD 02/12, 0,18 → 0,32)
        for m in g:
            m._bloc = True
        return hors_audit(g)

    def t(self, *a, **k):
        """Tout texte écrit par la scène reçoit le chapeau sur ses noms d'angle (xOy, xOz…)."""
        return chapeauter(super().t(*a, **k))

    def _disposer_q(self, question, choix, phrase):
        r = super()._disposer_q(question, choix, phrase)
        # (relève 01/12) question longue ou choix sur 2 lignes : « Mets pause » ne descend pas sous -3,2
        q, cartes, pause = r[1], r[2], r[3]
        col = VGroup(q, cartes, pause)
        if pause is not None and len(pause.get_family()) and pause.get_bottom()[1] < -3.2:
            haut = col.get_top()[1]
            col.scale((haut + 3.2) / (haut - pause.get_bottom()[1]), about_edge=UP)
        for g in r:
            if isinstance(g, Mobject):
                for f in g.get_family():
                    chapeauter(f)
        return r

    def lig(self, items, fs=34, buff=0.16):
        """Une ligne de morceaux (textes et angle_nom), alignés sur la base des textes."""
        return morceaux_ligne(items, fs, buff, t=self.t)

    def angle_xy(self, o, d1, d2, L=3.0, noms=("x", "O", "y"), sw=7, sens_o=None, fs=32):
        """Les deux côtés de l'angle x O y (sommet o) et leurs lettres : VGroup(c1, c2, sommet, lx, ly)."""
        c1, c2 = demi(o, d1, L, COTE, sw), demi(o, d2, L, COTE, sw)
        so = sommet_pt(o, noms[1], sens_o if sens_o is not None else pp(ORIGIN, (d1 + d2) / 2 + 180, 1), fs)
        lx = lettre_cote(o, d1, L, noms[0], fs, cote=-1 if d2 > d1 else 1)
        ly = lettre_cote(o, d2, L, noms[2], fs, cote=1 if d2 > d1 else -1)
        return VGroup(c1, c2, so, lx, ly)
