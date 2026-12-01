# der_somme_produit_quotient.py
# EleveAI — Maths Tle spé — paysage « Un sandwich de plus, combien de bénéfice en
# plus ? » (16:9), ceinture VERTE. Micro du coach : derivation_somme_produit_quotient
# (notion derivation_fonction). Épisode 2 sur 8 de « DÉRIVATION ET VARIATIONS ».
# Centre : argent-budget (liste fermée lib/videos/centres-interet.ts, 15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question du vingt-et-unième sandwich ;
#   · 01-situation  : la recette (droite bleue) et les coûts (courbe rouge) ;
#   · 02-idee       : LA SOMME — les deux pentes se soustraient : 6 − 4 = 2 € ;
#   · 03-theoreme   : ⭐⭐ LE RECTANGLE QUI GRANDIT — deux bandes, donc deux termes ;
#   · 04/04b        : question-pause n° 1 ((x² ln x)′ → réponse B) ;
#   · 05-appliquer  : LE QUOTIENT — le coût moyen C(x)/x, et M ′(10) = −0,4 € ;
#   · 06-piege      : (uv)′ ≠ u′v′, RÉFUTÉ PAR UN NOMBRE (80 contre 48) ;
#   · 07/07b        : question-pause n° 2 (((2x+1)/x)′ → réponse C) ;
#   · 08-rediger    : la copie, quatre lignes ;
#   · 09/09b        : le défi — (x² + 1)(x − 3) et x/(x + 1) ;
#   · 10-finale / 11-abonne.
#
# ⭐⭐ LE GESTE DE L'ÉPISODE : (uv)′ NE S'ÉCRIT QU'APRÈS LE RECTANGLE. Les deux bandes
#   sont créées UNE PAR UNE, et la formule paraît quand la seconde est posée — c'est
#   elle qui explique le « deux termes », et une formule donnée avant le dessin ne
#   serait qu'une recette.
# ⚠️ Bonne réponse : 04 → B, 07 → C (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔ Les trois cas sont DISTINCTS, et aucun instrument ne le vérifie : `02-idee` traite
#   la différence R − C, `04` le produit x² ln x, `05` le quotient C(x)/x, `07` le
#   quotient (2x + 1)/x, et le short traite x eˣ.
#
# ⚠️⚠️ L'ÉCHELLE DU SNACK N'EST PAS CELLE D'UNE COURBE DE COURS, ET C'EST MESURÉ :
#   x va jusqu'à 62 sandwichs et y jusqu'à 380 euros. Deux conséquences qu'il faut
#   garder en tête en relisant ce fichier :
#   · `demi=` de `g_tangente` est en unités de DONNÉES : un `demi=1` y ferait un trait
#     de 1 sandwich de large, invisible. Les tangentes de cet écran prennent demi = 9 ;
#   · ⛔⛔ CETTE LIGNE DISAIT UNE CHOSE FAUSSE, ET ELLE A COÛTÉ TROIS MARQUEURS. Elle
#     affirmait que le triangle de pente de `02-idee` (dx = 1 sandwich, dy = 6 €)
#     « se voit très bien » parce que son côté vertical est 6 fois plus long que
#     l'horizontal. C'est vrai du RAPPORT et faux de la TAILLE : sur la vue
#     d'ensemble, les deux côtés mesuraient 0,081 et 0,066 unité Manim, donc le
#     triangle était un POINT et ses quatre étiquettes s'empilaient
#     (`RECOUVREMENT triangle_dy « +4 € »`, deux `PLACE n° 3/3`). ⭐ Le § 4.1
#     autorise un repère non orthonormé — il n'autorise pas une figure invisible.
#     `02-idee` a donc sa propre fenêtre, zoomée sur x ∈ [17 ; 24] (voir `snack`).
#
# Rendu : bash manim/poste2/dry-derivation.sh e2

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

Q04 = (["La dérivée de x² ln x vaut :"],
       [("2x × 1/x, on multiplie", "les deux dérivées"), ("2x ln x + x",),
        ("2x ln x + x² ln x,", "sans dériver ln")],
       {"fs_enonce": 30}, "B")

Q07 = (["La dérivée de (2x + 1)/x vaut :"],
       [("2, on dérive le haut", "et le bas séparément"),
        ("1/x², sans le moins",), ("−1/x²",)],
       {"fs_enonce": 28}, "C")

