# der_composee_short.py
# EleveAI — Maths Tle spé — SHORT « Deux rapports à la suite » (9:16), ceinture
# BLANCHE. Micro : derivation_composee. Renvoie vers `terminale-der-composee`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE RELIE DES MÈTRES ET DES DEGRÉS, CE SHORT RELIE DES TOURS ET DES
# MÈTRES — et c'est la règle du manifeste : le paysage ne rejoue jamais l'exemple de
# son short. Le paysage fait le tour complet (la règle, les quatre cas, deux pièges) ;
# ici on ne fait qu'UNE chose : voir deux rapports se MULTIPLIER sur un objet que tout
# le monde a entre les jambes. Un short, une idée.
# ⚠️ Et la question ne porte PAS sur le vélo, parce que la figure donnerait sa
# réponse : elle porte sur (ln 5x)′, où le facteur intérieur se simplifie — le cas que
# le paysage traite avec 3x, jamais avec 5x.
#
# ⛔⛔ LES PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut — et le rendu RÉUSSIT quand même ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités de large : ⭐ un short ne met pas sa légende
#      DANS la figure, il la met dessous. Les deux roues vivent au-dessus de y = 1,0 et
#      les quatre lignes de lecture entre 0,55 et −2,35 ;
#   4. ⛔ le bas de l'écran appartient à Ti-Margo (y = −3,45) : rien sous −2,75.
#
# ⚠️ Bonne réponse : C (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔ TROIS cartes, jamais quatre : `zip("ABC", choix)` tronque EN SILENCE.
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-derivation.sh s4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

# ⭐⭐ LA BONNE RÉPONSE EST LA PLUS COURTE : les deux leurres portent leur fausse
# justification, celle qu'un élève écrit vraiment — « on garde le 5 du haut » (il voit
# bien le u ′ mais ne simplifie pas) et « on dérive le logarithme seul » (il oublie le
# u ′). ⭐ Et les deux sont de VRAIES erreurs d'élèves, pas des réponses absurdes
# fabriquées pour remplir une carte.
Q02 = (["La dérivée de ln 5x vaut :"],
       [("5/x, on garde", "le 5 du haut"), ("1/(5x), on dérive", "le logarithme seul"),
        ("1/x",)],
       {}, "C")


