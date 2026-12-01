# ln_deriver_short.py
# EleveAI — Maths Tle spé — SHORT « La pente s'inverse » (9:16), ceinture BLANCHE.
# Micro : ln_deriver. Renvoie vers `terminale-ln-deriver`.
#
# 6 clips. Socle : manim/scripts/terminale/ln_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE RETOURNE UNE PENTE RAIDE EN PENTE DOUCE, CE SHORT FAIT L'INVERSE —
# manifeste § 9.8, et « le même triangle ne sert jamais deux fois ». Le paysage pose
# son triangle au point (1 ; e) de exp, où la pente vaut e ≈ 2,72, et le bascule au
# point (e ; 1) de ln, où elle vaut 1/e ≈ 0,37. Ici on part du point (−1 ; 1/e), où
# la pente vaut **0,37** — la courbe y est presque plate — et on arrive au point
# (1/e ; −1) de ln, où elle vaut **2,72**. Douce → raide.
# ⭐ Et c'est la démonstration visuelle de (ln x)′ = 1/x : une symétrie d'axe y = x
# échange les deux coordonnées, donc elle échange Δx et Δy, donc elle RENVERSE toute
# pente. Les deux nombres sont inverses l'un de l'autre, exactement : 1/0,3679 = 2,718.
#
# ⛔ PIÈGES DU 9:16 DÉJÀ PAYÉS SUR S1 ET S2, APPLIQUÉS ICI DÈS L'ÉCRITURE :
#   · un nom de courbe se pose HORS de ce que la figure dessine, pas « à côté de sa
#     courbe » (S1) ;
#   · la place d'un repère dépend de la largeur de ses ÉTIQUETTES, et le 9:16 mord
#     trois fois plus vite qu'un paysage (S2) ;
#   · les valeurs vont SOUS la figure, jamais contre leur trait.
# ⭐ Ici le repère reste celui de `miroir()` : cet écran montre une SYMÉTRIE, donc
# l'orthonormé est indispensable — sans lui le basculement ne ressemble à rien.
#
# ⚠️ Bonne réponse : B (tirage graine 2911).
# ⚠️ TITRE AFFICHÉ ≠ TITRE DU MANIFESTE : « La pente se retourne, et s'inverse » fait
#    34 caractères et `pose()` le réduirait en silence. L'écran affiche « La pente
#    s'inverse », qui tient à 34 px. ⛔ Et surtout : le titre du manifeste avait DÉJÀ
#    été corrigé une fois pour cette raison (§ 9.9, défaut n° 2) — il disait « et
#    devient 1/x », c'est-à-dire LA CARTE B. Le raccourci ne doit pas le ramener.
#
# Rendu : bash manim/poste2/planches-logarithme.sh s3

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans_short import P, ShortLn
from charte import *

Q02 = (["La dérivée de ln(5x)", "est :"],
       [("5/x",), ("1/x",), ("5 ln x",)],
       # ⛔⛔ `y_tete` REMONTÉ À 2,60, ET C'EST UNE COTE MESURÉE, PAS UN GOÛT.
       # L'énoncé de cette question tient sur DEUX lignes (les cinq autres shorts en
       # ont une), donc les cartes descendent 0,42 plus bas et la bande libre sous
       # elles tombe à 1,21 d'unité. ⭐ Or l'écran de question d'un short n'a ni titre
       # ni échelle de ceintures : le haut est VIDE. On remonte donc la tête au lieu
       # de rogner le texte. ⚠️ Les cinq autres shorts gardent 2,18, comme les quatre
       # shorts de la série sinus déjà rendus en HD — la série reste homogène.
       {"y_tete": 2.60}, "B")

E = float(np.e)


