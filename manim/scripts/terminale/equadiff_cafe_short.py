# equadiff_cafe_short.py
# EleveAI — Maths Tle spé — short S1 « Le café qui refroidit » (9:16, Manim), ceinture ORANGE.
# Micro du coach : equadiff_y_prime_ay_b (publié APRÈS la paysage E3). Centre : sciences.
# Voix : manim/voix/terminale-equadiff-cafe-short.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md ; marques : equadiff_cafe_short_marques.json.
# Socle : convexite_shorts_commun.py (cadre 4,5 × 8, question-pause 3 s, cartes, Ti-Margo en bas).
#   · 00-accroche  : deux tasses fumantes, chaud et tiède ; « la même température. Laquelle ? » ;
#   · 01-image     : θ′ = −0,1 (θ − 20) ; les courbes 80 et 50 se tracent pendant que la vapeur
#                    baisse ; elles se couchent sur la droite θ = 20 (la solution constante) ;
#   · 02-question  : la soupe à 90 °C ; A 20 °C (juste), B 0 °C, C 90 °C ; 3 s ;
#   · 02b-reponse  : A s'allume ; la 3e courbe part de 90 et se couche sur θ = 20 ;
#   · 03-commentaire : la boisson glacée à 5 °C, SANS Ti-Margo (règle du 17/11) ;
#   · 04-abonne    : la fin du 26/11 (« eleveai.fr ou YouTube @eleveai974 »), Ti-Margo revient.
# Code couleur : rouge = le café chaud, orange = le tiède, bleu = la pièce, vert = la droite θ = 20.
#
# Aperçu : bash scripts/ql-equadiff.sh equadiff_cafe_short EquadiffCafeShort "-r 540,960"
# python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/equadiff_cafe_short.py EquadiffCafeShort -o eleveai-maths-terminale-equadiff-cafe-short --media_dir manim/scripts/terminale/media-equadiff-cafe-short

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from convexite_shorts_commun import *  # noqa: E402,F403
from exp_commun import Graphe  # noqa: E402

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
K, TP = 0.1, 20                                   # θ′ = −0,1 (θ − 20) ; la pièce à 20 °C


def theta(t, t0):
    return TP + (t0 - TP) * math.exp(-K * t)


for _t0 in (80, 50, 90, 5):
    for _t in (0.0, 3.0, 12.0):                   # θ est bien solution
        d = (theta(_t + 1e-6, _t0) - theta(_t, _t0)) / 1e-6
        assert abs(d - (-K * (theta(_t, _t0) - TP))) < 1e-4
    assert abs(theta(200, _t0) - TP) < 1e-6       # toutes vont vers 20
assert -K * (TP - TP) == 0                         # à 20 °C, la dérivée est nulle
assert 90 - TP == 70 and 5 - TP == -15             # soupe : C = 70 ; boisson glacée : C = −15 < 0 → elle monte

ROUGE_CAFE, TIEDE, PIECE = "#ef4444", ORANGE_RETENUE, BLEU_CALCUL
T_MAX, TH_MAX = 40, 95


def tasse(couleur_bord=ROUGE_CAFE, s=1.0):
    corps = Polygon(P(-0.42, 0.3), P(0.42, 0.3), P(0.32, -0.32), P(-0.32, -0.32), fill_color="#e5e7eb",
                    fill_opacity=1, stroke_color=couleur_bord, stroke_width=4)
    cafe = Ellipse(width=0.8, height=0.16, fill_color="#5b3416", fill_opacity=1, stroke_width=0).move_to(P(0, 0.28))
    anse = Arc(radius=0.17, start_angle=-PI / 2, angle=PI, stroke_color="#e5e7eb", stroke_width=7).move_to(P(0.5, 0.02))
    soucoupe = Ellipse(width=1.15, height=0.16, fill_color="#cbd5e1", fill_opacity=1, stroke_width=0).move_to(P(0, -0.36))
    return VGroup(soucoupe, anse, corps, cafe).scale(s)


def vapeur(centre, s=1.0, couleur=GREY_A):
    g = VGroup()
    for dx in (-0.2, 0.0, 0.2):
        f = ParametricFunction(lambda u, dx=dx: P(dx + 0.06 * math.sin(6 * u), u), t_range=[0, 0.55],
                               stroke_color=couleur, stroke_width=3)
        g.add(f)
    return g.scale(s).move_to(centre)


