# circonscrit_concourantes.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, CERCLE CIRCONSCRIT CC1 : LES TROIS MÉDIATRICES SONT CONCOURANTES
# (micro circonscrit_concourantes), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau :
# 6e-circonscrit-concourantes-short (les trois copains qui jouent au loup).
# Décor et métier : Nina, ANIMATRICE DE COLONIE (le mât du drapeau à égale distance de trois tentes).
# Deux médiatrices se coupent en O ; OA = OB = OC ; la troisième passe aussi par O ; O peut être dehors.
# Q1 C (en un même point), Q2 A (OC = OA = 5 m).
# Voix : manim/voix/6e-circonscrit-concourantes.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py circonscrit:concourantes
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/circonscrit_concourantes.py CirconscritConcourantes6e
# python -m manim render -qh --disable_caching manim/scripts/6e/circonscrit_concourantes.py CirconscritConcourantes6e -o eleveai-maths-6e-circonscrit-concourantes --media_dir manim/scripts/6e/media-circonscrit-01
# Sortie : manim/sorties/6e/maths/circonscrit/01-concourantes/eleveai-maths-6e-circonscrit-concourantes.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from circonscrit_6e_commun import *  # noqa: E402,F403
from circonscrit_6e_commun import _n, _u  # noqa: E402


BAS_O = np.array([0.5, -0.87, 0])


