# trigo_primitives_short.py
# EleveAI — Maths Tle spé — SHORT « Primitiver, c'est tourner à l'envers » (9:16),
# ceinture BLANCHE. Micro : trigo_primitives. Renvoie vers le paysage
# `trigo_primitives.py` (terminale-trigo-primitives).
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/poste2/trigo_ecrans_short.py.
#
# ⭐⭐ LA ROUE EN DIX SECONDES : sin, cos, −sin, −cos aux quatre points cardinaux ;
# une flèche avance d'un quart de tour (dériver), l'autre recule (primitiver), et
# le moins qu'on oublie toujours se voit tourner.
# ⭐ `01-image` enseigne le SENS DE ROTATION ; la question demande une ÉVALUATION
# entre bornes, que la roue ne donne pas : recouvrement nul, mesuré.
# ⛔ Les quatre noms de la roue et les deux noms d'axes du cercle ne peuvent pas
# cohabiter — on n'ajoute donc QUE `C.cercle` et `C.O`, jamais `C.axes`.
# ⚠️ Bonne réponse : B (tirage graine 2911).
#
# Rendu : python -m manim render -ql -r 480,854 --disable_caching manim/scripts/terminale/trigo_primitives_short.py TrigoPrimitivesShort -o s4-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "poste2"))

from manim import *

from trigo_ecrans_short import PI, ShortTrigo, P
from charte import *

Q02 = (["L'intégrale de 0 à π/2", "de cos x dx vaut :"],
       [("0",), ("1",), ("π/2",)],
       {}, "B")


class TrigoPrimitivesShort(ShortTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_primitives_short_marques.json"

    nom_voix = "terminale-trigo-primitives-short"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Primitiver, c'est tourner à l'envers", fs=25)
        self.au_mot("Quatre règles de primitives")
        self.play(FadeIn(self.para([("Quatre règles", ROUGE_ERREUR),
                                    ("de primitives…", ROUGE_ERREUR),
                                    ("ou un quart", JAUNE_TITRE),
                                    ("de tour.", VERT_OK)], 0.9, fs=44),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image ───────────────────────────────────────────────────
        self.ouvrir("01-image")
        C = self.cercle_trigo(centre=(0.0, 0.9), r=1.15)
        self.add(C.cercle, C.O)
        roue = self.c_roue(C, fs=26)
        self.au_mot("Quatre étiquettes sur le cercle")
        self.play(FadeIn(roue, scale=1.3), run_time=0.7)

        self.au_mot("Dériver, c'est avancer d'un quart de tour")
        fleches = VGroup(*[self.c_fleche_quart(C, i, color=VERT_OK, sens=1)
                           for i in range(4)])
        self.play(Create(fleches), run_time=1.0)
        self.au_mot("Sinus donne cosinus")
        self.play(Flash(roue[1], color=VERT_OK, line_length=0.18), run_time=0.4)

        # ⛔ Les quatre flèches vertes forment un ANNEAU : elles s'effacent avant
        # l'ambre, sinon « reculer » n'est plus qu'un morceau de plus dans l'anneau.
        # (Correction payée à la planche du paysage E4 `02`.)
        self.au_mot("Alors primitiver, c'est reculer d'un quart de tour")
        self.play(FadeOut(fleches), run_time=0.3)
        fl = self.c_fleche_quart(C, 0, color=ORANGE_RETENUE, sens=-1)
        self.play(Create(fl), run_time=0.8)
        self.au_mot("recule : moins cosinus")
        self.play(Flash(roue[3], color=ORANGE_RETENUE, line_length=0.25),
                  roue[3].animate.set_color(JAUNE_TITRE), run_time=0.7)
        self.au_mot("il se voit tourner")
        self.play(FadeIn(self.para([("le moins qu'on oublie", WHITE),
                                    ("SE VOIT TOURNER", JAUNE_TITRE)], -1.9,
                                   fs=30)), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 28, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            fs_c=30, **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ LA BANDE LIBRE SOUS LES CARTES EST y ∈ [−2,90 ; −1,60], MESURÉE à la
        # planche : tête à 2,18, énoncé de 2 lignes, trois cartes, bas vers −1,50 ;
        # et le haut de Ti-Margo est vers −3,05. Tout ce qu'un écran de réponse
        # ajoute tient là-dedans, ou il s'écrit sur une carte.
        self.au_fin("c'est-à-dire 1 moins 0")
        g1 = self.lettres(self.para([("sin π/2 − sin 0 = 1", VERT_OK)], -1.85,
                                    fs=28))
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("La réponse C confond la BORNE avec le résultat")
        self.play(FadeIn(self.para([("C confond la BORNE", ROUGE_ERREUR),
                                    ("avec le résultat", ROUGE_ERREUR)], -2.60,
                                   fs=26)), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Une primitive de", WHITE), ("sin(3x)", BLEU_CALCUL),
                          ("qu'est-ce que ça donne ?", JAUNE_TITRE)], y=1.3, fs=34)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