class EquadiffCafeShort(ShortConvexite):
    fichier_marques = "equadiff_cafe_short_marques.json"
    nom_voix = "terminale-equadiff-cafe-short"
    titre_short = "Le café qui refroidit"
    ceinture = "orange"

    def jusqua(self, extrait, n=1, marge=0.1, mini=0.4):
        """La durée d'une animation qui doit finir juste avant `extrait`."""
        i = -1
        for _ in range(n):
            i = self._texte_voix.find(extrait, i + 1)
        assert i >= 0, extrait
        m = self._marques().get(self._cle_voix) or []
        t = self._debut_voix + max([x[1] for x in m if x[0] <= i] or [0.0])
        return max(mini, t - self.renderer.time - marge)

    def graphe(self, bg, hd):
        g = Graphe((0, T_MAX), (0, TH_MAX), bg, hd)
        ax = g.axes()
        lt = self.t("t (min)", 20, GREY_A).next_to(g.G(T_MAX, 0), DOWN, buff=0.08).align_to(g.G(T_MAX, 0), RIGHT)
        lth = self.t("θ (°C)", 20, GREY_A).next_to(g.G(0, TH_MAX), RIGHT, buff=0.1)
        for f in VGroup(ax, lt, lth).get_family():
            f._pas_audit = True
        return g, VGroup(ax, lt, lth)

    def construct(self):
        self.entete()

        # ── 00 : les deux tasses ──
        self.dire("00-accroche")
        t1 = tasse(ROUGE_CAFE).move_to(P(-1.05, 1.6))
        t2 = tasse(TIEDE).move_to(P(1.05, 1.6))
        v1 = vapeur(t1.get_top() + UP * 0.3, 0.8)   # sous l'échelle des ceintures
        v2 = vapeur(t2.get_top() + UP * 0.28, 0.6).set_stroke(opacity=0.6)
        self.au_mot("Tous les cafés")
        self.play(FadeIn(t1, shift=UP * 0.15), FadeIn(t2, shift=UP * 0.15), Create(v1), Create(v2), run_time=0.6)
        self.au_mot("chauds ou tièdes")
        e1 = self.t("chaud", 26, ROUGE_CAFE).next_to(t1, DOWN, buff=0.15)
        e2 = self.t("tiède", 26, TIEDE).next_to(t2, DOWN, buff=0.15)
        self.play(FadeIn(e1), run_time=0.25)
        self.au_mot("tièdes")
        self.play(FadeIn(e2), run_time=0.25)
        self.au_mot("finissent")
        a1 = self.t("finissent tous", 34).move_to(P(0, 0.35))
        a2 = self.t("à la même température.", 34).move_to(P(0, -0.15))
        self.play(FadeIn(a1, shift=UP * 0.1), run_time=0.3)
        self.play(FadeIn(a2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Laquelle")
        a3 = self.t("Laquelle ?", 40, JAUNE_TITRE).move_to(P(0, -0.95))
        self.play(FadeIn(a3, scale=1.3), run_time=0.35)
        self.au_mot("Et pourquoi")
        a4 = self.t("Et pourquoi ?", 40, JAUNE_TITRE).move_to(P(0, -1.6))
        self.play(FadeIn(a4, scale=1.3), run_time=0.35)
        self.attendre_voix(marge=0.2)

        # ── 01 : l'équation et les courbes ──
        self.dire("01-image")
        self.play(FadeOut(VGroup(a1, a2, a3, a4)), run_time=0.25)
        self.au_mot("Le café refroidit")
        r1 = self.t("plus il est chaud,", 28).move_to(P(0, 0.35))
        r2 = self.t("plus il refroidit vite", 28, ROUGE_CAFE).move_to(P(0, -0.1))
        self.play(FadeIn(r1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("plus chaud que la pièce")
        self.play(FadeIn(r2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("20. La pièce")
        eq = self.t("θ′ = −0,1 (θ − 20)", 36, WHITE).move_to(P(0, 0.35))
        self.play(FadeOut(VGroup(r1, r2)), FadeIn(eq, scale=1.2), run_time=0.4)
        self.au_mot("20 degrés. Regarde")
        piece = self.t("pièce : 20 °C", 28, PIECE).move_to(P(0, -0.05))
        self.play(FadeIn(piece, shift=UP * 0.1), run_time=0.3)
        g, gr = self.graphe((-1.9, -2.75), (2.0, -0.4))
        self.au_mot("Regarde les courbes")
        self.play(Create(gr[0]), FadeIn(gr[1:]), run_time=0.5)
        c80 = g.courbe(lambda t: theta(t, 80), 0, T_MAX, ROUGE_CAFE, 5)
        c50 = g.courbe(lambda t: theta(t, 50), 0, T_MAX, TIEDE, 5)
        self.au_mot("80 degrés")
        n1 = self.t("80 °C", 26, ROUGE_CAFE).move_to(e1)
        self.play(ReplacementTransform(e1, n1), run_time=0.3)
        self.play(Create(c80), v1.animate.set_stroke(opacity=0.15), run_time=self.jusqua("celui à 50", mini=0.6),
                  rate_func=linear)
        self.au_mot("50, tous")
        n2 = self.t("50 °C", 26, TIEDE).move_to(e2)
        self.play(ReplacementTransform(e2, n2), run_time=0.3)
        self.play(Create(c50), v2.animate.set_stroke(opacity=0.12), run_time=self.jusqua("la même droite", mini=0.6),
                  rate_func=linear)
        self.au_mot("20. C'est")
        dr = DashedLine(g.G(0, TP), g.G(T_MAX, TP), color=VERT_OK, stroke_width=5, dash_length=0.1)
        ldr = self.t("θ = 20", 24, VERT_OK).next_to(g.G(0, TP), UP, buff=0.08).align_to(g.G(0, TP), LEFT).shift(RIGHT * 0.15)
        self.play(Create(dr), FadeIn(ldr), run_time=0.45)
        self.au_mot("la solution constante")
        sc = self.t("la solution constante", 22, VERT_OK).next_to(g.G(T_MAX, TP), DOWN, buff=0.1)
        sc.align_to(g.G(T_MAX, TP), RIGHT)
        self.play(FadeIn(sc, shift=UP * 0.1), run_time=0.3)
        self.au_mot("la dérivée est nulle")
        nul = VGroup(self.t("à 20 °C :", 28, VERT_OK), self.t("θ′ = 0", 28, VERT_OK, audit=False))
        nul.arrange(RIGHT, buff=0.15).move_to(piece)
        self.play(ReplacementTransform(piece, nul), run_time=0.4)
        self.au_mot("ne bouge plus")
        self.play(Indicate(dr, color=VERT_OK, scale_factor=1.05), Indicate(nul, color=VERT_OK), run_time=0.6)
        self.attendre_voix(marge=0.2)

        # ── 02 : la question-pause (3 s) ──
        self.dire("02-question")
        t0 = self.renderer.time
        tete, rebours = self.tete_question(2.25)
        self.au_mot("Question")
        self.play(FadeOut(VGroup(t1, t2, v1, v2, n1, n2, eq, nul, gr, c80, c50, dr, ldr, sc)),
                  FadeIn(tete, shift=DOWN * 0.15), run_time=0.4)
        self.au_mot("90 degrés, dans")
        q1 = self.t("Une soupe à 90 °C,", 32).move_to(P(0, 1.6))
        self.play(FadeIn(q1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("dans la même")
        q2 = self.t("dans la même pièce.", 32).move_to(P(0, 1.15))
        self.play(FadeIn(q2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Vers quelle")
        q3 = self.t("Vers quelle température ?", 32, JAUNE_TITRE).move_to(P(0, 0.65))
        self.play(FadeIn(q3, shift=UP * 0.1), run_time=0.3)
        cartes = VGroup(*[self.carte(c, 2.6, L, 30) for c, L in zip(["20 °C", "0 °C", "90 °C"], "ABC")])
        cartes.arrange(DOWN, buff=0.14).move_to(P(0, -0.65))
        voix = self._texte_voix
        for c, L in zip(cartes, "ABC"):
            i = voix.find(f"{L} : ")
            self.au_pos(i)
            self.play(FadeIn(c[0]), FadeIn(c[1][0], shift=RIGHT * 0.1), run_time=0.2)
            self.au_pos(i + 4)
            self.play(FadeIn(c[1][1], shift=RIGHT * 0.1), run_time=0.2)
        self.au_mot("Mets pause")
        pause = self.t("Mets pause, et choisis !", 30, ORANGE_RETENUE).move_to(P(0, -1.95))
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.35)
        self.attendre_voix(marge=0.1)
        self.compte(rebours, "02-question", t0, 0)

        # ── 02b : A s'allume, la soupe se couche sur θ = 20 ──
        self.dire("02b-reponse")
        cA, cB, cC = cartes
        self.allumer(cA, [cB, cC], [FadeOut(pause), FadeOut(rebours)])
        ok = self.coche(VERT_OK, 0.16).move_to(cA[0].get_right() + LEFT * 0.3)
        self.play(Create(ok), run_time=0.2)
        self.au_mot("comme tous les cafés")
        rangee = VGroup(cA, cB, cC, ok)
        g2, gr2 = self.graphe((-1.9, -1.75), (2.0, 0.8))
        k80 = g2.courbe(lambda t: theta(t, 80), 0, T_MAX, ROUGE_CAFE, 4).set_stroke(opacity=0.6)
        k50 = g2.courbe(lambda t: theta(t, 50), 0, T_MAX, TIEDE, 4).set_stroke(opacity=0.6)
        dr2 = DashedLine(g2.G(0, TP), g2.G(T_MAX, TP), color=VERT_OK, stroke_width=5, dash_length=0.1)
        self.play(FadeOut(VGroup(tete, q1, q2, q3)), rangee.animate.scale(0.55).move_to(P(0, 1.95)), run_time=0.5)
        self.play(Create(gr2[0]), FadeIn(gr2[1:]), FadeIn(k80), FadeIn(k50), Create(dr2), run_time=0.5)
        self.au_mot("la température de la pièce")
        tp = self.t("20 °C : la température de la pièce", 24, PIECE).move_to(P(0, 1.22))
        self.play(FadeIn(tp, shift=UP * 0.1), run_time=0.3)
        self.au_mot("la solution constante")
        soupe = g2.courbe(lambda t: theta(t, 90), 0, T_MAX, "#f87171", 6)
        ls = self.t("soupe", 22, "#f87171").next_to(g2.G(3, theta(3, 90)), UR, buff=0.06)   # loin de « θ (°C) »
        self.play(Create(soupe), FadeIn(ls), run_time=self.jusqua("La réponse B", mini=0.8), rate_func=linear)
        self.au_mot("La réponse B")
        xB = Cross(cB, stroke_color=ROUGE_ERREUR, stroke_width=4).scale(0.5)
        self.play(Create(xB), run_time=0.3)
        self.au_mot("0. La")
        eB = self.t("B : tout ne finit pas à 0 !", 24, ROUGE_ERREUR).move_to(P(0, -2.3))
        self.play(FadeIn(eB, shift=UP * 0.1), run_time=0.3)
        self.au_mot("La réponse C")
        xC = Cross(cC, stroke_color=ROUGE_ERREUR, stroke_width=4).scale(0.5)
        eC = self.t("C : la soupe refroidit !", 24, ROUGE_ERREUR).move_to(P(0, -2.7))
        self.play(Create(xC), FadeIn(eC, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.3)

        # ── 03 : la question en commentaire, SANS Ti-Margo (17/11) ──
        self.clear()
        self.add(self.titre, self.badge)
        self.dire("03-commentaire")
        self.au_mot("Et une boisson")
        et = self.t("Et toi ?", 30, JAUNE_TITRE).move_to(P(0, 3.62))   # 36 touchait l'échelle des ceintures
        verre = VGroup(
            Polygon(P(-0.38, 0.45), P(0.38, 0.45), P(0.28, -0.45), P(-0.28, -0.45), fill_color="#bfdbfe",
                    fill_opacity=0.35, stroke_color="#93c5fd", stroke_width=4),
            *[Square(0.2, fill_color=WHITE, fill_opacity=0.85, stroke_color="#93c5fd", stroke_width=2)
              .rotate(a).move_to(P(x, y)) for a, x, y in ((0.3, -0.1, 0.15), (-0.4, 0.13, -0.05), (0.2, -0.05, -0.25))],
        ).move_to(P(0, 1.85))
        self.play(ReplacementTransform(self.titre, et), FadeIn(verre, shift=DOWN * 0.15), run_time=0.45)
        self.au_mot("5 degrés")
        b1 = self.t("Boisson glacée à 5 °C :", 32, PIECE).move_to(P(0, 0.85))
        self.play(FadeIn(b1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("elle monte")
        b2 = self.t("elle monte ou elle descend ?", 32).move_to(P(0, 0.3))
        self.play(FadeIn(b2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Et vers combien")
        b3 = self.t("Vers combien ?", 36, JAUNE_TITRE).move_to(P(0, -0.3))
        self.play(FadeIn(b3, scale=1.2), run_time=0.3)
        appel = self.appel_commentaire(-1.3)
        self.attendre_voix(marge=0.5)

        # ── 04 : la fin du 26/11, Ti-Margo revient ──
        self.fin_2611_short("04-abonne", [et, self.badge, verre, b1, b2, b3, appel])

    def fin_2611_short(self, voix, a_effacer):
        """« Entraîne-toi sur » / « eleveai.fr » encadré / « ou sur YouTube » / « @eleveai974 »
        (règle du 26/11, paysage ET short) ; tailles de fin_short (style du 24/10)."""
        self.dire(voix)
        self.play(FadeOut(VGroup(*a_effacer)), run_time=0.3)
        self.margo_bas()
        entraine = self.t("Entraîne-toi sur", 40, JAUNE_TITRE).move_to(P(0, 2.4))
        site = self.t("eleveai.fr", 54, BLEU_CALCUL).move_to(P(0, 1.45))
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.2, stroke_width=3)
        ytb = self.t("ou sur YouTube", 40, VERT_OK).move_to(P(0, 0.05))
        poignee = self.t("@eleveai974", 44, VERT_OK, audit=False).move_to(P(0, -0.8))
        self.au_mot("Entraîne-toi")
        self.play(Write(entraine), run_time=0.4)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(ytb, shift=UP * 0.15), run_time=0.35)
        self.au_mot("éleveai", n=2)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Indicate(poignee, color=VERT_OK, scale_factor=1.12), run_time=0.5)
        self.attendre_voix(marge=1.0)
