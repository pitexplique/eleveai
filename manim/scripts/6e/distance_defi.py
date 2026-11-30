# distance_defi.py
# EleveAI — Maths 6e — série « 6e fin », lot 1 DISTANCES, épisode 04 : DÉFIS DE DISTANCES
# (micro distance_defi : milieux emboîtés, points alignés), AVEC VOIX. Paysage 16:9, CEINTURE BLEUE.
# Short jumeau : 6e-distance-defi-short (le pont de 40 m).
# Décor et métier : Noah, TÉLÉPILOTE DE DRONE.
# Figures À L'ÉCHELLE : le terrain AB = 100 m, les villages 12 / 25 / 33 km.
# Écrans : garde (00), Noah (01), milieux emboîtés AN = 50 + 25 (02), le test des points alignés (03),
# les trois villages 12 + 25 ≠ 33 (04), QUESTION 1 (05, réponse C : 15 cm), piège (06),
# QUESTION 2 (07, réponse B : alignés), défi (08 : AB = 80, AP = 30 m), appris (09), fin (10).
# Voix : manim/voix/6e-distance-defi.json (validée le 30/11) ;
# marques : distance_defi_marques.json (python manim/scripts/6e/aire_surface_marques.py distance:defi).
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/distance_defi.py DistanceDefi6e
# python -m manim render -qh --disable_caching manim/scripts/6e/distance_defi.py DistanceDefi6e -o eleveai-maths-6e-distance-defi --media_dir manim/scripts/6e/media-distance-04
# Sortie : manim/sorties/6e/maths/distance/04-defi/eleveai-maths-6e-distance-defi.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from distance_6e_commun import *  # noqa: E402,F403

MIL_C = JAUNE_TITRE        # les milieux
PAS1_C = LONGUEUR_C        # la 1re étape (vert)
PAS2_C = ORANGE_RETENUE    # la 2e étape (orange)


