# der_formules_short.py
# EleveAI — Maths Tle spé — SHORT « La pente, en un nombre » (9:16), ceinture
# BLANCHE. Micro : derivation_formules. Renvoie vers `terminale-der-formules`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE LIT LA PENTE SUR t², CE SHORT LA LIT SUR x³ — et c'est la règle du
# manifeste : le paysage ne rejoue jamais l'exemple de son short. Le paysage fait
# PIVOTER une sécante jusqu'à la tangente ; ici la tangente est posée d'emblée et on
# ne fait qu'une chose : LA LIRE. Un short, une idée.
# ⚠️ Et la question ne porte PAS sur x³, justement parce que la figure donnerait sa
# réponse : la tangente en 1 y est dessinée, sa pente vaut 3, et 3x² vaut 3 en x = 1.
# Elle porte sur 5x², qui exerce la règle (k u)′ = k u′ — la seule que le paysage
# énonce sans jamais l'appliquer.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, et ils sont payés d'avance par les deux séries
# précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut : 854/4,5 = 190 px par unité en largeur contre 480/8,0 = 60 en
#      hauteur, soit un facteur 3,2 — le repère devient une ellipse et le rendu
#      RÉUSSIT. Avec `-r 480,854` : 106,67 contre 106,75, égaux à 0,08 % près ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage, alors que la
#      HAUTEUR d'un texte ne change pas : un texte y occupe trois fois plus de
#      largeur relative. ⭐ Donc **un short ne met pas sa légende DANS la figure, il
#      la met dessous** ;
#   4. ⛔ une TANGENTE y sort du cadre dès que sa pente dépasse 2 — le cadre fait 4,5
#      de large pour 8 de haut. `g_tangente` la borne, et c'est pour ça qu'elle le
#      fait : ici la pente vaut 3.
#
# ⚠️ Bonne réponse : B (§ 4.5 de REPRISE-derivation-terminale.md).
#
# Rendu : bash manim/poste2/dry-derivation.sh s1

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

Q02 = (["La dérivée de 5x² vaut :"],
       [("5x",), ("10x",), ("10x², on garde", "le carré")],
       {}, "B")

CUBE = lambda x: float(x) ** 3


class DerFormulesShort(ShortDer):
    nom_voix = "terminale-der-formules-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_formules_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("La pente, en un nombre", fs=30)
        self.au_mot("combien en haut")
        self.play(FadeIn(self.para([("Une courbe,", WHITE),
                                    ("un point,", WHITE),
                                    ("et UN nombre :", JAUNE_TITRE),
                                    ("la pente", JAUNE_TITRE)], 0.7, fs=40),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la tangente, et on la LIT ───────────────────────
        self.ouvrir("01-image")
        # ⚠️ Centre et côté CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115]. Le badge des ceintures descend à ~2,60 : le haut du repère s'arrête
        # à 2,15. ⚠️ Le tracé s'arrête à 1,62 : 1,62³ ≈ 4,25, et la fenêtre monte à
        # 4,6 — au-delà, le garde `HORS-FENETRE` du socle crierait, à juste titre.
        G = self.graphe(CUBE, (-0.35, 2.15, 1), (-0.7, 4.6, 1),
                        fp=lambda x: 3.0 * x * x, centre=(0.0, 0.40), w=3.5, h=3.5,
                        grad_x=(1, 2), grad_y=(1, 3), trace=(-0.3, 1.62))
        self.add(G.ax, G.etiq, G.cf)
        # ⭐ Le NOM reste sur sa courbe : la voix dit « la courbe de x au cube, en
        # bleu », et sans le nom posé dessus l'élève n'a que la couleur. Un short se
        # regarde une fois.
        self.add(self.g_etiq_courbe(G, "x³", x=1.45, fs=22))

        self.au_mot("au point d'abscisse 1")
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, VERT_OK), scale=2), run_time=0.3)
        self.au_mot("La droite ambre est la tangente")
        self.play(Create(self.g_tangente(G, 1.0, demi=0.75)), run_time=0.7)
        # ⭐⭐ LE GESTE DE LA SÉRIE, et il est tout le short : +1 à droite, combien en
        # haut ? ⚠️ dx = 0,6 et non 1 : avec 1 le sommet du triangle monterait à
        # y = 4, soit le haut du cadre, et le « +3 » n'aurait plus de place.
        self.au_fin("je monte de 3")
        self.play(FadeIn(self.g_triangle_pente(G, 1.0, 0.6, texte_dx="+0,6",
                                               texte_dy="×3", fs=20)), run_time=0.6)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("en 1 vaut 3")
        g = self.para([("+1 à droite", ORANGE_RETENUE),
                       ("→ +3 en haut", ORANGE_RETENUE),
                       ("la pente vaut 3", VERT_OK)], -1.95, fs=30)
        self.lettres(g)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)
        self.au_mot("le même nombre")
        g2 = self.para([("(x³)′ = 3x²,  et 3×1² = 3", VERT_OK)], -2.85, fs=24)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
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
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ La bande libre sous les cartes. ⭐ Et on ne devine PAS sa cote : chaque
        # bloc se pose SOUS les cartes qu'on a — c'est la règle `sous()` du socle
        # paysage, et la série du logarithme a payé l'autre façon (une cote recopiée
        # d'une autre série, et les commentaires écrits par-dessus la carte C).
        self.au_mot("le 5 reste devant")
        g1 = self.para([("(x²)′ = 2x,", VERT_OK), ("et le 5 reste : 10x", VERT_OK)],
                       -1.90, fs=28)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("elle donnerait 40 au lieu de 20")
        g2 = self.para([("en x = 2 :  40  au lieu de  20", ROUGE_ERREUR)], -2.70,
                       fs=26)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et la plus simple :", WHITE),
                          ("(x)′", BLEU_CALCUL),
                          ("ça fait combien ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
