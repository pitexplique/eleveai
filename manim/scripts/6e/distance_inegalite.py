# distance_inegalite.py
# EleveAI — Maths 6e — série « 6e fin », lot 1 DISTANCES, épisode 03 : LE PLUS COURT CHEMIN
# (micro distance_inegalite : l'inégalité triangulaire), AVEC VOIX. Paysage 16:9, CEINTURE VERTE.
# Short jumeau : 6e-distance-inegalite-short (le raccourci par l'arbre : 30 + 40 = 70 > 50).
# Décor et métier : Malik, LIVREUR À VÉLO.
# Les figures sont À L'ÉCHELLE (triangles 3-4-5, 5-7-10, 4-5-6) : le détour se voit plus long.
# Écrans : garde (00), Malik (01), le détour 3 + 4 = 7 > 5 (02), la règle AC + CB ≥ AB, C qui bouge (03),
# l'égalité : C sur [AB] (04), QUESTION 1 (05, réponse B : sur le segment), piège 5 + 7 ≠ 10 (06),
# QUESTION 2 (07, réponse C : 3 km), défi (08 : AB = 6 avec 2 et 3, impossible), appris (09), fin (10).
# Voix : manim/voix/6e-distance-inegalite.json (validée le 30/11, Julie, débit −6) ;
# marques : distance_inegalite_marques.json (python manim/scripts/6e/aire_surface_marques.py distance:inegalite).
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/distance_inegalite.py DistanceInegalite6e
# python -m manim render -qh --disable_caching manim/scripts/6e/distance_inegalite.py DistanceInegalite6e -o eleveai-maths-6e-distance-inegalite --media_dir manim/scripts/6e/media-distance-03
# Sortie : manim/sorties/6e/maths/distance/03-inegalite/eleveai-maths-6e-distance-inegalite.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from distance_6e_commun import *  # noqa: E402,F403

DETOUR_C = ORANGE_RETENUE   # le chemin par C : orange
DROIT_C = LONGUEUR_C        # la ligne droite AB : verte


