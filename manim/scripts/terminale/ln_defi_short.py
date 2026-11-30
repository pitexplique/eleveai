# ln_defi_short.py
# EleveAI — Maths Tle spé — SHORT « Le point le plus bas » (9:16), ceinture BLANCHE.
# Micro : ln_defi. Renvoie vers `terminale-ln-defi`.
#
# 6 clips. Socle : manim/scripts/terminale/ln_ecrans_short.py.
#
# ⭐ LE PAYSAGE ÉTUDIE (ln x)/x ET CHAUFFE SUR 2x − ln x ; CE SHORT ÉTUDIE x − ln x
# (manifeste § 9.8). ⚠️ `x − ln x` est AUSSI le défi de E5 — mais pour sa LIMITE en
# +∞, pas pour son minimum. C'est volontaire, et ça fait un fil entre les deux
# épisodes : l'élève qui a vu E5 reconnaît la fonction et découvre son autre visage.
#
# ⛔ PAS DE `miroir()` : aucune symétrie ici, seulement une courbe et sa tangente
# horizontale. La règle de la série (posée en S4) : le miroir sert quand il y a une
# symétrie ou une diagonale ; sinon, un repère ajusté à ce qu'on montre. Ici
# x ∈ [0 ; 4,3] et y ∈ [0 ; 3,0] — un repère carré aurait monté à 4,3 pour une courbe
# qui vit entre 1 et 2,9.
#
# ⛔⛔ LE DOMAINE EST DANS L'ÉNONCÉ DE LA QUESTION, ET C'EST UNE DETTE DE CETTE SÉRIE.
# La coupe annulée du § 15.2 avait retiré « sur ]0 ; +∞[ » de l'énoncé de CE short,
# ce qui le désynchronisait du manifeste — et aucun instrument ne l'a vu : le
# contrôleur de voix vérifie les trois cartes, la lettre et la phrase de fin, pas que
# l'énoncé dit ce que le manifeste dit. L'énoncé le porte donc, à l'écran et dans la
# voix.
#
# ⛔ LES COTES DU 9:16 PAYÉES SUR S1-S5, APPLIQUÉES DÈS L'ÉCRITURE : le centre du
# repère décalé de la largeur de ses étiquettes, les légendes sous le BAS RÉEL de la
# figure, les commentaires de réponse posés sous les cartes qu'on a, et la tête de la
# question remontée quand l'énoncé fait deux lignes.
#
# ⚠️ Bonne réponse : A (tirage graine 2911).
# ⚠️ TITRE AFFICHÉ ≠ TITRE DU MANIFESTE (« Le point le plus bas d'une courbe qui
#    monte », 43 caractères). ⛔ Et il ne contient ni « 1 », ni « 0 », ni « −1 ».
#
# Rendu : bash manim/poste2/planches-logarithme.sh s6

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans_short import P, ShortLn
from charte import *

Q02 = (["f(x) = x − ln x sur ]0 ; +∞[.", "Son minimum vaut :"],
       [("1",), ("0",), ("−1, en x = 1",)],
       {"y_tete": 2.55}, "A")

E = float(np.e)
LN = lambda x: float(np.log(x))
F = lambda x: x - float(np.log(x))


class LnDefiShort(ShortLn):
    nom_voix = "terminale-ln-defi-short"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_defi_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Le point le plus bas", fs=34)
        self.au_mot("Où est son point le plus bas")
        self.play(FadeIn(self.para([("Une courbe qui part", WHITE),
                                    ("de l'infini,", WHITE),
                                    ("redescend,", JAUNE_TITRE),
                                    ("puis remonte.", JAUNE_TITRE)], 0.9, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.au_mot("La dérivée le trouve en trois lignes")
        self.play(FadeIn(self.para([("La dérivée le trouve", VERT_OK),
                                    ("en trois lignes.", VERT_OK)], -1.0, fs=32),
                         scale=0.85), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la tangente horizontale ─────────────────────────
        self.ouvrir("01-image")
        X0, X1, Y1 = 0.0, 4.3, 3.0
        # ⚠️ Centre décalé à droite de 0,30 : les étiquettes « 1 » et « 2 » se posent
        # à GAUCHE de l'axe vertical (leçon de S2).
        ax, etiq = self.plan_axes((X0, X1, 1), (0, Y1, 1), centre=(0.30, 0.80),
                                  w=3.40, h=2.60, grad_x=(1, 2, 3, 4),
                                  grad_y=((1, "1"), (2, "2")))
        # ⛔ La courbe commence à 0,062, où f vaut 2,84 : juste sous le haut du cadre.
        # Plus à gauche elle en sortirait, et un repère borne ses axes, pas ce qu'on
        # y trace (leçon de S2).
        courbe = self.courbe(ax, F, 0.062, X1, color=BLEU_CALCUL)
        self.add(ax, etiq)
        self.au_mot("Voici la courbe")
        self.play(Create(courbe), run_time=1.1)
        ef = self._lisible(self.t("f(x) = x − ln x", 20, BLEU_CALCUL, larg=None))
        # ⛔ VU À LA PLANCHE : posée en 2,55 l'étiquette était à 0,32 d'unité de la
        # branche droite qui remonte, et son « x » final était touché. Décalée à 2,15,
        # elle en est à 0,55 — et la branche GAUCHE, à cette hauteur, est en x = 0,10.
        ef.move_to(ax.c2p(2.15, 2.60))
        self.add(self.lettres(ef))

        self.au_mot("la courbe part très haut")
        fl = Arrow(ax.c2p(0.55, 1.30), ax.c2p(0.14, 2.45), color=ORANGE_RETENUE,
                   stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.22)
        self.play(GrowArrow(self.sans_audit(fl)), run_time=0.5)

        self.au_mot("il y a un point où la tangente est horizontale")
        tg = Line(ax.c2p(0.35, 1.0), ax.c2p(1.85, 1.0), color=JAUNE_TITRE,
                  stroke_width=6)
        self.play(Create(self.sans_audit(tg)), run_time=0.7)
        self.play(FadeIn(self.pt(ax, 1.0, 1.0, VERT_OK, r=0.10), scale=2),
                  run_time=0.35)

        self.au_mot("C'est là que la dérivée s'annule")
        g1 = self.para([("la tangente est HORIZONTALE", JAUNE_TITRE)], -1.05, fs=25)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("le point le plus bas de toute la courbe")
        g2 = self.para([("f ′ s'y annule :", WHITE),
                        ("c'est le point le plus bas", VERT_OK)], -1.95, fs=26)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 26, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        self.au_mot("négative avant, positive après")
        g1 = self.para([("f ′(x) = 1 − 1/x  s'annule en 1", WHITE),
                        ("négative avant, positive après", VERT_OK)], 0, fs=24)
        g1.align_to(P(0, cartes.get_bottom()[1] - 0.30), UP)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("Le minimum vaut donc 1")
        g2 = self.para([("f(1) = 1 − ln 1 = 1", JAUNE_TITRE)], 0, fs=26)
        g2.align_to(P(0, g1.get_bottom()[1] - 0.22), UP)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        if g2.get_bottom()[1] < -2.95:
            print(f"BAS 02b : le bloc descend à {g2.get_bottom()[1]:.2f}, "
                  "sous −2,95 — il mordra Ti-Margo", flush=True)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et le minimum", WHITE),
                          ("de x − 2 ln x,", BLEU_CALCUL),
                          ("où et combien ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
