# der_variation_short.py
# EleveAI — Maths Tle spé — SHORT « Où ça se retourne » (9:16), ceinture BLANCHE.
# Micro : derivation_variation. Renvoie vers `terminale-der-variation`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE LIT LE SIGNE SUR LE PROFIL D'UN TRAIL, CE SHORT LE LIT SUR
# 4x − x² — et c'est la règle du manifeste : le paysage ne rejoue jamais l'exemple de
# son short. Le paysage fait le tour complet (théorème, tableau, deux pièges) ; ici on
# ne fait qu'UNE chose : regarder trois tangentes à la suite et voir le signe basculer.
# Un short, une idée.
# ⚠️ Et la question ne porte PAS sur 4x − x², justement parce que la figure donnerait
# sa réponse : le sommet y est dessiné, et la tangente y est tracée plate. Elle porte
# sur une fonction g inconnue dont on ne sait que deux choses — g ′(3) = 0 et le signe
# qui bascule. C'est exactement ce qu'un sujet de bac donne.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut et le repère devient une ellipse — EN RÉUSSISSANT ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités de large : ⭐ un short ne met pas sa légende
#      DANS la figure, il la met dessous. Ici la figure s'arrête à y = −0,75 et les
#      quatre légendes vivent entre −1,15 et −2,60 ;
#   4. ⛔ une TANGENTE y sort du cadre dès que sa pente dépasse 2. `g_tangente` la
#      borne sur la fenêtre, et ici les trois pentes valent 2, 0 et −2.
#
# ⚠️ Bonne réponse : A (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔ TROIS cartes, jamais quatre : `zip("ABC", choix)` tronque EN SILENCE.
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-derivation.sh s5

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

# ⭐⭐ LA BONNE RÉPONSE EST LA PLUS COURTE : les deux leurres portent leur fausse
# justification, celle qu'un élève écrit vraiment — « car g ′ s'y annule » (il retient
# que la dérivée s'annule, pas le SENS du changement) et « un point d'inflexion » (il
# confond « la dérivée s'annule » avec « la dérivée ne change pas de signe »).
Q02 = (["g ′(3) = 0, et le signe de g ′", "passe du + au −. En 3, g a :"],
       [("un maximum",), ("un minimum, car", "g ′ s'y annule"),
        ("un point d'inflexion",)],
       {}, "A")

# f(x) = 4x − x² : f ′(x) = 4 − 2x, donc f ′(1) = 2, f ′(2) = 0, f ′(3) = −2, et le
# sommet vaut f(2) = 4. ⛔ Les trois nombres AFFICHÉS sont calculés ici, pas lus sur
# `g_fp`.
PAR = lambda x: 4.0 * float(x) - float(x) * float(x)
PARP = lambda x: 4.0 - 2.0 * float(x)


