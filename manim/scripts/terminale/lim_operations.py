# lim_operations.py
# EleveAI — Maths Tle spé — paysage « Deux compteurs s'emballent : le score aussi ? »
# (16:9), ceinture VERTE. Micro du coach : limite_fonction_operations (notion
# limite_fonction). Épisode 2 sur 6 de la série « LIMITES DE FONCTIONS ».
# Centre : jeux-video (liste fermée lib/videos/centres-interet.ts).
#
# ⭐⭐ C'EST LE MICRO LE PLUS DEMANDÉ EN REMÉDIATION DE TOUTE LA NOTION — 4 des
# 11 renvois de `limite_fonction` tombent dedans (§ 1 de REPRISE-limites-terminale.md).
# Il est donc soigné en priorité, et c'est pour cela que `06-piege` porte la forme
# ∞ − ∞ avec la MÉTHODE (factoriser), pas seulement l'avertissement.
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et l'accroche « deux limites connues, et une somme qui
#                     résiste » ;
#   · 01-situation  : l'écran de Noé — le combo x², le malus x, le score x² − x ;
#   · 02-idee       : LA SOMME x² + 3 (le marcheur), puis le PRODUIT x² × 3, puis le
#                     QUOTIENT 3/x² ;
#   · 03-theoreme   : les TROIS TABLES (`tab_limites`) et les QUATRE formes
#                     indéterminées en rouge ;
#   · 04/04b        : question-pause n° 1 (lim x² + 1/x en +∞ → réponse A) ;
#   · 05-appliquer  : (3 − 1/x)(2 + x) en +∞ ;
#   · 06-piege      : ⛔⛔ ∞ − ∞ — x² − x en +∞ ne vaut PAS 0 ; on factorise x(x − 1) ;
#   · 07/07b        : question-pause n° 2 (lim x − √x en +∞ → réponse C) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — (1/x) × x² en +∞, et (x + 1)(1/x − 2) en +∞ ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/lim_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici — et ce socle est GELÉ.
# ⚠️ Bonne réponse : 04 → A, 07 → C (§ 4.5 de REPRISE-limites-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# ⚠️⚠️ LA TABLE DE `03-theoreme` TIENT SEPT LIGNES, ET C'EST UNE PLACE MESURÉE, PAS UN
#   CHOIX. `TABLE_PLACE` offre 4,3 de haut en paysage, et un bloc de famille mesure
#   0,72 + 0,40 × (n − 1) : trois familles de quatre lignes feraient 6,58, et
#   `tab_limites` aurait dit « c'est la TABLE qu'il faut couper en deux écrans ».
#   ⭐ 2 + 2 + 3 lignes = 4,28, et les QUATRE formes indéterminées y sont toutes —
#   c'est la seule chose que cet écran doit faire reconnaître. La table ne prenant que
#   la moitié gauche, la colonne de droite porte le commentaire.
#
# ⚠️⚠️ ET CE QUE LES DEUX ÉCRANS DE QUESTION MONTRENT, ARBITRÉ UN PAR UN :
#   · `04-question` montre LES DEUX MORCEAUX, x² et 1/x, chacun sur sa courbe. C'est
#     la DONNÉE de la question, pas sa réponse : les trois cartes (+∞ · 0 · 1) portent
#     justement trois façons de recoller ces deux morceaux, et la figure n'en réfute
#     aucune. ⛔ Tracer x² + 1/x aurait dessiné la réponse ;
#   · `07-question` ne montre AUCUNE courbe, et c'est voulu. Tracer x et √x côte à
#     côte montre d'un coup d'œil que x écrase √x, c'est-à-dire la réponse. La colonne
#     de gauche porte donc les deux limites connues et le NOM de la forme (∞ − ∞) :
#     la difficulté de cette question est entièrement là, et la nommer ne la résout
#     pas.
#
# ⛔⛔ LA RÈGLE QUE LES DEUX `reponse_*` APPLIQUENT : une `question_*()` REND ses
#   objets, et la réponse les EFFACE avant de tracer. Les blocs de réponse se bornent
#   sur `XMAX_G`, lu sur le `xl` de `q_tete`, jamais sur un nombre recopié.
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh e2

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans import ROUGE_LIM, CompteARebours, EcransLim, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-limites.py`.
# ⛔⛔ TROIS cartes, jamais quatre : `zip("ABC", choix)` TRONQUE EN SILENCE.
# ⭐ ENONCE SUR DEUX LIGNES le 06/12 : sur une seule il rapetissait a 0,80 et touchait
# le bord droit. Relu a l'image. ⛔ Aucun mot retire — c'est la LIGNE qu'on coupe, et
# c'est deja le geste de `lim_infini.Q04`, qui tient sa taille pleine sur deux lignes.
Q04 = (["La limite de x² + 1/x", "en +∞ vaut :"],
       [("+∞",), ("0",),
        ("1",)],
       {"fs_enonce": 32, "largeur": 6.0, "xl": 0.6}, "A")

# ⭐ ENONCE SUR DEUX LIGNES le 06/12 : il rapetissait a 0,84. Meme geste que Q04.
Q07 = (["La limite de x − √x", "en +∞ vaut :"],
       [("0",), ("−∞",),
        ("+∞",)],
       {"fs_enonce": 32, "largeur": 6.0, "xl": 0.6}, "C")

# ⚠️ La colonne des cartes commence à `xl = 0.6` : un bloc de la colonne de GAUCHE
# s'arrête donc avant. ⛔ Ce n'est pas une marge devinée, c'est le `xl` ci-dessus.
XMAX_G = 0.3

CARRE3 = lambda x: float(x) * float(x) + 3.0
CARRE = lambda x: float(x) * float(x)
INV = lambda x: 1.0 / float(x)
PRODUIT = lambda x: (3.0 - 1.0 / float(x)) * (2.0 + float(x))
DIFF = lambda x: float(x) * float(x) - float(x)


class LimOperations(EcransLim):
    nom_voix = "terminale-lim-operations"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_operations_marques.json"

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
        # deux questions-pauses (les deux valent +∞, § 4.3). ⚠️ « quand ∞ − ∞ ne vaut
        # pas 0 » a été écarté par le manifeste : c'est la réponse de `06-piege`.
        self.au_mot("deux limites connues, et une somme qui résiste")
        h = self.t("deux limites connues, et une somme qui résiste", 38,
                   ORANGE_RETENUE, larg=11.4)
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_fin("le score s'emballe-t-il aussi")
        b = self.t("le score s'emballe-t-il aussi ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def ecran_de_jeu(self):
        """Les deux compteurs de Noé, dessinés comme un HUD de jeu.

        ⛔ PAS DE COURBE SUR CET ÉCRAN, ET C'EST PESÉ : `01-situation` pose la
        question (« les deux montent, et le score ? »), et une courbe de x² − x la
        résoudrait d'un coup d'œil — c'est `06-piege` qui la trace, après que le piège
        a été nommé. Ici on montre le JEU, pas la fonction.
        ⚠️ Les trois cadres sont construits les uns par rapport aux autres : la cote
        du score est lue sur les deux compteurs, pas devinée."""
        combo = VGroup(self.t("COMBO", 26, GREY_A), self.t("x²", 54, BLEU_CALCUL))
        combo.arrange(DOWN, buff=0.18)
        malus = VGroup(self.t("MALUS", 26, GREY_A), self.t("x", 54, ROUGE_LIM))
        malus.arrange(DOWN, buff=0.18)
        for g, x in ((combo, -5.0), (malus, -1.6)):
            g.move_to(P(x, 1.55))
            g.add_to_back(SurroundingRectangle(g, color=GREY_B, buff=0.30,
                                               stroke_width=2, corner_radius=0.14))
        return combo, malus

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'écran de Noé", 40)
        self.play(Write(titre), run_time=0.5)

        combo, malus = self.ecran_de_jeu()
        self.au_fin("où x est le nombre de coups réussis")
        self.play(FadeIn(self.lettres(combo), shift=DOWN * 0.15), run_time=0.5)
        self.au_fin("il monte d'un point par coup")
        self.play(FadeIn(self.lettres(malus), shift=DOWN * 0.15), run_time=0.5)

        # ⚠️ LA COTE DU SCORE EST MESURÉE sur les deux compteurs qu'on vient de poser,
        # jamais écrite à la main : `next_to` du groupe des deux, et le centre en x
        # est celui de leur réunion.
        self.au_fin("x au carré moins x")
        duo = VGroup(combo, malus)
        score = VGroup(self.t("SCORE", 26, GREY_A),
                       self.t("x² − x", 54, JAUNE_TITRE))
        score.arrange(DOWN, buff=0.18)
        score.next_to(duo, DOWN, buff=0.75).align_to(duo, LEFT)
        score.shift(RIGHT * (duo.get_center()[0] - score.get_center()[0]))
        score.add_to_back(SurroundingRectangle(score, color=JAUNE_TITRE, buff=0.30,
                                               stroke_width=3, corner_radius=0.14))
        self.lettres(score)
        self.play(FadeIn(score, scale=1.1), run_time=0.5)

        self.au_mot("c'est justement ce qui rend la question difficile")
        b1 = self.pile([self.t("les DEUX", 30, ORANGE_RETENUE),
                        self.t("s'emballent", 30, ORANGE_RETENUE)], 1.9)
        self.play(FadeIn(b1))
        self.au_mot("on ne sait pas encore lequel gagne")
        b2 = self.sous(self.pile([self.t("lequel gagne ?", 30, JAUNE_TITRE)], 0), b1,
                       buff=0.34)
        self.play(FadeIn(b2))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Morceau par morceau", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ PAS DE GRADUATION SUR LES VALEURS QUE LE MARCHEUR VA LIRE (1, 3, 5 en
        # abscisse ; 4, 12, 28 en ordonnée) : une graduation posée au même endroit que
        # la lecture la pousserait d'un cran pour rien (`PLACE 2/4`).
        G = self.graphe(CARRE3, (-0.8, 5.2, 2), (-2.0, 31.0, 10),
                        centre=(-3.5, 0.0), w=5.0, h=3.9,
                        grad_x=(2, 4), grad_y=(20,), trace=(0.0, 5.2))
        self.add(G.ax, G.etiq)
        self.play(Create(G.cf), run_time=0.8)
        self.add(self.g_etiq_courbe(G, "x² + 3", x=4.1, fs=24))

        self.au_fin("qui ne bouge jamais")
        b1 = self.pile([self.t("x²  →  +∞", 32, BLEU_CALCUL),
                        self.t("3  →  3", 32, GREY_A)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LE GESTE DE LA SÉRIE. ⛔ On ajoute l'objet RENDU (`M`), pas ses morceaux.
        self.au_fin("en 1, le score vaut 4")
        M = self.g_marcheur(G, [1.0, 3.0, 5.0])
        self.play(FadeIn(M), run_time=0.5)
        self.au_fin("il vaut 12")
        self.play(*M.vers(3.0))
        self.au_fin("il vaut 28")
        self.play(*M.vers(5.0))

        self.au_fin("la somme s'emballe aussi")
        b2 = self.sous(self.pile([self.t("somme :", 26, GREY_A),
                                  self.t("x² + 3  →  +∞", 30, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("multiplier l'infini par 3 donne l'infini")
        b3 = self.sous(self.pile([self.t("produit :", 26, GREY_A),
                                  self.t("x² × 3  →  +∞", 30, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("tend vers 0")
        b4 = self.sous(self.pile([self.t("quotient :", 26, GREY_A),
                                  self.t("3/x²  →  0", 30, VERT_OK)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les trois tables", 42)
        self.play(Write(titre), run_time=0.5)

        # ⭐⭐ LES QUATRE FORMES INDÉTERMINÉES SONT DÉTECTÉES PAR LE SOCLE, pas
        # colorées à la main : `tab_limites` normalise chaque case et la confronte à
        # `_INDETERMINEES_LUES`, puis elle IMPRIME combien de cases rouges sur combien
        # de cases lues (famille `FORMES` du dry run). ⛔ Ce compte est à CONFRONTER
        # au manifeste : on en veut exactement QUATRE, sur 14 cases.
        tab = self.tab_limites([
            ("Somme", [("L + ∞", "+∞"), ("∞ − ∞", "?")]),
            ("Produit", [("L × ∞  (L > 0)", "+∞"), ("0 × ∞", "?")]),
            ("Quotient", [("L / ∞", "0"), ("∞/∞", "?"), ("0/0", "?")]),
        ], y=-0.15)
        mots = ["infini moins infini ne donne rien du tout",
                "zéro fois l'infini ne donne rien",
                "zéro sur zéro non plus"]
        for bloc, mot in zip(tab.blocs, mots):
            self.au_fin(mot)
            self.play(FadeIn(bloc, shift=RIGHT * 0.2), run_time=0.45)

        self.au_mot("Regarde les quatre cases rouges")
        b1 = self.pile([self.t("les 4 cases rouges :", 28, ROUGE_LIM),
                        self.t("∞ − ∞     0 × ∞", 30, ROUGE_LIM),
                        self.t("∞/∞       0/0", 30, ROUGE_LIM)], 1.6)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_mot("la table ne suffit pas")
        b2 = self.sous(self.pile([self.t("INDÉTERMINÉES :", 28, JAUNE_TITRE),
                                  self.t("la table ne suffit pas,", 26),
                                  self.t("il faut TRAVAILLER", 26)], 0), b1,
                       buff=0.34)
        self.play(FadeIn(b2))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. Les deux MORCEAUX sont
        # là, chacun sur sa courbe : la question est de les recoller, et les trois
        # cartes portent trois façons de le faire. Aucune n'est réfutée par l'image.
        # ⚠️ DEUX COURBES, UN SEUL REGISTRE DE TEXTES : `H.etiquettes` est RECOLLÉ sur
        # celui de `G` (la MÊME liste, pas une copie), sinon `_g_etiq` placerait
        # l'étiquette de 1/x sans voir celle de x². Et `H.cf` est inscrit dans
        # `G.courbes` pour que `g_effacer(G)` le reprenne — un objet hors registre
        # SURVIT à l'effacement, et c'est la cause n° 1 des défauts de la série
        # voisine.
        G = self.graphe(CARRE, (-0.4, 4.2, 1), (-0.5, 4.6, 1),
                        centre=(-4.3, 0.1), w=3.6, h=3.0,
                        grad_x=(1, 4), grad_y=(1, 4), trace=(0.0, 2.14))
        H = self.graphe(INV, (-0.4, 4.2, 1), (-0.5, 4.6, 1),
                        centre=(-4.3, 0.1), w=3.6, h=3.0,
                        color=VIOLET_ACCENT, trace=(0.23, 4.2))
        H.etiquettes = G.etiquettes
        G.courbes = list(G.courbes) + [H.cf]
        self.add(G.ax, G.etiq, G.cf, H.cf)
        self.play(FadeIn(self.g_etiq_courbe(G, "x²", x=1.85)),
                  FadeIn(self.g_etiq_courbe(H, "1/x", x=2.6)), run_time=0.3)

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
        print(f"  mesure e2-04 : bas des cartes = "
              f"{min(float(c.get_bottom()[1]) for c in cartes):.2f}, bas de "
              f"pause = {float(pause.get_bottom()[1]):.2f} (limite -2.15)",
              flush=True)
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, G

    def reponse_1(self, cartes, pause, rebours, G):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : sans cet effacement, les
        # blocs s'écriraient PAR-DESSUS les axes et les deux courbes de la question.
        self.play(*self.g_effacer(G), run_time=0.3)
        self.au_fin("Un sur x tend vers 0")
        g = self.gauche(self.pile([self.t("x²  →  +∞", 36, BLEU_CALCUL),
                                   self.t("1/x  →  0", 36, VIOLET_ACCENT)], 0), 2.2,
                        xmax=XMAX_G)
        self.lettres(g)
        self.play(FadeIn(g))
        self.au_fin("c'est-à-dire plus l'infini")
        r = self.gauche(self.t("+∞ + 0 = +∞", 46, VERT_OK), 0.75, xmax=XMAX_G)
        self.lettres(r)
        self.play(FadeIn(r, scale=1.15))
        self.au_mot("ne regarde qu'un seul morceau")
        a = self.gauche(self.pile([self.t("B ne regarde", 30, ROUGE_LIM),
                                   self.t("qu'un seul morceau", 30, ROUGE_LIM)],
                                  0), -0.7, xmax=XMAX_G)
        self.play(FadeIn(a))
        self.au_mot("puis on lit la table")
        m = self.gauche(self.t("chaque morceau, puis la table", 30, JAUNE_TITRE,
                               larg=6.4), -2.0, xmax=XMAX_G)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le score avec bonus", 40)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ Le tracé démarre à 0,5 : (3 − 1/x) plonge vers −∞ près de 0, et le garde
        # `HORS-FENETRE` du socle crierait, à juste titre.
        G = self.graphe(PRODUIT, (-1.0, 8.6, 2), (-2.0, 31.0, 10),
                        centre=(-3.5, 0.0), w=5.0, h=3.9,
                        grad_x=(2, 6), grad_y=(10,), trace=(0.5, 8.6))
        self.add(G.ax, G.etiq)

        self.au_fin("le tout multiplié par 2 plus x")
        b1 = self.pile([self.t("(3 − 1/x)(2 + x)", 32, JAUNE_TITRE)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.play(Create(G.cf), run_time=0.8)

        self.au_fin("donc vers 3")
        b2 = self.sous(self.pile([self.t("3 − 1/x  →  3", 30, BLEU_CALCUL)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("2 plus x, tend vers plus l'infini")
        b3 = self.sous(self.pile([self.t("2 + x  →  +∞", 30, VIOLET_ACCENT)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("donne plus l'infini")
        b4 = self.sous(self.pile([self.t("3 × (+∞) = +∞", 32, VERT_OK),
                                  self.t("le score  →  +∞", 28, VERT_OK)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_fin("en 1 le score vaut 6")
        M = self.g_marcheur(G, [1.0, 4.0, 8.0])
        self.play(FadeIn(M), run_time=0.5)
        self.au_fin("il vaut 16,5")
        self.play(*M.vers(4.0))
        self.au_fin("il vaut 28,75")
        self.play(*M.vers(8.0))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège : ∞ − ∞", 42, ROUGE_LIM)
        self.play(Write(titre), run_time=0.5)
        G = self.graphe(DIFF, (-0.5, 4.2, 1), (-1.5, 13.5, 5),
                        centre=(-3.6, 0.0), w=4.8, h=3.9,
                        grad_x=(3,), grad_y=(5, 10), trace=(0.0, 4.2))
        self.add(G.ax, G.etiq)
        self.play(Create(G.cf), run_time=0.8)
        self.add(self.g_etiq_courbe(G, "x² − x", x=3.4, fs=24))

        self.au_fin("Les deux s'emballent")
        b1 = self.pile([self.t("x²  →  +∞", 30, BLEU_CALCUL),
                        self.t("x  →  +∞", 30, ROUGE_LIM)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("et c'est faux")
        b2 = self.sous(self.pile([self.t("∞ − ∞ = 0 ?", 32, ROUGE_LIM),
                                  self.t("NON", 32, ROUGE_LIM)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("en 1 le score vaut 0")
        M = self.g_marcheur(G, [1.0, 2.0, 4.0])
        self.play(FadeIn(M), run_time=0.5)
        self.au_fin("en 2 il vaut 2")
        self.play(*M.vers(2.0))
        self.au_fin("en 4 il vaut 12")
        self.play(*M.vers(4.0))

        self.au_fin("x fois x moins 1")
        b3 = self.sous(self.pile([self.t("on FACTORISE :", 26, JAUNE_TITRE),
                                  self.t("x² − x = x(x − 1)", 30, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("le score tend vers plus l'infini")
        b4 = self.sous(self.pile([self.t("+∞ × (+∞) = +∞", 30, VERT_OK)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ AUCUNE COURBE ICI, ET C'EST UN ARBITRAGE PESÉ. Tracer x et √x côte à
        # côte montre d'un coup d'œil que x écrase √x : l'écran donnerait sa propre
        # réponse, et les cartes B et −∞ tomberaient à l'œil. La colonne de gauche
        # porte donc les deux limites CONNUES et le NOM de la forme — c'est la donnée
        # du problème, et la nommer ne la résout pas : toute la difficulté de cette
        # question est là.
        don = self.gauche(self.pile([self.t("ce que tu sais :", 28, GREY_A),
                                     self.t("x  →  +∞", 38, BLEU_CALCUL),
                                     self.t("√x  →  +∞", 38, VIOLET_ACCENT)], 0),
                          1.5, xmax=XMAX_G)
        self.lettres(don)
        self.play(FadeIn(don), run_time=0.5)
        forme = self.gauche(self.pile([self.t("donc la forme est", 26, GREY_A),
                                       self.t("∞ − ∞", 48, ROUGE_LIM)], 0), -1.2,
                            xmax=XMAX_G)
        self.lettres(forme)
        self.play(FadeIn(forme, scale=1.1), run_time=0.5)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        print(f"  mesure e2-07 : bas des cartes = "
              f"{min(float(c.get_bottom()[1]) for c in cartes):.2f}, bas de "
              f"pause = {float(pause.get_bottom()[1]):.2f} (limite -2.15)",
              flush=True)
        self.q_pause(pause, rebours, "07", t0, "C")
        # ⛔⛔ LES DEUX BLOCS DE DONNÉES SONT RENDUS. Ils ne sont pas sur un repère,
        # donc aucun `g_effacer` ne les connaît : sans ce retour ils resteraient
        # affichés par-dessus la réponse, et aucune famille du dry run ne le verrait.
        return cartes, pause, rebours, (don, forme)

    def reponse_2(self, cartes, pause, rebours, objets):
        don, forme = objets
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.play(FadeOut(don), FadeOut(forme), run_time=0.3)
        self.au_fin("racine de x fois racine de x moins 1")
        g = self.gauche(self.pile([self.t("on FACTORISE :", 28, JAUNE_TITRE),
                                   self.t("x − √x = √x(√x − 1)", 34, VERT_OK)], 0),
                        2.2, xmax=XMAX_G)
        self.lettres(g)
        self.play(FadeIn(g))
        self.au_fin("part vers plus l'infini")
        r = self.gauche(self.t("+∞ × (+∞) = +∞", 40, VERT_OK), 0.8, xmax=XMAX_G)
        self.lettres(r)
        self.play(FadeIn(r, scale=1.15))
        self.au_fin("il vaut 999 000")
        v = self.gauche(self.pile([self.t("en 100 :  90", 28, BLEU_CALCUL),
                                   self.t("en 10 000 :  9 900", 28, BLEU_CALCUL),
                                   self.t("en 1 000 000 :  999 000", 28,
                                          BLEU_CALCUL)], 0), -0.75, xmax=XMAX_G)
        self.lettres(v)
        self.play(FadeIn(v))
        self.au_mot("dès que x dépasse 1")
        m = self.gauche(self.t("√x est bien plus petit que x", 30, ROUGE_LIM,
                               larg=6.4), -2.0, xmax=XMAX_G)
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
        lignes = [("on calcule chaque morceau, puis on lit la table",
                   "puis on lit la table"),
                  ("L + ∞ = +∞     L × (+∞) = +∞ si L > 0     L/(+∞) = 0",
                   "divisé par l'infini donne 0"),
                  ("les 4 formes indéterminées :  ∞ − ∞     0 × ∞     ∞/∞     0/0",
                   "et zéro sur zéro"),
                  ("devant une forme indéterminée : FACTORISER ou SIMPLIFIER",
                   "ou on simplifie l'expression"),
                  ("x² − x = x(x − 1)  →  +∞",
                   "et cela tend vers plus l'infini")]
        bloc = VGroup(*[self.t(s, 30, larg=11.4) for s, _ in lignes])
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
        self.au_mot("les trois tables suffisent")
        s = self.t("deux limites, et les trois tables suffisent", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("c'est une forme zéro fois l'infini")
        q1 = self.lettres(self.t("(1/x) × x²     quand x → +∞", 44, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        # ⛔⛔ L'ANCRE EST LONGUE A DESSEIN. « quand x tend vers plus l'infini ? »
        # paraît DEUX fois dans ce clip (positions 131 et 298) : `au_fin` prend la
        # PREMIÈRE, donc le second défi se posait à l'instant du PREMIER, avant que la
        # voix l'ait dit — et en arrière de l'ancre précédente. ⚠️ Trouvé par
        # `ordre-ancres-limites.py`, et par lui seul : `RETARD` est MUET sans marques,
        # et `AMBIGU` ne vit que dans le socle des shorts, sur `au_mot`.
        self.au_fin("par un sur x moins 2, quand x tend vers plus l'infini ?")
        q2 = self.lettres(self.t("(x + 1)(1/x − 2)     quand x → +∞", 44,
                                 VIOLET_ACCENT))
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
        # montrerait pas — elle prend la DERNIÈRE image.
        self.au_mot("elle ne conclut pas")
        g1 = self.gauche(self.pile([self.t("0 × ∞ : la table", 28, ROUGE_LIM),
                                    self.t("ne conclut pas", 28, ROUGE_LIM)], 0),
                         2.0, xmax=1.9)
        self.play(FadeIn(g1))
        self.au_fin("c'est tout simplement x")
        r1 = self.gauche(self.pile([self.t("(1/x) × x² = x", 32, VERT_OK),
                                    self.t("donc  →  +∞", 30, VERT_OK)], 0), 0.4,
                         xmax=1.9)
        self.lettres(r1)
        self.play(FadeIn(r1))

        self.au_fin("c'est-à-dire moins 2")
        g2 = self.pile([self.t("x + 1  →  +∞", 30, VIOLET_ACCENT),
                        self.t("1/x − 2  →  −2", 30, VIOLET_ACCENT)], 2.0)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("la limite est moins l'infini")
        r2 = self.sous(self.pile([self.t("+∞ × (−2) = −∞", 32, VERT_OK)], 0), g2,
                       buff=0.34)
        self.lettres(r2)
        self.play(FadeIn(r2))

        self.au_mot("on simplifie ou on factorise")
        b3 = self.gauche(self.t("forme indéterminée : on simplifie, ou on factorise",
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
            ("On calcule chaque morceau,",
             "puis on lit la table des opérations"),
            "L + ∞ = +∞ · L × (+∞) = +∞ si L > 0 · L/(+∞) = 0",
            ("Les QUATRE formes indéterminées :",
             "∞ − ∞ · 0 × ∞ · ∞/∞ · 0/0"),
            "∞ − ∞ ne vaut pas 0 : x² − x = x(x − 1) tend vers +∞",
            ("Indéterminé veut dire",
             "« la table ne suffit pas », pas « impossible »"),
        ])
        self.page_abonnement()
