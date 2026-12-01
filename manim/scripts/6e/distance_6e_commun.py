# distance_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 1 : DISTANCES (30/11/2026) :
# ce qui sert aux 4 paysages distance_definition (D1), distance_milieu (D2), distance_inegalite (D3),
# distance_defi (D4, ceinture bleue).
# Base : le commun AIRE 6e (aire_6e_commun.py → CM2 → CM1 → calcul posé : synchro au mot, audit,
# question-pause à gauche, LigneAlignee, finale_gauche), IMPORTÉ sans le modifier.
# Ici : l'identité, les personnages-métiers du lot (Léa, Nora, Malik, Noah), les outils de géométrie
# (point en croix, droite sans fin, segment, longueur, codage, ruban de mesure) et la fin du 26/11
# (ecran_fin de manim/fin_commune.py : « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 »).
# Voix : manim/voix/6e-distance-<ep>.json (validées par Frédéric le 30/11, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py distance:<ep> (⛔ jamais sans argument)
#   → manim/scripts/6e/distance_<ep>_marques.json.
# Code couleur de la série : la DROITE en bleu clair (sans fin), le SEGMENT en jaune, la LONGUEUR
# (un nombre) en vert ; les points en blanc, la croix « × » de la géométrie française.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from aire_6e_commun import *  # noqa: E402,F401,F403
from aire_6e_commun import PaysageAire6eG, aligner_base  # noqa: E402,F401
from fin_commune import mascotte_fin  # noqa: E402

DROITE_C = "#7dd3fc"    # la droite (AB) : bleu clair, elle ne s'arrête jamais
SEGMENT_C = "#facc15"   # le segment [AB] : jaune
LONGUEUR_C = "#4ade80"  # la longueur AB (un nombre) : vert
POINT_C = WHITE
RUBAN_C, RUBAN_B = "#fde047", "#a16207"  # le ruban de mesure (décamètre) de la géomètre
TERRAIN_C, TERRAIN_B = "#166534", "#052e16"


def croix(p, couleur=POINT_C, t=0.13, sw=5):
    """Un point de géométrie : une petite croix « × » centrée en p."""
    p = np.array(p, dtype=float)
    return VGroup(Line(p + P(-t, -t), p + P(t, t), stroke_color=couleur, stroke_width=sw),
                  Line(p + P(-t, t), p + P(t, -t), stroke_color=couleur, stroke_width=sw))


def point(p, nom, sens=DOWN, fs=40, couleur=POINT_C, buff=0.18):
    """La croix et sa lettre (hors audit : une lettre n'est pas un nombre). pt[0] = croix, pt[1] = lettre."""
    c = croix(p, couleur)
    lettre = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD)).next_to(c, sens, buff=buff)
    return VGroup(c, lettre)


def droite_par(a, b, x_min=-7.0, x_max=7.0, couleur=DROITE_C, sw=6):
    """La droite (AB) : la ligne qui passe par a et b, prolongée jusqu'aux bords x_min … x_max."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = (b - a) / np.linalg.norm(b - a)
    k1 = (x_min - a[0]) / u[0] if abs(u[0]) > 1e-6 else -8
    k2 = (x_max - a[0]) / u[0] if abs(u[0]) > 1e-6 else 8
    return Line(a + u * min(k1, k2), a + u * max(k1, k2), stroke_color=couleur, stroke_width=sw)


def segment(a, b, couleur=SEGMENT_C, sw=9):
    return Line(np.array(a, dtype=float), np.array(b, dtype=float), stroke_color=couleur, stroke_width=sw)


def bouts(a, b, couleur=SEGMENT_C, lg=0.22, sw=7):
    """Les deux petits traits perpendiculaires aux bouts d'un segment (ses extrémités)."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = (b - a) / np.linalg.norm(b - a)
    v = np.array([-u[1], u[0], 0.0]) * lg
    return VGroup(Line(a - v, a + v, stroke_color=couleur, stroke_width=sw),
                  Line(b - v, b + v, stroke_color=couleur, stroke_width=sw))


