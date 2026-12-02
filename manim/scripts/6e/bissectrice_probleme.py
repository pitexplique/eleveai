# bissectrice_probleme.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, BISSECTRICE B3 : CALCULER AVEC UNE BISSECTRICE (micro
# bissectrice_probleme), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-bissectrice-probleme-short
# (l'éventail : 70° avec un bord, donc 140°, pas 35°).
# Décor et métier : Adam, CARRELEUR (la frise en diagonale sur la bissectrice du coin). Q1 B (32 → 64), Q2 C (plat → 90).
# Voix : manim/voix/6e-bissectrice-probleme.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py bissectrice:probleme
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/bissectrice_probleme.py BissectriceProbleme6e
# python -m manim render -qh --disable_caching manim/scripts/6e/bissectrice_probleme.py BissectriceProbleme6e -o eleveai-maths-6e-bissectrice-probleme --media_dir manim/scripts/6e/media-bissectrice-03
# Sortie : manim/sorties/6e/maths/bissectrice/03-probleme/eleveai-maths-6e-bissectrice-probleme.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from bissectrice_6e_commun import *  # noqa: E402,F403


def frise(o, deg, L=4.6, larg=0.42, n=9):
    """La frise de carreaux posée en diagonale : une bande de carreaux colorés le long de la direction deg."""
    u, v = pp(ORIGIN, deg, 1.0), pp(ORIGIN, deg + 90, larg / 2)
    pas = L / n
    g = VGroup()
    for k in range(n):
        a = np.array(o) + u * (0.35 + k * pas)
        coul = ("#0ea5e9", "#f59e0b", "#e11d48")[k % 3]
        g.add(Polygon(a - v, a + u * pas * 0.92 - v, a + u * pas * 0.92 + v, a + v, fill_color=coul, fill_opacity=0.85,
                      stroke_color="#0f172a", stroke_width=1.5))
    return g


