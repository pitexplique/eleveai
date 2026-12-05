# equadiff_defi.py
# EleveAI — Maths Tle spé — paysage E6 « Défi bac : le carbone 14 » (16:9), ceinture NOIRE.
# Micro du coach : equadiff_defi (notion equation_differentielle). Centre : histoire-geographie.
# Voix : manim/voix/terminale-equadiff-defi.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md (§ E6). Socle : exp_commun.py (série exp).
# Modèles : equadiff_y_prime_ay.py (E2), equadiff_y_prime_ay_b.py (E3).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (noire) ;
#   · 01-situation : Lucas, archéologue ; la grotte, l'os ; les atomes qui s'éteignent un à un ;
#   · 02-idee      : N′ = −λN ; a = −λ ; N(t) = N₀ e^{−λt} encadré ; la courbe ;
#   · 03-theoreme  : N(T) = N₀/2 → e^{−λT} = 1/2 → λT = ln 2 → T = ln 2 / λ ; T = 5730 ans ;
#   · 04/04b       : 2 demi-vies → un quart (B) ;
#   · 05-appliquer : λ = ln 2 / 5730 ≈ 0,000121 ; 30 % → t ≈ 9 950 ans ;
#   · 06-piege     : le ln seulement sur un nombre > 0 ; on isole d'abord ; ln 0,3 < 0 → t > 0 ;
#   · 07/07b       : 12,5 % = 1/8 → 3 demi-vies → 17 190 ans (A) ;
#   · 08-rediger   : les trois lignes du bac ;
#   · 09/09b       : 80 % → t ≈ 1 840 ans ;
#   · 10-finale    : ce que tu as appris ; 11-abonne : la fin du 26/11.
# Code couleur : bleu = N, ambre = λ, vert = la demi-vie (et le juste), rouge = le piège.
#
# Écriture : « λ » et « N₀ » sont des caractères Unicode (u₀ s'affiche bien dans la série 1re) ;
#   « ₀ » n'est pas un chiffre pour l'audit (\d ne le prend pas). « ln » est écrit en lettres
#   droites. Les grands nombres : « 17 190 », espace normale (l'audit lit « 17190 »).
# ⚠️ « un demi », « un quart », « un huitième », « positif », « négatif » : dits en MOTS ;
#   les lignes qui les écrivent en chiffres sont marquées sans_audit.
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_defi.py EquadiffDefiTerminale -o eleveai-maths-terminale-equadiff-defi --media_dir manim/scripts/terminale/media-equadiff-defi

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
T_C14 = 5730
LAM = math.log(2) / T_C14
assert round(LAM, 6) == 0.000121                                   # λ ≈ 0,000121 par an
T30 = -math.log(0.3) / LAM
assert abs(T30 - 9952.8) < 0.1 and round(T30, -1) == 9950           # t(30 %) ≈ 9 950 ans
assert round(T30, -4) == 10000                                      # « près de 10000 ans »
assert 3 * T_C14 == 17190 and 2 * T_C14 == 11460 and 8 * T_C14 == 45840
assert abs(0.5 ** 3 - 0.125) < 1e-12 and abs(0.5 ** 2 - 0.25) < 1e-12
T80 = T_C14 * (-math.log(0.8)) / math.log(2)
assert abs(T80 - 1844.6) < 0.1 and round(T80, -1) == 1840 and T80 < T_C14   # t(80 %) ≈ 1840 ans
assert math.log(0.3) < 0 and abs(math.exp(-LAM * T_C14) - 0.5) < 1e-12

AMBRE = JAUNE_TITRE
VERT_DV = VERT_OK            # la demi-vie
OS = "#f5f0dc"


def os_dessin(s=1.0):
    """Un os : une tige et deux paires de rondeurs."""
    tige = RoundedRectangle(width=1.5, height=0.22, corner_radius=0.08, fill_color=OS, fill_opacity=1, stroke_width=0)
    bouts = VGroup(*[Circle(radius=0.17, fill_color=OS, fill_opacity=1, stroke_width=0)
                     .move_to(tige.get_center() + RIGHT * dx * 0.78 + UP * dy * 0.12)
                     for dx in (-1, 1) for dy in (-1, 1)])
    return VGroup(tige, bouts).scale(s)