def codage_seg(a, b, n=1, couleur=WHITE, lg=0.17, ecart=0.1, sw=5):
    """Les n petits traits identiques au milieu d'un segment : même longueur."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = (b - a) / np.linalg.norm(b - a)
    v = np.array([-u[1], u[0], 0.0])
    m = (a + b) / 2
    return VGroup(*[Line(m + u * ecart * (k - (n - 1) / 2) - v * lg, m + u * ecart * (k - (n - 1) / 2) + v * lg,
                         stroke_color=couleur, stroke_width=sw) for k in range(n)])


def accolade(a, b, texte, sens=DOWN, fs=32, couleur=LONGUEUR_C, buff=0.12):
    """Une accolade sous (ou sur) le segment ab, avec sa mesure (hors audit : la mesure est redite ailleurs,
    ou bien le script la pose AU MOT). acc[0] = accolade, acc[1] = texte."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    br = BraceBetweenPoints(a, b, direction=sens, color=couleur, buff=buff)
    t = Text(texte, font_size=fs, color=couleur, weight=BOLD).next_to(br, sens, buff=0.08)
    return VGroup(br, t)


def ruban(a, b, couleur=RUBAN_C, bord=RUBAN_B, ep=0.16, dy=-0.32):
    """Le ruban du décamètre, tendu de a à b, un peu sous le segment : une bande jaune graduée."""
    a, b = np.array(a, dtype=float) + P(0, dy), np.array(b, dtype=float) + P(0, dy)
    L = np.linalg.norm(b - a)
    bande = Rectangle(width=L, height=ep, fill_color=couleur, fill_opacity=1, stroke_color=bord, stroke_width=2)
    grad = VGroup(*[Line(P(-L / 2 + L * k / 20, ep / 2), P(-L / 2 + L * k / 20, ep / 2 - (ep * 0.7 if k % 5 == 0
                                                                                               else ep * 0.4)),
                         stroke_color=bord, stroke_width=2) for k in range(21)])
    g = VGroup(bande, grad)
    g.rotate(np.arctan2(b[1] - a[1], b[0] - a[0])).move_to((a + b) / 2)
    return g


def borne(s=1.0, couleur="#e5e7eb", tete="#dc2626"):
    """Une borne de géomètre : un petit poteau blanc, la tête rouge."""
    pied = Polygon(P(-0.12 * s, -0.3 * s), P(0.12 * s, -0.3 * s), P(0.1 * s, 0.15 * s), P(-0.1 * s, 0.15 * s),
                   fill_color=couleur, fill_opacity=1, stroke_color="#475569", stroke_width=2)
    t = Circle(0.12 * s, fill_color=tete, fill_opacity=1, stroke_color="#7f1d1d", stroke_width=2) \
        .move_to(P(0, 0.2 * s))
    return VGroup(pied, t)