class DerComposeeShort(ShortDer):
    nom_voix = "terminale-der-composee-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_composee_short_marques.json"

    def roues(self, y=1.75):
        """LES DEUX ROUES DU VÉLO — la pédale et la roue arrière, reliées par la
        chaîne. ⛔ Ce n'est PAS un graphe : il n'y a rien à graduer, et un repère
        posé là obligerait à graduer des axes qui ne disent rien. Les longueurs sont
        en unités Manim.
        ⭐ Adressable : `g.pedale`, `g.roue`, `g.fleche` — un `play` sur un glyphe
        pris au hasard dans un groupe est un défaut déjà payé trois fois dans la
        maison.
        ⚠️ Les deux rayons (0,42 et 0,62) ne sont PAS à l'échelle d'un vélo, et c'est
        voulu : ce qui doit se lire, c'est « la petite entraîne la grande 3 fois »,
        pas une proportion de pièces. Les deux nombres sont écrits dessous."""
        pedale = Circle(radius=0.42, color=BLEU_CALCUL, stroke_width=5)
        pedale.move_to(P(-0.95, y))
        roue = Circle(radius=0.62, color=VIOLET_ACCENT, stroke_width=5)
        roue.move_to(P(0.85, y))
        fleche = Arrow(pedale.get_right(), roue.get_left(), buff=0.06,
                       stroke_width=4, max_tip_length_to_length_ratio=0.3,
                       color=GREY_A)
        e1 = self.t("pédale", 20, BLEU_CALCUL, larg=None).next_to(pedale, DOWN,
                                                                  buff=0.14)
        e2 = self.t("roue", 20, VIOLET_ACCENT, larg=None).next_to(roue, DOWN,
                                                                  buff=0.14)
        g = VGroup(pedale, roue, fleche, e1, e2)
        g.pedale, g.roue, g.fleche = pedale, roue, fleche
        g.etiq_pedale, g.etiq_roue = e1, e2
        self.sans_audit(g)
        if not self._dans_cadre(g):
            print("HORS-CADRE roues : le dessin sort du cadre 9:16", flush=True)
        return g

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Deux rapports à la suite", fs=28)
        self.au_mot("combien de mètres")
        # ⚠️ `lettres()` : la voix dit « UN tour de pédale » et l'écran écrit « 1 ».
        # Sans cette marque, l'audit sortirait `AUDIT-ABSENT « 1 »`, et il aurait
        # raison — c'est exactement le cas que `lettres()` existe pour couvrir.
        acc = self.para([("1 pédale → 3 roues", BLEU_CALCUL),
                         ("1 roue → 2 m", VIOLET_ACCENT),
                         ("1 pédale → ? m", JAUNE_TITRE)], 0.7, fs=34)
        self.lettres(acc)
        self.play(FadeIn(acc, shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : les deux rapports se multiplient ────────────────
        self.ouvrir("01-image")
        self.au_mot("Quand Tom fait un tour de pédale")
        r = self.roues(y=1.75)
        self.play(Create(r.pedale), Create(r.roue), run_time=0.5)
        self.play(Create(r.fleche), FadeIn(r.etiq_pedale), FadeIn(r.etiq_roue),
                  run_time=0.4)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("la roue arrière fait 3 tours")
        p1 = self.para([("1 tour de pédale", WHITE),
                        ("= 3 tours de roue", BLEU_CALCUL)], 0.35, fs=26)
        self.lettres(p1)
        self.play(FadeIn(p1), run_time=0.4)

        self.au_fin("le vélo avance de 2 mètres")
        p2 = self.para([("1 tour de roue = 2 m", VIOLET_ACCENT)], -0.50, fs=26)
        self.lettres(p2)
        self.play(FadeIn(p2), run_time=0.4)

        self.au_fin("soit 6 mètres")
        p3 = self.para([("1 tour de pédale = 6 m", VERT_OK)], -1.05, fs=26)
        self.lettres(p3)
        self.play(FadeIn(p3, scale=1.1), run_time=0.4)

        # ⭐⭐ LA PHRASE QUI PORTE TOUT LE SHORT.
        self.au_mot("se sont MULTIPLIÉS")
        p4 = self.para([("3 × 2 = 6", JAUNE_TITRE),
                        ("les rapports se MULTIPLIENT", JAUNE_TITRE)], -1.75, fs=24)
        self.lettres(p4)
        self.play(FadeIn(p4, shift=UP * 0.10), run_time=0.4)

        self.au_mot("une fonction composée")
        p5 = self.para([("c'est la dérivée", ORANGE_RETENUE),
                        ("d'une composée", ORANGE_RETENUE)], -2.55, fs=22)
        self.play(FadeIn(p5), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 28, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "C")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔ La bande libre SOUS les cartes : avec un énoncé d'une ligne et deux cartes
        # à deux lignes, le bas des cartes tombe vers −1,5 et la bande utile va de
        # −1,9 à −2,75 (plus bas, Ti-Margo).
        self.au_fin("il reste 1 sur x")
        g1 = self.para([("(ln 5x)′ = 5/(5x) = 1/x", VERT_OK)], -2.10, fs=24)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        # ⭐⭐ « IL SE SIMPLIFIE » ET NON « IL DISPARAÎT » : un élève qui retient que
        # le facteur s'en va écrira (ln(5x+1))′ = 1/(5x+1). Le contre-exemple est donc
        # écrit à côté du cas simple, dans le short comme dans le paysage.
        self.au_mot("Avec 5 x plus 1, il serait resté")
        g2 = self.para([("mais (ln(5x+1))′ = 5/(5x+1)", ROUGE_ERREUR),
                        ("le 5 se simplifie, il ne part pas", ROUGE_ERREUR)], -2.62,
                       fs=19)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et la dérivée de", WHITE),
                          ("e⁴ˣ", BLEU_CALCUL),
                          ("ça fait combien ?", JAUNE_TITRE)], y=1.3, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
