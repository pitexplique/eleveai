# der_defi.py
# EleveAI — Maths Tle spé — paysage « À quel instant le son est-il le plus fort ? »
# (16:9), ceinture VERTE. Micro du coach : derivation_defi (notion
# derivation_fonction). Épisode 8 sur 8 — LE DERNIER de la série « DÉRIVATION ET
# VARIATIONS ». Centre : musique (liste fermée lib/videos/centres-interet.ts).
#
# ⭐⭐ CET ÉPISODE N'APPORTE RIEN DE NEUF, ET C'EST SON PROPOS : il rassemble E2 (le
#   produit), E4 (la composée), E5 (le signe et le sens), E6 (la tangente) et E7
#   (l'optimisation) sur UN seul exercice — v(t) = 5t e^(−t/2) sur [0 ; 10]. C'est la
#   forme exacte d'un exercice de bac, et `03-theoreme` ne fait donc qu'une chose :
#   nommer les cinq outils déjà appris, en citant leur épisode.
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question de l'instant le plus fort ;
#   · 01-situation  : l'enveloppe du son de Noa, l'attaque puis la retombée ;
#   · 02-idee       : LA TANGENTE EN 0 (v ′(0) = 5, donc y = 5t) — la droite monterait
#                     pour toujours, la courbe s'en détache : c'est pour ça qu'il y a
#                     un sommet ;
#   · 03-theoreme   : les CINQ outils, et de quel épisode ils viennent ;
#   · 04/04b        : question-pause n° 1 (quelles règles ? → réponse A) ;
#   · 05-appliquer  : le signe de v ′ — ⭐ on FACTORISE par e^(−t/2), qui est toujours
#                     strictement positif, donc le signe est celui de 1 − t/2 ; puis
#                     le tableau, et le maximum en t = 2 à 10/e ;
#   · 06-piege      : oublier le facteur −1/2 de la composée donne 5e^(−t/2)(1 − t),
#                     qui s'annule en t = 1 — et la tangente en 1 MONTE encore ;
#   · 07/07b        : question-pause n° 2 (le signe de v ′ → réponse C) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — (x − 1)eˣ sur [−2 ; 2], minimum −1, tangente PLATE ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/der_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ LE GESTE QUE CET ÉPISODE DOIT FAIRE PASSER, et il n'est pas dans les formules :
#   **on factorise par l'exponentielle, parce qu'elle est TOUJOURS strictement
#   positive.** Le signe d'une somme de deux termes ne se lit pas ; le signe d'un
#   produit dont un facteur est positif se lit sur l'autre facteur, et cet autre
#   facteur est du premier degré. C'est ça qui rend l'exercice faisable.
# ⚠️ Bonne réponse : 04 → A, 07 → C (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ TROIS ARBITRAGES DE FIGURE, ET LES TROIS SONT MESURÉS :
#   1. `02-idee` ne porte PAS de triangle de pente, alors que c'est le geste de la
#      série. Raison : `_g_bornes_droite` borne la tangente SYMÉTRIQUEMENT (le min des
#      deux débordements), et le point de contact est en (0 ; 0), c'est-à-dire au RAS
#      du bas de la fenêtre. Un triangle « +1 à droite » monterait à y = 5, hors
#      fenêtre, et un triangle réduit à dx = 0,44 porterait un « +2,2 » que personne
#      ne lit comme une pente de 5. ⭐ La fenêtre descend donc à −2,2 pour que la
#      tangente ait une vraie longueur, et la pente est DITE et ÉCRITE (y = 5t) au
#      lieu d'être mesurée au triangle. Le triangle, lui, a fait son travail en E1,
#      E5 et E6 ;
#   2. `04-question` montre la courbe SANS tangente et SANS aucune écriture de la
#      dérivée : la question porte justement sur les règles à employer ;
#   3. `07-question` ne montre AUCUNE courbe. Tracée, elle montrerait « ça monte puis
#      ça descend », c'est-à-dire la carte C mot pour mot. L'écran ne porte que la
#      dérivée FACTORISÉE, obtenue à l'écran précédent : c'est une donnée, et le
#      raisonnement (l'exponentielle est positive, donc tout se joue sur 1 − t/2)
#      reste entièrement à faire. La courbe arrive en `07b`, où elle PROUVE.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   bash manim/poste2/dry-derivation.sh e8

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-derivation.py`.
# ⭐ LA LONGUEUR : la bonne réponse est la PLUS COURTE des trois dans les deux cas —
#   les leurres portent leur fausse justification (« est sa propre dérivée », « à
#   cause du −t/2 », « comme un minimum »).
Q04 = (["Pour dériver  5t e^(−t/2),", "quelles règles faut-il ?"],
       [("le produit et la composée",),
        ("le produit seul : e^(−t/2)", "est sa propre dérivée"),
        ("le quotient, à cause", "du −t/2")],
       {"fs_enonce": 28}, "A")

Q07 = (["Sur [0 ; 10], le signe", "de v ′(t) est :"],
       [("positif partout,", "ça monte"),
        ("négatif puis positif,", "comme un minimum"),
        ("positif puis négatif",)],
       {"fs_enonce": 30}, "C")

SON = lambda t: 5.0 * float(t) * float(np.exp(-float(t) / 2.0))
PENTE_SON = lambda t: 5.0 * float(np.exp(-float(t) / 2.0)) * (1.0 - float(t) / 2.0)
DEFI = lambda x: (float(x) - 1.0) * float(np.exp(float(x)))


class DerDefi(EcransDer):
    nom_voix = "terminale-der-defi"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_defi_marques.json"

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

    def enveloppe(self, xr=(-0.3, 10.5), yr=(-0.6, 4.4), centre=(-3.8, 0.0), w=5.0,
                  h=4.0, grad_x=(2, 5, 10), grad_y=(2,), trace=None):
        """L'enveloppe du son : v(t) = 5t e^(−t/2).
        ⚠️ Le tracé ne dépasse pas 10,4 : v(10,4) vaut 0,29 et le maximum 3,68, donc
        tout tient sous 4,4 — le garde `HORS-FENETRE` du socle se tait."""
        return self.graphe(SON, (xr[0], xr[1], 1), (yr[0], yr[1], 1), fp=PENTE_SON,
                           centre=centre, w=w, h=h, grad_x=grad_x, grad_y=grad_y,
                           trace=trace or (0.0, min(10.4, xr[1] - 0.1)))

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Un problème complet", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LA FIN DE LA FORMULE : une ligne qui porte un nombre s'ancre
        # sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("5 t fois e puissance moins t sur 2")
        h = self.lettres(self.t("v(t) = 5t e^(−t/2)", 42, ORANGE_RETENUE, larg=11.0))
        self.play(FadeIn(h.move_to(P(-0.6, 1.15))))
        self.au_mot("À quel instant le son est-il le plus fort")
        b = self.t("à quel instant le son est-il le plus fort ?", 42, BLEU_CALCUL,
                   larg=11.4)
        self.play(FadeIn(b.move_to(P(-0.6, -0.1)), shift=UP * 0.15))
        # ⭐ L'ACCROCHE DU § 4.3, À L'ÉCRAN VERS 8 s. Elle ne contient la réponse
        # d'aucune des deux questions-pauses — contre-contrôlé au § 4.3 du manifeste.
        self.au_mot("un exercice de bac, du début à la fin")
        a = self.t("un exercice de bac, du début à la fin", 32, GREY_A, larg=10.6)
        self.play(FadeIn(a.move_to(P(-0.6, -1.25))))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'enveloppe du son de Noa", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.enveloppe()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        sec = self.t("t : secondes", 24).next_to(G.ax.c2p(7.0, 0), DOWN, buff=0.40)
        self.play(FadeIn(self.sans_audit(sec)))

        self.au_mot("le volume est nul")
        self.play(Create(G.cf), run_time=1.0)
        self.play(FadeIn(self.g_etiq_courbe(G, "v(t)", x=1.2, fs=24)), run_time=0.3)
        b1 = self.pile([self.t("v(t) = 5t e^(−t/2)", 30, BLEU_CALCUL),
                        self.t("sur [0 ; 10]", 26)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("c'est l'attaque")
        b2 = self.sous(self.t("ça monte vite : l'attaque", 26), b1)
        self.play(FadeIn(b2))

        self.au_fin("qui écrase tout à la longue")
        b3 = self.sous(self.t("puis e^(−t/2) écrase tout", 26, VIOLET_ACCENT), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("il y a un sommet")
        self.play(FadeIn(self.g_pt(G, 2.0, SON(2.0), ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        b4 = self.sous(self.pile([self.t("il y a un sommet", 28, JAUNE_TITRE),
                                  self.t("mais à quel instant ?", 28, JAUNE_TITRE)], 0),
                       b3, buff=0.28)
        self.play(FadeIn(b4))

        self.au_mot("dériver un produit")
        b5 = self.sous(self.pile([self.t("un produit,", 26),
                                  self.t("et dedans une composée", 26)], 0), b4,
                       buff=0.26)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La direction de l'attaque", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️⚠️ FENÊTRE RESSERRÉE SUR L'ATTAQUE, ET DESCENDUE À −2,2 : les deux sont
        # NÉCESSAIRES, et c'est mesuré.
        #   · resserrée en t (0 à 4,4 au lieu de 0 à 10) : sur la fenêtre complète,
        #     une pente de 5 vaut 8,6 à l'écran — la tangente est quasi verticale et
        #     ne se lit plus comme une direction ;
        #   · descendue à −2,2 : `_g_bornes_droite` coupe la tangente SYMÉTRIQUEMENT,
        #     au plus petit des deux débordements. Le point de contact est en (0 ; 0),
        #     donc avec une fenêtre qui s'arrête à −0,6 la tangente ne ferait que
        #     0,12 de part et d'autre : un moignon. À −2,2 elle fait 0,44, soit
        #     environ 2,9 unités à l'écran.
        G = self.enveloppe(xr=(-0.4, 4.4), yr=(-2.2, 4.6), centre=(-3.8, 0.0), w=5.0,
                           h=4.2, grad_x=(1, 2, 4), grad_y=(2,), trace=(0.0, 4.4))
        self.add(G.ax, G.etiq, G.cf)
        self.add(self.g_etiq_courbe(G, "v(t)", x=3.4, fs=24))

        self.au_fin("v prime de 0 vaut 5")
        b1 = self.pile([self.t("v ′(0) = 5", 34, ORANGE_RETENUE)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("y égale 5 t")
        self.play(Create(self.g_tangente(G, 0.0, demi=1.0)), run_time=0.8)
        self.play(FadeIn(self.g_pt(G, 0.0, 0.0, VERT_OK), scale=2), run_time=0.3)
        b2 = self.sous(self.pile([self.t("la tangente en 0 :", 28, ORANGE_RETENUE),
                                  self.t("y = 5t", 32, ORANGE_RETENUE)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("le volume monte de 5 unités par seconde")
        b3 = self.sous(self.t("au départ : +5 par seconde", 26, VERT_OK), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        # ⭐⭐ LE RAISONNEMENT DE L'ÉCRAN, et il n'est pas un calcul : la droite
        # monterait pour toujours, la courbe s'en détache — DONC il existe un sommet.
        self.au_mot("La courbe, non : elle s'en détache")
        b4 = self.sous(self.pile([self.t("la droite monte toujours", 26),
                                  self.t("la courbe s'en détache", 26,
                                         BLEU_CALCUL)], 0), b3, buff=0.28)
        self.play(FadeIn(b4))

        self.au_mot("qu'il y a un sommet quelque part")
        b5 = self.sous(self.t("donc il y a un sommet", 28, JAUNE_TITRE), b4,
                       buff=0.26)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les cinq outils, déjà appris", 40)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE FIGURE ICI : cet écran porte CINQ lignes de formules, et c'est le
        # même arbitrage que `03-theoreme` de E1. Dans la colonne de droite (4,4 de
        # large) elles tombent sous 20 px, illisibles sur un téléphone.
        # ⭐ Et chaque ligne cite SON épisode : un élève qui en rate une sait où
        # retourner. C'est la seule chose que `03-theoreme` ajoute dans cet épisode —
        # il n'y a rien de nouveau à y apprendre.
        lignes = [("épisode 2 :  (uv)′ = u′v + uv′",
                   "la dérivée de u fois v est u prime v plus u v prime"),
                  ("épisode 4 :  (e^(kt))′ = k e^(kt)",
                   "la dérivée de e puissance k t est k fois e puissance k t"),
                  ("épisode 5 :  f ′ > 0  ⟹  f monte",
                   "là où la dérivée est positive, la fonction monte"),
                  ("épisode 6 :  y = f ′(a)(x − a) + f(a)",
                   "l'équation de la tangente"),
                  ("épisode 7 :  f ′ = 0, puis le tableau",
                   "on annule la dérivée, puis on dresse le tableau")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.32).move_to(P(-0.4, 0.5))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("Cinq outils, un seul exercice")
        w = self.t("cinq outils, un seul exercice", 32, JAUNE_TITRE, larg=10.6)
        self.play(FadeIn(w.move_to(P(-0.4, -2.3))))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. La figure ne porte que
        # la courbe de v : le rappel de la fonction dont on parle. ⛔ Pas de tangente,
        # et SURTOUT aucune écriture de la dérivée — la question porte justement sur
        # les règles à employer, donc toute trace de u′v + uv′ serait la réponse.
        G = self.enveloppe(xr=(-0.3, 10.5), yr=(-0.6, 4.4), centre=(-4.4, 0.0),
                           w=3.9, h=3.6, grad_x=(2, 10), grad_y=(2,))
        self.add(G.ax, G.etiq, G.cf)
        self.add(self.g_etiq_courbe(G, "v(t)", x=1.2, fs=22))

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, G

    def reponse_1(self, cartes, pause, rebours, G):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite des cartes, qui
        # occupent la colonne de droite. Tout commentaire va donc à GAUCHE, et le
        # rappel de la question s'EFFACE. ⭐ `FadeOut(G)` ne suffirait pas : la courbe
        # et les étiquettes sont des ATTRIBUTS de `graphe()`, pas des enfants.
        self.play(*self.g_effacer(G), run_time=0.3)
        # ⛔⛔ LE `xmax` SE MESURE SUR LES CARTES, IL NE SE DEVINE PAS. Le commentaire
        # ci-dessus dit juste que tout commentaire va à GAUCHE — mais les blocs
        # étaient bornés à 6,0 et 6,2, c'est-à-dire la marge du CADRE, pas le bord des
        # cartes. Vu à l'image le 01/12 : « un PRODUIT, et dedans une COMPOSÉE »
        # débordait dans la colonne de droite et s'écrivait SUR la pastille A et sa
        # boîte. ⛔ Rien ne le disait : le texte est DANS le cadre, donc `BORDS=1` se
        # tait, et une carte n'est pas un bloc de texte au sens de `RECOUVREMENT`.
        # ⭐ On demande leur bord aux cartes que le socle a posées, au lieu de le
        # modéliser — même remède qu'à l'épisode 7, qui portait la même faute.
        xm = min(float(c.get_left()[0]) for c in cartes) - 0.25
        self.au_fin("de l'autre e puissance moins t sur 2")
        g0 = self.gauche(self.lettres(self.t("u = 5t     et     v = e^(−t/2)", 36,
                                             BLEU_CALCUL)), 2.2, xmax=min(6.0, xm))
        self.play(FadeIn(g0))

        self.au_mot("autrement dit une composée")
        g1 = self.gauche(self.t("un PRODUIT, et dedans une COMPOSÉE", 32, VERT_OK,
                                larg=10.4), 1.2, xmax=xm)
        self.play(FadeIn(g1, scale=1.1))

        self.au_mot("c'est moins un demi fois e")
        g2 = self.pile_gauche([self.t("u ′ = 5", 30, ORANGE_RETENUE),
                               self.t("v ′ = −1/2 e^(−t/2)", 30, ORANGE_RETENUE)],
                              0.0, xmax=xm)
        self.lettres(g2)
        self.play(FadeIn(g2))

        self.au_mot("elle voit une fraction là où il n'y en a pas")
        g3 = self.pile_gauche([self.t("B oublie le facteur −1/2", 28, ROUGE_ERREUR),
                               self.t("C voit un quotient : c'est un exposant", 28,
                                      ROUGE_ERREUR)], -1.9, xmax=xm)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le signe de v ′", 40)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE COURBE SUR CET ÉCRAN, ET C'EST VOULU : il porte le CALCUL (trois
        # lignes larges) et le TABLEAU. Une courbe en plus obligerait à écrire le
        # calcul dans la colonne de droite, où « v ′(t) = 5e^(−t/2) + 5t × (−1/2)
        # e^(−t/2) » tombe sous 15 px. ⭐ La courbe arrive en `07b`, où elle prouve
        # le signe qu'on vient de calculer.

        self.au_fin("moins un demi e puissance moins t sur 2")
        g1 = self.gauche(self.lettres(
            self.t("v ′(t) = 5e^(−t/2) + 5t × (−1/2)e^(−t/2)", 30, larg=11.0)),
            2.55, xmax=6.2)
        self.play(FadeIn(g1))

        # ⭐⭐ LE GESTE DE L'ÉPISODE : on factorise. Le signe d'une SOMME ne se lit
        # pas ; celui d'un PRODUIT dont un facteur est toujours positif se lit sur
        # l'autre facteur — et cet autre facteur est du premier degré.
        self.au_fin("multiplié par 1 moins t sur 2")
        g2 = self.gauche(self.lettres(self.t("v ′(t) = 5e^(−t/2) (1 − t/2)", 38,
                                             VERT_OK)), 1.75, xmax=6.0)
        self.play(FadeIn(g2, scale=1.1))

        self.au_mot("toujours strictement positive")
        g3 = self.gauche(self.lettres(self.t("e^(−t/2) > 0 pour tout t", 34,
                                             ORANGE_RETENUE)), 0.95, xmax=5.8)
        self.play(FadeIn(g3))

        self.au_fin("et négatif après")
        g4 = self.gauche(self.lettres(
            self.t("donc le signe de v ′ est celui de 1 − t/2 :  + puis −", 28,
                   larg=10.8)), 0.25, xmax=6.2)
        self.play(FadeIn(g4))

        self.au_mot("Le tableau se remplit tout seul")
        tab = self.tab_variations(("0", "2", "10"), ("+", "−"),
                                  (("0", "10/e"), ("10/e", "0,34")), x0=-6.4,
                                  y=-1.60, larg=5.2, h=2.1)
        self.play(FadeIn(tab), run_time=0.8)

        self.au_fin("environ 3,68")
        b5 = self.pile([self.t("max en t = 2 s", 30, VERT_OK),
                        self.t("v(2) = 10/e", 30, VERT_OK),
                        self.t("≈ 3,68", 30, VERT_OK)], -1.2)
        self.lettres(b5)
        self.play(FadeIn(b5, scale=1.1))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        G = self.enveloppe(xr=(-0.3, 6.5), yr=(-0.6, 4.4), centre=(-3.9, 0.0), w=4.8,
                           h=4.0, grad_x=(1, 2, 5), grad_y=(2,), trace=(0.0, 6.4))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.8)

        self.au_fin("est moins e puissance moins t sur 2")
        b1 = self.pile([self.t("l'erreur :", 26, ROUGE_ERREUR),
                        self.t("(e^(−t/2))′ = −e^(−t/2)", 26, ROUGE_ERREUR)], 2.7)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("Ils gardent le signe moins")
        b2 = self.sous(self.t("le − gardé, le 1/2 perdu", 26, ROUGE_ERREUR), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("au lieu de 2")
        b3 = self.sous(self.pile([self.t("5e^(−t/2)(1 − t)", 26, ROUGE_ERREUR),
                                  self.t("s'annule en t = 1", 26, ROUGE_ERREUR)], 0),
                       b2, buff=0.26)
        self.lettres(b3)
        self.play(FadeIn(b3))

        # ⭐⭐ LA RÉFUTATION PAR LA FIGURE : en t = 1 la tangente MONTE encore, et
        # nettement. Une tangente qui monte n'est pas la tangente d'un sommet — c'est
        # une erreur qu'on peut voir, pas seulement recalculer.
        self.au_mot("regarde la tangente ambre en t égale 1")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.2)), run_time=0.7)
        self.play(FadeIn(self.g_pt(G, 1.0, SON(1.0), ORANGE_RETENUE), scale=2),
                  run_time=0.3)

        self.au_fin("sa pente vaut environ 1,5")
        b4 = self.sous(self.pile([self.t("mais en t = 1 elle MONTE", 26,
                                         ORANGE_RETENUE),
                                  self.t("pente ≈ 1,5, pas 0", 26, ORANGE_RETENUE)],
                                 0), b3, buff=0.28)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_mot("La bonne dérivée est")
        b5 = self.sous(self.pile([self.t("la bonne : −1/2 e^(−t/2)", 26, VERT_OK),
                                  self.t("(e^(kt))′ = k e^(kt)", 26, VERT_OK)], 0),
                       b4, buff=0.28)
        self.lettres(b5)
        self.play(FadeIn(b5))

        self.au_mot("Compare avec la tangente du vrai sommet")
        self.play(Create(self.g_tangente(G, 2.0, demi=1.3, color=VERT_OK)),
                  run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 2.0, SON(2.0), VERT_OK), scale=2), run_time=0.3)
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ AUCUNE COURBE ICI, ET C'EST L'ARBITRAGE LE PLUS NET DE L'ÉPISODE :
        # tracée, la courbe de v montre « ça monte puis ça descend », c'est-à-dire la
        # carte C mot pour mot. L'écran ne porte donc que la dérivée FACTORISÉE,
        # obtenue à l'écran précédent — une donnée, pas un indice : tout le
        # raisonnement (l'exponentielle est positive, donc tout se joue sur 1 − t/2)
        # reste à faire. ⭐ Et la donnée sert vraiment : sans elle, la question
        # demanderait de refaire le calcul de `05-appliquer` de tête.
        dat = VGroup(self.t("v ′(t) =", 30, ORANGE_RETENUE, larg=4.0),
                     self.t("5e^(−t/2) (1 − t/2)", 30, ORANGE_RETENUE, larg=4.0),
                     self.t("sur [0 ; 10]", 26, larg=4.0))
        dat.arrange(DOWN, buff=0.22).move_to(P(-4.3, 0.5))
        self.lettres(dat)
        self.add(dat)
        # ⛔⛔ CE BLOC EST RENDU A L'APPELANT, ET CE N'EST PAS DU CONFORT. `07b-reponse`
        # ne fait pas de `clear()` — il hérite des cartes — et il trace SA courbe au
        # même endroit, centre (−4,2). Sans de quoi l'effacer, « v ′(t) = 5e^(−t/2)
        # (1 − t/2) » et « sur [0 ; 10] » restaient SOUS la courbe : vu à l'image le
        # 01/12, l'étiquette orange barrait la courbe et « sur [0 ; 10] » était posé
        # sur les graduations « 2 » et « 10 » de l'axe.
        # ⛔ Ce bloc n'est pas dans un objet `graphe()`, donc `g_effacer` ne le connaît
        # pas : il n'y avait rien pour le reprendre, et rien ne le disait.

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, dat

    def reponse_2(self, cartes, pause, rebours, dat_q):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⭐ LA COURBE ARRIVE MAINTENANT : à l'écran de question elle aurait dit la
        # réponse à voix haute, ici elle PROUVE. ⛔ Les cartes restent dans la colonne
        # de droite : la figure va à gauche, et les commentaires SOUS elle.
        # ⛔⛔ ET ON EFFACE D'ABORD LE BLOC DE LA QUESTION : il occupe le centre (−4,3),
        # exactement là où la courbe de cet écran va se poser. Voir `question_2`.
        # ⛔⛔ ON EFFACE LE GROUPE, PAS SES ENFANTS. Première version :
        # `self.play(*[FadeOut(m) for m in dat_q if m in self.mobjects])` — or itérer
        # un `VGroup` rend ses ENFANTS, et c'est le GROUPE qui est dans
        # `self.mobjects` (il a été posé par `self.add(dat)`). Le filtre vidait donc
        # la liste, et `play()` sans animation lève `ValueError: Called Scene.play
        # with no animations`. ⭐ Le dry run l'a attrapé — « ECHEC(10 ecrans, attendu
        # 15) » — et c'est exactement à ça que sert le compte d'écrans : une scène qui
        # s'arrête au dixième rend un MP4 parfaitement valide, simplement plus court.
        # ⚠️ e7 porte la même correction et ne l'a PAS payée : là, les objets de la
        # question sont un tuple de mobjects posés un par un, pas un groupe.
        if dat_q in self.mobjects:
            self.play(FadeOut(dat_q), run_time=0.3)
        self.au_mot("il ne change jamais le signe")
        G = self.enveloppe(xr=(-0.3, 10.5), yr=(-0.6, 4.4), centre=(-4.2, 0.80),
                           w=4.0, h=2.6, grad_x=(2, 10), grad_y=(2,))
        self.play(Create(G.ax), FadeIn(G.etiq), Create(G.cf), run_time=0.9)
        g1 = self.gauche(self.lettres(
            self.t("5e^(−t/2) > 0 : il ne change aucun signe", 28, larg=10.4)),
            -1.15, xmax=6.2)
        self.play(FadeIn(g1))

        self.au_fin("avec une tangente horizontale")
        self.play(Create(self.g_tangente(G, 2.0, demi=1.6)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 2.0, SON(2.0), VERT_OK), scale=2), run_time=0.3)
        g2 = self.gauche(self.lettres(
            self.t("1 − t/2 > 0 avant 2, < 0 après :  + puis −", 28, VERT_OK,
                   larg=10.4)), -1.95, xmax=6.2)
        self.play(FadeIn(g2))

        self.au_mot("sa tangente penche alors vers le bas")
        self.play(Create(self.g_tangente(G, 6.0, demi=1.6)), run_time=0.6)

        self.au_mot("La carte A oublie")
        g3 = self.pile_gauche(
            [self.t("A oublie que l'enveloppe retombe", 24, ROUGE_ERREUR),
             self.t("B décrit un minimum : − puis +", 24, ROUGE_ERREUR)], -2.75,
            xmax=5.2)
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
        lignes = [("u = 5t,  v = e^(−t/2)  :  un PRODUIT",
                   "d'un côté 5 t, de l'autre e puissance moins t sur 2"),
                  ("(e^(kt))′ = k e^(kt),  ici k = −1/2",
                   "ici k vaut moins un demi"),
                  ("v ′(t) = 5e^(−t/2) (1 − t/2)",
                   "je factorise par l'exponentielle"),
                  ("e^(−t/2) > 0 : le signe est celui de 1 − t/2",
                   "le signe est celui de 1 moins t sur 2"),
                  ("tableau, puis : max en t = 2,  v = 10/e",
                   "le maximum est en t égale 2 et il vaut 10 sur e")]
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
        self.au_mot("On prend f de x")
        s = self.t("un produit, un minimum, et une tangente", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("sur l'intervalle de moins 2 à 2")
        q0 = self.lettres(self.t("f(x) = (x − 1)eˣ     sur [−2 ; 2]", 42,
                                 BLEU_CALCUL, larg=11.2))
        self.play(FadeIn(q0.move_to(P(-0.2, 0.85))))
        self.au_fin("trouve le minimum de f sur cet intervalle")
        q1 = self.t("1.  f ′(x), puis le minimum", 38, VIOLET_ACCENT)
        self.lettres(q1)
        self.play(FadeIn(q1.move_to(P(-0.2, -0.15))))
        self.au_fin("au point d'abscisse 0")
        q2 = self.t("2.  la tangente en x = 0", 38, VIOLET_ACCENT)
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
        # ⚠️ Le tracé va de −2 à 2 : (x − 1)eˣ vaut −0,41 en −2 et e² ≈ 7,39 en 2,
        # donc la fenêtre monte à 7,8. Un cran plus haut et la courbe sortirait, et
        # le garde `HORS-FENETRE` du socle le dirait.
        # ⛔⛔ LA FIGURE MONTE ET SE RESSERRE, ET CE N'EST PAS UN GOÛT : elle PARTAGE
        # la colonne de gauche avec le tableau de variations posé plus bas
        # (`x0=-6.4, y=-2.05, h=1.5`, donc son haut est à −1,30). Centrée en 0 avec
        # h = 4,0, la figure descendait à −2,0 : les deux se recouvraient sur toute la
        # largeur. Vu à l'image le 01/12, c'était le pire écran de la série — ligne x,
        # ligne f ′, filets, flèches rouge et verte et valeurs −0,41 / −1 / e² étaient
        # dessinés SUR la courbe et ses axes, « −2 » paraissait deux fois, et le « x »
        # du tableau tombait sur l'axe. Illisible.
        # ⛔ Et aucun instrument ne le disait : les deux objets sont chacun DANS le
        # cadre (`BORDS=1` se tait), et ni la figure ni le tableau ne sont des blocs
        # de texte au sens de `RECOUVREMENT`, qui ne compare que ceux-là.
        # ⭐ Les deux cotes, maintenant, se lisent l'une sous l'autre : la figure
        # descend à −0,75 et le tableau commence à −1,30.
        G = self.graphe(DEFI, (-2.3, 2.3, 1), (-1.6, 7.8, 1),
                        fp=lambda x: float(x) * float(np.exp(float(x))),
                        centre=(-4.0, 0.95), w=4.2, h=3.4, grad_x=(-2, 2),
                        grad_y=(-1,), trace=(-2.0, 2.0))
        self.play(Create(G.ax), FadeIn(G.etiq), Create(G.cf), run_time=0.9)

        self.au_fin("il reste x fois e puissance x")
        b1 = self.pile([self.t("f ′(x) = eˣ + (x − 1)eˣ", 28, ORANGE_RETENUE),
                        self.t("= x eˣ", 30, VERT_OK)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("le signe de la dérivée est le signe de x")
        b2 = self.sous(self.pile([self.t("eˣ > 0 toujours", 26),
                                  self.t("signe de f ′ = signe de x", 26)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("Le tableau donne")
        tab = self.tab_variations(("−2", "0", "2"), ("−", "+"),
                                  (("−0,41", "−1"), ("−1", "e²")), x0=-6.4, y=-2.05,
                                  larg=4.6, h=1.5)
        self.play(FadeIn(tab), run_time=0.7)

        self.au_fin("ce minimum vaut moins 1")
        self.play(FadeIn(self.g_pt(G, 0.0, -1.0, VERT_OK), scale=2), run_time=0.3)
        b3 = self.sous(self.t("minimum :  f(0) = −1", 28, VERT_OK), b2, buff=0.28)
        self.lettres(b3)
        self.play(FadeIn(b3))

        # ⭐⭐ LES DEUX ÉPISODES SE REJOIGNENT ICI : au minimum, f ′ s'annule (E7),
        # donc la tangente est horizontale (E6). Ce n'est pas deux résultats, c'en
        # est un.
        self.au_fin("son équation est y égale moins 1")
        self.play(Create(self.g_tangente(G, 0.0, demi=1.1)), run_time=0.6)
        b4 = self.sous(self.pile([self.t("f ′(0) = 0", 28, ORANGE_RETENUE),
                                  self.t("y = −1 : HORIZONTALE", 26,
                                         ORANGE_RETENUE)], 0), b3, buff=0.28)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_mot("au minimum, la tangente est toujours horizontale")
        b5 = self.sous(self.t("au minimum, elle est plate", 24, JAUNE_TITRE), b4,
                       buff=0.24)
        self.play(FadeIn(b5))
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
            "Repère la structure AVANT de dériver : produit, quotient, composée",
            "La dérivée de e^(kt) est k e^(kt) : le k ne s'oublie pas",
            "On factorise par l'exponentielle, qui est toujours > 0",
            "Le signe de f ′ devient alors celui d'un premier degré",
            "Plus puis moins annonce un maximum, dont la tangente est plate",
        ])
        self.page_abonnement()
