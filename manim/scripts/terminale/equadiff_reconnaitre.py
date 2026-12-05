# equadiff_reconnaitre.py
# EleveAI — Maths Tle spé — paysage E1 « Reconnaître une équation différentielle » (16:9), ceinture ORANGE.
# Micro du coach : equadiff_reconnaitre (notion equation_differentielle). Centre : meteo-climat.
# Voix : manim/voix/terminale-equadiff-reconnaitre.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md. Socle : exp_commun.py (série exp).
# Modèle : equadiff_y_prime_ay.py (E2).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (orange) ;
#   · 01-situation : Chloé, météorologue ; le lac, les thermomètres lac / air, la flèche « se refroidit » ;
#   · 02-idee      : y (bleu), y′ (orange) ; y′ = 2y encadré ; « x = ? » barré, « y = ? (une fonction) » ;
#   · 03-theoreme  : la définition ; dériver · remplacer · comparer ; f(x) = e^{2x} ;
#   · 04/04b       : laquelle est une équation différentielle → y′ = 2y (A) ;
#   · 05-appliquer : Chloé : θ = 15 + 5 e^{−0,1t} est solution ; de 20 vers 15 ;
#   · 06-piege     : f(x) = x² : égal en 0, pas en 2 ;
#   · 07/07b       : e^{3x} solution de y′ = 2y ? → non (C) ;
#   · 08-rediger   : les trois lignes du bac ;
#   · 09/09b       : f(x) = 5 e^{−3x} solution de y′ = −3y ;
#   · 10-finale    : ce que tu as appris ; 11-abonne : la fin du 26/11.
# Code couleur : bleu = la fonction, orange = sa dérivée, vert = « c'est bien une solution », rouge = le piège.
#
# ⚠️ 04b : « y » et « y′ » sont entourés SUR la carte A ; la carte n'est placée qu'au moment
#   de la question : ces cadres sont construits au dernier moment (`_entoure`, voir `montrer`).
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_reconnaitre.py EquadiffReconnaitreTerminale -o eleveai-maths-terminale-equadiff-reconnaitre --media_dir manim/scripts/terminale/media-equadiff-reconnaitre

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
_h = 1e-6


def _d(f, x):
    return (f(x + _h) - f(x - _h)) / (2 * _h)


_f3 = lambda x: math.exp(2 * x)                                   # 03 : (e^{2x})′ = 2 e^{2x}
assert all(abs(_d(_f3, x) - 2 * _f3(x)) < 1e-4 for x in (-1, 0, 1))
_th = lambda t: 15 + 5 * math.exp(-0.1 * t)                      # 05 : θ = 15 + 5 e^{−0,1t}
assert abs(-0.1 * 5 - (-0.5)) < 1e-12                            # −0,1 × 5 = −0,5
assert all(abs(_d(_th, t) - (-0.5 * math.exp(-0.1 * t))) < 1e-6 for t in (0, 3, 10))
assert all(abs(_d(_th, t) - (-0.1 * (_th(t) - 15))) < 1e-6 for t in (0, 3, 10))
assert _th(0) == 20                                              # le lac part de 20 degrés
assert 2 * 0 == 0 and 2 * 0 ** 2 == 0                            # 06 : en 0, les deux valent 0
assert 2 * 2 == 4 and 2 * 2 ** 2 == 8                            # 06 : en 2, 4 et 8
assert abs(_d(lambda x: math.exp(3 * x), 0) - 3) < 1e-6 and 2 * math.exp(0) == 2   # 07b : 3 ≠ 2
_f9 = lambda x: 5 * math.exp(-3 * x)                             # 09b : f′ = −15 e^{−3x} = −3 f
assert 5 * -3 == -15
assert all(abs(_d(_f9, x) - (-15 * math.exp(-3 * x))) < 1e-4 for x in (0, 0.5, 1))
assert all(abs(-3 * _f9(x) - (-15 * math.exp(-3 * x))) < 1e-9 for x in (0, 0.5, 1))

AMBRE = JAUNE_TITRE
DERIV = ORANGE_RETENUE
LAC = "#0e7490"


def thermometre(x, bas, haut, couleur):
    """Un thermomètre vide (le tube et le bulbe) ; le liquide est dessiné à part."""
    tube = RoundedRectangle(width=0.36, height=haut - bas, corner_radius=0.18, stroke_color=GREY_B,
                            stroke_width=3).move_to(P(x, (bas + haut) / 2))
    bulbe = Circle(radius=0.3, fill_color=couleur, fill_opacity=1, stroke_color=GREY_B,
                   stroke_width=3).move_to(P(x, bas))
    return VGroup(tube, bulbe)


