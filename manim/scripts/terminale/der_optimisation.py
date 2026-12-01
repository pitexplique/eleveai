# der_optimisation.py
# EleveAI — Maths Tle spé — paysage « 40 m de grillage, quelle surface au maximum ? »
# (16:9), ceinture VERTE. Micro du coach : derivation_optimisation (notion
# derivation_fonction). Épisode 7 sur 8 de la série « DÉRIVATION ET VARIATIONS ».
# Centre : nature-ecologie (liste fermée lib/videos/centres-interet.ts).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question de la surface maximale ;
#   · 01-situation  : l'enclos de Léa CONTRE LE MUR — 3 côtés, 40 m, A(x) = x(40−2x) ;
#   · 02-idee       : LE PETIT CAS x(6 − x) — la pente positive avant, négative
#                     après, NULLE au sommet. ⛔ Pas le vrai cas : il donnerait la
#                     réponse de `05-appliquer` ;
#   · 03-theoreme   : la méthode en QUATRE TEMPS (nommer · exprimer · dériver et
#                     annuler · tableau puis conclure) ;
#   · 04/04b        : question-pause n° 1 (on résout f ′(x) = 0 → réponse B) ;
#   · 05-appliquer  : l'enclos de 40 m en entier, avec son tableau — x = 10, 200 m² ;
#   · 06-piege      : f ′(a) = 0 ne SUFFIT pas (x³ en 0) ; et l'INTERVALLE décide
#                     (sur [0 ; 5] le maximum est au BORD : x = 5, A = 150) ;
#   · 07/07b        : question-pause n° 2 (x² − 6x + 10 sur [0 ; 5] → réponse A) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — la boîte sans couvercle, plaque de 12 cm ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/der_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ POURQUOI `02-idee` TRAITE UN AUTRE CAS QUE `05-appliquer`, ET C'EST LA RÈGLE
#   N° 10 DU § 3 : le petit cas x(6 − x) a son sommet en 3. Si `02-idee` avait pris
#   l'enclos, il aurait donné x = 10 — la réponse de l'écran d'application — et
#   l'élève n'aurait plus eu qu'à la recopier. ⛔ Aucun instrument ne voit ça : la
#   table de contrôle est au § 4.4 du manifeste.
# ⚠️ Bonne réponse : 04 → B, 07 → A (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ LES DEUX ÉCRANS DE QUESTION NE MONTRENT PAS CE QU'ILS POURRAIENT MONTRER :
#   · `04-question` montre une courbe ANONYME qui monte puis descend, sans nom et
#     sans sommet marqué. ⛔ Pas de tangente horizontale au sommet : ce serait
#     dessiner la carte B ;
#   · `07-question` ne montre PAS la courbe de x² − 6x + 10. Tracée, son minimum se
#     lirait à l'œil en x = 3, et c'est exactement la réponse. L'écran ne porte donc
#     que l'INTERVALLE, surligné sur une droite graduée — une donnée de l'énoncé, pas
#     un indice. La courbe arrive en `07b`, où elle PROUVE.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   bash manim/poste2/dry-derivation.sh e7

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-derivation.py`.
# ⭐ LA LONGUEUR : la bonne réponse est la PLUS COURTE des trois dans les deux cas —
#   les leurres portent leur fausse justification (« la fonction s'annule », « au
#   bord de l'intervalle », « le coefficient de x »), ce qui les rend meilleurs ET
#   plus longs.
Q04 = (["Pour trouver un maximum,", "on résout :"],
       [("f(x) = 0, la fonction", "s'annule"), ("f ′(x) = 0",),
        ("f ′(x) > 0, la fonction", "monte")],
       {"fs_enonce": 30}, "B")

Q07 = (["f(x) = x² − 6x + 10", "sur [0 ; 5],", "le minimum est en :"],
       [("x = 3",), ("x = 0, au bord", "de l'intervalle"),
        ("x = 6, le coefficient", "de x")],
       {"fs_enonce": 30}, "A")

PETIT = lambda x: float(x) * (6.0 - float(x))
BOSSE = lambda x: 4.0 * float(x) - float(x) * float(x) / 2.0
CUBE = lambda x: float(x) ** 3
MIN7 = lambda x: float(x) * float(x) - 6.0 * float(x) + 10.0


class DerOptimisation(EcransDer):
    nom_voix = "terminale-der-optimisation"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_optimisation_marques.json"

    # ── un outil d'ÉPISODE, pas de socle ────────────────────────────────────

    def pile_gauche(self, morceaux, y, xmax=6.2, buff=0.16):
        """Une pile de lignes posée dans la MOITIÉ GAUCHE, bornée à droite.

        ⛔ POURQUOI PAS `self.gauche(self.pile([...], 0), y)` : `pile()` passe par
        `col()`, qui borne la largeur à BORD_X − XL = 4,40, la largeur de la COLONNE
        DE DROITE. Un bloc de gauche qui a 11 unités devant lui se faisait donc
        rapetisser à 4,40 avant d'arriver à `gauche()`, et la réduction est
        SILENCIEUSE à l'image."""
        g = VGroup(*morceaux).arrange(DOWN, aligned_edge=LEFT, buff=buff)
        return self.gauche(g, y, xmax)

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Chercher un maximum", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("Elle a 40 mètres de grillage")
        h = self.lettres(self.t("40 m de grillage, et un mur", 42, ORANGE_RETENUE,
                                larg=11.0))
        self.play(FadeIn(h.move_to(P(-0.6, 1.15))))
        self.au_mot("quelle surface au maximum")
        b = self.t("quelle surface au maximum ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.1)), shift=UP * 0.15))
        # ⭐ L'ACCROCHE DU § 4.3, À L'ÉCRAN VERS 8 s. Elle ne contient la réponse
        # d'aucune des deux questions-pauses — contre-contrôlé au § 4.3 du manifeste
        # (« le sommet, et comment on le trouve » y avait justement été écarté).
        self.au_mot("une quantité à rendre la plus grande possible")
        a = self.t("une quantité à rendre la plus grande possible", 32, GREY_A,
                   larg=10.8)
        self.play(FadeIn(a.move_to(P(-0.6, -1.25))))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'enclos de Léa", 40)
        self.play(Write(titre), run_time=0.5)

        # ⭐⭐ LE DESSIN EST CONSTRUIT ICI, PAS DANS UN HELPER, ET C'EST UNE DÉCISION
        # DE MESURE : les chaînes d'un helper défini en tête de classe sont
        # rattachées au clip `None` par `temps-de-lecture-derivation.py` (le dernier
        # `dire` vu avant elles dans le FICHIER), donc elles sortent de la mesure du
        # débit de lecture — sans que rien ne le dise. Écrites ici, elles comptent.
        # ⛔ Et le dessin n'est PAS un repère : un rectangle posé dans un repère
        # obligerait à graduer des axes qui ne disent rien. Il porte ses longueurs
        # écrites, et c'est tout ce dont la figure a besoin.
        x0, x1, y0, y1 = -5.3, -2.3, -0.6, 1.4
        mur = Line(P(x0 - 0.45, y1), P(x1 + 0.45, y1), color=GREY_A, stroke_width=12)
        fond = Polygon(P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1), stroke_width=0,
                       fill_color=VERT_OK, fill_opacity=0.12)
        cotes = VGroup(Line(P(x0, y1), P(x0, y0)), Line(P(x0, y0), P(x1, y0)),
                       Line(P(x1, y0), P(x1, y1))).set_stroke(ORANGE_RETENUE, 6)

        self.au_mot("Le mur du fond fait un côté")
        e_mur = self.t("MUR", 24, GREY_A).next_to(mur, UP, buff=0.12)
        self.play(Create(mur), FadeIn(self.sans_audit(e_mur)), run_time=0.5)
        self.play(FadeIn(fond), Create(cotes), run_time=0.7)

        self.au_fin("que j'appelle x")
        cg = self.t("x", 30, ORANGE_RETENUE).next_to(cotes[0], LEFT, buff=0.16)
        cd = self.t("x", 30, ORANGE_RETENUE).next_to(cotes[2], RIGHT, buff=0.16)
        self.play(FadeIn(self.sans_audit(cg)), FadeIn(self.sans_audit(cd)))
        b1 = self.pile([self.t("3 côtés à clôturer", 30, ORANGE_RETENUE),
                        self.t("le mur fait le quatrième", 26)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("le côté du bas vaut 40 moins deux x")
        cb = self.lettres(self.t("40 − 2x", 30, ORANGE_RETENUE))
        cb.next_to(cotes[1], DOWN, buff=0.18)
        self.play(FadeIn(cb))
        b2 = self.sous(self.pile([self.t("2x + y = 40", 30),
                                  self.t("y = 40 − 2x", 30, ORANGE_RETENUE)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("x fois 40 moins deux x")
        b3 = self.sous(self.t("A(x) = x(40 − 2x)", 32, BLEU_CALCUL), b2)
        self.lettres(b3)
        self.play(FadeIn(b3, scale=1.1))

        self.au_mot("quel x donne la plus grande aire")
        b4 = self.sous(self.pile([self.t("quel x donne", 28, JAUNE_TITRE),
                                  self.t("la plus grande aire ?", 28, JAUNE_TITRE)], 0),
                       b3, buff=0.26)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le mécanisme, à nu", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ Le tracé s'arrête à 6,0 et pas à 6,4 : x(6 − x) devient négatif au-delà
        # de 6 et la fenêtre ne descend qu'à −1,0. À 6,2 la courbe vaut −1,24, et le
        # garde `HORS-FENETRE` du socle le dirait — il vaut mieux l'éviter.
        G = self.graphe(PETIT, (-0.4, 6.4, 1), (-1.0, 10.5, 1),
                        fp=lambda x: 6.0 - 2.0 * float(x), centre=(-3.9, 0.0), w=4.8,
                        h=4.2, grad_x=(1, 3, 5), grad_y=(9,), trace=(0.0, 6.0))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.au_mot("la fonction x fois 6 moins x")
        self.play(Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.g_etiq_courbe(G, "x(6 − x)", x=4.7, fs=24,
                                            dessous=True)), run_time=0.3)

        # ⭐⭐ TROIS TANGENTES, DANS CET ORDRE, ET C'EST TOUT L'ÉCRAN : elle monte,
        # elle descend, elle est plate. Le maximum n'est pas « là où c'est haut »,
        # c'est là où la pente CHANGE DE SIGNE.
        self.au_fin("sa pente est positive")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.0)), run_time=0.6)
        b1 = self.pile([self.t("avant :  pente > 0", 28, VERT_OK)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("sa pente est négative")
        self.play(Create(self.g_tangente(G, 5.0, demi=1.0)), run_time=0.6)
        b2 = self.sous(self.t("après :  pente < 0", 28, ROUGE_ERREUR), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("sa pente vaut zéro")
        self.play(Create(self.g_tangente(G, 3.0, demi=1.4)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 3.0, 9.0, ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        b3 = self.sous(self.t("AU sommet :  pente = 0", 28, ORANGE_RETENUE), b2)
        self.lettres(b3)
        self.play(FadeIn(b3, scale=1.1))

        self.au_mot("où la pente change de signe")
        b4 = self.sous(self.pile([self.t("un maximum :", 26, JAUNE_TITRE),
                                  self.t("la pente change de signe", 26,
                                         JAUNE_TITRE)], 0), b3, buff=0.28)
        self.play(FadeIn(b4))

        self.au_fin("la hauteur y vaut 9")
        b5 = self.sous(self.t("sommet :  x = 3,  g = 9", 26), b4, buff=0.26)
        self.lettres(b5)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La méthode, en quatre temps", 40)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE FIGURE ICI, ET C'EST LE MÊME ARBITRAGE QUE `03-theoreme` DE E1 :
        # cet écran porte QUATRE lignes de méthode, et une méthode se lit en entier
        # d'un coup d'œil. Dans la colonne de droite (4,4 de large) elles tombent
        # sous 20 px, illisibles sur un téléphone. Elles prennent donc toute la
        # largeur, et la figure a déjà fait son travail en `02-idee`.
        lignes = [("1.  nommer x, et dire son intervalle",
                   "on dit sur quel intervalle elle vit"),
                  ("2.  exprimer la quantité en fonction de x",
                   "en fonction de cette variable, et d'elle seule"),
                  ("3.  dériver, et résoudre  f ′(x) = 0",
                   "on résout f prime de x égale zéro"),
                  ("4.  tableau de variations, puis conclure",
                   "on dresse le tableau de variations")]
        bloc = VGroup(*[self.t(s, 34, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.42).move_to(P(-0.4, 0.75))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        # ⭐ LA LIGNE QUI DIT OÙ ÇA RATE, et elle est à sa place : les deux premiers
        # temps sont du français, et c'est le français qui est raté.
        self.au_mot("deux premiers sont du français")
        w = self.t("les deux premiers sont du français, les deux derniers du calcul",
                   30, JAUNE_TITRE, larg=11.4)
        self.play(FadeIn(w.move_to(P(-0.4, -2.1))))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. La figure ne porte
        # qu'une courbe ANONYME qui monte puis descend : le rappel de ce qu'est un
        # maximum, et rien de plus. ⛔ Pas de sommet marqué, PAS de tangente
        # horizontale — ce serait dessiner la carte B. Pas de nom non plus : nommer
        # la fonction inviterait à la dériver au lieu de choisir une méthode.
        # ⚠️ Deux graduations seulement, et ni l'une ni l'autre n'est l'abscisse du
        # sommet (4) : elles donnent l'échelle, elles ne désignent rien.
        G = self.graphe(BOSSE, (-0.4, 8.5, 1), (-1.0, 9.5, 1),
                        fp=lambda x: 4.0 - float(x), centre=(-4.4, 0.0), w=3.9,
                        h=3.6, grad_x=(2, 6), trace=(0.0, 8.0))
        self.add(G.ax, G.etiq, G.cf)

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
        return cartes, pause, rebours, G

    def reponse_1(self, cartes, pause, rebours, G):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite des cartes, qui
        # occupent la colonne de droite. Tout commentaire va donc à GAUCHE, et le
        # rappel de la question s'EFFACE. ⭐ `FadeOut(G)` ne suffirait pas : la
        # courbe et les étiquettes sont des ATTRIBUTS de `graphe()`, pas des enfants.
        self.play(*self.g_effacer(G), run_time=0.3)
        # ⛔⛔ ET LE `xmax` SE MESURE SUR LES CARTES, IL NE SE DEVINE PAS. Le
        # commentaire ci-dessus dit juste que tout commentaire va à GAUCHE — mais les
        # quatre blocs étaient bornés à 6,2, c'est-à-dire la marge du CADRE, pas le
        # bord des cartes. Vu à l'image le 01/12 : « A : f(x) = 0 donne où la courbe
        # COUPE l'axe » traversait toute la colonne de droite et filait jusqu'au bord.
        # ⛔ Rien ne le disait : le texte est DANS le cadre, donc `BORDS=1` se tait, et
        # une carte n'est pas un bloc de texte au sens de `RECOUVREMENT`.
        # ⭐ On demande leur bord aux cartes que le socle a posées — leçon n° 6 du
        # § 10.8 : un calcul qui modélise le socle au lieu de le lui demander est une
        # seconde implémentation, et deux implémentations divergent en silence.
        xm = min(float(c.get_left()[0]) for c in cartes) - 0.25
        self.au_mot("la tangente est horizontale")
        g0 = self.gauche(self.lettres(self.t("f ′(x) = 0", 52, VERT_OK)), 2.1,
                         xmax=min(5.0, xm))
        self.play(FadeIn(g0, scale=1.2))

        self.au_mot("les endroits où la courbe coupe l'axe des abscisses")
        g1 = self.gauche(self.t("A : f(x) = 0 donne où la courbe COUPE l'axe", 28,
                                ROUGE_ERREUR, larg=10.4), 0.9, xmax=xm)
        self.lettres(g1)
        self.play(FadeIn(g1))

        # ⭐ LA RÉFUTATION PAR UN NOMBRE, sur l'enclos lui-même : l'aire est nulle aux
        # deux bords, et ce sont justement les deux plus mauvais enclos.
        self.au_fin("deux enclos plats")
        g2 = self.pile_gauche([self.t("sur l'enclos :  A(0) = 0  et  A(20) = 0", 28),
                               self.t("deux enclos plats, pas un maximum", 28,
                                      ROUGE_ERREUR)], -0.5, xmax=xm)
        self.lettres(g2)
        self.play(FadeIn(g2))

        self.au_mot("donne tout un intervalle")
        g3 = self.pile_gauche([self.t("C : f ′(x) > 0 donne un INTERVALLE,", 28,
                                      ROUGE_ERREUR),
                               self.t("pas un point", 28, ROUGE_ERREUR)], -2.0,
                              xmax=xm)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les 40 mètres de Léa", 40)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("elle vit entre zéro et 20 mètres")
        b1 = self.pile([self.t("1.  x dans [0 ; 20]", 30)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("l'aire vaut x fois 40 moins deux x")
        b2 = self.sous(self.t("2.  A(x) = x(40 − 2x)", 30, BLEU_CALCUL), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("sa dérivée vaut 40 moins quatre x")
        b3 = self.sous(self.t("3.  A ′(x) = 40 − 4x", 30, ORANGE_RETENUE), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("donne x égale 10")
        b4 = self.sous(self.t("40 − 4x = 0 :  x = 10", 30), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))

        # ⭐ LE TABLEAU DE VARIATIONS, et c'est le QUATRIÈME temps de la méthode :
        # il dit ce qu'une dérivée nulle ne dit pas, à savoir ce qui se passe AVANT
        # et APRÈS. Sans lui, x = 10 n'est qu'un candidat.
        self.au_mot("Quatrième temps : le tableau")
        tab = self.tab_variations(("0", "10", "20"), ("+", "−"),
                                  (("0", "200"), ("200", "0")), x0=-6.4, y=0.15,
                                  larg=5.2, h=2.1)
        self.play(FadeIn(tab), run_time=0.8)

        self.au_fin("c'est-à-dire 200 mètres carrés")
        b5 = self.sous(self.pile([self.t("A(10) = 10 × 20 = 200", 28, VERT_OK),
                                  self.t("200 m² : 10 m sur 20 m", 28, VERT_OK)], 0),
                       b4, buff=0.28)
        self.lettres(b5)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ Le tracé s'arrête à ±1,5 : x³ vaut ±3,375 là, pour une fenêtre à ±3,4.
        # À ±1,6 il vaudrait ±4,10 et le garde `HORS-FENETRE` crierait.
        G = self.graphe(CUBE, (-1.6, 1.6, 1), (-3.4, 3.4, 1),
                        fp=lambda x: 3.0 * float(x) * float(x), centre=(-3.9, 0.0),
                        w=4.2, h=4.0, grad_x=(-1, 1), grad_y=(2,),
                        trace=(-1.5, 1.5))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.7)
        self.play(FadeIn(self.g_etiq_courbe(G, "x³", x=1.25, fs=24)), run_time=0.3)

        self.au_fin("une dérivée nulle ne suffit pas")
        b1 = self.pile([self.t("1.  f ′(a) = 0 ne SUFFIT pas", 28, ROUGE_ERREUR)],
                       2.7)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("sa tangente est horizontale")
        self.play(Create(self.g_tangente(G, 0.0, demi=1.3)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 0.0, 0.0, ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        b2 = self.sous(self.t("sur x³ :  f ′(0) = 0", 28, ORANGE_RETENUE), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("ni maximum ni minimum")
        b3 = self.sous(self.pile([self.t("ça monte avant ET après :", 26),
                                  self.t("ni max ni min", 26, ROUGE_ERREUR)], 0), b2,
                       buff=0.26)
        self.play(FadeIn(b3))

        self.au_mot("c'est le tableau de signes qui tranche")
        b4 = self.sous(self.t("le tableau tranche", 26, VERT_OK), b3, buff=0.26)
        self.play(FadeIn(b4))

        # ⭐⭐ LE SECOND PIÈGE EST LE PLUS COÛTEUX EN DEVOIR : sur [0 ; 5] la dérivée
        # ne s'annule PAS, et le maximum existe quand même — il est au BORD. Un élève
        # qui ne résout que f ′(x) = 0 ne le trouve jamais.
        self.au_mot("Deuxième piège : l'intervalle")
        b5 = self.sous(self.t("2.  l'intervalle décide", 28, ROUGE_ERREUR), b4,
                       buff=0.30)
        self.lettres(b5)
        self.play(FadeIn(b5))

        self.au_fin("c'est-à-dire 150 mètres carrés")
        b6 = self.sous(self.pile([self.t("sur [0 ; 5] : A monte partout", 26),
                                  self.t("max au BORD :  x = 5,  A = 150", 26,
                                         VERT_OK)], 0), b5, buff=0.26)
        self.lettres(b6)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ PAS DE COURBE ICI, ET C'EST UN ARBITRAGE PESÉ : tracée, la parabole
        # x² − 6x + 10 montre son minimum en x = 3, et c'est exactement la bonne
        # carte. L'écran ne porte donc que l'INTERVALLE, surligné sur une droite
        # graduée — une donnée de l'énoncé, pas un indice. ⭐ Et il sert vraiment :
        # la carte B parle du BORD de cet intervalle, donc l'élève a besoin de le
        # voir pour comprendre la question. La courbe arrive en `07b`.
        ax, etiq = self.plan_axes((-0.6, 6.2, 1), (-0.6, 0.6, 1), centre=(-4.3, 0.4),
                                  w=3.8, h=0.8, grad_x=(0, 1, 2, 3, 4, 5))
        bande = self.sans_audit(self.bande(ax, 0.0, 5.0))
        self.add(ax, etiq, bande)
        lab = self.lettres(self.t("x dans [0 ; 5]", 30, VERT_OK))
        self.add(lab.move_to(P(-4.3, -0.7)))
        # ⛔⛔ CES QUATRE OBJETS SONT RENDUS A L'APPELANT, ET CE N'EST PAS DU CONFORT.
        # `07b-reponse` ne fait pas de `clear()` — il hérite des cartes — et il trace
        # SA PROPRE figure au même endroit, centre (−4,3). Sans de quoi les effacer,
        # la droite graduée de la question, sa bande et son étiquette « x dans [0 ; 5] »
        # restaient SOUS la parabole : vu à l'image le 01/12, l'étiquette était posée
        # sur les graduations de la nouvelle figure et sur son « 1 » d'axe.
        # ⛔ Ils ne sont PAS dans un objet `graphe()`, donc `g_effacer` ne les connaît
        # pas : il n'y avait rien pour les reprendre, et rien ne le disait.
        fig_q = (ax, etiq, bande, lab)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "A")
        return cartes, pause, rebours, fig_q

    def reponse_2(self, cartes, pause, rebours, fig_q):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⭐ LA COURBE ARRIVE MAINTENANT : à l'écran de question elle aurait trié les
        # cartes, ici elle PROUVE. ⛔ Les cartes restent dans la colonne de droite :
        # la figure va à gauche, et les commentaires SOUS elle.
        # ⛔⛔ L'ORDRE DES DEUX BLOCS SUIT LA VOIX, ET IL ETAIT INVERSE. La voix dit
        # « On l'annule : deux x moins six egale zero DONNE X EGALE 3 » (pos 146) puis
        # « parce que LA DERIVEE EST NEGATIVE AVANT 3 et positive apres » (pos 210).
        # La scene posait le graphe sur la SECONDE et la ligne d'algebre sur la
        # PREMIERE : arrive a `au_fin("donne x egale 3")`, l'instant etait deja passe
        # de 4,48 s et la ligne paraissait d'un coup, sans attendre son mot.
        # ⭐ Mesure par le RETARD du dry run AVEC MARQUES : rien ne le disait avant,
        # `au_pos` ne crie que `if self._marques()`.
        # ⚠️ `g1` ne depend pas de `G` (il se place sur ses propres coordonnees), donc
        # le remonter ne change que son INSTANT, pas sa place a l'ecran.
        # ⛔⛔ ET ON EFFACE D'ABORD LA FIGURE DE LA QUESTION : la droite graduée, sa
        # bande et son étiquette occupent le centre (−4,3), exactement là où la
        # parabole de cet écran va se poser. Voir le commentaire de `question_2`.
        self.play(*[FadeOut(m) for m in fig_q if m in self.mobjects], run_time=0.3)
        self.au_fin("donne x égale 3")
        g1 = self.gauche(self.lettres(self.t("f ′(x) = 2x − 6 = 0 :  x = 3", 30,
                                             ORANGE_RETENUE)), -1.10, xmax=5.8)
        self.play(FadeIn(g1))

        self.au_mot("la dérivée est négative avant 3 et positive après")
        G = self.graphe(MIN7, (-0.5, 5.5, 1), (-0.8, 11.0, 1),
                        fp=lambda x: 2.0 * float(x) - 6.0, centre=(-4.3, 0.75),
                        w=3.6, h=2.9, grad_x=(3, 5), grad_y=(1, 10),
                        trace=(0.0, 5.0))
        self.play(Create(G.ax), FadeIn(G.etiq), Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.sans_audit(self.bande(G.ax, 0.0, 5.0))), run_time=0.3)

        self.au_fin("et la tangente ambre y est horizontale")
        self.play(Create(self.g_tangente(G, 3.0, demi=1.2)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 3.0, 1.0, VERT_OK), scale=2), run_time=0.3)
        g2 = self.gauche(self.lettres(self.t("f(3) = 1,   f(0) = 10,   f(5) = 5", 30,
                                             VERT_OK)), -1.90, xmax=5.8)
        self.play(FadeIn(g2))

        self.au_mot("La carte B regarde le bord zéro")
        g3 = self.pile_gauche(
            [self.t("B prend le bord : f(0) = 10, le PLUS grand", 24, ROUGE_ERREUR),
             self.t("C prend le coefficient, pas sa moitié", 24, ROUGE_ERREUR)],
            -2.75, xmax=5.2)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les cinq lignes paraissent d'un coup,
        # et leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("1.  je nomme x, et je dis son intervalle",
                   "je nomme la variable et je dis son intervalle"),
                  ("2.  j'exprime la quantité en fonction de x",
                   "en fonction de cette seule variable"),
                  ("3.  je dérive, et je résous  A ′(x) = 0",
                   "je résous la dérivée égale zéro"),
                  ("4.  je dresse le tableau de variations",
                   "je dresse le tableau de variations sur l'intervalle"),
                  ("5.  je conclus : x, ET la valeur maximale",
                   "en donnant la valeur de x et la valeur maximale")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.6))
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
        self.au_mot("une plaque carrée de 12 centimètres")
        s = self.lettres(self.t("une plaque de 12 cm, et quatre coins enlevés", 32,
                                GREY_A))
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("le tout au carré")
        q0 = self.lettres(self.t("V(x) = x(12 − 2x)²", 46, BLEU_CALCUL))
        self.play(FadeIn(q0.move_to(P(-0.2, 0.85))))
        self.au_fin("sur quel intervalle x peut-il vivre")
        q1 = self.t("1.  l'intervalle de x", 38, VIOLET_ACCENT)
        self.lettres(q1)
        self.play(FadeIn(q1.move_to(P(-0.2, -0.15))))
        self.au_fin("et combien vaut-il")
        q2 = self.t("2.  le x du maximum, et le volume", 38, VIOLET_ACCENT,
                    larg=11.0)
        self.lettres(q2)
        self.play(FadeIn(q2.move_to(P(-0.2, -1.1))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -2.2))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("x vit strictement entre zéro et 6")
        b1 = self.pile([self.t("1.  0 < x < 6", 30, VERT_OK)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("moins quatre x fois 12 moins deux x")
        b2 = self.sous(self.t("V ′ = (12−2x)² − 4x(12−2x)", 26), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⭐ LA FACTORISATION EST LE GESTE QUI SAUVE : sans elle, le signe d'une somme
        # de deux termes ne se lit pas. Avec elle, c'est un produit de deux facteurs
        # du premier degré.
        self.au_fin("fois 12 moins six x")
        b3 = self.sous(self.t("= (12 − 2x)(12 − 6x)", 28, VERT_OK), b2)
        self.lettres(b3)
        self.play(FadeIn(b3, scale=1.1))

        self.au_fin("et pour x égale 2")
        b4 = self.sous(self.t("x = 6 exclu,  donc x = 2", 28), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_mot("Le tableau montre")
        tab = self.tab_variations(("0", "2", "6"), ("+", "−"),
                                  (("0", "128"), ("128", "0")), x0=-6.4, y=0.15,
                                  larg=5.2, h=2.1)
        self.play(FadeIn(tab), run_time=0.8)

        self.au_fin("c'est-à-dire 128 centimètres cubes")
        b5 = self.sous(self.pile([self.t("V(2) = 2 × 8² = 128", 28, VERT_OK),
                                  self.t("soit 128 cm³", 28, VERT_OK)], 0), b4,
                       buff=0.28)
        self.lettres(b5)
        self.play(FadeIn(b5))

        self.au_mot("mobilise tout le chapitre")
        b6 = self.sous(self.t("le produit, puis le signe", 24, JAUNE_TITRE), b5,
                       buff=0.24)
        self.play(FadeIn(b6))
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
            "Un maximum est l'endroit où la pente change de signe",
            "La méthode : nommer x, exprimer, dériver, puis le tableau",
            "On résout f ′(x) = 0, et pas f(x) = 0",
            "Une dérivée nulle est un candidat : le tableau tranche",
            "Et sur un intervalle fermé, le maximum peut être au bord",
        ])
        self.page_abonnement()
