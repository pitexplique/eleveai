# manim/poste2/pilote_cercle.py
# LE PILOTE DU CERCLE — il ne sort aucune vidéo de production.
#
# ⭐⭐ POURQUOI IL EXISTE. Les quatre paysages et les quatre shorts de la série
# « fonctions sinus et cosinus » reposent entièrement sur la boîte à cercle de
# `trigo_ecrans.py`. Écrire 8 épisodes au-dessus d'un socle non éprouvé, c'est se
# préparer à corriger la même faute huit fois. Ce pilote exerce TOUTE la boîte en un
# seul écran de contrôle, pour qu'une planche `-ql` regardée valide le socle AVANT que
# le premier épisode soit écrit.
#
# ⚠️ Il n'appelle PAS `dire()` : il n'a pas de voix, et il n'en a pas besoin. Ce qu'il
# vérifie est géométrique — la figure est-elle à l'endroit où le code la croit.
#
# Rendu (⛔ et on REGARDE la planche, un dry run propre ne dessine rien) :
#   python -m manim render -ql --disable_caching manim/poste2/pilote_cercle.py PiloteCercle -o pilote-cercle -qm --media_dir manim/poste2/media-pilote
#   python scripts/planche-video.py manim/poste2/media-pilote/videos/pilote_cercle/480p15/pilote-cercle.mp4 manim/poste2/planche-pilote-cercle.png 4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from manim import *  # noqa: F401,F403

from trigo_ecrans import PI, EcransTrigo, P  # noqa: E402
from charte import *  # noqa: F401,F403


