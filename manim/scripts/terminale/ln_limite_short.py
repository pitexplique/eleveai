# ln_limite_short.py
# EleveAI — Maths Tle spé — SHORT « ln arrive bon dernier » (9:16), ceinture BLANCHE.
# Micro : ln_limite. Renvoie vers `terminale-ln-limite`.
#
# 6 clips. Socle : manim/scripts/terminale/ln_ecrans_short.py.
#
# ⭐ LE PAYSAGE MONTRE L'ASYMPTOTE QUI BASCULE ; CE SHORT MONTRE LA COURSE (manifeste
# § 9.8). Deux faits différents du même miroir : là-bas le comportement en 0⁺, ici la
# vitesse en +∞. ⭐ Et c'est le seul short de la série où les DEUX courbes servent en
# même temps : exp décolle, ln rampe, et la bissectrice sert d'étalon entre les deux.
#
# ⛔ `miroir()` EST INDISPENSABLE ICI, à la différence de S2 et S4 : l'écran compare
# une courbe à la DIAGONALE y = x, et une diagonale n'est à 45° que dans un repère
# orthonormé. Sans lui, « la droite est à 4 et la courbe à 1,39 » ne se verrait plus
# comme un écart. La règle de la série, posée en S4 : le miroir sert quand il y a une
# symétrie ou une diagonale ; sinon, un repère ajusté.
#
# ⛔ LES COTES DU 9:16 PAYÉES SUR S1-S4, APPLIQUÉES DÈS L'ÉCRITURE : un nom de courbe
# HORS de la figure, les valeurs SOUS la figure, et un commentaire d'écran de réponse
# posé sous les cartes QU'ON A, par `align_to`.
#
# ⚠️ Bonne réponse : C (tirage graine 2911).
# ⚠️ TITRE AFFICHÉ ≠ TITRE DU MANIFESTE (« ln gagne, mais il arrive bon dernier »,
#    36 caractères, réduit en silence). ⛔ Et le titre ne contient ni « 0 », ni « −1 »,
#    ni « −∞ » : ce sont les trois cartes de `02`.
#
# Rendu : bash manim/poste2/planches-logarithme.sh s5

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans_short import P, ShortLn
from charte import *

Q02 = (["x → 0⁺ :", "x ln x tend vers"],
       [("−∞",), ("−1",), ("0",)],
       {}, "C")

E = float(np.e)
LN = lambda x: float(np.log(x))


class LnLimiteShort(ShortLn):
    nom_voix = "terminale-ln-limite-short"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_limite_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("ln arrive bon dernier", fs=32)
        self.au_mot("il perd contre tout le monde")
        self.play(FadeIn(self.para([("Il ne s'arrête", WHITE),
                                    ("JAMAIS,", JAUNE_TITRE),
                                    ("et pourtant il perd", WHITE),
                                    ("contre tout le monde", JAUNE_TITRE)], 0.8,
                                   fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.au_mot("Les deux à la fois, c'est possible")
        self.play(FadeIn(self.para([("Les deux à la fois.", VERT_OK)], -1.0, fs=36),
                         scale=0.85), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : la course ───────────────────────────────────────
        self.ouvrir("01-image")
        # ⚠️ FENÊTRE JUSQU'À 4,6 : il faut voir l'abscisse 4 ET la diagonale à la
        # hauteur 4. ⛔ Elle reste carrée — c'est une diagonale.
        M = self.miroir(centre=(0.0, 0.55), cote=3.40, vmin=-1.4, vmax=4.6)
        self.add(M.ax, M.etiq, M.bis)
        self.au_mot("Voici les deux courbes")
        self.play(Create(M.exp), Create(M.ln), run_time=0.9)
        # ⛔ Les noms HORS du couloir où se joue la comparaison (autour de x = 4).
        e_exp = self._lisible(self.t("exp", 20, ORANGE_RETENUE, larg=None))
        # ⛔ VU À LA PLANCHE : posé en 0,20, « exp » était à 0,03 d'unité de la
        # graduation « 4 » de l'axe — on lisait « 4exp ». Déplacé à 0,75, il est à
        # 0,37 de sa courbe et à 0,51 de la graduation.
        e_exp.move_to(M.ax.c2p(0.75, 4.10))
        e_ln = self._lisible(self.t("ln", 20, BLEU_CALCUL, larg=None))
        e_ln.move_to(M.ax.c2p(2.10, 0.25))
        e_bis = self._lisible(self.t("y = x", 20, GREY_A, larg=None))
        e_bis.move_to(M.ax.c2p(3.95, 3.10))
        self.add(self.sans_audit(e_exp), self.sans_audit(e_ln),
                 self.sans_audit(e_bis))

        self.au_mot("elle est déjà sortie du cadre par le haut")
        self.play(Indicate(M.exp, color=ORANGE_RETENUE, scale_factor=1.05),
                  run_time=0.6)

        # ⭐ LA COMPARAISON EST UN SEGMENT, pas une phrase : à x = 4, on trace le
        # trait qui va de la courbe de ln jusqu'à la diagonale. C'est l'écart, et il
        # se voit — exactement ce que la voix appelle « l'écart avec la diagonale ».
        self.au_fin("est à la hauteur 4")
        p_d = self.m_pt(M, 4.0, 4.0, GREY_A)
        self.play(FadeIn(p_d, scale=2), run_time=0.3)
        self.au_fin("n'est qu'à environ 1,39")
        p_l = self.m_pt(M, 4.0, LN(4.0), BLEU_CALCUL)
        ecart = Line(M.ax.c2p(4.0, LN(4.0)), M.ax.c2p(4.0, 4.0),
                     color=ROUGE_ERREUR, stroke_width=6)
        self.play(FadeIn(p_l, scale=2), Create(self.sans_audit(ecart)), run_time=0.7)
        # ⛔ DESCENDUE DE −1,45 À −1,70 : le repère descend à −1,15 et ce bloc
        # remontait à −1,10 — il mordait le bas de la figure. Un bloc posé « sous la
        # figure » doit l'être sous SON BAS RÉEL, pas sous son centre plus une marge.
        g1 = self.para([("à x = 4 :  la droite est à 4,", WHITE),
                        ("et ln 4 ≈ 1,39", BLEU_CALCUL)], -1.70, fs=24)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)

        self.au_mot("l'écart avec la diagonale ne cesse de se creuser")
        g2 = self.para([("il monte toujours,", WHITE),
                        ("mais l'écart SE CREUSE", JAUNE_TITRE)], -2.50, fs=25)
        self.play(FadeIn(g2), run_time=0.4)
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
        self.au_mot("ne se calcule pas")
        g1 = self.para([("0 × (−∞) ne se calcule pas", ROUGE_ERREUR),
                        ("x = 0,0001  →  ≈ −0,0009", VERT_OK)], 0, fs=25)
        g1.align_to(P(0, cartes.get_bottom()[1] - 0.30), UP)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("ce n'est pas une limite")
        g2 = self.para([("B : −1/e ≈ −0,37 est un MINIMUM", ROUGE_ERREUR)], 0, fs=22)
        g2.align_to(P(0, g1.get_bottom()[1] - 0.22), UP)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        if g2.get_bottom()[1] < -2.95:
            print(f"BAS 02b : le bloc descend à {g2.get_bottom()[1]:.2f}, "
                  "sous −2,95 — il mordra Ti-Margo", flush=True)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et (ln x)/√x,", BLEU_CALCUL),
                          ("quand x → +∞ ?", JAUNE_TITRE)], y=1.3, fs=34)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
