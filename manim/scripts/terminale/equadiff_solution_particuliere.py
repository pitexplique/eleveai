# equadiff_solution_particuliere.py
# EleveAI — Maths Tle spé — paysage E4 « Vérifier une solution particulière » (16:9), ceinture BLEUE.
# Micro du coach : equadiff_solution_particuliere (notion equation_differentielle). Centre : nature-ecologie.
# Voix : manim/voix/terminale-equadiff-solution-particuliere.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md. Socle : exp_commun.py (série exp).
# Modèles : equadiff_y_prime_ay.py (E2), equadiff_y_prime_ay_b.py (E3).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (bleue) ;
#   · 01-situation : Théo, biologiste ; l'étang, le tuyau dont le débit faiblit, les particules ;
#   · 02-idee      : q′ = −q + 10 e^{−t} ; −q nettoie, 10 e^{−t} arrive ; −b/a barré ;
#   · 03-theoreme  : g solution particulière ⟹ y = g + C e^{ax}, C réel ;
#   · 04/04b       : f(x) = −3 solution de y′ = 2y + 6 ? → oui (A) ;
#   · 05-appliquer : g(t) = 10t e^{−t} : on dérive, g′ = −g + 10 e^{−t} ; q = g + C e^{−t} ;
#   · 06-piege     : + C barré, C × g barré, + C e^{−t} juste ; a = −1 ;
#   · 07/07b       : g(x) = x, y′ = −y + x + 1 → C e^{−x} + x (C) ;
#   · 08-rediger   : les trois lignes du bac ;
#   · 09/09b       : g(x) = 2x + 1, y′ = −y + 2x + 3 → y = 2x + 1 + C e^{−x} ;
#   · 10-finale    : ce que tu as appris ; 11-abonne : la fin du 26/11.
# Code couleur : bleu = la solution particulière g, ambre = C e^{ax}, vert = toutes les solutions,
#   rouge = le piège.
#
# ⚠️ Lignes sans_audit (le nombre n'y est pas un nombre DIT dans ce clip) :
#   · 04b « f′(x) = 0 » : la voix dit « est nulle » ;
#   · 06 « 10t e^{−t} + C », « C × 10t e^{−t} », « 10t e^{−t} + C e^{−t} » : le 10 est dit en 05,
#     pas en 06 (colonne écran du script) ;
#   · 01 : le jour, les particules ; aucun nombre.
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_solution_particuliere.py EquadiffSolutionParticuliereTerminale -o eleveai-maths-terminale-equadiff-solution-particuliere --media_dir manim/scripts/terminale/media-equadiff-solution-particuliere

import math
import random
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────


def g_theo(t):
    return 10 * t * math.exp(-t)


def _d(f, x, h=1e-6):
    return (f(x + h) - f(x - h)) / (2 * h)


for _t in (0.0, 0.5, 1.0, 2.0, 4.0):     # 05 : g = 10t e^{−t} vérifie g′ = −g + 10 e^{−t}
    assert abs(_d(g_theo, _t) - (10 * math.exp(-_t) - 10 * _t * math.exp(-_t))) < 1e-6
    assert abs(_d(g_theo, _t) - (-g_theo(_t) + 10 * math.exp(-_t))) < 1e-6
assert 2 * (-3) + 6 == 0                 # 04 : −3 solution de y′ = 2y + 6 (sa dérivée est nulle)
for _x in (-2.0, 0.0, 1.5, 3.0):
    assert abs(_d(lambda x: x, _x) - (-_x + _x + 1)) < 1e-6                     # 07 : g = x
    assert abs(_d(lambda x: 2 * x + 1, _x) - (-(2 * _x + 1) + 2 * _x + 3)) < 1e-6   # 09 : g = 2x + 1
    for _C in (-3.0, 1.0, 3.0):                                                 # 09b : g + C e^{−x}
        _y = lambda x, C=_C: 2 * x + 1 + C * math.exp(-x)
        assert abs(_d(_y, _x) - (-_y(_x) + 2 * _x + 3)) < 1e-5
assert abs(_d(g_theo, 1.0)) < 1e-6 and abs(g_theo(1.0) - 10 / math.e) < 1e-12   # max en t = 1 : 10/e
assert max(g_theo(t) for t in np.linspace(0, 8, 2001)) <= 10 / math.e + 1e-12
assert round(10 / math.e, 2) == 3.68

