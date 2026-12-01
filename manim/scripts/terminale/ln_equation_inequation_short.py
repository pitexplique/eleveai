# ln_equation_inequation_short.py
# EleveAI — Maths Tle spé — SHORT « L'inconnue descend » (9:16), ceinture BLANCHE.
# Micro : ln_equation_inequation. Renvoie vers `terminale-ln-equation-inequation`.
#
# 6 clips. Socle : manim/scripts/terminale/ln_ecrans_short.py.
#
# ⭐ LE PAYSAGE TRAITE ln x ≤ 0 EN `07` ; CE SHORT TRAITE ln x ≥ 1 (manifeste § 9.8).
# Autre sens, autre borne — et la QUESTION, elle, est totalement distincte : le
# paysage résout une inéquation sur x, le short fait descendre un exposant.
#
# ⛔⛔ PAS DE `miroir()` ICI, ET C'EST LA MÊME RAISON QU'À S2 : cet écran ne montre
# AUCUNE symétrie — une courbe, une horizontale, une demi-droite. Le repère de
# `miroir()` est orthonormé par construction (il le doit, la série y fait des
# symétries d'axe y = x), mais il impose alors la même fenêtre sur les deux axes :
# pour voir l'abscisse 4,4 il faudrait monter jusqu'à l'ordonnée 4,4, alors que toute
# l'action tient entre −1,2 et 1,6. ⭐ La règle de la série, écrite ici une fois :
# **le miroir sert quand il y a une symétrie ; sinon, un repère ajusté à ce qu'on
# montre.** Imposer l'orthonormé ailleurs coûte les trois quarts de la figure.
#
# ⛔ LES COTES DU 9:16 PAYÉES SUR S1-S3, APPLIQUÉES DÈS L'ÉCRITURE :
#   · un nom de courbe se pose HORS de ce que la figure dessine (S1) ;
#   · le centre d'un repère se décale de la largeur de ses étiquettes (S2) ;
#   · un commentaire d'écran de réponse se pose SOUS LES CARTES QU'ON A, par
#     `align_to`, jamais à une ordonnée devinée (S3) ;
#   · une courbe se trace là où elle est DANS le cadre, pas au-delà (S2).
#
# ⛔ `e` N'EST PAS GRADUÉ À CÔTÉ DE 3 : à l'échelle de ce repère, 2,718 et 3 sont à
# 0,218 d'unité Manim l'un de l'autre, et deux étiquettes ont besoin de 0,305 (seuil
# ECART de la série, étalonné sur l'image). L'axe gradue donc 1, 2 et 4, et « e » se
# pose seul.
#
# ⚠️ Bonne réponse : A (tirage graine 2911).
# ⚠️ TITRE AFFICHÉ ≠ TITRE DU MANIFESTE (31 caractères, réduit en silence à 21 px).
#
# Rendu : bash manim/poste2/planches-logarithme.sh s4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans_short import P, ShortLn
from charte import *

Q02 = (["2ˣ = 10.", "Alors x ="],
       [("ln 10 / ln 2",), ("ln(10 − 2)",), ("ln 10 − ln 2",)],
       {}, "A")

E = float(np.e)
LN = lambda x: float(np.log(x))


