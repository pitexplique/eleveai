# equadiff_y_prime_ay.py
# EleveAI — Maths Tle spé — paysage E2 « Résoudre y′ = ay » (16:9), ceinture VERTE.
# Micro du coach : equadiff_y_prime_ay (notion equation_differentielle). Centre : technologie-ia.
# Voix : manim/voix/terminale-equadiff-y-prime-ay.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md. Socle : exp_commun.py (série exp).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (verte) ;
#   · 01-situation : Nora, analyste en cybersécurité ; le réseau qui vire au rouge ;
#   · 02-idee      : y(t), y′(t), y′ = 0,5 y ; l'inconnue est une fonction ;
#   · 03-theoreme  : y′ = ay ⟺ y = C e^{ax} ; la famille de courbes ; la vérification ;
#   · 04/04b       : y′ = −2y → C e^{−2x} (B) ;
#   · 05-appliquer : Nora : C = 100, y(2) = 100e ≈ 272 ;
#   · 06-piege     : 3y′ = y → a = 1/3 ; y′ + 4y = 0 → a = −4 ;
#   · 07/07b       : 2y′ − 5y = 0 → C e^{2,5x} (C) ;
#   · 08-rediger   : les trois lignes du bac ;
#   · 09/09b       : y′ = −0,5y, y(0) = 4 → 4 e^{−0,5x} ;
#   · 10-finale    : ce que tu as appris ; 11-abonne : la fin du 26/11.
# Code couleur : bleu = y, orange = y′, ambre = a, vert = juste, rouge = le piège.
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_y_prime_ay.py EquadiffYPrimeAyTerminale -o eleveai-maths-terminale-equadiff-y-prime-ay --media_dir manim/scripts/terminale/media-equadiff-y-prime-ay

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
assert round(100 * math.e) == 272
assert abs(4 * math.exp(-0.5 * 0) - 4) < 1e-12
assert all(abs((100 * math.exp(0.5 * (t + 1e-6)) - 100 * math.exp(0.5 * t)) / 1e-6
               - 0.5 * 100 * math.exp(0.5 * t)) < 1e-3 for t in (0, 1, 2))

AMBRE = JAUNE_TITRE
DERIV = ORANGE_RETENUE


def ordinateur(s=1.0, couleur="#1e3a8a"):
    ecran = RoundedRectangle(width=0.62, height=0.42, corner_radius=0.05, fill_color=couleur, fill_opacity=1,
                             stroke_color=GREY_B, stroke_width=2)
    pied = Rectangle(width=0.1, height=0.1, fill_color=GREY_B, fill_opacity=1, stroke_width=0)
    socle = Rectangle(width=0.32, height=0.05, fill_color=GREY_B, fill_opacity=1, stroke_width=0)
    pied.next_to(ecran, DOWN, buff=0)
    socle.next_to(pied, DOWN, buff=0)
    return VGroup(ecran, pied, socle).scale(s)


