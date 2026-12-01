# lim_infini_short.py
# EleveAI — Maths Tle spé — SHORT « Qui commande, très loin ? » (9:16), ceinture
# BLANCHE. Micro : limite_fonction_infini. Renvoie vers `terminale-lim-infini`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/lim_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE TRAITE (2x + 1)/x, (3x² − x)/(x² + 1), (5x + 2)/(x² − 1) ET
# (x² + 1)/(x + 1) ; CE SHORT TRAITE (4x − 1)/(2x + 5) — et c'est la règle du
# manifeste : le paysage ne rejoue jamais l'exemple de son short. Le paysage construit
# les trois cas de la règle des degrés ; ici on n'en montre qu'un, le plus utile, et on
# le montre en MARCHANT. Un short, une idée.
# ⚠️ Et la question ne porte PAS sur ce quotient, justement parce que la figure donnerait
# sa réponse : le couloir y = 2 y est dessiné. Elle porte sur 3/x + 7, qui exerce le
# cas le plus simple de la table des sommes — celui que le quotient fait oublier.
#
# ⛔⛔ LES PIÈGES DU 9:16 QUI DÉCIDENT DE CET ÉCRAN :
#   1. le rendu `-ql` doit porter `-r 480,854` (c'est `dry-limites.sh` qui le pose) :
#      sinon le repère devient une ellipse ET LE RENDU RÉUSSIT ;
#   2. Manim range alors dans `854p15`, pas `480p15` ;
#   3. un short ne met pas sa légende DANS la figure, il la met DESSOUS ;
#   4. ⛔ `lire=False` sur le marcheur : sur un repère de la largeur qu'un short
#      autorise, ses DEUX lectures sortent à `essai n° 4/4` avec un `RECOUVREMENT`
#      (docstring de `g_marcheur`). Ce sont la VOIX et la légende qui disent les
#      valeurs — ici 0,429 puis 1,56 puis 1,871 ;
#   5. ⛔ l'énoncé tient sur DEUX lignes et les TROIS cartes sur UNE seule chacune :
#      c'est la place mesurée par le `print` en minuscules de `02b`, le seul
#      instrument qui regarde si le dernier bloc reste au-dessus de Ti-Margo
#      (y = −3,45). Le garde `BAS` du socle vit dans `sous()`, et AUCUN bloc de short
#      n'y passe.
#
# ⚠️⚠️ LA BANDE AMBRE NE COMMENCE QU'À x = 40, ET CE N'EST PAS UN CHOIX DE STYLE :
#   la courbe monte vers 2 PAR EN DESSOUS, et elle ne franchit 1,84 (le bord bas d'une
#   bande de demi-largeur 0,16) qu'à partir de x = 31,875 — calcul posé puis
#   RECALCULÉ : (4x − 1)/(2x + 5) > 1,84 ⟺ 4x − 1 > 3,68 x + 9,2 ⟺ 0,32 x > 10,2
#   ⟺ x > 31,875 ; et en x = 40 la fonction vaut 1,8706, donc bien dans la bande.
#   ⛔ Une bande dessinée depuis x = 25 aurait montré la courbe DEHORS pendant tout le
#   début, c'est-à-dire le contraire de ce que la légende annonce — et aucun instrument
#   ne le dirait. ⚠️ Un premier jet de ce commentaire portait « x ≈ 34,2 » (le seuil
#   d'une bande de 0,15) à côté du bon calcul : une mesure annoncée doit porter SON
#   chiffre, sinon elle dispense le lecteur suivant de vérifier.
#
# ⚠️ Bonne réponse : A (§ 4.5 de REPRISE-limites-terminale.md).
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh s3

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans_short import EcransLimShort, P
from charte import *

Q02 = (["La limite de 3/x + 7", "en +∞ vaut :"],
       [("7",), ("10, on ajoute 3 et 7",), ("0, car 3/x tend vers 0",)],
       {}, "A")

QUOTIENT = lambda x: (4.0 * float(x) - 1.0) / (2.0 * float(x) + 5.0)