class DerVariationShort(ShortDer):
    nom_voix = "terminale-der-variation-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_variation_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Où ça se retourne", fs=32)
        self.au_mot("la pente devient nulle")
        self.play(FadeIn(self.para([("Ça monte,", WHITE),
                                    ("puis ça descend.", WHITE),
                                    ("Entre les deux :", JAUNE_TITRE),
                                    ("la pente est nulle", JAUNE_TITRE)], 0.7, fs=36),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : trois tangentes, et le signe qui bascule ────────
        self.ouvrir("01-image")
        # ⚠️ Centre et côtés CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115] et le badge des ceintures descend à ~2,60, donc le haut du repère
        # s'arrête à 2,25. ⚠️ Le tracé s'arrête à −0,2 et 4,2 : f y vaut −0,84, et la
        # fenêtre descend à −0,9 — au-delà, le garde `HORS-FENETRE` crierait, à juste
        # titre.
        G = self.graphe(PAR, (-0.4, 4.6, 1), (-0.9, 5.0, 1), fp=PARP,
                        centre=(0.0, 0.75), w=3.4, h=3.0, grad_x=(1, 2, 3),
                        grad_y=(4,), trace=(-0.2, 4.2))
        self.add(G.ax, G.etiq, G.cf)
        # ⭐ Le NOM reste sur sa courbe : la voix dit « la courbe de 4 x moins x au
        # carré, en bleu », et sans le nom posé dessus l'élève n'a que la couleur. Un
        # short se regarde une fois.
        self.add(self.g_etiq_courbe(G, "4x − x²", x=3.8, fs=20))

        self.au_mot("Au point d'abscisse 1")
        self.play(Create(self.g_tangente(G, 1.0, demi=0.5)), run_time=0.5)
        self.au_fin("un nombre positif")
        p1 = self.para([("en 1 :  f ′ = 2  > 0", VERT_OK)], -1.15, fs=24)
        self.lettres(p1)
        self.play(FadeIn(p1), run_time=0.35)

        # ⭐⭐ LE SOMMET, ET LA TANGENTE PLATE : c'est toute l'idée du short. La
        # tangente y est HORIZONTALE, et « f ′(2) = 0 » ne dit rien d'autre que ça.
        self.au_mot("Au point d'abscisse 2")
        self.play(Create(self.g_tangente(G, 2.0, demi=0.7)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 2.0, 4.0, VERT_OK), scale=2), run_time=0.3)
        self.au_fin("la dérivée y vaut 0")
        p2 = self.para([("en 2 :  f ′ = 0,  plate", ORANGE_RETENUE)], -1.60, fs=24)
        self.lettres(p2)
        self.play(FadeIn(p2), run_time=0.35)

        self.au_mot("au point d'abscisse 3")
        self.play(Create(self.g_tangente(G, 3.0, demi=0.5)), run_time=0.5)
        self.au_fin("un nombre négatif")
        p3 = self.para([("en 3 :  f ′ = −2  < 0", ROUGE_ERREUR)], -2.05, fs=24)
        self.lettres(p3)
        self.play(FadeIn(p3), run_time=0.35)

        self.au_mot("la courbe atteint son sommet")
        p4 = self.para([("+ puis 0 puis − :", JAUNE_TITRE),
                        ("un MAXIMUM", JAUNE_TITRE)], -2.60, fs=24)
        self.lettres(p4)
        self.play(FadeIn(p4, shift=UP * 0.10), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 24, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ LA BANDE LIBRE SE MESURE, ELLE NE SE DEVINE PAS. Le commentaire d'ici
        # disait « on ne devine pas sa cote » et donnait pourtant deux cotes EN DUR,
        # tirées d'un bas de cartes « vers −1,5 » qui n'avait jamais été mesuré.
        # Résultat, vu à l'image le 01/12 : « B inverse les deux signes » était écrit
        # SUR « un MAXIMUM ». Explication complète dans `der_composee_ecrire_short.py`,
        # même écran — les quatre shorts de la série partageaient la faute.
        PLANCHER, SEUIL_LISIBLE = -2.95, 0.80

        def descendre(mob, toit):
            """Poser `mob` juste sous `toit`, et le faire TENIR dans la bande qui
            reste au-dessus de Ti-Margo.

            ⛔⛔ LA PREMIERE VERSION SE CONTENTAIT DE DESCENDRE, et les quatre shorts
            sont alors passes sous le plancher (−3,18 a −3,48 mesures au dry run) :
            corriger un encombrement en avait cree un autre, un cran plus bas. ⭐ Le
            garde a CRIE au lieu de laisser faire, et c'est pour ca qu'il existe.
            ⭐ La bande sous les cartes est ce qu'elle est : si le bloc n'y tient pas,
            il faut le REDUIRE. On le fait, et on DIT de combien — un rapetissement
            silencieux est exactement ce que `sous()` refuse de faire dans le socle
            paysage, pour la meme raison.
            ⚠️ Et on ne crie que si la reduction passe sous le seuil de LISIBILITE :
            a moins de 80 %, un texte de short devient difficile a lire sur un
            telephone, et c'est alors l'ECRAN qu'il faut reecrire, pas le texte qu'il
            faut rapetisser."""
            dispo = toit - PLANCHER
            haut = float(mob.height)
            if haut > dispo > 0:
                k = dispo / haut
                mob.scale(k)
                if k < SEUIL_LISIBLE:
                    print(f"BAS short : bloc reduit a {k:.0%} pour tenir dans "
                          f"{dispo:.2f} sous {toit:.2f} — sous le seuil de lisibilite",
                          flush=True)
                else:
                    print(f"⚠️ bande short : bloc reduit a {k:.0%} pour tenir "
                          f"dans {dispo:.2f} sous {toit:.2f}", flush=True)
            mob.shift(DOWN * (float(mob.get_top()[1]) - toit))
            return mob

        bas = min(float(c.get_bottom()[1]) for c in cartes)
        toit = bas - 0.22
        self.au_mot("elle atteint un maximum")
        g1 = descendre(self.para([("monte puis descend :", VERT_OK),
                                  ("un MAXIMUM", VERT_OK)], -2.05, fs=24),
                       toit)
        self.play(FadeIn(g1), run_time=0.35)
        self.au_mot("la dérivée garde le même signe")
        # ⛔⛔ LE SECOND BLOC REMPLACE LE PREMIER, IL NE S'EMPILE PAS DESSOUS — et
        # c'est une MESURE qui l'impose, pas un gout. La bande libre sous les cartes,
        # mesurée au dry run sur les cinq shorts, vaut **0,04 à 0,46 unité** une fois
        # le premier bloc posé. Empiler le second dedans demandait de le réduire à
        # **11 %, 14 %, 19 %, 61 % et 74 %** : à ce point-là ce n'est plus un texte,
        # c'est une trace. Et le laisser à sa taille le faisait descendre à −3,48,
        # chez Ti-Margo.
        # ⭐ Les deux blocs sont SÉQUENTIELS dans la voix — l'explication, puis la
        # réfutation des deux autres cartes. Les montrer l'un APRÈS l'autre, à la même
        # place, ne coûte **aucun mot** et rend les deux lisibles. ⛔ C'est le seul
        # arbitrage qui ne demande ni de couper du texte ni de rapetisser : les deux
        # choses que cette maison refuse.
        # ⚠️ C'est un choix d'écriture, et il est réversible : si on veut les deux à
        # l'écran en même temps, il faut libérer de la place AU-DESSUS (effacer les
        # cartes perdantes), pas en dessous — il n'y en a pas.
        self.play(FadeOut(g1), run_time=0.25)
        g2 = descendre(self.para([("B inverse les deux signes", ROUGE_ERREUR),
                                  ("C : une inflexion garde le signe", ROUGE_ERREUR)],
                                 -2.70, fs=20),
                       toit)
        self.play(FadeIn(g2), run_time=0.35)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Si f ′ passe", WHITE),
                          ("du − au +,", BLEU_CALCUL),
                          ("qu'atteint la courbe ?", JAUNE_TITRE)], y=1.3, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