class LnEquationInequationShort(ShortLn):
    nom_voix = "terminale-ln-equation-inequation-short"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_equation_inequation_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("L'inconnue descend", fs=34)
        self.au_mot("aucun calcul habituel ne va la chercher là-haut")
        self.play(FadeIn(self.para([("Quand l'inconnue", WHITE),
                                    ("est EN EXPOSANT,", JAUNE_TITRE),
                                    ("rien ne va la", WHITE),
                                    ("chercher là-haut", WHITE)], 0.9, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.au_mot("Le logarithme, si")
        self.play(FadeIn(self.para([("Le logarithme, SI.", VERT_OK)], -0.9, fs=40),
                         scale=0.85), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la frontière et la demi-droite ──────────────────
        self.ouvrir("01-image")
        X0, X1, Y0, Y1 = 0.0, 4.4, -1.2, 1.6
        ax, etiq = self.plan_axes((X0, X1, 1), (Y0, Y1, 0.5), centre=(0.30, 0.90),
                                  w=3.40, h=2.40, grad_x=(1, 2, 4),
                                  grad_y=((1, "1"), (-1, "−1")))
        # ⛔ La courbe s'arrête là où elle sort du cadre par le bas : ln 0,30 = −1,20.
        courbe = self.courbe(ax, LN, 0.305, X1, color=BLEU_CALCUL)
        self.au_mot("Voici la courbe du logarithme")
        self.add(ax, etiq)
        self.play(Create(courbe), run_time=0.8)
        eln = self._lisible(self.t("ln", 22, BLEU_CALCUL, larg=None))
        # ⚠️ AU-DESSUS de la courbe, pas en dessous : posé DOWN il tombait à 0,14
        # d'unité de la frontière jaune — sous le seuil ECART de 0,16 étalonné sur
        # l'image. `BORDS` ne dit rien d'un écart, il ne voit que ce qui sort.
        eln.next_to(ax.c2p(4.30, LN(4.30)), UP, buff=0.10)
        self.add(self.sans_audit(eln))

        self.au_mot("l'horizontale à la hauteur 1")
        h = DashedLine(ax.c2p(X0, 1), ax.c2p(X1, 1), color=JAUNE_TITRE,
                       stroke_width=3)
        self.play(Create(self.sans_audit(h)), run_time=0.6)
        self.au_mot("à l'abscisse e")
        self.play(FadeIn(self.pt(ax, E, 1.0, VERT_OK), scale=2), run_time=0.35)
        e_lab = self.lettres(self._lisible(self.t("e", 22, VERT_OK, larg=None)))
        e_lab.next_to(ax.c2p(E, 0), DOWN, buff=0.14)
        self.play(FadeIn(e_lab), run_time=0.3)
        g1 = self.para([("ln x = 1  ⟺  x = e ≈ 2,72", VERT_OK)], -0.85, fs=26)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)

        self.au_mot("elle devient une frontière")
        epaisse = Line(ax.c2p(X0, 1), ax.c2p(X1, 1), color=JAUNE_TITRE,
                       stroke_width=7)
        self.play(Transform(h, self.sans_audit(epaisse)), run_time=0.6)
        self.au_mot("la demi-droite qui part de e")
        dd = Line(ax.c2p(E, 0), ax.c2p(X1, 0), color=VERT_OK, stroke_width=11)
        dd.set_z_index(-1)
        self.play(Create(self.sans_audit(dd)), run_time=0.7)
        g2 = self.para([("ln x ≥ 1  ⟺  x ≥ e", VERT_OK)], -1.55, fs=28)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)

        self.au_mot("il ne redescend plus")
        g3 = self.para([("une DEMI-DROITE,", JAUNE_TITRE),
                        ("pas un morceau au milieu", JAUNE_TITRE)], -2.35, fs=25)
        self.play(FadeIn(g3), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 30, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔ Posé SOUS les cartes qu'on a (leçon de S3), jamais à une ordonnée devinée.
        self.au_mot("Je prends le logarithme des deux côtés")
        g1 = self.para([("x ln 2 = ln 10", WHITE),
                        ("x = ln 10 / ln 2 ≈ 3,32", VERT_OK)], 0, fs=26)
        g1.align_to(P(0, cartes.get_bottom()[1] - 0.30), UP)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("ne sont pas la même chose")
        g2 = self.para([("C : ln 10 − ln 2 = ln 5 ≈ 1,61", ROUGE_ERREUR)], 0, fs=23)
        g2.align_to(P(0, g1.get_bottom()[1] - 0.22), UP)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        if g2.get_bottom()[1] < -2.95:
            print(f"BAS 02b : le bloc descend à {g2.get_bottom()[1]:.2f}, "
                  "sous −2,95 — il mordra Ti-Margo", flush=True)
        # ⭐ MARGE ALLONGEE DE +1.5 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 12 mots tenait 3.26 s a l'ecran, soit 3.68 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 4.76 maintenant, soit 2.52 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=1.9)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et 3ˣ ≥ 20,", BLEU_CALCUL),
                          ("ça donne quoi", WHITE),
                          ("pour x ?", JAUNE_TITRE)], y=1.3, fs=34)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