class EquadiffYPrimeAyTerminale(ExpBase):
    fichier_marques = "equadiff_y_prime_ay_marques.json"
    nom_voix = "terminale-equadiff-y-prime-ay"
    ceinture = "verte"
    titre = "Résoudre y′ = ay"

    def construct(self):
        self.question_garde = [self.t("Quelles fonctions ont une dérivée", 38),
                               self.t("proportionnelle à elles-mêmes ?", 38, BLEU_CALCUL)]
        self.ecran_garde("Résoudre", ["Quelles fonctions", "proportionnelle"])
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_theoreme()
        self.ecran_question(
            "04",
            [self.t("Quelles sont les solutions de", 32), self.F("y′ = −2y  ?", 42)],
            [self.F("C e^{2x}", 34), self.F("C e^{−2x}", 34), self.F("−2 e^{x}", 34)],
            1, ["Quelles sont", "2 y ?"],
            [("2 : les solutions", self.F("a = −2", 40, AMBRE)),
             ("2x. La",  self.F("y(x) = C e^{−2x}", 42, VERT_OK)),
             ("La réponse A", self.t("A : le signe moins est perdu", 32, ROUGE_ERREUR)),
             ("La réponse C", self.t("C : a doit aller dans l'exposant", 32, ROUGE_ERREUR))],
            croix=[("La réponse A", 0), ("La réponse C", 2)])
        self.ecran_appliquer()
        self.ecran_piege()
        self.ecran_question(
            "07",
            [self.t("Quelles sont les solutions de", 32), self.F("2y′ − 5y = 0  ?", 42)],
            [[("C fois", self.F("C", 34)), ("5x. B", self.F("e^{5x}", 34))],
             [("C fois", self.F("C", 34)), ("2,5 x. C", self.F("e^{−2,5x}", 34))],
             [("C fois", self.F("C", 34)), ("2,5 x. Mets", self.F("e^{2,5x}", 34))]],
            2, ["Quelles sont", "0 ? A"],
            [("On isole", self.t("On isole y′ :", 34)),
             ("5 y, donc", self.F("2y′ = 5y", 40)),
             ("2,5 y. Ici", self.F("y′ = 2,5 y", 40)),
             ("2,5 x. La", self.F("a = 2,5  →  y(x) = C e^{2,5x}", 40, VERT_OK)),
             ("La réponse A", self.t("A : oublie de diviser par 2", 32, ROUGE_ERREUR)),
             ("La réponse B", self.t("B : erreur de signe en passant 5y", 32, ROUGE_ERREUR))],
            croix=[("La réponse A", 0), ("La réponse B", 1)])
        fs = 34
        noir = "#0f172a"
        self.ecran_copie("08-rediger", "Au bac : trois lignes", "Au bac", [
            ("Un : on écrit", self.F("On écrit l'équation sous la forme y′ = ay, et on donne a.", fs, noir)),
            ("Deux : on cite", self.F("D'après le cours, les solutions sont les x ↦ C e^{ax},", fs, noir)),
            ("Trois : on précise", self.t("où C est un réel quelconque.", fs, noir)),
        ])
        self.ecran_defi([
            ("0,5 y. Puis", self.F("Résous  y′ = −0,5 y", 50, BLEU_CALCUL)),
            ("Puis trouve", self.t("Puis trouve la solution", 40)),
            ("0. Mets", self.F("qui vaut 4 en 0 :  y(0) = 4", 44, AMBRE)),
        ], y0=2.0)
        self.ecran_correction()
        self.ecran_appris([
            ("avec C réel", self.F("y′ = ay  ⟺  y(x) = C e^{ax},  C réel", 40)),
            ("On isole", self.t("on isole y′ avant de lire a", 38)),
            ("s'il est", self.t("a > 0 : elles s'éloignent de 0", 38)),
            ("s'en rapprochent", self.t("a < 0 : elles se rapprochent de 0", 38)),
        ])
        self.ecran_fin_2611()

    # ── 01 : Nora et le réseau ─────────────────────────────────────────────

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        nora = personne(PEAUX[3], "#1f1307", "#0f766e", longs=True, s=0.95).move_to(P(-4.75, 1.6))
        self.au_mot("Voici Nora")
        nom = self.t("Nora", 36, JAUNE_TITRE).next_to(nora, DOWN, buff=0.2)
        self.play(FadeIn(nora, shift=UP * 0.2), FadeIn(nom), run_time=0.5)
        self.au_mot("analyste en cybersécurité")
        metier = VGroup(self.t("analyste en", 24, GREY_A), self.t("cybersécurité", 24, GREY_A))
        metier.arrange(DOWN, buff=0.06).next_to(nom, DOWN, buff=0.12)
        self.play(FadeIn(metier, shift=UP * 0.1), run_time=0.35)
        # le réseau : 5 × 4 ordinateurs reliés
        pos = [P(-1.6 + 1.6 * i, 2.1 - 1.25 * j) for j in range(4) for i in range(5)]
        pcs = VGroup(*[ordinateur(0.95).move_to(p) for p in pos])
        liens = VGroup()
        for k, p in enumerate(pos):
            if k % 5 < 4:
                liens.add(Line(p, pos[k + 1], stroke_width=2, color=GREY_D))
            if k < 15:
                liens.add(Line(p, pos[k + 5], stroke_width=2, color=GREY_D))
        liens.set_z_index(-1)
        self.au_mot("Un virus")
        self.play(Create(liens), LaggedStart(*[FadeIn(c, scale=1.2) for c in pcs], lag_ratio=0.03), run_time=0.9)
        ordre = [12, 7, 11, 13, 17, 6, 8, 2, 16, 18, 1, 3, 14, 10, 22 % 20, 5, 9, 0, 4, 15, 19]
        ordre = list(dict.fromkeys(ordre))

        def rougir(idx):
            return [pcs[i][0].animate.set_fill(ROUGE_ERREUR) for i in idx]

        self.au_mot("se propage")
        self.play(*rougir(ordre[:1]), Flash(pcs[ordre[0]], color=ROUGE_ERREUR), run_time=0.5)
        self.au_mot("Plus il y a")
        self.play(*rougir(ordre[1:3]), run_time=0.5)
        self.au_mot("plus ils en infectent")
        self.play(*rougir(ordre[3:8]), run_time=0.5)
        self.play(*rougir(ordre[8:16]), run_time=0.5)
        self.au_mot("À chaque instant")
        regle = VGroup(self.t("vitesse de propagation", 30, DERIV),
                       self.t("= la moitié des ordinateurs touchés", 30, BLEU_CALCUL))
        regle.arrange(DOWN, aligned_edge=LEFT, buff=0.1).move_to(P(1.6, -2.95))
        self.play(FadeIn(regle[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("vaut la moitié")
        self.play(FadeIn(regle[1], shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.6)

    # ── 02 : y′ = 0,5 y ────────────────────────────────────────────────────

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        g = Graphe((0, 3.0), (0, 4.6), (-6.0, -2.9), (-1.2, 2.6))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (heures)", 24, GREY_A).next_to(g.G(3.0, 0), DOWN, buff=0.12).align_to(g.G(3.0, 0), RIGHT)
        ly = self.t("ordinateurs", 24, GREY_A).next_to(g.G(0, 4.6), RIGHT, buff=0.15)
        c = g.courbe(lambda t: math.exp(0.5 * t), 0, 3.0, BLEU_CALCUL, 6)
        fs = 34
        self.au_mot("Traduisons")
        tit = self.col(self.t("Traduisons", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(ly), run_time=0.5)
        self.au_mot("On note")
        l1 = self.col(self.t("y(t) = ordinateurs infectés", fs, BLEU_CALCUL), 2.4, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(c), run_time=0.7)
        self.au_mot("au bout de t heures")
        l1b = self.col(self.t("au bout de t heures", fs, GREY_A), 1.85, xl=0.1)
        self.play(FadeIn(l1b, shift=UP * 0.1), run_time=0.3)
        self.au_mot("La vitesse")
        l2 = self.col(self.t("vitesse = la dérivée y′(t)", fs, DERIV), 1.1, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        x0 = 2.0
        y0 = math.exp(0.5 * x0)
        tg = g.droite(0.5 * y0, x0, y0, x0 - 1.0, x0 + 0.9, DERIV, 5)
        self.play(Create(tg), FadeIn(Dot(g.G(x0, y0), radius=0.09, color=DERIV)), run_time=0.5)
        self.au_mot("0,5 y. L'inconnue")
        l3 = self.col(self.F("y′ = 0,5 y", 48, AMBRE), 0.25, xl=0.1)
        self.play(FadeIn(l3, scale=1.3), run_time=0.35)
        self.encadrer(l3, AMBRE)
        self.au_mot("L'inconnue")
        l4 = self.col(self.t("L'inconnue n'est pas un nombre :", fs), -0.7, xl=0.1)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("c'est une fonction")
        l5 = self.col(self.t("c'est une FONCTION", 40, VERT_OK), -1.3, xl=0.1)
        self.play(FadeIn(l5, scale=1.2), Indicate(c, color=VERT_OK, scale_factor=1.03), run_time=0.6)
        self.au_mot("On cherche toutes")
        l6 = self.col(self.t("→ toutes les fonctions qui conviennent", 30, GREY_A), -1.95, xl=0.1)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.6)

    # ── 03 : le théorème et la famille de courbes ─────────────────────────

    def ecran_theoreme(self):
        self.nouvel_ecran("03-theoreme")
        tit = self.titre_ecran("Le théorème", "Le théorème")
        g = Graphe((-2.0, 2.0), (-3.0, 5.6), (-6.2, -3.1), (-1.9, 2.3))
        ax = self.sans_audit(g.axes())
        self.play(Create(ax), run_time=0.4)
        self.au_mot("sont les fonctions")
        f1 = self.col(self.F("y′ = ay  ⟺  y(x) = C e^{ax}", 40), 1.9, xl=-1.2)
        self.play(FadeIn(f1, shift=RIGHT * 0.15), run_time=0.45)
        self.au_mot("réel quelconque")
        f2 = self.col(self.t("C : un réel quelconque", 34, AMBRE), 1.15, xl=-1.2)
        self.play(FadeIn(f2, shift=UP * 0.1), run_time=0.35)
        cad = self.encadrer(VGroup(f1, f2), VERT_OK)
        self.au_mot("une infinité")
        couleurs = [BLEU_CALCUL, "#60a5fa", "#93c5fd", GREY_B, "#f472b6"]
        courbes = VGroup()
        for C, col in zip([2.0, 1.0, 0.5, 0.0, -1.0], couleurs):
            courbes.add(g.courbe(lambda x, C=C: C * math.exp(0.5 * x), -2.0,
                                 2.0,
                                 col, 4))
        self.play(LaggedStart(*[Create(c) for c in courbes], lag_ratio=0.25), run_time=min(1.4, self.jusqua("une pour chaque")))
        self.au_mot("une pour chaque")
        unec = self.col(self.t("une courbe pour chaque C", 30, GREY_A), 0.3, xl=-1.2)
        self.play(FadeIn(unec, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Vérifions")
        v0 = self.col(self.t("Vérifions :", 34, JAUNE_TITRE), -0.65, xl=-1.2)
        self.play(FadeIn(v0), run_time=0.3)
        v1 = self.F("(C e^{ax})′", 36)
        v2 = self.F("= C × a × e^{ax}", 36)
        v3 = self.F("= a × y", 36, VERT_OK)
        ligne = VGroup(v1, v2, v3).arrange(RIGHT, buff=0.2)
        v3.shift(RIGHT * 0.2)   # l'exposant « ax » touchait « = a × y »
        self.col(ligne, -1.45, xl=-1.2)
        self.au_mot("la dérivée de C")
        self.play(FadeIn(v1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("c'est C fois a")
        self.play(FadeIn(v2, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("soit a fois y")
        self.play(FadeIn(v3, scale=1.2), run_time=0.35)
        self.insister(v3)
        del tit, cad
        self.attendre_voix(marge=0.6)

    # ── 05 : Nora, C = 100 ─────────────────────────────────────────────────

    def ecran_appliquer(self):
        self.nouvel_ecran("05-appliquer")
        g = Graphe((0, 2.6), (0, 400), (-5.7, -2.9), (-1.3, 2.7))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (heures)", 24, GREY_A).next_to(g.G(2.6, 0), UP, buff=0.12).align_to(g.G(2.6, 0), RIGHT)   # la graduation 2 est dessous
        self.au_mot("Revenons à Nora")
        tit = self.col(self.t("Revenons à Nora", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), run_time=0.5)
        fs = 38
        self.au_mot("0,5 y : ici")
        l1 = self.col(self.F("y′ = 0,5 y", fs), 2.45, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("0,5. Donc")
        l2 = self.col(self.F("a = 0,5", fs, AMBRE), 1.85, xl=0.1)
        self.play(FadeIn(l2, scale=1.2), run_time=0.3)
        self.au_mot("Donc y de t")
        l3 = self.col(self.F("y(t) = C e^{0,5t}", fs), 1.2, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Au départ")
        dep = self.col(self.t("au départ : 100 ordinateurs", 32, GREY_A), 0.55, xl=0.1)
        self.au_mot("100 ordinateurs")
        self.play(FadeIn(dep, shift=UP * 0.1), run_time=0.35)
        self.au_mot("1, donc C")
        l4 = self.col(self.F("y(0) = C × e^{0} = C × 1", fs), -0.1, xl=0.1)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("donc C égale 100")
        l5 = self.col(self.F("C = 100", 44, VERT_OK), -0.8, xl=0.1)
        self.play(FadeIn(l5, scale=1.3), run_time=0.35)
        c = g.courbe(lambda t: 100 * math.exp(0.5 * t), 0, 2.6, BLEU_CALCUL, 6)
        g100 = self.sans_audit(VGroup(Line(g.G(0, 100) + LEFT * 0.08, g.G(0, 100) + RIGHT * 0.08, stroke_width=2),
                                      self.t("100", 24, GREY_A).next_to(g.G(0, 100), LEFT, buff=0.12)))
        self.play(Create(c), FadeIn(g100), FadeIn(Dot(g.G(0, 100), radius=0.08, color=VERT_OK)), run_time=0.7)
        self.au_mot("Au bout de 2 heures")
        g2 = g.graduation(2.0, "2")
        y2 = 100 * math.e
        pt = Dot(g.G(2.0, y2), radius=0.1, color=AMBRE)
        tir = DashedLine(g.G(2.0, 0), g.G(2.0, y2), color=AMBRE, stroke_width=3, dash_length=0.1)
        self.play(FadeIn(g2), Create(tir), FadeIn(pt, scale=1.5), run_time=0.5)
        self.au_mot("y de 2 égale")
        l6 = self.col(self.F("y(2) = 100 e^{0,5×2} = 100 e", fs), -1.5, xl=0.1)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.35)
        self.au_mot("272 ordinateurs")
        l7 = self.col(self.t("≈ 272 ordinateurs", 40, VERT_OK), -2.2, xl=0.1)
        lab = self.t("≈ 272", 28, AMBRE).next_to(pt, RIGHT, buff=0.15)
        self.play(FadeIn(l7, scale=1.2), FadeIn(lab), run_time=0.4)
        self.insister(l7)
        self.attendre_voix(marge=0.6)

    # ── 06 : le piège : on isole y′ avant de lire a ───────────────────────

    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        tit = self.titre_ecran("Voilà le piège !", "Voilà le piège", ROUGE_ERREUR)
        self.au_mot("On lit a")
        regle = self.t("On lit a seulement quand y′ est seul.", 36, AMBRE).next_to(tit, DOWN, buff=0.35)
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        fs = 42
        x1, x2 = -6.0, 0.4
        self.au_mot("3 y prime égale y")
        a1 = self.F("3y′ = y", fs).move_to(P(0, 1.1)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("on divise")
        d1 = self.t("÷ 3", 34, AMBRE).next_to(a1, RIGHT, buff=0.4)
        self.play(FadeIn(d1, scale=1.3), run_time=0.3)
        self.au_mot("un tiers de y")
        a2 = self.F("y′ = (1/3) y", fs).move_to(P(0, 0.15)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a2, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("Donc a vaut")
        a3 = self.F("a = 1/3", fs, VERT_OK).move_to(P(0, -0.8)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a3, scale=1.2), run_time=0.35)
        self.au_mot("pas 3")
        faux = self.F("a = 3", 36, ROUGE_ERREUR).next_to(a3, RIGHT, buff=0.6)
        barre = Line(faux.get_left() + LEFT * 0.05, faux.get_right() + RIGHT * 0.05, color=ROUGE_ERREUR, stroke_width=5)
        self.play(FadeIn(faux), run_time=0.25)
        self.play(Create(barre), run_time=0.3)
        self.au_mot("0, on fait")
        b1 = self.F("y′ + 4y = 0", fs).move_to(P(0, 1.1)).align_to(P(x2, 0), LEFT)
        self.play(FadeIn(b1, shift=RIGHT * 0.1), run_time=0.35)
        fl = self.t("4y passe de l'autre côté", 28, AMBRE).next_to(b1, DOWN, buff=0.15).align_to(b1, LEFT)
        self.play(FadeIn(fl, shift=DOWN * 0.1), run_time=0.3)
        self.au_mot("égale moins 4 y")
        b2 = self.F("y′ = −4y", fs).move_to(P(0, -0.25)).align_to(P(x2, 0), LEFT)
        self.play(FadeIn(b2, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("donc a égale moins 4")
        b3 = self.F("a = −4", fs, VERT_OK).move_to(P(0, -1.2)).align_to(P(x2, 0), LEFT)
        self.play(FadeIn(b3, scale=1.2), run_time=0.35)
        self.insister(b3)
        self.attendre_voix(marge=0.6)

    # ── 09b : la correction du défi ────────────────────────────────────────

    def ecran_correction(self):
        self.nouvel_ecran("09b-correction")
        g = Graphe((0, 5.0), (0, 4.8), (-6.0, -2.9), (-1.2, 2.5))
        ax = self.sans_audit(g.axes())
        self.au_mot("Correction")
        tit = self.col(self.t("Correction", 42, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), run_time=0.5)
        fs = 38
        self.au_mot("0,5 : les")
        l1 = self.col(self.F("a = −0,5", fs, AMBRE), 2.45, xl=0.1)
        self.play(FadeIn(l1, scale=1.2), run_time=0.3)
        self.au_mot("les solutions sont")
        l2 = self.col(self.F("y(x) = C e^{−0,5x}", fs), 1.8, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0 vaut 1")
        l3 = self.col(self.F("y(0) = C × e^{0} = C", fs), 1.1, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("4 : C")
        g4 = self.sans_audit(VGroup(Line(g.G(0, 4) + LEFT * 0.08, g.G(0, 4) + RIGHT * 0.08, stroke_width=2),
                                    self.t("4", 24, GREY_A).next_to(g.G(0, 4), LEFT, buff=0.12)))
        self.play(FadeIn(g4), FadeIn(Dot(g.G(0, 4), radius=0.09, color=AMBRE)), run_time=0.35)
        self.au_mot("C égale 4")
        l4 = self.col(self.F("C = 4", 44, VERT_OK), 0.4, xl=0.1)
        self.play(FadeIn(l4, scale=1.3), run_time=0.35)
        self.au_mot("La solution est")
        l5 = self.col(self.F("y(x) = 4 e^{−0,5x}", 46, VERT_OK), -0.4, xl=0.1)
        c = g.courbe(lambda x: 4 * math.exp(-0.5 * x), 0, 5.0, BLEU_CALCUL, 6)
        self.play(FadeIn(l5, shift=UP * 0.1), Create(c), run_time=0.8)
        self.encadrer(l5)
        self.au_mot("Elle décroît")
        l6 = self.col(self.t("Elle décroît, car a < 0.", 34, GREY_A), -1.3, xl=0.1)
        self.play(FadeIn(l6, shift=UP * 0.1), Indicate(c, color=AMBRE, scale_factor=1.03), run_time=0.6)
        self.attendre_voix(marge=0.6)
