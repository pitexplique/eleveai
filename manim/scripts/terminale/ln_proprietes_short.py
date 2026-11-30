# ln_proprietes_short.py
# EleveAI — Maths Tle spé — SHORT « Le produit devient somme » (9:16), ceinture
# BLANCHE. Micro : ln_proprietes. Renvoie vers `terminale-ln-proprietes`.
#
# 6 clips. Socle : manim/scripts/terminale/ln_ecrans_short.py.
#
# ⭐ LE PAYSAGE UTILISE ln 2 + ln 3 = ln 6 ; CE SHORT UTILISE ln 1,5 + ln 2 = ln 3.
# Autre exemple, même geste (manifeste § 9.8). Les trois valeurs sont RECALCULÉES par
# `controler-maths-logarithme.py`, pas recopiées : 0,4055 · 0,6931 · 1,0986.
#
# ⛔⛔ LA FENÊTRE EST CALCULÉE POUR CET ÉCRAN, et c'est le garde-fou de E2 § 12.2 qui
# l'impose : `m_bout_a_bout` REFUSE de dessiner si une des trois abscisses sort du
# cadre — « l'élève doit VOIR les deux hauteurs coïncider, pas croire qu'elles
# coïncident hors de l'écran ». Il faut donc x jusqu'à 3, et la fenêtre de `miroir()`
# est CARRÉE : [−0,6 ; 3,6] la tient en gardant le repère orthonormé.
# ⭐ Et elle sert deux fois : sur la fenêtre standard [−1,6 ; 4,2], les trois hauteurs
# (0,41 · 0,69 · 1,10) feraient 0,24 à 0,64 d'unité Manim sur un repère de 3,4 — la
# coïncidence des deux niveaux à 1,10, qui est TOUT le propos, ne se verrait pas. Ici
# elles font 0,33 · 0,56 · 0,89. C'est la leçon de E3 § 13.1 appliquée à une fenêtre.
#
# ⛔ PIÈGE DU 9:16 (payé sur S1) : le nom d'une courbe ne se pose pas « à côté de sa
# courbe », il se pose HORS de ce que la figure dessine. Ici le bout-à-bout occupe la
# bande 1,5 ≤ x ≤ 3 : « ln » va à droite, au-delà.
#
# ⚠️ Bonne réponse : B (tirage graine 2911).
# ⚠️ TITRE AFFICHÉ ≠ TITRE DU MANIFESTE : « Multiplier en haut, additionner en bas »
#    fait 37 caractères et `pose()` le réduirait en silence à 21 px. L'écran affiche
#    « Le produit devient somme », qui tient à 30 px. ⛔ Et il ne donne pas la réponse
#    de `02` : la question porte sur une PUISSANCE (ln 9 = 2 ln 3), pas sur un produit.
#
# Rendu : bash manim/poste2/planches-logarithme.sh s2

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans_short import P, ShortLn
from charte import *

Q02 = (["ln 9 s'écrit :"],
       [("3 ln 3",), ("2 ln 3",), ("(ln 3)²",)],
       {}, "B")

LN = lambda x: float(np.log(x))