class PiloteCercle(EcransTrigo):
    nom_voix = "pilote-cercle"

    def titre(self, s):
        t = self.t(s, 34, JAUNE_TITRE).to_edge(UP, buff=0.45)
        self.play(Write(t), run_time=0.4)
        return t

    # ── 1. le cercle, le point qui tourne, les deux ombres ──────────────────
    def ecran_1(self):
        self.clear()
        self.add_mascotte(scale=0.5)
        t = self.titre("1 · le point tourne, les deux ombres suivent")
        C = self.cercle_trigo()
        self.play(Create(C.cercle), FadeIn(C.axes), FadeIn(C.reperes),
                  run_time=0.8)
        th = ValueTracker(0.0001)
        M = always_redraw(lambda: self.c_M(C, th.get_value()))
        ray = always_redraw(lambda: self.c_rayon(C, th.get_value()))
        arc = always_redraw(lambda: self.c_arc(C, 0, th.get_value()))
        pc = always_redraw(lambda: self.c_proj_cos(C, th.get_value()))
        ps = always_redraw(lambda: self.c_proj_sin(C, th.get_value()))
        self.add(ray, arc, pc, ps, M)
        self.play(th.animate.set_value(PI / 3), run_time=1.6)
        self.play(FadeIn(self.pile([
            self.t("l'ombre horizontale", 28, BLEU_CALCUL),
            self.t("c'est le cosinus", 28, BLEU_CALCUL),
            self.t("l'ombre verticale", 28, VERT_OK),
            self.t("c'est le sinus", 28, VERT_OK)], 1.2)))
        self.play(th.animate.set_value(2.6), run_time=1.2)
        self.wait(0.3)
        return C, th, t

    # ── 2. les trois figures qui prouvent une valeur ────────────────────────
    def ecran_2(self):
        self.clear()
        self.add_mascotte(scale=0.5)
        self.titre("2 · le triangle, sa bascule, et le carré")
        C = self.cercle_trigo()
        self.add(C)
        tri = self.c_equilateral_cos(C)
        self.play(Create(tri.tri), FadeIn(tri.cotes), run_time=0.8)
        self.play(FadeIn(self.c_angles(C, [(PI / 3, "π/3")])))
        vals = self.c_valeurs(C, [(0.5, "1/2")], "cos")
        self.play(FadeIn(vals))
        self.play(FadeIn(self.pile([
            self.t("3 côtés égaux", 28),
            self.t("le pied est au MILIEU", 28, VERT_OK)], 2.1)))
        # la bascule : le MÊME triangle donne sin(π/6)
        self.c_basculer(tri, C)
        self.play(FadeIn(self.c_angles(C, [(PI / 6, "π/6")])))
        self.play(FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "sin")))
        self.play(FadeIn(self.col(self.t("le MÊME triangle", 28, ORANGE_RETENUE), 0.9)))
        self.wait(0.3)
        self.play(FadeOut(tri))
        car = self.c_carre(C)
        self.play(Create(car.carre), Create(car.diagonale), run_time=0.8)
        self.play(FadeIn(self.c_angles(C, [(PI / 4, "π/4")])))
        # ⭐ LE CAS QUI A FAIT NAITRE `c_valeurs` : 1/2 et racine de 2 sur 2 sont a
        # 0,33 l'un de l'autre sur l'axe des cosinus, et chaque texte fait ~0,5 de
        # large. Le helper bascule le second de l'autre cote de l'axe.
        # ⭐ On ne REPOSE pas 1/2 : il est deja a l'ecran, et le registre de la scene
        # le sait. Le helper bascule donc √2/2 de l'autre cote de l'axe tout seul.
        self.play(FadeIn(self.c_valeurs(C, [(0.707, "√2/2")], "cos")))
        self.play(FadeIn(self.pile([
            self.t("diagonale = 1", 28, JAUNE_TITRE),
            self.t("donc côté = √2/2", 28, VERT_OK)], -0.6)))
        self.wait(0.3)

    # ── 3. la droite qui coupe (E1) et l'arc solution (E2) ──────────────────
    def ecran_3(self):
        self.clear()
        self.add_mascotte(scale=0.5)
        self.titre("3 · la droite coupe, puis l'arc répond")
        C = self.cercle_trigo()
        self.add(C)
        d = self.c_droite_cos(C, 0.5)
        self.play(Create(d), run_time=0.5)
        a = self.c_M(C, PI / 3, VERT_OK)
        b = self.c_M(C, -PI / 3, VERT_OK)
        self.play(FadeIn(a, scale=2), FadeIn(b, scale=2))
        self.play(FadeIn(self.c_angles(C, [(PI / 3, "π/3"), (-PI / 3, "−π/3")])))
        self.play(FadeIn(self.col(self.t("cos x = 1/2 : 2 points", 28, JAUNE_TITRE), 2.1)))
        arc = self.c_arc_solution(C, -PI / 3, PI / 3)
        self.play(Create(arc), run_time=0.9)
        self.play(FadeIn(self.pile([
            self.t("cos x ≥ 1/2 : un ARC", 28, VERT_OK),
            self.t("[−π/3 ; π/3]", 32, VERT_OK)], 0.6)))
        # le cas ou la droite ne coupe pas
        d2 = self.c_droite_cos(C, 1.5, color=ROUGE_ERREUR)
        self.play(Create(d2), run_time=0.4)
        rouge = self.pile([
            self.t("cos x = 3/2 :", 28, ROUGE_ERREUR),
            self.t("elle ne coupe pas", 28, ROUGE_ERREUR)], -1.4)
        self.play(FadeIn(rouge))
        # et la frontiere horizontale, pour le sinus
        self.play(FadeOut(d2), FadeOut(arc))
        h = self.c_droite_sin(C, 0.5)
        self.play(Create(h), run_time=0.4)
        arc2 = self.c_arc_solution(C, PI / 6, 5 * PI / 6)
        self.play(Create(arc2), run_time=0.9)
        # ⛔ VU A LA PLANCHE, DEUX FOIS. 1) a y = −2,4 cette ligne tombait sous −1,95
        # ET depassait x = 5,3 : `col()` la retrecissait EN SILENCE, deux fois plus
        # petite que ses voisines. 2) remontee a −1,6 « au juge », elle s'ecrivait
        # PAR-DESSUS le bloc rouge du dessus. C'est le defaut paye trois fois dans la
        # serie continuite : un bloc ne se pose JAMAIS a une ordonnee devinee, il se
        # pose par rapport au precedent.
        bas = self.sous(self.t("sin x ≥ 1/2 : [π/6 ; 5π/6]", 28, VERT_OK), rouge)
        self.play(FadeIn(bas))
        self.wait(0.3)

    # ── 4. la roue des dérivées (E4) ────────────────────────────────────────
    def ecran_4(self):
        self.clear()
        self.add_mascotte(scale=0.5)
        self.titre("4 · dériver, c'est un quart de tour")
        C = self.cercle_trigo()
        self.add(C.cercle, C.O)
        roue = self.c_roue(C)
        for t in roue:
            self.play(FadeIn(t, scale=1.3), run_time=0.25)
        f1 = self.c_fleche_quart(C, 0, sens=1)
        self.play(Create(f1), run_time=0.5)
        self.play(FadeIn(self.pile([
            self.t("dériver : +π/2", 30, BLEU_CALCUL),
            self.t("sin → cos", 28, BLEU_CALCUL)], 1.6)))
        f2 = self.c_fleche_quart(C, 0, sens=-1, color=VERT_OK)
        self.play(Create(f2), run_time=0.5)
        self.play(FadeIn(self.pile([
            self.t("primitiver : −π/2", 30, VERT_OK),
            self.t("sin → −cos", 28, VERT_OK),
            self.t("voilà le MOINS", 28, ORANGE_RETENUE)], -0.6)))
        self.wait(0.3)

    # ── 5. l'aire sous la courbe (E4) et le tableau de variations (E3) ──────
    def ecran_5(self):
        self.clear()
        self.add_mascotte(scale=0.5)
        self.titre("5 · l'aire, et le tableau de variations")
        import numpy as np
        ax, grad = self.plan_axes((0, 1.7, 0.5), (-1.2, 1.2, 0.5),
                                  centre=(-3.6, 1.1), w=5.0, h=1.9,
                                  grad_x=((0.785, "π/4"), (1.571, "π/2")),
                                  grad_y=(1,))
        self.play(Create(ax), FadeIn(grad), run_time=0.5)
        f = lambda x: np.cos(2 * x)
        self.play(Create(self.courbe(ax, f, 0, 1.65)), run_time=0.7)
        self.play(FadeIn(self.aire_sous(ax, f, 0, PI / 4)),
                  FadeIn(self.aire_sous(ax, f, PI / 4, PI / 2,
                                        color=ROUGE_ERREUR)), run_time=0.7)
        self.play(FadeIn(self.pile([
            self.t("les 2 lobes", 28),
            self.t("s'annulent : 0", 28, JAUNE_TITRE)], 1.6)))
        tab = self.tab_variations(("0", "π/4", "5π/4", "2π"), ("+", "−", "+"),
                                  (("1", "√2"), ("√2", "−√2"), ("−√2", "1")),
                                  y=-1.9, larg=5.0, h=1.7)
        self.play(FadeIn(tab), run_time=0.6)
        self.wait(0.4)

    def construct(self):
        self.ecran_1()
        self.ecran_2()
        self.ecran_3()
        self.ecran_4()
        self.ecran_5()