RECETTE = lambda x: 6.0 * float(x)
COUT = lambda x: 0.05 * float(x) ** 2 + 2.0 * float(x) + 45.0


class DerSommeProduitQuotient(EcransDer):
    nom_voix = "terminale-der-somme-produit-quotient"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_somme_produit_quotient_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Somme, produit, quotient", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_fin("Il vend 20 sandwichs par jour")
        h = self.lettres(self.t("20 sandwichs par jour", 42, ORANGE_RETENUE))
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("combien de bénéfice en plus")
        b = self.t("un de plus : combien de bénéfice en plus ?", 40, BLEU_CALCUL,
                   larg=11.4)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def snack(self, centre=(-3.30, 0.0), w=5.0, h=4.2, xr=(0, 62), yr=(0, 380),
              pas=(10, 100), grad_x=(20, 40, 60), grad_y=(100, 200, 300)):
        """Le repère du snack : euros en fonction du nombre de sandwichs.
        ⚠️ DEUX courbes dans un seul `graphe` : `graphe` n'en trace qu'une (`G.cf`),
        donc la seconde est ajoutée à la main et INSCRITE dans `G.courbes` — sinon
        `g_effacer` la laisserait à l'écran, ce qui est le piège n° 1 du socle voisin.

        ⭐⭐ LA FENÊTRE EST UN ARGUMENT, ET C'EST UNE CORRECTION MESURÉE (01/12).
        Les deux écrans qui se servent de ce repère ne regardent pas la même chose :
        `01-situation` montre les 62 sandwichs de la journée, `02-idee` montre UN
        sandwich de plus à 20. Sur la vue d'ensemble, un pas de 1 sandwich fait
        0,081 unité Manim et une montée de 6 € en fait 0,066 : le triangle de pente
        de `02-idee` était un POINT, et ses quatre étiquettes s'empilaient les unes
        sur les autres (`RECOUVREMENT triangle_dy « +4 € »` + deux `PLACE n° 3/3`).
        ⛔ Et l'en-tête de ce fichier affirmait le contraire — « le côté vertical est
        6 fois plus long que l'horizontal, ce qui se voit très bien ». C'est vrai du
        RAPPORT, et faux de la TAILLE : 6 fois plus long que presque rien, c'est
        presque rien. Le § 4.1 autorise un repère non orthonormé, il n'autorise pas
        une figure invisible.
        """
        G = self.graphe(RECETTE, (xr[0], xr[1], pas[0]), (yr[0], yr[1], pas[1]),
                        fp=lambda x: 6.0, centre=centre, w=w, h=h, grad_x=grad_x,
                        grad_y=grad_y, trace=(xr[0], xr[1]))
        G.cout = self.courbe(G.ax, COUT, xr[0], xr[1], color=ROUGE_ERREUR)
        G.courbes.append(G.cout)
        return G

    def snack_cout(self, G, xr, yr, centre=(-3.30, 0.0), w=5.0, h=4.2):
        """⭐⭐ UNE POIGNÉE DONT `f` EST LA COURBE DES COÛTS, pour y poser un triangle
        de pente. ⛔ Elle existe parce que `g_triangle_pente` et `g_tangente` lisent
        `G.f` et `G.fp` — la RECETTE ici — et qu'aucun argument ne permet de changer
        le point de contact. Le triangle « C ′(20) = 4 » se posait donc sur la DROITE
        BLEUE, au même point que celui de la recette : d'où la collision de leurs
        étiquettes, et d'où une figure qui contredisait sa propre voix (« Sur la
        courbe rouge, à 20 sandwichs, je monte de 4 »).

        ⭐ Même géométrie, donc `c2p` identique : le triangle tombe exactement sur la
        courbe rouge déjà tracée par `snack()`. ⛔ Ses axes ne sont JAMAIS ajoutés à
        la scène — seule la poignée sert.
        ⭐⭐ ET ELLE PARTAGE LE REGISTRE D'ÉTIQUETTES DE `G`, ce qui est le point le
        plus important : `_g_etiq` vérifie les collisions contre `G.etiquettes`, et
        deux poignées avec deux registres séparés ne verraient pas leurs étiquettes
        respectives. Un garde-fou dédoublé est un garde-fou désarmé.
        ⛔ Pas de graduations : celles de `G` sont déjà à l'écran, et les redoubler
        les ferait se chevaucher elles-mêmes.
        """
        Gc = self.graphe(COUT, (xr[0], xr[1], 1), (yr[0], yr[1], 10),
                         fp=lambda x: 0.1 * float(x) + 2.0, centre=centre, w=w, h=h,
                         trace=(xr[0], xr[1]))
        Gc.etiquettes = G.etiquettes
        return Gc

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le snack de Lucas", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.snack()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        sand = self.t("x : sandwichs", 24).next_to(G.ax.c2p(52, 0), DOWN, buff=0.40)
        euro = self.t("euros", 24).next_to(G.ax.c2p(0, 360), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(sand)), FadeIn(self.sans_audit(euro)))

        self.au_fin("c'est la droite bleue")
        self.play(Create(G.cf), run_time=0.8)
        # ⛔⛔ « R : 6x » POSÉE À x = 50 ÉTAIT TRAVERSÉE PAR LA COURBE ROUGE, et le
        # trait coupait l'étiquette sur le deux-points : ça se lit comme une barre
        # oblique, dans l'épisode même qui oppose la recette aux coûts. Vu à la
        # planche `-ql` au zoom ×8 (01/12), et par RIEN d'autre : `_g_etiq` ne
        # compare qu'aux TEXTES enregistrés, donc l'étiquette est passée à l'essai
        # n° 1, sans un `PLACE` ni un `RECOUVREMENT`. Une courbe est invisible au
        # registre.
        # ⭐⭐ ET AUCUNE ABSCISSE NE SAUVAIT « R : 6x » — c'est démontré, pas essayé.
        # Le socle pose l'étiquette en haut à droite de (a ; 6a), donc sa boîte
        # couvre x ∈ [a + 1,5 ; a + 13,9] sandwichs et démarre 10,9 € au-dessus de
        # la droite. Il faudrait C(a + 13,9) < 6a + 10,9, c'est-à-dire
        # 0,05a² − 2,61a + 71,6 < 0 : le discriminant vaut −3003, l'inéquation n'a
        # AUCUNE solution. Les deux courbes ne s'écartent jamais de plus de 35 €
        # (0,39 unité Manim, en x = 40), et la boîte en demande 0,37 de haut.
        # ⭐ Le levier n'est donc pas la place, c'est la LARGEUR. Avec « R » seule
        # (0,26 au lieu de 1,0), la même inéquation devient a² − 70,6a + 893 < 0,
        # vraie pour a entre 16,5 et 54,1 : on pose à x = 40, là où l'écart entre
        # les deux courbes est maximal, donc au milieu de la plage qui marche.
        # ⚠️ Et on ne perd rien : « R(x) = 6x » est écrit en toutes lettres dans la
        # colonne de droite, et `02-idee` nomme déjà cette courbe « R ».
        self.play(FadeIn(self.g_etiq_courbe(G, "R", x=40)), run_time=0.3)
        b1 = self.pile([self.t("recette :  R(x) = 6x", 28, BLEU_CALCUL)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("et c'est la courbe rouge")
        self.play(Create(G.cout), run_time=0.9)
        # ⛔⛔ L'ÉTIQUETTE « C » ÉTAIT POSÉE À x = 56, ET LE SOCLE A CRIÉ
        # `RECOUVREMENT … aucune des 5 places n'est libre` (01/12). La cause n'est pas
        # le placement, c'est l'ABSCISSE : les deux courbes se croisent à 13,5 et à
        # 66,5, donc à x = 56 elles sont à 22 € l'une de l'autre, soit 0,24 unité
        # Manim — et l'étiquette de la recette, posée alors à x = 50, occupait tout le
        # couloir. Les cinq essais ont échoué, et le socle a posé « C » PAR-DESSUS.
        # ⚠️ Et rien d'autre ne l'aurait vu : `BORDS=1` surveille ce qui dépasse,
        # `SERRE` n'existe pas dans ce socle, et un texte écrit sur une courbe est
        # invisible à tous les instruments.
        # ⭐ L'écart entre les deux courbes est MAXIMAL en x = 40 (6 − (0,1x + 2) = 0),
        # où il vaut 35 €. On étiquette donc à x = 34, sous la courbe : l'essai n° 1
        # passe, et le texte tombe dans la bande libre entre la courbe rouge et l'axe.
        self.play(FadeIn(self.g_etiq_courbe(G, "C", x=34, color=ROUGE_ERREUR,
                                            dessous=True)), run_time=0.3)
        b2 = self.sous(self.pile([self.t("coûts :", 28, ROUGE_ERREUR),
                                  self.t("C(x) = 0,05x² + 2x + 45", 26,
                                         ROUGE_ERREUR)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("Lucas perd de l'argent")
        self.play(FadeIn(self.g_pt(G, 13.54, RECETTE(13.54), JAUNE_TITRE), scale=2),
                  run_time=0.3)
        b3 = self.sous(self.pile([self.t("sous 13 : il PERD", 26, ROUGE_ERREUR),
                                  self.t("au-delà : il gagne", 26, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("ce que lui rapporte le vingt-et-unième")
        self.play(Create(self.g_frontiere(G, "x", 20.0, color=GREY_A, sw=3)),
                  run_time=0.5)
        fin = self.sous(self.pile([self.t("il en vend 20 :", 28, JAUNE_TITRE),
                                   self.t("et le 21ᵉ ?", 28, JAUNE_TITRE)], 0), b3)
        self.lettres(fin)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les deux pentes se soustraient", 34)
        self.play(Write(titre), run_time=0.5)

        # ⭐⭐ ZOOMÉ SUR LE VINGT-ET-UNIÈME SANDWICH, ET C'EST LA CORRECTION DU 01/12.
        # Cet écran ne parle pas de la journée de Lucas, il parle d'UN sandwich de
        # plus à 20 : sa fenêtre est donc celle-là. Mesure du gain, sur les deux
        # côtés du triangle de pente :
        #   · vue d'ensemble (62 sandwichs, 380 €) : +1 fait 0,081 unité Manim et
        #     +6 € en fait 0,066 — un point, dont les étiquettes s'empilaient ;
        #   · ici (7 sandwichs, 60 €) : +1 fait 0,714 et +6 € fait 0,420. Visible,
        #     et les quatre étiquettes des deux triangles sont à plus de 0,56 les
        #     unes des autres, le seuil de `_chevauche` pour ces tailles.
        # ⭐ Et les deux courbes s'écartent de 15 € en x = 20, soit 1,05 unité : la
        # soustraction des pentes se VOIT, ce qui est tout le propos de l'écran.
        XR, YR = (17, 24), (90, 150)
        G = self.snack(xr=XR, yr=YR, pas=(1, 10), grad_x=(18, 20, 22),
                       grad_y=(100, 120, 140))
        self.add(G.ax, G.etiq, G.cf, G.cout)
        # ⚠️ x = 22,5 et non 50 : 50 est HORS de la fenêtre zoomée, et `_g_etiq`
        # aurait rejeté ses six essais l'un après l'autre avant de poser l'étiquette
        # hors cadre — un SVG coupe ce qui dépasse sans un mot.
        self.add(self.g_etiq_courbe(G, "R", x=22.5))

        self.au_fin("la différence des dérivées")
        b1 = self.pile([self.t("B = R − C", 34, VERT_OK),
                        self.t("donc  B ′ = R ′ − C ′", 30, VERT_OK)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LES DEUX TRIANGLES DE PENTE, et c'est le geste de l'écran : un sandwich
        # de plus rapporte 6 € et coûte 4 €. ⚠️ dx = 1 (un sandwich) sur un axe qui va
        # jusqu'à 62 : le côté horizontal est minuscule, le vertical fait 6 € — c'est
        # lisible parce que les DEUX côtés portent leur valeur écrite (§ 4.1).
        self.au_fin("je monte de 6")
        self.play(FadeIn(self.g_triangle_pente(G, 20.0, 1.0, pente=6.0,
                                               texte_dx="+1", texte_dy="+6 €",
                                               color=BLEU_CALCUL, fs=22)),
                  run_time=0.6)
        b2 = self.sous(self.t("R ′ = 6, partout", 28, BLEU_CALCUL), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⛔⛔ CE TRIANGLE ÉTAIT POSÉ SUR LA DROITE BLEUE, ET LA VOIX DIT LE CONTRAIRE :
        # « Sur la courbe rouge, à 20 sandwichs, je monte de 4 ». `g_triangle_pente`
        # lit `G.f`, c'est-à-dire la RECETTE, donc son point de contact était
        # (20 ; 120) — exactement celui du triangle bleu. D'où leurs deux « +1 »
        # confondus (`PLACE n° 3/3`) et « +4 € » écrit par-dessus « +6 € »
        # (`RECOUVREMENT`). ⭐ Une collision d'étiquettes était ici le SYMPTÔME d'une
        # figure fausse, pas un problème de placement : le remède est de poser le
        # triangle où la voix le dit.
        Gc = self.snack_cout(G, XR, YR)
        self.au_fin("c'est C prime de 20")
        self.play(FadeIn(self.g_triangle_pente(Gc, 20.0, 1.0, pente=4.0,
                                               texte_dx="+1", texte_dy="+4 €",
                                               color=ROUGE_ERREUR, fs=22)),
                  run_time=0.6)
        b3 = self.sous(self.t("C ′(20) = 4", 28, ROUGE_ERREUR), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("soit 2 euros")
        b4 = self.sous(self.pile([self.t("6 − 4 = 2", 34, VERT_OK),
                                  self.t("le 21ᵉ sandwich", 26, VERT_OK),
                                  self.t("rapporte 2 €", 26, VERT_OK)], 0), b3,
                       buff=0.26)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Deux bandes, deux termes", 38)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("La somme, tu la connais")
        b0 = self.pile([self.t("(u + v)′ = u ′ + v ′", 32, VERT_OK)], 2.6)
        self.lettres(b0)
        self.play(FadeIn(b0))

        # ⭐⭐ LE RECTANGLE : les deux bandes sont créées UNE PAR UNE, et la formule ne
        # paraît qu'APRÈS la seconde. ⛔ Un `Create` sur le groupe entier dirait
        # « deux termes » avant que la voix ait montré pourquoi, et c'est tout ce que
        # cet écran refuse.
        R = self.rect_produit(u=2.0, v=1.4, du=0.55, dv=0.42, centre=(-3.8, -0.4),
                              k=1.30)
        boite = R[0]
        self.au_fin("son aire vaut u fois v")
        self.play(FadeIn(boite.base), FadeIn(boite.cadre), FadeIn(boite.etiq_u),
                  FadeIn(boite.etiq_v), run_time=0.6)
        b1 = self.sous(self.t("aire = u × v", 28, BLEU_CALCUL), b0)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("de hauteur v")
        self.play(FadeIn(boite.bande_u), FadeIn(boite.etiq_du), run_time=0.5)
        b2 = self.sous(self.t("bande 1 :  u ′ × v", 28, ORANGE_RETENUE), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("de hauteur v prime")
        self.play(FadeIn(boite.bande_v), FadeIn(boite.etiq_dv), run_time=0.5)
        b3 = self.sous(self.t("bande 2 :  u × v ′", 28, VIOLET_ACCENT), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("il est tellement petit qu'il disparaît")
        self.play(FadeIn(boite.coin), run_time=0.4)
        self.play(boite.coin.animate.set_opacity(0.10), run_time=0.5)

        # ⭐ LES DEUX FORMULES NE S'ÉCRIVENT QU'ICI.
        self.au_fin("u prime v plus u v prime")
        e1 = self.sous(self.lettres(self.t("(u v)′ = u ′v + u v ′", 34, VERT_OK)), b3,
                       buff=0.34)
        self.play(FadeIn(e1, scale=1.15))
        self.au_fin("le tout sur v au carré")
        e2 = self.sous(self.lettres(self.t("(u/v)′ = (u ′v − u v ′)/v²", 28, VERT_OK)),
                       e1, buff=0.26)
        self.play(FadeIn(e2))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA FIGURE EST LE RECTANGLE NU, SANS SES DEUX BANDES NOMMÉES. Montrer les
        # bandes étiquetées « u ′v » et « u v ′ » donnerait la structure de la réponse
        # — deux termes, et lesquels. Le rectangle seul rappelle qu'il y a une aire ;
        # il ne dit pas combien de bandes elle gagne.
        R = self.rect_produit(u=1.7, v=1.2, du=0.0, dv=0.0, centre=(-4.4, 0.2),
                              k=1.25)
        self.add(R[0].base, R[0].cadre, R[0].etiq_u, R[0].etiq_v)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "B")
        return cartes, pause, rebours, R

    def reponse_1(self, cartes, pause, rebours, R):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ Le rectangle de la question est effacé : sans ça les lignes de calcul
        # s'écriraient par-dessus. ⚠️ `rect_produit` ne passe PAS par `g_effacer` (il
        # n'a pas de repère) : on efface le groupe, qui est un vrai VGroup de la scène.
        self.play(FadeOut(R), run_time=0.3)
        self.au_mot("v prime vaut 1 sur x")
        g1 = self.gauche(self.pile([self.t("u = x²        u ′ = 2x", 30, BLEU_CALCUL),
                                    self.t("v = ln x     v ′ = 1/x", 30,
                                           VIOLET_ACCENT)], 2.1), 2.1, xmax=6.1)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("fois 1 sur x")
        g2 = self.gauche(self.lettres(self.t("2x·ln x  +  x² × 1/x", 36, VERT_OK)),
                         0.7, xmax=6.1)
        self.play(FadeIn(g2))
        self.au_fin("ça fait simplement x")
        g3 = self.gauche(self.lettres(self.t("= 2x ln x + x", 44, VERT_OK)), -0.4,
                         xmax=5.4)
        self.play(FadeIn(g3, scale=1.15))
        self.au_mot("l'erreur la plus fréquente du chapitre")
        g4 = self.gauche(self.pile([self.t("A multiplie les dérivées", 26,
                                           ROUGE_ERREUR),
                                    self.t("C garde ln sans le dériver", 26,
                                           ROUGE_ERREUR)], 0), -1.8, xmax=6.2)
        self.play(FadeIn(g4))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le coût d'un sandwich", 38)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ PAS LE REPÈRE DU SNACK ICI : le coût MOYEN vaut 6,5 € à 10 sandwichs,
        # soit 0,02 de la hauteur d'un axe qui monte à 380. Un repère à l'échelle du
        # coût moyen est un autre repère — et c'est le même raisonnement que le
        # dézoom de E1 `05-appliquer` : on change la fenêtre, pas la figure.
        M = lambda x: COUT(x) / float(x)
        # ⛔⛔ LE TRACÉ DÉMARRAIT À 4,0 ET SORTAIT DE LA FENÊTRE : le garde
        # `HORS-FENETRE` du socle a crié `f(4.00) = 13.45` pour une fenêtre qui monte
        # à 12 (01/12). Une courbe tronquée reste une courbe, et un SVG coupe ce qui
        # dépasse sans un mot — c'est exactement le défaut que ce garde existe pour
        # dire. ⭐ Le seuil est CALCULÉ, pas tâtonné : M(x) = 12 s'écrit
        # 0,05x² − 10x + 45 = 0, dont la racine utile est x = 4,606. On démarre donc
        # à 4,8, où M vaut 11,62.
        # ⛔ Et on ne monte PAS la fenêtre à 14, qui serait l'autre remède : E2 a déjà
        # payé deux `BORD` sur cet écran et sur `02-idee` parce que les graduations
        # « 100 / 200 / 300 » partaient à x = −6,80 pour une marge à 6,68 — une
        # étiquette de 3 caractères ne tient pas là où une de 1 caractère tenait.
        # Changer la fenêtre, c'est rouvrir cette famille ; déplacer le départ du
        # tracé ne touche aucune graduation.
        G = self.graphe(M, (0, 62, 10), (0, 12, 2), centre=(-3.45, 0.0), w=5.0, h=4.0,
                        grad_x=(10, 30, 60), grad_y=(5, 10), trace=(4.8, 62))
        self.add(G.ax, G.etiq)
        self.au_mot("le coût total divisé par le nombre de sandwichs")
        self.play(Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.g_etiq_courbe(G, "C(x)/x", x=48)), run_time=0.3)

        b1 = self.pile([self.t("M(x) = C(x)/x", 32, BLEU_CALCUL)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_fin("et v prime vaut 1")
        b2 = self.sous(self.pile([self.t("u = 0,05x² + 2x + 45", 24),
                                  self.t("u ′ = 0,1x + 2", 24),
                                  self.t("v = x        v ′ = 1", 24)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_fin("le tout sur x au carré")
        b3 = self.sous(self.lettres(self.t("M ′(x) = (0,05x² − 45)/x²", 26, VERT_OK)),
                       b2, buff=0.30)
        self.play(FadeIn(b3))

        self.au_fin("cela fait moins 0,4 euro")
        self.play(Create(self.g_tangente(G, 10.0, demi=9.0)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 10.0, M(10.0), VERT_OK), scale=2), run_time=0.3)
        b4 = self.sous(self.pile([self.t("M ′(10) = −0,4 €", 30, VERT_OK),
                                  self.t("le coût moyen BAISSE", 26, VERT_OK)], 0),
                       b3, buff=0.28)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE FIGURE, ET C'EST MESURÉ : cet écran est une RÉFUTATION PAR UN
        # NOMBRE, et elle tient en cinq lignes de calcul. x⁵ vaut 32 en x = 2 et 243
        # en x = 3 : aucune fenêtre ne montre à la fois la courbe et sa dérivée
        # d'ordre 4 sans écraser l'une des deux. ⭐ Le nombre, lui, se lit d'un coup.
        self.au_fin("ce n'est pas multiplier les dérivées")
        d = self.lettres(self.t("(u v)′  ≠  u ′ × v ′", 46, ROUGE_ERREUR))
        self.play(FadeIn(d.move_to(P(-0.4, 2.5))))

        self.au_fin("dont la dérivée est 5 x puissance 4")
        g1 = self.gauche(self.pile([self.t("u = x²   et   v = x³", 30),
                                    self.t("u v = x⁵   donc   (u v)′ = 5x⁴", 30,
                                           VERT_OK)], 1.3), 1.3, xmax=7.4,
                         x0=-6.0)
        self.lettres(g1)
        self.play(FadeIn(g1))

        self.au_fin("soit 6 x au cube")
        g2 = self.gauche(self.t("u ′ × v ′ = 2x × 3x² = 6x³", 30, ROUGE_ERREUR),
                         0.1, xmax=7.4, x0=-6.0)
        self.lettres(g2)
        self.play(FadeIn(g2))

        self.au_mot("ne sont même pas du même degré")
        g3 = self.gauche(self.t("puissance 4 contre puissance 3 : même pas le même degré",
                                28, JAUNE_TITRE, larg=11.4), -0.8, xmax=7.4, x0=-6.0)
        self.lettres(g3)
        self.play(FadeIn(g3))

        self.au_fin("et le faux en fait 48")
        g4 = self.gauche(self.pile([self.t("en x = 2 :   vrai 80", 30, VERT_OK),
                                    self.t("                faux 48", 30,
                                           ROUGE_ERREUR)], 0), -2.0, xmax=7.4,
                         x0=-6.0)
        self.lettres(g4)
        self.play(FadeIn(g4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ LA COURBE EST LÀ, ET ELLE NE RÉFUTE RIEN — arbitrage pesé. (2x+1)/x
        # s'écrit aussi 2 + 1/x : la courbe DESCEND, ce qui réfuterait la carte B
        # (« sans le moins ») à l'œil. ⛔ On ne trace donc PAS la courbe ici. La
        # figure se borne au rappel des deux formules ? Non : ce serait donner la
        # structure. ⭐ L'écran de question n'a donc AUCUNE figure, et c'est le bon
        # choix : la donnée tient dans l'énoncé.
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            largeur=6.0, xl=0.6,
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, None

    def reponse_2(self, cartes, pause, rebours, _):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔ Les cartes occupent 6,0 de large à partir de x = 0,6 : la colonne de
        # gauche doit donc s'arrêter AVANT x = 0,4, et pas à 6,2 comme ailleurs.
        self.au_mot("v prime vaut 1")
        g1 = self.gauche(self.pile([self.t("u = 2x + 1    u ′ = 2", 26),
                                    self.t("v = x              v ′ = 1", 26)], 2.2),
                         2.2, xmax=0.3, x0=-6.4)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("il reste moins 1")
        g2 = self.gauche(self.pile([self.t("2·x − (2x + 1)·1", 26, BLEU_CALCUL),
                                    self.t("= 2x − 2x − 1 = −1", 26, BLEU_CALCUL)], 0),
                         0.6, xmax=0.3, x0=-6.4)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("moins 1 sur x au carré")
        g3 = self.gauche(self.lettres(self.t("−1/x²", 46, VERT_OK)), -0.8, xmax=0.3,
                         x0=-6.4)
        self.play(FadeIn(g3, scale=1.2))
        # ⭐ LA COURBE ARRIVE MAINTENANT : à l'écran de question elle aurait réfuté la
        # carte B, ici elle PROUVE le signe.
        self.au_fin("sa dérivée est donc négative partout")
        G = self.graphe(lambda x: 2.0 + 1.0 / float(x), (0, 4.2, 1), (0, 5.2, 1),
                        centre=(-3.4, -2.3), w=2.6, h=1.5, grad_x=(1, 4),
                        trace=(0.42, 4.2), color=ROUGE_ERREUR)
        self.play(Create(G.ax), Create(G.cf), run_time=0.6)
        g4 = self.t("2 + 1/x DESCEND", 24, ROUGE_ERREUR)
        self.lettres(g4)
        self.play(FadeIn(g4.next_to(G.ax, RIGHT, buff=0.22)))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        lignes = [("On nomme :  u = …   v = …   puis  u ′ = …   v ′ = …",
                   "puis u prime égale et v prime égale"),
                  ("Produit :  (u v)′ = u ′v + u v ′",
                   "la dérivée de u fois v est u prime v plus u v prime"),
                  ("Quotient :  (u/v)′ = (u ′v − u v ′)/v²",
                   "u prime v moins u v prime, sur v au carré"),
                  ("On développe et on simplifie À LA FIN.",
                   "jamais au milieu du calcul")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.5))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("un produit, et un quotient")
        s = self.t("un produit, et un quotient", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("fois x moins 3")
        q1 = self.lettres(self.t("f(x) = (x² + 1)(x − 3)", 44, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_fin("x sur x plus 1")
        q2 = self.lettres(self.t("g(x) = x/(x + 1)", 44, VIOLET_ACCENT))
        self.play(FadeIn(q2.move_to(P(-0.2, -0.3))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -1.6))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("v prime vaut 1")
        g1 = self.gauche(self.pile([self.t("u = x² + 1    u ′ = 2x", 28, BLEU_CALCUL),
                                    self.t("v = x − 3       v ′ = 1", 28,
                                           BLEU_CALCUL)], 2.2), 2.2, xmax=5.6)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("moins 6 x plus 1")
        r1 = self.gauche(self.lettres(self.t("f ′(x) = 3x² − 6x + 1", 36, VERT_OK)),
                         0.9, xmax=5.8)
        self.play(FadeIn(r1, scale=1.1))

        self.au_fin("il reste 1")
        g2 = self.pile([self.t("u = x        u ′ = 1", 28, VIOLET_ACCENT),
                        self.t("v = x + 1   v ′ = 1", 28, VIOLET_ACCENT)], 2.2)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("1 sur x plus 1 au carré")
        r2 = self.sous(self.lettres(self.t("g ′(x) = 1/(x + 1)²", 34, VERT_OK)), g2,
                       buff=0.32)
        self.play(FadeIn(r2, scale=1.1))

        self.au_mot("cette dérivée est strictement positive partout")
        b3 = self.gauche(self.t("g ′ > 0 partout : g ne cesse jamais de croître", 28,
                                JAUNE_TITRE, larg=11.2), -2.2, xmax=6.2)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.6)

    # ── le film ─────────────────────────────────────────────────────────────

    def construct(self):
        self.page_de_garde()
        self.situation()
        self.idee()
        self.theoreme()
        self.reponse_1(*self.question_1())
        self.appliquer()
        self.piege()
        self.reponse_2(*self.question_2())
        self.rediger()
        self.le_defi()
        self.correction()
        self.page_finale([
            "La dérivée d'une somme est la somme des dérivées",
            "Le produit donne DEUX termes : (u v)′ = u ′v + u v ′",
            "Le quotient garde l'ordre, avec un moins et v² en dessous",
            "Multiplier les dérivées est faux : un nombre suffit à le prouver",
            "Et on nomme u et v AVANT de dériver",
        ])
        self.page_abonnement()