def sommet(a, b, ac, cb, haut=True):
    """Le point C tel que AC = ac et CB = cb (mêmes unités que la distance a-b à l'écran)."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    d = np.linalg.norm(b - a)
    x = (ac ** 2 - cb ** 2 + d ** 2) / (2 * d)
    y = np.sqrt(max(ac ** 2 - x ** 2, 0.0))
    u = (b - a) / d
    v = np.array([-u[1], u[0], 0.0])
    return a + u * x + v * (y if haut else -y)


def velo(s=1.0, couleur="#0ea5e9"):
    """Un petit vélo de livreur (de profil) avec sa caisse bleue."""
    r1 = Circle(0.22 * s, stroke_color=WHITE, stroke_width=4).move_to(P(-0.32 * s, 0))
    r2 = Circle(0.22 * s, stroke_color=WHITE, stroke_width=4).move_to(P(0.32 * s, 0))
    cadre = VMobject(stroke_color="#f97316", stroke_width=5).set_points_as_corners(
        [P(-0.32 * s, 0), P(-0.05 * s, 0.28 * s), P(0.32 * s, 0), P(0.05 * s, 0.0), P(-0.32 * s, 0)])
    caisse = Square(0.26 * s, fill_color=couleur, fill_opacity=1, stroke_color="#075985", stroke_width=2) \
        .move_to(P(-0.3 * s, 0.38 * s))
    return VGroup(r1, r2, cadre, caisse)


class DistanceInegalite6e(PaysageDistance6e):
    nom_voix = "6e-distance-inegalite"
    fichier_marques = "distance_inegalite_marques.json"
    ceinture = "verte"

    def triangle(self, a, b, c, fs=40, droit=True, detour=True, lettres=True):
        g = VGroup()
        if droit:
            g.add(segment(a, b, DROIT_C, 8))
        if detour:
            g.add(segment(a, c, DETOUR_C, 8), segment(c, b, DETOUR_C, 8))
        if lettres:
            g.add(point(a, "A", DOWN, fs), point(b, "B", DOWN, fs), point(c, "C", UP, fs))
        return g

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le plus court chemin", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Le plus court")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        q = self.bloc(["Pourquoi la ligne droite", "gagne toujours."], 40)
        q.move_to(P(0, 0.55)).align_to(P(-6.2, 0), LEFT)
        a, b = P(1.0, -0.6), P(5.6, -0.6)
        c = sommet(a, b, 2.6, 3.2)
        self.au_mot("Pourquoi")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(self.triangle(a, b, c, 34, droit=False)), run_time=0.5)
        self.au_mot("gagne toujours")
        self.play(FadeIn(q[1], shift=UP * 0.2), Create(segment(a, b, DROIT_C, 10)), run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Malik, livreur à vélo ──────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ma = malik(1.0).move_to(P(-5.3, 0.1))
        self.au_mot("Voici Malik")
        nom = self.t("Malik", 40, BLEU_CALCUL).next_to(ma, UP, buff=0.25)
        self.play(FadeIn(ma, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est livreur")
        met = self.t("livreur à vélo", 28, BLEU_CALCUL).next_to(ma, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b = P(-2.3, -1.1), P(4.6, -1.1)
        c = sommet(a, b, 3.6, 4.5)
        pa, pb, pc = point(a, "A"), point(b, "B"), point(c, "C", UP)
        v = velo(1.1).move_to(a + UP * 0.5)
        self.au_mot("Il part du point A")
        self.play(FadeIn(pa, scale=1.4), FadeIn(v, shift=RIGHT * 0.3), run_time=0.4)
        self.au_mot("livre au point B")
        self.play(FadeIn(pb, scale=1.4), run_time=0.35)
        self.au_mot("Passer par le point C")
        det = VGroup(DashedLine(a, c, stroke_color=DETOUR_C, stroke_width=6),
                     DashedLine(c, b, stroke_color=DETOUR_C, stroke_width=6))
        self.play(FadeIn(pc, scale=1.4), Create(det), run_time=0.6)
        self.au_mot("plus court ou plus long")
        q = self.t("Plus court ou plus long ?", 40, JAUNE_TITRE).move_to(P(1.2, 2.9))
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 02 : le détour 3 + 4 = 7 ────────────────────────────────────────────
    A2, B2 = P(-6.0, -1.3), P(-1.5, -1.3)   # 1 km = 0,9

    def ecran_detour(self):
        self.ecran("02-detour")
        a, b = self.A2, self.B2
        c = sommet(a, b, 2.7, 3.6)
        pa, pb = point(a, "A"), point(b, "B")
        self.add(pa, pb)
        xl = 0.4
        self.au_mot("En ligne droite")
        ab = segment(a, b, DROIT_C, 9)
        self.play(Create(ab), run_time=0.5)
        self.bring_to_front(pa, pb)
        self.au_mot("5 kilomètres")
        l1 = self.t("AB = 5 km", 42, DROIT_C)
        self.col(l1, 2.6, xl)
        c5 = Text("5 km", font_size=30, color=DROIT_C, weight=BOLD).next_to(ab, DOWN, buff=0.55)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(c5), run_time=0.4)
        self.au_mot("Par C")
        pc = point(c, "C", UP)
        ac, cb = segment(a, c, DETOUR_C, 9), segment(c, b, DETOUR_C, 9)
        self.play(FadeIn(pc, scale=1.4), run_time=0.3)
        self.au_mot("3 kilomètres")
        l2 = self.t("AC = 3 km", 42, DETOUR_C)
        self.col(l2, 1.75, xl)
        c3 = Text("3 km", font_size=30, color=DETOUR_C, weight=BOLD).move_to((a + c) / 2 + P(-0.6, 0.2))
        self.play(FadeIn(l2, shift=UP * 0.1), Create(ac), FadeIn(c3), run_time=0.45)
        self.au_mot("4 kilomètres")
        l3 = self.t("CB = 4 km", 42, DETOUR_C)
        self.col(l3, 0.9, xl)
        c4 = Text("4 km", font_size=30, color=DETOUR_C, weight=BOLD).move_to((c + b) / 2 + P(0.6, 0.25))
        self.play(FadeIn(l3, shift=UP * 0.1), Create(cb), FadeIn(c4), run_time=0.45)
        self.bring_to_front(pa, pb, pc)
        self.au_mot("3 plus 4")
        l4 = self.ligne([("3 + 4", BLEU_D), ("= 7 km", DETOUR_C)], 46, buff=0.3)
        self.col(l4, -0.15, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.3)
        v = velo(0.8).move_to(a + UP * 0.35)
        self.au_mot("7 kilomètres")
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(v), run_time=0.3)
        chemin = VMobject().set_points_as_corners([a, c, b]).shift(UP * 0.35)
        self.play(MoveAlongPath(v, chemin), run_time=1.0)
        self.au_mot("Le détour est")
        l5 = self.bloc(["7 km > 5 km :", "le détour est plus long."], 38, JAUNE_TITRE)
        self.col(l5, -1.55, xl)
        for f in l5[0].get_family():
            f._pas_audit = True
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.4)
        self.insister(l5, 1.08, 0.25)
        self.attendre_voix()

    # ── 03 : la règle (C bouge) ─────────────────────────────────────────────
    def ecran_regle(self):
        self.ecran("03-regle")
        a, b = P(-6.0, -1.3), P(-1.4, -1.3)
        t = ValueTracker(0.0)

        def c_de(x):
            return P(-3.7 + 1.8 * np.cos(x * 2.4), 0.9 + 0.9 * np.sin(x * 3.1))

        det = always_redraw(lambda: VGroup(segment(a, c_de(t.get_value()), DETOUR_C, 8),
                                           segment(c_de(t.get_value()), b, DETOUR_C, 8)))
        pc = always_redraw(lambda: croix(c_de(t.get_value()), JAUNE_TITRE))
        lc = always_redraw(lambda: Text("C", font_size=40, color=JAUNE_TITRE, weight=BOLD)
                           .next_to(c_de(t.get_value()), UP, buff=0.18))
        for m in (lc,):
            hors_audit(m)
        ab = segment(a, b, DROIT_C, 9)
        pa, pb = point(a, "A"), point(b, "B")
        self.add(ab, pa, pb)
        xl = 0.4
        self.au_mot("Pour n'importe quel")
        l1 = self.bloc(["Pour n'importe", "quel point C :"], 38)
        self.col(l1, 2.3, xl)
        self.add(det, pc, lc)
        self.play(FadeIn(l1, shift=UP * 0.1), t.animate.set_value(0.6), run_time=1.0, rate_func=linear)
        self.au_mot("A C plus C B est")
        fo = self.gros("AC + CB ≥ AB", JAUNE_TITRE, 48)
        self.col(fo, 0.85, xl)
        self.play(FadeIn(fo, scale=1.05), t.animate.set_value(1.2), run_time=1.0, rate_func=linear)
        self.au_mot("plus grand que")
        l2 = self.t("plus grand, ou égal", 34, GRAY_B)
        self.col(l2, 0.05, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), t.animate.set_value(1.8), run_time=1.0, rate_func=linear)
        self.au_mot("Le segment A B est")
        l3 = self.bloc(["Le segment [AB] est", "le plus court chemin."], 38, DROIT_C)
        self.col(l3, -1.5, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(ab, color=DROIT_C, scale_factor=1.06), run_time=0.5)
        self.attendre_voix()

    # ── 04 : l'égalité (C sur [AB]) ─────────────────────────────────────────
    def ecran_egalite(self):
        self.ecran("04-egalite")
        a, b = P(-6.0, -1.3), P(-1.4, -1.3)
        t = ValueTracker(0.0)
        c0, c1 = P(-3.3, 0.9), P(-3.3, -1.3)
        cc = lambda: c0 + (c1 - c0) * t.get_value()  # noqa: E731
        det = always_redraw(lambda: VGroup(segment(a, cc(), DETOUR_C, 8), segment(cc(), b, DETOUR_C, 8)))
        pc = always_redraw(lambda: croix(cc(), JAUNE_TITRE))
        lc = always_redraw(lambda: hors_audit(Text("C", font_size=40, color=JAUNE_TITRE, weight=BOLD)
                                              .next_to(cc(), UP, buff=0.18)))
        ab = segment(a, b, DROIT_C, 9)
        pa, pb = point(a, "A"), point(b, "B")
        self.add(ab, det, pa, pb, pc, lc)
        xl = 0.4
        self.au_mot("Et quand est-ce")
        l1 = self.t("Et quand est-ce égal ?", 40, JAUNE_TITRE)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("A C plus C B égale")
        fo = self.gros("AC + CB = AB", VERT_OK, 52)
        self.col(fo, 1.5, xl)
        self.play(FadeIn(fo, scale=1.2), run_time=0.4)
        self.au_mot("seulement si")
        l2 = self.bloc(["seulement si C est", "sur le segment [AB]."], 38)
        self.col(l2, 0.35, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), t.animate.set_value(1.0), run_time=1.2)
        self.au_mot("Alors, il n'y a")
        l3 = self.t("Aucun détour !", 44, VERT_OK)
        self.col(l3, -1.1, xl)
        self.play(FadeIn(l3, scale=1.2), Indicate(ab, color=VERT_OK, scale_factor=1.05), run_time=0.45)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.8, 1.3), P(-1.6, 1.3)
        pa, pb = point(a, "A", fs=34), point(b, "B", fs=34)
        qc = hors_audit(Text("C ?", font_size=40, color=JAUNE_TITRE, weight=BOLD)).move_to(P(-3.7, 2.4))
        s = segment(a, b, DROIT_C, 7)
        fig = VGroup(s, pa, pb, qc)
        c = a + (b - a) * 5 / 12

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        def apres(sc):
            pc = point(c, "C", UP, fs=34, couleur=JAUNE_TITRE)
            sc.play(FadeOut(qc), FadeIn(pc, scale=1.4), Indicate(s, color=VERT_OK, scale_factor=1.05), run_time=0.5)

        self.question_gauche("05-question", "05b-reponse",
                             ["AC = 5 cm, CB = 7 cm", "et AB = 12 cm.", "Où est le point C ?"],
                             [self.choix("hors du segment [AB]"), self.choix("sur le segment [AB]"),
                              self.choix("impossible à dire")], 1,
                             ["5 + 7 = 12 :", "AC + CB = AB.", "Donc C est sur le segment."],
                             0.15, mot_q="A C égale", autres_q=autres_q, autres_r=apres)

    # ── 06 : le piège (5 + 7 ≠ 10) ──────────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        k = 0.45
        a, b = P(-6.1, -1.4), P(-6.1 + 10 * k, -1.4)
        c = sommet(a, b, 5 * k, 7 * k)
        pa, pb, pc = point(a, "A"), point(b, "B"), point(c, "C", UP)
        ac, cb, ab = segment(a, c, DETOUR_C, 8), segment(c, b, DETOUR_C, 8), segment(a, b, DROIT_C, 8)
        xl = 0.3
        self.au_mot("A C égale 5")
        l1 = self.t("AC = 5 cm", 40, DETOUR_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(ac), FadeIn(pa), FadeIn(pc), run_time=0.4)
        self.au_mot("C B égale 7")
        l2 = self.t("CB = 7 cm", 40, DETOUR_C)
        self.col(l2, 1.5, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(cb), FadeIn(pb), run_time=0.4)
        self.au_mot("mais A B égale 10")
        l3 = self.t("mais AB = 10 cm", 40, DROIT_C)
        self.col(l3, 0.8, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(ab), run_time=0.4)
        self.bring_to_front(pa, pb, pc)
        self.au_mot("5 plus 7")
        l4 = self.ligne([("5 + 7", BLEU_D), ("= 12", DETOUR_C)], 44, buff=0.3)
        self.col(l4, -0.05, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.25)
        self.au_mot("7, 12")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("ce n'est pas 10")
        l5 = self.t("ce n'est pas 10 !", 40, ROUGE_ERREUR)
        self.col(l5, -0.8, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Donc C n'est pas")
        l6 = self.bloc(["Donc C n'est pas sur [AB] :", "il fait un détour."], 36, JAUNE_TITRE)
        self.col(l6, -1.95, xl)
        self.play(FadeIn(l6, shift=UP * 0.1), Indicate(pc, scale_factor=1.5), run_time=0.45)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        k = 0.6
        a, b = P(-5.6, 0.7), P(-5.6 + 6 * k, 0.7)
        c = sommet(a, b, 4 * k, 5 * k)
        fig = VGroup(self.triangle(a, b, c, 32),
                     hors_audit(Text("6 km", font_size=26, color=DROIT_C, weight=BOLD)).next_to(
                         Line(a, b), DOWN, buff=0.5),
                     hors_audit(Text("4 km", font_size=26, color=DETOUR_C, weight=BOLD)).move_to(
                         (a + c) / 2 + P(-0.55, 0.15)),
                     hors_audit(Text("5 km", font_size=26, color=DETOUR_C, weight=BOLD)).move_to(
                         (c + b) / 2 + P(0.55, 0.2)))

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        self.question_gauche("07-question", "07b-reponse",
                             ["En ligne droite : 6 km.", "Par C : 4 km, puis 5 km.",
                              "Combien de km en plus ?"],
                             [self.choix("9 km"), self.choix("1 km"), self.choix("3 km")], 2,
                             ["Par C : 4 + 5 = 9 km.", "9 − 6 = 3 km en plus."],
                             -0.2, couper={0: ("Par C : 4 + 5", "= 9 km."), 1: ("9 − 6", "= 3 km en plus.")},
                             mot_q="En ligne droite", autres_q=autres_q)

    # ── 08 : le défi (AB = 6 km, possible ?) ────────────────────────────────
    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        k = 0.75
        a = P(-6.0, -0.3)
        c = a + P(2 * k * 0.8, 2 * k * 0.6)
        b = c + P(3 * k * 0.8, -3 * k * 0.6)
        pa, pb, pc = point(a, "A"), point(b, "B"), point(c, "C", UP)
        xl = 0.4
        self.au_mot("A C égale 2")
        l1 = self.t("AC = 2 km", 40, DETOUR_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(segment(a, c, DETOUR_C, 8)), FadeIn(pa), FadeIn(pc),
                  run_time=0.4)
        self.au_mot("C B égale 3")
        l2 = self.t("CB = 3 km", 40, DETOUR_C)
        self.col(l2, 1.5, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(segment(c, b, DETOUR_C, 8)), FadeIn(pb), run_time=0.4)
        ma = malik(0.55).move_to(P(-4.6, -2.4))
        self.au_mot("Malik dit")
        self.play(FadeIn(ma, shift=UP * 0.2), run_time=0.3)
        self.au_mot("6 kilomètres")
        bulle = self.t("AB = 6 km", 40, DROIT_C)
        self.col(bulle, 0.55, xl)
        cadre = SurroundingRectangle(bulle, color=DROIT_C, buff=0.18, corner_radius=0.15)
        self.play(FadeIn(bulle, shift=UP * 0.1), Create(cadre), Create(DashedLine(a, b, stroke_color=DROIT_C,
                                                                                    stroke_width=6)), run_time=0.45)
        self.au_mot("Est-ce possible")
        q = self.t("Est-ce possible ?", 46, JAUNE_TITRE)
        self.col(q, -0.5, xl)
        self.play(FadeIn(q, scale=1.2), run_time=0.4)
        self.pause_defi(y=-1.75)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        k = 0.75
        a = P(-6.0, -0.3)
        t = ValueTracker(0.0)
        cc = lambda: a + P(2 * k, 0) + (P(2 * k * 0.8, 2 * k * 0.6) - P(2 * k, 0)) * (1 - t.get_value())  # noqa
        bb = lambda: a + P(5 * k, 0) + ((P(2 * k * 0.8, 2 * k * 0.6) + P(3 * k * 0.8, -3 * k * 0.6))  # noqa
                                         - P(5 * k, 0)) * (1 - t.get_value())
        fig = always_redraw(lambda: VGroup(segment(a, cc(), DETOUR_C, 8), segment(cc(), bb(), DETOUR_C, 8),
                                           croix(a), croix(cc()), croix(bb())))
        lab = always_redraw(lambda: VGroup(*[hors_audit(Text(n, font_size=40, color=WHITE, weight=BOLD))
                                             .next_to(p, d, buff=0.18) for n, p, d in
                                             (("A", a, DOWN), ("C", cc(), UP), ("B", bb(), DOWN))]))
        self.add(fig, lab)
        xl = 0.4
        self.au_mot("A B est le plus court")
        l1 = self.bloc(["AB est le plus court chemin :", "il ne peut pas dépasser AC + CB."], 34)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("il ne peut pas")
        self.play(FadeIn(l1[1], shift=UP * 0.1), t.animate.set_value(1.0), run_time=1.2)
        self.au_mot("2 plus 3")
        l2 = self.ligne([("2 + 3", BLEU_D), ("= 5 km", VERT_OK)], 46, buff=0.3)
        self.col(l2, 1.0, xl)
        self.play(FadeIn(l2[0], scale=1.2), run_time=0.25)
        self.au_mot("5 kilomètres")
        acc = accolade(a, a + P(5 * k, 0), "5 km au plus", DOWN, fs=28, buff=0.55)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(acc), run_time=0.35)
        self.au_mot("A B égale 6")
        l3 = self.t("AB = 6 km :", 42, DROIT_C)
        self.col(l3, -0.05, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("c'est impossible")
        l4 = self.gros("impossible !", ROUGE_ERREUR, 50)
        self.col(l4, -1.0, xl)
        self.play(FadeIn(l4, scale=1.2), run_time=0.4)
        self.insister(l4, 1.1, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b = P(-1.6, 0), P(1.6, 0)
        c = sommet(a, b, 1.6, 2.1)
        f1 = VGroup(segment(a, b, DROIT_C, 7), segment(a, c, DETOUR_C, 7), segment(c, b, DETOUR_C, 7),
                    croix(a), croix(b), croix(c))
        f2 = VGroup(segment(a, b, DROIT_C, 7), croix(a), croix(b), croix(P(-0.3, 0), JAUNE_TITRE))
        fig = VGroup(f1, f2).arrange(DOWN, buff=0.9)
        lignes = self.finale_gauche(fig, textes=[
            ("AC + CB ≥ AB, toujours.",),
            ("C'est égal seulement", "si C est sur [AB]."),
            ("La ligne droite est", "le plus court chemin.")],
            fs=36, xl=-2.4)
        self.add(fig)
        self.au_mot("A C plus C B")
        self.montrer_ligne(lignes[0], Indicate(f1, scale_factor=1.05))
        self.au_mot("C'est égal")
        self.montrer_ligne(lignes[1], Indicate(f2, scale_factor=1.05))
        self.au_mot("La ligne droite")
        self.montrer_ligne(lignes[2])
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_detour()
        self.ecran_regle()
        self.ecran_egalite()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.page_abonnement("10-abonne")
