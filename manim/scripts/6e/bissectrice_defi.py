# bissectrice_defi.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, BISSECTRICE B4 : DÉFIS DE BISSECTRICE (micro bissectrice_defi),
# AVEC VOIX. Paysage 16:9, CEINTURE BLEUE. Short jumeau : 6e-bissectrice-defi-short (l'éventail plié deux fois : 45°).
# Décor et métier : Rose, COUTURIÈRE (le tissu plié en deux, puis encore en deux). Q1 C (120 → 60 → 30), Q2 A (30 et 50).
# Voix : manim/voix/6e-bissectrice-defi.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py bissectrice:defi
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/bissectrice_defi.py BissectriceDefi6e
# python -m manim render -qh --disable_caching manim/scripts/6e/bissectrice_defi.py BissectriceDefi6e -o eleveai-maths-6e-bissectrice-defi --media_dir manim/scripts/6e/media-bissectrice-04
# Sortie : manim/sorties/6e/maths/bissectrice/04-defi/eleveai-maths-6e-bissectrice-defi.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from bissectrice_6e_commun import *  # noqa: E402,F403

TISSU_C = "#a78bfa"


def tissu(c, w, h):
    """Un tissu violet à pois, rectangle w × h centré en c."""
    g = VGroup(Rectangle(width=w, height=h, fill_color=TISSU_C, fill_opacity=0.85, stroke_color="#6d28d9",
                         stroke_width=3).move_to(c))
    for i in range(int(w / 0.5)):
        for j in range(int(h / 0.5)):
            g.add(Dot(np.array(c) + P(-w / 2 + 0.25 + i * 0.5, -h / 2 + 0.25 + j * 0.5), radius=0.05,
                      color="#f5f3ff"))
    return g


def eventail(o, n, d0=0, d1=180, r=2.6):
    """n petits angles égaux de d0 à d1, couleurs alternées, et leurs plis."""
    g = VGroup()
    pas = (d1 - d0) / n
    for k in range(n):
        g.add(secteur(o, d0 + k * pas, d0 + (k + 1) * pas, r, (EGAL_C, "#a5f3fc")[k % 2], 0.45))
    for k in range(n + 1):
        g.add(demi(o, d0 + k * pas, r, BISSEC_C if 0 < k < n else COTE, 5))
    return g