def n_rel(t_ans):
    return math.exp(-LAM * t_ans)


class EquadiffDefiTerminale(ExpBase):
    fichier_marques = "equadiff_defi_marques.json"
    nom_voix = "terminale-equadiff-defi"
    ceinture = "noire"
    titre = "Défi bac : le carbone 14"

    def construct(self):
        self.question_garde = [self.t("Comment dater un os", 38),
                               self.t("vieux de milliers d'années ?", 38, BLEU_CALCUL)]
        self.ecran_garde("14. Comment", ["os vieux", "milliers"])   # le titre (avec 14) attend « 14 » : la ligne 1 arrive à « os »
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_theoreme()
        self._g4 = Graphe((0, 3.3), (0, 1.15), (-6.0, 0.2), (-1.4, 2.7))
        self.ecran_question(
            "04",
            [self.t("Au bout de 2 demi-vies,", 32), self.F("(t = 2T), quelle part", 32),
             self.t("du carbone 14 reste-t-il ?", 32)],
            ["rien", "un quart", "la moitié"],
            1, ["2 demi-vies", "quelle part", "14 reste"],
            [("la moitié. Au", self.point_4(1.0, "T"), "pop"),
             ("la moitié de la", self.point_4(2.0, "2T"), "pop"),
             ("un quart. La", self.sans_audit(self.F("1 → 1/2 → 1/4", 40, VERT_OK))),
             ("La réponse A", self.t("A : deux moitiés ne font pas le tout", 30, ROUGE_ERREUR)),
             ("La réponse C", self.t("C : oublie la deuxième demi-vie", 30, ROUGE_ERREUR))],
            figure=self.figure_4, croix=[("La réponse A", 0), ("La réponse C", 2)])
        self.ecran_appliquer()
        self.ecran_piege()
        self.ecran_question(
            "07",
            [self.t("Un autre os contient", 32), self.t("12,5 % du carbone 14", 32),
             self.t("de départ. Quel âge ?", 32)],
            ["17 190 ans", "11 460 ans", "45 840 ans"],
            0, ["Un autre os", "14 de départ", "Quel est"],
            [("un huitième :", self.sans_audit(self.F("12,5 % = 1/8", 40, AMBRE))),
             ("puis un huitième", self.sans_audit(self.F("1/2 → 1/4 → 1/8 : trois demi-vies", 36))),
             ("17190 ans. La", self.F("3 × 5730 = 17 190 ans", 40, VERT_OK)),
             ("La réponse B", self.t("B : ne compte que deux demi-vies", 30, ROUGE_ERREUR)),
             ("8, au lieu", VGroup(self.t("C : multiplie par 8 au lieu", 30, ROUGE_ERREUR),
                                   self.t("de compter les moitiés", 30, ROUGE_ERREUR))
              .arrange(DOWN, aligned_edge=LEFT, buff=0.08))],
            figure=self.figure_7, croix=[("La réponse B", 1), ("8, au lieu", 2)])
        fs = 34
        noir = "#0f172a"
        self.ecran_copie("08-rediger", "Au bac : trois lignes", "Au bac", [
            ("Un : on résout", self.F("On résout l'équation :  N(t) = N₀ e^{−λt}.", fs, noir)),
            ("Deux : on traduit", self.F("On traduit la donnée par une équation en e^{−λt}.", fs, noir)),
            ("Trois : on isole", VGroup(self.F("On isole l'exponentielle, on prend le ln,", fs, noir),
                                        self.F("et on conclut avec une unité (en ans).", fs, noir))
             .arrange(DOWN, aligned_edge=LEFT, buff=0.1)),
        ])
        self.ecran_defi([
            ("Un morceau", self.sans_audit(self.F("Rappel :  λ = ln 2 / 5730", 36, GREY_A))),
            ("14. Quel", self.t("Un morceau de bois contient 80 % de son carbone 14.", 38)),
            ("10 ans près", self.t("Quel est son âge, à 10 ans près ?", 40, AMBRE)),
        ], y0=2.1)
        self.ecran_correction()
        self.ecran_appris([
            ("donc N zéro", self.F("N′ = −λN   donc   N(t) = N₀ e^{−λt}", 40)),
            ("2 sur lambda, quel", self.F("demi-vie :  T = ln 2 / λ,  quel que soit N₀", 38)),
            ("Et pour trouver", self.t("un temps : on isole l'exponentielle, puis ln", 38)),
        ])
        self.ecran_fin_2611()

    # ── 01 : Lucas dans la grotte ──────────────────────────────────────────

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        lucas = personne(PEAUX[0], "#1f1307", "#92400e", s=0.95).move_to(P(-5.2, 1.3))
        self.au_mot("Voici Lucas")
        nom = self.t("Lucas", 36, JAUNE_TITRE).next_to(lucas, DOWN, buff=0.2)
        self.play(FadeIn(lucas, shift=UP * 0.2), FadeIn(nom), run_time=0.5)
        self.au_mot("Il est archéologue")
        metier = self.t("archéologue", 26, GREY_A).next_to(nom, DOWN, buff=0.12)
        self.play(FadeIn(metier, shift=UP * 0.1), run_time=0.35)
        # la grotte : une voûte, un sol, l'os posé
        c0 = P(1.2, -2.3)
        voute = Arc(radius=3.4, start_angle=0, angle=PI, arc_center=c0, stroke_color="#78716c", stroke_width=14)
        fond = Sector(radius=3.4, start_angle=0, angle=PI, arc_center=c0, fill_color="#1c1917", fill_opacity=1,
                      stroke_width=0)
        sol = Line(c0 + LEFT * 3.6, c0 + RIGHT * 3.6, color="#78716c", stroke_width=6)
        fond.set_z_index(-2)
        os_ = os_dessin(1.0).move_to(c0 + UP * 0.3)
        self.au_mot("Il a trouvé un os")
        self.play(FadeIn(fond), Create(voute), Create(sol), run_time=0.6)
        self.play(FadeIn(os_, scale=1.3), run_time=0.35)
        # les atomes de carbone 14 : 6 × 3 points
        atomes = VGroup(*[Dot(c0 + RIGHT * (-1.4 + 0.56 * i) + UP * (1.1 + 0.5 * j), radius=0.11, color=VERT_OK)
                          for j in range(3) for i in range(6)])
        self.au_mot("Tant qu'un être")
        self.play(LaggedStart(*[FadeIn(a, scale=1.4) for a in atomes], lag_ratio=0.04), run_time=0.7)
        self.au_mot("14. Après")
        l1 = self.t("vivant : du carbone 14", 30, VERT_OK).move_to(P(1.2, 2.35))
        self.play(FadeIn(l1, shift=DOWN * 0.1), run_time=0.35)
        ordre = [4, 11, 0, 15, 8, 2, 13, 6, 17, 9, 1, 16, 5, 12]
        self.au_mot("Après sa mort")
        l2 = self.t("après la mort : il disparaît", 30, GREY_A).move_to(P(1.2, 1.75))
        self.play(FadeIn(l2, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("peu à peu")
        for k in range(0, 6, 2):
            self.play(*[atomes[i].animate.set_color(GREY_D).set_opacity(0.35) for i in ordre[k:k + 2]],
                      run_time=0.25)
        self.au_mot("jamais d'un coup")
        l3 = self.t("un à un, jamais d'un coup", 28, AMBRE).move_to(P(1.2, -2.85))
        self.play(FadeIn(l3, shift=UP * 0.1),
                  *[atomes[i].animate.set_color(GREY_D).set_opacity(0.35) for i in ordre[6:8]], run_time=0.4)
        self.au_mot("En mesurant")
        reste = VGroup(*[atomes[i] for i in range(18) if i not in ordre[:8]])
        self.play(Indicate(reste, color=AMBRE, scale_factor=1.25), run_time=0.6)
        self.au_mot("Lucas peut dater")
        l4 = VGroup(self.t("ce qui reste", 28, AMBRE), self.t("→ l'âge de l'os", 28, JAUNE_TITRE))
        l4.arrange(DOWN, aligned_edge=LEFT, buff=0.08).next_to(metier, DOWN, buff=0.45).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 02 : le modèle N′ = −λN ────────────────────────────────────────────

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        g = Graphe((0, 3.2), (0, 1.15), (2.3, -1.7), (6.3, 2.2))   # 0,3 au moins entre le texte et l'axe
        ax = self.sans_audit(g.axes())
        lt = self.t("t (ans)", 24, GREY_A).next_to(g.G(3.2, 0), DOWN, buff=0.12).align_to(g.G(3.2, 0), RIGHT)
        ly = self.t("N(t)", 24, BLEU_CALCUL).next_to(g.G(0, 1.15), RIGHT, buff=0.15)
        c = g.courbe(lambda x: 0.5 ** x, 0, 3.2, BLEU_CALCUL, 6)
        x0 = -6.2
        self.au_mot("Le modèle")
        tit = self.col(self.t("Le modèle", 42, JAUNE_TITRE), 3.2, xl=x0)
        self.play(FadeIn(tit, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("N prime égale")
        l1 = self.col(self.F("N′ = −λN", 52, BLEU_CALCUL), 2.3, xl=x0)
        colorer(l1, "λ", AMBRE)
        self.play(FadeIn(l1, scale=1.2), Create(ax), FadeIn(lt), FadeIn(ly), run_time=0.5)
        fs = 32
        self.au_mot("14, t en")
        l2 = self.col(self.t("N(t) : nombre d'atomes de carbone 14", fs, larg=7.2), 1.45, xl=x0)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("t en années")
        l3 = self.col(self.t("t : en années", fs, GREY_A), 0.85, xl=x0)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("lambda est un nombre")
        l4 = self.col(self.sans_audit(self.t("λ > 0", 36, AMBRE)), 0.85, xl=-2.4)
        self.play(FadeIn(l4, scale=1.2), run_time=0.3)
        self.au_mot("Plus il y a")
        l5 = self.col(self.t("plus d'atomes → plus de disparitions", fs, GREY_A, larg=7.2), 0.2, xl=x0)
        self.play(FadeIn(l5, shift=UP * 0.1), Create(c), run_time=0.7)
        self.au_mot("C'est y prime")
        l6 = self.col(self.F("C'est  y′ = ay", 38), -0.6, xl=x0)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec a égale")
        l7 = self.F("avec  a = −λ", 38, AMBRE).next_to(l6, RIGHT, buff=0.4)
        self.play(FadeIn(l7, scale=1.2), run_time=0.35)
        self.au_mot("Donc N de t")
        l8 = self.col(self.F("N(t) = N₀ e^{−λt}", 52, BLEU_CALCUL, c_exp=AMBRE), -1.6, xl=x0)
        n0 = self.t("N₀", 26, BLEU_CALCUL).next_to(g.G(0, 1), LEFT, buff=0.12)
        for _l in (l2, l5, l6, l7):   # 0,3 au moins entre le texte et le graphe (axe, N₀, N(t))
            assert _l.get_right()[0] <= n0.get_left()[0] - 0.3, (_l.get_right()[0], n0.get_left()[0])
        self.play(FadeIn(l8, scale=1.2), FadeIn(n0), run_time=0.45)
        self.encadrer(l8)
        self.attendre_voix(marge=0.6)

    # ── 03 : la demi-vie ───────────────────────────────────────────────────

    def ecran_theoreme(self):
        self.nouvel_ecran("03-theoreme")
        tit = self.titre_ecran("La demi-vie", "La demi-vie")
        g = Graphe((0, 3.3), (0, 1.15), (-5.6, -2.9), (-1.5, 2.2))
        ax = self.sans_audit(g.axes())
        c = g.courbe(lambda x: 0.5 ** x, 0, 3.3, BLEU_CALCUL, 6)
        n0 = self.t("N₀", 26, BLEU_CALCUL).next_to(g.G(0, 1), LEFT, buff=0.12)
        lt = self.t("t", 26, GREY_A).next_to(g.G(3.3, 0), UP, buff=0.12)
        self.play(Create(ax), Create(c), FadeIn(n0), FadeIn(lt), run_time=0.8)
        xl = -0.9
        fs = 40
        self.au_mot("que la moitié")
        tT = g.graduation(1.0, "T", 28, VERT_DV)
        h = DashedLine(g.G(0, 0.5), g.G(1.0, 0.5), color=VERT_DV, stroke_width=3, dash_length=0.1)
        v = DashedLine(g.G(1.0, 0), g.G(1.0, 0.5), color=VERT_DV, stroke_width=3, dash_length=0.1)
        pt = Dot(g.G(1.0, 0.5), radius=0.1, color=VERT_DV)
        self.play(Create(h), Create(v), FadeIn(pt, scale=1.5), FadeIn(tT), run_time=0.5)
        self.au_mot("2, donc e")
        l1 = self.col(self.F("N(T) = N₀/2", fs), 2.2, xl=xl)
        n02 = self.t("N₀/2", 24, VERT_DV).next_to(g.G(0, 0.5), LEFT, buff=0.12)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(n02), run_time=0.35)
        self.au_mot("un demi. Avec")
        l2 = self.col(self.sans_audit(self.F("e^{−λT} = 1/2", fs)), 1.4, xl=xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2, donc T")
        l3 = self.col(self.F("λT = ln 2", fs, AMBRE), 0.6, xl=xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2 sur lambda. Elle")
        l4 = self.col(self.F("T = ln 2 / λ", 46, VERT_DV), -0.25, xl=xl)
        self.play(FadeIn(l4, scale=1.2), run_time=0.35)
        self.encadrer(l4, VERT_DV)
        self.au_mot("Elle ne dépend")
        l5 = self.col(self.t("ne dépend pas de N₀", 34, GREY_A), -1.1, xl=xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.au_mot("5730 ans")
        l6 = self.col(self.t("carbone 14 :  T = 5730 ans", 40, VERT_DV), -1.9, xl=xl)
        self.play(FadeIn(l6, scale=1.2), run_time=0.4)
        self.insister(l6)
        del tit
        self.attendre_voix(marge=0.6)

    # ── 04 : la figure de la question (paliers posés à la réponse) ───────

    def figure_4(self):
        g = self._g4
        ax = self.sans_audit(g.axes())
        c = g.courbe(lambda x: 0.5 ** x, 0, 3.3, BLEU_CALCUL, 6)
        n0 = self.t("N₀", 26, BLEU_CALCUL).next_to(g.G(0, 1), LEFT, buff=0.12)
        self.play(Create(ax), Create(c), FadeIn(n0), run_time=0.8)
        return -0.05

    def figure_7(self):
        """Le rappel de la donnée (dite en 03 et 05), à gauche : pas un nombre lu ici."""
        rap = self.sans_audit(self.t("Rappel :  T = 5730 ans", 38, VERT_DV))
        rap.move_to(P(0, 2.3)).align_to(P(GAUCHE, 0), LEFT)
        self.play(FadeIn(rap, shift=RIGHT * 0.1), run_time=0.35)
        return rap.get_bottom()[1]

    def point_4(self, x, nom):
        g = self._g4
        y = 0.5 ** x
        grp = VGroup(DashedLine(g.G(x, 0), g.G(x, y), color=VERT_DV, stroke_width=3, dash_length=0.1),
                     Dot(g.G(x, y), radius=0.1, color=VERT_DV),
                     g.graduation(x, nom, 26, VERT_DV))
        self.sans_audit(grp)
        grp._fixe = True
        return grp

    # ── 05 : l'os de Lucas, 30 % ──────────────────────────────────────────

    def ecran_appliquer(self):
        self.nouvel_ecran("05-appliquer")
        g = Graphe((0, 20000), (0, 1.15), (-6.0, -2.9), (-0.8, 2.5))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (ans)", 24, GREY_A).next_to(g.G(20000, 0), UP, buff=0.12).align_to(g.G(20000, 0), RIGHT)
        n0 = self.t("N₀", 26, BLEU_CALCUL).next_to(g.G(0, 1), LEFT, buff=0.12)
        c = g.courbe(n_rel, 0, 20000, BLEU_CALCUL, 6)
        self.au_mot("Revenons à Lucas")
        tit = self.col(self.t("Revenons à Lucas", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(n0), Create(c), run_time=0.8)
        fs = 36
        xl = 0.1
        self.au_mot("5730 ans, donc")
        l1 = self.col(self.t("T = 5730 ans", fs, VERT_DV), 2.45, xl=xl)
        tT = g.graduation(T_C14, "T", 26, VERT_DV)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(tT), run_time=0.35)
        self.au_mot("5730 : environ")
        l2 = self.col(self.F("λ = ln 2 / 5730", fs, AMBRE), 1.8, xl=xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,000121 par an")
        l3 = self.col(self.F("λ ≈ 0,000121 par an", fs, AMBRE), 1.15, xl=xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("14 de départ")
        l4 = self.col(self.t("os : 30 % du carbone 14 de départ", 32), 0.5, xl=xl)
        h = DashedLine(g.G(0, 0.3), g.G(20000, 0.3), color=AMBRE, stroke_width=3, dash_length=0.1)
        lab = self.t("30 %", 24, AMBRE).next_to(g.G(20000, 0.3), UP, buff=0.08).align_to(g.G(20000, 0.3), RIGHT)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(h), FadeIn(lab), run_time=0.5)
        self.au_mot("0,3. Donc")
        l5 = self.col(self.F("e^{−λt} = 0,3", fs, c_exp=AMBRE), -0.15, xl=xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,3 sur lambda")
        l6 = self.col(self.F("t = −ln 0,3 / λ", fs), -0.8, xl=xl)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.35)
        self.au_mot("9950 ans")
        l7 = self.col(self.t("t ≈ 9 950 ans", 44, VERT_OK), -1.5, xl=xl)
        v = DashedLine(g.G(T30, 0), g.G(T30, 0.3), color=VERT_OK, stroke_width=3, dash_length=0.1)
        pt = Dot(g.G(T30, 0.3), radius=0.11, color=VERT_OK)
        self.play(FadeIn(l7, scale=1.2), Create(v), FadeIn(pt, scale=1.5), run_time=0.45)
        self.au_mot("10000 ans")
        l8 = self.col(self.t("près de 10 000 ans", 32, GREY_A), -2.2, xl=xl)
        self.play(FadeIn(l8, shift=UP * 0.1), run_time=0.35)
        self.insister(l7)
        self.attendre_voix(marge=0.6)

    # ── 06 : le piège : le ln d'un nombre strictement positif ─────────────

    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        tit = self.titre_ecran("Voilà le piège !", "Voilà le piège", ROUGE_ERREUR)
        self.au_mot("strictement positif")
        regle = self.sans_audit(self.F("ln : seulement pour un nombre > 0", 38, AMBRE)).next_to(tit, DOWN, buff=0.35)
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        fs = 40
        x1 = -6.0
        self.au_mot("On isole d'abord")
        faux = self.F("ln(N₀ e^{−λt}) …", fs, ROUGE_ERREUR).move_to(P(0, 1.2)).align_to(P(x1, 0), LEFT)
        tard = self.t("trop tôt", 30, ROUGE_ERREUR).next_to(faux, RIGHT, buff=0.5)
        barre = Line(faux.get_left() + LEFT * 0.05, faux.get_right() + RIGHT * 0.05, color=ROUGE_ERREUR,
                     stroke_width=5)
        self.play(FadeIn(faux), FadeIn(tard), run_time=0.3)
        self.play(Create(barre), run_time=0.3)
        e1 = VGroup(self.t("d'abord :", 34, AMBRE), self.F("e^{−λt} = …", fs)).arrange(RIGHT, buff=0.3)
        e1.move_to(P(0, 0.25)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(e1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("puis on prend")
        e2 = VGroup(self.t("puis :", 34, AMBRE), self.t("on prend le ln", fs)).arrange(RIGHT, buff=0.3)
        e2.move_to(P(0, -0.6)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(e2, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("1, ln 0,3")
        p1 = self.F("0,3 < 1", fs).move_to(P(0, -1.6)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(p1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,3 est négatif")
        p2 = self.sans_audit(self.F("donc  ln 0,3 < 0", fs, AMBRE)).next_to(p1, RIGHT, buff=0.6)
        self.play(FadeIn(p2, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("le signe moins")
        p3 = self.sans_audit(self.F("t = −ln 0,3 / λ > 0", fs + 4, VERT_OK)).move_to(P(0, -2.55)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(p3, scale=1.2), run_time=0.4)
        self.insister(p3)
        self.attendre_voix(marge=0.6)

    # ── 09b : la correction du défi ────────────────────────────────────────

    def ecran_correction(self):
        self.nouvel_ecran("09b-correction")
        g = Graphe((0, 8000), (0, 1.15), (-6.0, -2.9), (-0.8, 2.5))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (ans)", 24, GREY_A).next_to(g.G(8000, 0), UP, buff=0.12).align_to(g.G(8000, 0), RIGHT)
        n0 = self.t("N₀", 26, BLEU_CALCUL).next_to(g.G(0, 1), LEFT, buff=0.12)
        c = g.courbe(n_rel, 0, 8000, BLEU_CALCUL, 6)
        tT = g.graduation(T_C14, "T", 26, VERT_DV)
        self.au_mot("Correction")
        tit = self.col(self.t("Correction", 42, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(n0), Create(c), FadeIn(tT),
                  run_time=0.8)
        fs = 36
        xl = 0.1
        self.au_mot("0,8, donc t")
        l1 = self.col(self.F("e^{−λt} = 0,8", fs, c_exp=AMBRE), 2.45, xl=xl)
        h = DashedLine(g.G(0, 0.8), g.G(8000, 0.8), color=AMBRE, stroke_width=3, dash_length=0.1)
        lab = self.t("0,8", 24, AMBRE).next_to(g.G(8000, 0.8), UP, buff=0.08).align_to(g.G(8000, 0.8), RIGHT)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(h), FadeIn(lab), run_time=0.45)
        self.au_mot("0,8 sur lambda")
        l2 = self.col(self.F("t = −ln 0,8 / λ", fs), 1.75, xl=xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2 : environ")
        l3 = self.col(self.F("t = 5730 × (−ln 0,8) / ln 2", fs), 1.05, xl=xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("1840 ans")
        l4 = self.col(self.t("t ≈ 1 840 ans", 46, VERT_OK), 0.25, xl=xl)
        v = DashedLine(g.G(T80, 0), g.G(T80, 0.8), color=VERT_OK, stroke_width=3, dash_length=0.1)
        pt = Dot(g.G(T80, 0.8), radius=0.11, color=VERT_OK)
        self.play(FadeIn(l4, scale=1.2), Create(v), FadeIn(pt, scale=1.5), run_time=0.45)
        self.encadrer(l4)
        self.au_mot("Moins d'une demi-vie")
        l5 = self.col(self.t("moins d'une demi-vie : t < T", 32, GREY_A), -0.65, xl=xl)
        self.play(FadeIn(l5, shift=UP * 0.1), Indicate(pt, color=AMBRE, scale_factor=1.5), run_time=0.5)
        self.au_mot("il reste plus")
        l6 = self.col(self.t("il reste plus de la moitié", 32, GREY_A), -1.3, xl=xl)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.6)