class BissectriceProbleme6e(PaysageBissectrice6e):
    nom_voix = "6e-bissectrice-probleme"
    fichier_marques = "bissectrice_probleme_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Calculer avec une bissectrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Calculer")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        o = P(1.4, -1.3)
        fig = VGroup(demi(o, 0, 3.6), demi(o, 80, 3.6), demi(o, 40, 3.6, BISSEC_C, 8), Dot(o, radius=0.09, color=SOMMET))
        q = self.bloc(["On prend la moitié,", "ou on double."], 40)
        q.move_to(P(0, 0.4)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(fig), run_time=0.5)
        self.au_mot("On prend la moitié")
        a1 = angle_marque(o, 0, 40, 1.3, n=1)
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(a1), run_time=0.45)
        self.au_mot("on double")
        a2 = angle_marque(o, 40, 80, 1.3, n=1)
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeIn(a2), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Adam, carreleur ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ad = adam(1.3).move_to(P(-5.2, 0.0))
        self.au_mot("Voici Adam")
        nom = self.t("Adam", 40, BLEU_CALCUL).next_to(ad, UP, buff=0.35)
        self.play(FadeIn(ad, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est carreleur")
        met = self.t("carreleur", 30, BLEU_CALCUL).next_to(ad, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        o = P(-1.8, -2.5)
        self.au_mot("Dans un coin")
        dec = VGroup(carreaux(o, 0, 90, 8, 0.6), mur(o, 0, 5.0), mur(o, 90, 4.9))
        self.play(FadeIn(dec), run_time=0.6)
        self.au_mot("il pose une frise")
        fr = frise(o, 45, 5.4)
        self.play(LaggedStart(*[FadeIn(x, scale=0.6) for x in fr], lag_ratio=0.12), run_time=1.0)
        self.au_mot("sur la bissectrice")
        a1, a2 = angle_marque(o, 0, 45, 1.4, n=1), angle_marque(o, 45, 90, 1.4, n=1)
        lab = self.t("sur la bissectrice", 30, BISSEC_C).move_to(P(4.55, 2.9))
        self.play(FadeIn(a1), FadeIn(a2), FadeIn(lab, shift=DOWN * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 02 : on prend la moitié ─────────────────────────────────────────────
    def ecran_moitie(self):
        self.ecran("02-moitie")
        o = P(-5.6, -2.4)
        dec = VGroup(carreaux(o, 0, 90, 7, 0.6), mur(o, 0, 4.4), mur(o, 90, 4.4))
        self.add(dec)
        xl = 0.4
        self.au_mot("Le coin mesure")
        l1 = self.ligne([("Le coin mesure", WHITE), ("90°.", ANG1_C)], 38)
        self.col(l1, 2.4, xl)
        cd = coin_droit(o, 0, 90, 0.55, ANG1_C)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(cd), run_time=0.45)
        self.au_mot("La frise est")
        l2 = self.bloc(["La frise est sur", "la bissectrice :"], 36, BISSEC_C)
        self.col(l2, 1.3, xl)
        fr = frise(o, 45, 4.6, n=8)
        self.play(FadeIn(l2, shift=UP * 0.1), LaggedStart(*[FadeIn(x) for x in fr], lag_ratio=0.1), run_time=0.8)
        self.au_mot("elle fait 45")
        l3 = self.ligne([("45°", EGAL_C), ("avec chaque mur.", WHITE)], 38)
        self.col(l3, 0.1, xl)
        a1, a2 = angle_marque(o, 0, 45, 1.5, n=1), angle_marque(o, 45, 90, 1.5, n=1)
        e1 = etiq_angle("45°", o, 0, 45, 2.3, 30, EGAL_C)
        e2 = etiq_angle("45°", o, 45, 90, 2.3, 30, EGAL_C)
        self.play(FadeOut(cd), run_time=0.2)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(a1), FadeIn(a2), FadeIn(e1), FadeIn(e2), run_time=0.45)
        self.au_mot("On a pris la moitié")
        l4 = self.t("On a pris la moitié.", 40, JAUNE_TITRE)
        self.col(l4, -1.1, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 03 : dans l'autre sens, on double ───────────────────────────────────
    def ecran_double(self):
        self.ecran("03-double")
        o, L = P(-5.7, -2.2), 4.3
        xl = 0.1
        fig = self.angle_xy(o, 0, 50, L)
        b = demi(o, 25, L, BISSEC_C, 8)
        lz = lettre_cote(o, 25, L, "z", 32, BISSEC_C, cote=-1)   # sous [Oz) : « 50° » est au-dessus
        self.au_mot("Dans l'autre sens")
        tit = self.t("Dans l'autre sens :", 40, JAUNE_TITRE)
        self.col(tit, 3.0, xl)
        self.play(Write(tit), run_time=0.35)
        self.au_mot("O z est la bissectrice")
        l1 = self.lig([dd_nom("O", "z", 34), ("est la bissectrice de xOy,", WHITE)], 34)
        self.col(l1, 2.05, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(fig[0]), Create(fig[1]), FadeIn(fig[2:]), Create(b), FadeIn(lz),
                  run_time=0.6)
        self.au_mot("et l'angle x O z")
        l2 = self.t("et l'angle xOz mesure 25°.", 34)
        self.col(l2, 1.1, xl)
        a1 = angle_marque(o, 0, 25, 1.9, EGAL_C, 0.35, n=1)
        e1 = etiq_angle("25°", o, 0, 25, 2.75, 30, EGAL_C)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(a1), FadeIn(e1), run_time=0.45)
        self.au_mot("Alors l'angle")
        l3 = self.t("Alors l'angle xOy mesure :", 34)
        self.col(l3, 0.15, xl)
        a2 = angle_marque(o, 25, 50, 1.9, EGAL_C, 0.35, n=1)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(a2), run_time=0.4)
        self.au_mot("2 fois 25")
        l4 = self.ligne([("2 × 25", BLEU_D), ("= 50°", VERT_OK)], 48, buff=0.4)
        self.col(l4, -0.9, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.3)
        self.au_mot("50 degrés")
        # l'angle ENTIER xOy : un arc orange au-dehors, l'étiquette entre [Oz) et [Oy) au-delà de l'arc
        # (relecture HD 02/12 : au milieu de l'angle, « 50° » tombait sur la bissectrice)
        a50 = angle_marque(o, 0, 50, 3.3, ANG1_C, 0.0, n=0)
        e2 = etiq_angle("50°", o, 37.5, 37.5, 3.95, 30, ANG1_C)
        self.play(FadeIn(l4[1], shift=UP * 0.1), Create(a50), FadeIn(e2, scale=1.3), run_time=0.35)
        self.au_mot("On a doublé")
        l5 = self.t("On a doublé.", 40, JAUNE_TITRE)
        self.col(l5, -1.9, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 04 : l'angle plat ───────────────────────────────────────────────────
    def ecran_plat(self):
        self.ecran("04-plat")
        o = P(-3.4, -1.8)
        dr_ = Line(pp(o, 180, 3.2), pp(o, 0, 3.2), color=COTE, stroke_width=7)
        so = sommet_pt(o, "O", DOWN, 32)
        self.add(dr_, so)
        self.au_mot("La bissectrice d'un angle plat")
        l1 = self.ligne([("La bissectrice d'un angle plat,", WHITE), ("180° :", ANG1_C)], 34)
        gauche(l1, -6.2, 2.9)
        a = angle_marque(o, 0, 180, 1.0, ANG1_C, 0.22)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("180 degrés")
        e180 = etiq_angle("180°", o, 0, 180, 1.55, 30, ANG1_C)
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(a), FadeIn(e180), run_time=0.45)
        self.au_mot("donne deux angles")
        l2 = self.ligne([("deux angles de", WHITE), ("90°.", EGAL_C)], 34)
        gauche(l2, -6.2, 2.15)
        b = demi(o, 90, 3.2, BISSEC_C, 8)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeOut(a), FadeOut(e180), Create(b), run_time=0.5)
        self.au_mot("90 degrés")
        c1, c2 = coin_droit(o, 0, 90, 0.5), coin_droit(o, 90, 180, 0.5)
        e1 = etiq_angle("90°", o, 0, 90, 1.5, 30, EGAL_C)
        e2 = etiq_angle("90°", o, 90, 180, 1.5, 30, EGAL_C)
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(c1), Create(c2), FadeIn(e1), FadeIn(e2), run_time=0.45)
        self.au_mot("Elle est perpendiculaire")
        l3 = self.bloc(["Elle est perpendiculaire", "à la droite."], 34, JAUNE_TITRE)
        l3.move_to(P(3.3, -0.6))
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("à la droite")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(dr_, color=COTE, scale_factor=1.02), run_time=0.45)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-5.4, 0.15), 3.0
        cx, cy, cz = demi(o, 0, L, COTE, 6), demi(o, 64, L, COTE, 6), demi(o, 32, L, BISSEC_C, 6)
        so = sommet_pt(o, "O", DL, 26)
        lx, ly, lz = (lettre_cote(o, 0, L, "x", 26, cote=-1), lettre_cote(o, 64, L, "y", 26),
                      lettre_cote(o, 32, L, "z", 26, BISSEC_C, cote=-1))   # sous [Oz) : le « ? » est au-dessus
        a1 = angle_marque(o, 0, 32, 1.3, EGAL_C, 0.35, n=1)
        e1 = etiq_angle("32°", o, 0, 32, 1.85, 26, EGAL_C)
        # « ? » = l'angle ENTIER xOy : arc jaune au-dehors, « ? » au-delà (relecture HD 02/12 : posé sur [Oz),
        # au milieu de l'angle, il touchait la bissectrice)
        aq = angle_marque(o, 0, 64, 2.35, JAUNE_TITRE, 0.0, n=0)
        qm = VGroup(aq, hors_audit(Text("?", font_size=40, color=JAUNE_TITRE, weight=BOLD)).move_to(pp(o, 48, 2.75)))   # (z est sous [Oz))

        def h0(sc):
            sc.play(Create(cx), Create(cy), Create(cz), FadeIn(so), FadeIn(lx), FadeIn(ly), FadeIn(lz), run_time=0.4)

        def h1(sc):
            sc.play(FadeIn(a1), FadeIn(e1), run_time=0.35)

        def h2(sc):
            sc.play(FadeIn(qm, scale=1.3), run_time=0.3)

        def apres(sc):
            a2 = angle_marque(o, 32, 64, 1.3, EGAL_C, 0.35, n=1)
            e2 = etiq_angle("32°", o, 32, 64, 1.85, 26, EGAL_C)
            sc.play(FadeIn(a2), FadeIn(e2), FadeOut(qm), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["[Oz) est la bissectrice", "de l'angle xOy.", "L'angle xOz mesure 32°.",
                              "Combien mesure l'angle xOy ?"],
                             [self.choix("16°"), self.choix("64°"), self.choix("32°")], 1,
                             ["L'angle xOy est fait", "de deux moitiés égales :", "32 + 32 = 64°."],
                             -0.45, couper={2: ("32 + 32", "= 64°.")}, mot_q="O z est",
                             hooks={1: h0, 2: h1, 3: h2}, autres_r=apres)

    # ── 06 : le piège (une moitié : on double) ──────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        o, L = P(-5.8, -2.4), 4.0
        xl = 0.3
        fig = VGroup(demi(o, 0, L), demi(o, 70, L), Dot(o, radius=0.09, color=SOMMET))
        b = demi(o, 35, L, BISSEC_C, 8)
        self.add(fig, b)
        self.au_mot("Quand on connaît une moitié")
        l1 = self.bloc(["Quand on connaît", "une moitié,"], 36)
        self.col(l1, 2.1, xl)
        m = angle_marque(o, 0, 35, 1.7, EGAL_C, 0.4, n=1)
        lm = etiq_angle("une moitié", o, 0, 35, 3.15, 24, EGAL_C)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("une moitié")
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(m), FadeIn(lm), run_time=0.4)
        self.au_mot("on ne divise pas")
        l2 = self.ligne([("on ne divise pas", WHITE), ("÷ 2", ROUGE_ERREUR)], 36)
        self.col(l2, 0.95, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("par 2")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        barre = Line(l2[1].get_left() + LEFT * 0.08, l2[1].get_right() + RIGHT * 0.08, color=ROUGE_ERREUR,
                     stroke_width=6)
        self.play(Create(barre), run_time=0.25)
        self.au_mot("on double")
        l3 = self.t("on double !", 44, VERT_OK)
        self.col(l3, -0.1, xl)
        m2 = angle_marque(o, 35, 70, 1.7, EGAL_C, 0.4, n=1)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(m2), run_time=0.4)
        self.au_mot("Lis bien")
        l4 = self.bloc(["Lis bien : l'angle entier,", "ou une moitié ?"], 34, JAUNE_TITRE)
        self.col(l4, -1.25, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("ou une moitié")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        o = P(-3.7, 0.4)
        dr_ = Line(pp(o, 180, 2.4), pp(o, 0, 2.4), color=COTE, stroke_width=6)
        so = sommet_pt(o, "O", DOWN, 26)
        a = angle_marque(o, 0, 180, 0.7, ANG1_C, 0.2)
        e180 = etiq_angle("180°", o, 135, 135, 1.25, 24, ANG1_C)  # (pas sur la bissectrice)
        b = demi(o, 90, 2.3, BISSEC_C, 7)

        def h0(sc):
            sc.play(Create(dr_), FadeIn(so), FadeIn(a), FadeIn(e180), run_time=0.4)
            sc.play(Create(b), run_time=0.35)

        def apres(sc):
            c1, c2 = coin_droit(o, 0, 90, 0.4), coin_droit(o, 90, 180, 0.4)
            e1 = etiq_angle("90°", o, 0, 90, 1.25, 24, EGAL_C)
            e2 = etiq_angle("90°", o, 90, 180, 1.25, 24, EGAL_C)
            sc.play(FadeOut(a), FadeOut(e180), Create(c1), Create(c2), FadeIn(e1), FadeIn(e2), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["On trace la bissectrice", "d'un angle plat.", "Combien mesure chacun",
                              "des deux angles obtenus ?"],
                             [self.choix("180°"), self.choix("45°"), self.choix("90°")], 2,
                             ["Un angle plat mesure 180°.", "La moitié : 90°.", "Ce sont deux angles droits."],
                             -0.6, mot_q="On trace", hooks={1: h0}, autres_r=apres)

    # ── 08 : le défi (le coin de la vieille maison) ─────────────────────────
    def vieux_coin(self):
        o = P(-4.0, -2.4)
        dec = VGroup(mur(o, 0, 3.6), mur(o, 110, 3.9))
        sol = Polygon(o, pp(o, 0, 3.6), pp(o, 55, 4.2), pp(o, 110, 3.9), fill_color="#78350f", fill_opacity=0.3,
                      stroke_width=0)
        return o, VGroup(sol, dec, frise(o, 55, 3.9, 0.36, 7))

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        o, dec = self.vieux_coin()
        xl = 0.4
        self.au_mot("Dans une vieille maison")
        l1 = self.bloc(["Une vieille maison :", "la frise est sur la", "bissectrice du coin."], 34, GRAY_B)
        self.col(l1, 1.95, xl)
        self.play(FadeIn(dec[0]), FadeIn(dec[1]), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("Adam pose la frise")
        self.play(FadeIn(l1[1], shift=UP * 0.1), LaggedStart(*[FadeIn(x) for x in dec[2]], lag_ratio=0.1), run_time=0.6)
        self.au_mot("sur la bissectrice")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Entre un mur")
        l2 = self.ligne([("Mur et frise :", WHITE), ("55°", EGAL_C)], 36)
        self.col(l2, 0.75, xl)
        a1 = angle_marque(o, 0, 55, 1.4, EGAL_C, 0.35, n=1)
        e1 = etiq_angle("55°", o, 0, 55, 2.15, 30, EGAL_C)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeIn(a1), run_time=0.35)
        self.au_mot("55 degrés")
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(e1), run_time=0.35)
        self.au_mot("Combien mesure le coin")
        q = self.bloc(["Combien mesure le coin ?", "Est-ce un angle droit ?"], 36, JAUNE_TITRE)
        self.col(q, -0.4, xl)
        # « ? » = le coin ENTIER : arc jaune sur tout le coin, « ? » au-delà (relecture HD 02/12 : dans l'autre
        # moitié, il faisait croire qu'on cherchait cette moitié, 55°)
        qm = VGroup(angle_marque(o, 0, 110, 2.6, JAUNE_TITRE, 0.0, n=0),
                    etiq_angle("?", o, 82.5, 82.5, 2.95, 36, JAUNE_TITRE))
        self.play(FadeIn(q[0], shift=UP * 0.1), FadeIn(qm, scale=1.3), run_time=0.4)
        self.au_mot("Est-ce un angle droit")
        self.play(FadeIn(q[1], shift=UP * 0.1), run_time=0.35)
        self.pause_defi(y=-1.75)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        o, dec = self.vieux_coin()
        self.add(dec)
        xl = 0.4
        self.au_mot("55 degrés, c'est la moitié")
        l1 = self.ligne([("55°", EGAL_C), ("c'est la moitié du coin.", WHITE)], 34)
        self.col(l1, 2.25, xl)
        a1 = angle_marque(o, 0, 55, 1.4, EGAL_C, 0.35, n=1)
        e1 = etiq_angle("55°", o, 0, 55, 2.15, 30, EGAL_C)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(a1), FadeIn(e1), run_time=0.45)
        self.au_mot("Le coin mesure")
        l2 = self.t("Le coin mesure :", 34)
        self.col(l2, 1.35, xl)
        a2 = angle_marque(o, 55, 110, 1.4, EGAL_C, 0.35, n=1)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(a2), run_time=0.35)
        self.au_mot("2 fois 55")
        l3 = self.ligne([("2 × 55", BLEU_D), ("= 110°", VERT_OK)], 48, buff=0.4)
        self.col(l3, 0.35, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("110 degrés")
        # le coin ENTIER : arc orange sur tout le coin, « 110° » au-delà, à la place du « ? » du défi
        # (relecture HD 02/12 : posé dans une moitié, on pouvait lire « cette moitié fait 110° »)
        e2 = VGroup(angle_marque(o, 0, 110, 2.6, ANG1_C, 0.0, n=0), etiq_angle("110°", o, 82.5, 82.5, 2.95, 30, ANG1_C))
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(e2, scale=1.3), run_time=0.35)
        self.insister(l3[1], 1.15, 0.25)
        self.au_mot("Ce n'est pas un angle droit")
        l4 = self.bloc(["Ce n'est pas un angle droit :", "il est obtus."], 34, JAUNE_TITRE)
        self.col(l4, -0.75, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("il est obtus")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o = P(-1.3, -1.2)
        fig = VGroup(demi(o, 0, 2.6), demi(o, 80, 2.6), angle_marque(o, 0, 40, 1.0, n=1),
                     angle_marque(o, 40, 80, 1.0, n=1), demi(o, 40, 2.6, BISSEC_C, 8),
                     Dot(o, radius=0.09, color=SOMMET))
        lignes = self.finale_gauche(fig, textes=[
            ("La bissectrice coupe l'angle", "en deux moitiés égales."),
            ("L'angle entier est connu ?", "On divise par 2."),
            ("Une moitié est connue ?", "On double.")],
            fs=32, xl=-2.4)
        self.add(fig)
        self.au_mot("La bissectrice coupe")
        self.montrer_ligne(lignes[0], Indicate(fig[4], scale_factor=1.06))
        self.au_mot("L'angle entier")
        self.montrer_ligne(lignes[1], Indicate(VGroup(fig[2], fig[3]), scale_factor=1.06))
        self.au_mot("Une moitié est connue")
        self.montrer_ligne(lignes[2], Indicate(fig[2], scale_factor=1.1))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_moitie()
        self.ecran_double()
        self.ecran_plat()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
