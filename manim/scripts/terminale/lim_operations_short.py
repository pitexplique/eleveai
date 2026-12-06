# lim_operations_short.py
# EleveAI — Maths Tle spé — SHORT « ∞ − ∞ fait 0 ? » (9:16), ceinture BLANCHE.
# Micro : limite_fonction_operations. Renvoie vers `terminale-lim-operations`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/lim_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE FACTORISE x² − x, CE SHORT FACTORISE x² − 3x — et c'est la règle du
# manifeste : le paysage ne rejoue jamais l'exemple de son short. Le paysage construit
# toute la table des opérations avant d'arriver au piège ; ici on ne fait qu'une
# chose : montrer que la différence DÉCOLLE, et factoriser. Un short, une idée.
# ⚠️ Et la question ne porte PAS sur x² − 3x, justement parce que la figure donnerait
# sa réponse : la courbe décolle à l'écran. Elle porte sur 2 + 1/x, qui exerce le cas
# le plus simple de la table — celui que le piège fait oublier.
#
# ⛔⛔ LES PIÈGES DU 9:16 QUI DÉCIDENT DE CET ÉCRAN :
#   1. le rendu `-ql` doit porter `-r 480,854` (c'est `dry-limites.sh` qui le pose) :
#      sinon le repère devient une ellipse ET LE RENDU RÉUSSIT ;
#   2. Manim range alors dans `854p15`, pas `480p15` ;
#   3. un short ne met pas sa légende DANS la figure, il la met DESSOUS ;
#   4. ⛔ `lire=False` sur le marcheur : sur un repère de la largeur qu'un short
#      autorise, ses DEUX lectures sortent à `essai n° 4/4` avec un `RECOUVREMENT`
#      (docstring de `g_marcheur`). Ce sont la VOIX et la légende qui disent les
#      valeurs ;
#   5. ⛔⛔ ET LA PLACE VERTICALE, MESURÉE : l'énoncé tient sur DEUX lignes (33
#      caractères tomberaient à 20 px sur une seule, bornés à LARG = 3,90), donc les
#      TROIS cartes tiennent chacune sur UNE ligne — sinon le second bloc de la
#      réponse, posé sous la pile, descend sur Ti-Margo (y = −3,45). ⛔ Rien n'est
#      raccourci : c'est la POLICE des cartes qui s'ajuste, et le `print` en minuscules
#      de `02b` mesure la cote à chaque rendu.
#
# ⚠️ Bonne réponse : B (§ 4.5 de REPRISE-limites-terminale.md).
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh s2

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans_short import ROUGE_LIM, EcransLimShort, P
from charte import *

Q02 = (["La limite de 2 + 1/x", "en +∞ vaut :"],
       [("0",), ("2",), ("+∞",)],
       {}, "B")

DIFF3 = lambda x: float(x) * float(x) - 3.0 * float(x)