def chemin_courbe(a, b, haut=1.2, couleur=GRAY_B, sw=5):
    """Un chemin qui fait un détour entre a et b (pointillé) : « n'importe quel chemin »."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    m = (a + b) / 2 + P(0, haut)
    c = CubicBezier(a, a + (m - a) * 0.9 + P(-0.6, 0.4), b + (m - b) * 0.9 + P(0.6, 0.6), b)
    return DashedVMobject(c.set_stroke(couleur, sw), num_dashes=26)


# ── les personnages du lot (5 filles, 5 garçons avec le cercle) ─────────────

def lea(s=1.0):
    """Léa, géomètre : gilet orange fluo, casque blanc."""
    p = personne(peau="#f1c27d", tenue="#f97316", cheveux="#78350f", longs=True, s=s)
    p.add(casquette(p, "#f8fafc"))
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Rectangle(width=r * 2.2, height=r * 0.22, fill_color="#e5e7eb", fill_opacity=1, stroke_width=0)
          .move_to(c + DOWN * r * 2.6))  # la bande réfléchissante du gilet
    return p


def nora(s=1.0):
    """Nora, urbaniste : veste violette, un plan roulé sous le bras."""
    p = personne(peau="#8d5524", tenue="#7c3aed", cheveux="#111827", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    plan = RoundedRectangle(width=r * 0.5, height=r * 2.6, corner_radius=r * 0.2, fill_color="#e0f2fe",
                            fill_opacity=1, stroke_color="#0369a1", stroke_width=2).rotate(-0.5) \
        .move_to(c + DOWN * r * 3.2 + RIGHT * r * 1.6)
    p.add(plan)
    return p


def malik(s=1.0):
    """Malik, livreur à vélo : maillot vert, casque de vélo jaune, sac de livraison carré."""
    p = personne(peau="#a0662f", tenue="#16a34a", cheveux="#111827", s=s)
    p.add(casquette(p, "#facc15"))
    c, r = p.tete.get_center(), p.tete.width / 2
    sac_ = Square(r * 1.5, fill_color="#0ea5e9", fill_opacity=1, stroke_color="#075985", stroke_width=3) \
        .move_to(c + DOWN * r * 2.9 + LEFT * r * 1.9)
    p.add(sac_)
    return p


def noah(s=1.0):
    """Noah, télépilote de drone : blouson bleu, casque audio, la radiocommande en main."""
    p = personne(peau="#e0ac69", tenue="#1d4ed8", cheveux="#422006", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    arceau = Arc(radius=r * 1.12, start_angle=0.15, angle=PI - 0.3, stroke_color="#111827", stroke_width=6) \
        .move_to(c + UP * r * 0.55)
    ec = VGroup(*[RoundedRectangle(width=r * 0.4, height=r * 0.7, corner_radius=r * 0.15, fill_color="#111827",
                                   fill_opacity=1, stroke_width=0).move_to(c + RIGHT * k * r * 1.05)
                  for k in (-1, 1)])
    radio = RoundedRectangle(width=r * 1.6, height=r * 0.9, corner_radius=r * 0.15, fill_color="#334155",
                             fill_opacity=1, stroke_color="#94a3b8", stroke_width=2).move_to(c + DOWN * r * 3.0)
    ant = Line(radio.get_top() + RIGHT * r * 0.5, radio.get_top() + RIGHT * r * 0.7 + UP * r * 0.8,
               stroke_color="#94a3b8", stroke_width=3)
    p.add(arceau, ec, radio, ant)
    return p


def drone(s=1.0, couleur="#e5e7eb"):
    """Un drone vu de face : le corps, 2 bras, 2 hélices, la caméra."""
    corps = RoundedRectangle(width=0.7 * s, height=0.26 * s, corner_radius=0.1 * s, fill_color=couleur,
                             fill_opacity=1, stroke_color="#334155", stroke_width=2)
    bras = Line(P(-0.75 * s, 0.08 * s), P(0.75 * s, 0.08 * s), stroke_color="#334155", stroke_width=5)
    hel = VGroup(*[Ellipse(width=0.62 * s, height=0.1 * s, fill_color="#94a3b8", fill_opacity=0.9,
                           stroke_width=0).move_to(P(k * 0.75 * s, 0.2 * s)) for k in (-1, 1)])
    cam = Circle(0.08 * s, fill_color="#0f172a", fill_opacity=1, stroke_width=0).move_to(P(0, -0.2 * s))
    return VGroup(bras, hel, corps, cam)


class PaysageDistance6e(PaysageAire6eG):
    """La base des 4 épisodes : identité 6e, ceinture verte (bleue pour le défi), fin du 26/11."""
    identite = "Maths 6e — EleveAI"
    ceinture = "verte"

    def dire(self, nom, *a, **k):
        """Chaque voix d'écran imprime son instant (CHAP <clé> MM:SS) : les chapitres YouTube, lus au dry run."""
        if not nom.endswith(("b-reponse", "b-correction")):
            t = self.renderer.time
            print(f"CHAP {nom} {int(t // 60):02d}:{int(t % 60):02d}", flush=True)
        return super().dire(nom, *a, **k)

    def page_abonnement(self, voix):
        """⛔ La fin du 26/11 (REGLES.md, « La phrase de fin ») : « Entraîne-toi sur » + « eleveai.fr » encadré,
        puis « ou sur YouTube » + « @eleveai974 », Ti Margo en bas à droite ; ni pouce, ni commentaire, ni
        abonne-toi, ni cloche. (`fin_commune.ecran_fin` écrit encore la fin du 05/11 : pas utilisé ici.)
        Chaque ligne paraît quand la voix la dit ; l'écran tient 1,5 s après la voix."""
        self.clear()
        self.dire(voix)
        self.add(mascotte_fin("paysage"))
        entraine = self.t("Entraîne-toi sur", 50, JAUNE_TITRE).move_to(P(0, 2.45))
        site = self.t("eleveai.fr", 70, BLEU_CALCUL).move_to(P(0, 1.3))
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.28, stroke_width=4, corner_radius=0.12)
        yt = self.t("ou sur YouTube", 46, WHITE).move_to(P(0, -0.25))
        poignee = self.t("@eleveai974", 60, VERT_OK).move_to(P(0, -1.3))
        for m in (site, poignee):
            for f in m.get_family():
                f.sans_synchro = True
                f._pas_audit = True
        self.au_mot("Entraîne-toi")
        self.play(Write(entraine), run_time=0.6)
        self.au_mot("éleveai point")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(yt, shift=UP * 0.15), run_time=0.35)
        self.au_mot("éleveai neuf")
        self.play(FadeIn(poignee, scale=1.2), run_time=0.4)
        self.play(Indicate(poignee, color=VERT_OK, scale_factor=1.12), run_time=0.6)
        self.attendre_voix(marge=1.5)