def sommet(a, b, ac, cb, haut=True):
    """Le point C tel que AC = ac et CB = cb (mêmes unités que la distance a-b à l'écran)."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    d = np.linalg.norm(b - a)
    x = (ac ** 2 - cb ** 2 + d ** 2) / (2 * d)
    y = np.sqrt(max(ac ** 2 - x ** 2, 0.0))
    u = (b - a) / d
    v = np.array([-u[1], u[0], 0.0])
    return a + u * x + v * (y if haut else -y)


def etiquette(txt, p, fs=26, couleur=WHITE):
    return hors_audit(Text(txt, font_size=fs, color=couleur, weight=BOLD)).move_to(p)


class DistanceDefi6e(PaysageDistance6e):
    nom_voix = "6e-distance-defi"
    fichier_marques = "distance_defi_marques.json"
    ceinture = "bleue"

    def emboites(self, a, b, fs=36, noms=("A", "M", "N", "B")):
        """Le segment [AB], M milieu de [AB], N milieu de [MB] ; renvoie (groupe, m, n)."""
        a, b = np.array(a, dtype=float), np.array(b, dtype=float)
        m, n = (a + b) / 2, (3 * b + a) / 4
        s = segment(a, b, SEGMENT_C, 7)
        pts = VGroup(point(a, noms[0], DOWN, fs), point(m, noms[1], DOWN, fs, MIL_C),
                     point(n, noms[2], DOWN, fs, MIL_C), point(b, noms[3], DOWN, fs))
        return VGroup(s, pts), m, n

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis de distances", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Défis de distances")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        q = self.bloc(["Des milieux dans des milieux,", "et des points alignés."], 40)
        q.move_to(P(0, 0.55)).align_to(P(-6.2, 0), LEFT)
        a, b = P(1.6, -0.7), P(6.0, -0.7)
        fig, m, n = self.emboites(a, b, 30)
        self.au_mot("Des milieux")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(fig), run_time=0.5)
        self.au_mot("et des points alignés")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Noah, télépilote de drone ──────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        no = noah(1.0).move_to(P(-5.0, 0.1))
        self.au_mot("Voici Noah")
        nom = self.t("Noah", 40, BLEU_CALCUL).next_to(no, UP, buff=0.25)
        self.play(FadeIn(no, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est télépilote")
        met = self.t("télépilote de drone", 24, BLEU_CALCUL).next_to(no, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b = P(-2.0, -1.4), P(5.4, -1.4)
        terrain = Rectangle(width=7.4, height=1.5, fill_color="#166534", fill_opacity=0.55,
                            stroke_color=WHITE, stroke_width=3).move_to((a + b) / 2)
        rond = Circle(0.4, stroke_color=WHITE, stroke_width=3).move_to((a + b) / 2)
        mil = Line((a + b) / 2 + UP * 0.75, (a + b) / 2 + DOWN * 0.75, stroke_color=WHITE, stroke_width=3)
        pa, pb = point(a, "A", LEFT), point(b, "B", RIGHT)
        self.au_mot("Il filme un terrain")
        self.play(FadeIn(VGroup(terrain, rond, mil)), run_time=0.45)
        self.au_mot("de A à B")
        self.play(FadeIn(pa, scale=1.4), FadeIn(pb, scale=1.4), Create(segment(a, b, SEGMENT_C, 6)), run_time=0.5)
        dr = drone(1.0).move_to(a + UP * 2.4)
        self.au_mot("il place son drone")
        self.play(FadeIn(dr, shift=DOWN * 0.3), run_time=0.4)
        self.play(dr.animate.move_to((a + b) / 2 + UP * 2.4), run_time=1.0)
        self.au_mot("points bien précis")
        cible = croix((a + b) / 2, MIL_C, t=0.18, sw=6)
        self.play(FadeIn(cible, scale=1.6), Create(DashedLine(dr.get_bottom(), (a + b) / 2, stroke_color=MIL_C,
                                                              stroke_width=4)), run_time=0.45)
        self.attendre_voix()

    # ── 02 : des milieux emboîtés ───────────────────────────────────────────
    def ecran_emboites(self):
        self.ecran("02-emboites")
        a, b = P(-6.1, -0.9), P(-1.3, -0.9)
        m, n = (a + b) / 2, (3 * b + a) / 4
        pa, pb = point(a, "A"), point(b, "B")
        s = segment(a, b, SEGMENT_C, 7)
        self.add(s, pa, pb)
        xl = 0.4
        self.au_mot("100 mètres")
        l1 = self.t("AB = 100 m", 42, SEGMENT_C)
        self.col(l1, 2.6, xl)
        acc = accolade(a, b, "100 m", DOWN, fs=28, couleur=SEGMENT_C, buff=0.6)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(acc), run_time=0.4)
        self.au_mot("M est le milieu")
        pm = point(m, "M", DOWN, couleur=MIL_C)
        self.play(FadeIn(pm, scale=1.4), FadeIn(VGroup(codage_seg(a, m), codage_seg(m, b))), run_time=0.4)
        self.au_mot("A M égale 50")
        l2 = self.t("AM = 50 m", 42, PAS1_C)
        self.col(l2, 1.75, xl)
        am = segment(a, m, PAS1_C, 11).shift(UP * 0.45)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(am), run_time=0.45)
        self.au_mot("N est le milieu de M B")
        pn = point(n, "N", DOWN, couleur=MIL_C)
        self.play(FadeIn(pn, scale=1.4), run_time=0.35)
        self.au_mot("M N égale 25")
        l3 = self.t("MN = 25 m", 42, PAS2_C)
        self.col(l3, 0.9, xl)
        mn = segment(m, n, PAS2_C, 11).shift(UP * 0.45)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(mn), run_time=0.45)
        self.au_mot("A N égale 50")
        l4 = VGroup(self.t("AN = 50 + 25", 44, BLEU_D), self.t("= 75 m", 44, VERT_OK))
        self.col(l4[0], -0.15, xl)
        self.col(l4[1], -0.95, xl)
        self.play(FadeIn(l4[0], scale=1.15), run_time=0.3)
        self.au_mot("75 mètres")
        an = accolade(a, n, "AN = 75 m", UP, fs=28, couleur=VERT_OK, buff=0.8)
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(an), run_time=0.4)
        self.insister(l4, 1.08, 0.25)
        self.attendre_voix()

    # ── 03 : le test des points alignés ─────────────────────────────────────
    def ecran_alignes(self):
        self.ecran("03-alignes")
        a, b = P(-6.0, -0.4), P(-1.4, -0.4)
        c = a + (b - a) * 0.4
        pa, pb = point(a, "A"), point(b, "B")
        xl = 0.4
        self.au_mot("Trois points sont alignés")
        l1 = self.t("Trois points alignés :", 42, JAUNE_TITRE)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(pa), FadeIn(pb), run_time=0.4)
        self.au_mot("si l'un est sur le segment")
        pc = point(c, "C", UP, couleur=MIL_C)
        l2 = self.bloc(["l'un est sur le segment", "des deux autres."], 38)
        self.col(l2, 1.45, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(segment(a, b, SEGMENT_C, 7)), FadeIn(pc, scale=1.4),
                  run_time=0.5)
        self.bring_to_front(pa, pb, pc)
        self.au_mot("Le test")
        l3 = self.t("Le test :", 40, BLEU_CALCUL)
        self.col(l3, 0.2, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("la plus grande distance")
        l4 = self.bloc(["la plus grande distance", "= la somme", "des deux autres"], 36, VERT_OK)
        self.col(l4, -0.95, xl)
        a1 = accolade(a, c, "AC", UP, fs=28, couleur=PAS1_C, buff=0.3)
        a2 = accolade(c, b, "CB", UP, fs=28, couleur=PAS2_C, buff=0.3)
        a3 = accolade(a, b, "AB = AC + CB", DOWN, fs=28, couleur=VERT_OK, buff=0.55)
        self.play(FadeIn(l4[0], shift=UP * 0.1), FadeIn(a3), run_time=0.4)
        self.au_mot("égale la somme")
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(l4[2], shift=UP * 0.1), FadeIn(a1), FadeIn(a2), run_time=0.4)
        self.insister(l4, 1.06, 0.25)
        self.attendre_voix()

    # ── 04 : les trois villages ─────────────────────────────────────────────
    def ecran_exemple(self):
        self.ecran("04-exemple")
        k = 0.14
        p, j = P(-5.9, -1.2), P(-5.9 + 33 * k, -1.2)
        t = sommet(p, j, 12 * k, 25 * k)
        xl = 0.2
        fs = 32
        cp, ct, cj = croix(p), croix(t, MIL_C), croix(j)
        np_ = etiquette("Saint-Pierre", p + P(0.75, -0.42), 24)
        nt = etiquette("Le Tampon", t + P(0, 0.42), 24, MIL_C)
        nj = etiquette("Saint-Joseph", j + P(-0.6, -0.42), 24)
        self.au_mot("Trois villages")
        l0 = self.t("Trois villages", 42, JAUNE_TITRE)
        self.col(l0, 2.65, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), FadeIn(VGroup(cp, ct, cj, np_, nt, nj)), run_time=0.45)
        self.au_mot("12 kilomètres")
        l1 = self.t("Saint-Pierre → Le Tampon : 12 km", fs, PAS1_C)
        self.col(l1, 1.85, xl)
        for f in l1.get_family():
            f.sans_synchro = True
        self.play(FadeIn(l1, shift=UP * 0.1), Create(segment(p, t, PAS1_C, 7)),
                  FadeIn(etiquette("12", (p + t) / 2 + P(-0.35, 0.1), 26, PAS1_C)), run_time=0.4)
        self.au_mot("25 kilomètres")
        l2 = self.t("Le Tampon → Saint-Joseph : 25 km", fs, PAS2_C)
        self.col(l2, 1.2, xl)
        for f in l2.get_family():
            f.sans_synchro = True
        self.play(FadeIn(l2, shift=UP * 0.1), Create(segment(t, j, PAS2_C, 7)),
                  FadeIn(etiquette("25", (t + j) / 2 + P(0.3, 0.3), 26, PAS2_C)), run_time=0.4)
        self.au_mot("33 kilomètres")
        l3 = self.t("Saint-Pierre → Saint-Joseph : 33 km", fs, SEGMENT_C)
        self.col(l3, 0.55, xl)
        for f in l3.get_family():
            f.sans_synchro = True
        self.play(FadeIn(l3, shift=UP * 0.1), Create(segment(p, j, SEGMENT_C, 7)),
                  FadeIn(etiquette("33", (p + j) / 2 + P(0, -0.75), 26, SEGMENT_C)), run_time=0.4)
        self.bring_to_front(cp, ct, cj)
        self.au_mot("12 plus 25")
        l4 = self.ligne([("12 + 25", BLEU_D), ("= 37", VERT_OK)], 44, buff=0.3)
        self.col(l4, -0.4, xl)
        self.play(FadeIn(l4[0], scale=1.15), run_time=0.3)
        self.au_mot("25, 37")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("ce n'est pas 33")
        l5 = self.t("37 ≠ 33", 44, ROUGE_ERREUR)
        self.col(l5, -1.3, xl)
        self.play(FadeIn(l5, scale=1.15), run_time=0.3)
        self.au_mot("Ils ne sont pas alignés")
        l6 = self.t("Ils ne sont pas alignés.", 40, JAUNE_TITRE)
        self.col(l6, -2.15, xl)
        self.play(FadeIn(l6, shift=UP * 0.1), Indicate(ct, scale_factor=1.6), run_time=0.45)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C : 15 cm) ─────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.9, 1.2), P(-1.5, 1.2)
        fig, m, n = self.emboites(a, b, 32)
        a20 = hors_audit(accolade(a, b, "20 cm", UP, fs=26, couleur=SEGMENT_C, buff=0.25))

        def autres_q(sc):
            sc.play(FadeIn(fig), FadeIn(a20), run_time=0.35)

        def apres(sc):
            r1 = hors_audit(accolade(a, m, "10", DOWN, fs=26, couleur=PAS1_C, buff=0.6))
            r2 = hors_audit(accolade(m, n, "5", DOWN, fs=26, couleur=PAS2_C, buff=0.6))
            sc.play(FadeIn(r1), FadeIn(r2), run_time=0.45)

        self.question_gauche("05-question", "05b-reponse",
                             ["AB = 20 cm. M milieu de [AB],", "N milieu de [MB].", "Combien mesure AN ?"],
                             [self.choix("10 cm"), self.choix("5 cm"), self.choix("15 cm")], 2,
                             ["AM = 10, MN = 5.", "AN = 10 + 5 = 15 cm."],
                             -0.55, couper={1: ("AN = 10 + 5", "= 15 cm.")},
                             mot_q="A B égale 20", autres_q=autres_q, autres_r=apres)

    # ── 06 : le piège (pas la moitié de AB) ─────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        a, b = P(-6.1, -0.6), P(-1.3, -0.6)
        fig, m, n = self.emboites(a, b, 34)
        self.add(fig)
        xl = 0.3
        self.au_mot("N est le milieu de M B")
        l1 = self.bloc(["N est le milieu de [MB],", "pas de [AB]."], 38)
        self.col(l1, 2.0, xl)
        mb = segment(m, b, PAS2_C, 11).shift(UP * 0.45)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(mb), run_time=0.4)
        self.au_mot("pas de A B")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("A N n'est pas la moitié")
        l2 = self.t("AN n'est pas la moitié de AB !", 36, ROUGE_ERREUR)
        self.col(l2, 0.75, xl)
        barre = Line(m + DOWN * 0.55 + LEFT * 0.25, m + DOWN * 1.05 + RIGHT * 0.25, stroke_color=ROUGE_ERREUR,
                     stroke_width=7)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(fig[1][2], color=ROUGE_ERREUR, scale_factor=1.5),
                  run_time=0.45)
        self.au_mot("On avance étape par étape")
        l3 = self.t("Étape par étape :", 40, JAUNE_TITRE)
        self.col(l3, -0.3, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("A M, puis M N")
        l4 = self.ligne([("AM", PAS1_C), (", puis", WHITE), ("MN", PAS2_C)], 42, buff=0.22)
        self.col(l4, -1.25, xl)
        am = segment(a, m, PAS1_C, 11).shift(DOWN * 1.15)
        mn = segment(m, n, PAS2_C, 11).shift(DOWN * 1.15)
        self.play(FadeOut(mb), FadeIn(l4, shift=UP * 0.1), Create(am), run_time=0.4)
        self.play(Create(mn), run_time=0.35)
        del barre
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B : alignés) ───────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        k = 0.42
        e, g = P(-5.9, 1.0), P(-5.9 + 10 * k, 1.0)
        f = e + (g - e) * 0.4
        pe, pg = point(e, "E", DOWN, 32), point(g, "G", DOWN, 32)
        pf = point(f, "F", DOWN, 32, MIL_C)
        fig = VGroup(pe, pg, pf,
                     etiquette("4 cm", (e + f) / 2 + P(0, 0.45), 24, PAS1_C),
                     etiquette("6 cm", (f + g) / 2 + P(0, 0.45), 24, PAS2_C))

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        def apres(sc):
            sc.play(Create(segment(e, g, VERT_OK, 6)), run_time=0.45)
            sc.bring_to_front(pe, pg, pf)

        self.question_gauche("07-question", "07b-reponse",
                             ["EF = 4 cm, FG = 6 cm", "et EG = 10 cm.", "E, F, G alignés ?"],
                             [self.choix("non, jamais"), self.choix("oui, F est sur [EG]"),
                              self.choix("on ne peut pas savoir")], 1,
                             ["4 + 6 = 10 : EF + FG = EG.", "F est sur [EG] : alignés."],
                             0.15, couper={0: ("4 + 6 = 10 :", "EF + FG = EG.")},
                             mot_q="E F égale", autres_q=autres_q, autres_r=apres)

    # ── 08 : le défi (AB = 80, AP = ?) ──────────────────────────────────────
    A8, B8 = P(-6.1, -0.5), P(-0.9, -0.5)

    def fig_defi(self, fs=34):
        a, b = self.A8, self.B8
        m = (a + b) / 2
        n = (a + m) / 2
        p = (n + m) / 2
        return a, b, m, n, p

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, m, n, p = self.fig_defi()
        pa, pb = point(a, "A", DOWN, 34), point(b, "B", DOWN, 34)
        xl = 0.5
        self.au_mot("80 mètres")
        l1 = self.t("AB = 80 m", 40, SEGMENT_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(segment(a, b, SEGMENT_C, 7)), FadeIn(pa), FadeIn(pb),
                  run_time=0.45)
        self.au_mot("M est le milieu de A B")
        l2 = self.t("M milieu de [AB]", 38)
        self.col(l2, 1.45, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(point(m, "M", DOWN, 34, MIL_C), scale=1.4), run_time=0.35)
        self.au_mot("N est le milieu de A M")
        l3 = self.t("N milieu de [AM]", 38)
        self.col(l3, 0.75, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(point(n, "N", DOWN, 34, MIL_C), scale=1.4), run_time=0.35)
        self.au_mot("P est le milieu de N M")
        l4 = self.t("P milieu de [NM]", 38)
        self.col(l4, 0.05, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(point(p, "P", UP, 34, VERT_OK), scale=1.4), run_time=0.35)
        self.au_mot("Combien mesure A P")
        q = self.t("AP = ?", 50, JAUNE_TITRE)
        self.col(q, -0.85, xl)
        dr = drone(0.8).move_to(p + UP * 1.6)
        self.play(FadeIn(q, scale=1.2), FadeIn(dr, shift=DOWN * 0.2), run_time=0.4)
        self.pause_defi(y=-2.0)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, m, n, p = self.fig_defi()
        self.add(segment(a, b, SEGMENT_C, 7), point(a, "A", DOWN, 34), point(b, "B", DOWN, 34),
                 point(m, "M", DOWN, 34, MIL_C), point(n, "N", DOWN, 34, MIL_C), point(p, "P", UP, 34, VERT_OK))
        xl = 0.5
        self.au_mot("A M égale 40")
        l1 = self.t("AM = 40 m", 40, SEGMENT_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1),
                  FadeIn(hors_audit(accolade(a, m, "40", DOWN, fs=26, couleur=SEGMENT_C, buff=0.65))), run_time=0.4)
        self.au_mot("A N égale 20")
        l2 = self.t("AN = 20 m", 40, PAS1_C)
        self.col(l2, 1.45, xl)
        an = segment(a, n, PAS1_C, 11).shift(UP * 0.45)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(an), run_time=0.4)
        self.au_mot("N P égale 10")
        l3 = self.t("NP = 10 m", 40, PAS2_C)
        self.col(l3, 0.7, xl)
        np_ = segment(n, p, PAS2_C, 11).shift(UP * 0.45)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(np_), run_time=0.4)
        self.au_mot("A P égale 20")
        l4 = VGroup(self.t("AP = 20 + 10", 44, BLEU_D), self.t("= 30 m", 44, VERT_OK))
        self.col(l4[0], -0.15, xl)
        self.col(l4[1], -0.95, xl)
        self.play(FadeIn(l4[0], scale=1.15), run_time=0.3)
        self.au_mot("30 mètres")
        acc = accolade(a, p, "AP = 30 m", UP, fs=28, couleur=VERT_OK, buff=0.95)
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(acc), run_time=0.4)
        self.insister(l4, 1.1, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b = P(-1.7, 0), P(1.7, 0)
        m, n = (a + b) / 2, (a + 3 * b) / 4
        f1 = VGroup(segment(a, b, SEGMENT_C, 7), croix(a), croix(b), croix(m, MIL_C), croix(n, MIL_C),
                    segment(a, m, PAS1_C, 9).shift(UP * 0.3), segment(m, n, PAS2_C, 9).shift(UP * 0.3))
        c = a + (b - a) * 0.4
        f2 = VGroup(segment(a, b, VERT_OK, 7), croix(a), croix(b), croix(c, MIL_C))
        fig = VGroup(f1, f2).arrange(DOWN, buff=1.0)
        lignes = self.finale_gauche(fig, textes=[
            ("Milieux emboîtés :", "étape par étape, une moitié à la fois."),
            ("Trois points sont alignés quand", "la plus grande distance"),
            ("= la somme des deux autres.",)],
            fs=34, xl=-2.6)
        self.add(fig)
        self.au_mot("Des milieux emboîtés")
        self.montrer_ligne(lignes[0], Indicate(f1, scale_factor=1.05))
        self.au_mot("Trois points sont alignés")
        self.montrer_ligne(lignes[1], Indicate(f2, scale_factor=1.05))
        self.au_mot("égale la somme")
        self.montrer_ligne(lignes[2])
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_emboites()
        self.ecran_alignes()
        self.ecran_exemple()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.page_abonnement("10-abonne")
