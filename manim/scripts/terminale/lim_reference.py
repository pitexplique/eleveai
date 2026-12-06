# lim_reference.py
# EleveAI — Maths Tle spé — paysage « Il arrive encore des invités : quelle taille
# fait ta part ? » (16:9), ceinture VERTE. Micro du coach : limite_fonction_reference
# (notion limite_fonction). Épisode 1 sur 6 de la série « LIMITES DE FONCTIONS ».
# Centre : cuisine (liste fermée lib/videos/centres-interet.ts).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et l'accroche « six courbes, six destinations » ;
#   · 01-situation  : le gâteau de Maé, p(n) = 1/n, et la courbe qui descend ;
#   · 02-idee       : LE MARCHEUR — 1 puis 2 puis 5 puis 20 invités — et LE COULOIR
#                     ambre qui se referme sur la hauteur 0 ;
#   · 03-theoreme   : le catalogue des six (x², x³, √x, 1/x, eˣ, ln x), et les quatre
#                     limites de l'autre bout du domaine ;
#   · 04/04b        : question-pause n° 1 (lim √x en +∞ → réponse B) ;
#   · 05-appliquer  : eˣ et ln x, deux fonctions qui montent vers +∞ à des vitesses
#                     qui n'ont rien à voir ;
#   · 06-piege      : ⛔ ln x en 0⁺ vaut −∞ et pas 0 ; et 1/x en 0⁻ vaut −∞ ;
#   · 07/07b        : question-pause n° 2 (lim eˣ en −∞ → réponse A) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — x³ en −∞, et √x + 1/x en +∞ ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/lim_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici — et ce socle est GELÉ depuis que cet
#   épisode est mesuré sur lui.
# ⭐⭐ L'EXIGENCE DE LA SÉRIE : une limite n'est pas une valeur que la fonction PREND,
#   c'est la direction où elle VA — et ça se lit en MARCHANT sur la courbe. Le
#   catalogue de `03-theoreme` ne s'écrit JAMAIS avant que `02-idee` ait fait marcher
#   le point et refermé le couloir. Les six lignes sont des raccourcis pour un geste
#   déjà vu.
# ⚠️ Bonne réponse : 04 → B, 07 → A (§ 4.5 de REPRISE-limites-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ CE QUE LES DEUX ÉCRANS DE QUESTION NE MONTRENT PAS, ET C'EST UN ARBITRAGE PESÉ
#   (§ 4.6 : « un leurre qui porte sa raison est un meilleur leurre ») :
#   · `04-question` montre la courbe de √x, et rien d'autre. Elle MONTE et elle
#     s'APLATIT : les trois cartes (0, +∞, 1) restent toutes les trois plausibles sur
#     cette image, et c'est précisément l'aplatissement qui fait croire au plafond.
#     Aucune carte n'est réfutable à l'œil ;
#   · `07-question` montre eˣ tracée SEULEMENT sur [0 ; 1,72], plus la flèche « l'axe
#     continue par là » vers les x négatifs. ⛔ Tracer la courbe jusqu'à x = −3,5 y
#     aurait DESSINÉ la réponse : elle se colle visiblement à l'axe. L'écran pose donc
#     la question — « et de ce côté ? » — sans y répondre.
#
# ⛔⛔ ET LA RÈGLE QUE LES DEUX `reponse_*` APPLIQUENT SANS EXCEPTION : une
#   `question_*()` REND ses objets à son appelant (`return cartes, pause, rebours, G`),
#   et la réponse les EFFACE avant de tracer. Un `b-reponse` ne fait jamais de
#   `clear()` — il garde les cartes — donc sans cet effacement il garderait aussi tout
#   ce que la question a posé à gauche. Et PAS UNE COTE EN DUR : les blocs de réponse
#   se bornent sur `xmax = 0.3`, lu sur `xl = 0.6` de `q_tete` (la colonne des cartes
#   commence là), jamais sur un nombre recopié d'une autre série.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh e1

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans import ROUGE_LIM, CompteARebours, EcransLim, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-limites.py`.
# ⛔ Elles ne sont recopiées nulle part.
# ⛔⛔ TROIS cartes, jamais quatre : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# TRONQUE EN SILENCE — une quatrième ne serait jamais affichée et rien ne le dirait.
Q04 = (["La limite de √x en +∞ vaut :"],
       [("0",), ("+∞",),
        ("1",)],
       {"fs_enonce": 32, "largeur": 6.0, "xl": 0.6}, "B")

Q07 = (["La limite de eˣ en −∞ vaut :"],
       [("0",), ("−∞",),
        ("1",)],
       {"fs_enonce": 32, "largeur": 6.0, "xl": 0.6}, "A")

# ⚠️ La colonne des cartes commence à `xl = 0.6` : un bloc de la colonne de GAUCHE
# s'arrête donc avant. ⛔ Ce n'est pas une marge devinée, c'est le `xl` ci-dessus.
XMAX_G = 0.3

INV = lambda x: 1.0 / float(x)
RAC = lambda x: float(np.sqrt(max(x, 0.0)))
EXP = lambda x: float(np.exp(x))
LN = lambda x: float(np.log(max(x, 1e-12)))


class LimReference(EcransLim):
    nom_voix = "terminale-lim-reference"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # récapitulatif du dry run dit « synchronisation NON MESUREE ».
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_reference_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Limites de fonctions", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⭐ L'ACCROCHE PARAÎT VERS 8 s, et elle ne contient la réponse d'AUCUNE des
        # deux questions-pauses (réponses +∞ et 0, § 4.3). ⚠️ « une part qui rétrécit
        # vers zéro » a été écarté par le manifeste : il donnait `0`, la réponse de 07.
        self.au_mot("six courbes, six destinations")
        h = self.t("six courbes, six destinations", 42, ORANGE_RETENUE)
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_fin("quelle taille fait ta part")
        b = self.t("quelle taille fait ta part ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def gateau(self, grad_x=(5, 10, 20), grad_y=(1,)):
        """Le repère de la part de gâteau : p(n) = 1/n, n invités.

        ⚠️ LA FENÊTRE COMMENCE À x = −2 ET PAS À 0, ET C'EST UNE DÉCISION MESURÉE.
        Sur un repère dont l'axe des ordonnées est collé au bord gauche, les lectures
        du marcheur (`_m_etiq`, qui s'écarte LEFT puis RIGHT) n'ont pas de place à
        gauche et partent DANS la figure, par-dessus la courbe — et `_g_etiq` ne
        compare qu'aux TEXTES, jamais aux tracés. C'est la limite nommée dans la
        docstring de `g_marcheur` ; le levier est la FENÊTRE, pas le placeur.
        ⚠️ Le tracé démarre à n = 1 : 1/n explose en 0, et le garde `HORS-FENETRE` du
        socle crierait, à juste titre."""
        return self.graphe(INV, (-2.0, 21.0, 5), (-0.2, 1.25, 0.5),
                           centre=(-3.35, 0.0), w=5.2, h=3.8,
                           grad_x=grad_x, grad_y=grad_y, trace=(1.0, 21.0))

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le gâteau de Maé", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.gateau()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        inv = self.t("n : invités", 24).next_to(G.ax.c2p(13.0, -0.2), DOWN, buff=0.26)
        part = self.t("part du gâteau", 24, BLEU_CALCUL)
        part.next_to(G.ax.c2p(0, 1.22), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(inv)), FadeIn(self.sans_audit(part)))

        self.au_fin("p de n égale un sur n")
        b1 = self.pile([self.t("p(n) = 1/n", 36, JAUNE_TITRE)], 2.35)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("Voici sa courbe")
        self.play(Create(G.cf), run_time=0.9)
        self.play(FadeIn(self.g_etiq_courbe(G, "p(n)", x=13.0, fs=24)),
                  run_time=0.3)

        self.au_fin("chacun en a un demi")
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, BLEU_CALCUL), scale=2),
                  FadeIn(self.g_pt(G, 2.0, 0.5, BLEU_CALCUL), scale=2), run_time=0.4)
        b2 = self.sous(self.pile([self.t("1 invité : la part entière", 28),
                                  self.t("2 invités : 1/2 chacun", 28)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("un cinquième")
        self.play(FadeIn(self.g_pt(G, 5.0, 0.2, BLEU_CALCUL), scale=2), run_time=0.3)
        b3 = self.sous(self.pile([self.t("5 invités : 1/5", 28)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("elle descend, et elle descend encore")
        b4 = self.sous(self.pile([self.t("la part DESCEND", 28, ORANGE_RETENUE),
                                  self.t("quand n grandit", 28, ORANGE_RETENUE)], 0),
                       b3, buff=0.26)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Où va la part ?", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ PAS DE GRADUATION EN ORDONNÉE SUR CET ÉCRAN, et ce n'est pas un oubli :
        # c'est le MARCHEUR qui écrit les hauteurs (1 ; 0,5 ; 0,2 ; 0,05), une par
        # pas. Une graduation « 1 » posée au même endroit que sa première lecture
        # l'aurait poussée d'un cran (`PLACE 2/4`) pour rien.
        G = self.gateau(grad_x=(10,), grad_y=())
        self.add(G.ax, G.etiq, G.cf)
        self.add(self.g_etiq_courbe(G, "1/x", x=14.5, fs=24))

        # ⭐⭐ LE GESTE DE LA SÉRIE : un point VIOLET qui marche sur la courbe, et les
        # deux valeurs qu'on lit sur les axes à chaque pas. ⛔ On ajoute l'objet RENDU
        # (`M`), pas ses morceaux : `g_effacer` teste l'appartenance à la scène, et un
        # enfant ajouté tout seul n'y figure pas sous le nom du parent.
        M = self.g_marcheur(G, [1.0, 2.0, 5.0, 20.0])
        self.play(FadeIn(M), run_time=0.5)

        self.au_fin("Deux invités, un demi")
        self.play(*M.vers(2.0))
        b1 = self.pile([self.t("plus d'invités,", 28, VIOLET_ACCENT),
                        self.t("plus la part est petite", 28, VIOLET_ACCENT)], 2.3)
        self.play(FadeIn(b1))

        self.au_fin("Cinq invités, un cinquième")
        self.play(*M.vers(5.0))

        self.au_fin("à peine cinq centièmes de gâteau")
        self.play(*M.vers(20.0))
        b2 = self.sous(self.pile([self.t("20 invités :", 28),
                                  self.t("5 centièmes de part", 28)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⭐⭐ LE COULOIR AMBRE : la bande y = 0 ± 0,12, dessinée SEULEMENT à partir de
        # n = 8. C'est ce qui fait voir « à partir d'un moment, elle ne la quitte
        # plus » — et c'est l'asymptote horizontale de l'épisode 5, déjà en place.
        # ⛔ Le couloir se REFERME, il n'interdit rien : aucun écran de cette série ne
        # dit « elle s'en approche sans jamais la toucher » comme une règle.
        self.au_mot("Regarde maintenant la bande ambre")
        # ⛔⛔ COULOIR-VIDE corrige le 06/12. INV(8) = 0,125, a 0,125 de L = 0 : la
        # courbe etait DEHORS d'une bande de 0,12, de 0,005 seulement -- elle n'y
        # entre qu'a x = 8,33. Rate de peu reste rate : la voix dit « a partir d'un
        # certain nombre d'invites, la courbe entre dedans et elle n'en ressort plus ».
        # ⭐⭐ LE CRITERE N'EST PAS « la tolerance est assez large », c'est : le point
        # doit franchir le BORD GAUCHE de la bande, pas son TOIT. Si l'entree tombe
        # APRES `depuis`, la bande est vide a l'instant ou on la montre et le point y
        # tombe plus tard, par le dessus.
        # ⭐ Donc on elargit la tolerance plutot que de reculer le moment :
        #   demi = 0,15 -> entree a 1/0,15 = 6,67, soit 1,33 unite AVANT depuis = 8,
        #   et marge 0,025 en y. (Reculer depuis a 9 aurait donne 0,009 de marge : le
        #   point longerait le toit, exactement ce que le critere interdit.)
        # ⭐ Mesure de lisibilite : xr = 23 u sur w = 5,2 et yr = 1,45 sur h = 3,8,
        #   donc la bande fait 2 x 0,15 x 2,621 = 0,786 u d'epaisseur (47 px en 480p,
        #   106 px en 1080p) et court de 8 a 21, soit 57 % de la largeur -- et elle
        #   commence bien AVANT le dernier pas du marcheur (x = 20).
        #   ⚠️ L ± demi = ±0,15, dans yr = (-0.2 ; 1.25) : HORS-FENETRE reste muet.
        # ⭐ Rien de DIT ne bouge : la voix ne nomme aucune tolerance.
        self.play(FadeIn(self.g_couloir(G, 0.0, 0.15, depuis=8.0)), run_time=0.6)
        b3 = self.sous(self.pile([self.t("elle entre dans la bande", 28,
                                         ORANGE_RETENUE),
                                  self.t("et elle n'en sort plus", 28,
                                         ORANGE_RETENUE)], 0), b2)
        self.play(FadeIn(b3))

        self.au_fin("plus l'infini vaut 0")
        b4 = self.sous(self.pile([self.t("lim 1/x = 0", 30, VERT_OK),
                                  self.t("quand x → +∞", 28, VERT_OK)], 0), b3,
                       buff=0.26)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le catalogue", 42)
        self.play(Write(titre), run_time=0.5)

        # ⛔ PAS DE FIGURE ICI, ET C'EST MESURÉ : cet écran porte DIX lignes de
        # limites. Dans la colonne de droite (4,4 de large) elles tombent sous 20 px,
        # illisibles sur un téléphone — et un bloc rapetissé ne se voit nulle part
        # ailleurs qu'à l'image. Elles prennent donc toute la largeur.
        # ⭐ La figure a servi à `02-idee` : elle a fait son travail, et le catalogue
        # n'est qu'un raccourci pour le geste qu'on vient de voir.
        tete = self.lettres(self.t("quand x → +∞", 32, JAUNE_TITRE))
        self.play(FadeIn(tete.move_to(P(-3.4, 2.45))))

        lignes = [("x²  →  +∞", "x au carré monte sans fin"),
                  ("x³  →  +∞", "x au cube aussi"),
                  ("√x  →  +∞", "elle monte lentement"),
                  ("1/x  →  0", "se dirige vers 0, comme la part de gâteau"),
                  ("eˣ  →  +∞", "monte sans fin, et très vite"),
                  ("ln x  →  +∞", "plus lentement que la racine")]
        bloc = VGroup(*[self.t(s, 34, BLEU_CALCUL) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-3.4, 0.05))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("Maintenant l'autre bout du domaine")
        autres = VGroup(self.t("aux autres bouts", 30, JAUNE_TITRE),
                        self.t("x² en −∞  →  +∞", 30, VERT_OK),
                        self.t("x³ en −∞  →  −∞", 30, VERT_OK),
                        self.t("eˣ en −∞  →  0", 30, VERT_OK),
                        self.t("ln x en 0⁺  →  −∞", 30, VERT_OK))
        autres.arrange(DOWN, aligned_edge=LEFT, buff=0.28).move_to(P(3.6, 0.35))
        self.lettres(autres)
        self.play(FadeIn(autres))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. Ici la figure ne porte
        # que la courbe de √x : elle MONTE et elle S'APLATIT, donc les trois cartes
        # (0 · +∞ · 1) restent toutes plausibles — et c'est justement
        # l'aplatissement qui fait croire au plafond de la carte C. ⭐ Aucune carte
        # n'est réfutable à l'œil, et c'est la condition d'un écran de question honnête
        # (leçon de la série TVI, payée une fois).
        # ⚠️ La figure s'arrête à x = −2,5 : la colonne des cartes commence à 0,6.
        G = self.graphe(RAC, (-1.2, 16.5, 4), (-0.6, 4.6, 1),
                        centre=(-4.3, 0.1), w=3.6, h=3.0,
                        grad_x=(4, 16), grad_y=(2, 4), trace=(0.0, 16.5))
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_etiq_courbe(G, "√x", x=11.0)), run_time=0.3)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        # ⚠️ Mesure permanente, en minuscules A DESSEIN : un marqueur ancré en
        # majuscules serait une famille non déclarée dans `dry-limites.sh`, et le
        # garde n° 3 crierait. C'est le seul instrument qui regarde si le bas de
        # « Mets pause » reste au-dessus de −2,15 — ni BORDS ni RECOUVREMENT ne le
        # voient, et un bloc qui mord Ti-Margo ne se voit qu'à l'image.
        print(f"  mesure e1-04 : bas des cartes = "
              f"{min(float(c.get_bottom()[1]) for c in cartes):.2f}, bas de "
              f"pause = {float(pause.get_bottom()[1]):.2f} (limite -2.15)",
              flush=True)
        self.q_pause(pause, rebours, "04", t0, "B")
        # ⭐ LA RÈGLE SANS EXCEPTION : une `question_*()` REND ses objets, figure
        # comprise, et c'est la réponse qui les efface.
        return cartes, pause, rebours, G

    def reponse_1(self, cartes, pause, rebours, G):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite de tout ce que
        # l'écran de question a posé. Sans cet effacement, les blocs de la réponse
        # s'écriraient PAR-DESSUS les axes et la courbe de √x. ⭐ Et `FadeOut(G)` ne
        # suffirait pas : `graphe()` rend un VGroup(ax, etiq) dont la courbe et les
        # étiquettes sont des ATTRIBUTS, pas des enfants.
        self.play(*self.g_effacer(G), run_time=0.3)
        self.au_mot("monte lentement, c'est vrai")
        # ⛔ LA LIGNE LA PLUS LONGUE EST COUPEE EN DEUX, et c'est elle qui fixait
        # l'echelle. `col()` (appele par `gauche`/`pile`) met TOUT le bloc a une
        # echelle commune, celle que reclame sa plus longue ligne : ce bloc sortait a
        # **0,66**, la pire alarme non-carte de la serie. ⭐ Et c'est la ligne que lit
        # l'eleve qui vient de se tromper. Aucun mot retire.
        # ⛔⛔ ET J'AVAIS COUPE LA MAUVAISE LIGNE, AU PREMIER ESSAI. J'ai coupe
        # « mais sans jamais s'arrêter » (26 caracteres) en croyant que c'etait la plus
        # large ; le facteur n'a pas bouge d'un centieme, 0,66 -> 0,66.
        # ⭐⭐ LA PLUS LARGE N'EST PAS CELLE QUI A LE PLUS DE CARACTERES QUAND LES CORPS
        # DIFFERENT : « elle monte LENTEMENT » fait 20 caracteres mais en **38**, contre
        # 32 pour l'autre. C'est elle qui fixait l'echelle commune de `col()`, et elle
        # seule. ⛔ J'ai compare des longueurs de chaines la ou il fallait comparer des
        # LARGEURS RENDUES -- la meme faute que le `larg=4.1` ecrit en dur : supposer
        # une cote au lieu de la demander a l'objet.
        ch = self.gauche(self.pile([self.t("elle monte", 38, VERT_OK),
                                    self.t("LENTEMENT", 38, VERT_OK),
                                    self.t("mais sans jamais", 32, VERT_OK),
                                    self.t("s'arrêter", 32, VERT_OK)],
                                   0), 2.25, xmax=XMAX_G)
        self.play(FadeIn(ch, scale=1.1))
        self.au_fin("vaut 1 000")
        g = self.gauche(self.pile([self.t("√10 000 = 100", 34, BLEU_CALCUL),
                                   self.t("√1 000 000 = 1 000", 34, BLEU_CALCUL)], 0),
                        0.75, xmax=XMAX_G)
        self.lettres(g)
        self.play(FadeIn(g))
        self.au_mot("confond lenteur et arrêt")
        a = self.gauche(self.t("A confond lenteur et arrêt", 30, ROUGE_LIM,
                               larg=6.4), -0.65, xmax=XMAX_G)
        self.play(FadeIn(a))
        self.au_mot("aucun plafond")
        m = self.gauche(self.pile([self.t("C croit à un plafond :", 30, ROUGE_LIM),
                                   self.t("il n'y en a aucun", 30, ROUGE_LIM)], 0),
                        -1.85, xmax=XMAX_G)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les deux qui montent", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ DEUX COURBES, UN SEUL REGISTRE DE TEXTES. `graphe()` crée ses propres
        # axes : la seconde courbe vient d'un second appel dont on n'affiche que `cf`.
        # ⛔ Et `H.etiquettes` est RECOLLÉ sur celui de `G` — la MÊME liste, pas une
        # copie : sans ça, `_g_etiq` placerait l'étiquette de ln x sans voir celle de
        # eˣ, et les deux pourraient se superposer sans qu'aucun instrument le dise
        # (`RECOUVREMENT` ne compare que ce qui est dans le registre du repère).
        # ⛔ `H.cf` est inscrit dans `G.courbes` pour que `g_effacer(G)` le reprenne :
        # l'écran suivant fait `clear()`, mais un objet hors registre est exactement
        # la cause n° 1 des douze défauts visuels de la série voisine.
        G = self.graphe(EXP, (-2.5, 8.2, 2), (-2.6, 8.2, 2),
                        centre=(-3.6, 0.0), w=5.0, h=3.9,
                        grad_x=(1, 5), grad_y=(1, 5), trace=(-2.5, 2.1))
        H = self.graphe(LN, (-2.5, 8.2, 2), (-2.6, 8.2, 2),
                        centre=(-3.6, 0.0), w=5.0, h=3.9,
                        color=VIOLET_ACCENT, trace=(0.08, 8.2))
        H.etiquettes = G.etiquettes
        G.courbes = list(G.courbes) + [H.cf]
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)

        self.au_mot("Sa courbe, en bleu")
        self.play(Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.g_etiq_courbe(G, "eˣ", x=1.75)), run_time=0.3)
        self.au_fin("dépasse déjà 22 000")
        b1 = self.pile([self.t("eˣ  →  +∞", 34, BLEU_CALCUL),
                        self.t("e¹⁰ > 22 000", 30, BLEU_CALCUL)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("Sa courbe, en violet")
        self.play(Create(H.cf), run_time=0.8)
        self.play(FadeIn(self.g_etiq_courbe(H, "ln x", x=6.2)), run_time=0.3)
        self.au_fin("vaut à peine 9,2")
        b2 = self.sous(self.pile([self.t("ln x  →  +∞", 34, VIOLET_ACCENT),
                                  self.t("ln 10 000 ≈ 9,2", 30, VIOLET_ACCENT)], 0),
                       b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("la même allure")
        b3 = self.sous(self.pile([self.t("même limite,", 30, VERT_OK),
                                  self.t("vitesses très différentes", 28, VERT_OK)], 0),
                       b2, buff=0.26)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_LIM)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ Le tracé démarre à x = 0,04 : ln(0,04) ≈ −3,22, et la fenêtre descend à
        # −3,3. Au-delà, le garde `HORS-FENETRE` du socle crierait, à juste titre.
        # ⛔ PAS DE `g_fleche_infini` SUR L'AXE DES ORDONNÉES ICI : le mur x = 0 est
        # déjà dessiné au même endroit, et deux traits superposés sur l'axe se lisent
        # comme un seul — personne ne le dirait.
        G = self.graphe(LN, (-0.6, 4.2, 1), (-3.3, 1.8, 1),
                        centre=(-3.8, 0.0), w=4.8, h=3.9,
                        grad_x=(1, 2, 4), grad_y=(1, -2), trace=(0.04, 4.2))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)

        self.au_fin("que pour x strictement positif")
        self.play(Create(G.cf), run_time=0.9)
        # ⛔⛔ `dessous=True` : L'ETIQUETTE EST POSEE SOUS LA COURBE, ET C'EST UNE
        # CORRECTION VUE AU ZOOM ×4 (02/12). Posee par defaut, « ln x » etait
        # TRAVERSEE par sa propre courbe, entre le « n » et le « x » -- et de la MEME
        # couleur, donc le trait se lisait comme une rature.
        # ⛔ Aucun instrument ne le voit : `_g_etiq` ne compare qu'aux TEXTES, jamais
        # aux traces. Le socle le dit lui-meme, c'est une limite connue de
        # l'instrument. Seul l'oeil la sort, et il a fallu le ZOOM : a la vignette,
        # l'etiquette paraissait simplement posee sur sa courbe, ce qui est son
        # travail normal.
        # ⭐ On deplace l'ETIQUETTE, jamais la courbe : la courbe porte les maths.
        self.play(FadeIn(self.g_etiq_courbe(G, "ln x", x=3.2, dessous=True)),
                  run_time=0.3)
        b1 = self.pile([self.t("ln x existe", 30),
                        self.t("seulement pour x > 0", 30)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LE MUR AMBRE : la verticale x = 0, le long de laquelle la courbe
        # s'envole. C'est « la limite est infinie en 0 », vue — et c'est l'asymptote
        # verticale de l'épisode 5.
        self.au_fin("elle descend sans fin")
        self.play(Create(self.g_mur(G, 0.0)), run_time=0.6)
        b2 = self.sous(self.pile([self.t("elle LONGE le mur", 30, ORANGE_RETENUE),
                                  self.t("et elle descend", 30, ORANGE_RETENUE)], 0),
                       b1)
        self.play(FadeIn(b2))

        self.au_fin("est moins l'infini, et pas 0")
        b3 = self.sous(self.pile([self.t("ln x  →  −∞", 32, VERT_OK),
                                  self.t("quand x → 0⁺", 28, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("de l'autre côté")
        b4 = self.sous(self.pile([self.t("1/x en 0⁻ :  −∞", 28, ROUGE_LIM),
                                  self.t("1/x en 0⁺ :  +∞", 28, VERT_OK)], 0), b3,
                       buff=0.26)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ LA COURBE N'EST TRACÉE QUE SUR [0 ; 1,72], ET C'EST UN ARBITRAGE PESÉ.
        # Tracée jusqu'à x = −3,5, elle se colle visiblement à l'axe : l'écran
        # DONNERAIT la réponse (0), et les trois cartes seraient triées à l'œil.
        # ⭐ Ici la flèche grise dit seulement « l'axe continue par là » — la question
        # est posée, pas répondue. Et les trois cartes (0 · −∞ · 1) restent toutes
        # plausibles sur cette image.
        # ⚠️ L'ordonnée n'est PAS graduée en 1 : « 1 » est la carte C, et une
        # graduation posée là aurait désigné sa hauteur.
        G = self.graphe(EXP, (-3.5, 2.1, 1), (-0.6, 5.6, 1),
                        centre=(-4.3, 0.1), w=3.6, h=3.2,
                        grad_x=(1, 2), grad_y=(2, 4), trace=(0.0, 1.72))
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_etiq_courbe(G, "eˣ", x=1.45)), run_time=0.3)
        self.play(Create(self.g_fleche_infini(G, "x", -1)), run_time=0.5)
        cote = self.gauche(self.t("et de ce côté ?", 28, JAUNE_TITRE), -2.1,
                           xmax=XMAX_G)
        self.play(FadeIn(self.sans_audit(cote)), run_time=0.3)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        # ⚠️ Mesure permanente, en minuscules A DESSEIN : un marqueur ancré en
        # majuscules serait une famille non déclarée dans `dry-limites.sh`, et le
        # garde n° 3 crierait. C'est le seul instrument qui regarde si le bas de
        # « Mets pause » reste au-dessus de −2,15 — ni BORDS ni RECOUVREMENT ne le
        # voient, et un bloc qui mord Ti-Margo ne se voit qu'à l'image.
        print(f"  mesure e1-07 : bas des cartes = "
              f"{min(float(c.get_bottom()[1]) for c in cartes):.2f}, bas de "
              f"pause = {float(pause.get_bottom()[1]):.2f} (limite -2.15)",
              flush=True)
        self.q_pause(pause, rebours, "07", t0, "A")
        # ⛔⛔ `cote` EST RENDU LUI AUSSI. Il n'est pas sur le repère, donc
        # `g_effacer(G)` ne le connaît pas : sans ce retour, « et de ce côté ? »
        # resterait affiché par-dessus la réponse, et aucune des familles du dry run
        # ne le verrait (ce n'est ni un BORD, ni un RECOUVREMENT entre blocs de la
        # même figure, ni un HORS-CADRE).
        return cartes, pause, rebours, (G, cote)

    def reponse_2(self, cartes, pause, rebours, objets):
        G, cote = objets
        self.dire("07b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        self.play(*self.g_effacer(G), FadeOut(cote), run_time=0.3)
        self.au_mot("quand x devient très négatif")
        ch = self.gauche(self.t("x très négatif :", 36, JAUNE_TITRE), 2.3,
                         xmax=XMAX_G)
        self.play(FadeIn(ch))
        self.au_fin("cela ne s'arrête pas")
        # ⛔ DE L'AIR ENTRE LES DEUX BLOCS, ET C'EST UNE REGRESSION DE MON PROPRE
        # TRAVAIL (02/12). En passant le bloc du dessus a PLEINE TAILLE sur 4 lignes
        # — il sortait a 0,66 —, je l'ai fait COLLER a celui-ci : « s'arrêter » (vert)
        # se lisait comme la premiere ligne du bloc des racines (bleu).
        # ⭐⭐ J'ai echange un probleme de TAILLE contre un probleme d'ESPACEMENT, et
        # aucun instrument ne voit le second : pas de `BAS` (le bloc ne descend pas
        # assez), pas de `RECOUVREMENT` (ils ne se chevauchent pas). Cause 4, forme
        # douce. ⛔ Une correction se remesure A L'IMAGE, sinon elle en cree une autre.
        g = self.gauche(self.pile([self.t("e⁻¹ ≈ 0,37", 34, BLEU_CALCUL),
                                   self.t("e⁻⁵ ≈ 0,0067", 34, BLEU_CALCUL),
                                   # ⛔⛔ « 100 fois » SOUS-ESTIMAIT DE 33 % : le
                                   # rapport e⁻⁵/e⁻¹⁰ vaut e⁵ = 148,41.
                                   # ⭐⭐ ET CE N'ETAIT PAS UN NOMBRE FAUX, C'ETAIT UN
                                   # DESACCORD ECRAN/VOIX : la voix dit depuis le
                                   # debut « encore PLUS DE CENT fois plus petit »,
                                   # qui est exact. Seul l'ecran sous-estimait, et la
                                   # regle du § 4.2 est que l'ecran dit ce que la voix
                                   # dit, mot pour mot.
                                   # ⭐ Donc la correction est a l'ECRAN seul : aucun
                                   # WAV, aucune marque, aucune re-synthese. Trouve en
                                   # allant lire la voix au lieu de supposer qu'elle
                                   # repetait l'ecran.
                                   # ⛔⛔ ET MA PREMIERE VERSION DE CETTE CORRECTION A
                                   # CREE UN DEFAUT DE TAILLE, DANS LE GESTE MEME QUI
                                   # EN REPARAIT UN AUTRE. Je l'avais posee en UNE
                                   # ligne a `fs=28` quand ses deux voisines sont a
                                   # 34 : a l'image, elle sortait nettement plus
                                   # petite, et c'est exactement la famille
                                   # `RAPETISSE` que cette serie passe la journee a
                                   # corriger. ⭐ Vu a l'image, pas par un compteur.
                                   # ⭐⭐ DEUX LIGNES AU MEME CORPS QUE SES VOISINES :
                                   # le bloc redevient homogene, et aucun mot ne
                                   # bouge. **Une correction se remesure a l'image,
                                   # sinon elle en cree une autre** -- troisieme fois
                                   # aujourd'hui que je le paie.
                                   self.t("e⁻¹⁰ : plus de cent fois", 34, BLEU_CALCUL),
                                   self.t("plus petit", 34, BLEU_CALCUL)],
                                  0), 1.15, xmax=XMAX_G)
        # ⛔⛔ ET TOUTE LA COLONNE SE CHAINE DEPUIS LE TITRE, A PARTIR D'ICI.
        # J'ai corrige cet ecran QUATRE fois d'affilee aujourd'hui, et chaque fois le
        # probleme a simplement monte d'un cran : bloc trop petit -> bloc a pleine
        # taille qui colle au suivant -> ligne recoupee qui le fait grandir encore ->
        # pile qui descend sur Ti-Margo (`BAS=1`) -> et enfin le TITRE qui touche la
        # premiere ligne. ⭐⭐ La cause est une seule et elle n'a pas bouge : **des
        # ordonnees ECRITES EN DUR a cote de blocs dont la hauteur change**. Tant
        # qu'un seul maillon est fixe, corriger un bloc en casse un autre.
        # ⭐ `sous()` demande l'ordonnee au bloc du dessus : la colonne entiere se
        # reajuste d'elle-meme, et elle porte le garde `BAS` -- qui a attrape ma
        # troisieme version au rendu suivant, avant moi.
        g.next_to(ch, DOWN, buff=0.30).align_to(ch, LEFT)
        self.lettres(g)
        self.play(FadeIn(g))
        self.au_mot("toujours strictement positive")
        # ⛔⛔ CE BLOC SE POSE SOUS LE PRECEDENT, PAS A UNE ORDONNEE DEVINEE — ET C'EST
        # LA REGLE 3 DU § 5.2, QUE J'AI PAYEE DEUX FOIS SUR CET ECRAN AUJOURD'HUI.
        # Il etait a `-0.9` en dur. Chaque fois que le bloc du dessus gagnait une
        # ligne (d'abord en passant a pleine taille, puis en coupant « plus de cent
        # fois plus petit » en deux), il venait COLLER celui-ci : « plus petit »
        # (bleu) se lisait avec « eˣ > 0 TOUJOURS » (vert).
        # ⭐⭐ Une cote en dur a cote d'un bloc qui grandit est fausse des la
        # prochaine correction. `sous()` demande l'ordonnee au bloc du dessus, donc
        # l'ecran se reajuste tout seul -- et ⭐ `sous()` porte en plus le garde `BAS`,
        # qui criera si l'empilement finit par mordre Ti-Margo.
        a = self.sous(self.pile([self.t("eˣ > 0 TOUJOURS :", 30, VERT_OK),
                                 self.t("B est impossible", 30, ROUGE_LIM)], 0),
                      g, buff=0.38)
        self.lettres(a)
        self.play(FadeIn(a))
        self.au_mot("mais zéro n'est pas moins l'infini")
        # ⭐ Idem : sous le precedent, jamais a une ordonnee devinee.
        m = self.sous(self.t("C confond e⁰ et la limite", 30, ROUGE_LIM),
                      a, buff=0.34)
        self.lettres(m)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les cinq lignes paraissent d'un coup, et
        # leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("une limite dit OÙ la fonction va, pas ce qu'elle vaut",
                   "pas ce qu'elle vaut"),
                  ("x², x³, √x, eˣ, ln x  →  +∞     quand x → +∞",
                   "tendent tous vers plus l'infini"),
                  ("1/x  →  0     quand x → +∞",
                   "un sur x tend vers 0 quand x tend vers plus l'infini"),
                  ("eˣ  →  0     et     x³  →  −∞     quand x → −∞",
                   "x au cube tend vers moins l'infini"),
                  ("ln x  →  −∞     et     1/x  →  +∞     quand x → 0⁺",
                   "un sur x tend vers plus l'infini")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.4))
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
        self.au_mot("le catalogue suffit")
        s = self.t("deux limites, et le catalogue suffit", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("x au cube quand x tend vers moins l'infini")
        q1 = self.lettres(self.t("x³     quand x → −∞", 46, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_fin("un sur x quand x tend vers plus l'infini")
        q2 = self.lettres(self.t("√x + 1/x     quand x → +∞", 46, VIOLET_ACCENT))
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

        # ⚠️ LA COLONNE DE GAUCHE EST BORNÉE À 1,9, PAS À 5,6 : la colonne de DROITE
        # commence à `XL = 2,2` et elle est utilisée sur cet écran. Une borne large
        # laisserait une ligne de calcul traverser le second bloc, et la planche ne le
        # montrerait pas — elle prend la DERNIÈRE image, où d'autres objets recouvrent
        # la collision.
        self.au_fin("la limite est moins l'infini")
        g1 = self.gauche(self.pile([self.t("un cube GARDE le signe", 30, BLEU_CALCUL),
                                    self.t("x³  →  −∞   en −∞", 32, VERT_OK)], 0),
                         2.0, xmax=1.9)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("moins un million")
        r1 = self.gauche(self.pile([self.t("(−10)³ = −1 000", 30, BLEU_CALCUL),
                                    self.t("(−100)³ = −1 000 000", 30, BLEU_CALCUL)],
                                   0), 0.5, xmax=1.9)
        self.lettres(r1)
        self.play(FadeIn(r1))

        self.au_fin("Un sur x tend vers 0")
        g2 = self.pile([self.t("√x  →  +∞", 32, VIOLET_ACCENT),
                        self.t("1/x  →  0", 32, VIOLET_ACCENT)], 2.0)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("c'est-à-dire plus l'infini")
        r2 = self.sous(self.pile([self.t("+∞ + 0 = +∞", 34, VERT_OK),
                                  self.t("donc √x + 1/x  →  +∞", 28, VERT_OK)], 0),
                       g2, buff=0.34)
        self.lettres(r2)
        self.play(FadeIn(r2))

        self.au_mot("c'est le gros qui commande")
        b3 = self.gauche(self.t("le petit morceau s'éteint : c'est le gros qui commande",
                                28, JAUNE_TITRE, larg=11.2), -2.1, xmax=6.2)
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
            ("Une limite dit OÙ la fonction va,",
             "pas ce qu'elle vaut en un point"),
            ("1/x → 0 en +∞ : le couloir se referme,",
             "et la part n'est jamais nulle"),
            "x², x³, √x, eˣ et ln x tendent tous vers +∞ en +∞",
            ("eˣ → 0 en −∞ :",
             "une exponentielle reste toujours positive"),
            "ln x → −∞ en 0⁺, et pas vers 0",
        ])
        self.page_abonnement()
