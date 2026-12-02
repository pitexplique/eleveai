# bissectrice_construire.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, BISSECTRICE B2 : CONSTRUIRE UNE BISSECTRICE (micro
# bissectrice_construire), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-bissectrice-construire-short
# (« une bissectrice, c'est toujours à 45° » sur un angle de 100°).
# Décor et métier : Louise, MENUISIÈRE (elle coupe chaque coin du cadre sur sa bissectrice). Q1 B (70 → 35), Q2 A.
# Voix : manim/voix/6e-bissectrice-construire.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py bissectrice:construire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/bissectrice_construire.py BissectriceConstruire6e
# python -m manim render -qh --disable_caching manim/scripts/6e/bissectrice_construire.py BissectriceConstruire6e -o eleveai-maths-6e-bissectrice-construire --media_dir manim/scripts/6e/media-bissectrice-02
# Sortie : manim/sorties/6e/maths/bissectrice/02-construire/eleveai-maths-6e-bissectrice-construire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from bissectrice_6e_commun import *  # noqa: E402,F403


def rapporteur(o, r=2.3, d0=0):
    """Le rapporteur de la série angles 6e (canvas_angles), centre sur o, le 0 vers d0 ; nombres pâles."""
    rp = Rapporteur(o, rayon=r)
    if d0:
        rp.rotate(d2r(d0), about_point=o)
    hors_audit(rp)
    return rp


def repere(o, deg, r, couleur=JAUNE_TITRE):
    """Le petit repère (une croix) placé au bord du rapporteur."""
    c = pp(o, deg, r)
    return VGroup(Line(c + UL * 0.12, c + DR * 0.12, color=couleur, stroke_width=6),
                  Line(c + UR * 0.12, c + DL * 0.12, color=couleur, stroke_width=6))