class LnDeriverShort(ShortLn):
    nom_voix = "terminale-ln-deriver-short"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_deriver_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("La pente s'inverse", fs=34)
        self.au_mot("ses deux côtés échangent")
        self.play(FadeIn(self.para([("Un triangle de pente", WHITE),
                                    ("basculé dans le miroir :", WHITE),
                                    ("ses deux côtés", JAUNE_TITRE),
                                    ("ÉCHANGENT", JAUNE_TITRE)], 0.7, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : le triangle qui bascule ─────────────────────────
        self.ouvrir("01-image")
        # ⚠️ FENÊTRE [−1,6 ; 1,6] : il faut voir le point (−1 ; 0,37) ET son miroir
        # (0,37 ; −1). La fenêtre standard monte à 4,2 et tasserait les deux triangles
        # dans le quart bas-gauche. ⛔ Elle reste CARRÉE : c'est une symétrie.
        M = self.miroir(centre=(0.0, 0.70), cote=3.40, vmin=-1.6, vmax=1.6)
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)
        # ⛔ Les deux noms HORS des triangles, qui vivent autour de (−1 ; 0,37) et
        # (0,37 ; −1) : « exp » en haut à droite de sa courbe, « ln » en bas à droite.
        e_exp = self._lisible(self.t("exp", 22, ORANGE_RETENUE, larg=None))
        e_exp.move_to(M.ax.c2p(-0.45, 1.35))
        e_ln = self._lisible(self.t("ln", 22, BLEU_CALCUL, larg=None))
        e_ln.move_to(M.ax.c2p(1.40, -0.30))
        self.add(self.sans_audit(e_exp), self.sans_audit(e_ln))

        self.au_mot("je pose un petit triangle de pente")
        tri = self.m_triangle_pente(M, -1.0, dx=0.70, quoi="exp")
        self.play(Create(tri), run_time=0.8)
        self.play(FadeIn(self.m_pt(M, -1.0, 1 / E, ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        self.au_mot("la courbe est presque plate ici")
        g1 = self.para([("pente ≈ 0,37  :  presque plate", ORANGE_RETENUE)], -1.35,
                       fs=27)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)

        # ⭐⭐ LE BASCULEMENT : le MÊME objet, réfléchi. Pas un second triangle dessiné
        # à la main — c'est `m_reflechir` qui le calcule, et c'est ce qui rend
        # l'échange des deux côtés vrai plutôt que raconté.
        self.au_mot("Je fais basculer le triangle dans le miroir")
        copie = tri.copy()
        self.add(copie)
        self.play(Transform(copie, self.m_reflechir(M, copie).set_color(BLEU_CALCUL)),
                  run_time=1.3)
        self.play(FadeIn(self.m_pt(M, 1 / E, -1.0, BLEU_CALCUL), scale=2),
                  run_time=0.3)
        self.au_mot("ce qui était la montée est devenu l'avancée")
        g2 = self.para([("la montée est devenue l'avancée", BLEU_CALCUL)], -2.05,
                       fs=27)
        self.play(FadeIn(g2), run_time=0.4)

        self.au_fin("La pente vaut maintenant environ 2,72")
        g3 = self.para([("pente ≈ 2,72  :  raide", BLEU_CALCUL)], -2.70, fs=27)
        self.lettres(g3)
        self.play(FadeIn(g3), run_time=0.4)
        self.au_mot("c'est son inverse exactement")
        self.insister(g3, 1.08)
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
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ Bande libre sous les cartes : y ∈ [−2,85 ; −1,45].
        # ⛔⛔ LA COTE « BANDE LIBRE À PARTIR DE −1,45 » N'EST PAS TRANSPORTABLE, et
        # c'est la planche qui l'a dit : les trois lignes s'écrivaient PAR-DESSUS la
        # carte C. Cette cote a été mesurée par la série sinus sur SES écrans ; ici
        # l'énoncé tient sur deux lignes et les cartes descendent plus bas.
        # ⭐ Le remède n'est pas de la recalculer, c'est de ne plus la deviner : on
        # pose le bloc SOUS LES CARTES QU'ON A, par `align_to`. C'est la règle `sous()`
        # du socle paysage, qui existe pour exactement cette raison.
        self.au_mot("On applique u prime sur u")
        g1 = self.para([("u = 5x,  u′ = 5", WHITE),
                        ("5 / (5x) = 1/x : le 5 DISPARAÎT", VERT_OK)], 0, fs=25)
        g1.align_to(P(0, cartes.get_bottom()[1] - 0.30), UP)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("ce qu'un logarithme ne permet pas")
        g2 = self.para([("A : u′ non divisé  ·  C : 5 sorti du ln",
                         ROUGE_ERREUR)], 0, fs=22)
        g2.align_to(P(0, g1.get_bottom()[1] - 0.22), UP)
        self.play(FadeIn(g2), run_time=0.4)
        # ⚠️ Ti-Margo commence vers y = −3,0 : on MESURE au lieu d'espérer.
        if g2.get_bottom()[1] < -2.95:
            print(f"BAS 02b : le bloc descend à {g2.get_bottom()[1]:.2f}, "
                  "sous −2,95 — il mordra Ti-Margo", flush=True)
        # ⭐ MARGE ALLONGEE DE +1.0 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 12 mots tenait 3.74 s a l'ecran, soit 3.21 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 4.74 maintenant, soit 2.53 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=1.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et la dérivée", WHITE),
                          ("de ln(x²) ?", BLEU_CALCUL)], y=1.3, fs=36)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
