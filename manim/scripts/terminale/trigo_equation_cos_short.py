# trigo_equation_cos_short.py
# EleveAI — Maths Tle spé — SHORT « Une droite, et le cercle répond » (9:16),
# ceinture BLANCHE. Micro : trigo_equation_cos. Renvoie vers le paysage
# `trigo_equation_cos.py` (terminale-trigo-equation-cos).
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/poste2/trigo_ecrans_short.py.
#
# ⭐⭐ `01-image` MONTRE DEUX POINTS, et la question en demande UN. Ce n'est pas une
# contradiction, c'est le ressort du short : l'image installe le réflexe « il y en a
# toujours deux », et la question le prend en défaut parce que l'intervalle a changé.
# ⛔ Inacceptable dans un paysage, assumé ici — un short enseigne en dix secondes et
# vérifie qu'on a regardé.
# ⭐ Le 1/2 est CONSTRUIT par le triangle équilatéral COUCHÉ, comme partout dans la
# série : aucune valeur remarquable n'est écrite avant sa figure.
# ⚠️ Bonne réponse : C (tirage graine 2911).
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   python -m manim render -ql --disable_caching manim/scripts/terminale/trigo_equation_cos_short.py TrigoEquationCosShort -o s1-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "poste2"))

from manim import *

from trigo_ecrans_short import PI, ShortTrigo, P
from charte import *

Q02 = (["sin x = 1/2 sur [0 ; π/2].", "Il y a :"],
       [("deux, comme toujours",), ("aucune solution",), ("une seule",)],
       {}, "C")


class TrigoEquationCosShort(ShortTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_equation_cos_short_marques.json"

    nom_voix = "terminale-trigo-equation-cos-short"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Une droite, et le cercle répond", fs=30)
        self.au_mot("Combien de fois")
        self.play(FadeIn(self.para([("Un point tourne.", WHITE),
                                    ("Combien de fois", JAUNE_TITRE),
                                    ("passe-t-il à la", JAUNE_TITRE),
                                    ("même hauteur ?", JAUNE_TITRE)], 0.9, fs=42),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image ───────────────────────────────────────────────────
        self.ouvrir("01-image")
        C = self.cercle_trigo(centre=(0.0, 0.85), r=1.2)
        self.au_mot("Voilà le cercle")
        self.play(Create(C.cercle), FadeIn(C.axes), FadeIn(C.reperes), run_time=0.8)
        th = ValueTracker(0.0001)
        M = always_redraw(lambda: self.c_M(C, th.get_value()))
        ray = always_redraw(lambda: self.c_rayon(C, th.get_value()))
        self.au_mot("et le point qui tourne")
        self.add(ray, M)
        self.play(th.animate.set_value(2.2), run_time=1.1)
        self.au_mot("Sa hauteur, c'est le sinus")
        ps = always_redraw(lambda: self.c_proj_sin(C, th.get_value()))
        self.add(ps)
        self.play(th.animate.set_value(PI / 2 + 0.9), run_time=0.9)

        # ⭐ LA FIGURE AVANT LA VALEUR : le triangle équilatéral couché donne
        # sin(π/6) = 1/2. ⛔ Le 1/2 ne s'écrit qu'après.
        self.au_mot("Traçons l'horizontale à un demi")
        self.play(FadeOut(VGroup(ray, M, ps)), run_time=0.3)
        tri = self.c_equilateral_sin(C)
        self.play(Create(tri.tri), run_time=0.7)
        self.play(FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "sin"), scale=1.3))
        d = self.c_droite_sin(C, 0.5)
        self.play(FadeOut(tri), Create(d), run_time=0.7)
        self.au_fin("Elle coupe le cercle en 2 points")
        p1, p2 = self.c_M(C, PI / 6, VERT_OK), self.c_M(C, 5 * PI / 6, VERT_OK)
        self.play(FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.5)
        self.au_fin("pi sur 6, et 5 pi sur 6")
        self.play(FadeIn(self.c_angles(C, [(PI / 6, "π/6"), (5 * PI / 6, "5π/6")],
                                       fs=22)))
        self.au_mot("c'est le triangle équilatéral, couché")
        self.play(FadeIn(self.lettres(
            self.para([("le 1/2 vient du triangle", VERT_OK),
                       ("équilatéral, COUCHÉ", VERT_OK)], -1.6, fs=28))))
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
        self.au_mot("mais il est en dehors de l'intervalle")
        # ⛔⛔ MESURÉ À LA PLANCHE, ET C'EST LA COTE DU GABARIT DE SHORT : sous les
        # trois cartes, le premier espace libre commence à y = −1,45. (Calcul : tête
        # à 2,18, bas de tête 1,96 ; énoncé de 2 lignes à 28 px, bas 0,94 ; cartes à
        # partir de 0,68, trois de ~0,62 avec 0,10 d'écart → bas à −1,38.) Posé à
        # −1,35, ce bloc s'écrivait SUR la carte gagnante.
        # ⚠️ Et le bas appartient à Ti-Margo, dont le haut est vers −3,0 : la bande
        # utilisable d'un écran de réponse est donc y ∈ [−2,85 ; −1,45].
        g1 = self.para([("5π/6 est solution…", WHITE),
                        ("mais HORS de [0 ; π/2]", ROUGE_ERREUR)], -1.95, fs=28)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("On résout sur le cercle, puis on trie avec l'intervalle")
        g2 = self.para([("on résout, puis on TRIE", VERT_OK)], -2.75, fs=28)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("sin x = 1", BLEU_CALCUL), ("sur [0 ; 2π]", WHITE),
                          ("combien de solutions ?", JAUNE_TITRE)], y=1.3, fs=34)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
