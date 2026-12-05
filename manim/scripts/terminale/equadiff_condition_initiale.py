# equadiff_condition_initiale.py
# EleveAI — Maths Tle spé — paysage E5 « Condition initiale » (16:9), ceinture BLEUE.
# Micro du coach : equadiff_condition_initiale (notion equation_differentielle). Centre : corps-sante.
# Voix : manim/voix/terminale-equadiff-condition-initiale.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md. Socle : exp_commun.py (série exp).
# Modèle : equadiff_y_prime_ay.py (E2).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (bleue) ;
#   · 01-situation : Awa, infirmière ; la poche de perfusion qui goutte, la jauge « dans le sang » ;
#   · 02-idee      : q′ = −0,5 q + 3 ; la famille q(t) = C e^{−0,5t} + 6 en gris (C = −6, −3, 0, 3) ;
#   · 03-theoreme  : y(x₀) = y₀ ⟹ une seule solution ; les 3 gestes ; une seule courbe devient verte ;
#   · 04/04b       : y′ = −y, y(0) = 3 → 3 e^{−x} (B) ;
#   · 05-appliquer : Awa : C = −6, q(t) = 6 − 6 e^{−0,5t}, q(2) ≈ 3,8 mg, vers 6 ;
#   · 06-piege     : y′ = 2y, y(1) = 5 → C = 5 e^{−2}, pas 5 ;
#   · 07/07b       : y = C e^{−x} + 4, y(0) = 10 → C = 6 (C) ;
#   · 08-rediger   : les trois lignes du bac ;
#   · 09/09b       : q(0) = 2 → C = −4, q(t) = 6 − 4 e^{−0,5t} ;
#   · 10-finale    : ce que tu as appris ; 11-abonne : la fin du 26/11.
# Code couleur : gris = la famille de courbes, vert = LA solution choisie, ambre = C, rouge = le piège.
#
# ⚠️ « x₀ », « y₀ » : la voix dit « zéro » en mots ; l'indice ₀ n'est pas un chiffre pour l'audit.
# ⚠️ 09-defi : le rappel « q(t) = C e^{−0,5t} + 6 » (colonne écran) n'est pas redit par la voix
#   du défi : il est en sans_audit (vu en 02 et en 05).
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_condition_initiale.py EquadiffConditionInitialeTerminale -o eleveai-maths-terminale-equadiff-condition-initiale --media_dir manim/scripts/terminale/media-equadiff-condition-initiale

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
A_Q, B_Q = -0.5, 3                                   # Awa : q′ = −0,5 q + 3
Q_LIM = -B_Q / A_Q
assert abs(Q_LIM - 6) < 1e-12                        # −b/a = −3/(−0,5) = 6
_h = 1e-6
for _C in (-6.0, -3.0, 0.0, 3.0):                    # 02 : la famille est bien solution
    _q = lambda t: _C * math.exp(A_Q * t) + Q_LIM
    assert abs((_q(1 + _h) - _q(1 - _h)) / (2 * _h) - (A_Q * _q(1) + B_Q)) < 1e-6
C_AWA = 0 - Q_LIM
assert C_AWA == -6                                   # 05 : q(0) = C + 6 = 0
assert round(6 - 6 * math.exp(-1), 1) == 3.8         # 05 : q(2) = 6 − 6 e^{−1} ≈ 3,8
assert abs(6 - 6 * math.exp(-0.5 * 2) - (6 - 6 * math.exp(-1))) < 1e-12
assert 3 * math.exp(-0) == 3                         # 04b : y(0) = C × 1 = C = 3
assert abs(5 * math.exp(-2) * math.exp(2 * 1) - 5) < 1e-12   # 06 : C e^{2} = 5 ⟹ C = 5 e^{−2}
C_07 = 10 - 4
assert C_07 == 6                                     # 07b : C + 4 = 10
C_09 = 2 - Q_LIM
assert C_09 == -4                                    # 09b : C + 6 = 2

