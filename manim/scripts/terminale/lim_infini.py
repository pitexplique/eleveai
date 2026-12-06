# lim_infini.py
# EleveAI — Maths Tle spé — paysage « La sonde s'éloigne : son signal arrive-t-il
# encore ? » (16:9), ceinture VERTE. Micro du coach : limite_fonction_infini (notion
# limite_fonction). Épisode 3 sur 6 de la série « LIMITES DE FONCTIONS ».
# Centre : espace (liste fermée lib/videos/centres-interet.ts).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et l'accroche « très loin, un seul terme commande » ;
#   · 01-situation  : la sonde, le signal S(d) = 100/d², et la question ;
#   · 02-idee       : LE MARCHEUR sur 100/d² (→ 0), puis le geste qui règle tout —
#                     (2x + 1)/x s'écrit 2 + 1/x, donc → 2 ;
#   · 03-theoreme   : la méthode du TERME DE PLUS HAUT DEGRÉ (trois cas), et les deux
#                     CROISSANCES COMPARÉES (eˣ/x → +∞, ln x/x → 0) ;
#   · 04/04b        : question-pause n° 1 (lim (3x² − x)/(x² + 1) en +∞ → réponse B) ;
#   · 05-appliquer  : (5x + 2)/(x² − 1) en +∞ — le bas gagne, et le couloir y = 0 ;
#   · 06-piege      : ⛔ (x² + 1)/(x + 1) en +∞ vaut +∞, pas 1 : les degrés DIFFÈRENT ;
#   · 07/07b        : question-pause n° 2 (lim (2x + 3)/(x − 4) en −∞ → réponse C) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — (x² − 4x)/(2x² + 1) en −∞, et eˣ/x² en +∞ ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/lim_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici — et ce socle est GELÉ.
# ⚠️ Bonne réponse : 04 → B, 07 → C (§ 4.5 de REPRISE-limites-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# ⚠️⚠️ CE QUE LES DEUX ÉCRANS DE QUESTION MONTRENT, ARBITRÉ UN PAR UN — et dans les
#   deux cas la règle est la même : ⛔ ON NE TRACE JAMAIS LA COURBE DE LA FONCTION
#   INTERROGÉE. Une courbe qui s'aplatit sur un niveau DONNE sa limite à l'œil, et les
#   trois cartes se trieraient sans rien savoir (leçon de la série TVI, payée une
#   fois) :
#   · `04-question` montre la courbe de (2x + 1)/x — l'exemple de `02-idee`, AVEC son
#     couloir sur y = 2. C'est un RAPPEL du geste sur une AUTRE fonction : il ne
#     réfute ni A (+∞) ni C (0) pour la fonction interrogée, et il n'en nomme même pas
#     le degré ;
#   · `07-question` ne montre AUCUNE courbe. La difficulté y est entièrement le SIGNE
#     (« en −∞, le rapport change-t-il de signe ? »), et la colonne de gauche ne porte
#     donc que les deux DEGRÉS — la donnée, pas le verdict.
#
# ⛔⛔ LA RÈGLE QUE LES DEUX `reponse_*` APPLIQUENT : une `question_*()` REND ses
#   objets, et la réponse les EFFACE avant de tracer. Les blocs de réponse se bornent
#   sur `XMAX_G`, lu sur le `xl` de `q_tete`, jamais sur un nombre recopié.
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh e3

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans import ROUGE_LIM, CompteARebours, EcransLim, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-limites.py`.
# ⛔⛔ TROIS cartes, jamais quatre : `zip("ABC", choix)` TRONQUE EN SILENCE.
# ⚠️ L'ÉNONCÉ TIENT SUR DEUX LIGNES ICI, ET LES TROIS CARTES SUR UNE SEULE CHACUNE :
# c'est une place mesurée. « La limite de (3x² − x)/(x² + 1) en +∞ vaut : » fait 43
# caractères, donc 23 px sur une ligne bornée à 6,0 — et avec deux lignes d'énoncé,
# trois cartes à deux lignes feraient descendre « Mets pause » sous −2,15, c'est-à-dire
# sur la tête de Ti-Margo. ⛔ Rien n'est raccourci : le `print` en minuscules de chaque
# écran de question MESURE la cote à chaque rendu.
Q04 = (["La limite de (3x² − x)/(x² + 1)", "en +∞ vaut :"],
       [("+∞",), ("3",), ("0",)],
       {"fs_enonce": 32, "largeur": 6.0, "xl": 0.6}, "B")

Q07 = (["La limite de (2x + 3)/(x − 4)", "en −∞ vaut :"],
       [("−∞",), ("−2",), ("2",)],
       {"fs_enonce": 32, "largeur": 6.0, "xl": 0.6}, "C")

# ⚠️ La colonne des cartes commence à `xl = 0.6` : un bloc de la colonne de GAUCHE
# s'arrête donc avant. ⛔ Ce n'est pas une marge devinée, c'est le `xl` ci-dessus.
XMAX_G = 0.3

SIGNAL = lambda d: 100.0 / (float(d) * float(d))
DEUX_PLUS = lambda x: 2.0 + 1.0 / float(x)
BAS_GAGNE = lambda x: (5.0 * float(x) + 2.0) / (float(x) * float(x) - 1.0)
HAUT_GAGNE = lambda x: (float(x) * float(x) + 1.0) / (float(x) + 1.0)


class LimInfini(EcransLim):
    nom_voix = "terminale-lim-infini"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_infini_marques.json"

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
        # deux questions-pauses (3 et 2, § 4.3).
        self.au_mot("Très loin, un seul terme commande")
        h = self.t("très loin, un seul terme commande", 40, ORANGE_RETENUE,
                   larg=11.4)
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_fin("son signal arrive-t-il encore")
        b = self.t("son signal arrive-t-il encore ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def antenne(self, grad_x=(4, 8), grad_y=(50,)):
        """Le repère du signal reçu : S(d) = 100/d², d en milliards de kilomètres.

        ⚠️ LA FENÊTRE COMMENCE À d = −1,2 ET LE REPÈRE EST DÉCALÉ À DROITE, et les
        deux chiffres sont mesurés, pas choisis : la lecture en ordonnée du marcheur se
        pose à GAUCHE de l'axe des ordonnées, et « 100 » y fait 0,55 de large. Avec
        l'axe collé au bord du repère, elle sortait de la marge utile (6,68) — un SVG
        coupe ce qui dépasse sans un mot, et seul `BORDS=1` l'aurait dit.
        ⚠️ Le tracé démarre à d = 1 : 100/d² explose en 0, et le garde `HORS-FENETRE`
        du socle crierait, à juste titre."""
        return self.graphe(SIGNAL, (-1.2, 11.0, 2), (-8.0, 110.0, 50),
                           centre=(-3.4, 0.0), w=5.0, h=3.9,
                           grad_x=grad_x, grad_y=grad_y, trace=(1.0, 11.0))

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La sonde et son antenne", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.antenne()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        dist = self.t("d : milliards de km", 24).next_to(G.ax.c2p(6.5, -8.0), DOWN,
                                                         buff=0.26)
        recu = self.t("signal reçu", 24, BLEU_CALCUL)
        recu.next_to(G.ax.c2p(0, 106.0), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(dist)), FadeIn(self.sans_audit(recu)))

        self.au_fin("100 divisé par d au carré")
        b1 = self.pile([self.t("S(d) = 100/d²", 34, JAUNE_TITRE)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("Voici la courbe, en bleu")
        self.play(Create(G.cf), run_time=0.9)
        self.play(FadeIn(self.g_etiq_courbe(G, "S(d)", x=6.5, fs=24)), run_time=0.3)

        self.au_fin("elle reçoit 100")
        self.play(FadeIn(self.g_pt(G, 1.0, 100.0, BLEU_CALCUL), scale=2),
                  run_time=0.3)
        b2 = self.sous(self.pile([self.t("à 1 :  100", 30)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("quatre fois moins pour deux fois plus loin")
        self.play(FadeIn(self.g_pt(G, 2.0, 25.0, BLEU_CALCUL), scale=2), run_time=0.3)
        b3 = self.sous(self.pile([self.t("à 2 :  25", 30),
                                  self.t("2 fois plus loin,", 26, ORANGE_RETENUE),
                                  self.t("4 fois moins", 26, ORANGE_RETENUE)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("le signal finit-il par disparaître")
        b4 = self.sous(self.pile([self.t("et très loin ?", 30, JAUNE_TITRE)], 0), b3,
                       buff=0.28)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le geste qui règle tout", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ PAS DE GRADUATION SUR LES VALEURS QUE LE MARCHEUR VA LIRE (1, 2, 5, 10 en
        # abscisse ; 100, 25, 4, 1 en ordonnée) : une graduation posée au même endroit
        # que la lecture la pousserait d'un cran pour rien (`PLACE 2/4`).
        G = self.antenne(grad_x=(8,), grad_y=(50,))
        self.add(G.ax, G.etiq, G.cf)
        self.add(self.g_etiq_courbe(G, "100/d²", x=6.8, fs=24))

        # ⭐⭐ LE GESTE DE LA SÉRIE. ⛔ On ajoute l'objet RENDU (`M`), pas ses morceaux.
        self.au_fin("À 1 milliard de kilomètres, 100")
        M = self.g_marcheur(G, [1.0, 2.0, 5.0, 10.0])
        self.play(FadeIn(M), run_time=0.5)
        self.au_fin("À 2 milliards, 25")
        self.play(*M.vers(2.0))
        self.au_fin("À 5 milliards, 4")
        self.play(*M.vers(5.0))
        self.au_fin("À 10 milliards, 1")
        self.play(*M.vers(10.0))

        self.au_fin("il se dirige vers 0")
        b1 = self.pile([self.t("100/d²  →  0", 32, VERT_OK)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("la table ne conclut pas")
        b2 = self.sous(self.pile([self.t("(2x + 1)/x  en +∞", 30, BLEU_CALCUL),
                                  self.t("forme  ∞/∞", 30, ROUGE_LIM)], 0), b1,
                       buff=0.34)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("c'est 2 plus un sur x")
        b3 = self.sous(self.pile([self.t("mais c'est aussi", 26, GREY_A),
                                  self.t("2 + 1/x", 34, JAUNE_TITRE)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("donc le quotient tend vers 2")
        b4 = self.sous(self.pile([self.t("2 + 0 = 2", 34, VERT_OK)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La règle des degrés", 42)
        self.play(Write(titre), run_time=0.5)

        # ⛔ PAS DE FIGURE ICI, ET C'EST MESURÉ : cet écran porte la règle en trois cas
        # PLUS les deux croissances comparées, soit six lignes larges. Dans la colonne
        # de droite (4,4 de large) elles tombent sous 18 px, illisibles sur un
        # téléphone — et un bloc rapetissé ne se voit nulle part ailleurs qu'à l'image.
        # ⭐ La figure a servi à `02-idee` : la règle n'est qu'un raccourci pour le
        # geste qu'on vient de voir.
        self.au_fin("qui commande")
        tete = self.lettres(self.t("très loin, le terme de plus haut degré COMMANDE",
                                   34, JAUNE_TITRE, larg=11.4))
        self.play(FadeIn(tete.move_to(P(-0.4, 2.45))))

        lignes = [("degré du haut  >  degré du bas     →     ±∞",
                   "le quotient part vers l'infini"),
                  ("degrés ÉGAUX     →     rapport des coefficients",
                   "des termes de plus haut degré"),
                  ("degré du haut  <  degré du bas     →     0",
                   "le quotient tend vers 0")]
        bloc = VGroup(*[self.t(s, 32, BLEU_CALCUL, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.75))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        cc = self.t("les croissances comparées, par cœur :", 28, GREY_A)
        self.play(FadeIn(cc.move_to(P(-0.4, -1.35))), run_time=0.3)
        croiss = [("eˣ/x     →     +∞          l'exponentielle gagne",
                   "L'exponentielle écrase n'importe quelle puissance de x"),
                  ("ln x/x     →     0          le logarithme perd",
                   "perd contre n'importe quelle puissance de x")]
        bloc2 = VGroup(*[self.t(s, 30, VERT_OK, larg=11.0) for s, _ in croiss])
        bloc2.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, -2.15))
        self.lettres(bloc2)
        for l, (_, mot) in zip(bloc2, croiss):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT, et ici elle porte un
        # RAPPEL sur une AUTRE fonction : (2x + 1)/x, l'exemple de `02-idee`, avec son
        # couloir sur y = 2. ⛔ Tracer la courbe de la fonction INTERROGÉE l'aurait vue
        # s'aplatir sur 3, c'est-à-dire la réponse — et les cartes A (+∞) et C (0)
        # seraient tombées à l'œil. ⭐ Le rappel montre le GESTE sans nommer le degré
        # de la question : il ne réfute aucune carte.
        G = self.graphe(DEUX_PLUS, (-0.5, 8.0, 2), (-0.5, 6.0, 2),
                        centre=(-4.3, 0.1), w=3.6, h=3.0,
                        grad_x=(2, 6), grad_y=(1, 4), trace=(0.35, 8.0))
        self.add(G.ax, G.etiq, G.cf)
        # ⛔⛔ COULOIR-VIDE corrige le 06/12 : avec demi = 0,25 la bande partait de
        # x = 3, ou DEUX_PLUS(3) = 2,333 — a 0,333 de L = 2, donc DEHORS. La figure
        # affirmait le contraire de ce qu'elle montrait. ⭐ C'est la TOLERANCE qui
        # s'adapte, pas le « moment » : la courbe n'entre dans une bande de 0,25 qu'a
        # x = 4, et partir de la n'aurait laisse qu'une bande de 41 % de la largeur.
        # ⛔ C'est exactement le piege paye sur `e6 07b` : vrai et illisible.
        # ⭐ Mesure : demi = 0,40 -> ecart 0,333 < 0,40 (marge 0,067), bande x = 3 a 8
        #   soit 59 % de la largeur, epaisseur 2 x 0,40 / 6,5 x 3,0 = 0,369 u ≈ 50 px.
        #   ⚠️ L ± demi = 1,6 et 2,4, dans yr = (-0.5 ; 6.0) : HORS-FENETRE reste muet.
        # ⭐ `g_couloir` n'ecrit AUCUN nombre a l'ecran et la voix n'enonce pas la
        #   tolerance (verifie dans terminale-lim-infini.json) : rien de dit ne bouge.
        self.play(FadeIn(self.g_couloir(G, 2.0, 0.40, depuis=3.0)), run_time=0.4)
        self.play(FadeIn(self.g_etiq_courbe(G, "(2x + 1)/x", x=4.4, fs=22)),
                  FadeIn(self.g_valeur_axe(G, "y", 2.0, "2", ORANGE_RETENUE)),
                  run_time=0.3)
        rap = self.gauche(self.t("le rappel de tout à l'heure", 24, GREY_A), -2.2,
                          xmax=XMAX_G)
        self.play(FadeIn(self.sans_audit(rap)), run_time=0.3)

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
        # majuscules serait une famille non déclarée dans `dry-limites.sh`. C'est le
        # seul instrument qui regarde si le bas de « Mets pause » reste au-dessus de
        # −2,15 — ni BORDS ni RECOUVREMENT ne le voient.
        print(f"  mesure e3-04 : bas des cartes = "
              f"{min(float(c.get_bottom()[1]) for c in cartes):.2f}, bas de "
              f"pause = {float(pause.get_bottom()[1]):.2f} (limite -2.15)",
              flush=True)
        self.q_pause(pause, rebours, "04", t0, "B")
        # ⛔⛔ `rap` EST RENDU LUI AUSSI : il n'est pas sur le repère, donc
        # `g_effacer(G)` ne le connaît pas, et sans ce retour il resterait affiché
        # par-dessus la réponse sans qu'aucune famille du dry run le voie.
        return cartes, pause, rebours, (G, rap)

    def reponse_1(self, cartes, pause, rebours, objets):
        G, rap = objets
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : sans cet effacement, les
        # blocs s'écriraient PAR-DESSUS les axes, la courbe et le couloir ambre.
        self.play(*self.g_effacer(G), FadeOut(rap), run_time=0.3)
        self.au_fin("2 en haut et 2 en bas")
        g = self.gauche(self.pile([self.t("degrés ÉGAUX :", 30, JAUNE_TITRE),
                                   self.t("2 en haut, 2 en bas", 32, BLEU_CALCUL)],
                                  0), 2.25, xmax=XMAX_G)
        self.lettres(g)
        self.play(FadeIn(g))
        self.au_fin("3 divisé par 1, soit 3")
        r = self.gauche(self.t("3/1 = 3", 48, VERT_OK), 0.85, xmax=XMAX_G)
        self.lettres(r)
        self.play(FadeIn(r, scale=1.15))
        self.au_fin("sur 1 plus un sur x au carré")
        v = self.gauche(self.pile([self.t("ou en sortant x² :", 26, GREY_A),
                                   self.t("(3 − 1/x)/(1 + 1/x²)", 30, BLEU_CALCUL)],
                                  0), -0.6, xmax=XMAX_G)
        self.lettres(v)
        self.play(FadeIn(v))
        self.au_mot("on n'en regarde jamais un seul")
        m = self.gauche(self.t("on compare les DEUX degrés", 30, ROUGE_LIM,
                               larg=6.4), -2.0, xmax=XMAX_G)
        self.lettres(m)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Quand le bas gagne", 40)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ Le tracé démarre à 1,9 : (x² − 1) s'annule en 1, et la courbe y explose —
        # le garde `HORS-FENETRE` du socle crierait, à juste titre.
        # ⚠️ L'ordonnée n'est graduée qu'en 2 : le marcheur lit 4 en premier, et une
        # graduation « 4 » l'aurait poussée d'un cran pour rien.
        G = self.graphe(BAS_GAGNE, (-1.0, 21.0, 5), (-1.0, 5.0, 2),
                        centre=(-3.25, 0.0), w=5.0, h=3.9,
                        grad_x=(10,), grad_y=(2,), trace=(1.9, 21.0))
        self.add(G.ax, G.etiq)

        self.au_fin("sur x au carré moins 1")
        b1 = self.pile([self.t("(5x + 2)/(x² − 1)", 32, JAUNE_TITRE)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.play(Create(G.cf), run_time=0.8)

        self.au_fin("En haut, le degré est 1")
        b2 = self.sous(self.pile([self.t("haut :  degré 1", 30, BLEU_CALCUL)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("le bas est plus fort")
        b3 = self.sous(self.pile([self.t("bas :  degré 2", 30, VIOLET_ACCENT),
                                  self.t("le bas est plus FORT", 26,
                                         VIOLET_ACCENT)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("le quotient tend vers 0")
        b4 = self.sous(self.pile([self.t("donc  →  0", 34, VERT_OK)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))

        self.au_fin("la fonction vaut 4")
        M = self.g_marcheur(G, [2.0, 6.0, 20.0])
        self.play(FadeIn(M), run_time=0.5)
        self.au_fin("elle vaut à peine 0,914")
        self.play(*M.vers(6.0))
        self.au_fin("En 20, 0,256")
        self.play(*M.vers(20.0))

        # ⭐⭐ LE COULOIR AMBRE sur y = 0, dessiné SEULEMENT à partir de x = 10 : c'est
        # ce qui fait voir « à partir d'un moment, elle ne le quitte plus ».
        self.au_mot("Elle entre dans la bande ambre")
        # ⛔⛔ COULOIR-VIDE corrige le 06/12 : BAS_GAGNE(10) = 52/99 = 0,525, a 0,525
        # de L = 0, donc DEHORS d'une bande de 0,3 — alors que la voix dit « elle
        # entre dans la bande ambre et elle n'en sort plus ».
        # ⭐⭐ ET ICI DEPLACER `depuis` AURAIT ETE LE PIRE DES DEUX : la courbe n'entre
        # dans une bande de 0,3 qu'a x = 17,1 (racine de 0,3x² − 5x − 2,3), ce qui
        # laisse 3,9 unites sur 22, soit 17 % de la largeur — une bande invisible, et
        # commencant APRES le dernier pas du marcheur (x = 20). La voix serait restee
        # vraie et l'image illisible : le piege de `e6 07b`, en pire.
        # ⭐ Mesure : demi = 0,60 -> ecart 0,525 < 0,60 (marge 0,075), bande x = 10 a 21
        #   soit 50 % de la largeur, epaisseur 2 x 0,60 / 6,0 x 3,9 = 0,78 u ≈ 105 px.
        #   ⚠️ L ± demi = ±0,6, dans yr = (-1.0 ; 5.0) : HORS-FENETRE reste muet.
        # ⭐ Les trois nombres DITS restent vrais : f(2) = 4, f(6) = 0,914, f(20) = 0,256.
        self.play(FadeIn(self.g_couloir(G, 0.0, 0.60, depuis=10.0)), run_time=0.5)
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège : les degrés", 42, ROUGE_LIM)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ LE REPÈRE EST DÉCALÉ À DROITE ET RÉTRÉCI, et c'est mesuré : le marcheur
        # lit « 9,182 » en ordonnée, soit 0,95 de large à GAUCHE de l'axe. Avec le
        # cadrage des autres écrans, cette lecture sortait de la marge utile (6,68) —
        # un SVG coupe ce qui dépasse sans un mot.
        G = self.graphe(HAUT_GAGNE, (-0.5, 11.0, 2), (-1.0, 11.0, 5),
                        centre=(-3.2, 0.0), w=4.6, h=3.9,
                        grad_x=(5,), grad_y=(5,), trace=(0.0, 11.0))
        self.add(G.ax, G.etiq)
        self.play(Create(G.cf), run_time=0.8)
        self.add(self.g_etiq_courbe(G, "(x² + 1)/(x + 1)", x=7.0, fs=22))

        self.au_fin("la limite vaut 1")
        b1 = self.pile([self.t("« les coefficients", 28, ROUGE_LIM),
                        self.t("font 1 sur 1 » ?", 28, ROUGE_LIM)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("tant que les degrés ne sont pas égaux")
        b2 = self.sous(self.pile([self.t("NON : les degrés", 28, JAUNE_TITRE),
                                  self.t("DIFFÈRENT", 30, JAUNE_TITRE)], 0), b1)
        self.play(FadeIn(b2))

        self.au_fin("donc le haut est plus fort")
        b3 = self.sous(self.pile([self.t("haut :  degré 2", 28, BLEU_CALCUL),
                                  self.t("bas :  degré 1", 28, VIOLET_ACCENT)], 0),
                       b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("en 1 la fonction vaut 1")
        M = self.g_marcheur(G, [1.0, 3.0, 10.0])
        self.play(FadeIn(M), run_time=0.5)
        self.au_fin("en 3 elle vaut 2,5")
        self.play(*M.vers(3.0))
        self.au_fin("elle dépasse déjà 9")
        self.play(*M.vers(10.0))

        self.au_fin("la limite est plus l'infini")
        b4 = self.sous(self.pile([self.t("→  +∞", 34, VERT_OK),
                                  self.t("et pas 1", 28, VERT_OK)], 0), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ AUCUNE COURBE ICI, ET C'EST UN ARBITRAGE PESÉ. Toute la difficulté de
        # cette question est le SIGNE (« en −∞, le rapport change-t-il ? »), et une
        # courbe tracée sur la branche de gauche montrerait d'un coup d'œil qu'elle
        # monte vers 2 : l'écran donnerait sa réponse. La colonne de gauche ne porte
        # donc que les deux DEGRÉS — la donnée, et elle ne réfute aucune des trois
        # cartes (−∞ · −2 · 2).
        don = self.gauche(self.pile([self.t("ce que tu vois :", 28, GREY_A),
                                     self.t("haut :  2x + 3", 34, BLEU_CALCUL),
                                     self.t("bas :  x − 4", 34, VIOLET_ACCENT)], 0),
                          1.5, xmax=XMAX_G)
        self.lettres(don)
        self.play(FadeIn(don), run_time=0.5)
        forme = self.gauche(self.pile([self.t("les deux de degré 1", 26, GREY_A),
                                       self.t("mais x → −∞", 40, ORANGE_RETENUE)], 0),
                            -1.2, xmax=XMAX_G)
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
        print(f"  mesure e3-07 : bas des cartes = "
              f"{min(float(c.get_bottom()[1]) for c in cartes):.2f}, bas de "
              f"pause = {float(pause.get_bottom()[1]):.2f} (limite -2.15)",
              flush=True)
        self.q_pause(pause, rebours, "07", t0, "C")
        # ⛔⛔ LES DEUX BLOCS DE DONNÉES SONT RENDUS : aucun `g_effacer` ne les connaît.
        return cartes, pause, rebours, (don, forme)

    def reponse_2(self, cartes, pause, rebours, objets):
        don, forme = objets
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.play(FadeOut(don), FadeOut(forme), run_time=0.3)
        self.au_fin("2 divisé par 1, soit 2")
        g = self.gauche(self.pile([self.t("mêmes degrés :", 28, JAUNE_TITRE),
                                   self.t("2/1 = 2", 46, VERT_OK)], 0), 2.25,
                        xmax=XMAX_G)
        self.lettres(g)
        self.play(FadeIn(g, scale=1.1))
        self.au_fin("le côté ne change rien du tout")
        r = self.gauche(self.t("le côté ne change RIEN", 32, VERT_OK, larg=6.4),
                        0.75, xmax=XMAX_G)
        self.play(FadeIn(r))
        self.au_fin("environ 1,99")
        v = self.gauche(self.pile([self.t("en −10 :  ≈ 1,21", 28, BLEU_CALCUL),
                                   self.t("en −100 :  ≈ 1,89", 28, BLEU_CALCUL),
                                   self.t("en −1 000 :  ≈ 1,99", 28, BLEU_CALCUL)],
                                  0), -0.75, xmax=XMAX_G)
        self.lettres(v)
        self.play(FadeIn(v))
        self.au_mot("les deux signes moins se simplifient")
        m = self.gauche(self.t("les deux « − » se simplifient", 30, ROUGE_LIM,
                               larg=6.4), -2.0, xmax=XMAX_G)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        lignes = [("très loin, c'est le terme de plus haut degré qui commande",
                   "de plus haut degré qui commande"),
                  ("degré du haut  >  degré du bas     →     ±∞",
                   "le quotient part vers l'infini"),
                  # ⭐ COUPEE EN DEUX LIGNES le 06/12, aucun mot retire. Relue A
                  # L'IMAGE : a 0,84 cette ligne etait VISIBLEMENT plus petite que
                  # ses quatre soeurs, et c'est la REGLE de l'episode — la plus
                  # importante des cinq, donc la seule a ne pas devoir etre
                  # de-emphasee. ⛔ Raccourcir le texte (comme le fait `03-theoreme`,
                  # qui ecrit « rapport des coefficients » tout court) aurait retire
                  # des mots : on coupe la LIGNE.
                  ("degrés égaux     →     rapport des coefficients\nde plus haut degré",
                   "des coefficients de plus haut degré"),
                  ("degré du haut  <  degré du bas     →     0",
                   "le quotient tend vers 0"),
                  ("eˣ/x  →  +∞        et        ln x/x  →  0",
                   "logarithme de x sur x tend vers 0")]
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
        self.au_mot("la méthode des degrés suffit pour la première")
        s = self.t("deux limites, et une seule se fait par les degrés", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("quand x tend vers moins l'infini ?")
        q1 = self.lettres(self.t("(x² − 4x)/(2x² + 1)     quand x → −∞", 42,
                                 BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_fin("n'est pas un quotient de polynômes")
        q2 = self.lettres(self.t("eˣ/x²     quand x → +∞", 46, VIOLET_ACCENT))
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
        # commence à `XL = 2,2` et elle est utilisée sur cet écran.
        self.au_fin("c'est-à-dire un demi")
        g1 = self.gauche(self.pile([self.t("degrés égaux (2 et 2)", 28, BLEU_CALCUL),
                                    self.t("1/2", 46, VERT_OK)], 0), 2.0, xmax=1.9)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("la limite est un demi")
        r1 = self.gauche(self.t("et −∞ n'y change rien", 28, JAUNE_TITRE, larg=4.2),
                         0.3, xmax=1.9)
        self.play(FadeIn(r1))

        self.au_mot("la méthode des degrés ne s'applique pas")
        g2 = self.pile([self.t("pas un quotient", 28, GREY_A),
                        self.t("de polynômes :", 28, GREY_A),
                        self.t("croissance comparée", 30, VIOLET_ACCENT)], 2.0)
        self.play(FadeIn(g2))
        self.au_fin("le quotient tend vers plus l'infini")
        r2 = self.sous(self.pile([self.t("eˣ/x²  →  +∞", 34, VERT_OK)], 0), g2,
                       buff=0.34)
        self.lettres(r2)
        self.play(FadeIn(r2))

        self.au_fin("ne vaut que 400")
        b3 = self.gauche(self.t("en 20 :  e²⁰ > 485 000 000  alors que  20² = 400",
                                28, JAUNE_TITRE, larg=11.2), -2.1, xmax=6.2)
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
            "Très loin, c'est le terme de plus haut degré qui commande",
            ("Degrés égaux → le rapport des coefficients",
             "de plus haut degré"),
            ("Les degrés d'abord : (x² + 1)/(x + 1)", "tend vers +∞, et pas vers 1"),
            ("En −∞ la méthode ne change pas :",
             "le côté ne change pas le rapport"),
            ("Croissances comparées :",
             "eˣ/x → +∞ et ln x/x → 0, par cœur"),
        ])
        self.page_abonnement()
