# der_formules.py
# EleveAI — Maths Tle spé — paysage « À quelle vitesse, pile à cet instant ? »
# (16:9), ceinture VERTE. Micro du coach : derivation_formules (notion
# derivation_fonction). Épisode 1 sur 8 de la série « DÉRIVATION ET VARIATIONS ».
# Centre : voitures-motos (liste fermée lib/videos/centres-interet.ts, 15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question de l'instant ;
#   · 01-situation  : le scooter de Maé, d(t) = t², et LA SÉCANTE (pente moyenne) ;
#   · 02-idee       : LES SÉCANTES QUI PIVOTENT — h = 1, puis 0,5, puis 0,2 — et la
#                     tangente qui en sort ; puis LE TRIANGLE DE PENTE la lit : +1 à
#                     droite, +2 en haut ;
#   · 03-theoreme   : le nombre dérivé, et le JEU DE CLÉS (les cinq formules) ;
#   · 04/04b        : question-pause n° 1 ((x⁵)′ → réponse B) ;
#   · 05-appliquer  : la réponse à Maé — 2t, donc 6 m/s à 3 s ;
#   · 06-piege      : le signe moins de (1/x)′ ; et la dérivée d'une constante ;
#   · 07/07b        : question-pause n° 2 ((√x)′ → réponse A) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — 3x⁴ − 5x + 2 et 2eˣ + ln x ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/der_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ L'EXIGENCE DE LA SÉRIE : la dérivée est un NOMBRE QU'ON LIT SUR UN DESSIN. Le
#   jeu de clés de `03-theoreme` ne s'écrit JAMAIS avant que `02-idee` ait fait lire
#   la pente sur le triangle. Les formules sont des raccourcis pour un nombre déjà vu.
# ⚠️ Bonne réponse : 04 → B, 07 → A (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ DEUX ÉCRANS DE QUESTION NE MONTRENT PAS CE QU'ILS POURRAIENT MONTRER, ET C'EST
#   UN ARBITRAGE PESÉ (la leçon de la série TVI, payée une fois) :
#   · `04-question` montre une courbe et sa tangente, et RIEN d'autre : pas une
#     formule, pas un exposant. La formule de (xⁿ)′ affichée là donnerait la réponse ;
#   · `07-question` montre la courbe de √x SANS sa tangente. Avec la tangente en 1,
#     la pente un demi se lirait à l'écran — et les trois cartes portent justement
#     trois pentes différentes en x = 1 (un demi, 2, et 1). La tangente arrive en
#     `07b`, quand elle sert de preuve et non d'indice.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   bash manim/poste2/dry-derivation.sh e1

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-derivation.py`.
# ⛔ Elles ne sont recopiées nulle part.
Q04 = (["La dérivée de x⁵ vaut :"],
       [("x⁴, on baisse", "juste l'exposant"), ("5x⁴",),
        ("5x⁶, on monte", "l'exposant")],
       {"fs_enonce": 32}, "B")

Q07 = (["La dérivée de √x vaut :"],
       [("1/(2√x)",), ("2√x",), ("1/√x, on dérive", "la racine seule")],
       {"fs_enonce": 32}, "A")

CARRE = lambda t: float(t * t)
INV = lambda x: 1.0 / float(x)
RAC = lambda x: float(np.sqrt(max(x, 0.0)))


class DerFormules(EcransDer):
    nom_voix = "terminale-der-formules"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_formules_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Dérivation et variations", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("il a parcouru 4 mètres")
        h = self.lettres(self.t("4 mètres en 2 secondes", 42, ORANGE_RETENUE))
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("pile à cet instant")
        b = self.t("à quelle vitesse, pile à cet instant ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def piste(self, yr=(-0.6, 5.2), grad_y=(1, 4), xr=(-0.25, 2.7)):
        """Le repère du scooter : la distance en fonction du temps.
        ⚠️ Le tracé s'arrête à 2,25 et pas à 2,7 : t² vaut 7,29 en 2,7, donc la courbe
        sortirait par le haut — et le garde `HORS-FENETRE` du socle le dirait."""
        return self.graphe(CARRE, (xr[0], xr[1], 1), (yr[0], yr[1], 1),
                           fp=lambda t: 2.0 * t, centre=(-3.7, 0.0), w=5.0, h=4.2,
                           grad_x=(1, 2), grad_y=grad_y,
                           trace=(0.0, min(2.25, float(np.sqrt(yr[1])))))

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le scooter de Maé", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.piste()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        self.au_mot("la distance parcourue")
        self.play(Create(G.cf), run_time=0.9)
        sec = self.t("t : secondes", 24).next_to(G.ax.c2p(2.35, 0), DOWN, buff=0.40)
        met = self.t("distance (m)", 24, BLEU_CALCUL)
        met.next_to(G.ax.c2p(0, 4.9), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(sec)), FadeIn(self.sans_audit(met)))

        # les deux points de la seconde qui nous intéresse
        self.au_fin("de 1 mètre à 4 mètres")
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, BLEU_CALCUL), scale=2),
                  FadeIn(self.g_pt(G, 2.0, 4.0, BLEU_CALCUL), scale=2), run_time=0.4)
        b1 = self.pile([self.t("de 1 m à 4 m", 30),
                        self.t("en 1 seconde", 30)], 2.2)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐ LA SÉCANTE : la pente MOYENNE, en violet. Elle est l'objet dont `02-idee`
        # va faire sortir la tangente — elle naît donc ici, pas là-bas.
        self.au_mot("La droite violette")
        self.play(Create(self.g_secante(G, 1.0, 1.0)), run_time=0.8)
        b2 = self.sous(self.pile([self.t("3 m en 1 s", 30, VIOLET_ACCENT),
                                  self.t("= 3 m/s EN MOYENNE", 26, VIOLET_ACCENT)], 0),
                       b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("pile à la première seconde")
        fin = self.sous(self.pile([self.t("mais sa vitesse", 28, JAUNE_TITRE),
                                   self.t("PILE à 1 s ?", 28, JAUNE_TITRE)], 0), b2)
        self.lettres(fin)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La sécante qui se couche", 38)
        self.play(Write(titre), run_time=0.5)

        G = self.piste()
        self.add(G.ax, G.etiq, G.cf)
        self.add(self.g_pt(G, 1.0, 1.0, BLEU_CALCUL))

        # ⭐⭐ LE GESTE : les sécantes sont créées UNE PAR UNE, au rythme de la voix.
        # ⛔ Un `Transform` du groupe entier donnerait la tangente avant que la voix
        # ait dit qu'on rapproche — et c'est tout ce que cet écran refuse.
        s1 = self.g_secante(G, 1.0, 1.0)
        self.add(s1)
        b1 = self.pile([self.t("1 s d'écart : 3", 28, VIOLET_ACCENT)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("la pente moyenne tombe à 2,5")
        s2 = self.g_secante(G, 1.0, 0.5)
        self.play(Transform(s1, s2), run_time=0.8)
        b2 = self.sous(self.t("0,5 s d'écart : 2,5", 28, VIOLET_ACCENT), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("elle tombe à 2,2")
        s3 = self.g_secante(G, 1.0, 0.2)
        self.play(Transform(s1, s3), run_time=0.8)
        b3 = self.sous(self.t("0,2 s d'écart : 2,2", 28, VIOLET_ACCENT), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        # ⭐ LA TANGENTE SORT DE LA SÉCANTE, elle n'est pas posée à côté.
        self.au_mot("la droite ambre")
        tg = self.g_tangente(G, 1.0, demi=1.15)
        self.play(Transform(s1, tg), run_time=1.0)
        self.play(FadeIn(self.g_etiq_courbe(G, "tangente", x=1.9, color=ORANGE_RETENUE,
                                            fs=24, dessous=True)), run_time=0.3)
        b4 = self.sous(self.pile([self.t("la TANGENTE :", 28, ORANGE_RETENUE),
                                  self.t("elle touche en 1 point", 26,
                                         ORANGE_RETENUE)], 0), b3, buff=0.26)
        self.play(FadeIn(b4))

        # ⭐⭐ ET ON LA LIT : +1 à droite, combien en haut ? C'est le geste de la série.
        self.au_mot("j'avance de 1 vers la droite")
        self.play(FadeIn(self.g_triangle_pente(G, 1.0, 1.0, texte_dy="+2", fs=22)),
                  run_time=0.6)
        self.au_fin("roule à 2 mètres par seconde")
        b5 = self.sous(self.pile([self.t("+1 à droite, +2 en haut", 26, VERT_OK),
                                  self.t("pente = 2, soit 2 m/s", 28, VERT_OK)], 0),
                       b4, buff=0.26)
        self.lettres(b5)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le jeu de clés", 42)
        self.play(Write(titre), run_time=0.5)

        # ⛔ PAS DE FIGURE ICI, ET C'EST MESURÉ : cet écran porte SEPT lignes de
        # formules. Dans la colonne de droite (4,4 de large, 5,5 de haut) elles
        # tombent à 18 px, illisibles sur un téléphone — et un bloc rapetissé ne se
        # voit nulle part ailleurs qu'à l'image. Elles prennent donc toute la largeur.
        # ⭐ La figure a servi à `02-idee` : elle a fait son travail, l'écran suivant
        # n'a plus rien à y lire.
        self.au_fin("on le note f prime de a")
        d = self.lettres(self.t("f ′(a) = la pente de la tangente en a", 36, JAUNE_TITRE,
                                larg=11.0))
        self.play(FadeIn(d.move_to(P(-0.4, 2.55))))

        self.au_mot("voici le jeu de clés")
        lignes = [("(xⁿ)′ = n xⁿ⁻¹", "n fois x puissance n moins 1"),
                  ("(1/x)′ = −1/x²", "moins 1 sur x au carré"),
                  ("(√x)′ = 1/(2√x)", "1 sur 2 racine de x"),
                  ("(eˣ)′ = eˣ", "l'exponentielle est sa propre dérivée"),
                  ("(ln x)′ = 1/x", "La dérivée de logarithme de x est 1 sur x")]
        bloc = VGroup(*[self.t(s, 38, BLEU_CALCUL) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-2.2, 0.35))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("deux règles qui accompagnent les cinq")
        regles = VGroup(self.t("(k)′ = 0", 32, VERT_OK),
                        self.t("(k u)′ = k u′", 32, VERT_OK))
        regles.arrange(DOWN, aligned_edge=LEFT, buff=0.30)
        regles.move_to(P(4.1, 0.35))
        self.lettres(regles)
        self.play(FadeIn(regles))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. Ici la figure ne porte
        # qu'une courbe et sa tangente : le RAPPEL de ce qu'est une dérivée, et rien
        # de plus. ⭐ Pas une formule, pas un exposant — (xⁿ)′ affiché là donnerait la
        # réponse. Et x⁵ ne se lit sur aucune figure : en x = 2 il vaut déjà 32, soit
        # six fois la hauteur du cadre. L'élève doit appliquer la formule de tête, et
        # c'est exactement la compétence visée.
        G = self.graphe(CARRE, (-0.3, 2.3, 1), (-0.5, 4.4, 1), fp=lambda t: 2.0 * t,
                        centre=(-4.4, 0.0), w=3.9, h=3.6, grad_x=(1, 2), grad_y=(1,),
                        trace=(0.0, 2.0))
        # ⛔⛔ LA TANGENTE S'INSCRIT DANS `G.courbes`, ET CE N'EST PAS UN ORNEMENT.
        # `g_tangente()` rend une `Line` et ne l'inscrit NULLE PART : `g_effacer(G)`
        # ne connaît que `G.ax`, `G.etiq`, `G.courbes` et `G.etiquettes`. Posée ici et
        # pas inscrite, elle SURVIVAIT à l'effacement de `04b-reponse` et barrait en
        # diagonale la ligne rouge « A : la puissance est bonne, le 5 manque ».
        # ⭐ Mesuré le 01/12 en regardant l'image : aucun des cinq contrôles ni aucune
        # des 14 familles du dry run ne le voyait — un trait qui traverse un texte
        # n'est ni un BORD, ni un RECOUVREMENT (qui ne compare que des blocs de
        # TEXTE), ni un HORS-CADRE.
        # ⛔ Et le remède passe par le REGISTRE du socle, pas par un `FadeOut` ajouté
        # dans `reponse_1` : « un contournement par épisode est un contournement qu'un
        # épisode oubliera » (docstring de `g_effacer`).
        tg = self.g_tangente(G, 1.0, demi=0.95)
        G.courbes = list(getattr(G, "courbes", [])) + [tg]
        self.add(G.ax, G.etiq, G.cf, tg)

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
        # l'écran de question a posé. Sans cet effacement, les trois blocs de la
        # réponse s'écriraient PAR-DESSUS les axes et la courbe — c'est le défaut que
        # la série du logarithme a payé à sa planche de E1. ⭐ Et `FadeOut(G)` ne
        # suffirait pas : `graphe()` rend un VGroup(ax, etiq) dont la courbe et les
        # étiquettes sont des ATTRIBUTS, pas des enfants.
        self.play(*self.g_effacer(G), run_time=0.3)
        self.au_mot("il baisse de 1")
        ch = self.gauche(self.lettres(self.t("5 descend,  4 reste", 42, VERT_OK)),
                         1.4, xmax=5.6)
        self.play(FadeIn(ch, scale=1.15))
        g = self.gauche(self.lettres(self.t("(x⁵)′ = 5x⁴", 52, VERT_OK)), 0.3,
                        xmax=5.2)
        self.play(FadeIn(g, scale=1.2))
        self.au_mot("elle oublie le coefficient")
        a = self.gauche(self.t("A : la puissance est bonne, le 5 manque", 28,
                               ROUGE_ERREUR, larg=6.1), -1.0, xmax=6.2)
        self.play(FadeIn(a))
        self.au_fin("5 fois 2 puissance 6 fait 320")
        m = self.gauche(self.pile([self.t("en x = 2 :  5 × 2⁴ = 80", 30, ROUGE_ERREUR),
                                   self.t("mais  5 × 2⁶ = 320", 30, ROUGE_ERREUR)], 0),
                        -2.0, xmax=6.2)
        self.lettres(m)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La réponse à Maé", 40)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ FENÊTRE ÉLARGIE, ET C'EST NÉCESSAIRE : la tangente de la 3ᵉ seconde se
        # pose au point (3 ; 9), hors de la fenêtre de `01-situation` qui s'arrête à
        # 5,2. ⭐ Le garde `HORS-FENETRE` du socle le dirait, mais il vaut mieux
        # l'éviter que l'entendre.
        G = self.piste(yr=(-1.0, 10.4), grad_y=(4, 9), xr=(-0.3, 3.4))
        self.add(G.ax, G.etiq, G.cf)

        self.au_mot("c'est-à-dire 2 t")
        b1 = self.pile([self.t("d(t) = t²", 34, BLEU_CALCUL),
                        self.t("d ′(t) = 2t", 34, ORANGE_RETENUE)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("cela fait 2 mètres par seconde")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.0)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, VERT_OK), scale=2), run_time=0.3)
        b2 = self.sous(self.t("à 1 s :  2 m/s", 30, VERT_OK), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("soit 21,6 kilomètres par heure")
        self.play(Create(self.pointilles(G.ax, 3.0, 9.0, color=GREY_B)), run_time=0.5)
        self.play(Create(self.g_tangente(G, 3.0, demi=0.9)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 3.0, 9.0, VERT_OK), scale=2), run_time=0.3)
        self.play(FadeIn(self.g_valeur_axe(G, "x", 3.0, "3", ORANGE_RETENUE)),
                  run_time=0.3)
        b3 = self.sous(self.pile([self.t("à 3 s :  6 m/s", 30, VERT_OK),
                                  self.t("soit 21,6 km/h", 28, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("Le scooter accélère")
        b4 = self.sous(self.pile([self.t("la vitesse double", 26, JAUNE_TITRE),
                                  self.t("quand le temps double", 26, JAUNE_TITRE)], 0),
                       b3, buff=0.26)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        # la courbe de 1/x : elle descend partout, donc sa pente est négative partout.
        # ⚠️ Le tracé démarre à 0,38 et pas à 0 : 1/x explose en 0, et le garde
        # `HORS-FENETRE` crierait — à juste titre.
        G = self.graphe(INV, (-0.3, 3.4, 1), (-0.4, 3.2, 1), fp=lambda x: -1.0 / (x * x),
                        centre=(-3.8, 0.0), w=5.0, h=4.0, grad_x=(1, 2, 3), grad_y=(1, 2),
                        trace=(0.38, 3.2))
        self.add(G.ax, G.etiq)
        self.play(Create(G.cf), run_time=0.7)
        self.play(FadeIn(self.g_etiq_courbe(G, "1/x", x=2.4)), run_time=0.3)

        self.au_fin("c'est moins 1 sur x au carré")
        b1 = self.pile([self.t("(1/x)′ = −1/x²", 34, VERT_OK),
                        self.t("et pas  1/x²", 30, ROUGE_ERREUR)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("la tangente ambre a pour pente moins 1")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.0)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 1.0, 1.0, ORANGE_RETENUE), scale=2), run_time=0.3)
        b2 = self.sous(self.pile([self.t("la courbe DESCEND,", 26, ORANGE_RETENUE),
                                  self.t("donc la pente est < 0", 26,
                                         ORANGE_RETENUE)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("a pour dérivée 0, et pas 2")
        self.play(Create(self.g_frontiere(G, "y", 2.0, color=GREY_A, sw=4)),
                  run_time=0.5)
        b3 = self.sous(self.pile([self.t("f(x) = 2  →  f ′(x) = 0", 28, VERT_OK),
                                  self.t("une horizontale", 26),
                                  self.t("ne monte pas", 26)], 0), b2, buff=0.26)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ LA COURBE EST LÀ, SA TANGENTE N'Y EST PAS, ET C'EST UN ARBITRAGE PESÉ.
        # Les trois cartes portent trois pentes différentes en x = 1 : un demi
        # (la bonne), 2, et 1. Une tangente tracée en 1 les trierait à l'œil —
        # l'écran donnerait sa propre réponse, ce que la série TVI a payé une fois.
        # ⚠️ La courbe seule, elle, ne réfute rien : elle monte, et les trois pentes
        # proposées sont positives. Aucune carte n'est réfutable.
        G = self.graphe(RAC, (-0.3, 4.3, 1), (-0.5, 2.6, 1),
                        fp=lambda x: 0.5 / np.sqrt(max(x, 1e-9)),
                        centre=(-4.4, 0.0), w=3.9, h=3.0, grad_x=(1, 4), grad_y=(1, 2),
                        trace=(0.0, 4.0))
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_etiq_courbe(G, "√x", x=3.3)), run_time=0.3)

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
        # ⭐ LA TANGENTE ARRIVE MAINTENANT : à l'écran de question elle aurait trié
        # les cartes, ici elle PROUVE. C'est la leçon de la série TVI — montrer la
        # méthode, pas le résultat, et seulement quand le résultat est dit.
        # ⛔⛔ ET C'EST POUR ÇA QUE LA FIGURE DOIT D'ABORD DESCENDRE. Cet écran est le
        # seul de l'épisode qui GARDE le graphe de sa question (ailleurs on fait
        # `g_effacer`) : la figure occupe donc le centre de la colonne de gauche,
        # y ∈ [−1,5 ; +1,5], exactement là où les quatre blocs s'écrivaient. Mesuré
        # le 01/12 en regardant l'image : « (√x)′ = 1/(2√x) » était posé SUR la
        # courbe, sur l'étiquette d'axe « 2 » et sur le label « √x », et la ligne
        # « en x = 1 : … » traversait les graduations.
        # ⛔ Aucun des cinq contrôles ni aucune des 14 familles du dry run ne le
        # voyait : `RECOUVREMENT` ne compare que des blocs de TEXTE entre eux, pas un
        # texte et une figure. Et la planche de contact ne le montrait pas non plus,
        # parce qu'un écran de question n'est jamais effacé avant sa réponse : les
        # deux sont vus comme un seul et c'est la réponse qu'elle garde.
        # ⭐ Le déplacement passe par le REGISTRE du socle (`G.courbes`,
        # `G.etiquettes`), donc rien ne reste en arrière — et `c2p` suit les axes,
        # donc la tangente et le triangle tracés APRÈS tombent justes.
        fig = VGroup(G.ax, G.etiq, *getattr(G, "courbes", []),
                     *getattr(G, "etiquettes", []))
        self.play(fig.animate.scale(0.78).move_to(P(-4.55, -1.45)), run_time=0.4)

        self.au_mot("c'est x puissance un demi")
        g1 = self.gauche(self.lettres(self.t("√x = x^(1/2)", 40, BLEU_CALCUL)), 2.55,
                         xmax=1.9)
        self.play(FadeIn(g1))
        self.au_fin("c'est bien 1 sur 2 racine de x")
        g2 = self.gauche(self.lettres(self.t("(√x)′ = 1/(2√x)", 46, VERT_OK)), 1.6,
                         xmax=1.9)
        self.play(FadeIn(g2, scale=1.15))

        self.au_fin("la tangente a pour pente un demi")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.2)), run_time=0.6)
        self.play(FadeIn(self.g_triangle_pente(G, 1.0, 1.0, texte_dy="+0,5", fs=20)),
                  run_time=0.5)
        # ⚠️ Ces deux-là passent à DROITE de la figure, qui s'arrête à −3,0 après
        # réduction. `gauche` prend un `x0` justement pour ça : la colonne se borne
        # des DEUX côtés, et on ne compte pas sur la chance.
        g3 = self.gauche(self.t("en x = 1 :  +1 à droite,  +0,5 en haut", 26, VERT_OK,
                                larg=4.6), -0.85, xmax=2.0, x0=-2.7)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.au_mot("deux fois trop raide")
        g4 = self.gauche(self.pile([self.t("B confond f et f ′", 26, ROUGE_ERREUR),
                                    self.t("C oublie le 2 : pente 1", 26,
                                           ROUGE_ERREUR)], 0), -2.1, xmax=2.0,
                         x0=-2.7)
        self.lettres(g4)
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
        lignes = [("f ′(a) = pente de la tangente en a",
                   "la pente de la tangente au point d'abscisse a"),
                  ("(xⁿ)′ = n xⁿ⁻¹",
                   "La dérivée de x puissance n est n x puissance n moins 1"),
                  ("(1/x)′ = −1/x²     et     (√x)′ = 1/(2√x)",
                   "celle de racine de x est 1 sur 2 racine de x"),
                  ("(eˣ)′ = eˣ     et     (ln x)′ = 1/x",
                   "celle de logarithme de x est 1 sur x"),
                  ("(k)′ = 0     et     (k u)′ = k u′",
                   "la dérivée de k fois u est k fois u prime")]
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
        self.au_mot("tout le jeu de clés")
        s = self.t("deux fonctions, et tout le jeu de clés", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("moins 5 x plus 2")
        q1 = self.lettres(self.t("f(x) = 3x⁴ − 5x + 2", 46, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_fin("plus logarithme de x")
        q2 = self.lettres(self.t("g(x) = 2eˣ + ln x", 46, VIOLET_ACCENT))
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

        self.au_fin("la dérivée de 2 est nulle")
        g1 = self.gauche(self.pile([self.t("3x⁴  →  12x³", 30, BLEU_CALCUL),
                                    self.t("−5x  →  −5", 30, BLEU_CALCUL),
                                    self.t("+2  →  0", 30, BLEU_CALCUL)], 1.9), 1.9,
                         xmax=5.4)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("f prime de x égale 12 x au cube moins 5")
        r1 = self.gauche(self.lettres(self.t("f ′(x) = 12x³ − 5", 40, VERT_OK)), 0.2,
                         xmax=5.8)
        self.play(FadeIn(r1, scale=1.15))

        self.au_fin("la dérivée de logarithme de x est 1 sur x")
        g2 = self.pile([self.t("2eˣ  →  2eˣ", 30, VIOLET_ACCENT),
                        self.t("ln x  →  1/x", 30, VIOLET_ACCENT)], 1.9)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("plus 1 sur x")
        r2 = self.sous(self.lettres(self.t("g ′(x) = 2eˣ + 1/x", 36, VERT_OK)), g2,
                       buff=0.34)
        self.play(FadeIn(r2, scale=1.15))

        self.au_mot("une constante ne change jamais la pente")
        b3 = self.gauche(self.t("le terme constant disparaît : il ne change pas la pente",
                                26, JAUNE_TITRE, larg=11.2), -2.2, xmax=6.2)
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
            "f ′(a) est la pente de la tangente : +1 à droite, combien en haut ?",
            "La sécante devient la tangente quand les deux points se rapprochent",
            "Les formules donnent cette pente sans aucun dessin",
            "(1/x)′ = −1/x² : le signe moins dit que la courbe descend",
            "Et la dérivée d'une constante est nulle",
        ])
        self.page_abonnement()
