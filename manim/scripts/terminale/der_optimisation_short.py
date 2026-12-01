# der_optimisation_short.py
# EleveAI — Maths Tle spé — SHORT « Où est le maximum ? » (9:16), ceinture BLANCHE.
# Micro : derivation_optimisation. Renvoie vers `terminale-der-optimisation`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE CHERCHE LE MAXIMUM D'UNE AIRE, CE SHORT CELUI D'UNE HAUTEUR — et
# c'est la règle du manifeste : le paysage ne rejoue jamais l'exemple de son short.
# Le paysage traite x(6 − x), x(40 − 2x), x² − 6x + 10 et x(12 − 2x)² ; ici c'est
# le ballon, h(t) = −5t² + 10t, et la question porte sur x(10 − x). Aucun des cinq
# ne se répète.
# ⭐ Et le short ne fait qu'UNE chose : dériver, annuler, lire le sommet. Un short,
# une idée. ⛔ Pas de tableau de variations : il n'y a pas la place en 9:16, et le
# tableau est l'objet du paysage.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut (190 px par unité contre 60, facteur 3,2) : le repère devient une
#      ellipse ET LE RENDU RÉUSSIT ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage : ⭐ un short ne met
#      pas sa légende DANS la figure, il la met dessous ;
#   4. ⛔ une TANGENTE y sort du cadre dès que sa pente dépasse 2. Ici la pente du
#      sommet vaut ZÉRO, donc le segment est horizontal et `g_tangente` lui laisse
#      toute sa demi-longueur — c'est le seul cas où la borne ne mord jamais.
#
# ⚠️ Bonne réponse : A (§ 4.5 de REPRISE-derivation-terminale.md).
# ⚠️ Le titre ne porte AUCUN chiffre : `entete` ne passe pas par `lettres()`, donc un
#    chiffre dans un titre de short est cherché dans la voix (correction payée par S3).
#
# Rendu : bash manim/poste2/dry-derivation.sh s7

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

# ⭐ La bonne carte est la PLUS COURTE : les deux leurres portent leur fausse
# justification (« le demi-périmètre entier », « au bord »).
Q02 = (["A(x) = x(10 − x).", "Elle est maximale pour :"],
       [("x = 5",), ("x = 10, le demi-", "périmètre entier"), ("x = 0, au bord",)],
       {"fs_q": 26}, "A")

BALLON = lambda t: -5.0 * float(t) * float(t) + 10.0 * float(t)


class DerOptimisationShort(ShortDer):
    nom_voix = "terminale-der-optimisation-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_optimisation_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Où est le maximum ?", fs=32)
        self.au_mot("Au point le plus haut")
        self.play(FadeIn(self.para([("Un ballon monte,", WHITE),
                                    ("puis il descend.", WHITE),
                                    ("Au plus haut :", JAUNE_TITRE),
                                    ("la pente est nulle", JAUNE_TITRE)], 0.7,
                                   fs=36), shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la tangente du sommet est PLATE ─────────────────
        self.ouvrir("01-image")
        # ⚠️ Centre et côtés CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115], le badge des ceintures descend à ~2,60, donc le haut du repère
        # s'arrête à 2,10 ; et le bas à −1,00, parce que la légende prend deux blocs
        # dessous.
        # ⚠️ Le tracé s'arrête à 2,0 : h(2) vaut 0, et au-delà la courbe plonge sous
        # la fenêtre (h(2,2) = −2,2). Le garde `HORS-FENETRE` du socle le dirait.
        G = self.graphe(BALLON, (-0.25, 2.3, 1), (-0.6, 6.0, 1),
                        fp=lambda t: -10.0 * float(t) + 10.0, centre=(0.0, 0.55),
                        w=3.4, h=3.1, grad_x=(1, 2), grad_y=(5,), trace=(0.0, 2.0))
        self.add(G.ax, G.etiq)
        self.au_fin("moins 5 t au carré plus 10 t")
        self.play(Create(G.cf), run_time=0.8)
        # ⭐ Le NOM reste sur sa courbe : sans lui l'élève n'a que la couleur, et un
        # short se regarde une fois.
        self.add(self.g_etiq_courbe(G, "h(t)", x=0.45, fs=22))

        self.au_fin("donne t égale 1")
        g = self.para([("h ′(t) = −10t + 10", ORANGE_RETENUE),
                       ("= 0  pour  t = 1", ORANGE_RETENUE)], -1.70, fs=26)
        self.lettres(g)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)

        # ⭐⭐ LA TANGENTE PLATE EST TOUT LE SHORT : au sommet, la courbe ne monte
        # plus et ne descend pas encore.
        self.au_mot("la tangente ambre est parfaitement horizontale")
        self.play(Create(self.g_tangente(G, 1.0, demi=0.8)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 1.0, 5.0, VERT_OK), scale=2), run_time=0.3)

        self.au_fin("c'est-à-dire 5 mètres")
        g2 = self.para([("le plus haut :  t = 1 s", VERT_OK),
                        ("h(1) = 5 m", VERT_OK)], -2.55, fs=26)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_q", 28), larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_q"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔ La bande libre SOUS les cartes, qui restent à l'écran.
        self.au_fin("donne x égale 5")
        g1 = self.para([("A ′(x) = 10 − 2x", ORANGE_RETENUE),
                        ("= 0  pour  x = 5", ORANGE_RETENUE)], -1.90, fs=26)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("c'est un carré")
        g2 = self.para([("A(5) = 5 × 5 = 25 :  un carré", VERT_OK)], -2.70, fs=22)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Un maximum au BORD", WHITE),
                          ("de l'intervalle :", BLEU_CALCUL),
                          ("dans quel cas ?", JAUNE_TITRE)], y=1.3, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