class LimInfiniShort(EcransLimShort):
    nom_voix = "terminale-lim-infini-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_infini_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        # ⚠️ Titre court : `entete` borne à LARG = 3,90. ⭐ Et il ne contient pas la
        # réponse de la question-pause (7).
        self.entete("Qui commande, très loin ?", fs=30)
        self.au_mot("lequel des deux commande")
        self.play(FadeIn(self.para([("Le haut part", WHITE),
                                    ("à l'infini,", WHITE),
                                    ("le bas aussi.", WHITE),
                                    ("Lequel commande ?", JAUNE_TITRE)], 0.7, fs=36),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la courbe monte vers 2, par en dessous ──────────
        self.ouvrir("01-image")
        # ⚠️ Le tracé démarre à x = 0 : le dénominateur 2x + 5 s'annule en −2,5, et la
        # courbe y explose — le garde `HORS-FENETRE` du socle crierait, à juste titre.
        G = self.graphe(QUOTIENT, (-3.0, 80.0, 20), (-0.3, 2.6, 1),
                        centre=(0.0, 0.45), w=3.4, h=2.7,
                        grad_x=(20, 60), grad_y=(1,), trace=(0.0, 80.0))
        self.add(G.ax, G.etiq)

        self.au_mot("Voici la courbe de 4 x moins 1")
        self.play(Create(G.cf), run_time=0.7)
        self.add(self.g_etiq_courbe(G, "(4x − 1)/(2x + 5)", x=14.0, fs=20,
                                    dessous=True))

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("c'est la forme infini sur infini")
        forme = self.para([("haut et bas  →  +∞", ROUGE_ERREUR),
                           ("forme  ∞/∞", ROUGE_ERREUR)], -1.80, fs=28)
        self.lettres(forme)
        self.play(FadeIn(forme, shift=UP * 0.12), run_time=0.5)

        # ⛔ `lire=False` : voir le piège n° 4 de l'en-tête.
        self.au_fin("la fonction vaut 0,429")
        M = self.g_marcheur(G, [1.0, 10.0, 40.0], lire=False)
        self.play(FadeIn(M), run_time=0.4)
        self.au_fin("elle vaut 1,56")
        self.play(*M.vers(10.0, run_time=0.6))
        self.au_fin("elle vaut 1,871")
        self.play(*M.vers(40.0, run_time=0.7))

        # ⭐⭐ LE COULOIR AMBRE sur y = 2, dessiné SEULEMENT à partir de x = 40 — voir
        # le calcul dans l'en-tête : avant x ≈ 32 la courbe est DEHORS.
        self.au_mot("elle ne dépasse jamais la bande ambre")
        self.play(FadeIn(self.g_couloir(G, 2.0, 0.16, depuis=40.0)), run_time=0.5)
        self.add(self.g_valeur_axe(G, "y", 2.0, "2", ORANGE_RETENUE))

        self.au_fin("c'est-à-dire 2")
        vrai = self.para([("mêmes degrés :", VERT_OK), ("4/2 = 2", VERT_OK)], -2.80,
                         fs=28)
        self.lettres(vrai)
        self.play(FadeIn(vrai), run_time=0.4)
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
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ ON NE DEVINE PAS LA COTE DE LA BANDE LIBRE : elle est MESURÉE sur la
        # pile de cartes que `q_tete` vient de poser. Six des douze défauts visuels de
        # la série voisine venaient d'un nombre écrit à la main là où il fallait
        # interroger le mobject.
        bas = min(float(c.get_bottom()[1]) for c in cartes)
        self.au_fin("c'est-à-dire 7")
        g1 = self.para([("3/x  →  0", VERT_OK), ("donc 0 + 7 = 7", VERT_OK)],
                       bas - 0.62, fs=28)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("oublie le 7")
        g2 = self.para([("C oublie le 7 : il reste là", ROUGE_ERREUR)], bas - 1.35,
                       fs=24)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        print(f"  mesure s3 : bas des cartes = {bas:.2f}, bas de g2 = "
              f"{float(g2.get_bottom()[1]):.2f} (Ti-Margo centre a -3.45)",
              flush=True)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et une autre :", WHITE),
                          ("(6x² + x)/(3x² − 2)", BLEU_CALCUL),
                          ("en +∞, ça fait combien ?", JAUNE_TITRE)], y=1.3, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