AMBRE = JAUNE_TITRE
DERIV = ORANGE_RETENUE
G_BLEU = BLEU_CALCUL
NETTOIE = "#2dd4bf"
POLLUANT = "#a16207"


class EquadiffSolutionParticuliereTerminale(ExpBase):
    fichier_marques = "equadiff_solution_particuliere_marques.json"
    nom_voix = "terminale-equadiff-solution-particuliere"
    ceinture = "bleue"
    titre = "Vérifier une solution particulière"
    LARG_CARTES = 5.1          # « seulement en 0 » tient à 30, comme « oui » et « non »

    def q_tete(self, question, choix):
        """Celle d'exp_commun, avec des cartes plus larges calées sur le bord droit utile
        (le même corps de texte sur les trois cartes) ; elles restent au-dessus de Ti-Margo."""
        tete = VGroup(pastille_pause(0.38), self.t("Question !", 38, ORANGE_RETENUE)).arrange(RIGHT, buff=0.22)
        self.col(tete, 3.15)
        rebours = CompteARebours(5, r=0.34, fs=32).next_to(tete, RIGHT, buff=0.35)
        if rebours.get_right()[0] > BORD_X:
            rebours.shift(LEFT * (rebours.get_right()[0] - BORD_X))
        q = VGroup(*[x if isinstance(x, Mobject) else self.t(x, 32) for x in question])
        for x in q:
            if x.width > BORD_X - XL:
                x.scale_to_fit_width(BORD_X - XL)
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(q, 0)
        q.align_to(P(0, tete.get_bottom()[1] - 0.25), UP)
        cartes = VGroup(*[self.carte_choix(l, c, largeur=self.LARG_CARTES) for l, c in zip("ABC", choix)])
        cartes.arrange(DOWN, buff=0.16).align_to(P(BORD_X - 0.3, 0), RIGHT)   # la bonne grandit de 12 %
        cartes.align_to(P(0, q.get_bottom()[1] - 0.3), UP)
        assert cartes.get_bottom()[1] > -2.15, f"les cartes descendent sur Ti-Margo ({cartes.get_bottom()[1]:.2f})"
        pause = self.col(self.t("Mets pause, et choisis !", 32, ORANGE_RETENUE), cartes.get_bottom()[1] - 0.45)
        if pause.width < 3.5:  # rétrécie à cause de Ti-Margo : deux lignes
            pause = VGroup(self.t("Mets pause,", 32, ORANGE_RETENUE), self.t("et choisis !", 32, ORANGE_RETENUE))
            pause.arrange(DOWN, aligned_edge=LEFT, buff=0.08)
            pause.move_to(P(0, cartes.get_bottom()[1] - 0.2), aligned_edge=UP).align_to(P(XL, 0), LEFT)
        return tete, q, cartes, pause, rebours

    def construct(self):
        self.question_garde = [self.t("Une seule solution suffit-elle", 38),
                               self.t("pour les trouver toutes ?", 38, VERT_OK)]
        self.ecran_garde("Vérifier", ["Une seule", "pour les trouver"])
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_theoreme()
        self.ecran_question(
            "04",
            [self.F("f(x) = −3", 42), self.t("est-elle solution de", 32), self.F("y′ = 2y + 6  ?", 42)],
            [self.t("oui", 30), self.t("non", 30), [("seulement", self.t("seulement en", 30)), ("0. Mets", self.F("0", 30))]],
            0, ["3 est-elle", "est-elle", "6 ? A"],
            [("est nulle", self.sans_audit(self.F("f′(x) = 0", 40))),
             ("0 aussi", self.F("2 × (−3) + 6 = 0  ✓", 40, VERT_OK)),
             ("égal pour tout x", self.t("égal pour tout x", 34, VERT_OK)),
             ("La réponse B", self.t("B : oublie de calculer", 32, ROUGE_ERREUR)),
             ("La réponse C", self.t("C : rien ne dépend de x", 32, ROUGE_ERREUR))],
            croix=[("La réponse B", 1), ("La réponse C", 2)])
        self.ecran_appliquer()
        self.ecran_piege()
        self.ecran_question(
            "07",
            [self.F("g(x) = x, solution de", 32), self.F("y′ = −y + x + 1", 40),
             self.t("Quelles solutions ?", 32, AMBRE)],
            [self.F("x + C", 34),
             [("C fois", self.F("C", 34)), ("e puissance x", self.F("e^{x}", 34)), ("plus x. C", self.F("+ x", 34))],
             [("C fois", self.F("C", 34)), ("e puissance moins x", self.F("e^{−x}", 34)),
              ("plus x. Mets", self.F("+ x", 34))]],
            2, ["solution particulière", "1. Quelles", "Quelles sont"],
            [("1, et moins", self.F("g′(x) = 1", 40)),
             ("1. Ici", self.F("−x + x + 1 = 1  ✓", 40, VERT_OK)),
             ("1 : on ajoute", self.F("a = −1", 40, AMBRE)),
             ("C e puissance moins x", self.F("on ajoute  C e^{−x}", 38, AMBRE)),
             ("La réponse A", self.t("A : une simple constante", 32, ROUGE_ERREUR)),
             ("La réponse B", self.t("B : erreur de signe pour a", 32, ROUGE_ERREUR))],
            croix=[("La réponse A", 0), ("La réponse B", 1)])
        fs = 34
        noir = "#0f172a"
        self.ecran_copie("08-rediger", "Au bac : trois lignes", "Au bac", [
            ("Un : on calcule", self.F("On calcule g′(x).", fs, noir)),
            ("Deux : on montre", self.F("On montre que g′(x) = a g(x) + f(x), pour tout x.", fs, noir)),
            ("Trois : on conclut", self.F("Les solutions sont les x ↦ g(x) + C e^{ax},  C réel.", fs, noir)),
        ])
        self.ecran_defi([
            ("1 est solution", self.F("Montre que  g(x) = 2x + 1", 46, G_BLEU)),
            ("3. Puis", self.F("est solution de  y′ = −y + 2x + 3.", 42)),
            ("Puis donne", self.t("Puis donne toutes les solutions.", 40, AMBRE)),
        ], y0=2.0)
        self.ecran_correction()
        self.ecran_appris([
            ("on dérive et on remplace", "Vérifier une solution :\non dérive et on remplace"),
            ("Une solution particulière", VGroup(self.t("une solution particulière g suffit :", 38),
                                                 self.F("y = g + C e^{ax}", 38)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)),
            ("Et on ajoute", VGroup(self.F("on ajoute C e^{ax},", 38),
                                    self.t("jamais une simple constante", 38)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)),
        ])
        self.ecran_fin_2611()

    # ── 01 : Théo et l'étang ───────────────────────────────────────────────

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        theo = personne(PEAUX[0], "#1f1307", "#15803d", s=0.95).move_to(P(-5.0, 1.6))
        self.au_mot("Voici Théo")
        nom = self.t("Théo", 36, JAUNE_TITRE).next_to(theo, DOWN, buff=0.2)
        self.play(FadeIn(theo, shift=UP * 0.2), FadeIn(nom), run_time=0.5)
        self.au_mot("Il est biologiste")
        metier = self.t("biologiste", 24, GREY_A).next_to(nom, DOWN, buff=0.12)
        self.play(FadeIn(metier, shift=UP * 0.1), run_time=0.35)
        etang = Ellipse(width=6.6, height=2.6, fill_color="#1d4ed8", fill_opacity=0.55, stroke_color="#60a5fa",
                        stroke_width=3).move_to(P(1.0, -1.45))
        tuyau = Rectangle(width=3.0, height=0.32, fill_color=GREY_D, fill_opacity=1, stroke_color=GREY_B,
                          stroke_width=2).move_to(P(0.2, 1.9))
        jet = Line(P(1.55, 1.74), P(1.55, -0.45), stroke_color=POLLUANT, stroke_width=16)
        jet.set_z_index(-1)
        rnd = random.Random(7)
        parts = VGroup()
        while len(parts) < 16:
            x, y = rnd.uniform(-1.9, 3.9), rnd.uniform(-2.5, -0.4)
            if ((x - 1.0) / 3.0) ** 2 + ((y + 1.45) / 1.15) ** 2 < 1:
                parts.add(Dot(P(x, y), radius=0.07, color="#d97706"))
        self.au_mot("Un polluant arrive")
        self.play(FadeIn(etang), FadeIn(tuyau, shift=RIGHT * 0.2), Create(jet), run_time=0.6)
        self.play(LaggedStart(*[FadeIn(p, scale=1.5) for p in parts], lag_ratio=0.08), run_time=0.8)
        self.au_mot("de moins en moins vite")
        moins = self.t("arrive de moins en moins vite", 24, DERIV).next_to(tuyau, UP, buff=0.18)
        self.play(FadeIn(moins, shift=UP * 0.1), jet.animate.set_stroke(width=4), run_time=1.0)
        self.au_mot("pendant que l'eau")
        nettoie = self.t("l'eau s'en débarrasse peu à peu", 26, NETTOIE).move_to(P(1.0, -3.15))
        self.play(FadeIn(nettoie, shift=UP * 0.1),
                  LaggedStart(*[p.animate.set_opacity(0.45) for p in parts[:8]], lag_ratio=0.1), run_time=0.8)
        self.au_mot("peu à peu")
        self.play(LaggedStart(*[FadeOut(p) for p in parts[:8]], lag_ratio=0.1),
                  LaggedStart(*[p.animate.set_opacity(0.5) for p in parts[8:]], lag_ratio=0.1), run_time=1.0)
        self.au_mot("jour après jour")
        q = self.t("Quelle quantité de polluant, jour après jour ?", 32, JAUNE_TITRE).move_to(P(0.3, 3.3))
        self.play(FadeIn(q, shift=DOWN * 0.1), run_time=0.4)
        self.insister(q, 1.08)
        self.attendre_voix(marge=0.6)

    # ── 02 : le modèle ─────────────────────────────────────────────────────

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        self.au_mot("Le modèle")
        tit = self.t("Le modèle", 42, JAUNE_TITRE).move_to(P(-0.4, 3.3))
        self.play(FadeIn(tit, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("10 e puissance moins t. q est")
        f = self.F("q′ = −q + 10 e^{−t}", 58).move_to(P(-0.4, 2.15))
        self.play(FadeIn(f, scale=1.2), run_time=0.45)
        self.au_mot("q est la quantité")
        l1 = self.t("q : la quantité de polluant (kg)", 30, GREY_A).move_to(P(0, 0.0)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("et t le temps")
        l2 = self.t("t : le temps (jours)", 30, GREY_A).move_to(P(0, -0.6)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)

        def souligner(motif, couleur, mot, avec_exp=False):
            i = f._base.find(motif)
            gl = VGroup(f[0][i:i + len(motif)])
            if avec_exp:
                gl.add(f[1][0])
            yb = f[0].get_bottom()[1] - 0.12
            tr = Line(P(gl.get_left()[0], yb), P(gl.get_right()[0], yb), color=couleur, stroke_width=5)
            lb = self.t(mot, 28, couleur).next_to(tr, DOWN, buff=0.12)
            lb.align_to(tr, LEFT if avec_exp else RIGHT)   # « nettoie » vers la gauche, « arrive » vers la droite
            return tr, lb

        tr1, lb1 = souligner("−q", NETTOIE, "l'étang nettoie")
        tr2, lb2 = souligner("10 e", DERIV, "le polluant arrive", avec_exp=True)
        assert lb2.get_left()[0] - lb1.get_right()[0] >= 0.3, "02 : les étiquettes se touchent"
        self.au_mot("Le moins q")
        self.play(Create(tr1), FadeIn(lb1, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("10 e puissance moins t, c'est")
        self.play(Create(tr2), FadeIn(lb2, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("Ce n'est pas une constante")
        pc = self.t("pas une constante !", 30, ROUGE_ERREUR).next_to(lb2, DOWN, buff=0.2)
        self.play(FadeIn(pc, scale=1.2), run_time=0.35)
        self.au_mot("la formule de")
        ff = self.F("y′ = ay + b   →   y = C e^{ax} − b/a", 36, GREY_A).move_to(P(-0.6, -1.85))
        self.play(FadeIn(ff, shift=UP * 0.1), run_time=0.4)
        self.au_mot("ne marche pas")
        barre = Line(ff.get_corner(DL) + LEFT * 0.1, ff.get_corner(UR) + RIGHT * 0.1, color=ROUGE_ERREUR,
                     stroke_width=6)
        nm = self.t("ne marche pas ici !", 30, ROUGE_ERREUR).next_to(ff, DOWN, buff=0.3)
        self.play(Create(barre), FadeIn(nm, shift=UP * 0.1), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 03 : le théorème ───────────────────────────────────────────────────

    def ecran_theoreme(self):
        self.nouvel_ecran("03-theoreme")
        self.titre_ecran("Le théorème", "Le théorème")
        self.au_mot("Si g est")
        f1 = self.F("si g est une solution particulière de  y′ = ay + f", 38).move_to(P(-0.4, 1.9))
        colorer(f1, "g", G_BLEU)
        self.play(FadeIn(f1, shift=RIGHT * 0.15), run_time=0.45)
        self.au_mot("alors toutes")
        a1 = self.t("alors toutes les solutions :", 36)
        a2 = self.F("y = g + C e^{ax}", 50, c_exp=AMBRE)
        colorer(a2, "g", G_BLEU)
        colorer(a2, "C e", AMBRE)
        ligne = VGroup(a1, a2).arrange(RIGHT, buff=0.35).move_to(P(-0.4, 0.75))
        self.play(FadeIn(a1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("g plus C fois")
        self.play(FadeIn(a2, scale=1.2), run_time=0.4)
        self.au_mot("avec C réel")
        cr = self.t("C réel", 34, AMBRE).next_to(ligne, DOWN, buff=0.25).align_to(a2, LEFT)
        self.play(FadeIn(cr, shift=UP * 0.1), run_time=0.3)
        self.encadrer(VGroup(f1, ligne, cr), VERT_OK)
        self.au_mot("Il suffit donc")
        s1 = self.t("→ il suffit d'en trouver UNE seule", 36, G_BLEU).move_to(P(-0.4, -1.15))
        self.play(FadeIn(s1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("et d'y ajouter")
        s2 = self.F("→ et d'y ajouter les solutions de  y′ = ay", 36, AMBRE).move_to(P(-0.4, -1.85))
        self.play(FadeIn(s2, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 05 : Théo, g(t) = 10t e^{−t} ───────────────────────────────────────

    def ecran_appliquer(self):
        self.nouvel_ecran("05-appliquer")
        g = Graphe((0, 6.0), (0, 4.5), (-5.9, -2.9), (-1.2, 2.5))
        ax = self.sans_audit(g.axes())
        lt = self.t("t (jours)", 24, GREY_A).next_to(g.G(6.0, 0), DOWN, buff=0.12).align_to(g.G(6.0, 0), RIGHT)
        lq = self.t("q (kg)", 24, GREY_A).next_to(g.G(0, 4.5), RIGHT, buff=0.15)
        self.au_mot("Revenons à Théo")
        tit = self.col(self.t("Revenons à Théo", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(lq), run_time=0.5)
        fs = 38
        self.au_mot("10 t e puissance moins t. On")
        l1 = self.col(self.F("g(t) = 10t e^{−t}", fs, G_BLEU), 2.45, xl=0.1)
        c = g.courbe(g_theo, 0, 6.0, G_BLEU, 6)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(c), run_time=0.8)
        self.au_mot("On dérive un produit")
        l2 = self.col(self.F("on dérive un produit :  (uv)′ = u′v + uv′", 28, GREY_A), 1.85, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("10 t e puissance moins t. Soit")
        l3 = self.col(self.F("g′(t) = 10 e^{−t} − 10t e^{−t}", fs), 1.2, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.au_mot("10 e puissance moins t : g")
        l4 = self.col(self.F("= −g(t) + 10 e^{−t}  ✓", fs, VERT_OK), 0.55, xl=0.1)
        l4.align_to(P(l3[0][l3._base.find("=")].get_left()[0], 0), LEFT)   # « = » sous le « = » de g′(t)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.au_mot("g est solution")
        l5 = self.col(self.t("g est solution", 32, G_BLEU), -0.1, xl=0.1)
        self.play(FadeIn(l5, scale=1.2), run_time=0.35)
        self.au_mot("Donc toutes")
        l6 = self.col(self.t("toutes les solutions :", 32), -0.8, xl=0.1)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.35)
        self.au_mot("C e puissance moins t.")
        l7 = self.col(self.F("q(t) = 10t e^{−t} + C e^{−t}", 42, VERT_OK), -1.55, xl=0.1)
        self.play(FadeIn(l7, shift=UP * 0.1), Indicate(c, color=VERT_OK, scale_factor=1.03), run_time=0.6)
        self.insister(l7, 1.1)
        self.attendre_voix(marge=0.6)

    # ── 06 : le piège : on ajoute C e^{ax} ─────────────────────────────────

    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        tit = self.titre_ecran("Voilà le piège !", "Voilà le piège", ROUGE_ERREUR)
        self.au_mot("C e puissance a x, avec")
        regle = self.F("On ajoute C e^{ax}, avec le a de l'équation.", 36, AMBRE).next_to(tit, DOWN, buff=0.35)
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        fs = 42
        x1 = -5.6

        def barrer(m):
            return Line(m.get_corner(DL) + LEFT * 0.08, m.get_corner(UR) + RIGHT * 0.08, color=ROUGE_ERREUR,
                        stroke_width=6)

        self.au_mot("Pas une simple")
        f1 = self.sans_audit(self.F("10t e^{−t} + C", fs)).move_to(P(0, 1.2)).align_to(P(x1, 0), LEFT)
        n1 = self.t("pas une simple constante", 30, ROUGE_ERREUR).next_to(f1, RIGHT, buff=0.6)
        n1.set_x(max(n1.get_x(), 1.6))
        self.play(FadeIn(f1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("constante C")
        self.play(Create(barrer(f1)), FadeIn(n1), run_time=0.4)
        self.au_mot("Et pas")
        f2 = self.sans_audit(self.F("C × 10t e^{−t}", fs)).move_to(P(0, 0.15)).align_to(P(x1, 0), LEFT)
        n2 = self.t("pas C fois g", 30, ROUGE_ERREUR).move_to(P(0, 0.15)).align_to(n1, LEFT)
        self.play(FadeIn(f2, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("C fois g")
        self.play(Create(barrer(f2)), FadeIn(n2), run_time=0.4)
        self.au_mot("1 : on ajoute")
        a = self.F("Pour Théo :  a = −1", 40, AMBRE).move_to(P(0, -0.95)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a, scale=1.2), run_time=0.35)
        self.au_mot("C e puissance moins t")
        f3 = self.sans_audit(self.F("10t e^{−t} + C e^{−t}", 46, VERT_OK)).move_to(P(0, -2.05)).align_to(P(x1, 0), LEFT)
        colorer(f3, "C e", AMBRE)
        self.play(FadeIn(f3, scale=1.2), run_time=0.4)
        self.encadrer(f3)
        self.attendre_voix(marge=0.6)

    # ── 09b : la correction du défi ────────────────────────────────────────

    def ecran_correction(self):
        self.nouvel_ecran("09b-correction")
        g = Graphe((0, 3.0), (-2.3, 7.6), (-6.0, -2.9), (-1.2, 2.6))
        ax = self.sans_audit(g.axes())
        self.au_mot("Correction")
        tit = self.col(self.t("Correction", 42, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), run_time=0.5)
        fs = 38
        self.au_mot("2. Et moins")
        l1 = self.col(self.F("g′(x) = 2", fs), 2.45, xl=0.1)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("2 aussi")
        l2 = self.col(self.F("−(2x + 1) + 2x + 3 = 2  ✓", fs, VERT_OK), 1.8, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Donc g est solution")
        l3 = self.col(self.t("g est solution", 34, G_BLEU), 1.15, xl=0.1)
        dg = g.courbe(lambda x: 2 * x + 1, 0, 3.0, G_BLEU, 7)
        self.play(FadeIn(l3, scale=1.2), Create(dg), run_time=0.6)
        self.au_mot("1 : les solutions")
        l4 = self.col(self.F("a = −1", fs, AMBRE), 0.45, xl=0.1)
        self.play(FadeIn(l4, scale=1.2), run_time=0.3)
        self.au_mot("C e puissance moins x.")
        l5 = self.col(self.F("y = 2x + 1 + C e^{−x}", 46, VERT_OK), -0.35, xl=0.1)
        colorer(l5, "C e", AMBRE)
        couleurs = ["#86efac", "#4ade80", "#fbbf24", "#f59e0b"]
        cs = VGroup(*[g.courbe(lambda x, C=C: 2 * x + 1 + C * math.exp(-x), 0, 3.0, col, 4)
                      for C, col in zip([3.0, 1.5, -1.5, -3.0], couleurs)])
        self.play(FadeIn(l5, shift=UP * 0.1), LaggedStart(*[Create(c) for c in cs], lag_ratio=0.2), run_time=1.0)
        self.encadrer(l5)
        self.play(Indicate(dg, color=G_BLEU, scale_factor=1.03), run_time=0.6)   # elles se couchent sur g
        self.attendre_voix(marge=0.6)
