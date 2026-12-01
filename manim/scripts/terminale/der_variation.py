# der_variation.py
# EleveAI — Maths Tle spé — paysage « À quel kilomètre ça commence à descendre ? »
# (16:9), ceinture VERTE. Micro du coach : derivation_variation (notion
# derivation_fonction). Épisode 5 sur 8 de la série « DÉRIVATION ET VARIATIONS ».
# Centre : course-trail (liste fermée lib/videos/centres-interet.ts).
#
# ⭐⭐ POURQUOI CET ÉPISODE PASSE AVANT LES AUTRES : `derivation_variation` est le micro
#   le plus demandé en remédiation de TOUTE la terminale spé — 5 renvois de prérequis
#   y tombent dans le vide (§ 1 de REPRISE-derivation-terminale.md). Un élève qui
#   échoue ailleurs est renvoyé ICI, et il n'y avait rien à lui montrer.
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question du kilomètre de bascule ;
#   · 01-situation  : le trail de Léa, a(x) = −10x³ + 60x² + 200 sur [0 ; 6], et les
#                     deux altitudes égales du départ et de l'arrivée ;
#   · 02-idee       : LES DEUX TANGENTES DU TRAIL — au km 2 (pente 120, ça monte) et au
#                     km 5 (pente −150, ça descend). On n'a pas regardé la courbe, on a
#                     regardé UN NOMBRE ;
#   · 03-theoreme   : le théorème des variations, et la méthode en quatre gestes ;
#   · 04/04b        : question-pause n° 1 (f ′ < 0 sur I → réponse B) ;
#   · 05-appliquer  : les quatre gestes sur a — le tableau, et le sommet au km 4 ;
#   · 06-piege      : le signe de f ′ n'est pas le signe de f (a ′(5) = −150 alors que
#                     a(5) = 450) ; et on ne conclut que sur un INTERVALLE (1/x) ;
#   · 07/07b        : question-pause n° 2 (x² − 4x croissante sur → réponse C) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — x³ − 3x sur [−2 ; 2], trois morceaux ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/der_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⚠️ Bonne réponse : 04 → B, 07 → C (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ UN CHIFFRE DU BRIEF D'ÉCRITURE A ÉTÉ RECALCULÉ, ET C'EST LE SEUL ÉCART ASSUMÉ :
#   ⛔ CE COMMENTAIRE A D'ABORD ÉCRIT « le § 4.4 annonce a ′ = 180 ». C'ÉTAIT FAUX, ET
#   LA FAUTE ÉTAIT LA SOURCE, PAS LE CALCUL : le § 4.4 n'a jamais annoncé 180 (`grep`
#   ne le trouve nulle part dans la note, et `git log -S"180"` ne rend que le commit qui
#   l'a démenti). Le chiffre venait du BRIEF D'ÉCRITURE de cette scène, et de lui seul.
#   ⭐ Qui aurait relu cette ligne serait allé chercher dans la note un § qui ne dit pas
#   ça. Nommer une source sans la relire coûte le temps du lecteur suivant.
#   Le brief annonçait « a ′ = 180 » au km 2. Or a ′(x) = −30x² + 120x, donc
#   a ′(2) = −120 + 240 = **120**, et 180 est hors d'atteinte pour cette dérivée (son
#   maximum sur [0 ; 6] vaut 120, atteint justement en 2). Le PROPOS du manifeste est
#   intact — a ′(2) > 0, donc ça monte encore — seul le nombre change. ⭐ a ′(5) = −150,
#   a(5) = 450, a(4) = 520 et a(6) = 200 sont, eux, vérifiés exacts.
#
# ⚠️⚠️ DEUX ÉCRANS DE QUESTION NE MONTRENT PAS CE QU'ILS POURRAIENT MONTRER, ET C'EST
#   UN ARBITRAGE PESÉ :
#   · `04-question` porte le THÉORÈME lui-même. Toute courbe tracée là, avec sa
#     tangente, trierait les trois cartes à l'œil : il suffirait de regarder si la
#     courbe descend. La colonne de gauche ne porte donc qu'un rappel NEUTRE — ce
#     qu'est f ′(a), et le fait que f ′ soit une fonction, donc qu'elle ait un signe.
#     ⛔ Pas un seul sens de variation, pas une seule flèche ;
#   · `07-question` ne trace PAS la parabole de x² − 4x. Son sommet en x = 2 se lit à
#     l'œil, et les trois cartes portent justement trois réponses que ce sommet
#     tranche. La colonne de gauche porte la MÉTHODE (dériver, chercher le signe, lire
#     le tableau) ; la parabole arrive en `07b`, où elle PROUVE au lieu d'indiquer.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   MEDIA_SUFFIXE=-a bash manim/poste2/dry-derivation.sh e5

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-derivation.py`.
# ⛔ Elles ne sont recopiées nulle part.
# ⭐⭐ LA BONNE RÉPONSE EST LA PLUS COURTE DES TROIS, ET CE N'EST PAS UN HASARD DE
#   RÉDACTION (§ 4.6) : les deux leurres portent la fausse justification qu'un élève
#   écrit vraiment — « car sa dérivée l'est », « f ′ mesure la croissance », « là où
#   f ′ est négative ». Un leurre qui porte sa raison est un meilleur leurre, et il est
#   plus long que la bonne réponse.
# ⛔⛔ TROIS cartes, jamais quatre : `q_tete` boucle sur `zip("ABC", choix)`, et `zip`
#   tronque EN SILENCE — une quatrième carte ne serait jamais affichée.
Q04 = (["Si f ′(x) < 0 sur un intervalle I,", "alors sur I la fonction f est :"],
       [("négative, car sa", "dérivée l'est"), ("décroissante",),
        ("croissante, f ′ mesure", "la croissance")],
       {"fs_enonce": 30}, "B")

Q07 = (["Sur quel intervalle la fonction", "x² − 4x est-elle croissante ?"],
       [("ℝ, un carré", "croît toujours"), ("]−∞ ; 2], là où", "f ′ est négative"),
        ("[2 ; +∞[",)],
       {"fs_enonce": 30}, "C")

# ⭐ Le profil du trail. ⛔ Les valeurs AFFICHÉES sont calculées ici à la main, jamais
# lues sur `g_fp` : a(0) = 200, a(2) = 360, a(4) = 520, a(5) = 450, a(6) = 200 et
# a ′(2) = 120, a ′(5) = −150.
ALT = lambda x: -10.0 * float(x) ** 3 + 60.0 * float(x) ** 2 + 200.0
ALTP = lambda x: -30.0 * float(x) ** 2 + 120.0 * float(x)
INV = lambda x: 1.0 / float(x)
PAR = lambda x: float(x) * float(x) - 4.0 * float(x)


class DerVariation(EcransDer):
    nom_voix = "terminale-der-variation"

    # ⏳ Pas de WAV : `fichier_marques` reste None, et la bannière de `dire()` annonce
    # le repli à chaque rendu — il n'est pas silencieux.
    fichier_marques = None

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        # ⭐ Le titre de garde nomme l'ÉPISODE, pas la série : c'est la forme de E2 et
        # de E3 (« Somme, produit, quotient », « Composer deux fonctions »). Seul E1,
        # qui ouvre la série, porte son nom. La série reste nommée par la voix et par
        # la ceinture.
        titre = self.t("Le signe et le sens", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("elle est à 200 mètres d'altitude")
        h = self.lettres(self.t("200 m d'altitude au départ", 42, ORANGE_RETENUE))
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("à quel kilomètre ça commence à descendre")
        b = self.t("à quel kilomètre ça commence à descendre ?", 42, BLEU_CALCUL,
                   larg=11.6)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def profil(self, centre=(-3.7, 0.0), w=5.0, h=4.2, grad_y=(200,)):
        """Le repère du trail : l'altitude en fonction du kilomètre.
        ⚠️ La fenêtre monte à 570 et pas à 520 : le sommet vaut 520, et les tangentes
        de `02-idee` doivent avoir de la place au-dessus de la courbe. `g_tangente` les
        borne de toute façon, mais mieux vaut l'éviter que l'entendre.
        ⚠️ L'axe des x n'est PAS à l'ordonnée 0 — la fenêtre démarre à 150 — et c'est
        `plan_axes` qui le sait : il ancre les graduations sur la BORNE quand 0 n'est
        pas dans l'intervalle."""
        return self.graphe(ALT, (-0.3, 6.4, 1), (150, 570, 100), fp=ALTP,
                           centre=centre, w=w, h=h, grad_x=(2, 4, 6), grad_y=grad_y,
                           trace=(0.0, 6.0))

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le trail de Léa", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.profil()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        self.au_mot("le profil de son sentier")
        self.play(Create(G.cf), run_time=1.0)
        km = self.t("x : kilomètres", 24).next_to(G.ax.c2p(4.6, 150), DOWN, buff=0.40)
        alt = self.t("altitude (m)", 24, BLEU_CALCUL)
        alt.next_to(G.ax.c2p(0, 540), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(km)), FadeIn(self.sans_audit(alt)))

        self.au_fin("plus 60 x au carré plus 200")
        b1 = self.pile([self.t("a(x) = −10x³ + 60x² + 200", 26, BLEU_CALCUL)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("entre 0 et 6")
        b2 = self.sous(self.pile([self.t("x = le kilomètre parcouru", 24),
                                  self.t("entre 0 et 6", 24)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⭐ LES DEUX ALTITUDES ÉGALES : c'est ce détail qui rend l'épisode nécessaire.
        # Léa finit où elle a commencé, et pourtant elle a monté 320 mètres — une
        # moyenne ne dirait rien de ce trajet, seule la dérivée le raconte.
        self.au_fin("cette altitude vaut 200 mètres")
        self.play(FadeIn(self.g_pt(G, 0.0, 200.0, VERT_OK), scale=2), run_time=0.3)
        b3 = self.sous(self.t("a(0) = 200", 30, VERT_OK), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("à l'altitude de son départ")
        self.play(FadeIn(self.g_pt(G, 6.0, 200.0, VERT_OK), scale=2), run_time=0.3)
        b4 = self.sous(self.t("a(6) = 200 aussi", 30, VERT_OK), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_mot("elle monte, puis elle redescend")
        b5 = self.sous(self.pile([self.t("elle monte,", 26, JAUNE_TITRE),
                                  self.t("puis elle redescend", 26, JAUNE_TITRE)], 0),
                       b4, buff=0.26)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Deux tangentes, deux signes", 38)
        self.play(Write(titre), run_time=0.5)

        G = self.profil()
        self.add(G.ax, G.etiq, G.cf)

        # ⭐⭐ LE GESTE DE LA SÉRIE, DEUX FOIS : +1 km vers la droite, combien en haut ?
        # ⛔ `texte_dy` est écrit À LA MAIN, et c'est la règle du socle : la dérivée
        # approchée de `g_fp` ne doit JAMAIS s'afficher. Ici les deux nombres sont
        # exacts — a ′(2) = 120 et a ′(5) = −150 — et ils viennent du calcul, pas du
        # dessin.
        self.au_mot("Regardons au deuxième kilomètre")
        self.play(FadeIn(self.g_pt(G, 2.0, 360.0, BLEU_CALCUL), scale=2), run_time=0.3)
        self.play(Create(self.g_tangente(G, 2.0, demi=1.1)), run_time=0.7)
        self.au_fin("sa pente vaut 120")
        self.play(FadeIn(self.g_triangle_pente(G, 2.0, 1.0, texte_dx="+1 km",
                                               texte_dy="+120 m", fs=20)),
                  run_time=0.6)
        b1 = self.pile([self.t("a ′(2) = 120", 28, ORANGE_RETENUE),
                        self.t("un nombre POSITIF", 26, ORANGE_RETENUE)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("Léa grimpe encore")
        b2 = self.sous(self.t("ça MONTE", 30, VERT_OK), b1)
        self.play(FadeIn(b2))

        self.au_mot("Maintenant au cinquième kilomètre")
        self.play(FadeIn(self.g_pt(G, 5.0, 450.0, BLEU_CALCUL), scale=2), run_time=0.3)
        self.play(Create(self.g_tangente(G, 5.0, demi=1.1)), run_time=0.7)
        self.au_fin("sa pente vaut moins 150")
        self.play(FadeIn(self.g_triangle_pente(G, 5.0, 1.0, texte_dx="+1 km",
                                               texte_dy="−150 m", fs=20)),
                  run_time=0.6)
        b3 = self.sous(self.pile([self.t("a ′(5) = −150", 28, ORANGE_RETENUE),
                                  self.t("un nombre NÉGATIF", 26, ORANGE_RETENUE)], 0),
                       b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("Léa dévale")
        b4 = self.sous(self.t("ça DESCEND", 30, ROUGE_ERREUR), b3)
        self.play(FadeIn(b4))

        # ⭐⭐ LA PHRASE QUI PORTE TOUT L'ÉPISODE.
        self.au_mot("nous avons regardé UN NOMBRE")
        b5 = self.sous(self.pile([self.t("le SIGNE de f ′", 28, JAUNE_TITRE),
                                  self.t("donne le SENS de f", 28, JAUNE_TITRE)], 0),
                       b4, buff=0.26)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le théorème", 42)
        self.play(Write(titre), run_time=0.5)

        # ⛔ PAS DE FIGURE ICI, ET C'EST LE MÊME ARBITRAGE QUE SUR E1 : cet écran porte
        # trois implications et quatre gestes. Dans la colonne de droite (4,4 de large)
        # ils tomberaient à 18 px, illisibles sur un téléphone — et un bloc rapetissé
        # ne se voit nulle part ailleurs qu'à l'image. Ils prennent toute la largeur.
        # ⭐ La figure a servi à `02-idee` : elle a fait son travail.
        self.au_fin("dérivable sur un intervalle I")
        d = self.t("f est dérivable sur un intervalle I", 34, GREY_A, larg=11.0)
        self.play(FadeIn(d.move_to(P(-0.4, 2.7))))

        lignes = [("f ′ > 0 sur I   ⟹   f croissante sur I",
                   "alors f est croissante sur I"),
                  ("f ′ < 0 sur I   ⟹   f décroissante sur I",
                   "alors f est décroissante sur I"),
                  ("f ′ = 0 sur I   ⟹   f constante sur I",
                   "alors f est constante sur I")]
        bloc = VGroup(*[self.t(s, 34, BLEU_CALCUL) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.28).move_to(P(-2.2, 1.35))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        # ⭐ LE MOT QUI SAUVE LA MOITIÉ DES COPIES : le théorème parle d'un INTERVALLE.
        # C'est le deuxième piège de `06-piege`, et il s'annonce ici.
        self.au_mot("Retiens bien le mot INTERVALLE")
        m = self.t("un INTERVALLE, jamais un point isolé", 30, JAUNE_TITRE, larg=11.0)
        self.play(FadeIn(m.move_to(P(-0.4, -0.25))))

        gestes = [("calculer f ′(x)", "on calcule f prime de x"),
                  ("chercher le signe de f ′", "on cherche le signe de f prime"),
                  ("ranger ce signe dans un tableau",
                   "on range ce signe dans un tableau"),
                  ("dessiner la flèche sous chaque signe",
                   "on dessine la flèche qui va avec")]
        g = VGroup(*[VGroup(self.pastille(i + 1), self.t(s, 26, VERT_OK))
                     .arrange(RIGHT, buff=0.26) for i, (s, _) in enumerate(gestes)])
        g.arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to(P(-2.3, -1.85))
        for ligne, (_, mot) in zip(g, gestes):
            self.au_fin(mot)
            self.play(FadeIn(ligne, shift=RIGHT * 0.2), run_time=0.3)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE DE GAUCHE PORTE UN RAPPEL, PAS UN SENS DE VARIATION. La
        # question EST le théorème : une courbe descendante avec sa tangente trierait
        # les trois cartes à l'œil, et l'écran donnerait sa propre réponse. Le rappel
        # dit seulement ce qu'est f ′(a), et qu'une fonction a un signe.
        # ⚠️ Pas un chiffre dans cette colonne : la voix de `04-question` n'en dit
        # aucun, et un nombre affiché sans être dit sortirait en `AUDIT-ABSENT`.
        rappel = VGroup(self.t("Rappel", 30, GREY_A),
                        self.t("f ′(a) = la pente de la tangente en a", 26,
                               BLEU_CALCUL),
                        self.t("f ′ est une FONCTION,", 26, ORANGE_RETENUE),
                        self.t("donc elle a un signe", 26, ORANGE_RETENUE))
        rappel.arrange(DOWN, aligned_edge=LEFT, buff=0.24)
        self.gauche(rappel, 0.7, xmax=1.6)
        self.add(rappel)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 30)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "B")
        return cartes, pause, rebours, rappel

    def reponse_1(self, cartes, pause, rebours, rappel):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite de tout ce que
        # l'écran de question a posé. Sans cet effacement, les blocs de la réponse
        # s'écriraient PAR-DESSUS le rappel — c'est le défaut que la série du
        # logarithme a payé à sa planche de E1.
        self.play(FadeOut(rappel), run_time=0.3)
        self.au_mot("f y est décroissante")
        g1 = self.gauche(self.lettres(self.t("f ′ < 0 sur I   ⟹   f décroissante", 36,
                                             VERT_OK)), 2.0, xmax=5.8)
        self.play(FadeIn(g1, scale=1.15))
        self.au_fin("donc la courbe descend")
        g2 = self.gauche(self.t("la tangente penche vers le bas", 28, ORANGE_RETENUE,
                                larg=6.1), 0.9, xmax=6.2)
        self.play(FadeIn(g2))
        self.au_mot("elle mesure une DÉCROISSANCE")
        g3 = self.gauche(self.lettres(
            self.t("C inverse : f ′ < 0 mesure une DÉCROISSANCE", 26, ROUGE_ERREUR,
                   larg=6.1)), -0.2, xmax=6.2)
        self.play(FadeIn(g3))
        self.au_mot("le signe de f prime et le signe de f")
        g4 = self.gauche(self.t("A confond le signe de f ′ et celui de f", 26,
                                ROUGE_ERREUR, larg=6.1), -1.3, xmax=6.2)
        self.play(FadeIn(g4))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les quatre gestes, sur le trail", 38)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("plus 60 x au carré plus 200")
        rap = self.gauche(self.lettres(self.t("a(x) = −10x³ + 60x² + 200", 32,
                                              BLEU_CALCUL)), 2.45, xmax=1.0)
        self.play(FadeIn(rap))

        self.au_fin("moins 30 x au carré plus 120 x")
        b1 = self.pile([self.t("a ′(x) = −30x² + 120x", 28, ORANGE_RETENUE)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("multiplié par x moins 4")
        b2 = self.sous(self.t("= −30x (x − 4)", 30, ORANGE_RETENUE), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("leur produit est donc positif")
        b3 = self.sous(self.pile([self.t("sur [0 ; 4] :  a ′ > 0", 26, VERT_OK),
                                  self.t("ça monte", 26, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("le produit devient négatif")
        b4 = self.sous(self.pile([self.t("sur [4 ; 6] :  a ′ < 0", 26, ROUGE_ERREUR),
                                  self.t("ça descend", 26, ROUGE_ERREUR)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))

        # ⭐⭐ LE TABLEAU EST L'ABOUTISSEMENT DE L'ÉPISODE : trois lignes, deux signes,
        # deux flèches, et les quatre valeurs aux bornes. ⚠️ Il est posé à GAUCHE parce
        # que la colonne de droite porte déjà le calcul du signe.
        self.au_mot("Troisième et quatrième gestes")
        tab = self.tab_variations(("0", "4", "6"), ("+", "−"),
                                  (("200", "520"), ("520", "200")),
                                  x0=-6.4, y=0.1, larg=5.2, h=2.3)
        self.play(FadeIn(tab, shift=UP * 0.15), run_time=0.8)

        self.au_fin("au sommet, à 520 mètres d'altitude")
        b5 = self.sous(self.pile([self.t("le sommet : km 4", 28, JAUNE_TITRE),
                                  self.t("520 m d'altitude", 28, JAUNE_TITRE)], 0),
                       b4, buff=0.26)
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

        self.au_fin("Sa dérivée vaut moins 150")
        b1 = self.pile([self.t("a ′(5) = −150  <  0", 28, ROUGE_ERREUR),
                        self.t("donc Léa DESCEND", 26, ROUGE_ERREUR)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("vaut 450 mètres")
        b2 = self.sous(self.pile([self.t("mais a(5) = 450  >  0", 28, VERT_OK),
                                  self.t("elle est HAUT", 26, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("deux choses différentes")
        b3 = self.sous(self.t("signe de f ′   ≠   signe de f", 28, JAUNE_TITRE), b2)
        self.play(FadeIn(b3))

        # ⭐⭐ LE SECOND PIÈGE A BESOIN DES DEUX BRANCHES DE 1/x, ET C'EST TOUT SON
        # PROPOS : une fonction qui décroît sur chaque morceau ne décroît pas sur leur
        # réunion. ⛔ `graphe` ne trace qu'un intervalle : la branche de gauche est
        # ajoutée à la main, ET INSCRITE DANS `G.courbes` — sinon `g_effacer` la
        # laisserait à l'écran, et c'est exactement le piège n° 1 du socle voisin.
        self.au_mot("on ne conclut jamais que sur un INTERVALLE")
        G = self.graphe(INV, (-3.4, 3.4, 1), (-3.2, 3.2, 1),
                        fp=lambda x: -1.0 / (float(x) * float(x)),
                        centre=(-4.2, -0.6), w=4.0, h=3.4,
                        grad_x=(1, -1), grad_y=(1, -1), trace=(0.38, 3.2))
        gauche_branche = self.courbe(G.ax, INV, -3.2, -0.38)
        G.courbes.append(gauche_branche)
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.4)
        self.play(Create(G.cf), Create(gauche_branche), run_time=0.8)
        self.play(FadeIn(self.g_etiq_courbe(G, "1/x", x=2.1, fs=22)), run_time=0.3)
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, VERT_OK), scale=2),
                  FadeIn(self.g_pt(G, -1.0, -1.0, VERT_OK), scale=2), run_time=0.4)

        self.au_fin("elle a bel et bien monté entre les deux")
        b4 = self.sous(self.pile([self.t("1/x décroît sur ]−∞ ; 0[", 26, BLEU_CALCUL),
                                  self.t("et sur ]0 ; +∞[", 26, BLEU_CALCUL),
                                  self.t("mais PAS sur ℝ :", 26, ROUGE_ERREUR),
                                  self.t("f(−1) = −1  et  f(1) = 1", 26,
                                         ROUGE_ERREUR)], 0), b3, buff=0.26)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ LA PARABOLE N'EST PAS LÀ, ET C'EST UN ARBITRAGE PESÉ. Son sommet en
        # x = 2 se lit à l'œil, et les trois cartes portent justement trois réponses
        # que ce sommet tranche : ℝ (réfutée par le sommet), la demi-droite de gauche
        # (celle où ça descend) et celle de droite. La courbe arrive en `07b`, où elle
        # PROUVE au lieu d'indiquer. ⭐ Ce qui reste ici est la MÉTHODE — elle ne dit
        # pas quel signe donne quel sens, donc elle ne trie aucune carte.
        # ⚠️ Pas un chiffre dans cette colonne, pour la même raison qu'en `04`.
        meth = VGroup(self.t("La méthode", 30, GREY_A),
                      self.t("calculer f ′(x)", 28, BLEU_CALCUL),
                      self.t("chercher son signe", 28, BLEU_CALCUL),
                      self.t("lire le tableau", 28, BLEU_CALCUL))
        meth.arrange(DOWN, aligned_edge=LEFT, buff=0.26)
        self.gauche(meth, 0.7, xmax=1.4)
        self.add(meth)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 30)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, meth

    def reponse_2(self, cartes, pause, rebours, meth):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.play(FadeOut(meth), run_time=0.3)

        self.au_fin("vaut 2 x moins 4")
        g1 = self.gauche(self.lettres(self.t("f ′(x) = 2x − 4", 40, BLEU_CALCUL)),
                         2.45, xmax=4.0)
        self.play(FadeIn(g1))
        self.au_fin("dès que x dépasse 2")
        g2 = self.gauche(self.lettres(self.t("2x − 4 > 0  pour  x > 2", 34,
                                             ORANGE_RETENUE)), 1.5, xmax=5.0)
        self.play(FadeIn(g2))
        self.au_fin("file vers l'infini")
        g3 = self.gauche(self.lettres(self.t("f croissante sur [2 ; +∞[", 34,
                                             VERT_OK)), 0.55, xmax=5.4)
        self.play(FadeIn(g3, scale=1.15))

        # ⭐ LA PREUVE ARRIVE MAINTENANT : la tangente au sommet est HORIZONTALE, et
        # c'est ce que « f ′(2) = 0 » veut dire. À l'écran de question elle aurait trié
        # les cartes ; ici elle prouve.
        self.au_mot("c'est une parabole")
        G = self.graphe(PAR, (-0.9, 4.9, 1), (-4.8, 2.8, 1), fp=lambda x: 2.0 * x - 4.0,
                        centre=(-4.4, -1.35), w=3.8, h=2.4, grad_x=(2, 4), grad_y=(),
                        trace=(-0.5, 4.5))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.4)
        self.play(Create(G.cf), run_time=0.7)
        self.play(Create(self.g_tangente(G, 2.0, demi=1.0)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 2.0, -4.0, VERT_OK), scale=2), run_time=0.3)

        self.au_mot("la branche de gauche descend")
        g4 = VGroup(self.t("A oublie le sommet en 2", 24, ROUGE_ERREUR),
                    self.t("B lit le signe à l'envers", 24, ROUGE_ERREUR))
        g4.arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        self.lettres(g4)
        self.gauche(g4, -1.4, xmax=2.1, x0=-2.3)
        self.play(FadeIn(g4))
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
        lignes = [("f dérivable sur un intervalle I",
                   "f est dérivable sur un intervalle I"),
                  ("f ′ > 0 sur I   ⟹   f croissante sur I",
                   "alors f est croissante sur I"),
                  ("f ′ < 0 sur I   ⟹   f décroissante sur I",
                   "alors f est décroissante sur I"),
                  ("on factorise f ′, puis on tabule son signe",
                   "puis on range son signe dans un tableau"),
                  ("une flèche par signe, et les valeurs aux bornes",
                   "et on écrit les valeurs aux bornes")]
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
        self.au_mot("et tout le théorème")
        s = self.t("une fonction, et tout le théorème", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 2.0))))
        self.au_fin("x au cube moins 3 x")
        q1 = self.lettres(self.t("f(x) = x³ − 3x", 48, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.9))))
        self.au_fin("de moins 2 à 2")
        q2 = self.lettres(self.t("sur [−2 ; 2]", 44, VIOLET_ACCENT))
        self.play(FadeIn(q2.move_to(P(-0.2, 0.0))))
        self.au_mot("dresse le tableau de variations complet")
        q3 = self.t("le tableau de variations complet", 30, JAUNE_TITRE)
        self.play(FadeIn(q3.move_to(P(-0.2, -0.9))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -2.0))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("la dérivée de moins 3 x est moins 3")
        b1 = self.pile([self.t("x³  →  3x²", 30, BLEU_CALCUL),
                        self.t("−3x  →  −3", 30, BLEU_CALCUL)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("multiplié par x plus 1")
        r0 = self.gauche(self.lettres(
            self.t("f ′(x) = 3x² − 3 = 3(x − 1)(x + 1)", 34, VERT_OK)), 2.45,
            xmax=1.6)
        self.play(FadeIn(r0, scale=1.1))

        self.au_fin("et négatif entre les deux")
        b2 = self.sous(self.pile([self.t("f ′ > 0 avant −1", 26, VERT_OK),
                                  self.t("f ′ < 0 entre −1 et 1", 26, ROUGE_ERREUR),
                                  self.t("f ′ > 0 après 1", 26, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("Le tableau a donc trois morceaux")
        tab = self.tab_variations(("−2", "−1", "1", "2"), ("+", "−", "+"),
                                  (("−2", "2"), ("2", "−2"), ("−2", "2")),
                                  x0=-6.4, y=-0.4, larg=5.0, h=2.2)
        self.play(FadeIn(tab, shift=UP * 0.15), run_time=0.8)

        self.au_mot("croissante sur deux morceaux séparés")
        b3 = self.sous(self.pile([self.t("f croît, décroît,", 26, JAUNE_TITRE),
                                  self.t("puis croît : trois", 26, JAUNE_TITRE),
                                  self.t("morceaux séparés", 26, JAUNE_TITRE)], 0),
                       b2, buff=0.26)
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
            "Le signe de f ′ donne le sens de f : positive elle monte, négative elle descend",
            "On conclut sur un INTERVALLE, jamais sur une réunion d'intervalles",
            "Quatre gestes : la dérivée, son signe, le tableau, les flèches",
            "Le signe de f ′ n'est pas le signe de f",
            "Là où f ′ change de signe, la courbe change de sens",
        ])
        self.page_abonnement()