class BissectriceConstruire6e(PaysageBissectrice6e):
    nom_voix = "6e-bissectrice-construire"
    fichier_marques = "bissectrice_construire_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Construire une bissectrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Construire")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        o = P(1.4, -1.3)
        fig = VGroup(demi(o, 0, 3.6), demi(o, 80, 3.6), Dot(o, radius=0.09, color=SOMMET))
        q = self.bloc(["Au rapporteur,", "ou par pliage."], 40)
        q.move_to(P(0, 0.4)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(fig), run_time=0.5)
        self.au_mot("Au rapporteur")
        rp = rapporteur(o, 1.9)
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(rp), run_time=0.5)
        self.au_mot("par pliage")
        b = demi(o, 40, 3.6, BISSEC_C, 8)
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeOut(rp), Create(b), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Louise, menuisière ─────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        lo = louise(1.3).move_to(P(-5.2, 0.0))
        self.au_mot("Voici Louise")
        nom = self.t("Louise", 40, BLEU_CALCUL).next_to(lo, UP, buff=0.35)
        self.play(FadeIn(lo, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est menuisière")
        met = self.t("menuisière", 30, BLEU_CALCUL).next_to(lo, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        o = P(-1.6, -2.4)
        self.au_mot("Elle fabrique un cadre")
        cadre = VGroup(baguette(o, 0, 5.2, 0.5), baguette(o, 90, 4.6, 0.5))
        self.play(GrowFromPoint(cadre[0], o), GrowFromPoint(cadre[1], o), run_time=0.7)
        self.au_mot("Aux coins")
        a = angle_marque(o, 0, 90, 1.2, WHITE, 0.15)
        self.play(FadeIn(a), Indicate(Dot(o), scale_factor=3), run_time=0.45)
        self.au_mot("Elle coupe")
        coupe = DashedLine(pp(o, 45, -0.45), pp(o, 45, 1.6), color=BISSEC_C, stroke_width=7, dash_length=0.12)
        self.play(Create(coupe), run_time=0.5)
        self.au_mot("sur sa bissectrice")
        a1, a2 = angle_marque(o, 0, 45, 1.25, n=1), angle_marque(o, 45, 90, 1.25, n=1)
        lab = self.t("sur sa bissectrice", 36, BISSEC_C).move_to(P(3.6, 1.7))
        self.play(FadeOut(a), FadeIn(a1), FadeIn(a2), FadeIn(lab, shift=DOWN * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 02 : au rapporteur ──────────────────────────────────────────────────
    def ecran_rapporteur(self):
        self.ecran("02-rapporteur")
        o, L = P(-4.0, -2.4), 4.3
        xl = 0.6
        fig = self.angle_xy(o, 0, 90, L, sens_o=DOWN)
        self.add(fig)
        tit = self.t("Au rapporteur", 44, JAUNE_TITRE)
        self.col(tit, 3.0, xl)
        self.play(Write(tit), run_time=0.4)
        self.au_mot("On mesure")
        l1 = self.t("On mesure l'angle xOy : 90°.", 34)
        self.col(l1, 2.05, xl)
        rp = rapporteur(o, 2.4)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(rp), run_time=0.5)
        self.play(Create(coin_droit(o, 0, 90, 0.4, ANG1_C)), run_time=0.3)
        self.au_mot("On divise par 2")
        l2 = self.ligne([("On divise par 2 :", WHITE), ("45°.", VERT_OK)], 34)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("On place un repère")
        l3 = self.bloc(["On place un repère à 45°", "depuis le côté Ox."], 34)
        self.col(l3, 0.05, xl)
        rep = repere(o, 45, 2.55)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.play(Create(rep), run_time=0.35)
        self.au_mot("depuis le côté")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(fig[0], color=COTE, scale_factor=1.03), run_time=0.45)
        self.au_mot("Puis on trace")
        l4 = self.bloc(["Puis on trace la", "demi-droite depuis O."], 34, BISSEC_C)
        self.col(l4, -1.15, xl)
        b = demi(o, 45, L, BISSEC_C, 8)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("la demi-droite")
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeOut(rp), Create(b), run_time=0.7)
        self.attendre_voix()

    # ── 03 : par pliage ─────────────────────────────────────────────────────
    def ecran_pliage(self):
        self.ecran("03-pliage")
        o, L = P(-5.6, -2.2), 4.3
        d1, d2 = 0, 70
        xl = 0.3
        feuille = Polygon(o, pp(o, d1, L), pp(o, 35, L * 1.1), pp(o, d2, L), fill_color="#fef9c3", fill_opacity=0.16,
                          stroke_width=0)
        fig = self.angle_xy(o, d1, d2, L)
        self.add(feuille, fig)
        tit = self.t("Par pliage", 44, JAUNE_TITRE)
        self.col(tit, 3.0, xl)
        self.play(Write(tit), run_time=0.4)
        self.au_mot("On plie la feuille")
        l1 = self.bloc(["On plie : le côté Ox", "tombe sur le côté Oy."], 34)
        self.col(l1, 2.0, xl)
        rabat = VGroup(Polygon(o, pp(o, d1, L), pp(o, 35, L * 1.1), fill_color="#fde68a", fill_opacity=0.45,
                               stroke_color="#facc15", stroke_width=2), fig[0].copy().set_color(ANG1_C))
        self.add(rabat)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("tombe sur le côté")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        plier(self, rabat, o, 35, run_time=1.2)
        self.au_mot("Le pli passe par O")
        l2 = self.bloc(["Le pli passe par O :", "c'est la bissectrice."], 34, BISSEC_C)
        self.col(l2, 0.6, xl)
        pli = DashedLine(o, pp(o, 35, L * 1.1), color=BISSEC_C, stroke_width=6, dash_length=0.14)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(pli), Indicate(fig[2], scale_factor=1.5), run_time=0.5)
        self.au_mot("c'est la bissectrice")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        plier(self, rabat, o, 35, run_time=0.8)
        self.remove(rabat)
        a1, a2 = angle_marque(o, d1, 35, 1.5, n=1), angle_marque(o, 35, d2, 1.5, n=1)
        self.play(FadeIn(a1), FadeIn(a2), run_time=0.35)
        self.au_mot("On n'a rien mesuré")
        l3 = self.t("On n'a rien mesuré !", 40, JAUNE_TITRE)
        self.col(l3, -0.8, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 04 : vérifier ───────────────────────────────────────────────────────
    def ecran_verifier(self):
        self.ecran("04-verifier")
        o, L = P(-5.5, -2.3), 4.3
        xl = 0.4
        fig = self.angle_xy(o, 0, 90, L, sens_o=DOWN)
        b = demi(o, 45, L, BISSEC_C, 8)
        self.add(fig, b)
        self.au_mot("Pour vérifier")
        l1 = self.bloc(["Pour vérifier, on mesure", "les deux angles obtenus."], 34)
        self.col(l1, 2.4, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("les deux angles")
        a1, a2 = angle_marque(o, 0, 45, 1.6, ANG1_C, 0.3), angle_marque(o, 45, 90, 1.3, ANG2_C, 0.3)
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(a1), FadeIn(a2), run_time=0.45)
        self.au_mot("Ils doivent être égaux")
        l2 = self.t("Ils doivent être égaux :", 36, JAUNE_TITRE)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("45 degrés et")
        l3 = self.ligne([("45°", EGAL_C), ("et", WHITE), ("45°", EGAL_C)], 50, buff=0.3)
        self.col(l3, 0.0, xl)
        b1, b2 = angle_marque(o, 0, 45, 1.6, n=1), angle_marque(o, 45, 90, 1.6, n=1)
        e1 = etiq_angle("45°", o, 0, 45, 2.4, 32, EGAL_C)
        e2 = etiq_angle("45°", o, 45, 90, 2.4, 32, EGAL_C)
        self.play(FadeIn(l3[0], scale=1.2), FadeOut(a1), FadeIn(b1), FadeIn(e1), run_time=0.35)
        self.au_mot("45 degrés", 2)
        self.play(FadeIn(l3[1]), FadeIn(l3[2], scale=1.2), FadeOut(a2), FadeIn(b2), FadeIn(e2), run_time=0.35)
        self.play(Create(self.coche().next_to(l3, RIGHT, buff=0.4)), run_time=0.35)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-4.4, 0.0), 2.8
        c1, c2 = demi(o, 0, L, COTE, 6), demi(o, 70, L, COTE, 6)
        so = sommet_pt(o, "O", DL, 26)
        lx = lettre_cote(o, 0, L, "x", 26, cote=-1)
        a = angle_marque(o, 0, 70, 0.75, ANG1_C, 0.2)
        e70 = etiq_angle("70°", o, 0, 70, 1.4, 26, ANG1_C)
        rp = rapporteur(o, 2.0)
        qm = hors_audit(Text("?", font_size=40, color=JAUNE_TITRE, weight=BOLD)).move_to(pp(o, 35, 2.6))

        def h0(sc):
            sc.play(Create(c1), Create(c2), FadeIn(so), FadeIn(lx), FadeIn(a), FadeIn(e70), run_time=0.4)

        def h2(sc):
            sc.play(FadeIn(rp), FadeIn(qm), FadeOut(e70), run_time=0.4)  # (70° pas sous les graduations)

        def apres(sc):
            rep = repere(o, 35, 2.1)
            b = demi(o, 35, L, BISSEC_C, 7)
            e35 = etiq_angle("35°", o, 0, 35, 1.45, 24, EGAL_C)
            sc.play(FadeOut(qm), FadeOut(a), Create(rep), run_time=0.35)
            sc.play(Create(b), FadeIn(e35), FadeOut(rp), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["L'angle xOy mesure 70°.", "Pour tracer sa bissectrice",
                              "au rapporteur, à combien", "de degrés de Ox", "place-t-on le repère ?"],
                             [self.choix("70°"), self.choix("35°"), self.choix("140°")], 1,
                             ["La bissectrice est", "au milieu de l'angle :", "70 ÷ 2 = 35°."],
                             -0.8, couper={2: ("70 ÷ 2", "= 35°.")}, mot_q="L'angle",   # (relecture HD 02/12 : -0,45 touchait « O »)
                             hooks={0: h0, 2: h2}, autres_r=apres)

    # ── 06 : le piège (pas toujours 45°) ────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        self.au_mot("La bissectrice n'est pas")
        l1 = self.t("La bissectrice n'est pas toujours à 45° !", 36, JAUNE_TITRE)
        gauche(l1, -6.2, 2.15)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        og, od = P(-5.8, -2.3), P(2.6, -2.3)
        g = VGroup(demi(og, 0, 3.0), demi(og, 90, 3.0), coin_droit(og, 0, 90, 0.4, WHITE),
                   Dot(og, radius=0.09, color=SOMMET))
        self.au_mot("45 degrés, c'est seulement")
        l2 = self.ligne([("45° :", EGAL_C), ("seulement pour un angle droit.", WHITE)], 32)
        l2.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        gauche(l2, -6.2, 1.35)
        bg = demi(og, 45, 3.0, BISSEC_C, 7)
        eg = etiq_angle("45°", og, 0, 45, 1.9, 28, EGAL_C)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(g), run_time=0.5)
        self.play(Create(bg), FadeIn(eg), run_time=0.4)
        self.au_mot("Pour un angle de 120")
        d = VGroup(demi(od, 0, 3.2), demi(od, 120, 3.2), Dot(od, radius=0.09, color=SOMMET))
        e120 = etiq_angle("120°", od, 0, 120, 1.0, 28, ANG1_C)
        faux = DashedLine(od, pp(od, 45, 3.0), color=ROUGE_ERREUR, stroke_width=6, dash_length=0.14)
        l3 = self.ligne([("Pour 120° :", ANG1_C), ("c'est 60°.", VERT_OK)], 32)
        l3.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        gauche(l3, 1.6, 1.35)
        self.play(Create(d), FadeIn(e120), FadeIn(l3[0], shift=UP * 0.1), run_time=0.45)
        self.play(Create(faux), run_time=0.35)
        barre = Cross(stroke_color=ROUGE_ERREUR, stroke_width=6).scale(0.25).move_to(pp(od, 45, 2.2))
        self.play(Create(barre), run_time=0.3)
        self.au_mot("c'est 60")
        bd = demi(od, 60, 3.2, BISSEC_C, 7)
        e1 = etiq_angle("60°", od, 0, 60, 1.95, 28, EGAL_C)
        e2 = etiq_angle("60°", od, 60, 120, 1.95, 28, EGAL_C)
        self.play(FadeOut(faux), FadeOut(barre), FadeOut(e120), Create(bd), FadeIn(e1), FadeIn(e2),
                  FadeIn(l3[1], shift=UP * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-5.5, 0.1), 2.6
        d1, d2 = 0, 70
        feuille = Polygon(o, pp(o, d1, L), pp(o, 35, L * 1.1), pp(o, d2, L), fill_color="#fef9c3", fill_opacity=0.16,
                          stroke_width=0)
        fig = VGroup(demi(o, d1, L, COTE, 6), demi(o, d2, L, COTE, 6))
        so = sommet_pt(o, "O", DL, 26)
        lx, ly = lettre_cote(o, d1, L, "x", 26, cote=-1), lettre_cote(o, d2, L, "y", 26)
        rabat = VGroup(Polygon(o, pp(o, d1, L), pp(o, 35, L * 1.1), fill_color="#fde68a", fill_opacity=0.45,
                               stroke_color="#facc15", stroke_width=2), fig[0].copy().set_color(ANG1_C))

        def h0(sc):
            sc.play(FadeIn(feuille), Create(fig), FadeIn(so), FadeIn(lx), FadeIn(ly), run_time=0.4)
            sc.add(rabat)
            plier(sc, rabat, o, 35, run_time=0.9)

        def h1(sc):
            sc.play(Indicate(DashedLine(o, pp(o, 35, L * 1.1), color=JAUNE_TITRE, stroke_width=5)), run_time=0.5)

        def apres(sc):
            pli = DashedLine(o, pp(o, 35, L * 1.1), color=BISSEC_C, stroke_width=6, dash_length=0.12)
            sc.play(Create(pli), run_time=0.35)
            plier(sc, rabat, o, 35, run_time=0.7)
            sc.remove(rabat)
            sc.play(FadeIn(angle_marque(o, d1, 35, 1.0, n=1)), FadeIn(angle_marque(o, 35, d2, 1.0, n=1)), run_time=0.35)

        self.question_cercle("07-question", "07b-reponse",
                             ["On plie la feuille", "pour que Ox tombe sur Oy.", "Que représente le pli ?"],
                             [self.choix2("la bissectrice", "de l'angle xOy"), self.choix("un côté de l'angle"),
                              self.choix2("la médiatrice", "de l'angle")], 0,
                             ["Le pli pose un côté", "sur l'autre. Les deux", "angles se superposent :",
                              "ils sont égaux."],
                             -0.6, mot_q="On plie", hooks={1: h0, 2: h1}, autres_r=apres)

    # ── 08 : le défi (le cadre en triangle équilatéral) ─────────────────────
    def triangle(self):
        a, b = P(-6.0, -2.4), P(-1.4, -2.4)
        c = P(-3.7, -2.4 + 4.6 * np.sqrt(3) / 2)
        cadre = VGroup(baguette(a, 0, 4.6, 0.42), baguette(b, 120, 4.6, 0.42), baguette(c, 240, 4.6, 0.42))
        return a, b, c, cadre

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, c, cadre = self.triangle()
        xl = 0.4
        self.au_mot("Louise fait un cadre")
        l1 = self.bloc(["Un cadre en triangle", "équilatéral :"], 34, GRAY_B)
        self.col(l1, 1.9, xl)
        self.play(FadeIn(cadre), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("chaque coin mesure")
        l2 = self.ligne([("chaque coin mesure", WHITE), ("60°.", ANG1_C)], 34)
        self.col(l2, 0.85, xl)
        coins = VGroup(angle_marque(a, 0, 60, 0.7, ANG1_C, 0.3), angle_marque(b, 120, 180, 0.7, ANG1_C, 0.3),
                       angle_marque(c, 240, 300, 0.7, ANG1_C, 0.3))
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(coins), run_time=0.45)
        self.au_mot("Elle coupe chaque baguette")
        l3 = self.bloc(["Elle coupe sur la", "bissectrice du coin."], 34, BISSEC_C)
        self.col(l3, -0.15, xl)
        coupe = DashedLine(pp(a, 30, -0.3), pp(a, 30, 1.6), color=BISSEC_C, stroke_width=6, dash_length=0.12)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("sur la bissectrice")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(coupe), run_time=0.45)
        self.au_mot("Quel angle de coupe")
        q = self.t("Quel angle de coupe ?", 40, JAUNE_TITRE)
        self.col(q, -1.15, xl)
        qm = etiq_angle("?", a, 17, 17, 2.35, 40, JAUNE_TITRE)  # (relecture HD : ne touche plus la baguette du bas)
        self.play(FadeIn(q, shift=UP * 0.1), FadeIn(qm, scale=1.3), run_time=0.45)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, c, cadre = self.triangle()
        self.add(cadre)
        xl = 0.4
        self.au_mot("La bissectrice partage")
        l1 = self.bloc(["La bissectrice partage", "le coin en deux :"], 36)
        self.col(l1, 1.95, xl)
        coupe = demi(a, 30, 2.3, BISSEC_C, 7)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(coupe), run_time=0.4)
        self.au_mot("le coin en deux")
        a1, a2 = angle_marque(a, 0, 30, 1.3, n=1), angle_marque(a, 30, 60, 1.3, n=1)
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(a1), FadeIn(a2), run_time=0.4)
        self.au_mot("60 divisé par 2")
        l2 = self.ligne([("60 ÷ 2", BLEU_D), ("= 30°", VERT_OK)], 48, buff=0.45)
        self.col(l2, 0.6, xl)
        self.play(FadeIn(l2[0], scale=1.2), run_time=0.3)
        self.au_mot("30 degrés")
        e1 = etiq_angle("30°", a, 0, 30, 2.05, 28, EGAL_C)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(e1, scale=1.3), run_time=0.4)
        self.insister(l2[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o = P(-1.3, -1.2)
        fig = VGroup(demi(o, 0, 2.6), demi(o, 80, 2.6), angle_marque(o, 0, 40, 1.0, n=1),
                     angle_marque(o, 40, 80, 1.0, n=1), demi(o, 40, 2.6, BISSEC_C, 8),
                     Dot(o, radius=0.09, color=SOMMET))
        lignes = self.finale_gauche(fig, textes=[
            ("Au rapporteur : on mesure,", "on divise par 2, on trace."),
            ("Par pliage : un côté sur l'autre,", "le pli est la bissectrice."),
            ("On vérifie :", "deux angles égaux.")],
            fs=32, xl=-2.4)
        self.add(fig)
        self.au_mot("Au rapporteur")
        self.montrer_ligne(lignes[0], Indicate(fig[4], scale_factor=1.06))
        self.au_mot("Par pliage")
        self.montrer_ligne(lignes[1], Indicate(fig[4], color=BISSEC_C, scale_factor=1.06))
        self.au_mot("On vérifie")
        self.montrer_ligne(lignes[2], Indicate(VGroup(fig[2], fig[3]), scale_factor=1.06))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_rapporteur()
        self.ecran_pliage()
        self.ecran_verifier()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