class LnProprietesShort(ShortLn):
    nom_voix = "terminale-ln-proprietes-short"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_proprietes_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Le produit devient somme", fs=30)
        self.au_mot("bout à bout")
        self.play(FadeIn(self.para([("Deux longueurs", WHITE),
                                    ("mises BOUT À BOUT,", JAUNE_TITRE),
                                    ("et le logarithme", WHITE),
                                    ("d'un produit", JAUNE_TITRE),
                                    ("apparaît", JAUNE_TITRE)], 0.7, fs=40),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : les deux hauteurs bout à bout ───────────────────
        self.ouvrir("01-image")
        # ⛔⛔ CE SEUL ÉCRAN DE LA SÉRIE N'UTILISE PAS `miroir()`, ET C'EST MESURÉ.
        # Premier jet : `miroir(cote=3,4, vmin=−0,6, vmax=3,6)`. Le repère de `miroir`
        # est ORTHONORMÉ par construction — il le doit, puisque toute la série y fait
        # des symétries d'axe y = x. Mais il impose alors la MÊME fenêtre sur les deux
        # axes : pour voir l'abscisse 3, il faut monter jusqu'à l'ordonnée 3,6 — alors
        # que les trois hauteurs de cet écran valent 0,41, 0,69 et 1,10. Mesuré à la
        # planche : **l'action occupait 26 % de la hauteur du repère**, tassée en bas
        # à droite, les trois quarts du cadre vides. La coïncidence des deux niveaux à
        # 1,10, qui est TOUT le propos, s'y lisait à peine.
        # ⭐⭐ Et l'orthonormé ne sert à RIEN ici : cet écran ne montre aucune symétrie
        # — pas de bissectrice, pas de miroir, pas de retournement. Il montre deux
        # hauteurs mises bout à bout. ⛔ Imposer une contrainte là où elle ne sert pas
        # coûte 70 % de la figure, et c'est exactement « une figure exacte qui ne
        # montre rien » (E3 § 13.1). La fenêtre est donc ajustée à ce qu'on montre :
        # x ∈ [0 ; 3,6], y ∈ [0 ; 1,3].
        # ⚠️ Le prix, et il est payé exprès : on perd le garde-fou de cadre de
        # `m_bout_a_bout`. Il est réécrit juste en dessous, en trois lignes, et il
        # LÈVE — un dessin faux qu'on ne voit pas coûte plus cher qu'un rendu refusé.
        X0, X1, Y1 = 0.0, 3.6, 1.3
        a, b = 1.5, 2.0
        for v, nom in ((a, "a"), (b, "b"), (a * b, "ab")):
            if not (X0 + 0.15 < v < X1 - 0.15):
                raise ValueError(f"l'abscisse {nom} = {v} sort du cadre "
                                 f"[{X0} ; {X1}] : la mise bout à bout ne se verrait "
                                 "pas.")
        if LN(a * b) > Y1:
            raise ValueError(f"ln(ab) = {LN(a * b):.3f} dépasse le haut du cadre.")

        # ⛔ CENTRE DÉCALÉ À DROITE DE 0,30, ET C'EST `BORDS=1` QUI L'A DIT : les
        # étiquettes « 0,5 » et « 1 » se posent À GAUCHE de l'axe vertical, donc le
        # repère occupe 0,5 de plus que sa largeur. Centré en 0 il partait à x = −2,30,
        # au-delà de la marge du 9:16 (−2,115). ⭐ C'est la leçon de E3 § 13.2 — la
        # place d'un repère dépend de la largeur de ses ÉTIQUETTES — et elle mord trois
        # fois plus vite ici, parce que le cadre fait 4,5 au lieu de 14,22.
        ax, etiq = self.plan_axes((X0, X1, 1), (0, Y1, 0.5), centre=(0.30, 1.00),
                                  w=3.40, h=2.60, grad_x=(1, 2, 3),
                                  grad_y=((0.5, "0,5"), (1, "1")))
        # ⛔ VU AU ZOOM : tracée depuis x = 0,33, la courbe vaut ln 0,33 = −1,11 et
        # SORT du repère par le bas (qui s'arrête à y = 0) — elle traversait la
        # légende posée dessous. Un repère borne ses axes, pas ce qu'on y trace.
        # ⭐ Elle part donc de 0,90, où elle vaut −0,105 : juste assez pour qu'on voie
        # qu'elle continue sous l'axe, pas assez pour atteindre le texte.
        courbe = self.courbe(ax, LN, 0.90, X1, color=BLEU_CALCUL)
        self.au_mot("Voici la courbe du logarithme")
        self.add(ax, etiq)
        self.play(Create(courbe), run_time=0.8)
        # ⛔ Le nom de la courbe HORS du bout-à-bout (qui vit entre x = 1,5 et x = 3).
        eln = self._lisible(self.t("ln", 22, BLEU_CALCUL, larg=None))
        eln.next_to(ax.c2p(3.30, LN(3.30)), UP, buff=0.10)
        self.add(self.sans_audit(eln))

        seg = lambda x, y0, y1, c: Line(ax.c2p(x, y0), ax.c2p(x, y1), color=c,
                                        stroke_width=8)
        h_a = self.sans_audit(seg(a, 0, LN(a), ORANGE_RETENUE))
        h_b = self.sans_audit(seg(b, 0, LN(b), VERT_OK))
        empile = self.sans_audit(seg(b, LN(b), LN(b) + LN(a), ORANGE_RETENUE))
        cible = self.sans_audit(seg(a * b, 0, LN(a * b), JAUNE_TITRE))

        self.au_fin("la hauteur vaut environ 0,41")
        self.play(Create(h_a), run_time=0.5)
        self.au_fin("elle vaut environ 0,69")
        self.play(Create(h_b), run_time=0.5)
        # ⭐ LES VALEURS SONT SOUS LA FIGURE, pas à côté des segments : en 9:16 un
        # « 0,41 » posé contre son trait tombe sur la courbe ou sur une graduation.
        g1 = self.para([("ln 1,5 ≈ 0,41", ORANGE_RETENUE),
                        ("ln 2 ≈ 0,69", VERT_OK)], -1.15, fs=28)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)

        self.au_mot("je la pose au sommet de la seconde")
        copie = h_a.copy()
        self.add(copie)
        self.play(Transform(copie, empile), run_time=1.0)
        # ⛔ LA SOMME PREND LA PLACE DES DEUX VALEURS, elle ne se pose pas dessous :
        # vu à la planche, la conclusion finissait SOUS la somme et l'ordre de lecture
        # était à l'envers. La bande libre ne tient que deux blocs.
        self.au_fin("Le total atteint environ 1,10")
        g2 = self.para([("0,41 + 0,69 = 1,10", JAUNE_TITRE)], -1.15, fs=30)
        self.lettres(g2)
        self.play(FadeOut(g1), FadeIn(g2), run_time=0.5)

        # ⛔ PAS de `m_valeur_axe(…, 3, "3")` ici : l'axe EST déjà gradué « 3 ». Vu à
        # la planche du premier jet — la place sous l'axe étant prise par cette
        # graduation, la méthode est passée à sa deuxième position d'essai (au-dessus)
        # et a écrit un second « 3 » EN PLEIN MILIEU de la figure, sur le trait jaune.
        self.au_mot("sa hauteur vaut exactement 1,10")
        self.play(Create(cible), run_time=0.6)
        self.play(Indicate(etiq[2], color=JAUNE_TITRE, scale_factor=1.6), run_time=0.5)

        self.au_mot("Les abscisses se sont multipliées")
        g3 = self.para([("1,5 × 2 = 3", WHITE),
                        ("× en haut, + en bas", VERT_OK)], -2.25, fs=28)
        self.lettres(g3)
        self.play(FadeIn(g3), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 30, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ Bande libre sous les cartes : y ∈ [−2,85 ; −1,45].
        self.au_mot("l'exposant sort du logarithme en facteur")
        g1 = self.para([("9 = 3², et l'exposant SORT", VERT_OK),
                        ("ln 9 = 2 ln 3 ≈ 2,20", VERT_OK)], -1.90, fs=27)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("et donne environ 1,21")
        g2 = self.para([("A : 3² pris pour 3³ — 3,30", ROUGE_ERREUR),
                        ("C : le carré SUR le ln — 1,21", ROUGE_ERREUR)], -2.72,
                       fs=24)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        # ⭐ MARGE ALLONGEE DE +3.7 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 17 mots tenait 3.00 s a l'ecran, soit 5.66 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 6.70 maintenant, soit 2.54 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=4.1)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et ln(√2),", BLEU_CALCUL),
                          ("ça s'écrit comment", WHITE),
                          ("avec ln 2 ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
