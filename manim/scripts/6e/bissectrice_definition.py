# bissectrice_definition.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, BISSECTRICE B1 : LA BISSECTRICE D'UN ANGLE (micro
# bissectrice_definition), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-bissectrice-definition-short
# (la part de tarte de 80° coupée 50 / 30).
# Décor et métier : Victor, ÉCLAIRAGISTE (le projecteur pile au milieu du coin de la scène). Q1 A (120 → 60), Q2 C.
# Voix : manim/voix/6e-bissectrice-definition.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py bissectrice:definition
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/bissectrice_definition.py BissectriceDefinition6e
# python -m manim render -qh --disable_caching manim/scripts/6e/bissectrice_definition.py BissectriceDefinition6e -o eleveai-maths-6e-bissectrice-definition --media_dir manim/scripts/6e/media-bissectrice-01
# Sortie : manim/sorties/6e/maths/bissectrice/01-definition/eleveai-maths-6e-bissectrice-definition.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from bissectrice_6e_commun import *  # noqa: E402,F403


class BissectriceDefinition6e(PaysageBissectrice6e):
    nom_voix = "6e-bissectrice-definition"
    fichier_marques = "bissectrice_definition_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("La bissectrice d'un angle", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("La bissectrice")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        o = P(1.6, -1.2)
        c1, c2 = demi(o, 10, 3.0), demi(o, 90, 3.0)  # (relecture HD : 3,6 traversait « EleveAI »)
        q = self.bloc(["La demi-droite", "qui coupe l'angle", "en deux angles égaux."], 36)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(c1), Create(c2), FadeIn(Dot(o, radius=0.09, color=SOMMET)), run_time=0.5)
        self.au_mot("La demi-droite")
        b = demi(o, 50, 3.0, BISSEC_C, 8)
        self.play(FadeIn(q[0], shift=UP * 0.2), Create(b), run_time=0.5)
        self.au_mot("qui coupe")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.35)
        self.au_mot("en deux angles")
        a1, a2 = angle_marque(o, 10, 50, 1.2, n=1), angle_marque(o, 50, 90, 1.2, n=1)
        self.play(FadeIn(q[2], shift=UP * 0.2), FadeIn(a1), FadeIn(a2), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Victor, éclairagiste ───────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        vc = victor(1.3).move_to(P(-5.2, 0.0))
        self.au_mot("Voici Victor")
        nom = self.t("Victor", 40, BLEU_CALCUL).next_to(vc, UP, buff=0.35)
        self.play(FadeIn(vc, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est éclairagiste")
        met = self.t("éclairagiste", 30, BLEU_CALCUL).next_to(vc, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        o = P(1.0, -2.5)
        m1, m2 = mur(o, 50, 4.2), mur(o, 130, 4.2)
        self.au_mot("deux murs")
        sol = Polygon(o, pp(o, 50, 4.2), pp(o, 130, 4.2), fill_color="#78350f", fill_opacity=0.35, stroke_width=0)
        self.play(FadeIn(sol), GrowFromPoint(m1, o), GrowFromPoint(m2, o), run_time=0.7)
        self.au_mot("forment un angle")
        ang = angle_marque(o, 50, 130, 1.0, WHITE, 0.15)
        self.play(FadeIn(ang), run_time=0.4)
        self.au_mot("Il oriente")
        pj = projecteur(o, 90, 1.0)
        self.play(FadeIn(pj, scale=0.8), run_time=0.4)
        self.au_mot("pile au milieu")
        fs = faisceau(o, 90, 10, 3.9)
        b = DashedLine(o, pp(o, 90, 3.9), color=BISSEC_C, stroke_width=5, dash_length=0.15)
        a1, a2 = angle_marque(o, 50, 90, 1.4, n=1), angle_marque(o, 90, 130, 1.4, n=1)
        lab = self.t("pile au milieu", 36, JAUNE_TITRE).move_to(P(4.8, 1.6))
        self.play(FadeIn(fs), Create(b), FadeIn(lab, shift=DOWN * 0.1), run_time=0.5)
        self.play(FadeIn(a1), FadeIn(a2), run_time=0.4)
        self.attendre_voix()

    # ── 02 : la définition ──────────────────────────────────────────────────
    def ecran_definition(self):
        self.ecran("02-definition")
        o, L = P(-5.6, -2.0), 4.2
        d1, d2 = 0, 70
        xl = 0.3
        fig = self.angle_xy(o, d1, d2, L)
        self.au_mot("L'angle")
        l1 = self.t("L'angle xOy a pour sommet O.", 36)
        self.col(l1, 2.6, xl)
        self.play(Create(fig[0]), Create(fig[1]), FadeIn(fig[3]), FadeIn(fig[4]), FadeIn(l1, shift=UP * 0.1),
                  run_time=0.6)
        self.au_mot("sommet O")
        self.play(FadeIn(fig[2], scale=1.5), run_time=0.35)
        self.play(Indicate(fig[2], scale_factor=1.5, color=SOMMET), run_time=0.4)
        self.au_mot("Sa bissectrice")
        l2 = self.lig([("Sa bissectrice :", BISSEC_C), dd_nom("O", "z", 36)], 36)
        self.col(l2, 1.55, xl)
        b = demi(o, 35, L, BISSEC_C, 8)
        lz = lettre_cote(o, 35, L, "z", 32, BISSEC_C)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(b), FadeIn(lz), run_time=0.6)
        self.au_mot("la demi-droite")
        l3 = self.bloc(["la demi-droite", "qui part de O."], 34)
        self.col(l3, 0.45, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("qui part de O")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(fig[2], scale_factor=1.5, color=SOMMET), run_time=0.45)
        self.au_mot("Elle coupe")
        l4 = self.bloc(["Elle coupe l'angle en deux", "angles de même mesure."], 34, JAUNE_TITRE)
        self.col(l4, -0.95, xl)
        a1, a2 = angle_marque(o, d1, 35, 1.5, n=1), angle_marque(o, 35, d2, 1.5, n=1)
        self.play(FadeIn(l4[0], shift=UP * 0.1), FadeIn(a1), run_time=0.4)
        self.au_mot("de même mesure")
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(a2), run_time=0.4)
        self.play(Indicate(VGroup(a1[2], a2[2]), scale_factor=1.6, color=WHITE), run_time=0.5)
        self.attendre_voix()

    # ── 03 : 80° → 40° et 40° ───────────────────────────────────────────────
    def ecran_moitie(self):
        self.ecran("03-moitie")
        o, L = P(-5.7, -2.1), 4.2
        d1, d2 = 0, 80
        xl = 0.3
        fig = self.angle_xy(o, d1, d2, L)
        self.add(fig)
        self.au_mot("L'angle")
        l1 = self.t("L'angle xOy mesure 80°.", 38)
        self.col(l1, 2.5, xl)
        a = angle_marque(o, d1, d2, 1.1, ANG1_C, 0.22)
        e80 = etiq_angle("80°", o, d1, d2, 1.75, 34, ANG1_C)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(a), FadeIn(e80, scale=1.3), run_time=0.5)
        self.au_mot("La bissectrice")
        l2 = self.bloc(["La bissectrice le partage", "en deux angles de 40° :"], 34)
        self.col(l2, 1.3, xl)
        b = demi(o, 40, L, BISSEC_C, 8)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(b), FadeOut(e80), FadeOut(a), run_time=0.6)
        self.au_mot("deux angles de 40")
        a1, a2 = angle_marque(o, d1, 40, 1.6, n=1), angle_marque(o, 40, d2, 1.6, n=1)
        e1 = etiq_angle("40°", o, d1, 40, 2.35, 32, EGAL_C)
        e2 = etiq_angle("40°", o, 40, d2, 2.35, 32, EGAL_C)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(a1), FadeIn(a2), FadeIn(e1), FadeIn(e2), run_time=0.25)
        self.au_mot("40 plus 40")
        l3 = self.ligne([("40 + 40", BLEU_D), ("= 80", VERT_OK)], 48, buff=0.35)
        self.col(l3, -0.2, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.35)
        self.au_mot("80", 2)
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 04 : le pliage, l'axe de symétrie ───────────────────────────────────
    def ecran_pliage(self):
        self.ecran("04-pliage")
        o, L = P(-5.6, -2.1), 4.3
        d1, d2 = 0, 70
        xl = 0.3
        feuille = Polygon(o, pp(o, d1, L), pp(o, 35, L * 1.1), pp(o, d2, L), fill_color="#fef9c3", fill_opacity=0.16,
                          stroke_width=0)
        fig = self.angle_xy(o, d1, d2, L)
        b = demi(o, 35, L * 1.05, BISSEC_C, 8)
        self.add(feuille, fig, b)
        self.au_mot("La bissectrice est aussi")
        l1 = self.bloc(["La bissectrice est aussi", "l'axe de symétrie de l'angle."], 34, BISSEC_C)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("l'axe de symétrie")
        b2 = DashedLine(o, pp(o, 35, L * 1.12), color=BISSEC_C, stroke_width=4, dash_length=0.14)  # (s'arrête à O)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(b2), run_time=0.5)
        self.au_mot("Si on plie")
        l2 = self.bloc(["On plie la feuille", "le long de la bissectrice :"], 34)
        self.col(l2, 1.15, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("le long de la bissectrice")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        rabat = VGroup(Polygon(o, pp(o, 35, L * 1.1), pp(o, d2, L), fill_color="#fde68a", fill_opacity=0.45,
                               stroke_color="#facc15", stroke_width=2), fig[1].copy().set_color(ANG2_C))
        self.add(rabat)
        self.au_mot("un côté de l'angle")
        l3 = self.bloc(["un côté vient pile", "sur l'autre !"], 38, JAUNE_TITRE)
        self.col(l3, -0.3, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        plier(self, rabat, o, 35, run_time=1.0)
        self.au_mot("pile sur l'autre")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(rabat[1], color=ANG2_C, scale_factor=1.03), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-3.6, 0.0), 2.7
        c1, c2 = demi(o, 0, L, COTE, 6), demi(o, 120, L, COTE, 6)
        so = sommet_pt(o, "", fs=26)
        a = angle_marque(o, 0, 120, 0.7, ANG1_C, 0.2)
        e120 = etiq_angle("120°", o, 90, 90, 1.6, 28, ANG1_C)  # entre la bissectrice (60°) et le côté (120°) : relecture HD 02/12, il touchait le côté
        b = demi(o, 60, L, BISSEC_C, 7)

        def h0(sc):
            sc.play(Create(c1), Create(c2), FadeIn(so), FadeIn(a), FadeIn(e120), run_time=0.4)

        def h1(sc):
            sc.play(Create(b), run_time=0.4)

        def apres(sc):
            a1, a2 = angle_marque(o, 0, 60, 1.0, n=1), angle_marque(o, 60, 120, 1.0, n=1)
            e1 = etiq_angle("60°", o, 0, 60, 1.75, 26, EGAL_C)
            e2 = etiq_angle("60°", o, 60, 120, 1.75, 26, EGAL_C)
            sc.play(FadeOut(a), FadeOut(e120), FadeIn(a1), FadeIn(a2), FadeIn(e1), FadeIn(e2), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["La bissectrice", "d'un angle de 120°", "le partage en deux angles.",
                              "Combien mesure chacun ?"],
                             [self.choix("60°"), self.choix("120°"), self.choix("240°")], 0,
                             ["Deux angles égaux,", "c'est la moitié :", "120 ÷ 2 = 60°."],
                             -0.55, couper={2: ("120 ÷ 2", "= 60°.")}, mot_q="La bissectrice",
                             hooks={1: h0, 2: h1}, autres_r=apres)

    # ── 06 : le piège (30° et 50°) ──────────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        o, L = P(-5.8, -2.3), 4.2
        d1, d2, dz = 0, 80, 30
        xl = 0.3
        fig = self.angle_xy(o, d1, d2, L)
        self.add(fig)
        self.au_mot("Une demi-droite")
        l1 = self.bloc(["Une demi-droite à l'intérieur", "n'est pas forcément", "sa bissectrice."], 34)
        self.col(l1, 2.0, xl)
        dd = demi(o, dz, L, WHITE, 7)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(dd), run_time=0.5)
        self.au_mot("n'est pas forcément")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("sa bissectrice")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Avec 30")
        l2 = self.ligne([("30°", ANG1_C), ("d'un côté,", WHITE)], 38)
        self.col(l2, 0.25, xl)
        a1 = angle_marque(o, d1, dz, 1.7, ANG1_C, 0.3)
        e1 = etiq_angle("30°", o, d1, dz, 2.45, 32, ANG1_C)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(a1), FadeIn(e1), run_time=0.45)
        self.au_mot("et 50")
        l3 = self.ligne([("50°", ANG2_C), ("de l'autre :", WHITE)], 38)
        self.col(l3, -0.55, xl)
        a2 = angle_marque(o, dz, d2, 1.4, ANG2_C, 0.3)
        e2 = etiq_angle("50°", o, dz, d2, 2.15, 32, ANG2_C)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(a2), FadeIn(e2), run_time=0.45)
        self.au_mot("ne sont pas égaux")
        l4 = self.t("pas égaux : pas la bissectrice !", 34, ROUGE_ERREUR)
        self.col(l4, -1.4, xl)
        barre = Cross(VGroup(e1, e2), stroke_color=ROUGE_ERREUR, stroke_width=6).scale(0.6)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.play(Indicate(dd, color=ROUGE_ERREUR, scale_factor=1.03), run_time=0.5)
        self.remove(barre)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-5.4, 0.3), 2.4
        cx, cy, cz = demi(o, 0, L, COTE, 6), demi(o, 80, L, COTE, 6), demi(o, 35, L, WHITE, 6)
        so = sommet_pt(o, "O", DL, 26)
        lx, ly, lz = (lettre_cote(o, 0, L, "x", 26, cote=-1), lettre_cote(o, 80, L, "y", 26),
                      lettre_cote(o, 35, L, "z", 26))
        a1 = angle_marque(o, 0, 35, 1.25, ANG1_C, 0.3)
        a2 = angle_marque(o, 35, 80, 0.95, ANG2_C, 0.3)
        e1 = etiq_angle("35°", o, 0, 35, 1.95, 24, ANG1_C)
        e2 = etiq_angle("45°", o, 35, 80, 1.5, 24, ANG2_C)

        def h0(sc):
            sc.play(Create(cx), Create(cz), FadeIn(so), FadeIn(lx), FadeIn(lz), FadeIn(a1), FadeIn(e1), run_time=0.4)

        def h1(sc):
            sc.play(Create(cy), FadeIn(ly), FadeIn(a2), FadeIn(e2), run_time=0.4)

        def apres(sc):
            sc.play(Indicate(VGroup(e1, e2), color=ROUGE_ERREUR, scale_factor=1.2), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["L'angle xOz mesure 35°,", "l'angle zOy mesure 45°.", "[Oz) est-elle la bissectrice",
                              "de l'angle xOy ?"],
                             [self.choix2("oui, elle est", "à l'intérieur"), self.choix2("oui, elle part", "de O"),
                              self.choix2("non, 35 et 45", "sont différents")], 2,   # 3 choix de même taille (relecture HD 02/12)
                             ["Une bissectrice donne", "deux angles égaux.", "Ici, 35° et 45° :",
                              "ce n'est pas la bissectrice."],
                             -0.65, mot_q="L'angle", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 08 : le défi (les murs à 90°) ───────────────────────────────────────
    def coin(self):
        o = P(-5.6, -2.3)
        m1, m2 = mur(o, 0, 4.0), mur(o, 90, 4.0)
        sol = Polygon(o, pp(o, 0, 4.0), pp(o, 45, 5.6), pp(o, 90, 4.0), fill_color="#78350f", fill_opacity=0.3,
                      stroke_width=0)
        return o, VGroup(sol, m1, m2)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        o, decor = self.coin()
        xl = 0.4
        self.au_mot("Les deux murs")
        l1 = self.ligne([("Les deux murs :", GRAY_B), ("90°", ANG1_C)], 36)
        self.col(l1, 2.2, xl)
        cd = coin_droit(o, 0, 90, 0.5, ANG1_C)
        self.play(FadeIn(decor), FadeIn(l1, shift=UP * 0.1), Create(cd), run_time=0.6)
        self.au_mot("Victor oriente")
        l2 = self.bloc(["Le projecteur est", "sur la bissectrice."], 34, BISSEC_C)
        self.col(l2, 1.2, xl)
        pj = projecteur(o + UR * 0.08, 45, 1.0)
        fsc = faisceau(o, 45, 8, 4.6)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeIn(pj), run_time=0.4)
        self.au_mot("sur la bissectrice")
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(fsc), run_time=0.4)
        self.au_mot("Quel angle")
        q = self.bloc(["Quel angle avec", "chaque mur ?"], 38, JAUNE_TITRE)
        self.col(q, -0.1, xl)
        q1 = etiq_angle("?", o, 0, 45, 2.3, 44, JAUNE_TITRE)
        q2 = etiq_angle("?", o, 45, 90, 2.3, 44, JAUNE_TITRE)
        self.play(FadeIn(q, shift=UP * 0.1), FadeIn(q1, scale=1.3), FadeIn(q2, scale=1.3), run_time=0.5)
        self.pause_defi(y=-1.6)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        o, decor = self.coin()
        pj = projecteur(o + UR * 0.08, 45, 1.0)
        self.add(decor, pj, faisceau(o, 45, 8, 4.6))
        xl = 0.4
        self.au_mot("La bissectrice coupe")
        l1 = self.bloc(["La bissectrice coupe", "l'angle en deux :"], 36)
        self.col(l1, 2.2, xl)
        a1, a2 = angle_marque(o, 0, 45, 1.6, n=1), angle_marque(o, 45, 90, 1.6, n=1)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("en deux")
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(a1), FadeIn(a2), run_time=0.45)
        self.au_mot("90 divisé par 2")
        l2 = self.ligne([("90 ÷ 2", BLEU_D), ("= 45°", VERT_OK)], 48, buff=0.45)
        self.col(l2, 0.6, xl)
        self.play(FadeIn(l2[0], scale=1.2), run_time=0.3)
        self.au_mot("45 degrés")
        e1 = etiq_angle("45°", o, 0, 45, 2.45, 32, EGAL_C)
        e2 = etiq_angle("45°", o, 45, 90, 2.45, 32, EGAL_C)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(e1, scale=1.3), FadeIn(e2, scale=1.3), run_time=0.4)
        self.insister(l2[1], 1.15, 0.25)
        self.au_mot("avec chaque mur")
        l3 = self.t("avec chaque mur.", 36, JAUNE_TITRE)
        self.col(l3, -0.4, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o = P(-1.3, -1.2)
        fig = VGroup(demi(o, 0, 2.6), demi(o, 80, 2.6), angle_marque(o, 0, 40, 1.0, n=1),
                     angle_marque(o, 40, 80, 1.0, n=1), demi(o, 40, 2.6, BISSEC_C, 8),
                     Dot(o, radius=0.09, color=SOMMET))
        lignes = self.finale_gauche(fig, textes=[
            ("La bissectrice d'un angle :", "une demi-droite qui part du sommet."),
            ("Elle partage l'angle", "en deux angles égaux."),
            ("C'est l'axe de symétrie", "de l'angle.")],
            fs=32, xl=-2.4)
        self.add(fig)
        self.au_mot("La bissectrice")
        self.montrer_ligne(lignes[0], Indicate(fig[4], scale_factor=1.06))
        self.au_mot("Elle partage")
        self.montrer_ligne(lignes[1], Indicate(VGroup(fig[2], fig[3]), scale_factor=1.06))
        self.au_mot("C'est aussi")
        self.montrer_ligne(lignes[2], Indicate(fig[4], color=BISSEC_C, scale_factor=1.06))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_definition()
        self.ecran_moitie()
        self.ecran_pliage()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
