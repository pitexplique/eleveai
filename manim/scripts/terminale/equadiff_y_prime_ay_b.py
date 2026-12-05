# equadiff_y_prime_ay_b.py
# EleveAI — Maths Tle spé — paysage E3 « Résoudre y′ = ay + b » (16:9), ceinture VERTE.
# Micro du coach : equadiff_y_prime_ay_b (notion equation_differentielle). Centre : sport.
# Voix : manim/voix/terminale-equadiff-y-prime-ay-b.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md. Socle : exp_commun.py (série exp).
# Modèle : equadiff_y_prime_ay.py (E2).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (verte) ;
#   · 01-situation : Hugo, moniteur de parachutisme ; poids, freinage de l'air, jauge de vitesse ;
#   · 02-idee      : v′ = −0,2 v + 10 ; ce qui accélère, ce qui freine ; a = −0,2, b = 10 ;
#   · 03-theoreme  : y = C e^{ax} − b/a ; −b/a, la solution constante (vérifiée) ;
#   · 04/04b       : y′ = 2y − 6 → constante 3 (B) ;
#   · 05-appliquer : Hugo : −b/a = 50, C = −50, v(t) = 50 − 50 e^{−0,2t} ;
#   · 06-piege     : y′ = −y + 2x + 3 : b dépend de x, −b/a n'a plus de sens ;
#   · 07/07b       : y′ = −3y + 12 → la droite y = 4 (A) ;
#   · 08-rediger   : les trois lignes du bac ;
#   · 09/09b       : limite 50 m/s = 180 km/h ; v(5) ≈ 31,6 m/s ;
#   · 10-finale    : ce que tu as appris ; 11-abonne : la fin du 26/11.
# Code couleur : bleu = la vitesse v, ambre = a et b, vert = la solution constante, rouge = le piège.
#
# ⚠️ « a ≠ 0 », « a < 0 », « (…)′ = 0 » : la voix dit « nul », « négatif », « est nulle » :
#   le 0 est DIT en mots ; ces lignes-là sont marquées sans_audit (le 0 n'y est pas un nombre lu).
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_y_prime_ay_b.py EquadiffYPrimeAyBTerminale -o eleveai-maths-terminale-equadiff-y-prime-ay-b --media_dir manim/scripts/terminale/media-equadiff-y-prime-ay-b

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
A_H, B_H = -0.2, 10                       # Hugo : v′ = −0,2 v + 10
VLIM = -B_H / A_H
assert abs(VLIM - 50) < 1e-12             # −10/(−0,2) = 50
C_H = 0 - VLIM
assert C_H == -50                         # v(0) = C + 50 = 0
assert abs(-(-6) / 2 - 3) < 1e-12 and 2 * 3 - 6 == 0          # 04 : y′ = 2y − 6
assert abs(-12 / -3 - 4) < 1e-12 and -3 * 4 + 12 == 0         # 07 : y′ = −3y + 12
assert round(50 * 3.6) == 180                                  # 50 m/s = 180 km/h
assert round(50 - 50 * math.exp(-0.2 * 5), 1) == 31.6          # v(5) = 50 − 50 e^{−1}
for _C in (2.0, 1.0, -1.0, -2.0):                              # 03 : (C e^{ax} − b/a)′ = a y + b
    _a, _b = -0.5, 1.0
    _y = lambda x: _C * math.exp(_a * x) - _b / _a
    assert abs((_y(1 + 1e-6) - _y(1)) / 1e-6 - (_a * _y(1) + _b)) < 1e-4

AMBRE = JAUNE_TITRE
DERIV = ORANGE_RETENUE


def v_hugo(t):
    return VLIM + C_H * math.exp(A_H * t)