class LimOperationsShort(EcransLimShort):
    nom_voix = "terminale-lim-operations-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_operations_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        # ⚠️ Titre court : `entete` borne à LARG = 3,90. ⭐ Et il ne contient pas la
        # réponse de la question-pause (2).
        self.entete("∞ − ∞ fait 0 ?", fs=34)
        self.au_mot("une soustraction entre les deux")
        self.play(FadeIn(self.para([("Deux morceaux", WHITE),
                                    ("qui partent", WHITE),
                                    ("à l'infini,", WHITE),
                                    ("et une soustraction", JAUNE_TITRE),
                                    ("entre les deux", JAUNE_TITRE)], 0.7, fs=36),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la différence qui décolle ───────────────────────
        self.ouvrir("01-image")
        # ⚠️ Le tracé s'arrête à x = 8 : x² − 3x y vaut 40, et la fenêtre monte à 42.
        # Au-delà, le garde `HORS-FENETRE` du socle crierait, à juste titre.
        # ⭐⭐ LA PILE DU BAS EST REMONTÉE, ET LES COTES SONT MESURÉES (06/12/2026).
        # Ti-Margo monte à **−2,918** en 9:16 (mesuré, échelle 0,38) ; le second bloc
        # de légende descendait à -3,170 — il mordait la mascotte de 0,252, et on
        # lisait « quand🦎x → +∞ ». ⛔ `BAS` ne le voyait pas : il vit dans
        # `EcransLim.sous()`, et aucun bloc de short n'y passe. Le garde est posé.
        # ⛔ ET REMONTER LE SEUL BLOC DU BAS NE MARCHAIT PAS : il fallait 0,40 de
        # mieux, et son haut passait alors AU-DESSUS du bas du bloc précédent — une
        # correction qui en fabrique une autre. ⭐ C'est la FIGURE qui libère la
        # place : au-dessus d'elle, l'écran était vide jusqu'au bord utile (3,865),
        # parce que `01-image` ne porte ni titre ni badge. 2,07 de place perdue.
        # Nouvelle pile, écart à Ti-Margo **+0,148**, écarts entre blocs ≥ 0,21.
        G = self.graphe(DIFF3, (-1.0, 8.5, 2), (-3.0, 42.0, 20),
                        centre=(0.0, 1.00), w=3.4, h=2.7,
                        grad_x=(3, 8), grad_y=(20, 40), trace=(0.0, 8.0))
        self.add(G.ax, G.etiq)

        self.au_mot("Voici la courbe de x au carré moins 3 x")
        self.play(Create(G.cf), run_time=0.7)
        self.add(self.g_etiq_courbe(G, "x² − 3x", x=5.2, fs=22))

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("la différence fait 0")
        faux = self.para([("« ∞ − ∞ = 0 » ?", ROUGE_LIM),
                          ("regarde le point", ROUGE_LIM)], -1.30, fs=28)
        self.lettres(faux)
        self.play(FadeIn(faux, shift=UP * 0.12), run_time=0.5)

        # ⛔ `lire=False` : voir le piège n° 4 de l'en-tête.
        self.au_fin("la fonction vaut 0")
        M = self.g_marcheur(G, [3.0, 5.0, 8.0], lire=False)
        self.play(FadeIn(M), run_time=0.4)
        self.au_fin("elle vaut 10")
        self.play(*M.vers(5.0, run_time=0.6))
        self.au_fin("elle vaut 40")
        self.play(*M.vers(8.0, run_time=0.7))

        self.au_fin("x fois x moins 3")
        vrai = self.para([("x² − 3x = x(x − 3)", VERT_OK),
                          ("→  +∞", VERT_OK)], -2.35, fs=28)
        self.lettres(vrai)
        self.play(FadeIn(vrai), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 28, larg=None)) for s in enonce],
            [self.lettres(self.t(choix[0][0], 26, larg=None)),
             choix[1][0], choix[2][0]], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ ON NE DEVINE PAS LA COTE DE LA BANDE LIBRE : elle est MESURÉE sur la
        # pile de cartes que `q_tete` vient de poser. Six des douze défauts visuels de
        # la série voisine venaient d'un nombre écrit à la main là où il fallait
        # interroger le mobject.
        bas = min(float(c.get_bottom()[1]) for c in cartes)
        self.au_fin("c'est-à-dire 2")
        g1 = self.para([("1/x  →  0", VERT_OK), ("donc 2 + 0 = 2", VERT_OK)],
                       bas - 0.62, fs=28)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("oublie le 2")
        g2 = self.para([("A oublie le 2 : il reste là", ROUGE_LIM)], bas - 1.35,
                       fs=24)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        # ⚠️ Mesure permanente, en minuscules A DESSEIN : un marqueur ancré en
        # majuscules serait une famille non déclarée dans `dry-limites.sh`, et le
        # garde n° 3 crierait. C'est le seul instrument qui regarde si le dernier bloc
        # reste au-dessus de Ti-Margo — le garde `BAS` du socle vit dans `sous()`, et
        # AUCUN bloc de short n'y passe.
        print(f"  mesure s2 : bas des cartes = {bas:.2f}, bas de g2 = "
              f"{float(g2.get_bottom()[1]):.2f} (Ti-Margo centre a -3.45)",
              flush=True)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et une autre :", WHITE),
                          ("x² − x³ en +∞", BLEU_CALCUL),
                          ("ça fait combien ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
