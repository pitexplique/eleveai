# trigo_etude_fonction_short.py
# EleveAI — Maths Tle spé — SHORT « Le moins, tu peux le voir au lieu de
# l'apprendre » (9:16), ceinture BLANCHE. Micro : trigo_etude_fonction. Renvoie
# vers le paysage `trigo_etude_fonction.py` (terminale-trigo-etude-fonction).
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/poste2/trigo_ecrans_short.py.
#
# ⭐⭐ L'IMAGE EST LA DÉMONSTRATION : M quitte I et MONTE, et pendant ce temps son
# ombre horizontale RECULE vers le centre. Le cosinus diminue quand l'angle croît,
# donc sa dérivée est négative — et voilà le moins, vu au lieu d'appris.
# ⚠️ Le titre dit « le moins », et la carte C porte aussi un moins (« −cos x ») :
# c'est elle qui tient le titre en respect, et le recouvrement reste sous le seuil.
# ⛔ À arbitrer avec Frédéric : si le titre lui paraît trop bavard, « Pourquoi cette
# dérivée est négative · Tle spé » dit la même chose sans le mot.
# ⚠️ Bonne réponse : A (tirage graine 2911).
#
# Rendu : python -m manim render -ql -r 480,854 --disable_caching manim/scripts/terminale/trigo_etude_fonction_short.py TrigoEtudeFonctionShort -o s3-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "poste2"))

from manim import *

from trigo_ecrans_short import PI, ShortTrigo, P
from charte import *

Q02 = (["La dérivée de cos x,", "c'est :"],
       [("−sin x",), ("sin x",), ("−cos x",)],
       {}, "A")


class TrigoEtudeFonctionShort(ShortTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_etude_fonction_short_marques.json"

    nom_voix = "terminale-trigo-etude-fonction-short"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Le moins, tu peux le voir", fs=28)
        self.au_mot("Le moins de cette dérivée")
        self.play(FadeIn(self.para([("Le moins de", WHITE),
                                    ("cette dérivée,", WHITE),
                                    ("tu peux le VOIR", JAUNE_TITRE),
                                    ("au lieu de", WHITE),
                                    ("l'apprendre.", VERT_OK)], 0.7, fs=40),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image ───────────────────────────────────────────────────
        self.ouvrir("01-image")
        C = self.cercle_trigo(centre=(0.0, 0.85), r=1.2)
        self.add(C.cercle, C.axes, C.reperes)
        th = ValueTracker(0.0001)
        M = always_redraw(lambda: self.c_M(C, th.get_value()))
        ray = always_redraw(lambda: self.c_rayon(C, th.get_value()))
        pc = always_redraw(lambda: self.c_proj_cos(C, th.get_value()))
        arc = always_redraw(lambda: self.c_arc(C, 0, max(0.001, th.get_value())))
        self.au_mot("Le point part de la droite du cercle")
        self.add(ray, M, pc, arc)
        self.play(FadeIn(M, scale=2), run_time=0.4)
        # ⭐⭐ LE GESTE : une seule rotation lente, et l'œil voit DEUX choses en même
        # temps — M monte, et le segment bleu rétrécit. C'est la démonstration.
        self.au_mot("et il monte")
        self.play(th.animate.set_value(PI / 2 - 0.08), run_time=2.0,
                  rate_func=linear)
        # ⛔ VU À LA PLANCHE : les deux blocs se recouvraient, et la dernière ligne
        # tombait sur Ti-Margo. Le cercle descend à −0,85 (axes compris) ; en
        # dessous il reste y ∈ [−2,95 ; −1,00], soit deux blocs de deux lignes.
        self.au_mot("elle RECULE vers le centre")
        self.play(FadeIn(self.para([("l'ombre horizontale", BLEU_CALCUL),
                                    ("RECULE", BLEU_CALCUL)], -1.35, fs=30)),
                  run_time=0.4)
        self.au_mot("Une fonction qui diminue a une dérivée négative")
        self.play(FadeIn(self.para([("cos diminue, donc", WHITE),
                                    ("dérivée NÉGATIVE", VERT_OK)], -2.45, fs=28)),
                  run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, 30, larg=None) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            fs_c=30, **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ LA BANDE LIBRE SOUS LES CARTES EST y ∈ [−2,90 ; −1,60], MESURÉE à la
        # planche : tête à 2,18, énoncé de 2 lignes, trois cartes, bas vers −1,50 ;
        # et le haut de Ti-Margo est vers −3,05. Tout ce qu'un écran de réponse
        # ajoute tient là-dedans, ou il s'écrit sur une carte.
        self.au_mot("La réponse B oublie le signe")
        self.play(FadeIn(self.para([("B oublie le signe :", ROUGE_ERREUR),
                                    ("l'erreur la plus fréquente", ROUGE_ERREUR)],
                                   -2.05, fs=26)), run_time=0.4)
        self.au_mot("dériver change de fonction, pas seulement de signe")
        self.play(FadeIn(self.para([("C confond dérivée et OPPOSÉ", VERT_OK)],
                                   -2.80, fs=22)), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("La dérivée de", WHITE), ("sin(2x)", BLEU_CALCUL),
                          ("qu'est-ce que ça donne ?", JAUNE_TITRE)], y=1.3, fs=34)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
