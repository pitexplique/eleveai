# trigo_inequation_cos_short.py
# EleveAI — Maths Tle spé — SHORT « La moitié du cercle, en une seconde » (9:16),
# ceinture BLANCHE. Micro : trigo_inequation_cos. Renvoie vers le paysage
# `trigo_inequation_cos.py` (terminale-trigo-inequation-cos).
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/poste2/trigo_ecrans_short.py.
#
# ⛔⛔ `01-image` MONTRE DÉJÀ L'ARC DE LA RÉPONSE, et c'est assumé pour un short :
# l'image enseigne en dix secondes, la question vérifie qu'on a regardé. Un short
# dont l'image ne parle pas de sa question n'accroche rien.
# ⚠️ Ce n'est PAS acceptable dans un paysage, où la question doit mesurer un
# transfert : le paysage E2 ne le fait nulle part, et son `02-idee` traite
# `cos x ≥ 1/2`, pas `cos x ≥ 0`.
# ⚠️ Bonne réponse : B (tirage graine 2911).
#
# Rendu : python -m manim render -ql -r 480,854 --disable_caching manim/scripts/terminale/trigo_inequation_cos_short.py TrigoInequationCosShort -o s2-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "poste2"))

from manim import *

from trigo_ecrans_short import PI, ShortTrigo, P
from charte import *

Q02 = (["cos x ≥ 0 sur [−π ; π].", "La solution est :"],
       [("[−π ; −π/2]", "et [π/2 ; π]"), ("[−π/2 ; π/2]",), ("[0 ; π]",)],
       {}, "B")


class TrigoInequationCosShort(ShortTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_inequation_cos_short_marques.json"

    nom_voix = "terminale-trigo-inequation-cos-short"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("La moitié du cercle, en une seconde", fs=26)
        self.au_mot("Une inéquation trigonométrique")
        self.play(FadeIn(self.para([("Une inéquation", JAUNE_TITRE),
                                    ("trigonométrique", JAUNE_TITRE),
                                    ("sans un seul", WHITE),
                                    ("calcul.", VERT_OK)], 0.9, fs=44),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image ───────────────────────────────────────────────────
        self.ouvrir("01-image")
        C = self.cercle_trigo(centre=(0.0, 0.85), r=1.2)
        self.au_mot("Le cercle, et la verticale en 0")
        self.play(Create(C.cercle), FadeIn(C.axes), FadeIn(C.reperes), run_time=0.7)
        # ⭐ La frontière est l'axe vertical lui-même : `c_droite_cos(C, 0)` la
        # repasse en pointillé jaune pour qu'on la LISE comme une frontière, et plus
        # comme un axe. C'est tout le geste de l'épisode.
        d = self.c_droite_cos(C, 0.0)
        self.play(Create(d), run_time=0.5)
        # ⛔⛔ LES DEUX LÉGENDES NE TIENNENT PAS DANS LE CERCLE EN 9:16, ET C'EST UN
        # PIÈGE DE FORMAT. Premier jet : « cos > 0 » et « cos < 0 » posés de part et
        # d'autre du centre, à 0,62 r. Mesuré à la planche : en 9:16 le cadre fait
        # 4,5 de large (contre 14,22 en paysage) alors que la HAUTEUR du texte ne
        # change pas — un texte à 24 px y fait 1,35 d'large, pas 0,9. Les deux se
        # recouvraient au centre et mangeaient l'étiquette « I ».
        # ⭐ Un short ne met pas de légende DANS sa figure : il la met DESSOUS, sur
        # deux lignes. La règle vaut pour les quatre.
        self.au_mot("le cosinus est positif")
        m = self.c_M(C, 0.6)
        self.play(FadeIn(m), FadeIn(self.c_proj_cos(C, 0.6)), run_time=0.5)
        self.au_mot("À gauche, il est négatif")
        self.play(FadeIn(self.lettres(self.para(
            [("à droite : cos > 0", BLEU_CALCUL),
             ("à gauche : cos < 0", ROUGE_ERREUR)], -1.25, fs=26))), run_time=0.5)
        self.au_mot("On épaissit l'arc de droite")
        self.play(Create(self.c_arc_solution(C, -PI / 2, PI / 2)), run_time=1.0)
        self.add(C.reperes)     # ⛔ l'arc épais recouvre le point I : on le remonte
        self.au_fin("de moins pi sur 2 à pi sur 2")
        self.play(FadeIn(self.c_angles(C, [(PI / 2, "π/2"), (-PI / 2, "−π/2")],
                                       fs=22)))
        self.au_mot("Pas de calcul, un arc")
        self.play(FadeIn(self.para([("pas de calcul :", WHITE),
                                    ("un ARC", VERT_OK)], -2.35, fs=34)))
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
        # ⚠️ La bande libre sous les cartes est y ∈ [−2,85 ; −1,45] : mesurée à la
        # planche de S1, où un bloc posé à −1,35 s'écrivait sur la carte gagnante.
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        self.au_mot("celui qui entoure le point de départ")
        self.play(FadeIn(self.para([("l'arc à DROITE de la verticale", VERT_OK)],
                                   -1.85, fs=26)), run_time=0.4)
        self.au_mot("La réponse A est l'arc de GAUCHE")
        self.play(FadeIn(self.lettres(
            self.para([("A : l'arc de gauche (cos < 0)", ROUGE_ERREUR)],
                      -2.35, fs=26))), run_time=0.4)
        self.au_mot("celui du sinus, pas celui du cosinus")
        self.play(FadeIn(self.para([("C : le demi-cercle du HAUT", ROUGE_ERREUR)],
                                   -2.8, fs=26)), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("sin x ≥ 0", BLEU_CALCUL), ("sur [−π ; π]", WHITE),
                          ("quel intervalle ?", JAUNE_TITRE)], y=1.3, fs=34)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
