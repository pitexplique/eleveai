# quadri_lire.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q5 : LIRE LES PROPRIÉTÉS D'UN QUADRILATÈRE
# (micro quadrilatere_lire_propriete), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau :
# 6e-quadri-lire-short (« Le plan de la porte »).
# Décor et métier : Sacha, ÉBÉNISTE (le plan du dessus de table : un rectangle ABCD codé).
# Q1 C (CD = 120 cm, même codage), Q2 A (BD = 130 cm, diagonales égales). Piège : 1 trait ≠ 2 traits.
# Voix : manim/voix/6e-quadri-lire.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:lire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_lire.py QuadriLire6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh lire QuadriLire6e 05
# Sortie : manim/sorties/6e/maths/quadrilateres/05-lire/eleveai-maths-6e-quadri-lire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_prop_6e_commun import *  # noqa: E402,F403

BOIS = "#a16207"
COTES = (1, 2, 1, 2)   # [AB] et [CD] : 1 trait ; [BC] et [DA] : 2 traits


def table_bois(c, w=3.0, h=1.5):
    """Une table vue de côté : plateau et 4 pieds."""
    c = arr(c)
    pl = RoundedRectangle(width=w, height=0.28, corner_radius=0.06, fill_color=BOIS, fill_opacity=1,
                          stroke_color="#451a03", stroke_width=3).move_to(c + UP * h / 2)
    pieds = VGroup(*[Rectangle(width=0.18, height=h - 0.1, fill_color="#854d0e", fill_opacity=1, stroke_color="#451a03",
                               stroke_width=2).move_to(c + RIGHT * dx * w + DOWN * 0.08) for dx in (-0.42, -0.3, 0.3, 0.42)])
    return VGroup(pieds, pl)


def plan_bleu(c, w, h):
    """La feuille du plan : papier bleu, bord blanc, quadrillage pâle."""
    c = arr(c)
    f = Rectangle(width=w, height=h, fill_color="#1e3a8a", fill_opacity=0.75, stroke_color=WHITE, stroke_width=3).move_to(c)
    q = VGroup(*[Line(c + P(-w / 2 + k * 0.5, -h / 2), c + P(-w / 2 + k * 0.5, h / 2), stroke_color="#3b5bab",
                      stroke_width=1.5) for k in range(1, int(w / 0.5))],
               *[Line(c + P(-w / 2, -h / 2 + k * 0.5), c + P(w / 2, -h / 2 + k * 0.5), stroke_color="#3b5bab",
                      stroke_width=1.5) for k in range(1, int(h / 0.5))])
    return VGroup(f, q)


