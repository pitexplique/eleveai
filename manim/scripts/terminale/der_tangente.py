# der_tangente.py
# EleveAI — Maths Tle spé — paysage « Il quitte la vague : dans quelle direction ? »
# (16:9), ceinture VERTE. Micro du coach : derivation_tangente (notion
# derivation_fonction). Épisode 6 sur 8 de la série « DÉRIVATION ET VARIATIONS ».
# Centre : surf (liste fermée lib/videos/centres-interet.ts).
#
# ⭐ CE MICRO EST L'UN DES QUATRE QUI REÇOIVENT DES RENVOIS DE REMÉDIATION DANS LE
#   VIDE : 2 renvois tombent sur `derivation_tangente`, et il n'avait aucune vidéo.
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question de la direction ;
#   · 01-situation  : Maé à Saint-Leu, sa trajectoire x²/4, et le point (2 ; 1) ;
#   · 02-idee       : LA TANGENTE EN 2, et le triangle de pente la LIT (+1, +1) ;
#   · 03-theoreme   : l'équation, PARCOURUE AVANT D'ÊTRE ÉCRITE — on part du point,
#                     on avance de 1, on monte de f ′(a), puis on l'écrit ;
#   · 04/04b        : question-pause n° 1 (le coefficient directeur → réponse B) ;
#   · 05-appliquer  : x² en a = 3, donc y = 6x − 9, et on vérifie en x = 3 ;
#   · 06-piege      : oublier le (x − a) — réfuté par un nombre ; et la tangente
#                     HORIZONTALE, qui existe (f ′(a) = 0 donne y = f(a)) ;
#   · 07/07b        : question-pause n° 2 (x³ en 1 → réponse A, y = 3x − 2) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — 1/x en 2, puis les tangentes parallèles à y = −x/4 ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/der_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ L'EXIGENCE DE LA SÉRIE : la dérivée est un NOMBRE QU'ON LIT SUR UN DESSIN.
#   `03-theoreme` ne commence donc PAS par la formule : il la PARCOURT sur la figure
#   (le point, le +1, le +f ′(a)) et ne l'écrit qu'après. Le triangle de pente y
#   porte littéralement « +1 » et « +f ′(a) » : la formule est la trace du geste.
# ⚠️ Bonne réponse : 04 → B, 07 → A (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ LES DEUX ÉCRANS DE QUESTION NE MONTRENT PAS CE QU'ILS POURRAIENT MONTRER, ET
#   C'EST UN ARBITRAGE PESÉ (la leçon de la série TVI, payée une fois) :
#   · `04-question` montre une courbe, sa tangente, et le « a » posé sur l'axe —
#     RIEN d'autre. ⛔ Pas de triangle de pente : il écrirait la réponse à l'écran,
#     puisque son côté vertical porte justement f ′(a) ;
#   · `07-question` montre la courbe de x³ SANS sa tangente. Avec la tangente en 1,
#     son ordonnée à l'origine se lirait à l'œil — et les cartes A et B diffèrent
#     exactement par là (moins 2 contre plus 1). La tangente arrive en `07b`, où
#     elle PROUVE au lieu d'indiquer, et c'est là qu'on pose le « −2 » sur l'axe.
#
# ⭐ CE QUE LE DÉFI AJOUTE, ET IL EST CHOISI POUR ÇA : la seconde question
#   (« où la tangente est-elle parallèle à y = −x/4 ? ») renverse la formule. On ne
#   part plus d'un point pour trouver une pente, on part d'une PENTE pour trouver
#   les points — et il y en a DEUX. C'est le même outil, lu dans l'autre sens.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   bash manim/poste2/dry-derivation.sh e6

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-derivation.py`.
# ⛔ Elles ne sont recopiées nulle part.
# ⭐ LA LONGUEUR : la bonne réponse est la PLUS COURTE des trois dans les deux cas, et
#   ce n'est pas un hasard de rédaction — les deux leurres portent leur fausse
#   justification (« la hauteur du point », « on garde f(1) »), ce qui les rend à la
#   fois meilleurs et plus longs.
Q04 = (["Le coefficient directeur de la", "tangente en a vaut :"],
       [("f(a), la hauteur", "du point"), ("f ′(a)",),
        ("f ′(x), la fonction", "dérivée")],
       {"fs_enonce": 30}, "B")

Q07 = (["La tangente à la courbe de x³", "en a = 1 a pour équation :"],
       [("y = 3x − 2",), ("y = 3x + 1, on garde", "f(1)"),
        ("y = 3x²(x − 1) + 1,", "on garde f ′(x)")],
       {"fs_enonce": 28}, "A")

VAGUE = lambda x: float(x) * float(x) / 4.0
PENTE_VAGUE = lambda x: float(x) / 2.0
CARRE = lambda x: float(x) * float(x)
CUBE = lambda x: float(x) ** 3
DOME = lambda x: 3.0 - float(x) * float(x)
INV = lambda x: 1.0 / float(x)


class DerTangente(EcransDer):
    nom_voix = "terminale-der-tangente"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_tangente_marques.json"

    # ── un outil d'ÉPISODE, pas de socle ────────────────────────────────────

    def pile_gauche(self, morceaux, y, xmax=6.2, buff=0.16):
        """Une pile de lignes posée dans la MOITIÉ GAUCHE, bornée à droite.

        ⛔⛔ POURQUOI ELLE N'EST PAS `self.gauche(self.pile([...], 0), y)`, qui est
        l'idiome de E1 : `pile()` passe par `col()`, qui borne la largeur à
        BORD_X − XL = 4,40 — la largeur de la COLONNE DE DROITE. Un bloc de gauche
        qui a 11 unités devant lui se faisait donc rapetisser à 4,40 avant même
        d'arriver à `gauche()`, et la réduction est SILENCIEUSE à l'image.
        ⭐ Ici l'arrangement est fait à la main, et la seule borne est celle de
        `gauche()` — celle qu'on a vraiment voulue.
        ⚠️ Elle ne remplace PAS `sous()` : dans la colonne de droite, un bloc empilé
        passe par `sous()`, qui lit l'ordonnée du bloc du dessus."""
        g = VGroup(*morceaux).arrange(DOWN, aligned_edge=LEFT, buff=buff)
        return self.gauche(g, y, xmax)

    def vague(self, centre=(-3.7, 0.0), w=5.0, h=4.2, grad_x=(1, 2, 4), grad_y=(1, 4)):
        """La trajectoire de Maé le long de la vague : f(x) = x²/4.
        ⚠️ Le tracé s'arrête à 4,2 et pas à 4,3 : la fenêtre monte à 4,8 et f(4,3)
        vaut 4,62 — on reste dedans, et le garde `HORS-FENETRE` du socle se tait."""
        return self.graphe(VAGUE, (-0.3, 4.3, 1), (-0.5, 4.8, 1), fp=PENTE_VAGUE,
                           centre=centre, w=w, h=h, grad_x=grad_x, grad_y=grad_y,
                           trace=(0.0, 4.2))

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("La tangente, et son équation", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("elle lâche la vague à l'abscisse 2")
        h = self.lettres(self.t("elle lâche la vague en x = 2", 42, ORANGE_RETENUE,
                                larg=11.0))
        self.play(FadeIn(h.move_to(P(-0.6, 1.15))))
        self.au_mot("Elle quitte la vague")
        b = self.t("elle quitte la vague : dans quelle direction ?", 44, BLEU_CALCUL,
                   larg=11.4)
        self.play(FadeIn(b.move_to(P(-0.6, -0.1)), shift=UP * 0.15))
        # ⭐ L'ACCROCHE DU § 4.3, À L'ÉCRAN VERS 8 s. Elle ne contient la réponse
        # d'aucune des deux questions-pauses — contre-contrôlé au § 4.3 du manifeste.
        self.au_mot("une droite, et un seul point de contact")
        a = self.t("une droite, et un seul point de contact", 32, GREY_A, larg=10.6)
        self.play(FadeIn(a.move_to(P(-0.6, -1.25))))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Maé sur la vague", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.vague()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        self.au_mot("sa trajectoire suit la courbe bleue")
        self.play(Create(G.cf), run_time=0.9)
        self.play(FadeIn(self.g_etiq_courbe(G, "x²/4", x=3.5, fs=24)), run_time=0.3)
        met = self.t("hauteur (m)", 24, BLEU_CALCUL)
        met.next_to(G.ax.c2p(0, 4.5), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(met)))

        self.au_fin("la hauteur x au carré sur 4")
        b1 = self.pile([self.t("f(x) = x²/4", 34, BLEU_CALCUL),
                        self.t("sa trajectoire", 28)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("elle est au point de coordonnées 2 et 1")
        self.play(Create(self.pointilles(G.ax, 2.0, 1.0, color=GREY_B)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 2.0, 1.0, VERT_OK), scale=2), run_time=0.3)
        b2 = self.sous(self.pile([self.t("elle lâche en x = 2", 28),
                                  self.t("f(2) = 1", 30, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⭐ L'ÉCRAN NE DIT PAS ENCORE « TANGENTE » : il pose la question à laquelle
        # `02-idee` répond. Nommer l'objet ici ferait de `02-idee` une redite.
        self.au_mot("elle part en ligne droite")
        fin = self.sous(self.pile([self.t("ensuite : tout droit", 28, JAUNE_TITRE),
                                   self.t("mais vers où ?", 28, JAUNE_TITRE)], 0), b2,
                        buff=0.26)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La direction du départ", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.vague()
        self.add(G.ax, G.etiq, G.cf)
        self.add(self.g_pt(G, 2.0, 1.0, VERT_OK))

        self.au_mot("Je trace la droite ambre")
        self.play(Create(self.g_tangente(G, 2.0, demi=1.3)), run_time=0.9)
        self.play(FadeIn(self.g_etiq_courbe(G, "tangente", x=3.3,
                                            color=ORANGE_RETENUE, fs=24,
                                            dessous=True)), run_time=0.3)

        self.au_mot("la direction que prend Maé")
        b1 = self.pile([self.t("la tangente en x = 2", 28, ORANGE_RETENUE),
                        self.t("elle touche en 1 point", 26, ORANGE_RETENUE)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LE GESTE DE LA SÉRIE : +1 à droite, combien en haut ?
        self.au_fin("et je monte de 1")
        self.play(FadeIn(self.g_triangle_pente(G, 2.0, 1.0, texte_dy="+1", fs=22)),
                  run_time=0.6)
        b2 = self.sous(self.pile([self.t("+1 à droite, +1 en haut", 26, VERT_OK),
                                  self.t("la pente vaut 1", 28, VERT_OK)], 0), b1,
                       buff=0.26)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("donc en 2 elle vaut 1")
        b3 = self.sous(self.pile([self.t("f ′(x) = x/2", 28, ORANGE_RETENUE),
                                  self.t("f ′(2) = 1", 28, ORANGE_RETENUE),
                                  self.t("le même nombre", 26)], 0), b2, buff=0.26)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'équation de la tangente", 40)
        self.play(Write(titre), run_time=0.5)

        # ⭐⭐ LA FIGURE EST PETITE ET HAUTE À GAUCHE, ET C'EST POUR UNE RAISON : la
        # formule, elle, prend toute la largeur en bas. Écrite dans la colonne de
        # droite (4,4 offerts), « y = f ′(a)(x − a) + f(a) » tomberait à ~25 px — la
        # formule CENTRALE de l'épisode, illisible sur un téléphone.
        # ⛔ Et la figure n'est pas décorative : c'est elle qui PARCOURT la formule
        # avant qu'on l'écrive. Le triangle de pente y porte littéralement « +1 » et
        # « +f ′(a) ».
        G = self.graphe(VAGUE, (-0.3, 4.3, 1), (-0.5, 4.8, 1), fp=PENTE_VAGUE,
                        centre=(-4.1, 0.85), w=3.8, h=2.6, trace=(0.0, 4.2))
        self.add(G.ax, G.cf)
        self.play(Create(self.g_tangente(G, 2.0, demi=1.2)), run_time=0.6)

        self.au_mot("on part du point de contact")
        self.play(FadeIn(self.g_pt_nomme(G, 2.0, 1.0, "A", fuite=UP + LEFT),
                         scale=1.5), run_time=0.4)
        b1 = self.pile([self.t("1.  le point A", 28),
                        self.t("A(a ; f(a))", 30, BLEU_CALCUL)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("et on monte de f prime de a")
        self.play(FadeIn(self.g_triangle_pente(G, 2.0, 1.0, texte_dy="+f ′(a)",
                                               fs=20)), run_time=0.6)
        b2 = self.sous(self.pile([self.t("2.  +1 à droite", 28),
                                  self.t("→ +f ′(a) en haut", 28, ORANGE_RETENUE)], 0),
                       b1, buff=0.26)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("on monte de f prime de a fois x moins a")
        b3 = self.sous(self.pile([self.t("+(x − a) à droite", 26),
                                  self.t("→ +f ′(a)(x − a)", 26, ORANGE_RETENUE)], 0),
                       b2, buff=0.26)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("on repart de la hauteur du départ")
        b4 = self.sous(self.t("3.  on ajoute f(a)", 28, VERT_OK), b3, buff=0.26)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_fin("plus f de a")
        f = self.lettres(self.t("y = f ′(a)(x − a) + f(a)", 44, JAUNE_TITRE,
                                larg=10.8))
        self.play(FadeIn(f.move_to(P(-0.4, -1.55)), scale=1.1))

        self.au_mot("il dit que l'écart se compte depuis a")
        w = self.t("le (x − a) compte l'écart depuis a, pas depuis zéro", 28,
                   larg=10.6)
        self.play(FadeIn(w.move_to(P(-0.4, -2.65))))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. La figure ne porte
        # qu'une courbe, sa tangente et le « a » posé sur l'axe : le RAPPEL de ce
        # qu'est une tangente, et rien de plus.
        # ⛔ PAS DE TRIANGLE DE PENTE ICI, ET C'EST LA RAISON D'ÊTRE DE CET
        # ARBITRAGE : son côté vertical porte f ′(a) écrit en clair. Le tracer
        # serait écrire la bonne carte à l'écran.
        G = self.vague(centre=(-4.4, 0.0), w=3.9, h=3.6, grad_x=(1,), grad_y=(1,))
        # ⛔⛔ LA TANGENTE S'INSCRIT DANS `G.courbes` — même faute, même remède qu'à la
        # ligne 604 de ce fichier : « un objet hors registre reste à l'écran sans un
        # mot ». `g_tangente()` rend une `Line` et ne l'inscrit nulle part, et
        # `g_effacer(G)` ne connaît que `G.ax`, `G.etiq`, `G.courbes` et
        # `G.etiquettes`. Posée ici sans être inscrite, elle SURVIVAIT à l'effacement
        # de `04b-reponse` et barrait en diagonale la ligne « sur x²/4, en a = 4 : ».
        # ⭐ Mesuré le 01/12 en regardant l'image : ni les cinq contrôles ni les 14
        # familles du dry run ne le voyaient — un trait qui traverse un texte n'est ni
        # un BORD, ni un RECOUVREMENT (qui ne compare que des blocs de TEXTE), ni un
        # HORS-CADRE. L'épisode e1 portait exactement le même oubli.
        tg = self.g_tangente(G, 2.0, demi=1.2)
        G.courbes = list(getattr(G, "courbes", [])) + [tg]
        self.add(G.ax, G.etiq, G.cf, tg)
        self.add(self.g_valeur_axe(G, "x", 2.0, "a", ORANGE_RETENUE))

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
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite de tout ce que
        # l'écran de question a posé, cartes comprises. Tout commentaire va donc à
        # GAUCHE, et le rappel de la question s'EFFACE — sans cela les blocs
        # s'écriraient par-dessus les axes et la courbe. ⭐ Et `FadeOut(G)` ne
        # suffirait pas : `graphe()` rend un VGroup(ax, etiq) dont la courbe et les
        # étiquettes sont des ATTRIBUTS, pas des enfants.
        self.play(*self.g_effacer(G), run_time=0.3)
        # ⛔⛔ LE `xmax` SE MESURE SUR LES CARTES, IL NE SE DEVINE PAS. A 6,2 — la marge
        # du CADRE et non le bord des cartes — la ligne « A : f(a) dit OÙ elle passe,
        # pas VERS OÙ elle va » allait jusqu'a x = 845 px et son « va » se posait SUR
        # le bord bas de la carte A. Mesuré le 01/12 : 12 pixels d'encre rouge dans la
        # bande des cartes, lignes y 182-193, vus au zoom ×8.
        # ⚠️⚠️ ET CELUI-LA AVAIT ECHAPPE A MA PREMIERE LECTURE DES 168 ECRANS : a
        # 854×480 le texte semblait seulement « aller jusqu'au bord ». Un recouvrement
        # de douze pixels ne se voit pas a cette taille — il se voit au ZOOM, ou se
        # mesure sur l'image. C'est le seul des 24 ecrans de reponse de la série a
        # deborder vraiment : les 41 autres `xmax` litteraux sont des candidats qui ne
        # se realisent pas, parce que `gauche()` ne reduit que si le texte est plus
        # large. ⭐ Un instrument rend des candidats, la lecture rend des verdicts.
        xm = min(float(c.get_left()[0]) for c in cartes) - 0.25
        self.au_mot("est le nombre dérivé")
        g0 = self.gauche(self.lettres(self.t("f ′(a) : un NOMBRE", 46, VERT_OK)), 2.1,
                         xmax=min(5.4, xm))
        self.play(FadeIn(g0, scale=1.15))

        self.au_mot("elle dit OÙ passe la tangente")
        g1 = self.gauche(self.t("A : f(a) dit OÙ elle passe, pas VERS OÙ elle va", 28,
                                ROUGE_ERREUR, larg=10.4), 0.9, xmax=xm)
        self.play(FadeIn(g1))

        # ⭐ LA RÉFUTATION PAR UN NOMBRE : sur x²/4 en a = 4, la hauteur vaut 4 et la
        # pente vaut 2 — deux nombres différents, et c'est tout ce qu'il faut dire.
        self.au_fin("la hauteur vaut 4 et la pente vaut 2")
        g2 = self.pile_gauche([self.t("sur x²/4,  en a = 4 :", 30),
                               self.t("f(4) = 4   mais   f ′(4) = 2", 32, VERT_OK)],
                              -0.4, xmax=xm)
        self.lettres(g2)
        self.play(FadeIn(g2))

        self.au_mot("une fonction là où on attend un nombre")
        g3 = self.pile_gauche([self.t("C : f ′(x) est une FONCTION", 28, ROUGE_ERREUR),
                               self.t("on remplace x par a pour avoir le nombre", 26,
                                      ROUGE_ERREUR)], -1.9, xmax=xm)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la fonction carré", 40)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ FENÊTRE MONTÉE À 12,5 ET TRACÉ ARRÊTÉ À 3,5 : le point de contact est à
        # (3 ; 9), et x² vaut 12,25 en 3,5. Au-delà la courbe sortirait par le haut,
        # et le garde `HORS-FENETRE` du socle le dirait — il vaut mieux l'éviter que
        # l'entendre.
        G = self.graphe(CARRE, (-0.3, 4.2, 1), (-1.0, 12.5, 1),
                        fp=lambda x: 2.0 * float(x), centre=(-3.8, 0.0), w=4.6, h=4.2,
                        grad_x=(1, 3), grad_y=(9,), trace=(0.0, 3.5))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.au_mot("la fonction carré")
        self.play(Create(G.cf), run_time=0.7)

        self.au_fin("f de 3 vaut 9")
        self.play(Create(self.pointilles(G.ax, 3.0, 9.0, color=GREY_B)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 3.0, 9.0, VERT_OK), scale=2), run_time=0.3)
        b1 = self.pile([self.t("f(x) = x²,  a = 3", 32, BLEU_CALCUL),
                        self.t("f(3) = 9", 30, VERT_OK)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("f prime de 3 vaut 6")
        self.play(Create(self.g_tangente(G, 3.0, demi=0.8)), run_time=0.6)
        b2 = self.sous(self.pile([self.t("f ′(x) = 2x", 30, ORANGE_RETENUE),
                                  self.t("f ′(3) = 6", 30, ORANGE_RETENUE)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("fois x moins 3, plus 9")
        b3 = self.sous(self.t("y = 6(x − 3) + 9", 32), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("c'est-à-dire 6 x moins 9")
        b4 = self.sous(self.t("y = 6x − 9", 36, VERT_OK), b3)
        self.lettres(b4)
        self.play(FadeIn(b4, scale=1.15))

        # ⚠️ UNE SEULE LIGNE POUR LA VÉRIFICATION, ET C'EST MESURÉ : en deux lignes,
        # le dernier bloc de la colonne descendait à −2,76, et `sous()` l'a DIT
        # (« BAS sous() »). BORDS=1 se taisait — on était dans le cadre — mais six
        # blocs empilés finissent par atteindre Ti-Margo. ⭐ Le remède n'est pas de
        # rapetisser : c'est d'écrire la ligne en une ligne.
        self.au_fin("c'est bien la hauteur du point de contact")
        b5 = self.sous(self.t("en x = 3 :  6×3 − 9 = 9", 26, VERT_OK), b4, buff=0.26)
        self.lettres(b5)
        self.play(FadeIn(b5))

        self.au_mot("le premier contrôle à faire")
        b6 = self.sous(self.t("elle passe par le point", 24, JAUNE_TITRE), b5,
                       buff=0.24)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        # ⭐ LA PARABOLE EST RETOURNÉE (3 − x²), ET C'EST VOULU : le second piège
        # parle d'un SOMMET, et la voix dit « au sommet de la courbe bleue ». Une
        # parabole ouverte vers le haut aurait un minimum, et l'écran aurait
        # contredit la voix — ce qu'aucun instrument ne voit.
        # ⚠️ Le tracé s'arrête à ±2,3 : 3 − 2,3² vaut −2,29 pour une fenêtre qui
        # descend à −2,8. À ±2,5 elle sortirait par le bas.
        G = self.graphe(DOME, (-2.5, 2.5, 1), (-2.8, 3.6, 1),
                        fp=lambda x: -2.0 * float(x), centre=(-3.9, 0.0), w=4.8,
                        h=4.0, grad_x=(-2, -1, 1, 2), grad_y=(3,),
                        trace=(-2.3, 2.3))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.7)

        self.au_fin("oublier le x moins a")
        b1 = self.pile([self.t("1.  oublier le (x − a)", 30, ROUGE_ERREUR)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("ça donnerait y égale 6 x plus 9")
        b2 = self.sous(self.t("y = 6x + 9", 34, ROUGE_ERREUR), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⭐ LA RÉFUTATION PAR UN NOMBRE : 27 au lieu de 9. Une droite qui passe
        # 18 unités au-dessus du point ne le touche pas, et ça se dit en un calcul.
        self.au_fin("c'est-à-dire 27")
        b3 = self.sous(self.pile([self.t("en x = 3 :  6×3 + 9 = 27", 26, ROUGE_ERREUR),
                                  self.t("mais f(3) = 9", 26, ROUGE_ERREUR)], 0), b2,
                       buff=0.26)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("la tangente horizontale")
        b4 = self.sous(self.pile([self.t("2.  f ′(a) = 0", 28, VERT_OK),
                                  self.t("⟹  y = f(a)", 28, VERT_OK)], 0), b3,
                       buff=0.30)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_fin("elle est horizontale")
        b5 = self.sous(self.pile([self.t("une horizontale", 26),
                                  self.t("EST une tangente", 26)], 0), b4, buff=0.26)
        self.play(FadeIn(b5))

        self.au_mot("au sommet de la courbe bleue")
        self.play(Create(self.g_tangente(G, 0.0, demi=1.4)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 0.0, 3.0, ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ LA COURBE EST LÀ, SA TANGENTE N'Y EST PAS, ET C'EST UN ARBITRAGE PESÉ.
        # Les cartes A et B sont deux droites de MÊME pente (3) qui ne diffèrent que
        # par leur ordonnée à l'origine : −2 contre +1. Une tangente tracée en 1 les
        # trierait à l'œil — l'écran donnerait sa propre réponse.
        # ⚠️ La courbe seule ne réfute rien : elle monte, et les trois cartes
        # décrivent une pente positive en 1.
        # ⚠️ La fenêtre descend à −2,4, et c'est NÉCESSAIRE pour `07b` : la tangente
        # y coupe l'axe des ordonnées en −2, et c'est la preuve qu'on y montre.
        G = self.graphe(CUBE, (-1.4, 2.2, 1), (-2.4, 4.6, 1),
                        fp=lambda x: 3.0 * float(x) * float(x),
                        centre=(-4.3, 0.75), w=3.4, h=2.9, grad_x=(1,), grad_y=(1, 3),
                        trace=(-1.3, 1.62))
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_etiq_courbe(G, "x³", x=1.5, fs=24)), run_time=0.3)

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
        return cartes, pause, rebours, G

    def reponse_2(self, cartes, pause, rebours, G):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔ Les cartes restent à l'écran dans la colonne de droite : tout commentaire
        # va à GAUCHE, SOUS la figure, qui s'arrête à y = −0,70.
        self.au_fin("f prime de 1 vaut 3")
        g1 = self.gauche(self.lettres(self.t("f(1) = 1   et   f ′(1) = 3 × 1² = 3",
                                             30, BLEU_CALCUL)), -1.10, xmax=5.8)
        self.play(FadeIn(g1))

        self.au_fin("c'est-à-dire 3 x moins 2")
        g2 = self.gauche(self.lettres(self.t("y = 3(x − 1) + 1 = 3x − 2", 36, VERT_OK)),
                         -1.90, xmax=5.6)
        self.play(FadeIn(g2, scale=1.1))

        # ⭐ LA TANGENTE ARRIVE MAINTENANT : à l'écran de question elle aurait trié
        # les cartes, ici elle PROUVE. Son ordonnée à l'origine, posée sur l'axe,
        # est exactement le nombre qui sépare la carte A de la carte B.
        self.au_fin("elle coupe l'axe des ordonnées en moins 2")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.2)), run_time=0.7)
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, VERT_OK), scale=2), run_time=0.3)
        self.play(FadeIn(self.g_valeur_axe(G, "y", -2.0, "−2", ORANGE_RETENUE)),
                  run_time=0.3)

        self.au_mot("La carte B garde f de 1")
        g3 = self.pile_gauche(
            [self.t("B oublie le (x − a) : elle passe par (0 ; 1)", 24, ROUGE_ERREUR),
             self.t("C garde f ′(x) : ce n'est même pas une droite", 24,
                    ROUGE_ERREUR)], -2.75, xmax=5.2)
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
        lignes = [("tangente en a :  y = f ′(a)(x − a) + f(a)",
                   "y égale f prime de a, fois x moins a, plus f de a"),
                  ("deux nombres suffisent :  f(a) et f ′(a)",
                   "f de a et f prime de a"),
                  ("f(a) dit OÙ,  f ′(a) dit VERS OÙ",
                   "f prime de a dit vers où elle va"),
                  ("contrôle :  en x = a, la droite vaut f(a)",
                   "la droite doit valoir f de a"),
                  ("f ′(a) = 0  ⟹  y = f(a), une horizontale",
                   "la tangente est horizontale et son équation est y égale f de a")]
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
        self.au_mot("la fonction inverse")
        s = self.t("une tangente, puis des tangentes parallèles", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("f de x égale 1 sur x")
        q0 = self.lettres(self.t("f(x) = 1/x", 46, BLEU_CALCUL))
        self.play(FadeIn(q0.move_to(P(-0.2, 0.85))))
        self.au_fin("au point d'abscisse 2")
        q1 = self.lettres(self.t("1.  la tangente en x = 2", 38, VIOLET_ACCENT))
        self.play(FadeIn(q1.move_to(P(-0.2, -0.15))))
        self.au_fin("y égale moins x sur 4")
        q2 = self.lettres(self.t("2.  où est-elle parallèle à  y = −x/4 ?", 36,
                                 VIOLET_ACCENT, larg=11.0))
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
        # ⚠️ DEUX BRANCHES, ET LA SECONDE EST AJOUTÉE À LA MAIN : `graphe()` ne trace
        # qu'un seul intervalle, et 1/x en a deux. ⭐ On l'inscrit dans `G.courbes`
        # pour que `g_effacer` la connaisse — un objet hors registre reste à l'écran
        # sans un mot, et c'est le piège n° 1 du socle voisin.
        # ⚠️ Le tracé démarre à 0,36 : 1/0,36 vaut 2,78 pour une fenêtre qui monte à
        # 2,9. Plus près de zéro, 1/x explose et le garde `HORS-FENETRE` crierait.
        G = self.graphe(INV, (-3.6, 3.6, 1), (-2.9, 2.9, 1),
                        fp=lambda x: -1.0 / (float(x) * float(x)),
                        centre=(-4.0, 0.0), w=4.6, h=4.0, grad_x=(-2, 2),
                        trace=(0.36, 3.6))
        branche = self.courbe(G.ax, INV, -3.6, -0.36)
        G.courbes.append(branche)
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(branche), run_time=0.8)

        self.au_fin("f prime de 2 vaut moins un quart")
        b1 = self.pile([self.t("f ′(x) = −1/x²", 30, ORANGE_RETENUE),
                        self.t("f ′(2) = −1/4", 30, ORANGE_RETENUE)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("f de 2 vaut un demi")
        b2 = self.sous(self.t("f(2) = 1/2", 30, BLEU_CALCUL), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("c'est-à-dire moins x sur 4 plus 1")
        self.play(Create(self.g_tangente(G, 2.0, demi=1.4)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 2.0, 0.5, VERT_OK), scale=2), run_time=0.3)
        b3 = self.sous(self.t("y = −x/4 + 1", 34, VERT_OK), b2)
        self.lettres(b3)
        self.play(FadeIn(b3, scale=1.1))

        self.au_fin("x égale 2 ou x égale moins 2")
        b4 = self.sous(self.pile([self.t("−1/x² = −1/4", 28),
                                  self.t("x² = 4 :  x = 2 ou −2", 28)], 0), b3,
                       buff=0.30)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_fin("celui de coordonnées moins 2 et moins 0,5")
        self.play(Create(self.g_tangente(G, -2.0, demi=1.4)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, -2.0, -0.5, VERT_OK), scale=2), run_time=0.3)
        b5 = self.sous(self.pile([self.t("(2 ; 0,5)", 28, VERT_OK),
                                  self.t("(−2 ; −0,5)", 28, VERT_OK)], 0), b4,
                       buff=0.26)
        self.lettres(b5)
        self.play(FadeIn(b5))

        self.au_mot("la tangente de la première question")
        b6 = self.sous(self.t("la première en est une", 24, JAUNE_TITRE), b5,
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
            "La tangente en a : y = f ′(a)(x − a) + f(a)",
            "Deux nombres suffisent : f(a) dit où, f ′(a) dit vers où",
            "Le (x − a) compte l'écart depuis a, pas depuis zéro",
            "Le contrôle : en x = a, la droite doit valoir f(a)",
            "Et si f ′(a) = 0, la tangente est horizontale",
        ])
        self.page_abonnement()