class BissectriceDefi6e(PaysageBissectrice6e):
    nom_voix = "6e-bissectrice-defi"
    fichier_marques = "bissectrice_defi_marques.json"
    ceinture = "bleue"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis de bissectrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Défis de bissectrice")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        o = P(1.6, -1.3)
        fig = VGroup(demi(o, 0, 3.6), demi(o, 90, 3.6), Dot(o, radius=0.09, color=SOMMET))
        q = self.bloc(["Des bissectrices", "dans des bissectrices,", "une seule par angle."], 36)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(fig), run_time=0.4)
        self.au_mot("Des bissectrices")
        b1 = demi(o, 45, 3.6, BISSEC_C, 8)
        self.play(FadeIn(q[0], shift=UP * 0.2), Create(b1), run_time=0.45)
        self.au_mot("dans des bissectrices")
        b2 = demi(o, 22.5, 3.4, BISSEC_C, 6)
        self.play(FadeIn(q[1], shift=UP * 0.2), Create(b2), run_time=0.45)
        self.au_mot("une seule bissectrice")
        self.play(FadeIn(q[2], shift=UP * 0.2), FadeOut(b2), Indicate(b1, color=BISSEC_C), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Rose, couturière ───────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ro = rose(1.3).move_to(P(-5.2, 0.0))
        self.au_mot("Voici Rose")
        nom = self.t("Rose", 40, BLEU_CALCUL).next_to(ro, UP, buff=0.35)
        self.play(FadeIn(ro, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est couturière")
        met = self.t("couturière", 30, BLEU_CALCUL).next_to(ro, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        c = P(1.6, -0.3)
        ts = tissu(c, 5.0, 4.0)
        self.au_mot("Elle plie un tissu")
        self.play(FadeIn(ts, scale=0.9), run_time=0.5)
        moitie = VGroup(*[m for m in ts if m.get_center()[0] < c[0] - 0.01 or isinstance(m, Rectangle)])
        self.au_mot("en deux")
        dro = tissu(c + RIGHT * 1.25, 2.5, 4.0)
        gau = tissu(c + LEFT * 1.25, 2.5, 4.0)
        self.remove(ts)
        self.add(dro, gau)
        plier(self, gau, c, 90, run_time=0.8)
        self.remove(gau)
        self.au_mot("puis encore en deux")
        haut = tissu(c + RIGHT * 1.25 + UP * 1.0, 2.5, 2.0)
        bas = tissu(c + RIGHT * 1.25 + DOWN * 1.0, 2.5, 2.0)
        self.remove(dro)
        self.add(bas, haut)
        plier(self, haut, c, 0, run_time=0.8)
        self.remove(haut)
        self.au_mot("une jupe bien ronde")
        jupe = VGroup(Circle(radius=2.0, fill_color=TISSU_C, fill_opacity=0.7, stroke_color="#6d28d9",
                             stroke_width=4).move_to(c),
                      Circle(radius=0.45, fill_color=BLACK, fill_opacity=1, stroke_color="#6d28d9",
                             stroke_width=3).move_to(c))
        self.play(FadeOut(bas), GrowFromCenter(jupe), run_time=0.6)
        self.attendre_voix()

    # ── 02 : les plis successifs ────────────────────────────────────────────
    def ecran_plis(self):
        self.ecran("02-plis")
        o, L = P(-3.3, -2.3), 3.2
        xl = 0.9
        dr_ = Line(pp(o, 180, L), pp(o, 0, L), color=COTE, stroke_width=7)
        self.add(dr_, Dot(o, radius=0.09, color=SOMMET))
        self.au_mot("Le tissu déplié")
        l1 = self.ligne([("Un angle plat :", WHITE), ("180°", ANG1_C)], 36)
        self.col(l1, 2.6, xl)
        f180 = secteur(o, 0, 180, L * 0.95, TISSU_C, 0.4)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(f180), run_time=0.45)
        self.au_mot("180 degrés")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Premier pli")
        l2 = self.ligne([("Premier pli :", WHITE), ("90°", EGAL_C)], 36)
        self.col(l2, 1.6, xl)
        b1 = demi(o, 90, L, BISSEC_C, 7)
        g = secteur(o, 90, 180, L * 0.95, "#c4b5fd", 0.55)
        self.add(g)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(b1), run_time=0.4)
        plier(self, g, o, 90, run_time=0.8)
        self.au_mot("90 degrés")
        e90 = etiq_angle("90°", o, 0, 90, 1.4, 30, EGAL_C)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(e90), run_time=0.3)
        self.au_mot("Deuxième pli")
        l3 = self.ligne([("Deuxième pli :", WHITE), ("45°", EGAL_C)], 36)
        self.col(l3, 0.6, xl)
        b2 = demi(o, 45, L, BISSEC_C, 6)
        g2 = secteur(o, 45, 90, L * 0.95, "#ddd6fe", 0.6)
        self.add(g2)
        self.play(FadeIn(l3[0], shift=UP * 0.1), FadeOut(e90), Create(b2), run_time=0.4)
        plier(self, g2, o, 45, run_time=0.8)
        self.au_mot("45 degrés")
        e45 = etiq_angle("45°", o, 0, 45, 2.1, 30, EGAL_C)
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(e45), run_time=0.3)
        self.au_mot("À chaque pli")
        l4 = self.bloc(["À chaque pli,", "on divise par 2."], 40, JAUNE_TITRE)
        self.col(l4, -0.75, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("on divise par 2")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 03 : une seule bissectrice ──────────────────────────────────────────
    def ecran_unique(self):
        self.ecran("03-unique")
        o, L = P(-5.6, -2.3), 4.3
        xl = 0.3
        fig = self.angle_xy(o, 0, 80, L)
        self.add(fig)
        v = ValueTracker(40.0)
        dd = always_redraw(lambda: demi(o, v.get_value(), L, BISSEC_C if abs(v.get_value() - 40) < 0.5 else WHITE, 8))
        s1 = always_redraw(lambda: secteur(o, 0, v.get_value(), 1.9 if abs(v.get_value() - 40) < 0.5 else 2.1,
                                           EGAL_C if abs(v.get_value() - 40) < 0.5 else ANG1_C, 0.35))
        s2 = always_redraw(lambda: secteur(o, v.get_value(), 80, 1.9 if abs(v.get_value() - 40) < 0.5 else 1.7,
                                           EGAL_C if abs(v.get_value() - 40) < 0.5 else ANG2_C, 0.35))
        self.au_mot("Un angle a une seule bissectrice")
        l1 = self.bloc(["Un angle a une seule", "bissectrice."], 38, JAUNE_TITRE)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.add(s1, s2, dd)
        self.au_mot("seule bissectrice")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Une seule demi-droite")
        l2 = self.bloc(["Une seule demi-droite le coupe", "en deux angles égaux."], 32)
        self.col(l2, 1.35, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("en deux angles égaux")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Si on la tourne")
        l3 = self.t("Si on la tourne un peu :", 34)
        self.col(l3, 0.2, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), v.animate.set_value(30), run_time=0.8)
        self.au_mot("un angle grandit")
        l4 = self.ligne([("un angle grandit,", ANG2_C)], 34)
        self.col(l4, -0.65, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), v.animate.set_value(22), run_time=0.7)
        self.au_mot("l'autre rétrécit")
        l5 = self.ligne([("l'autre rétrécit.", ANG1_C)], 34)
        self.col(l5, -1.4, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), Indicate(s1, color=ANG1_C), run_time=0.6)
        self.attendre_voix()

    # ── 04 : l'exemple 100° → 40° et 60° ────────────────────────────────────
    def ecran_tourner(self):
        self.ecran("04-tourner")
        o, L = P(-4.6, -2.3), 3.9
        xl = 0.6
        fig = self.angle_xy(o, 0, 100, L)
        self.add(fig)
        self.au_mot("L'angle x O y mesure 100")
        l1 = self.t("L'angle xOy mesure 100° :", 34)
        self.col(l1, 2.6, xl)
        e100 = etiq_angle("100°", o, 0, 100, 1.05, 28, ANG1_C)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(e100), run_time=0.45)
        self.au_mot("deux angles de 50")
        l2 = self.ligne([("deux angles de", WHITE), ("50°.", EGAL_C)], 34)
        self.col(l2, 1.75, xl)
        b = demi(o, 50, L, BISSEC_C, 8)
        e1 = etiq_angle("50°", o, 0, 50, 2.25, 28, EGAL_C)
        e2 = etiq_angle("50°", o, 50, 100, 2.25, 28, EGAL_C)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeOut(e100), Create(b), FadeIn(e1), FadeIn(e2), run_time=0.5)
        self.au_mot("On tourne la demi-droite")
        l3 = self.bloc(["On tourne la demi-droite", "de 10° :"], 34)
        self.col(l3, 0.85, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), FadeOut(e1), FadeOut(e2), run_time=0.3)
        self.au_mot("de 10 degrés")
        b2 = b.copy().set_color(WHITE)
        fl = Arc(radius=3.3, start_angle=d2r(50), angle=d2r(10), arc_center=o, color=JAUNE_TITRE, stroke_width=5)
        e10 = etiq_angle("10°", o, 50, 60, 3.75, 24, JAUNE_TITRE)
        self.play(FadeIn(l3[1], shift=UP * 0.1), Rotate(b2, angle=d2r(10), about_point=o), Create(fl), FadeIn(e10),
                  b.animate.set_opacity(0.25), run_time=0.7)
        self.au_mot("On obtient 40")
        l4 = self.ligne([("40°", ANG2_C), ("et", WHITE), ("60°.", ANG1_C)], 44, buff=0.25)
        self.col(l4, -0.25, xl)
        a1 = angle_marque(o, 0, 60, 1.5, ANG1_C, 0.3)
        a2 = angle_marque(o, 60, 100, 1.2, ANG2_C, 0.3)
        f1 = etiq_angle("60°", o, 0, 60, 2.25, 28, ANG1_C)
        f2 = etiq_angle("40°", o, 60, 100, 2.05, 28, ANG2_C)
        self.play(FadeIn(l4[0], scale=1.2), FadeIn(a2), FadeIn(f2), FadeOut(fl), FadeOut(e10), run_time=0.35)
        self.au_mot("et 60")
        self.play(FadeIn(l4[1]), FadeIn(l4[2], scale=1.2), FadeIn(a1), FadeIn(f1), run_time=0.35)
        self.au_mot("La somme reste")
        l5 = self.ligne([("La somme reste", JAUNE_TITRE), ("100°.", JAUNE_TITRE)], 38)
        self.col(l5, -1.25, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-3.8, 0.0), 2.9
        fig = VGroup(demi(o, 0, L, COTE, 6), demi(o, 120, L, COTE, 6), Dot(o, radius=0.08, color=SOMMET))
        a = angle_marque(o, 0, 120, 0.7, ANG1_C, 0.2)
        # l'angle ENTIER : arc orange au-dehors, « 120° » au-delà (relecture HD 02/12 : il touchait le côté, seul dans
        # une moitié) ; il reste affiché
        e120 = VGroup(angle_marque(o, 0, 120, 2.35, ANG1_C, 0.0, n=0), etiq_angle("120°", o, 95, 95, 2.7, 24, ANG1_C))
        b1 = demi(o, 60, L, BISSEC_C, 6)
        b2 = demi(o, 30, L, BISSEC_C, 5)

        def h0(sc):
            sc.play(Create(fig), FadeIn(a), FadeIn(e120), run_time=0.4)

        def h1(sc):
            sc.play(Create(b1), FadeOut(a), run_time=0.4)

        def h2(sc):
            sc.play(Create(b2), run_time=0.4)

        def apres(sc):
            p1 = angle_marque(o, 0, 30, 1.3, EGAL_C, 0.45, n=2)
            p2 = angle_marque(o, 30, 60, 1.3, EGAL_C, 0.45, n=2)  # (l'autre moitié des 60° : même codage)
            e = etiq_angle("30°", o, 0, 30, 1.95, 24, EGAL_C)
            sc.play(FadeIn(p1), FadeIn(p2), FadeIn(e), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un angle mesure 120°.", "On trace sa bissectrice,", "puis la bissectrice",
                              "d'une des deux moitiés.", "Le plus petit angle ?"],
                             [self.choix("60°"), self.choix("40°"), self.choix("30°")], 2,
                             ["120 ÷ 2 = 60,", "puis 60 ÷ 2 = 30°."],
                             -0.65, couper={0: ("120 ÷ 2", "= 60,"), 1: ("puis 60 ÷ 2", "= 30°.")},
                             mot_q="Un angle", hooks={0: h0, 1: h1, 3: h2}, autres_r=apres)

    # ── 06 : le piège (bissectrice ≠ médiatrice) ────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        og = P(-5.9, -2.6)
        a = VGroup(demi(og, 0, 3.3), demi(og, 70, 2.8), Dot(og, radius=0.09, color=SOMMET))
        self.au_mot("La bissectrice partage un angle")
        l1 = self.bloc(["La bissectrice", "partage un angle."], 34, BISSEC_C)
        l1.move_to(P(-4.0, 1.7))
        b = demi(og, 35, 3.3, BISSEC_C, 8)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(a), run_time=0.45)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(b), FadeIn(angle_marque(og, 0, 35, 1.3, n=1)),
                  FadeIn(angle_marque(og, 35, 70, 1.3, n=1)), run_time=0.5)
        self.au_mot("La médiatrice partage un segment")
        l2 = self.bloc(["La médiatrice", "partage un segment."], 34, DIAM_C)
        l2.move_to(P(2.6, 1.7))
        A, B = P(0.8, -1.4), P(4.4, -1.4)
        sg = VGroup(Line(A, B, color=WHITE, stroke_width=7), Dot(A, radius=0.08), Dot(B, radius=0.08))
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(sg), run_time=0.45)
        M = (A + B) / 2
        med = Line(M + DOWN * 1.2, M + UP * 1.55, color=DIAM_C, stroke_width=7)
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(med), Create(coin_droit(M, 0, 90, 0.3, DIAM_C)), run_time=0.5)
        self.au_mot("La bissectrice est une demi-droite")
        l3 = self.bloc(["une demi-droite", "qui part du sommet"], 28, BISSEC_C)
        l3.move_to(P(-3.7, 0.75))
        self.play(FadeIn(l3[0], shift=UP * 0.1), Indicate(b, color=BISSEC_C), run_time=0.4)
        self.au_mot("qui part du sommet")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("La médiatrice est une droite")
        l4 = self.bloc(["une droite perpendiculaire,", "par le milieu"], 28, DIAM_C)
        l4.move_to(P(2.6, 0.7))
        self.play(FadeIn(l4[0], shift=UP * 0.1), Indicate(med, color=DIAM_C), run_time=0.4)
        self.au_mot("qui passe par le milieu")
        mk = VGroup(*[Line(p + DOWN * 0.13 + LEFT * 0.04, p + UP * 0.13 + RIGHT * 0.04, color=WHITE, stroke_width=4)
                      for p in ((A + M) / 2, (M + B) / 2)])
        self.play(FadeIn(l4[1], shift=UP * 0.1), Create(mk), run_time=0.35)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-5.5, 0.1), 2.9
        fig = VGroup(demi(o, 0, L, COTE, 6), demi(o, 80, L, COTE, 6), Dot(o, radius=0.08, color=SOMMET))
        # l'angle ENTIER : arc orange au-dehors, « 80° » au-delà (relecture HD 02/12 : il touchait le côté [Oy))
        e80 = VGroup(angle_marque(o, 0, 80, 2.3, ANG1_C, 0.0, n=0), etiq_angle("80°", o, 61, 61, 2.65, 22, ANG1_C))
        b = demi(o, 40, L, BISSEC_C, 6)
        b2 = demi(o, 40, L, WHITE, 6)

        def h0(sc):
            sc.play(Create(fig), FadeIn(e80), Create(b), run_time=0.4)

        def h1(sc):
            sc.add(b2)
            sc.play(Rotate(b2, angle=d2r(-10), about_point=o), b.animate.set_opacity(0.25), run_time=0.6)

        def apres(sc):
            a1 = angle_marque(o, 0, 30, 1.55, ANG1_C, 0.35)
            a2 = angle_marque(o, 30, 80, 1.25, ANG2_C, 0.35)
            f1 = etiq_angle("30°", o, 0, 30, 2.15, 22, ANG1_C)
            f2 = etiq_angle("50°", o, 30, 80, 1.95, 22, ANG2_C)
            sc.play(FadeOut(e80), FadeIn(a1), FadeIn(a2), FadeIn(f1), FadeIn(f2), run_time=0.25)

        self.question_cercle("07-question", "07b-reponse",
                             ["La bissectrice d'un angle", "de 80° tourne de 10°.", "Que deviennent",
                              "les deux angles ?"],
                             [self.choix("30° et 50°"), self.choix("40° et 40°"), self.choix("50° et 50°")], 0,
                             ["Avant : 40 et 40.", "On tourne de 10 :", "un angle perd 10,", "l'autre gagne 10 :",
                              "30° et 50°. Toujours 80."],
                             -0.55, couper={3: ("l'autre gagne", "10 :")}, sans_audit=(2,),
                             mot_q="La bissectrice", hooks={1: h0, 2: h1}, autres_r=apres)

    # ── 08 : le défi (trois plis) ───────────────────────────────────────────
    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        o, L = P(-3.6, -2.2), 3.0
        xl = 0.5
        dr_ = Line(pp(o, 180, L), pp(o, 0, L), color=COTE, stroke_width=7)
        f = secteur(o, 0, 180, L * 0.95, TISSU_C, 0.4)
        self.au_mot("Rose plie un angle plat")
        l1 = self.ligne([("Un angle plat :", GRAY_B), ("180°", ANG1_C)], 36)
        self.col(l1, 2.2, xl)
        self.play(Create(dr_), FadeIn(f), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("180 degrés")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("en deux, puis en deux")
        l2 = self.bloc(["plié en deux, puis en deux,", "puis encore en deux."], 32)
        self.col(l2, 1.25, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(demi(o, 90, L, BISSEC_C, 6)), run_time=0.4)
        self.au_mot("puis encore en deux")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(demi(o, 45, L, BISSEC_C, 5)),
                  Create(demi(o, 22.5, L, BISSEC_C, 4)), run_time=0.5)
        self.au_mot("Combien mesure le petit angle")
        q1 = self.t("Le petit angle : combien ?", 34, JAUNE_TITRE)
        self.col(q1, 0.2, xl)
        qm = etiq_angle("?", o, 0, 22.5, 3.45, 34, JAUNE_TITRE)
        self.play(FadeIn(q1, shift=UP * 0.1), FadeIn(qm, scale=1.3), run_time=0.4)
        self.au_mot("combien de petits angles")
        q2 = self.t("Combien de petits angles ?", 34, JAUNE_TITRE)
        self.col(q2, -0.65, xl)
        self.play(FadeIn(q2, shift=UP * 0.1), run_time=0.35)
        self.pause_defi(y=-1.55)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        o, L = P(-3.6, -2.2), 3.0
        dr_ = Line(pp(o, 180, L), pp(o, 0, L), color=COTE, stroke_width=7)
        self.add(dr_)
        xl = 0.5
        self.au_mot("Correction")
        l1 = self.ligne([("180", ANG1_C), ("→ 90", EGAL_C), ("→ 45", EGAL_C), ("→ 22,5°", VERT_OK)], 36, buff=0.2)
        self.col(l1, 2.2, xl)
        self.au_mot("180, puis")
        e2 = eventail(o, 2, r=L * 0.95)
        self.play(FadeIn(l1[0]), FadeIn(e2), run_time=0.3)
        self.au_mot("puis 90")
        self.play(FadeIn(l1[1]), run_time=0.25)
        self.au_mot("puis 45")
        e4 = eventail(o, 4, r=L * 0.95)
        self.play(FadeIn(l1[2]), FadeOut(e2), FadeIn(e4), run_time=0.25)
        self.au_mot("puis 22,5")
        e8 = eventail(o, 8, r=L * 0.95)
        self.play(FadeIn(l1[3]), FadeOut(e4), FadeIn(e8), run_time=0.3)
        self.au_mot("À chaque pli")
        l2 = self.bloc(["À chaque pli, le nombre", "de parts double :"], 32)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("le nombre de parts double")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("2, puis 4")
        l3 = self.ligne([("2", BLEU_D), ("→ 4", BLEU_D), ("→ 8 petits angles", VERT_OK)], 36, buff=0.2)
        self.col(l3, 0.0, xl)
        self.play(FadeIn(l3[0]), run_time=0.2)
        self.au_mot("puis 4", 2)
        self.play(FadeIn(l3[1]), run_time=0.2)
        self.au_mot("puis 8")
        nums = VGroup(*[hors_audit(Text(str(k + 1), font_size=24, color=BLACK, weight=BOLD))
                        .move_to(pp(o, 11.25 + 22.5 * k, L * 0.72)) for k in range(8)])
        self.play(FadeIn(l3[2]), LaggedStart(*[FadeIn(n, scale=1.4) for n in nums], lag_ratio=0.1), run_time=0.7)
        self.au_mot("8 fois 22,5")
        l4 = self.ligne([("8 × 22,5", BLEU_D), ("= 180", VERT_OK)], 44, buff=0.4)
        self.col(l4, -1.05, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.3)
        self.au_mot("180", 2)
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l4[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o = P(-1.3, -1.2)
        fig = VGroup(demi(o, 0, 2.6), demi(o, 90, 2.6), angle_marque(o, 0, 22.5, 1.0, n=1),
                     angle_marque(o, 22.5, 45, 1.0, n=1), demi(o, 45, 2.6, BISSEC_C, 8),
                     demi(o, 22.5, 2.4, BISSEC_C, 5), Dot(o, radius=0.09, color=SOMMET))
        lignes = self.finale_gauche(fig, textes=[
            ("Une bissectrice dans une bissectrice :", "÷ 2, puis encore ÷ 2."),
            ("Un angle a une seule", "bissectrice."),
            ("Ne la confonds pas avec la médiatrice,", "qui partage un segment.")],
            fs=30, xl=-2.4)
        self.add(fig)
        self.au_mot("Une bissectrice dans")
        self.montrer_ligne(lignes[0], Indicate(fig[5], scale_factor=1.06))
        self.au_mot("Un angle a une seule")
        self.montrer_ligne(lignes[1], Indicate(fig[4], color=BISSEC_C, scale_factor=1.06))
        self.au_mot("Ne la confonds pas")
        self.montrer_ligne(lignes[2])
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_plis()
        self.ecran_unique()
        self.ecran_tourner()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
