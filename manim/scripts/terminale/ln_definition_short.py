# ln_definition_short.py
# EleveAI — Maths Tle spé — SHORT « Le miroir qui annule exp » (9:16), ceinture
# BLANCHE. Micro : ln_definition. Renvoie vers `terminale-ln-definition`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/ln_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE PARCOURT ln∘exp, CE SHORT PARCOURT exp∘ln — et c'est la décision du
# manifeste § 6.2. Le paysage part de x₀ = 1, monte à exp, rebondit, redescend par ln
# et retombe sur 1. Ici on part de **3**, on monte à **ln**, on rebondit, on monte à
# **exp**, on rebondit, on redescend sur **3**. Même geste, autre sens, autre nombre :
# `m_rebond(M, 3, premier="ln")` fait exactement ce circuit, et il LÈVE une erreur s'il
# sort du cadre — un rebond tronqué raconterait le contraire de ce qu'il doit montrer.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, APPLIQUÉS DÈS LE PREMIER SHORT DE LA SÉRIE :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut : 854/4,5 = 190 px par unité en largeur contre 480/8,0 = 60 en
#      hauteur, soit un facteur 3,2 — le repère devient une ellipse et le rendu
#      RÉUSSIT. Avec `-r 480,854` : 106,67 contre 106,75, égaux à 0,08 % près ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR).
#      `planches-logarithme.sh` le sait depuis aujourd'hui ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage, alors que la
#      HAUTEUR d'un texte ne change pas : un texte y occupe trois fois plus de
#      largeur relative. ⭐ Donc **un short ne met pas sa légende DANS la figure, il
#      la met dessous** — seuls les deux NOMS de courbe restent sur leurs courbes,
#      parce que la voix les désigne par leur couleur ;
#   4. la bande libre sous les trois cartes d'un écran de réponse est
#      **y ∈ [−2,85 ; −1,45]** (cote mesurée par la série sinus, § 10.7 de sa note).
#
# ⚠️ Bonne réponse : C (tirage graine 2911).
# ⚠️ TITRE AFFICHÉ ≠ TITRE DU MANIFESTE, et c'est mesuré : « Le miroir qui annule
#    l'exponentielle » fait 35 caractères, et `pose()` le RÉDUIRAIT en silence à 22 px
#    pour tenir dans les 3,90 offerts. L'écran affiche donc « Le miroir qui annule
#    exp », qui tient à 30 px — « exp » est le nom que la série donne à cette courbe
#    depuis E1, en ambre. Le titre du manifeste (R2, YouTube) ne change pas.
#
# Rendu : bash manim/poste2/planches-logarithme.sh s1

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans_short import P, ShortLn
from charte import *

Q02 = (["e^(ln 4) vaut :"],
       [("4e",), ("ln 4",), ("4",)],
       {}, "C")

E = float(np.e)
LN = lambda x: float(np.log(x))


class LnDefinitionShort(ShortLn):
    nom_voix = "terminale-ln-definition-short"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_definition_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Le miroir qui annule exp", fs=30)
        self.au_mot("un chemin qui revient")
        self.play(FadeIn(self.para([("Deux courbes,", WHITE),
                                    ("un miroir,", WHITE),
                                    ("et un chemin", JAUNE_TITRE),
                                    ("qui REVIENT", JAUNE_TITRE),
                                    ("à son départ", JAUNE_TITRE)], 0.7, fs=40),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : le rebond exp∘ln ────────────────────────────────
        self.ouvrir("01-image")
        # ⚠️ Centre et côté CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115], donc un repère de 3,4 tient avec 0,4 de chaque côté. Le badge des
        # ceintures descend à ~2,60 : le haut du repère s'arrête à 2,15.
        M = self.miroir(centre=(0.0, 0.45), cote=3.4)
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)
        # ⭐ Les deux NOMS restent sur leurs courbes : la voix dit « la courbe bleue,
        # celle du logarithme » puis « la courbe ambre » — sans le nom posé dessus,
        # l'élève n'a que la couleur, et un short se regarde une fois.
        # ⛔⛔ DEUX PLACEMENTS RATÉS AVANT CELUI-CI, ET C'EST UNE COTE DE GABARIT.
        #   · place par défaut (à gauche de la courbe, à hauteur e^1,15 ≈ 3,16) :
        #     COLLÉE à la graduation « 3 » de l'axe — on lit « 3exp ». C'est le piège
        #     de socle n° 2 du § 17.3, et le 9:16 le serre encore (repère de 3,4
        #     d'unités au lieu de 4,9) ;
        #   · décalée de 0,45 à droite : elle tombe sur le COIN HAUT-GAUCHE DU CARRÉ
        #     du rebond, barrée par un trait vert de 5 — pire qu'avant.
        # ⭐⭐ La leçon, et elle vaut pour les cinq shorts qui suivent : **en 9:16, le
        # circuit du rebond occupe toute la figure.** Un nom de courbe ne se pose donc
        # pas « à côté de sa courbe », il se pose **HORS DU CIRCUIT** — ici au-dessus
        # de lui (le carré s'arrête à y = 3), dans le coin libre entre l'axe vertical
        # et la courbe. ⚠️ Correction locale : le socle paysage sert six épisodes dont
        # les planches sont déjà regardées.
        e_exp = self.m_etiq_courbe(M, "exp", fs=22)
        e_exp.move_to(M.ax.c2p(0.75, 3.70))
        self.add(e_exp, self.m_etiq_courbe(M, "ln", fs=22))

        reb = self.m_rebond(M, 3.0, premier="ln")
        self.au_mot("Je pars de 3 sur l'axe horizontal")
        self.play(FadeIn(reb.depart, scale=2), run_time=0.3)
        self.au_fin("j'arrive à la hauteur 1,10")
        self.play(Create(reb.seg[0]), run_time=0.6)
        self.au_mot("il échange mes deux coordonnées")
        self.play(Create(reb.seg[1]), run_time=0.6)
        self.au_mot("elle me rend 3")
        self.play(Create(reb.seg[2]), run_time=0.6)
        self.au_mot("Je repasse par le miroir")
        self.play(Create(reb.seg[3]), run_time=0.5)
        self.au_fin("je suis revenu sur mon 3")
        self.play(Create(reb.seg[4]), run_time=0.6)
        self.play(FadeIn(reb.arrivee, scale=2.4), run_time=0.3)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_mot("L'exponentielle a défait")
        g = self.para([("exp a DÉFAIT", ORANGE_RETENUE),
                       ("ce que ln avait fait", BLEU_CALCUL)], -2.00, fs=30)
        self.lettres(g)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)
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
        self.q_pause(pause, rebours, "02", t0, "C")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔ La bande libre sous les cartes : y ∈ [−2,85 ; −1,45]. Deux blocs, pas
        # trois : à trois lignes de 26 px le bas tombe sur Ti-Margo.
        self.au_mot("le chemin qu'on vient de parcourir")
        g1 = self.para([("le même chemin,", VERT_OK), ("avec 4 au départ", VERT_OK)],
                       -1.90, fs=28)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("logarithme de 4 vaut environ 1,39")
        g2 = self.para([("4e ≈ 10,9   ·   ln 4 ≈ 1,39", ROUGE_ERREUR)], -2.70, fs=26)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et dans l'autre sens :", WHITE),
                          ("ln(e⁻³)", BLEU_CALCUL),
                          ("ça vaut combien ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