class QuadriLire6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-lire"
    fichier_marques = "quadri_lire_marques.json"
    ceinture = "verte"

    PTS = pts_rect(P(-3.55, 0.0), 5.0, 2.8)   # le grand rectangle des écrans 02 → 04 (allongé : c'est un rectangle)
    XL = 0.75

    def fig(self, droits=(0, 1, 2, 3), cotes=COTES, pts=None, fs=40):
        pts = pts or self.PTS
        return figure_quad(pts, "ABCD", droits, cotes, fs=fs, nom="lire")

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Lire les propriétés d'un quadrilatère", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Lire les propriétés")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        pts = pts_rect(P(3.6, 0.2), 3.6, 2.0)
        f = figure_quad(pts, "ABCD", (), (0, 0, 0, 0), fs=34)
        co = coins_droits(pts)
        cd = codage_cotes(pts, COTES)
        ch = VGroup(chevrons(pts[0], pts[1], 1), chevrons(pts[3], pts[2], 1))
        self.play(FadeIn(f), run_time=0.4)
        q = self.bloc(["Angles droits,", "côtés égaux,", "côtés parallèles."], 38)
        q.move_to(P(0, 0.2)).align_to(P(-6.2, 0), LEFT)
        q[0].set_color(DROIT_Q)
        q[1].set_color(COTE_C)
        q[2].set_color(PARA_C)
        for i, mot, m in ((0, "Angles droits", co), (1, "côtés égaux", cd), (2, "côtés parallèles", ch)):
            self.au_mot(mot)
            self.play(FadeIn(q[i], shift=UP * 0.2), Create(m), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Sacha, ébéniste ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        sa = sacha(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Sacha")
        nom = self.t("Sacha", 40, BLEU_CALCUL).next_to(sa, UP, buff=0.35)
        self.play(FadeIn(sa, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est ébéniste")
        met = self.t("ébéniste", 30, BLEU_CALCUL).next_to(sa, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("il fabrique des meubles")
        tb = table_bois(P(-2.35, -1.6), 2.2, 1.1)
        self.play(FadeIn(tb, shift=UP * 0.2), run_time=0.5)
        self.au_mot("Sur son plan")
        pl = plan_bleu(P(2.55, 0.35), 6.6, 4.4)
        self.play(FadeIn(pl), run_time=0.5)
        self.au_mot("le dessus de la table")
        pts = pts_rect(P(2.55, 0.35), 4.6, 2.4)
        f = figure_quad(pts, "ABCD", (), (0, 0, 0, 0), op=0.15, fs=36)
        self.play(Indicate(tb[1], color=JAUNE_TITRE), Create(f[0]), run_time=0.7)
        self.au_mot("un rectangle A B C D")
        self.play(LaggedStart(*[FadeIn(l, scale=1.4) for l in f[2]], lag_ratio=0.25), run_time=0.7)
        self.au_mot("avec des codages")
        self.play(Create(coins_droits(pts)), Create(codage_cotes(pts, COTES)), run_time=0.7)
        self.attendre_voix()

    # ── 02 : les angles droits (l'équerre fait le tour des coins) ───────────
    def ecran_angles(self):
        self.ecran("02-angles")
        f = self.fig((), (0, 0, 0, 0))
        self.add(f)
        pts = self.PTS
        self.au_mot("Un petit carré")
        l1 = self.bloc(["Un petit carré", "dans chacun des 4 coins :"], 38)
        self.col(l1, 1.6, self.XL)
        co = coins_droits(pts)
        dirs = (RIGHT, UP, LEFT, DOWN)   # l'équerre posée dans chaque coin : A, B, C, D (sa pointe droite au sommet)
        eqs = [equerre(pts[i], dirs[i], 1.05) for i in range(4)]
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(eqs[0]), Create(co[0]), run_time=0.35)
        self.play(ReplacementTransform(eqs[0], eqs[1]), run_time=0.25)
        self.play(Create(co[1]), run_time=0.12)
        self.au_mot("4 coins")
        self.play(FadeIn(l1[1], shift=UP * 0.1), ReplacementTransform(eqs[1], eqs[2]), run_time=0.3)
        self.play(Create(co[2]), run_time=0.12)
        self.play(ReplacementTransform(eqs[2], eqs[3]), run_time=0.25)
        self.play(Create(co[3]), run_time=0.12)
        self.play(FadeOut(eqs[3]), run_time=0.2)
        self.au_mot("4 angles droits")
        l2 = self.t("4 angles droits.", 44, VERT_OK)
        self.col(l2, 0.2, self.XL)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(co, color=VERT_OK, scale_factor=1.3), run_time=0.5)
        self.insister(l2, 1.12, 0.25)
        self.attendre_voix()

    # ── 03 : les côtés égaux ────────────────────────────────────────────────
    def ecran_cotes(self):
        self.ecran("03-cotes")
        pts = self.PTS
        f = self.fig(cotes=(0, 0, 0, 0))
        self.add(f)
        cd = codage_cotes(pts, COTES)
        cote = lambda i, c: Line(pts[i], pts[(i + 1) % 4], stroke_color=c, stroke_width=10)
        self.au_mot("Un trait sur A B")
        l1 = self.ligne([("1 trait :", COTE_C), ("AB = CD", WHITE)], 40)
        hors_audit(l1[0])   # « Un trait » : dit en lettres
        self.col(l1, 2.3, self.XL)
        ab, cdl = cote(0, COTE_C), cote(2, COTE_C)
        self.play(Create(ab), Create(cd[0]), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("et sur C D")
        self.play(Create(cdl), Create(cd[2]), run_time=0.4)
        self.au_mot("ces deux côtés sont égaux")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("Deux traits sur B C")
        l2 = self.ligne([("2 traits :", COTE2_C), ("BC = DA", WHITE)], 40)
        hors_audit(l2[0])   # « Deux traits » : dit en lettres
        self.col(l2, 1.35, self.XL)
        bc, da = cote(1, COTE2_C), cote(3, COTE2_C)
        self.play(FadeOut(ab), FadeOut(cdl), Create(bc), Create(cd[1]), FadeIn(l2[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("et sur D A")
        self.play(Create(da), Create(cd[3]), run_time=0.4)
        self.au_mot("ces deux-là aussi")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("Dans un rectangle")
        self.play(FadeOut(bc), FadeOut(da), run_time=0.25)
        l3 = self.bloc(["Rectangle : les côtés", "opposés ont la même", "longueur."], 40, VERT_OK)
        self.col(l3, -0.35, self.XL)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(cd, scale_factor=1.4), run_time=0.5)
        self.attendre_voix()

    # ── 04 : parallèles et diagonales ───────────────────────────────────────
    def ecran_paralleles(self):
        self.ecran("04-paralleles")
        pts = self.PTS
        f = self.fig()
        self.add(f)
        self.au_mot("Les côtés opposés sont aussi parallèles")
        l1 = self.t("Côtés opposés parallèles :", 38, PARA_C)
        self.col(l1, 2.5, self.XL)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)

        def prolong(a, b, k=0.45):
            a, b = arr(a), arr(b)
            u = (b - a) / np.linalg.norm(b - a)
            return DashedLine(a - u * k, b + u * k, color=PARA_C, stroke_width=6, dash_length=0.18)

        self.au_mot("A B avec C D")
        d1 = VGroup(prolong(pts[0], pts[1]), prolong(pts[3], pts[2]))
        c1 = VGroup(chevrons(pts[0], pts[1], 1), chevrons(pts[3], pts[2], 1))
        l2 = self.t("(AB) // (CD)", 40, WHITE)
        self.col(l2, 1.7, self.XL)
        self.play(Create(d1), Create(c1), FadeIn(l2, shift=UP * 0.1), run_time=0.6)
        self.au_mot("B C avec D A")
        d2 = VGroup(prolong(pts[1], pts[2], 0.45), prolong(pts[0], pts[3], 0.45))
        c2 = VGroup(chevrons(pts[1], pts[2], 2), chevrons(pts[0], pts[3], 2))
        l3 = self.t("(BC) // (DA)", 40, WHITE)
        self.col(l3, 1.0, self.XL)
        self.play(FadeOut(d1), Create(d2), Create(c2), FadeIn(l3, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Et les deux diagonales")
        self.play(FadeOut(d2), run_time=0.25)
        dg = diagonales(pts, DIAG_C, 7)
        l4 = self.t("Diagonales AC et BD :", 38, DIAG_C)
        self.col(l4, -0.2, self.XL)
        self.play(Create(dg), FadeIn(l4, shift=UP * 0.1), run_time=0.6)
        self.au_mot("ont la même longueur")
        cp = Line(pts[0], pts[2], stroke_color=JAUNE_TITRE, stroke_width=9)
        l5 = self.t("AC = BD", 44, VERT_OK)
        self.col(l5, -0.95, self.XL)
        self.play(Create(cp), run_time=0.35)
        self.play(cp.animate.put_start_and_end_on(pts[1], pts[3]), FadeIn(l5, shift=UP * 0.1), run_time=0.8)
        self.play(FadeOut(cp), run_time=0.3)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    PQ = pts_rect(P(-3.75, 1.75), 4.6, 2.0)

    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        pts = self.PQ
        f = figure_quad(pts, "ABCD", (0, 1, 2, 3), COTES, fs=36, nom="lire Q1")
        g = centre(pts)
        lab = etiquette_cote("120 cm", pts[0], pts[1], 30, COTE_C, dehors=g, pos=0.3, audit=False)
        qm = hors_audit(Text("?", font_size=50, color=JAUNE_TITRE, weight=BOLD))
        qm.move_to(etiquette_cote("120 cm", pts[3], pts[2], 30, dehors=g, pos=0.3).get_center())

        def h0(sc):
            sc.play(FadeIn(f), run_time=0.4)
            sc.play(FadeIn(lab), run_time=0.3)

        def h1(sc):
            sc.play(FadeIn(qm, scale=1.5), run_time=0.3)

        def apres(sc):
            l2 = etiquette_cote("120 cm", pts[3], pts[2], 30, COTE_C, dehors=g, pos=0.3, audit=False)
            sc.play(FadeOut(qm), FadeIn(l2), Indicate(f[1][1], scale_factor=1.4), run_time=0.6)

        self.question_cercle("05-question", "05b-reponse",
                             ["Sur le plan, AB mesure 120 cm.", "Combien mesure CD ?"],
                             [self.choixn(["60 cm"], 30), self.choixn(["240 cm"], 30), self.choixn(["120 cm"], 30)], 2,
                             ["Même codage :", "même longueur, 120 cm."],
                             -0.05, mot_q="Sur le plan", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (1 trait ≠ 2 traits) ──────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        pts = pts_rect(P(-3.6, -0.5), 4.8, 2.4)
        f = figure_quad(pts, "ABCD", (0, 1, 2, 3), (0, 0, 0, 0), fs=38)
        self.add(f)
        xl = 0.75
        self.au_mot("Un trait d'un côté")
        c1 = codage_cotes(pts, (1, 0, 0, 0))
        l1 = hors_audit(self.bloc(["1 trait d'un côté,"], 38, COTE_C))   # dit en lettres
        self.col(l1, 2.0, xl)
        self.play(Create(c1), Indicate(Line(pts[0], pts[1]), color=COTE_C), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("deux traits de l'autre")
        c2 = codage_cotes(pts, (0, 2, 0, 0))
        l2 = hors_audit(self.t("2 traits de l'autre :", 38, COTE2_C))
        self.col(l2, 1.3, xl)
        self.play(Create(c2), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.au_mot("ce n'est pas le même codage")
        l3 = self.t("pas le même codage !", 40, ROUGE_ERREUR)
        self.col(l3, 0.55, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.au_mot("Les 4 côtés")
        l4 = self.bloc(["Les 4 côtés d'un rectangle", "ne sont pas forcément", "égaux."], 36, WHITE)
        self.col(l4, -0.9, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        # le côté [BC] couché sur [AB] : visiblement plus court
        bc = Line(pts[1], pts[2], stroke_color=COTE2_C, stroke_width=10)
        self.play(Create(bc), run_time=0.3)
        self.play(Rotate(bc, -PI / 2, about_point=pts[1]), run_time=0.7)
        self.play(bc.animate.shift(DOWN * 0.45), run_time=0.3)
        x = croix_r(arr(pts[0]) + P(1.1, -0.45), 0.28, 8)
        self.play(Create(x), run_time=0.3)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        pts = self.PQ
        f = figure_quad(pts, "ABCD", (0, 1, 2, 3), (0, 0, 0, 0), fs=36, nom="lire Q2")
        A, B, C, D = [arr(p) for p in pts]
        ac = Line(A, C, stroke_color=JAUNE_TITRE, stroke_width=7)
        bd = DashedLine(B, D, color=PARA_C, stroke_width=7, dash_length=0.16)
        lab = etiquette_cote("130 cm", A, C, 28, JAUNE_TITRE, dehors=B, pos=0.25, audit=False)
        lab.rotate(np.arctan2(C[1] - A[1], C[0] - A[0]))
        qm = hors_audit(Text("?", font_size=46, color=PARA_C, weight=BOLD))
        qm.move_to(etiquette_cote("?", B, D, 46, dehors=C, pos=0.25, ecart=0.12).get_center())

        def h0(sc):
            sc.play(FadeIn(f), run_time=0.4)

        def h1(sc):
            sc.play(Create(ac), FadeIn(lab), run_time=0.5)

        def h2(sc):
            sc.play(Create(bd), FadeIn(qm, scale=1.5), run_time=0.45)

        def apres(sc):
            l2 = etiquette_cote("130 cm", B, D, 28, PARA_C, dehors=C, pos=0.25, audit=False)
            l2.rotate(np.arctan2(B[1] - D[1], B[0] - D[0]))
            cp = ac.copy().set_color(VERT_OK)
            sc.play(FadeOut(qm), cp.animate.put_start_and_end_on(D, B), run_time=0.8)
            sc.play(FadeIn(l2), FadeOut(cp), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["Dans le rectangle ABCD, la", "diagonale AC mesure 130 cm.",
                              "Combien mesure l'autre", "diagonale, BD ?"],
                             [self.choixn(["130 cm"], 30), self.choixn(["65 cm"], 30), self.choixn(["260 cm"], 30)], 0,
                             ["Diagonales de même longueur :", "BD mesure aussi 130 cm."],
                             -0.05, mot_q="Dans le rectangle", hooks={0: h0, 1: h1, 3: h2}, autres_r=apres)

    # ── 08 : le défi (la baguette tout autour) ──────────────────────────────
    PD = pts_rect(P(-2.6, -0.4), 4.6, 1.92)   # 120 cm sur 50 cm

    def table_defi(self):
        pts = self.PD
        f = figure_quad(pts, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=BOIS, op=0.55)
        g = centre(pts)
        l1 = etiquette_cote("120 cm", pts[3], pts[2], 30, WHITE, dehors=g, ecart=0.2, audit=False)
        l2 = etiquette_cote("50 cm", pts[0], pts[3], 30, WHITE, dehors=g, ecart=0.2, audit=False)
        return pts, f, l1, l2

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        pts, f, l1, l2 = self.table_defi()
        self.au_mot("Le dessus de la table")
        self.play(FadeIn(f), run_time=0.4)
        xl = 1.45
        t1 = self.ligne([("Table :", WHITE), ("120 cm", WHITE)], 38)
        self.col(t1, 2.1, xl)
        self.play(FadeIn(t1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("120 centimètres")
        self.play(FadeIn(t1[1], shift=UP * 0.1), FadeIn(l1), run_time=0.35)
        self.au_mot("50 centimètres")
        t2 = self.t("sur 50 cm.", 38)
        self.col(t2, 1.4, xl)
        self.play(FadeIn(t2, shift=UP * 0.1), FadeIn(l2), run_time=0.35)
        self.au_mot("Sacha colle une baguette")
        t3 = self.bloc(["Une baguette", "tout autour."], 38, TOUR_C)
        self.col(t3, 0.4, xl)
        tr = tour(pts)
        self.play(FadeIn(t3, shift=UP * 0.1), Create(tr), run_time=1.2)
        self.au_mot("Quelle longueur")
        q = self.bloc(["Quelle longueur", "de baguette ?"], 40, JAUNE_TITRE)
        self.col(q, -0.85, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        pts, f, l1, l2 = self.table_defi()
        g = centre(pts)
        self.add(f, l1, l2, tour(pts))
        xl = 1.45
        self.au_mot("Les côtés opposés sont égaux")
        l3 = etiquette_cote("120 cm", pts[0], pts[1], 30, WHITE, dehors=g, ecart=0.2, audit=False)
        l4 = etiquette_cote("50 cm", pts[1], pts[2], 30, WHITE, dehors=g, ecart=0.2, audit=False)
        t1 = self.bloc(["Côtés opposés égaux :"], 38, VERT_OK)
        self.col(t1, 2.1, xl)
        self.play(FadeIn(t1, shift=UP * 0.1), TransformFromCopy(l1, l3), TransformFromCopy(l2, l4), run_time=0.7)
        lg = self.ligne([("120", WHITE), ("+ 50", WHITE), ("+ 120", WHITE), ("+ 50", WHITE)], 40, buff=0.2)
        self.col(lg, 1.0, xl)
        for i, (mot, n) in enumerate((("120", 1), ("plus 50", 1), ("plus 120", 1), ("plus 50", 2))):
            self.au_mot(mot, n)
            self.play(FadeIn(lg[i], shift=UP * 0.1), run_time=0.25)
        self.au_mot("340 centimètres")
        r = self.t("= 340 cm", 46, VERT_OK)
        self.col(r, 0.05, xl + 0.5)
        self.play(FadeIn(r, shift=UP * 0.1), run_time=0.4)
        self.insister(r, 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        pts = pts_rect(P(0, 0), 2.7, 1.5)
        fig = VGroup(figure_quad(pts, "ABCD", (0, 1, 2, 3), COTES, fs=28), diagonales(pts))
        lignes = self.finale_gauche(fig, textes=[
            ("Le petit carré code", "un angle droit."),
            ("Les mêmes traits codent", "des côtés égaux."),
            ("Rectangle : 4 angles droits,", "côtés opposés égaux et", "parallèles, diagonales", "de même longueur.")],
            fs=30, xl=-2.0)
        self.add(fig)
        self.au_mot("Le petit carré")
        self.montrer_ligne(lignes[0], Indicate(fig[0][1][0], scale_factor=1.3))
        self.au_mot("Les mêmes traits")
        self.montrer_ligne(lignes[1], Indicate(fig[0][1][1], scale_factor=1.4))
        self.au_mot("Un rectangle a 4 angles droits")
        self.montrer_ligne(lignes[2], Indicate(fig[1], scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_angles()
        self.ecran_cotes()
        self.ecran_paralleles()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