class CirconscritConcourantes6e(PaysageCirconscrit6e):
    nom_voix = "6e-circonscrit-concourantes"
    fichier_marques = "circonscrit_concourantes_marques.json"
    ceinture = "verte"

    def tentes(self, a, b, c, s=0.7, noms=True, fs=34, sb=DR):
        g = VGroup(*[tente(s).move_to(x, aligned_edge=DOWN) for x in (a, b, c)])
        if noms:
            g.add(point(a, "A", DL, fs), point(b, "B", sb, fs), point(c, "C", UL, fs))
        return g

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Les trois médiatrices d'un triangle", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Les trois médiatrices")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        a, b, c = P(1.4, -1.1), P(5.0, -0.8), P(2.7, 1.6)
        o = centre_3(a, b, c)
        tri = triangle(a, b, c)
        q = self.bloc(["Elles se coupent toutes", "en un même point."], 38)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(tri), run_time=0.4)
        self.au_mot("Elles se coupent")
        self.play(FadeIn(q[0], shift=UP * 0.2), Create(self.trois_med(a, b, c, o, 0.45, 0.55)), run_time=0.7)
        self.au_mot("en un même point")
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeIn(Dot(o, radius=0.11, color=WHITE), scale=2), run_time=0.4)
        self.play(Flash(o, color=WHITE, line_length=0.3, num_lines=12), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Nina, animatrice de colonie ────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        nn = nina(1.3).move_to(P(-4.55, -0.4))
        self.au_mot("Voici Nina")
        nom = self.t("Nina", 40, BLEU_CALCUL).next_to(nn, UP, buff=0.35)
        self.play(FadeIn(nn, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est animatrice")
        met = self.t("animatrice de colonie", 24, BLEU_CALCUL).next_to(nn, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b, c = P(-1.4, -2.1), P(4.5, -1.6), P(1.6, 1.8)  # (relecture HD) A à −1,4 : sa lettre restait hors du pré
        pre = Rectangle(width=8.0, height=6.2, fill_color="#166534", fill_opacity=0.35, stroke_width=0).move_to(P(1.4, -0.3))
        self.au_mot("Trois tentes")
        tg = self.tentes(a, b, c, noms=False)
        self.play(FadeIn(pre), LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in tg], lag_ratio=0.3), run_time=0.8)
        self.au_mot("A, B et C")
        pts = VGroup(point(a, "A", DL, 36), point(b, "B", DR, 36), point(c, "C", UL, 36))
        self.play(LaggedStart(*[FadeIn(x) for x in pts], lag_ratio=0.3), run_time=0.6)
        self.au_mot("forment un triangle")
        tri = DashedLine(a, b, color=TRI_C, stroke_width=4), DashedLine(b, c, color=TRI_C, stroke_width=4), \
            DashedLine(c, a, color=TRI_C, stroke_width=4)
        self.play(*[Create(x) for x in tri], run_time=0.5)
        self.au_mot("le mât du drapeau")
        mt = mat_drapeau(0.9).move_to(P(1.2, -1.2), aligned_edge=DOWN)
        qm = hors_audit(Text("?", font_size=52, color=JAUNE_TITRE, weight=BOLD)).next_to(mt, RIGHT, buff=0.1)
        self.play(FadeIn(mt, shift=DOWN * 0.3), FadeIn(qm, scale=1.5), run_time=0.45)
        self.play(VGroup(mt, qm).animate.shift(RIGHT * 1.2 + UP * 0.5), run_time=0.5)
        self.play(VGroup(mt, qm).animate.shift(LEFT * 1.6 + UP * 0.2), run_time=0.5)
        self.attendre_voix()

    # (relecture -ql) la lettre O sous O, un peu à droite : entre la médiatrice de [AB] et le pointillé OB
    # ── la figure des écrans 02 → 04 ────────────────────────────────────────
    def fig_tri(self):
        # triangle QUELCONQUE : s'il est presque équilatéral, chaque médiatrice passe par le sommet d'en face
        # et les pointillés OA, OB, OC se cachent sous les médiatrices.
        a, b, c = P(-5.75, -1.4), P(-0.55, -1.6), P(-4.75, 2.5)
        return a, b, c, centre_3(a, b, c)

    # ── 02 : la médiatrice de [AB], au compas ───────────────────────────────
    def ecran_deux_points(self):
        self.ecran("02-deux-points")
        a, b, c, o = self.fig_tri()
        self.add(self.tentes(a, b, c, 0.5, sb=DOWN))
        xl = 0.3
        self.au_mot("D'abord, A et B")
        l0 = self.t("D'abord, A et B.", 40, JAUNE_TITRE)
        self.col(l0, 2.4, xl)
        sab = Line(a, b, color=TRI_C, stroke_width=5)
        self.play(FadeIn(l0, shift=UP * 0.1), Create(sab), run_time=0.45)
        self.au_mot("Les points à égale distance")
        l1 = self.bloc(["Les points à égale distance", "de A et de B sont sur la", "médiatrice du segment [AB]."], 32)
        l1[2].set_color(MED_C)
        self.col(l1, 1.05, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("de A et de B")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("médiatrice du segment")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Nina la trace")
        l2 = self.t("Nina la trace :", 36, MED_C)
        self.col(l2, -0.5, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.25)
        arcs_mediatrice(self, a, b, 2.8, 0.55, run_time=0.4, h=1.0)
        m1 = med_par(o, a, b, 1.6, 1.3)
        self.play(Create(m1), run_time=0.5)
        self.play(Create(codage_moities(a, b)), Create(angle_droit((a + b) / 2, _u(a, b), _n(a, b), 0.25)), run_time=0.3)
        self.attendre_voix()

    # ── 03 : la médiatrice de [BC] ; OA = OB = OC ───────────────────────────
    def ecran_trois(self):
        self.ecran("03-trois")
        a, b, c, o = self.fig_tri()
        m1 = med_par(o, a, b, 1.6, 1.3)
        self.add(self.tentes(a, b, c, 0.5, sb=DOWN), m1)
        xl = 0.3
        self.au_mot("Puis la médiatrice")
        l1 = self.bloc(["Puis la médiatrice", "du segment [BC]."], 36, MED2_C)
        self.col(l1, 2.5, xl)
        m2 = med_par(o, b, c, 1.5, 1.6, MED2_C)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(Line(b, c, color=TRI_C, stroke_width=5)), run_time=0.4)
        self.play(Create(m2), run_time=0.5)
        self.au_mot("Les deux médiatrices")
        l2 = self.bloc(["Les deux médiatrices se", "coupent en un point O."], 32)
        self.col(l2, 1.2, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("coupent en un point O")
        po = centre_o(o, BAS_O, 38)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(po, scale=1.8), run_time=0.4)
        self.au_mot("O A égale O B")
        sa, sb, sc = pointille(o, a), pointille(o, b), pointille(o, c)
        l3 = self.ligne([("OA = OB,", MED_C), ("et OB = OC.", MED2_C)], 32)
        self.col(l3, 0.15, xl)
        self.play(Create(sa), Create(sb), FadeIn(l3[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("et O B égale O C")
        self.play(Create(sc), FadeIn(l3[1], shift=UP * 0.1), run_time=0.45)
        self.au_mot("Donc O A, O B et O C")
        l4 = self.bloc(["Donc OA, OB et OC", "sont égales."], 32, RAY_C)
        self.col(l4, -0.95, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), *[Create(codage_seg(o, x, 1, RAY_C)) for x in (a, b, c)], run_time=0.45)
        self.attendre_voix()

    # ── 04 : la troisième passe aussi : concourantes ────────────────────────
    def ecran_concourantes(self):
        self.ecran("04-concourantes")
        a, b, c, o = self.fig_tri()
        # (relecture HD) les côtés [AB] et [BC] restent, plus pâles, et le pointillé OB aussi ; B sous sa tente
        # (sa lettre, à droite, touchait « concourantes. »)
        sa, sb, sc = pointille(o, a), pointille(o, b), pointille(o, c)
        pales = VGroup(Line(a, b, color=TRI_C, stroke_width=5, stroke_opacity=0.4),
                       Line(b, c, color=TRI_C, stroke_width=5, stroke_opacity=0.4))
        self.add(pales, self.tentes(a, b, c, 0.5, sb=DOWN), med_par(o, a, b, 1.6, 1.3), med_par(o, b, c, 1.5, 1.6, MED2_C),
                 sa, sb, sc, centre_o(o, BAS_O, 38))
        xl = 0.3
        self.au_mot("Alors O A égale O C")
        l1 = self.t("Alors OA = OC :", 40, MED3_C)
        self.col(l1, 2.4, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(VGroup(sa, sc), color=MED3_C, scale_factor=1.03),
                  run_time=0.45)
        self.au_mot("O est aussi sur la médiatrice")
        l2 = self.bloc(["O est aussi sur la", "médiatrice de [AC]."], 34, MED3_C)
        self.col(l2, 1.35, xl)
        m3 = med_par(o, a, c, 0.7, 1.6, MED3_C)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(Line(a, c, color=TRI_C, stroke_width=5)), run_time=0.4)
        self.play(Create(m3), run_time=0.5)
        self.au_mot("Les trois médiatrices passent")
        l3 = self.bloc(["Les trois médiatrices", "passent par le même point."], 32)
        self.col(l3, 0.05, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Flash(o, color=WHITE, line_length=0.3, num_lines=12), run_time=0.6)
        self.au_mot("On dit qu'elles sont")
        l4 = self.t("On dit qu'elles sont", 34)
        l5 = self.t("concourantes.", 48, JAUNE_TITRE)
        self.col(l4, -1.05, xl)
        self.col(l5, -1.8, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.3)
        self.au_mot("concourantes")
        mt = mat_drapeau(0.55).move_to(o + UP * 0.02 + RIGHT * 0.02, aligned_edge=DL)
        self.play(GrowFromCenter(l5), FadeIn(mt, shift=DOWN * 0.3), run_time=0.45)
        self.insister(l5, 1.15, 0.25)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b, c = P(-5.8, 0.4), P(-2.2, 0.6), P(-4.4, 2.8)
        o = centre_3(a, b, c)
        tri = tri_nomme(a, b, c, DL, DR, UL, 26)

        def h0(sc):
            sc.play(FadeIn(tri), run_time=0.4)

        def apres(sc):
            sc.play(Create(self.trois_med(a, b, c, o, 0.35, 0.45)), run_time=0.7)
            sc.play(FadeIn(Dot(o, radius=0.09, color=WHITE), scale=2), run_time=0.3)

        self.question_cercle("05-question", "05b-reponse",
                             ["Que font les trois", "médiatrices", "d'un triangle ?"],
                             [self.choixn(["elles sont", "parallèles"]),
                              self.choixn(["elles se coupent en", "3 points différents"]),
                              self.choixn(["elles se coupent", "en un même point"])], 2,
                             ["Les trois médiatrices sont", "concourantes : elles passent",
                              "toutes par le même point."],
                             -0.7, mot_q="Que font", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (O dehors) ────────────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        a, b, c = P(-5.8, -0.3), P(-0.7, -0.3), P(-4.3, 1.1)
        o = centre_3(a, b, c)
        xl = 0.4
        self.au_mot("Le point O n'est pas")
        tri = tri_nomme(a, b, c, DL, DR, UP, 32)
        l1 = self.bloc(["Le point O n'est pas", "toujours dans le triangle."], 34)
        self.col(l1, 2.0, xl)
        self.play(Create(tri[0]), FadeIn(tri[1:]), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Si le triangle a un angle")
        l2 = self.bloc(["Si le triangle a un angle", "très ouvert, O est dehors."], 34, FAUX_C)
        self.col(l2, 0.75, xl)
        arc_c = Arc(radius=0.4, start_angle=np.arctan2(b[1] - c[1], b[0] - c[0]),
                    angle=np.arctan2(a[1] - c[1], a[0] - c[0]) - np.arctan2(b[1] - c[1], b[0] - c[0]),
                    arc_center=c, color=FAUX_C, stroke_width=6)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("très ouvert")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(arc_c), run_time=0.4)
        self.au_mot("O est dehors")
        meds = self.trois_med(a, b, c, o, 0.55, 0.45)
        po = centre_o(o, RIGHT, 36)
        self.play(Create(meds), run_time=0.7)
        self.play(FadeIn(po, scale=1.8), run_time=0.3)
        self.au_mot("Les trois médiatrices se coupent quand même")
        l3 = self.bloc(["Les trois médiatrices", "se coupent quand même", "en O."], 32, VERT_OK)
        self.col(l3, -0.8, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Flash(o, color=WHITE, line_length=0.3, num_lines=12), run_time=0.6)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        o = P(-4.0, 0.7)
        a, b, c = sur_cercle(o, 2.2, 210), sur_cercle(o, 2.2, -30), sur_cercle(o, 2.2, 90)
        tri = tri_nomme(a, b, c, DL, DR, UL, 26)
        po = centre_o(o, DR, 26)
        oa = pointille(o, a)

        def h0(sc):
            sc.play(FadeIn(tri), FadeIn(po), run_time=0.4)

        def h2(sc):
            sc.play(Create(oa), FadeIn(etiquette_seg("5 m", o, o + (a - o) * 0.78, 28, RAY_C, cote=-1, buff=0.1)), run_time=0.35)

        def apres(sc):
            sc.play(Create(pointille(o, c)), FadeIn(etiquette_seg("5 m", o, o + (c - o) * 0.55, 28, RAY_C, cote=-1, buff=0.1)),
                    run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["O est le point commun", "des médiatrices du",
                              "triangle ABC. OA = 5 m.", "Combien mesure OC ?"],
                             [self.choix("5 m"), self.choix("10 m"), self.choix("2,5 m")], 0,
                             ["O est à égale distance des", "trois sommets :", "OC = OA, 5 m."],
                             -1.2, mot_q="O est le point commun", hooks={0: h0, 2: h2}, autres_r=apres)

    # ── 08 : le défi (la corde du mât) ──────────────────────────────────────
    def fig_defi(self):
        o = P(-3.4, -0.55)
        a, b, c = sur_cercle(o, 2.35, 228), sur_cercle(o, 2.35, -22), sur_cercle(o, 2.35, 128)
        # (relecture HD) le pied du MÂT sur O (move_to centrait mât + drapeau : le mât, à gauche de O, touchait OC) :
        # le drapeau flotte à droite, entre OB (−22°) et OC (128°), sans toucher de segment
        g = VGroup(self.tentes(a, b, c, 0.5), mat_drapeau(0.6).shift(o), point(o, "O", DOWN, 30))
        return a, b, c, o, g

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, c, o, g = self.fig_defi()
        xl = -0.5
        self.play(FadeIn(g), run_time=0.4)
        self.au_mot("Le mât est à 12 mètres")
        l1 = VGroup(self.ligne([("Le mât est à", WHITE), ("12 m", RAY_C)], 34), self.t("de la tente A.", 34))
        l1.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(l1, 2.2, xl)
        ca = segment(o, a, RAY_C, 6)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(ca), FadeIn(etiquette_cote("12 m", o, a, 26, RAY_C, cote=1)),
                  run_time=0.45)
        self.au_mot("Nina tend une corde")
        l2 = self.bloc(["Nina tend une corde", "du mât jusqu'à chacune", "des 3 tentes."], 32)
        self.col(l2, 0.8, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("jusqu'à chacune")
        self.play(FadeIn(l2[1:], shift=UP * 0.1), Create(segment(o, b, RAY_C, 6)), Create(segment(o, c, RAY_C, 6)),
                  run_time=0.5)
        self.au_mot("Combien de mètres")
        q = self.bloc(["Combien de mètres de corde", "lui faut-il en tout ?"], 34, JAUNE_TITRE)
        self.col(q, -0.5, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-1.5)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, c, o, g = self.fig_defi()
        self.add(g, *[segment(o, x, RAY_C, 6) for x in (a, b, c)],
                 etiquette_cote("12 m", o, a, 26, RAY_C, cote=1))
        xl = -0.5
        self.au_mot("Le mât est à égale distance")
        l1 = self.bloc(["Le mât est à égale distance", "des trois tentes :"], 34)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("12 mètres")
        # posé à 4,40 s du clip, la marque du « 12 » est à 4,406 s (mesuré au dry run) : l'audit annonçait 0,61 s
        # de retard à tort (il prend une autre marque) → hors audit, synchro vérifiée à la main.
        l2 = hors_audit(self.t("12 m chacune.", 40, RAY_C))
        self.col(l2, 1.0, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.2)
        self.add(etiquette_cote("12 m", o, b, 26, RAY_C, cote=1))
        self.play(
                  FadeIn(etiquette_cote("12 m", o, c, 26, RAY_C, cote=1)), run_time=0.3)
        self.au_mot("3 fois 12")
        l3 = self.ligne([("3 × 12", BLEU_D), ("= 36 m", VERT_OK)], 52, buff=0.35)
        self.col(l3, -0.2, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("36 mètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b, c = P(-1.5, -1.2), P(1.5, -1.0), P(-0.2, 1.4)
        o = centre_3(a, b, c)
        fig = VGroup(triangle(a, b, c), self.trois_med(a, b, c, o, 0.3, 0.4), Dot(o, radius=0.09),
                     VGroup(*[pointille(o, x) for x in (a, b, c)]))
        lignes = self.finale_gauche(fig, textes=[
            ("Les trois médiatrices d'un", "triangle se coupent", "en un même point."),
            ("Ce point est à égale", "distance des trois sommets.")],
            fs=30, xl=-2.3)
        self.add(fig[:3])
        self.au_mot("Les trois médiatrices")
        self.montrer_ligne(lignes[0], Indicate(fig[2], scale_factor=1.8))
        self.au_mot("Ce point est")
        self.montrer_ligne(lignes[1], Create(fig[3]))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_deux_points()
        self.ecran_trois()
        self.ecran_concourantes()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