class EquadiffYPrimeAyBTerminale(ExpBase):
    fichier_marques = "equadiff_y_prime_ay_b_marques.json"
    nom_voix = "terminale-equadiff-y-prime-ay-b"
    ceinture = "verte"
    titre = "Résoudre y′ = ay + b"

    def construct(self):
        self.question_garde = [self.t("Vers quelle valeur toutes les", 38),
                               self.t("solutions se rapprochent-elles ?", 38, VERT_OK)]
        self.ecran_garde("Résoudre", ["Vers quelle", "se rapprochent"])
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_theoreme()
        self.ecran_question(
            "04",
            [self.t("Quelle est la solution constante de", 32), self.F("y′ = 2y − 6  ?", 42)],
            [[("3. B", self.F("−3", 34))], self.F("3", 34), self.F("6", 34)],
            1, ["Quelle est", "6 ? A"],
            [("6. Moins", self.F("a = 2   et   b = −6", 38, AMBRE)),
             ("3. On vérifie", self.F("−b/a = −(−6)/2 = 3", 40, VERT_OK)),
             ("0, comme", self.F("2 × 3 − 6 = 0", 38, VERT_OK)),
             ("La réponse A", self.t("A : oublie un signe moins", 32, ROUGE_ERREUR)),
             ("La réponse C", self.t("C : oublie de diviser par a", 32, ROUGE_ERREUR))],
            croix=[("La réponse A", 0), ("La réponse C", 2)])
        self.ecran_appliquer()
        self.ecran_piege()
        self._g7 = None
        self.ecran_question(
            "07",
            [self.t("Toutes les solutions de", 32), self.F("y′ = −3y + 12", 42),
             self.t("→ vers quelle droite ?", 32)],
            [[("4. B", self.F("y = 4", 34))],
             [("4. C", self.F("y = −4", 34))],
             [("12. Mets", self.F("y = 12", 34))]],
            0, ["Toutes les", "12 se", "Laquelle"],
            [("4. Et comme", self.F("−b/a = −12/(−3) = 4", 38, VERT_OK)),
             ("0 en plus", self.F("a < 0 :  C e^{−3x} → 0  en +∞", 36, AMBRE)),
             ("4. La", self.droite_7(), "trace"),
             ("La réponse B", self.t("B : erreur de signe", 32, ROUGE_ERREUR)),
             ("La réponse C", self.t("C : prend b au lieu de −b/a", 32, ROUGE_ERREUR))],
            figure=self.figure_7, croix=[("La réponse B", 1), ("La réponse C", 2)])
        fs = 34
        noir = "#0f172a"
        self.ecran_copie("08-rediger", "Au bac : trois lignes", "Au bac", [
            ("Un : on identifie", self.sans_audit(self.F("On identifie a et b, et on vérifie que a ≠ 0.", fs, noir))),
            ("Deux : on calcule", self.F("On calcule la solution constante :  −b/a.", fs, noir)),
            ("Trois : on écrit", self.F("Les solutions sont les x ↦ C e^{ax} − b/a,  C réel.", fs, noir)),
        ])
        self.ecran_defi([
            ("Vers quelle", self.t("Vers quelle vitesse tend celle de Hugo ?", 40)),
            ("0,2 t, quand", self.F("v(t) = 50 − 50 e^{−0,2t}", 48, BLEU_CALCUL)),
            ("plus l'infini", self.F("Sa limite quand t → +∞ ?", 40, AMBRE)),
            ("5 secondes", self.F("Puis v(5) ?", 40, AMBRE)),
        ], y0=2.1)
        self.ecran_correction()
        self.ecran_appris([
            ("fonctions C", self.F("y′ = ay + b  ⟺  y(x) = C e^{ax} − b/a", 40)),
            ("Moins b sur a est", self.t("−b/a : la solution constante", 38)),
            ("quand a est négatif", self.sans_audit(self.t("a < 0 : toutes les solutions s'en rapprochent", 38))),
        ])
        self.ecran_fin_2611()

    # ── 01 : Hugo saute ────────────────────────────────────────────────────

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        hugo = personne(PEAUX[1], "#1f1307", "#dc2626", s=0.95).move_to(P(-5.0, 1.6))
        self.au_mot("Voici Hugo")
        nom = self.t("Hugo", 36, JAUNE_TITRE).next_to(hugo, DOWN, buff=0.2)
        self.play(FadeIn(hugo, shift=UP * 0.2), FadeIn(nom), run_time=0.5)
        self.au_mot("moniteur de parachutisme")
        metier = VGroup(self.t("moniteur de", 24, GREY_A), self.t("parachutisme", 24, GREY_A))
        metier.arrange(DOWN, buff=0.06).next_to(nom, DOWN, buff=0.12)
        self.play(FadeIn(metier, shift=UP * 0.1), run_time=0.35)

        # le temps de la chute : s ∈ [0 ; 1,4] ; la vitesse (en part de la limite) : 1 − e^{−2,2 s}
        s = ValueTracker(0.0)

        def vit():
            return 1 - math.exp(-2.2 * s.get_value())

        # le sauteur, au centre, et ses deux forces
        c0 = P(-1.2, 0.5)
        sauteur = personne(PEAUX[1], "#1f1307", "#dc2626", s=0.8).move_to(c0)
        sac = RoundedRectangle(width=0.62, height=0.5, corner_radius=0.1, fill_color="#334155", fill_opacity=1,
                               stroke_width=0).move_to(c0 + UP * 0.05)
        sac.set_z_index(-1)
        poids = Arrow(c0 + DOWN * 0.75, c0 + DOWN * 2.55, buff=0, color=ROUGE_ERREUR, stroke_width=8,
                      max_tip_length_to_length_ratio=0.18)
        l_poids = self.t("poids", 28, ROUGE_ERREUR).next_to(poids, RIGHT, buff=0.15)

        def fleche_air():
            L = 0.25 + 1.55 * vit()
            return Arrow(c0 + UP * 1.0, c0 + UP * (1.0 + L), buff=0, color=BLEU_CALCUL, stroke_width=8,
                         max_tip_length_to_length_ratio=0.25)

        air = always_redraw(fleche_air)
        l_air = self.t("freinage de l'air", 28, BLEU_CALCUL).move_to(c0 + UP * 2.2 + RIGHT * 1.8)

        def trainees():
            k = vit()
            g = VGroup()
            for dx, dy in ((-0.75, 0.35), (0.75, 0.1), (-0.6, -0.45), (0.65, -0.6)):
                p = c0 + RIGHT * dx + UP * dy
                g.add(Line(p, p + UP * (0.15 + 0.7 * k), stroke_width=3, color=GREY_B, stroke_opacity=0.3 + 0.6 * k))
            return g

        traits = always_redraw(trainees)

        # la jauge de vitesse, à droite (sans nombre : on la LIT)
        bas_j, haut_j, xj = -2.6, 2.2, 3.4
        cadre = RoundedRectangle(width=0.8, height=haut_j - bas_j + 0.1, corner_radius=0.12, stroke_color=GREY_B,
                                 stroke_width=3).move_to(P(xj, (bas_j + haut_j) / 2))
        l_vit = self.t("vitesse", 30, GREY_A).next_to(cadre, UP, buff=0.15)
        lim_y = bas_j + (haut_j - bas_j) * 0.92

        def remplissage():
            h = max(0.02, (lim_y - bas_j) * vit())
            return Rectangle(width=0.62, height=h, fill_color=BLEU_CALCUL, fill_opacity=1, stroke_width=0) \
                .move_to(P(xj, bas_j + h / 2))

        barre = always_redraw(remplissage)

        self.au_mot("Quand il saute")
        self.play(FadeIn(sauteur, shift=DOWN * 0.3), FadeIn(sac), FadeIn(cadre), FadeIn(l_vit),
                  FadeIn(barre), FadeIn(traits), run_time=0.5)
        self.au_mot("il accélère")
        self.play(GrowArrow(poids), FadeIn(l_poids), s.animate.set_value(0.2), run_time=0.8, rate_func=linear)
        self.add(air)
        self.au_mot("Mais plus il va vite")
        self.play(s.animate.set_value(0.5), run_time=min(1.2, self.jusqua("l'air le freine")), rate_func=linear)
        self.au_mot("l'air le freine")
        self.play(FadeIn(l_air, shift=DOWN * 0.1), s.animate.set_value(0.65), run_time=0.6, rate_func=linear)
        self.au_mot("Au bout d'un moment")
        self.play(s.animate.set_value(1.1), run_time=min(1.5, self.jusqua("ne monte presque plus")), rate_func=linear)
        self.au_mot("ne monte presque plus")
        self.play(s.animate.set_value(1.4), run_time=1.0, rate_func=linear)
        self.au_mot("Hugo veut savoir")
        tir = DashedLine(P(xj - 0.7, lim_y), P(xj + 0.7, lim_y), color=VERT_OK, stroke_width=4, dash_length=0.12)
        q = self.t("vitesse limite ?", 30, VERT_OK).next_to(tir, LEFT, buff=0.2)
        self.play(Create(tir), FadeIn(q, shift=RIGHT * 0.1), run_time=0.5)
        self.insister(q)
        self.attendre_voix(marge=0.6)
        air.clear_updaters()
        barre.clear_updaters()
        traits.clear_updaters()

    # ── 02 : le modèle ─────────────────────────────────────────────────────

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        g = Graphe((0, 25), (0, 62), (-6.0, -2.9), (-1.2, 2.6))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (s)", 24, GREY_A).next_to(g.G(25, 0), DOWN, buff=0.12).align_to(g.G(25, 0), RIGHT)
        lv = self.t("v (m/s)", 24, GREY_A).next_to(g.G(0, 62), RIGHT, buff=0.15)
        c = g.courbe(v_hugo, 0, 25, BLEU_CALCUL, 6)
        self.au_mot("Le modèle")
        tit = self.col(self.t("Le modèle", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(lv), run_time=0.5)
        self.au_mot("10. v est")
        f = self.col(self.F("v′ = −0,2 v + 10", 48, BLEU_CALCUL), 2.4, xl=0.1)
        colorer(f, "v′", DERIV)
        self.play(FadeIn(f, scale=1.2), Create(c), run_time=0.7)
        self.au_mot("v est la vitesse")
        l1 = self.col(self.t("v : la vitesse (m/s)", 30, BLEU_CALCUL), 1.0, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("et t le temps")
        l2 = self.col(self.t("t : le temps (s)", 30, GREY_A), 0.45, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)

        def souligner(motif, couleur, mot):
            i = f._base.find(motif)
            gl = f[0][i:i + len(motif)]
            tr = Line(gl.get_corner(DL) + DOWN * 0.12, gl.get_corner(DR) + DOWN * 0.12, color=couleur, stroke_width=5)
            lb = self.t(mot, 26, couleur).next_to(tr, DOWN, buff=0.1)
            return tr, lb

        tr1, lb1 = souligner("+ 10", VERT_OK, "accélère")
        tr2, lb2 = souligner("−0,2 v", ROUGE_ERREUR, "freine")
        self.au_mot("Le 10 fait")
        self.play(Create(tr1), FadeIn(lb1, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("0,2 v freine")
        self.play(Create(tr2), FadeIn(lb2, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("C'est une équation")
        l3 = self.col(self.F("de la forme  y′ = ay + b", 36), -0.4, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,2 et b")
        la = self.col(self.F("a = −0,2", 42, AMBRE), -1.2, xl=0.1)
        self.play(FadeIn(la, scale=1.2), run_time=0.3)
        self.au_mot("10.", 2)
        lb = self.F("b = 10", 42, AMBRE).next_to(la, RIGHT, buff=0.9)
        self.play(FadeIn(lb, scale=1.2), run_time=0.3)
        self.encadrer(VGroup(la, lb), AMBRE)
        self.attendre_voix(marge=0.6)

    # ── 03 : le théorème ───────────────────────────────────────────────────

    def ecran_theoreme(self):
        self.nouvel_ecran("03-theoreme")
        tit = self.titre_ecran("Le théorème", "Le théorème")
        g = Graphe((0, 4.5), (-0.5, 4.5), (-6.2, -3.1), (-1.9, 2.3))
        ax = self.sans_audit(g.axes())
        self.play(Create(ax), run_time=0.4)
        self.au_mot("quand a n'est pas nul")
        cond = self.sans_audit(self.col(self.F("si a ≠ 0 :", 34, AMBRE), 2.35, xl=-1.2))
        self.play(FadeIn(cond, shift=UP * 0.1), run_time=0.35)
        self.au_mot("sont les fonctions")
        f1 = self.col(self.F("y′ = ay + b  ⟺  y(x) = C e^{ax} − b/a", 38), 1.7, xl=-1.2)
        colorer(f1, "− b/a", VERT_OK)
        if f1.get_right()[0] > BORD_X - 0.3:   # le cadre vert (buff 0,14) doit rester dans la marge
            f1.scale_to_fit_width(BORD_X - 0.3 + 1.2).align_to(P(-1.2, 0), LEFT)
        couleurs = [BLEU_CALCUL, "#60a5fa", "#93c5fd", "#f472b6"]
        courbes = VGroup(*[g.courbe(lambda x, C=C: C * math.exp(-0.5 * x) + 2, 0, 4.5, col, 4)
                           for C, col in zip([2.0, 1.0, -1.0, -2.0], couleurs)])
        self.play(FadeIn(f1, shift=RIGHT * 0.15),
                  LaggedStart(*[Create(c) for c in courbes], lag_ratio=0.25), run_time=1.0)
        self.au_mot("avec C réel")
        f2 = self.col(self.t("C : un réel quelconque", 32, AMBRE), 1.0, xl=-1.2)
        self.play(FadeIn(f2, shift=UP * 0.1), run_time=0.35)
        cad = self.encadrer(VGroup(f1, f2), VERT_OK)
        self.au_mot("la solution constante")
        cst = self.col(self.F("−b/a : la solution constante", 34, VERT_OK), 0.15, xl=-1.2)
        hor = DashedLine(g.G(0, 2), g.G(4.5, 2), color=VERT_OK, stroke_width=5, dash_length=0.12)
        lh = self.t("y = −b/a", 26, VERT_OK).next_to(g.G(0, 2), DOWN, buff=0.08).align_to(g.G(0, 2), LEFT).shift(RIGHT * 0.15)   # à droite, les courbes se rejoignent ; dessus, la 2e courbe frôle
        self.play(FadeIn(cst, shift=UP * 0.1), Create(hor), FadeIn(lh), run_time=0.6)
        self.au_mot("sa dérivée est nulle")
        v1 = self.sans_audit(self.col(self.F("sa dérivée :  (−b/a)′ = 0", 34), -0.7, xl=-1.2))
        self.play(FadeIn(v1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0 aussi")
        v2 = self.col(self.F("a × (−b/a) + b = −b + b = 0", 34, VERT_OK), -1.5, xl=-1.2)
        self.play(FadeIn(v2, shift=UP * 0.1), run_time=0.4)
        self.insister(v2)
        del tit, cad
        self.attendre_voix(marge=0.6)

    # ── 05 : Hugo, C = −50 ─────────────────────────────────────────────────

    def ecran_appliquer(self):
        self.nouvel_ecran("05-appliquer")
        g = Graphe((0, 20), (0, 62), (-5.7, -2.9), (-1.3, 2.7))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (s)", 24, GREY_A).next_to(g.G(20, 0), DOWN, buff=0.12).align_to(g.G(20, 0), RIGHT)
        lv = self.t("v (m/s)", 24, GREY_A).next_to(g.G(0, 62), RIGHT, buff=0.15)
        self.au_mot("Revenons à Hugo")
        tit = self.col(self.t("Revenons à Hugo", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(lv), run_time=0.5)
        fs = 36
        self.au_mot("10. Moins")
        l1 = self.col(self.F("a = −0,2   et   b = 10", fs, AMBRE), 2.45, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("50. Les")
        l2 = self.col(self.F("−b/a = −10/(−0,2) = 50", fs, VERT_OK), 1.8, xl=0.1)
        hor = DashedLine(g.G(0, 50), g.G(20, 50), color=VERT_OK, stroke_width=4, dash_length=0.12)
        g50 = self.sans_audit(VGroup(Line(g.G(0, 50) + LEFT * 0.08, g.G(0, 50) + RIGHT * 0.08, stroke_width=2),
                                     self.t("50", 24, VERT_OK).next_to(g.G(0, 50), LEFT, buff=0.12)))
        self.play(FadeIn(l2, shift=UP * 0.1), Create(hor), FadeIn(g50), run_time=0.5)
        self.au_mot("50. Au")
        l3 = self.col(self.F("v(t) = C e^{−0,2t} + 50", fs), 1.15, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0. Donc")
        l4 = self.col(self.F("v(0) = 0", fs), 0.5, xl=0.1)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(Dot(g.G(0, 0), radius=0.09, color=AMBRE)), run_time=0.35)
        self.au_mot("0, et C")
        l5 = self.col(self.F("C + 50 = 0", fs), -0.15, xl=0.1)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.au_mot("50. Donc v")
        l6 = self.col(self.F("C = −50", 42, VERT_OK), -0.85, xl=0.1)
        self.play(FadeIn(l6, scale=1.3), run_time=0.35)
        self.au_mot("0,2 t.")
        l7 = self.col(self.F("v(t) = 50 − 50 e^{−0,2t}", 42, BLEU_CALCUL), -1.65, xl=0.1)
        c = g.courbe(v_hugo, 0, 20, BLEU_CALCUL, 6)
        self.play(FadeIn(l7, shift=UP * 0.1), Create(c), run_time=0.9)
        self.encadrer(l7)
        self.attendre_voix(marge=0.6)

    # ── 06 : le piège : b doit être une constante ──────────────────────────

    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        tit = self.titre_ecran("Voilà le piège !", "Voilà le piège", ROUGE_ERREUR)
        self.au_mot("La formule")
        regle = self.t("La formule ne marche que si b est une constante.", 34, AMBRE).next_to(tit, DOWN, buff=0.35)
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        self.au_mot("3, le second")
        f = self.F("y′ = −y + 2x + 3", 54).move_to(P(-0.6, 0.85))
        self.play(FadeIn(f, scale=1.2), run_time=0.4)
        self.au_mot("dépend de x")
        i = f._base.find("2x + 3")
        gl = f[0][i:i + 6]
        rond = SurroundingRectangle(gl, color=ROUGE_ERREUR, buff=0.12, stroke_width=4, corner_radius=0.15)
        dep = self.t("dépend de x !", 34, ROUGE_ERREUR).next_to(rond, DOWN, buff=0.2)
        self.play(Create(rond), FadeIn(dep, shift=DOWN * 0.1), run_time=0.5)
        self.au_mot("il n'y a pas")
        l1 = self.t("pas de solution constante", 36).move_to(P(-0.6, -0.85))
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("n'a plus de sens")
        ba = self.F("−b/a", 44, ROUGE_ERREUR).next_to(l1, DOWN, buff=0.35)
        barre = Line(ba.get_corner(DL) + LEFT * 0.1, ba.get_corner(UR) + RIGHT * 0.1, color=ROUGE_ERREUR, stroke_width=6)
        self.play(FadeIn(ba), run_time=0.25)
        self.play(Create(barre), run_time=0.3)
        self.au_mot("On cherche alors")
        l2 = self.t("→ on cherche une solution particulière", 36, VERT_OK).next_to(ba, DOWN, buff=0.4)
        l2.set_x(-0.6)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 07 : la figure (courbes sans la droite) et la droite y = 4 ────────

    def _graphe_7(self):
        if self._g7 is None:
            self._g7 = Graphe((0, 1.6), (0, 8.2), (-6.2, 0.15), (0.9, 2.95))
        return self._g7

    def figure_7(self):
        g = self._graphe_7()
        ax = self.sans_audit(g.axes())
        couleurs = [BLEU_CALCUL, "#60a5fa", "#93c5fd", "#f472b6"]
        cs = VGroup(*[g.courbe(lambda x, C=C: C * math.exp(-3 * x) + 4, 0, 1.6, col, 4)
                      for C, col in zip([4.0, 2.0, -2.0, -3.6], couleurs)])
        self.play(Create(ax), LaggedStart(*[Create(c) for c in cs], lag_ratio=0.2), run_time=0.9)
        return 0.15

    def droite_7(self):
        g = self._graphe_7()
        d = DashedLine(g.G(0, 4), g.G(1.6, 4), color=VERT_OK, stroke_width=6, dash_length=0.12)
        lb = self.F("y = 4", 30, VERT_OK).next_to(g.G(1.6, 4), UP, buff=0.12).align_to(g.G(1.6, 4), RIGHT)
        grp = VGroup(d, lb)
        grp._fixe = True
        return grp

    # ── 09b : la correction du défi ────────────────────────────────────────

    def ecran_correction(self):
        self.nouvel_ecran("09b-correction")
        g = Graphe((0, 25), (0, 62), (-6.0, -2.9), (-1.2, 2.5))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (s)", 24, GREY_A).next_to(g.G(25, 0), DOWN, buff=0.12).align_to(g.G(25, 0), RIGHT)
        c = g.courbe(v_hugo, 0, 25, BLEU_CALCUL, 6)
        self.au_mot("Correction")
        tit = self.col(self.t("Correction", 42, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), Create(c), run_time=0.8)
        fs = 36
        self.au_mot("0, donc v")
        l1 = self.col(self.F("e^{−0,2t} → 0", fs, AMBRE), 2.45, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("50 mètres")
        l2 = self.col(self.F("v(t) → 50 m/s", 42, VERT_OK), 1.75, xl=0.1)
        hor = DashedLine(g.G(0, 50), g.G(25, 50), color=VERT_OK, stroke_width=4, dash_length=0.12)
        g50 = self.sans_audit(VGroup(Line(g.G(0, 50) + LEFT * 0.08, g.G(0, 50) + RIGHT * 0.08, stroke_width=2),
                                     self.t("50", 24, VERT_OK).next_to(g.G(0, 50), LEFT, buff=0.12)))
        self.play(FadeIn(l2, scale=1.2), Create(hor), FadeIn(g50), run_time=0.5)
        self.au_mot("C'est la solution constante")
        l3 = self.col(self.t("c'est la solution constante", 32, GREY_A), 1.15, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("180 kilomètres")
        l4 = self.col(self.t("vitesse limite : 180 km/h", 36, VERT_OK), 0.5, xl=0.1)
        self.play(FadeIn(l4, scale=1.2), Indicate(hor, color=VERT_OK), run_time=0.5)
        self.au_mot("1 : environ")
        l5 = self.col(self.F("v(5) = 50 − 50 e^{−1}", fs), -0.3, xl=0.1)
        g5 = g.graduation(5, "5")
        y5 = v_hugo(5)
        pt = Dot(g.G(5, y5), radius=0.1, color=AMBRE)
        tir = DashedLine(g.G(5, 0), g.G(5, y5), color=AMBRE, stroke_width=3, dash_length=0.1)
        self.play(FadeIn(l5, shift=UP * 0.1), FadeIn(g5), Create(tir), FadeIn(pt, scale=1.5), run_time=0.5)
        self.au_mot("31,6 mètres")
        l6 = self.col(self.t("≈ 31,6 m/s", 42, VERT_OK), -1.1, xl=0.1)
        lab = self.t("≈ 31,6", 26, AMBRE).next_to(pt, RIGHT, buff=0.15)
        self.play(FadeIn(l6, scale=1.2), FadeIn(lab), run_time=0.4)
        self.insister(l6)
        self.attendre_voix(marge=0.6)
