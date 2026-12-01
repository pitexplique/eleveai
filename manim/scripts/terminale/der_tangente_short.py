# der_tangente_short.py
# EleveAI — Maths Tle spé — SHORT « Deux nombres, une droite » (9:16), ceinture
# BLANCHE. Micro : derivation_tangente. Renvoie vers `terminale-der-tangente`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE LIT LA TANGENTE SUR x²/4, x², x³ ET 1/x ; CE SHORT LA LIT SUR √x —
# et c'est la règle du manifeste : le paysage ne rejoue jamais l'exemple de son
# short. Et le short ne fait qu'UNE chose : poser les deux nombres (la hauteur et la
# pente) et les remplacer dans la formule. Un short, une idée.
# ⚠️ La question ne porte PAS sur √x, justement parce que la figure donnerait sa
# réponse : la tangente en 4 y est tracée, et son équation est écrite dessous. Elle
# porte sur une fonction ABSTRAITE dont on ne donne que f(2) et f ′(2) — ce qui
# exerce exactement la compétence visée, remplacer deux nombres dans une formule,
# et rien d'autre.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut (190 px par unité contre 60, facteur 3,2) : le repère devient une
#      ellipse ET LE RENDU RÉUSSIT ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage, alors que la
#      HAUTEUR d'un texte ne change pas : ⭐ un short ne met pas sa légende DANS la
#      figure, il la met dessous ;
#   4. ⛔ une TANGENTE y sort du cadre dès que sa pente dépasse 2. `g_tangente` la
#      borne — ici la pente vaut un quart, donc le segment tient largement, et c'est
#      justement ce qui permet de le prolonger sur 1,8 de chaque côté.
#
# ⚠️ Bonne réponse : C (§ 4.5 de REPRISE-derivation-terminale.md).
# ⚠️ Le titre ne porte AUCUN chiffre, et c'est une correction payée par S3 :
#    `entete` ne passe pas par `lettres()`, donc un chiffre dans un titre de short
#    est cherché dans la voix et sort en `AUDIT-ABSENT` s'il y est dit en lettres.
#
# Rendu : bash manim/poste2/dry-derivation.sh s6

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

# ⭐ La bonne carte est la PLUS COURTE : les deux leurres portent leur fausse
# justification (« on garde f(2) », « les deux échangés »), ce qui les rend
# meilleurs ET plus longs.
Q02 = (["f(2) = 5  et  f ′(2) = −3.", "La tangente en 2 est :"],
       [("y = −3x + 5,", "on garde f(2)"), ("y = 5(x − 2) − 3,", "les deux échangés"),
        ("y = −3(x − 2) + 5",)],
       {"fs_q": 24}, "C")

RAC = lambda x: float(np.sqrt(max(float(x), 0.0)))


class DerTangenteShort(ShortDer):
    nom_voix = "terminale-der-tangente-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_tangente_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Deux nombres, une droite", fs=30)
        self.au_mot("où, et vers où")
        self.play(FadeIn(self.para([("Une tangente,", WHITE),
                                    ("c'est deux nombres :", WHITE),
                                    ("OÙ,", JAUNE_TITRE),
                                    ("et VERS OÙ", JAUNE_TITRE)], 0.7, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la tangente, et les deux nombres qui l'écrivent ─
        self.ouvrir("01-image")
        # ⚠️ Centre et côtés CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115], le badge des ceintures descend à ~2,60, donc le haut du repère
        # s'arrête à 2,10. ⚠️ Et le BAS s'arrête à −1,00, parce que la légende prend
        # deux blocs dessous : c'est la raison pour laquelle ce repère est plus court
        # que celui de S1 (h = 3,1 contre 3,5).
        # ⚠️ Le tracé va jusqu'à 6,4 : √6,4 ≈ 2,53 pour une fenêtre qui monte à 3,0.
        G = self.graphe(RAC, (-0.5, 6.5, 1), (-0.5, 3.0, 1),
                        fp=lambda x: 0.5 / np.sqrt(max(float(x), 1e-9)),
                        centre=(0.0, 0.55), w=3.5, h=3.1, grad_x=(1, 4),
                        grad_y=(1, 2), trace=(0.0, 6.4))
        self.add(G.ax, G.etiq, G.cf)
        # ⭐ Le NOM reste sur sa courbe : la voix dit « la courbe de racine de x, en
        # bleu », et sans le nom posé dessus l'élève n'a que la couleur. Un short se
        # regarde une fois.
        self.add(self.g_etiq_courbe(G, "√x", x=1.8, fs=22))

        self.au_mot("au point d'abscisse 4")
        self.play(FadeIn(self.g_pt(G, 4.0, 2.0, VERT_OK), scale=2), run_time=0.3)
        self.au_mot("La droite ambre est la tangente")
        self.play(Create(self.g_tangente(G, 4.0, demi=1.8)), run_time=0.7)
        # ⭐⭐ LE GESTE DE LA SÉRIE, dx = 1 et pas davantage : « +1 à droite, combien
        # en haut ? » est la signature des seize épisodes. ⚠️ Le côté vertical ne
        # fait que 0,22 unité Manim — mais en 1080×1920 cela fait 53 px, donc il se
        # voit. C'est le dessin JUSTE d'une pente d'un quart : elle est plate.
        self.au_fin("et je monte d'un quart")
        self.play(FadeIn(self.g_triangle_pente(G, 4.0, 1.0, texte_dy="+0,25", fs=20)),
                  run_time=0.6)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("La pente vaut donc un quart")
        g = self.para([("+1 à droite, +0,25 en haut", ORANGE_RETENUE),
                       ("et f(4) = 2", VERT_OK)], -1.70, fs=26)
        self.lettres(g)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)
        self.au_fin("fois x moins 4, plus 2")
        g2 = self.para([("y = (1/4)(x − 4) + 2", WHITE),
                        ("soit  y = x/4 + 1", VERT_OK)], -2.55, fs=26)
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
        self.q_pause(pause, rebours, "02", t0, "C")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ LA BANDE LIBRE SE MESURE, ELLE NE SE DEVINE PAS. Le commentaire d'ici
        # affirmait « elle est mesurée sur la pile de cartes de ce short » — elle ne
        # l'était pas : −1,90 était écrit en dur. Vu à l'image le 01/12 :
        # « pente −3, écart (x − 2) » était écrit SUR la boîte C sélectionnée et sur
        # sa coche. Explication complète dans `der_composee_ecrire_short.py`, même
        # écran. ⭐ Une phrase qui annonce une mesure sans la faire coûte plus cher
        # qu'un silence : elle décourage de vérifier.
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
        self.au_mot("la pente est moins 3")
        g1 = descendre(self.para([("pente −3,  écart (x − 2),", VERT_OK),
                                  ("hauteur 5", VERT_OK)], -1.90, fs=26),
                       toit)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("elle oublie le x moins 2")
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
        g2 = descendre(self.para([("A : le (x − 2) manque", ROUGE_ERREUR),
                                  ("B : pente et hauteur échangées", ROUGE_ERREUR)],
                                 -2.70, fs=22),
                       toit)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Une tangente horizontale :", WHITE),
                          ("que vaut la pente ?", BLEU_CALCUL),
                          ("Et pourquoi ?", JAUNE_TITRE)], y=1.3, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