class EquadiffReconnaitreTerminale(ExpBase):
    fichier_marques = "equadiff_reconnaitre_marques.json"
    nom_voix = "terminale-equadiff-reconnaitre"
    ceinture = "orange"
    titre = "Reconnaître une équation différentielle"

    def F(self, src, fs=36, color=WHITE, c_exp=None):
        """Comme le socle, mais le prime de « f′ » est écarté du f : dans la police, il se
        cachait sous le crochet du f (vu sur les planches du 05/12)."""
        f = formule(src, fs, color, c_exp)
        i = f._base.find("f′")
        while i >= 0:
            x = f[0][i + 1].get_left()[0]
            d = 0.08 * fs / 40
            f[0][i + 1:].shift(RIGHT * d)
            for e in f[1]:
                if e.get_left()[0] > x:
                    e.shift(RIGHT * d)
            i = f._base.find("f′", i + 1)
        return f

    def q_tete(self, question, choix):
        """Comme le socle, mais l'énoncé (en lignes courtes, taille 30 et plus) et les cartes sont
        resserrés, et « Mets pause, et choisis ! » sur deux lignes : tout reste au-dessus de Ti-Margo."""
        tete, q, cartes, pause, rebours = super().q_tete(question, choix)
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        q.align_to(P(XL, 0), LEFT).align_to(P(0, tete.get_bottom()[1] - 0.22), UP)
        cartes.arrange(DOWN, buff=0.12)
        cartes.align_to(P(XL, 0), LEFT).align_to(P(0, q.get_bottom()[1] - 0.22), UP)
        assert cartes.get_bottom()[1] > -2.12, f"cartes trop basses ({cartes.get_bottom()[1]:.2f}) : Ti-Margo"
        pause = VGroup(self.t("Mets pause,", 32, ORANGE_RETENUE), self.t("et choisis !", 32, ORANGE_RETENUE))
        pause.arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        pause.align_to(P(XL, 0), LEFT).align_to(P(0, cartes.get_bottom()[1] - 0.2), UP)
        return tete, q, cartes, pause, rebours

    def montrer(self, *items):
        """Comme le socle ; une ligne qui porte `_entoure` (des cadres posés sur une carte, construits
        au dernier moment, la carte n'étant placée qu'à la question) apparaît AVEC ses cadres."""
        for it in items:
            mob = it[1]
            cadres = getattr(mob, "_entoure", None)
            if not cadres:
                super().montrer(it)
                continue
            self.au_mot(it[0])
            rects = VGroup(*[faire() for faire in cadres])
            self.play(FadeIn(mob, shift=RIGHT * 0.15), Create(rects), run_time=0.35)

    def entourer(self, ligne, f, motif, n, couleur):
        """La ligne de réponse souligne, sur la carte, le n-ième `motif` de la formule f."""
        def faire():
            i = -1
            for _ in range(n):
                i = f._base.find(motif, i + 1)
            gl = f[0][i:i + len(motif)]
            y = f[0].get_bottom()[1] - 0.07
            return Line(P(gl.get_left()[0] - 0.02, y), P(gl.get_right()[0] + 0.02, y), color=couleur,
                        stroke_width=6)

        ligne._entoure = [faire]
        return ligne

    def construct(self):
        self.question_garde = [self.t("Et si l'inconnue d'une équation", 38),
                               self.t("n'était pas un nombre ?", 38, BLEU_CALCUL)]
        self.ecran_garde("Reconnaître", ["Et si", "n'était pas"])
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_theoreme()
        fA = self.F("y′ = 2y", 34)
        colorer(fA, "y′", DERIV)
        colorer(fA, "y", BLEU_CALCUL, n=2)
        self.ecran_question(
            "04",
            [self.t("Laquelle de ces", 32), self.t("écritures est", 32), self.t("une équation", 32),
             self.t("différentielle ?", 32)],
            [[("2 y. B", fA)],
             [("0. C", self.F("2x + 3 = 0", 34))],
             [("0. Mets", self.F("x² − 4 = 0", 34))]],
            0, ["Laquelle", "écritures", "une équation", "différentielle ?"],
            [("une fonction y", self.entourer(self.t("y : une fonction", 34, BLEU_CALCUL), fA, "y", 2, BLEU_CALCUL)),
             ("sa dérivée y prime", self.entourer(self.t("y′ : sa dérivée", 34, DERIV), fA, "y′", 1, DERIV)),
             ("La réponse B", self.t("B : l'inconnue x est un nombre", 32, ROUGE_ERREUR)),
             ("La réponse C", self.t("C : x est aussi un nombre", 32, ROUGE_ERREUR))],
            croix=[("La réponse B", 1), ("La réponse C", 2)])
        self.ecran_appliquer()
        self.ecran_piege()
        self.ecran_question(
            "07",
            [self.F("f(x) = e^{3x}", 40), self.t("est-elle solution de", 32), self.F("y′ = 2y  ?", 40)],
            ["oui", [("0. C", VGroup(self.t("seulement", 32), self.t("en 0", 32)).arrange(
                DOWN, aligned_edge=LEFT, buff=0.08))], "non"],
            2, ["3x est-elle", "est-elle solution", "2 y ? A"],
            [("3x, soit", self.F("f′(x) = 3 e^{3x}", 40)),
             ("2 fois f. La", self.F("= 3 f(x)  ≠  2 f(x)", 40, VERT_OK)),
             ("La réponse A", self.t("A : oublie de dériver l'exposant", 32, ROUGE_ERREUR)),
             ("2.", self.F("B : en 0,  f′(0) = 3  et  2 f(0) = 2", 32, ROUGE_ERREUR))],
            croix=[("La réponse A", 0), ("2.", 1)])
        fs = 34
        noir = "#0f172a"
        self.ecran_copie("08-rediger", "Au bac : trois lignes", "Au bac", [
            ("Un : on calcule", self.F("On calcule f′(x).", fs, noir)),
            ("Deux : on calcule", self.t("On calcule l'autre membre de l'équation avec f.", fs, noir)),
            ("Trois : on conclut", self.t("Pour tout x, les deux sont égaux : f est solution.", fs, noir)),
        ])
        self.ecran_defi([
            ("Montre que", self.t("Montre que", 40)),
            ("3x est solution", self.F("f(x) = 5 e^{−3x}", 50, BLEU_CALCUL)),
            ("est solution de", self.t("est solution de", 40)),
            ("3 y. Mets", self.F("y′ = −3y", 50, DERIV)),
        ], y0=2.2)
        self.ecran_correction()
        self.ecran_appris([
            ("Dans une équation", "Dans une équation différentielle,\nl'inconnue est une fonction"),
            ("Pour vérifier", "Pour vérifier une solution :\non dérive, on remplace, on compare"),
            ("Et l'égalité", "L'égalité doit être vraie\npour tout x"),
        ], fs=36)
        self.ecran_fin_2611()

    # ── 01 : Chloé et le lac ───────────────────────────────────────────────

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        chloe = personne(PEAUX[2], "#7c2d12", "#7c3aed", longs=True, s=0.95).move_to(P(-4.9, 1.6))
        self.au_mot("Voici Chloé")
        nom = self.t("Chloé", 36, JAUNE_TITRE).next_to(chloe, DOWN, buff=0.2)
        self.play(FadeIn(chloe, shift=UP * 0.2), FadeIn(nom), run_time=0.5)
        self.au_mot("météorologue")
        metier = self.t("météorologue", 24, GREY_A).next_to(nom, DOWN, buff=0.12)
        self.play(FadeIn(metier, shift=UP * 0.1), run_time=0.35)

        # le lac (en bas à gauche) et ses vaguelettes
        lac = Ellipse(width=4.6, height=1.3, fill_color=LAC, fill_opacity=1, stroke_color="#67e8f9",
                      stroke_width=3).move_to(P(-2.6, -2.35))
        vagues = VGroup(*[Arc(radius=0.22, start_angle=PI / 4, angle=PI / 2, stroke_color="#a5f3fc", stroke_width=3)
                          .move_to(P(-2.6 + dx, -2.3 + dy)) for dx, dy in ((-1.2, 0.15), (0.2, -0.15), (1.3, 0.2))])
        l_lac = self.t("le lac", 26, "#67e8f9").next_to(lac, UP, buff=0.12)

        # deux thermomètres : l'air (gauche) et le lac (droite)
        bas, haut = -2.2, 1.8
        xa, xl = 1.0, 2.6
        th_air = thermometre(xa, bas, haut, GREY_B)
        th_lac = thermometre(xl, bas, haut, ROUGE_ERREUR)
        n_air = self.t("air", 26, GREY_A).next_to(th_air[1], DOWN, buff=0.12)
        n_lac = self.t("lac", 26, "#67e8f9").next_to(th_lac[1], DOWN, buff=0.12)
        s = ValueTracker(0.45)                    # le niveau du lac (part de la hauteur du tube)
        f_air = 0.22

        def niveau(fr):
            return bas + 0.2 + (haut - 0.25 - bas - 0.2) * fr

        def liquide_lac():
            y = niveau(s.get_value())
            return Rectangle(width=0.2, height=y - bas, fill_color=ROUGE_ERREUR, fill_opacity=1, stroke_width=0) \
                .move_to(P(xl, (y + bas) / 2))

        liq_lac = always_redraw(liquide_lac)
        ya = niveau(f_air)
        liq_air = Rectangle(width=0.2, height=ya - bas, fill_color=GREY_B, fill_opacity=1, stroke_width=0) \
            .move_to(P(xa, (ya + bas) / 2))
        ref = DashedLine(P(xa - 0.3, ya), P(3.35, ya), color=GREY_B, stroke_width=3, dash_length=0.1)

        def ecart():
            y = niveau(s.get_value())
            return VGroup(Line(P(3.3, ya), P(3.3, y), color=AMBRE, stroke_width=5),
                          Line(P(3.15, y), P(3.45, y), color=AMBRE, stroke_width=4),
                          Line(P(3.15, ya), P(3.45, ya), color=AMBRE, stroke_width=4))

        ec = always_redraw(ecart)

        def l_ecart():
            y = niveau(s.get_value())
            return Text("écart", font_size=24, color=AMBRE).move_to(P(3.85, (y + ya) / 2))

        lec = always_redraw(l_ecart)

        # la flèche « se refroidit » : sa longueur suit l'écart
        def fleche():
            L = 0.35 + 2.7 * (s.get_value() - f_air)
            return Arrow(P(4.75, 1.85), P(4.75, 1.85 - L), buff=0, color=BLEU_CALCUL, stroke_width=10,
                         max_tip_length_to_length_ratio=0.3)

        fl = always_redraw(fleche)
        l_fl = self.t("se refroidit", 28, BLEU_CALCUL).move_to(P(4.75, 2.3))

        self.au_mot("Elle suit la température")
        self.play(FadeIn(lac), FadeIn(vagues), FadeIn(l_lac), FadeIn(th_lac), FadeIn(liq_lac), FadeIn(n_lac),
                  run_time=0.6)
        self.au_mot("Elle ne connaît pas")
        form = VGroup(self.t("la formule ?", 34, GREY_A), self.t("?", 60, GREY_A)).arrange(RIGHT, buff=0.25)
        form.move_to(P(-1.5, 1.9))
        self.play(FadeIn(form, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("Mais elle sait")
        self.play(GrowArrow(fl), run_time=0.4)
        self.au_mot("plus le lac est chaud")
        self.play(s.animate.set_value(0.7), run_time=min(1.0, self.jusqua("par rapport à l'air")), rate_func=linear)
        self.au_mot("par rapport à l'air")
        self.play(FadeIn(th_air), FadeIn(liq_air), FadeIn(n_air), Create(ref), FadeIn(ec), FadeIn(lec), run_time=0.5)
        self.au_mot("plus il se refroidit")
        self.play(s.animate.set_value(0.92), run_time=min(0.8, self.jusqua("se refroidit vite")), rate_func=linear)
        self.au_mot("se refroidit vite")
        self.play(FadeIn(l_fl, shift=DOWN * 0.1), run_time=0.35)
        self.play(s.animate.set_value(0.5), run_time=1.0)
        self.attendre_voix(marge=0.6)
        for m in (liq_lac, ec, lec, fl):
            m.clear_updaters()

    # ── 02 : y et y′ ───────────────────────────────────────────────────────

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        tit = self.titre_ecran("Une équation différentielle", "Une équation différentielle")
        self.au_mot("une fonction inconnue y")
        y = self.t("y", 90, BLEU_CALCUL).move_to(P(-3.0, 1.35))
        ly = self.t("la fonction inconnue", 28, BLEU_CALCUL).next_to(y, DOWN, buff=0.15)
        self.play(FadeIn(y, scale=1.3), FadeIn(ly), run_time=0.45)
        self.au_mot("sa dérivée y prime")
        yp = self.t("y′", 90, DERIV).move_to(P(3.0, 1.35))
        lyp = self.t("sa dérivée", 28, DERIV).next_to(yp, DOWN, buff=0.15)
        lien = DoubleArrow(P(-2.2, 1.35), P(2.2, 1.35), buff=0, color=GREY_B, stroke_width=4,
                           max_tip_length_to_length_ratio=0.08)
        lr = self.t("relie", 28, GREY_A).next_to(lien, UP, buff=0.12)
        self.play(FadeIn(yp, scale=1.3), FadeIn(lyp), GrowFromCenter(lien), FadeIn(lr), run_time=0.5)
        self.au_mot("2 y. Ici")
        eq = self.F("y′ = 2y", 60).move_to(P(0, -0.45))
        colorer(eq, "y′", DERIV)
        colorer(eq, "y", BLEU_CALCUL, n=2)
        self.play(FadeIn(eq, scale=1.2), run_time=0.4)
        self.encadrer(eq, AMBRE)
        self.au_mot("un nombre x")
        x = self.t("x = ?", 44, GREY_A).move_to(P(-3.2, -2.25))
        barre = Line(x.get_left() + LEFT * 0.12, x.get_right() + RIGHT * 0.12, color=ROUGE_ERREUR, stroke_width=6)
        self.play(FadeIn(x), run_time=0.3)
        self.play(Create(barre), run_time=0.3)
        self.au_mot("c'est une fonction")
        yf = VGroup(self.t("y = ?", 44, VERT_OK), self.t("(une fonction)", 32, VERT_OK)).arrange(RIGHT, buff=0.25)
        yf.move_to(P(1.6, -2.25))
        self.play(FadeIn(yf, scale=1.2), run_time=0.4)
        self.insister(yf)
        del tit
        self.attendre_voix(marge=0.6)

    # ── 03 : la définition et les trois gestes ─────────────────────────────

    def ecran_theoreme(self):
        self.nouvel_ecran("03-theoreme")
        tit = self.titre_ecran("La définition", "La définition")
        self.au_mot("Une fonction f est solution")
        d1 = self.t("f solution", 38, VERT_OK)
        d2 = self.F("⟺  pour tout x,  f′(x) = ce que demande l'équation", 34)
        ligne = VGroup(d1, d2).arrange(RIGHT, buff=0.3)
        if ligne.width > 12.4:
            ligne.scale_to_fit_width(12.4)
        ligne.move_to(P(0, 2.2))
        self.play(FadeIn(d1, shift=RIGHT * 0.15), run_time=0.35)
        self.au_mot("pour tout x")
        self.play(FadeIn(d2, shift=RIGHT * 0.15), run_time=0.4)
        self.au_mot("ce que demande")
        self.encadrer(ligne, VERT_OK)
        self.au_mot("Pour vérifier")
        lv = self.t("Pour vérifier :", 34, JAUNE_TITRE)
        gestes = [VGroup(self.pastille_num(k, DERIV if k == 1 else BLEU_CALCUL), self.t(m, 34)).arrange(RIGHT, buff=0.2)
                  for k, m in ((1, "dériver"), (2, "remplacer"), (3, "comparer"))]
        rang = VGroup(lv, *gestes).arrange(RIGHT, buff=0.5)
        if rang.width > 12.2:
            rang.scale_to_fit_width(12.2)
        rang.move_to(P(0, 0.9)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(lv), run_time=0.3)
        for g, ext in zip(gestes, ("on dérive", "on remplace", "on compare")):
            self.au_mot(ext)
            self.play(FadeIn(g, shift=RIGHT * 0.15), run_time=0.3)
        del rang
        self.au_mot("Exemple")
        ex = self.t("Exemple :", 34, JAUNE_TITRE).move_to(P(0, -0.35)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(ex), run_time=0.3)
        self.au_mot("2x. Sa dérivée")
        f = self.F("f(x) = e^{2x}", 40, BLEU_CALCUL).next_to(ex, RIGHT, buff=0.35)
        self.play(FadeIn(f, shift=RIGHT * 0.15), run_time=0.35)
        self.au_mot("2x, soit")
        fp = self.F("f′(x) = 2 e^{2x}", 40, DERIV).move_to(P(0, -1.35)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(fp, shift=RIGHT * 0.15), run_time=0.35)
        self.au_mot("2 fois f de x. Donc")
        eg = self.F("= 2 f(x)", 40, VERT_OK).next_to(fp, RIGHT, buff=0.3)
        ok = self.coche(VERT_OK, 0.25).next_to(eg, RIGHT, buff=0.35)
        self.play(FadeIn(eg, shift=RIGHT * 0.15), run_time=0.35)
        self.play(Create(ok), run_time=0.3)
        self.au_mot("2 y.")
        concl = VGroup(self.t("Donc f est solution de", 36, VERT_OK), self.F("y′ = 2y", 40, VERT_OK))
        concl.arrange(RIGHT, buff=0.3).move_to(P(0, -2.45)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(concl, shift=UP * 0.1), run_time=0.4)
        self.insister(concl[1])
        del tit
        self.attendre_voix(marge=0.6)

    # ── 05 : Chloé, θ = 15 + 5 e^{−0,1t} ───────────────────────────────────

    def ecran_appliquer(self):
        self.nouvel_ecran("05-appliquer")
        g = Graphe((0, 30), (13, 21.5), (-5.7, -2.9), (-1.3, 2.7))
        ax = self.sans_audit(g.axes())
        lt = self.t("t", 26, GREY_A).next_to(g.G(30, 13), DOWN, buff=0.12).align_to(g.G(30, 13), RIGHT)
        lth = self.t("θ (°C)", 24, GREY_A).next_to(g.G(0, 21.5), RIGHT, buff=0.15)
        self.au_mot("Revenons à Chloé")
        tit = self.col(self.t("Revenons à Chloé", 40, JAUNE_TITRE), 3.25, xl=0.1)
        self.play(FadeIn(tit, shift=DOWN * 0.1), Create(ax), FadeIn(lt), FadeIn(lth), run_time=0.5)
        fs = 36
        self.au_mot("15. Elle propose")
        l1 = self.col(self.F("θ′ = −0,1 (θ − 15)", fs), 2.45, xl=0.1)
        colorer(l1, "θ′", DERIV)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,1 t. On dérive")
        l2 = self.col(self.F("θ(t) = 15 + 5 e^{−0,1t}", fs, BLEU_CALCUL), 1.75, xl=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,1 t. On remplace")
        l3 = self.col(self.F("θ′(t) = −0,5 e^{−0,1t}", fs, DERIV), 1.0, xl=0.1)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,1 t, ça fait")
        l4 = self.col(self.F("−0,1 × 5 e^{−0,1t}", fs), 0.25, xl=0.1)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("0,1 t. Les deux")
        l5 = self.F("= −0,5 e^{−0,1t}", fs, VERT_OK).next_to(l4, DOWN, buff=0.3).align_to(P(0.6, 0), LEFT)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.au_mot("c'est une solution")
        l6 = self.col(self.t("c'est une solution", 38, VERT_OK), -1.3, xl=0.1)
        ok = self.coche(VERT_OK, 0.25).next_to(l6, RIGHT, buff=0.3)
        self.play(FadeIn(l6, scale=1.2), Create(ok), run_time=0.4)
        self.au_mot("20 degrés")
        c = g.courbe(lambda t: 15 + 5 * math.exp(-0.1 * t), 0, 30, BLEU_CALCUL, 6)
        g20 = VGroup(Line(g.G(0, 20) + LEFT * 0.08, g.G(0, 20) + RIGHT * 0.08, stroke_width=2),
                     self.t("20", 24, GREY_A).next_to(g.G(0, 20), LEFT, buff=0.12))
        self.play(FadeIn(g20), FadeIn(Dot(g.G(0, 20), radius=0.09, color=AMBRE)), Create(c), run_time=0.8)
        self.au_mot("15.", 2)
        hor = DashedLine(g.G(0, 15), g.G(30, 15), color=VERT_OK, stroke_width=4, dash_length=0.12)
        g15 = VGroup(Line(g.G(0, 15) + LEFT * 0.08, g.G(0, 15) + RIGHT * 0.08, stroke_width=2),
                     self.t("15", 24, VERT_OK).next_to(g.G(0, 15), LEFT, buff=0.12))
        self.play(Create(hor), FadeIn(g15), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 06 : le piège : vrai pour TOUT x ───────────────────────────────────

    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        tit = self.titre_ecran("Voilà le piège !", "Voilà le piège", ROUGE_ERREUR)
        self.au_mot("L'égalité")
        regle = self.t("L'égalité doit être vraie pour tout x, pas en un seul point.", 34, AMBRE, larg=12.4)
        regle.next_to(tit, DOWN, buff=0.35)
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        fs = 42
        x1, x2 = -6.0, 0.6
        self.au_mot("x au carré, et")
        a1 = self.F("f(x) = x²", fs, BLEU_CALCUL).move_to(P(0, 1.2)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("2 y. f prime")
        b1 = self.F("y′ = 2y", fs).move_to(P(0, 1.2)).align_to(P(x2, 0), LEFT)
        self.play(FadeIn(b1, shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("2 x, et")
        a2 = self.F("f′(x) = 2x", fs, DERIV).move_to(P(0, 0.25)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a2, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("2 x au carré. En")
        b2 = self.F("2 f(x) = 2x²", fs).move_to(P(0, 0.25)).align_to(P(x2, 0), LEFT)
        self.play(FadeIn(b2, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("0. Mais")
        a3 = self.F("x = 0 :   0 = 0", fs, VERT_OK).move_to(P(0, -0.75)).align_to(P(x1, 0), LEFT)
        ok = self.coche(VERT_OK, 0.25).next_to(a3, RIGHT, buff=0.35)
        self.play(FadeIn(a3, shift=DOWN * 0.1), Create(ok), run_time=0.4)
        self.au_mot("8. Donc")
        a4 = self.F("x = 2 :   4 ≠ 8", fs, ROUGE_ERREUR).move_to(P(0, -1.7)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(a4, scale=1.2), run_time=0.35)
        self.insister(a4)
        self.au_mot("Donc f n'est pas")
        fin = self.t("f n'est pas solution", 44, ROUGE_ERREUR).move_to(P(0, -2.75)).align_to(P(x1, 0), LEFT)
        self.play(FadeIn(fin, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 09b : la correction du défi ────────────────────────────────────────

    def ecran_correction(self):
        self.nouvel_ecran("09b-correction")
        self.au_mot("Correction")
        tit = self.t("Correction", 44, JAUNE_TITRE).to_edge(UP, buff=0.45)
        self.play(Write(tit), run_time=0.5)
        fs = 40
        x0 = -5.6
        self.au_mot("3x, soit")
        l1 = self.F("f′(x) = 5 × (−3) × e^{−3x}", fs, DERIV).move_to(P(0, 2.0)).align_to(P(x0, 0), LEFT)
        self.play(FadeIn(l1, shift=RIGHT * 0.15), run_time=0.4)
        i = l1._base.find("=")
        x_eg = l1[0][i].get_left()[0]
        self.au_mot("3x. Et moins")
        l2 = self.F("= −15 e^{−3x}", fs, VERT_OK).move_to(P(0, 1.15)).align_to(P(x_eg, 0), LEFT)
        self.play(FadeIn(l2, shift=RIGHT * 0.15), run_time=0.35)
        self.au_mot("3x : moins 15")
        l3 = self.F("−3 f(x) = −3 × 5 e^{−3x}", fs).move_to(P(0, -0.05)).align_to(P(x0, 0), LEFT)
        self.play(FadeIn(l3, shift=RIGHT * 0.15), run_time=0.4)
        j = l3._base.find("=")
        x_eg3 = l3[0][j].get_left()[0]
        self.au_mot("3x. Pour tout")
        l4 = self.F("= −15 e^{−3x}", fs, VERT_OK).move_to(P(0, -0.9)).align_to(P(x_eg3, 0), LEFT)
        self.play(FadeIn(l4, shift=RIGHT * 0.15), run_time=0.35)
        self.au_mot("Pour tout x")
        ok = self.coche(VERT_OK, 0.3)
        fin = VGroup(ok, self.t("pour tout x : f est solution", 40, VERT_OK)).arrange(RIGHT, buff=0.3)
        fin.move_to(P(0, -2.2)).align_to(P(x0, 0), LEFT)
        self.play(Create(ok), FadeIn(fin[1], shift=UP * 0.1), run_time=0.45)
        self.play(*[Create(SurroundingRectangle(m, color=VERT_OK, buff=0.12, stroke_width=3)) for m in (l2, l4)],
                  run_time=0.35)
        self.attendre_voix(marge=0.6)
