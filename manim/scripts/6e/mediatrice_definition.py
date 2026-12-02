# mediatrice_definition.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, MÉDIATRICE M1 : LA DÉFINITION (micro mediatrice_definition),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-mediatrice-definition-short (la bascule penchée).
# Décor et métier : Elsa, CHARPENTIÈRE (la poutre de 6 m, le poteau au milieu et bien droit).
# Q1 B (par le milieu sans angle droit : non), Q2 A (une seule médiatrice).
# Voix : manim/voix/6e-mediatrice-definition.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py mediatrice:definition
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/mediatrice_definition.py MediatriceDefinition6e
# python -m manim render -qh --disable_caching manim/scripts/6e/mediatrice_definition.py MediatriceDefinition6e -o eleveai-maths-6e-mediatrice-definition --media_dir manim/scripts/6e/media-mediatrice-01
# Sortie : manim/sorties/6e/maths/mediatrice/01-definition/eleveai-maths-6e-mediatrice-definition.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F403


def poteau(haut, bas, ep=0.3):
    """Le poteau en bois, vertical, de `haut` à `bas`."""
    return poutre(bas, haut, ep)


class MediatriceDefinition6e(PaysageMediatrice6e):
    nom_voix = "6e-mediatrice-definition"
    fichier_marques = "mediatrice_definition_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("La médiatrice d'un segment", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("La médiatrice")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        a, b = P(1.2, 0.2), P(4.8, 0.2)
        sg = VGroup(segment(a, b), point(a, "A", DOWN, 34), point(b, "B", DOWN, 34))
        m = (a + b) / 2
        med = med_droite(a, b, 1.7)
        ad = angle_droit(m, RIGHT, UP)
        cod = codage_moities(a, b)
        q = self.bloc(["Deux conditions :", "perpendiculaire,", "et par le milieu."], 38)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        q[1].set_color(MED_C)
        q[2].set_color(MIL_C)
        self.play(FadeIn(sg), run_time=0.4)
        self.au_mot("Deux conditions")
        self.play(FadeIn(q[0], shift=UP * 0.2), run_time=0.3)
        self.au_mot("perpendiculaire")
        self.play(FadeIn(q[1], shift=UP * 0.2), Create(med), run_time=0.5)
        self.play(Create(ad), run_time=0.25)
        self.au_mot("par le milieu")
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(cod), Indicate(Dot(m, color=MIL_C), scale_factor=2), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Elsa, charpentière ─────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        el = elsa(1.3).move_to(P(-5.2, -0.4))
        self.au_mot("Voici Elsa")
        nom = self.t("Elsa", 40, BLEU_CALCUL).next_to(el, UP, buff=0.35)
        self.play(FadeIn(el, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est charpentière")
        met = self.t("charpentière", 30, BLEU_CALCUL).next_to(el, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b = P(-3.2, 1.7), P(4.6, 1.7)   # 1 m = 1,3
        m = (a + b) / 2
        pt_ = poutre(a, b, 0.42)
        self.au_mot("Elle pose une poutre")
        self.play(GrowFromCenter(pt_), run_time=0.8)
        self.au_mot("6 mètres")
        e6 = accolade(a + UP * 0.22, b + UP * 0.22, "6 m", UP, 34, SEG_C)
        self.play(FadeIn(e6, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("un poteau")
        sol = Line(P(-3.6, -2.6), P(5.0, -2.6), stroke_color=GRAY_B, stroke_width=5)
        pot = poteau(m + DOWN * 0.21, P(m[0], -2.6), 0.36)
        self.play(Create(sol), GrowFromEdge(pot, UP), run_time=0.7)
        self.au_mot("pile au milieu")
        cod = codage_moities(a + DOWN * 0.3, b + DOWN * 0.3, 1, MIL_C)
        self.play(Create(cod), Indicate(pot, color=MIL_C, scale_factor=1.04), run_time=0.5)
        self.au_mot("bien droit")
        ad = angle_droit(m + DOWN * 0.21 + RIGHT * 0.18, RIGHT, DOWN, 0.36)
        self.play(Create(ad), run_time=0.4)
        self.play(Indicate(ad, color=WHITE, scale_factor=1.5), run_time=0.5)
        self.attendre_voix()

    # ── 02 : le milieu ──────────────────────────────────────────────────────
    def fig_ab(self, y=1.3, u=1.3):
        a, b = P(-3.9, y), P(-3.9 + 6 * u, y)
        return a, b, VGroup(segment(a, b), point(a, "A", DOWN, 40), point(b, "B", DOWN, 40))

    def ecran_milieu(self):
        self.ecran("02-milieu")
        a, b, fab = self.fig_ab()
        m = (a + b) / 2
        self.au_mot("La poutre")
        pt_ = poutre(a, b, 0.42).set_opacity(0.35)
        self.play(FadeIn(pt_), run_time=0.4)
        self.au_mot("le segment A B")
        nom = self.t("le segment [AB]", 40, SEG_C).move_to(P(0, 2.75))
        self.play(FadeIn(fab), FadeIn(nom, shift=DOWN * 0.1), run_time=0.5)
        self.au_mot("Son milieu M")
        mm = milieu_pt(a, b, "M", UP, 40)
        self.play(FadeIn(mm, scale=1.5), run_time=0.4)
        self.au_mot("3 mètres de A")
        g1 = accolade(a, m, "3 m", DOWN, 36, MIL_C, buff=0.95)   # sous les lettres A et B (relecture HD 02/12 : elle les touchait)
        l1 = self.ligne([("AM", WHITE), ("= 3 m", MIL_C)], 44, buff=0.3)
        l1.move_to(P(-2.4, -1.4))
        self.play(FadeIn(g1), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("3 mètres de B")
        g2 = accolade(m, b, "3 m", DOWN, 36, MIL_C, buff=0.95)
        l2 = self.ligne([("MB", WHITE), ("= 3 m", MIL_C)], 44, buff=0.3)
        l2.move_to(P(2.4, -1.4))
        cod = codage_moities(a, b)
        self.play(FadeIn(g2), FadeIn(l2, shift=UP * 0.1), Create(cod), run_time=0.45)
        self.play(Indicate(l1[1], color=MIL_C, scale_factor=1.12), Indicate(l2[1], color=MIL_C, scale_factor=1.12), run_time=0.6)
        self.attendre_voix()

    # ── 03 : perpendiculaire ────────────────────────────────────────────────
    def ecran_perpendiculaire(self):
        self.ecran("03-perpendiculaire")
        a, b, fab = self.fig_ab(1.6)
        m = (a + b) / 2
        mm = milieu_pt(a, b, "M", UL, 40)   # M au-dessus : le poteau (sous le segment) ne le touche pas
        self.add(fab, mm, codage_moities(a, b))
        self.au_mot("Le poteau part de M")
        pot = poteau(m, m + DOWN * 3.4, 0.34)
        self.play(GrowFromEdge(pot, UP), run_time=0.7)
        self.bring_to_front(mm)
        self.au_mot("angle droit")
        ad = angle_droit(m + RIGHT * 0.17, RIGHT, DOWN, 0.42)   # collé au bord droit du poteau
        l1 = self.t("un angle droit", 40, WHITE).move_to(P(3.9, 0.2))
        self.play(Create(ad), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.play(Indicate(ad, color=WHITE, scale_factor=1.5), run_time=0.45)
        self.au_mot("On dit")
        l2 = self.bloc(["On dit qu'il est", "perpendiculaire", "au segment [AB]."], 40, MED_C)
        l2.move_to(P(3.9, -1.2))
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 04 : la définition ──────────────────────────────────────────────────
    def ecran_definition(self):
        self.ecran("04-definition")
        a, b = P(-5.0, 0.0), P(-0.2, 0.0)
        fab = VGroup(segment(a, b), point(a, "A", DOWN, 38), point(b, "B", DOWN, 38))
        m = (a + b) / 2
        mm = milieu_pt(a, b, "M", DL, 38)
        self.add(fab, mm)
        xl = 0.6
        self.au_mot("La droite perpendiculaire")
        med = med_droite(a, b, 2.2)
        ad = angle_droit(m, RIGHT, UP, 0.36)
        l1 = self.t("perpendiculaire à [AB]", 36, MED_C)
        self.col(l1, 2.3, xl)
        self.play(Create(med), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.play(Create(ad), run_time=0.3)
        self.au_mot("qui passe par son milieu")
        cod = codage_moities(a, b)
        l2 = self.t("et par son milieu M", 36, MIL_C)
        self.col(l2, 1.5, xl)
        self.play(Create(cod), FadeIn(l2, shift=UP * 0.1), run_time=0.45)
        self.au_mot("la médiatrice")
        l3 = self.bloc(["C'est la médiatrice", "du segment [AB]."], 44, JAUNE_TITRE)
        self.col(l3, 0.25, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        self.insister(l3[0], 1.1, 0.3)
        self.au_mot("C'est une droite")
        longue = Line(m + DOWN * 3.55, m + UP * 3.55, stroke_color=MED_C, stroke_width=7)
        l4 = self.t("C'est une droite :", 36, MED_C)
        self.col(l4, -1.3, xl)
        self.play(Transform(med, longue), FadeIn(l4, shift=UP * 0.1), run_time=0.7)
        self.au_mot("elle ne s'arrête jamais")
        l5 = self.t("elle ne s'arrête jamais.", 36, MED_C)
        self.col(l5, -2.0, xl)
        fl = VGroup(Arrow(m + UP * 2.4, m + UP * 3.4, color=MED_C, buff=0, stroke_width=6),
                    Arrow(m + DOWN * 2.4, m + DOWN * 3.4, color=MED_C, buff=0, stroke_width=6))
        self.play(FadeIn(l5, shift=UP * 0.1), GrowArrow(fl[0]), GrowArrow(fl[1]), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.7, 1.45), P(-1.7, 1.45)
        m = (a + b) / 2
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DOWN, 30), point(b, "B", DOWN, 30))
        mm = milieu_pt(a, b, "M", DR, 28)
        cod = codage_moities(a, b)
        pen = droite_penchee(m, 0.95, 1.25)   # 54° : visiblement penchée

        def h0(sc):
            sc.play(FadeIn(fab), FadeIn(mm), Create(cod), run_time=0.4)

        def h1(sc):
            sc.play(Create(pen), run_time=0.4)

        def apres(sc):
            vraie = med_droite(a, b, 1.25, sw=6)
            ad = angle_droit(m, RIGHT, UP, 0.28)
            sc.play(Create(vraie), Create(ad), run_time=0.5)

        self.question_cercle("05-question", "05b-reponse",
                             ["Une droite passe par le milieu", "de [AB], mais sans angle droit.",
                              "Est-ce la médiatrice ?"],
                             [self.choix2("oui, elle passe", "par le milieu", 30), self.choix2("non, il manque", "l'angle droit", 30),
                              self.choix2("oui, si elle coupe", "le segment", 30)], 1,
                             ["Passer par le milieu", "ne suffit pas.", "Il faut aussi", "l'angle droit."],
                             0.0, mot_q="Une droite", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (angle droit, mais à 2 m de A) ────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        u = 0.85
        a, b = P(-6.0, 0.4), P(-6.0 + 6 * u, 0.4)
        pied = a + RIGHT * 2 * u
        m = (a + b) / 2
        fab = VGroup(poutre(a, b, 0.3).set_opacity(0.35), segment(a, b), point(a, "A", UP, 36),
                     point(b, "B", UP, 36))   # A et B au-dessus : l'accolade « 2 m » (dessous) ne les touche pas
        self.add(fab)
        xl = 0.2
        self.au_mot("fait un angle droit")
        fausse = Line(pied + DOWN * 2.6, pied + UP * 2.2, stroke_color=FAUX_C, stroke_width=7)
        ad = angle_droit(pied, RIGHT, UP, 0.32)
        l1 = self.t("Un angle droit avec [AB].", 34, WHITE)
        self.col(l1, 2.1, xl)
        self.play(Create(fausse), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.play(Create(ad), run_time=0.3)
        self.au_mot("Mais elle coupe")
        l2 = self.t("Mais elle coupe la poutre", 34, WHITE)
        self.col(l2, 1.4, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2 mètres de A")
        g2 = accolade(a, pied + LEFT * 0.1, "2 m", DOWN, 32, FAUX_C, buff=0.5)
        l2b = self.t("à 2 m de A.", 40, FAUX_C)
        self.col(l2b, 0.75, xl)
        self.play(FadeIn(g2), FadeIn(l2b, shift=UP * 0.1), run_time=0.45)
        self.au_mot("Ce n'est pas le milieu")
        mm = milieu_pt(a, b, "M", UP, 34)
        l3 = self.t("Ce n'est pas le milieu :", 34, MIL_C)
        self.col(l3, -0.2, xl)
        self.play(FadeIn(mm, scale=1.5), FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        self.au_mot("ce n'est pas la médiatrice")
        l4 = self.bloc(["ce n'est pas", "la médiatrice !"], 44, ROUGE_ERREUR)
        self.col(l4, -1.35, xl)
        barre = Cross(Square(0.9).move_to(pied + UP * 1.4), stroke_color=ROUGE_ERREUR, stroke_width=9)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(barre), run_time=0.5)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.6, 1.6), P(-1.8, 1.6)
        m = (a + b) / 2
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DOWN, 30), point(b, "B", DOWN, 30))
        qm = hors_audit(Text("?", font_size=44, color=JAUNE_TITRE, weight=BOLD)).move_to(P(-1.2, 2.5))

        def h0(sc):
            sc.play(FadeIn(fab), FadeIn(qm), run_time=0.35)

        def apres(sc):
            mm = milieu_pt(a, b, "M", DR, 28)
            med = med_droite(a, b, 1.3, sw=6)
            ad = angle_droit(m, RIGHT, UP, 0.28)
            sc.play(FadeOut(qm), FadeIn(mm), run_time=0.3)
            sc.play(Create(med), Create(ad), run_time=0.5)

        self.question_cercle("07-question", "07b-reponse",
                             ["Combien un segment", "a-t-il de médiatrices ?"],
                             [self.choix("une seule"), self.choix("deux"), self.choix("autant qu'on veut")], 0,
                             ["Un seul milieu ;", "en ce point, une seule", "droite à angle droit :",
                              "une seule médiatrice."],
                             0.05, mot_q="Combien", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (AM = 4,5 cm) ──────────────────────────────────────────
    def fig_defi(self):
        a, b = P(-6.0, -0.3), P(-1.2, -0.3)
        m = (a + b) / 2
        fab = VGroup(segment(a, b), point(a, "A", UP, 36), point(b, "B", UP, 36))   # A, B au-dessus (accolade dessous)
        med = Line(m + DOWN * 0.7, m + UP * 2.4, stroke_color=MED_C, stroke_width=7)
        ad = angle_droit(m, RIGHT, UP, 0.32)
        mm = milieu_pt(a, b, "M", DR, 34)
        return a, b, m, VGroup(fab, med, ad, mm)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, m, fig = self.fig_defi()
        xl = 0.4
        self.au_mot("La médiatrice du segment")
        l1 = self.bloc(["La médiatrice de [AB]", "coupe [AB] en M."], 36, MED_C)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(fig[0]), Create(fig[1]), Create(fig[2]), FadeIn(l1[0], shift=UP * 0.1), run_time=0.6)
        self.au_mot("coupe ce segment en M")
        self.play(FadeIn(fig[3], scale=1.5), FadeIn(l1[1], shift=UP * 0.1), run_time=0.4)
        self.au_mot("4,5")
        l2 = self.ligne([("AM", WHITE), ("= 4,5 cm", MIL_C)], 44)
        self.col(l2, 0.7, xl)
        g = accolade(a, m + LEFT * 0.1, "4,5 cm", DOWN, 30, MIL_C, buff=0.55)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(g), run_time=0.45)
        self.au_mot("Combien mesure")
        q = self.t("Combien mesure AB ?", 40, JAUNE_TITRE)
        self.col(q, -0.4, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-1.6)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, m, fig = self.fig_defi()
        self.add(fig, accolade(a, m + LEFT * 0.1, "4,5 cm", DOWN, 30, MIL_C, buff=0.55))
        xl = 0.4
        self.au_mot("La médiatrice passe")
        l1 = self.bloc(["La médiatrice passe", "par le milieu :"], 36, MED_C)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("M est le milieu")
        l2 = self.t("M est le milieu de [AB].", 36, MIL_C)
        self.col(l2, 0.95, xl)
        cod = codage_moities(a, b)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(cod), run_time=0.4)
        self.au_mot("2 fois")
        l3 = self.ligne([("AB = 2 ×", BLEU_D), ("4,5", MIL_C), ("= 9 cm", VERT_OK)], 42, buff=0.34)
        self.col(l3, -0.15, 0.1)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("4,5")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("9 centimètres")
        g9 = accolade(a, b, "9 cm", DOWN, 34, VERT_OK, buff=1.35)
        self.play(FadeIn(l3[2], shift=UP * 0.1), FadeIn(g9), run_time=0.4)
        self.insister(l3[2], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b = P(-1.4, 0), P(1.4, 0)
        m = ORIGIN
        fig = VGroup(segment(a, b, sw=7), croix(a), croix(b), med_droite(a, b, 1.7, sw=6),
                     angle_droit(m, RIGHT, UP, 0.26), codage_moities(a, b))
        lignes = self.finale_gauche(fig, textes=[
            ("La médiatrice d'un segment", "est une droite."),
            ("Elle est perpendiculaire", "au segment,"),
            ("et elle passe", "par son milieu."),
            ("Il faut", "les deux conditions.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("La médiatrice d'un segment")
        self.montrer_ligne(lignes[0], Indicate(fig[3], scale_factor=1.05))
        self.au_mot("Elle est perpendiculaire")
        self.montrer_ligne(lignes[1], Indicate(fig[4], scale_factor=1.6))
        self.au_mot("et elle passe")
        self.montrer_ligne(lignes[2], Indicate(fig[5], scale_factor=1.6))
        self.au_mot("Il faut les deux")
        self.montrer_ligne(lignes[3], Indicate(VGroup(fig[4], fig[5]), scale_factor=1.3))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_milieu()
        self.ecran_perpendiculaire()
        self.ecran_definition()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