AMBRE = JAUNE_TITRE
DERIV = ORANGE_RETENUE
GRIS = ["#64748b", "#94a3b8", "#cbd5e1", "#e2e8f0"]


def q_awa(t, C=C_AWA):
    return C * math.exp(A_Q * t) + Q_LIM


class EquadiffConditionInitialeTerminale(ExpBase):
    fichier_marques = "equadiff_condition_initiale_marques.json"
    nom_voix = "terminale-equadiff-condition-initiale"
    ceinture = "bleue"
    titre = "Condition initiale"

    def q_tete(self, question, choix):
        """Comme le socle, mais l'énoncé (en lignes courtes, taille 30 et plus) et les cartes sont
        resserrés, et « Mets pause, et choisis ! » sur deux lignes : tout reste au-dessus de Ti-Margo."""
        tete, q, cartes, pause, rebours = super().q_tete(question, choix)
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.06)
        q.align_to(P(XL, 0), LEFT).align_to(P(0, tete.get_bottom()[1] - 0.18), UP)
        cartes.arrange(DOWN, buff=0.1)
        cartes.align_to(P(XL, 0), LEFT).align_to(P(0, q.get_bottom()[1] - 0.18), UP)
        assert cartes.get_bottom()[1] > -2.12, f"cartes trop basses ({cartes.get_bottom()[1]:.2f}) : Ti-Margo"
        pause = VGroup(self.t("Mets pause,", 32, ORANGE_RETENUE), self.t("et choisis !", 32, ORANGE_RETENUE))
        pause.arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        pause.align_to(P(XL, 0), LEFT).align_to(P(0, cartes.get_bottom()[1] - 0.2), UP)
        return tete, q, cartes, pause, rebours

    def construct(self):
        self.question_garde = [self.t("Parmi une infinité de solutions,", 38),
                               self.t("comment choisir la bonne ?", 38, VERT_OK)]
        self.ecran_garde("Une condition", ["Parmi", "comment choisir"])
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_theoreme()
        self.ecran_question(
            "04",
            [self.F("y′ = −y :", 34), self.F("y(x) = C e^{−x}", 34),
             self.t("Laquelle vérifie", 32), self.F("y(0) = 3  ?", 34, AMBRE)],
            [[("3 e puissance x.", self.F("3 e^{x}", 34))],
             [("3 e puissance moins x", self.F("3 e^{−x}", 34))],
             [("3x. Mets", self.F("e^{−3x}", 34))]],
            1, ["y prime égale moins y sont", "C e puissance moins x", "Laquelle", "3 ? A"],
            [("1, donc y", self.F("e^{0} = 1", 40)),
             ("0 égale C", self.F("y(0) = C × 1 = C", 40)),
             ("3. La réponse A", self.F("C = 3", 44, VERT_OK)),
             ("La réponse A", self.t("A : change le signe de l'exposant", 32, ROUGE_ERREUR)),
             ("3 dans", self.t("C : met le 3 dans l'exposant", 32, ROUGE_ERREUR))],
            croix=[("La réponse A", 0), ("3 dans", 2)])
        self.ecran_appliquer()
        self.ecran_piege()
        self.ecran_question(
            "07",
            [self.F("y′ = −y + 4 :", 34), self.F("y(x) = C e^{−x} + 4", 34),
             self.t("Que vaut C", 32), self.F("si  y(0) = 10  ?", 34, AMBRE)],
            [[("10. B", self.F("10", 34))],
             [("14. C", self.F("14", 34))],
             [("6. Mets", self.F("6", 34))]],
            2, ["4 sont C", "4. Que vaut", "Que vaut C", "10 ? A"],
            [("10, donc", self.F("y(0) = C + 4 = 10", 40)),
             ("6. La", self.F("C = 6", 46, VERT_OK)),
             ("4. La réponse B", self.t("A : oublie le + 4", 32, ROUGE_ERREUR)),
             ("4 au lieu", self.t("B : ajoute 4 au lieu de l'enlever", 32, ROUGE_ERREUR))],
            croix=[("4. La réponse B", 0), ("4 au lieu", 1)])
        fs = 34
        noir = "#0f172a"
        self.ecran_copie("08-rediger", "Au bac : trois lignes", "Au bac", [
            ("Un : on écrit", self.t("On écrit les solutions générales (avec C).", fs, noir)),
            ("Deux : on traduit", self.F("On traduit la condition initiale, et on trouve C.", fs, noir)),
            ("Trois : on conclut", self.t("On conclut avec l'unique solution.", fs, noir)),
        ])
        self.ecran_defi([
            ("Cette fois", self.sans_audit(self.F("Rappel :  q(t) = C e^{−0,5t} + 6", 40, GREY_A))),
            ("2 milligrammes", self.t("Au départ : déjà 2 mg dans le sang", 40)),
            ("2. Trouve", self.F("q(0) = 2", 50, AMBRE)),
            ("Trouve q", self.F("Trouve q(t).", 46, BLEU_CALCUL)),
        ], y0=2.2)
        self.ecran_correction()
        self.ecran_appris([
            ("Une condition initiale choisit", "Une condition initiale choisit\nune seule solution dans la famille"),
            ("On remplace", "On remplace x par x₀,\net on trouve C"),
            ("0.", self.F("e^{ax} ne vaut 1 qu'en 0", 36)),
        ], fs=36)
        self.ecran_fin_2611()

    # ── 01 : Awa et la perfusion ───────────────────────────────────────────

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        awa = personne(PEAUX[4], "#0b0705", "#0891b2", longs=True, s=0.95).move_to(P(-4.9, 1.6))
        self.au_mot("Voici Awa")
        nom = self.t("Awa", 36, JAUNE_TITRE).next_to(awa, DOWN, buff=0.2)
        self.play(FadeIn(awa, shift=UP * 0.2), FadeIn(nom), run_time=0.5)
        self.au_mot("infirmière")
        metier = self.t("infirmière", 24, GREY_A).next_to(nom, DOWN, buff=0.12)
        self.play(FadeIn(metier, shift=UP * 0.1), run_time=0.35)

        # la perfusion : le pied, la poche, la chambre à gouttes, le tuyau
        xp = -1.9
        pied = VGroup(Line(P(xp - 0.55, 3.0), P(xp, 3.0), stroke_width=4, color=GREY_B),
                      Line(P(xp, 3.0), P(xp, -2.9), stroke_width=4, color=GREY_B),
                      Line(P(xp - 0.5, -2.9), P(xp + 0.5, -2.9), stroke_width=4, color=GREY_B))
        xb = xp - 0.55
        poche = RoundedRectangle(width=0.95, height=1.25, corner_radius=0.18, fill_color="#e0f2fe", fill_opacity=0.9,
                                 stroke_color=GREY_B, stroke_width=3).move_to(P(xb, 2.2))
        crochet = Line(P(xb, 3.0), P(xb, 2.83), stroke_width=3, color=GREY_B)
        chambre = RoundedRectangle(width=0.32, height=0.5, corner_radius=0.08, stroke_color=GREY_B, stroke_width=3) \
            .move_to(P(xb, 1.15))
        col_p = Line(P(xb, 1.57), P(xb, 1.4), stroke_width=3, color=GREY_B)
        y_t = -0.6
        tuyau = VMobject(stroke_color="#93c5fd", stroke_width=4)
        tuyau.set_points_as_corners([P(xb, 0.9), P(xb, y_t), P(1.55, y_t)])

        # la jauge « dans le sang »
        xj, bas_j, haut_j = 2.2, -2.6, 1.5
        cadre = RoundedRectangle(width=0.9, height=haut_j - bas_j + 0.1, corner_radius=0.12, stroke_color=GREY_B,
                                 stroke_width=3).move_to(P(xj, (bas_j + haut_j) / 2))
        l_sang = self.t("dans le sang", 28, ROUGE_ERREUR).next_to(cadre, UP, buff=0.15)
        s = ValueTracker(0.0)

        def remplissage():
            fr = 0.92 * (1 - math.exp(-2.0 * s.get_value()))
            h = max(0.02, (haut_j - bas_j - 0.1) * fr)
            return Rectangle(width=0.7, height=h, fill_color=ROUGE_ERREUR, fill_opacity=1, stroke_width=0) \
                .move_to(P(xj, bas_j + h / 2))

        barre = always_redraw(remplissage)

        def goutte():
            ph = (s.get_value() * 6) % 1
            return Dot(P(xb, 1.33 - 0.3 * ph), radius=0.05, color="#60a5fa")

        gt = always_redraw(goutte)
        entree = Arrow(P(1.0, y_t), P(1.72, y_t), buff=0, color=VERT_OK, stroke_width=7,
                       max_tip_length_to_length_ratio=0.35)
        l_deb = self.t("débit constant", 26, VERT_OK).move_to(P(-0.2, y_t + 0.35))
        sortie = Arrow(P(2.7, -1.7), P(4.2, -1.7), buff=0, color=AMBRE, stroke_width=7,
                       max_tip_length_to_length_ratio=0.2)
        l_sort = self.t("élimine", 26, AMBRE).next_to(sortie, UP, buff=0.12)

        self.au_mot("Elle pose une perfusion")
        self.play(Create(pied), FadeIn(poche), Create(crochet), FadeIn(chambre), Create(col_p), Create(tuyau),
                  FadeIn(gt), run_time=0.7)
        self.au_mot("le médicament entre")
        self.play(FadeIn(cadre), FadeIn(l_sang), FadeIn(barre), GrowArrow(entree), run_time=0.45)
        self.play(s.animate.set_value(0.35), run_time=min(1.0, self.jusqua("à débit constant")), rate_func=linear)
        self.au_mot("à débit constant")
        self.play(FadeIn(l_deb, shift=DOWN * 0.1), s.animate.set_value(0.55), run_time=0.6, rate_func=linear)
        self.au_mot("le corps l'élimine")
        self.play(GrowArrow(sortie), FadeIn(l_sort), s.animate.set_value(0.8), run_time=0.6, rate_func=linear)
        self.play(s.animate.set_value(1.3), run_time=min(1.4, self.jusqua("Awa veut savoir")), rate_func=linear)
        self.au_mot("Awa veut savoir")
        q = VGroup(self.t("combien", 30, BLEU_CALCUL), self.t("dans le sang ?", 30, BLEU_CALCUL))
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.08).move_to(P(4.4, 0.9)).align_to(P(2.95, 0), LEFT)
        self.play(FadeIn(q, shift=LEFT * 0.1), s.animate.set_value(1.5), run_time=0.5, rate_func=linear)
        self.au_mot("2 heures")
        h2 = self.t("au bout de 2 heures", 30, AMBRE, larg=6.2 - 2.95).next_to(q, DOWN, buff=0.15).align_to(q, LEFT)
        self.play(FadeIn(h2, shift=UP * 0.1), s.animate.set_value(1.65), run_time=0.45, rate_func=linear)
        self.insister(h2)
        self.attendre_voix(marge=0.6)
        barre.clear_updaters()
        gt.clear_updaters()

    # ── 02 : le modèle et la famille ───────────────────────────────────────

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        g = Graphe((0, 8), (0, 10), (-6.0, -2.9), (-1.2, 2.6))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (h)", 24, GREY_A).next_to(g.G(8, 0), DOWN, buff=0.12).align_to(g.G(8, 0), RIGHT)
        lq = self.t("q (mg)", 24, GREY_A).next_to(g.G(0, 10), RIGHT, buff=0.15)
        self.au_mot("Le modèle")
        tit = self.col(self.t("Le modèle", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(lq), run_time=0.5)
        self.au_mot("3. q est")
        f = self.col(self.F("q′ = −0,5 q + 3", 48, BLEU_CALCUL), 2.4, xl=0.1)
        colorer(f, "q′", DERIV)
        self.play(FadeIn(f, scale=1.2), run_time=0.4)
        self.au_mot("q est la quantité")
        l1 = self.col(self.t("q : la quantité de médicament (mg)", 30, BLEU_CALCUL), 1.6, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("et t le temps")
        l2 = self.col(self.t("t : le temps (h)", 30, GREY_A), 1.05, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Ses solutions")
        l3 = self.col(self.t("Ses solutions, une famille :", 32), 0.35, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("6. Une courbe")
        l4 = self.col(self.F("q(t) = C e^{−0,5t} + 6", 44, GREY_A), -0.35, xl=0.1)
        colorer(l4, "C", AMBRE)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Une courbe pour")
        courbes = VGroup(*[g.courbe(lambda t, C=C: q_awa(t, C), 0, 8, col, 4)
                           for C, col in zip((3.0, 0.0, -3.0, -6.0), GRIS[::-1])])
        l5 = self.col(self.t("une courbe pour chaque C", 30, GREY_A), -1.1, xl=0.1)
        self.play(FadeIn(l5, shift=UP * 0.1), LaggedStart(*[Create(c) for c in courbes], lag_ratio=0.25),
                  run_time=min(1.2, self.jusqua("Laquelle")))
        self.au_mot("Laquelle")
        l6 = self.col(self.t("Laquelle est celle du patient ?", 32, AMBRE), -1.8, xl=0.1)
        self.play(FadeIn(l6, scale=1.1), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 03 : la propriété et la méthode ────────────────────────────────────

    def ecran_theoreme(self):
        self.nouvel_ecran("03-theoreme")
        tit = self.titre_ecran("La propriété", "La propriété")
        g = Graphe((0, 4), (0, 5), (-6.2, -3.1), (-1.9, 2.3))
        ax = self.sans_audit(g.axes())
        cs = [2.5, 1.5, 0.5, -0.5, -1.5]
        courbes = VGroup(*[g.courbe(lambda x, C=C: C * math.exp(-0.5 * x) + 2, 0, 4, GRIS[k % 4], 4)
                           for k, C in enumerate(cs)])
        self.play(Create(ax), LaggedStart(*[Create(c) for c in courbes], lag_ratio=0.15), run_time=0.9)
        xl = -1.2
        self.au_mot("Pour une condition")
        c0 = self.col(self.t("condition initiale :", 32, AMBRE), 2.25, xl=xl)
        self.play(FadeIn(c0, shift=UP * 0.1), run_time=0.35)
        self.au_mot("y de x zéro")
        c1 = self.col(self.F("y(x₀) = y₀", 42, AMBRE), 1.55, xl=xl)
        x0, Cv = 1.0, 1.5
        y0 = Cv * math.exp(-0.5 * x0) + 2
        pt = Dot(g.G(x0, y0), radius=0.1, color=AMBRE)
        lpt = self.t("(x₀ ; y₀)", 24, AMBRE).next_to(pt, UR, buff=0.08)
        self.play(FadeIn(c1, shift=UP * 0.1), FadeIn(pt, scale=1.5), FadeIn(lpt), run_time=0.4)
        self.au_mot("il existe une seule")
        c2 = self.col(self.F("⟹  une seule solution", 38, VERT_OK), 0.85, xl=xl)
        verte = g.courbe(lambda x: Cv * math.exp(-0.5 * x) + 2, 0, 4, VERT_OK, 8)
        self.play(FadeIn(c2, shift=UP * 0.1), courbes.animate.set_stroke(opacity=0.35), Create(verte),
                  run_time=0.6)
        self.encadrer(VGroup(c0, c1, c2), VERT_OK)
        self.au_mot("La méthode")
        m0 = self.col(self.t("La méthode :", 34, JAUNE_TITRE), -0.25, xl=xl)
        self.play(FadeIn(m0), run_time=0.3)
        etapes = [(1, "écrire les solutions", "on écrit les solutions"),
                  (2, "remplacer x par x₀", "on remplace x"),
                  (3, "en déduire C", "on en déduit C")]
        for k, (num, txt, ext) in enumerate(etapes):
            ligne = VGroup(self.pastille_num(num, AMBRE if num == 3 else BLEU_CALCUL), self.t(txt, 32))
            ligne.arrange(RIGHT, buff=0.22)
            self.col(ligne, -0.95 - 0.65 * k, xl=xl)
            self.au_mot(ext)
            self.play(FadeIn(ligne, shift=RIGHT * 0.15), run_time=0.35)
        self.insister(c2)
        del tit
        self.attendre_voix(marge=0.6)

    # ── 05 : Awa, C = −6 ───────────────────────────────────────────────────

    def ecran_appliquer(self):
        self.nouvel_ecran("05-appliquer")
        g = Graphe((0, 10), (0, 7.2), (-5.7, -2.9), (-1.3, 2.7))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (h)", 24, GREY_A).next_to(g.G(10, 0), UP, buff=0.12).align_to(g.G(10, 0), RIGHT)
        lq = self.t("q (mg)", 24, GREY_A).next_to(g.G(0, 7.2), RIGHT, buff=0.15)
        self.au_mot("Revenons à Awa")
        tit = self.col(self.t("Revenons à Awa", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(lq), run_time=0.5)
        fs = 38
        self.au_mot("0. Donc C plus")
        l1 = self.col(self.F("q(0) = 0", fs, AMBRE), 2.45, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(Dot(g.G(0, 0), radius=0.09, color=AMBRE)), run_time=0.35)
        self.au_mot("0, et C")
        l2 = self.col(self.F("C + 6 = 0", fs), 1.8, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("6. Donc q")
        l3 = self.col(self.F("C = −6", 42, VERT_OK), 1.15, xl=0.1)
        self.play(FadeIn(l3, scale=1.3), run_time=0.35)
        self.au_mot("0,5 t. Au bout")
        l4 = self.col(self.F("q(t) = 6 − 6 e^{−0,5t}", 42, VERT_OK), 0.4, xl=0.1)
        c = g.courbe(q_awa, 0, 10, VERT_OK, 6)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(c), run_time=0.8)
        self.encadrer(l4)
        self.au_mot("1, environ")
        l5 = self.col(self.F("q(2) = 6 − 6 e^{−1}", fs), -0.4, xl=0.1)
        g2 = g.graduation(2.0, "2")
        y2 = q_awa(2)
        pt = Dot(g.G(2.0, y2), radius=0.1, color=AMBRE)
        tir = DashedLine(g.G(2.0, 0), g.G(2.0, y2), color=AMBRE, stroke_width=3, dash_length=0.1)
        self.play(FadeIn(l5, shift=UP * 0.1), FadeIn(g2), Create(tir), FadeIn(pt, scale=1.5), run_time=0.5)
        self.au_mot("3,8 milligrammes")
        l6 = self.col(self.t("≈ 3,8 mg", 42, VERT_OK), -1.1, xl=0.1)
        lab = self.t("≈ 3,8", 26, AMBRE).next_to(pt, RIGHT, buff=0.15).shift(DOWN * 0.2)
        self.play(FadeIn(l6, scale=1.2), FadeIn(lab), run_time=0.4)
        self.insister(l6)
        self.au_mot("6.", 2)
        hor = DashedLine(g.G(0, 6), g.G(10, 6), color=GREY_B, stroke_width=4, dash_length=0.12)
        g6 = VGroup(Line(g.G(0, 6) + LEFT * 0.08, g.G(0, 6) + RIGHT * 0.08, stroke_width=2),
                    self.t("6", 24, GREY_A).next_to(g.G(0, 6), LEFT, buff=0.12))
        l7 = self.col(self.t("à long terme : 6 mg", 32, GREY_A), -1.8, xl=0.1)
        self.play(Create(hor), FadeIn(g6), FadeIn(l7, shift=UP * 0.1), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 06 : le piège : e^{ax} = 1 seulement en 0 ──────────────────────────

    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        tit = self.titre_ecran("Voilà le piège !", "Voilà le piège", ROUGE_ERREUR)
        self.au_mot("0. Si la")
        regle = self.F("e^{ax} vaut 1 seulement en 0", 40, AMBRE).next_to(tit, DOWN, buff=0.4)
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        fs = 44
        x1 = -5.6
        self.au_mot("1, par exemple")
        note = self.t("Si la condition est en 1 :", 34, GREY_A).move_to(P(0, 1.35)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(note, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2 y avec")
        a1 = self.F("y′ = 2y", fs).move_to(P(0, 0.45)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("5, on obtient")
        a2 = self.F("y(1) = 5", fs, AMBRE).next_to(a1, RIGHT, buff=1.0)
        self.play(FadeIn(a2, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("5. Donc C")
        a3 = self.F("C e^{2} = 5", fs).move_to(P(0, -0.55)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a3, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("2, et pas")
        a4 = self.F("C = 5 e^{−2}", 50, VERT_OK).move_to(P(0, -1.7)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a4, scale=1.2), run_time=0.35)
        self.encadrer(a4)
        self.au_mot("5.", 2)
        faux = self.F("C = 5", 44, ROUGE_ERREUR).next_to(a4, RIGHT, buff=1.3)
        barre = Line(faux.get_corner(DL) + LEFT * 0.1, faux.get_corner(UR) + RIGHT * 0.1, color=ROUGE_ERREUR,
                     stroke_width=6)
        self.play(FadeIn(faux), run_time=0.25)
        self.play(Create(barre), run_time=0.3)
        self.attendre_voix(marge=0.6)

    # ── 09b : la correction du défi ────────────────────────────────────────

    def ecran_correction(self):
        self.nouvel_ecran("09b-correction")
        g = Graphe((0, 10), (0, 7.2), (-6.0, -2.9), (-1.2, 2.5))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (h)", 24, GREY_A).next_to(g.G(10, 0), UP, buff=0.12).align_to(g.G(10, 0), RIGHT)
        self.au_mot("Correction")
        tit = self.col(self.t("Correction", 42, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), run_time=0.5)
        fs = 38
        self.au_mot("2, donc")
        l1 = self.col(self.F("q(0) = C + 6 = 2", fs), 2.45, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("4. Donc q")
        l2 = self.col(self.F("C = −4", 44, AMBRE), 1.75, xl=0.1)
        self.play(FadeIn(l2, scale=1.3), run_time=0.35)
        self.au_mot("0,5 t. La courbe")
        l3 = self.col(self.F("q(t) = 6 − 4 e^{−0,5t}", 44, VERT_OK), 0.95, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.encadrer(l3)
        self.au_mot("2, et monte")
        g2 = VGroup(Line(g.G(0, 2) + LEFT * 0.08, g.G(0, 2) + RIGHT * 0.08, stroke_width=2),
                    self.t("2", 24, AMBRE).next_to(g.G(0, 2), LEFT, buff=0.12))
        c = g.courbe(lambda t: q_awa(t, C_09), 0, 10, VERT_OK, 6)
        l4 = self.col(self.t("part de 2", 34, AMBRE), 0.0, xl=0.1)
        self.play(FadeIn(g2), FadeIn(Dot(g.G(0, 2), radius=0.09, color=AMBRE)), FadeIn(l4, shift=UP * 0.1),
                  Create(c), run_time=0.8)
        self.au_mot("6.")
        hor = DashedLine(g.G(0, 6), g.G(10, 6), color=GREY_B, stroke_width=4, dash_length=0.12)
        g6 = VGroup(Line(g.G(0, 6) + LEFT * 0.08, g.G(0, 6) + RIGHT * 0.08, stroke_width=2),
                    self.t("6", 24, GREY_A).next_to(g.G(0, 6), LEFT, buff=0.12))
        l5 = self.col(self.t("et monte vers 6", 34, GREY_A), -0.65, xl=0.1)
        self.play(Create(hor), FadeIn(g6), FadeIn(l5, shift=UP * 0.1), Indicate(c, color=VERT_OK, scale_factor=1.03),
                  run_time=0.6)
        self.attendre_voix(marge=0.6)
