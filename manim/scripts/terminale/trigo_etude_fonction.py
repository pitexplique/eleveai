# trigo_etude_fonction.py
# EleveAI — Maths Tle spé — paysage « Étudier une fonction construite avec sin et
# cos (dérivée, variations, extremum) » (16:9), ceinture VERTE. Micro du coach :
# trigo_etude_fonction (notion fonctions_sinus_cosinus). Épisode 3 sur 4 de la série
# « FONCTIONS SINUS ET COSINUS ». Centre : musique (liste fermée, 15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et « tout ce qu'on résout se lit sur le cercle » ;
#   · 01-situation  : les deux enceintes de Thomas, les deux ondes, et leur somme
#                     qui plafonne à 1,41 au lieu de 2 ;
#   · 02-idee       : cas 1, g(x) = 2 cos x + 1 → g′ = −2 sin x, et LE SIGNE DU
#                     SINUS NE SE CALCULE PAS : haut du cercle = positif ;
#   · 03-theoreme   : les deux dérivées, la composée, et les trois gestes ;
#   · 04/04b        : question-pause n° 1 (max de sin x + cos x → réponse A) ;
#   · 05-appliquer  : cas 3, l'étude complète de f = sin x + cos x, et le CARRÉ du
#                     cercle qui construit le √2 de l'accroche ;
#   · 06-piege      : une dérivée nulle n'est pas un extremum ; et les BORNES ;
#   · 07/07b        : question-pause n° 2 (h = x + 2 sin x croissante → réponse C) ;
#   · 08-rediger    : la copie — où, le changement de signe, la valeur ;
#   · 09/09b        : le défi — x − 2 sin x, et l'inégalité RETOURNÉE ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/poste2/trigo_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ L'EXIGENCE DE FRÉDÉRIC : aucune valeur remarquable n'est écrite avant que sa
#   FIGURE soit apparue. Ici le √2/2 vient du CARRÉ (`05`), et le √2 du maximum est
#   la SOMME des deux côtés de ce carré — construit à l'écran, pas annoncé.
# ⚠️ Bonne réponse : 04 → A, 07 → C (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   python -m manim render -ql --disable_caching manim/scripts/terminale/trigo_etude_fonction.py TrigoEtudeFonction -o e3-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
sys.path.insert(1, str(Path(__file__).resolve().parents[2] / "poste2"))

import numpy as np

from manim import *

from trigo_ecrans import C_COURBE, PI, CompteARebours, EcransTrigo, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour les instruments de la série.
#
# ⛔⛔ LA FONCTION EST UNE DONNÉE, PAS LA QUESTION — ET C'EST UNE CORRECTION DE
# PLANCHE, MESURÉE. Premier jet : tout l'énoncé dans la colonne de droite.
# « Soit f(x) = sin x + cos x sur [0 ; 2π]. » fait 7,00 d'large à 28 px, et
# « h′(x) = 1 + 2 cos x. h est croissante : » fait 6,93 à 27 px ; la colonne en
# offre 4,4. `col()` les a donc RÉDUITS en silence, à ~21 px — c'est le défaut
# n° 4 de l'épisode 3 de la série espace, « une question tombée à 19 px sans que
# rien ne le dise », et il est revenu ici.
# ⭐ Le remède n'est pas de rapetisser la police : c'est de mettre les données où
# vont les données. La fonction et sa dérivée sont posées À GAUCHE, sous le cercle,
# en grand ; la colonne ne porte plus que LA question, qui tient sur une ligne.
# La moitié gauche était d'ailleurs presque vide sur ces deux écrans.
# ⚠️ Largeurs mesurées (pas estimées) : « Son maximum est atteint : » = 5,49 à
# 30 px, et la colonne à xl = 1,0 en offre 5,6.
Q04 = (["Son maximum est atteint :"],
       [("en π/4",), ("en π/2",), ("en 0",)],
       {"largeur": 4.3, "xl": 1.0, "fs_enonce": 30}, "A")

# ⚠️ Les trois cartes de `07` tiennent sur DEUX lignes : d'où `largeur = 5.6`. Une
# carte de 4,1 posée à x = 2,2 n'offre que 2,95 à son texte, et « partout, car
# 1 + 2 cos x reste > 0 » y tomberait sous 15 px SANS que rien ne le dise.
# ⛔ Et avec des cartes à deux lignes, l'énoncé tient sur UNE ligne : à deux, le bas
# de « Mets pause » descend à −2,38, c'est-à-dire sur la tête de Ti-Margo (sa boîte
# est y ∈ [−3,55 ; −2,15]). Calculé avant d'écrire, pas découvert après.
Q07 = (["h est croissante :"],
       [("partout, car 1 + 2 cos x", "reste > 0"),
        ("seulement sur", "[2π/3 ; 4π/3]"),
        ("sur [0 ; 2π/3]", "et [4π/3 ; 2π]")],
       {"largeur": 5.6, "xl": 1.0, "fs_enonce": 30}, "C")

RAC2 = float(np.sqrt(2))


class TrigoEtudeFonction(EcransTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_etude_fonction_marques.json"

    nom_voix = "terminale-trigo-etude-fonction"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Étudier sin x + cos x", 48, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("Dériver, résoudre, lire le signe")
        coeur = self.t("dériver · résoudre · lire le signe", 46, BLEU_CALCUL)
        self.play(FadeIn(coeur.move_to(P(-0.6, 0.7))))
        self.au_mot("se lit sur le cercle")
        sous = self.t("…et tout se lit sur le cercle", 38, ORANGE_RETENUE)
        self.play(FadeIn(sous.move_to(P(-0.6, -0.6)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les enceintes de Thomas", 38)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ Même piège qu'en E2 `01` : l'intervalle des x part de 0, donc les
        # étiquettes de l'axe vertical s'ancrent sur le BORD GAUCHE de l'axe et non
        # sur un zéro central. 5,0 de large à partir de x = −3,3 les garde dans la
        # marge — mesuré, pas deviné.
        ax, grad = self.plan_axes((0, 2 * PI, PI / 2), (-1.6, 2.3, 1),
                                  centre=(-3.3, 0.1), w=5.0, h=3.4,
                                  grad_x=[(PI / 2, "π/2"), (PI, "π"),
                                          (3 * PI / 2, "3π/2"), (2 * PI, "2π")],
                                  grad_y=[(1, "1"), (2, "2")])
        self.au_mot("Voici Thomas")
        self.play(Create(ax), FadeIn(grad), run_time=0.8)

        self.au_fin("Chacune pousse une amplitude de 1")
        c_cos = self.courbe(ax, np.cos, 0, 2 * PI, color=BLEU_CALCUL, sw=3)
        c_sin = self.courbe(ax, np.sin, 0, 2 * PI, color=VERT_OK, sw=3)
        self.play(Create(c_cos), Create(c_sin), run_time=1.1)
        # ⛔ « 2 enceintes » : la voix dit « il branche DEUX enceintes », en toutes
        # lettres. L'audit cherchait le chiffre « 2 » et tombait sur celui de « le
        # total devrait faire 2 », 1,34 s plus loin — une avance qui n'en est pas une.
        # ⭐ `lettres()` sur la SEULE ligne concernée : le « 1 » de la seconde est bien
        # écrit en chiffre dans la voix (« une amplitude de 1 »), et reste audité.
        l1 = self.lettres(self.t("2 enceintes,", 30))
        b1 = self.pile([l1, self.t("amplitude 1 chacune", 30)], 2.4)
        self.play(FadeIn(b1))

        # ⭐ La ligne y = 2 est l'attente ; la somme n'y touche jamais. C'est tout le
        # sujet de l'épisode, et il se voit avant d'être dit.
        self.au_fin("Le total devrait faire 2")
        attendu = self.niveau(ax, 2.0, color=ROUGE_ERREUR)
        b2 = self.sous(self.t("le total devrait faire 2", 28, ROUGE_ERREUR), b1)
        self.play(Create(attendu), FadeIn(b2), run_time=0.7)
        self.au_fin("il fait 1,41")
        somme = self.courbe(ax, lambda x: np.sin(x) + np.cos(x), 0, 2 * PI,
                            color=JAUNE_TITRE, sw=5)
        self.play(Create(somme), run_time=1.1)
        b3 = self.sous(self.t("il fait 1,41", 32, JAUNE_TITRE), b2)
        self.play(FadeIn(b3))

        self.au_mot("pas au maximum en même temps")
        b4 = self.sous(self.t("jamais au max en même temps", 28, ORANGE_RETENUE), b3)
        self.play(FadeIn(b4))
        # ⭐ Le pont vers le cercle : les deux courbes DEVIENNENT les deux ombres.
        self.au_mot("le cosinus est l'ombre horizontale")
        C = self.cercle_trigo()
        self.play(FadeOut(VGroup(ax, grad, attendu, somme)),
                  ReplacementTransform(VGroup(c_cos, c_sin), C.cercle), run_time=0.9)
        self.play(FadeIn(C.axes), FadeIn(C.reperes), run_time=0.4)
        th = 0.95
        self.play(FadeIn(self.c_M(C, th)), FadeIn(self.c_proj_cos(C, th)), run_time=0.5)
        self.au_mot("le sinus l'ombre verticale")
        self.play(FadeIn(self.c_proj_sin(C, th)), run_time=0.5)
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le signe du sinus se regarde", 36)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        # ⭐ L'extrait couvre l'INTERVALLE : le bloc porte « sur [0 ; 2π] » en seconde
        # ligne, et la voix ne le dit qu'après la fonction. Sans lui, le « 0 » était à
        # l'écran 1,48 s avant d'être dit.
        self.au_fin("sur l'intervalle de 0 à 2 pi")
        b1 = self.pile([self.t("g(x) = 2 cos x + 1", 34, BLEU_CALCUL),
                        self.t("sur [0 ; 2π]", 28)], 2.5)
        self.play(FadeIn(b1))
        self.au_fin("Sa dérivée est moins 2 sinus de x")
        b2 = self.sous(self.t("g′(x) = −2 sin x", 32, BLEU_CALCUL), b1)
        self.play(FadeIn(b2))

        # ⭐⭐ LE GESTE DE L'ÉPISODE : le signe ne se calcule pas, il SE REGARDE. La
        # moitié haute du cercle s'allume en vert, la moitié basse en rouge — et
        # l'élève n'a plus jamais besoin d'un tableau de signes du sinus.
        # ⛔⛔ TOUT CE QUE LE CERCLE AMÈNE EST RAMASSÉ DANS `fig`, ET C'EST UNE
        # CORRECTION DE PLANCHE. Premier jet : `FadeOut(VGroup(C, haut, bas))` — les
        # deux étiquettes « sin > 0 » et « sin < 0 », créées À LA VOLÉE dans le
        # `play`, n'étaient dans aucune variable, donc dans aucun FadeOut : elles
        # sont restées à l'écran PAR-DESSUS le tableau de variations. ⚠️ Rien ne le
        # dit : ce ne sont ni des bords, ni des nombres non dits, et le registre du
        # cercle ne protège que ce qui est posé AUTOUR du cercle.
        # ⭐ La règle : un objet créé dans un `play` sans nom ne peut plus être
        # effacé. Quand un écran remplace sa figure par une autre, il ramasse la
        # première au fur et à mesure.
        self.au_mot("il se regarde")
        self.au_fin("le sinus est positif sur la moitié haute du cercle")
        haut = self.c_arc_solution(C, 0, PI, color=VERT_OK)
        e1 = self.t("sin > 0", 26, VERT_OK).move_to(self.c_pt(C, PI / 2, 0.55))
        self.play(Create(haut), run_time=0.9)
        self.play(FadeIn(e1))
        self.au_fin("négatif sur la moitié basse")
        bas = self.c_arc_solution(C, PI, 2 * PI, color=ROUGE_ERREUR)
        e2 = self.t("sin < 0", 26, ROUGE_ERREUR).move_to(self.c_pt(C, -PI / 2, 0.55))
        self.play(Create(bas), run_time=0.9)
        self.play(FadeIn(e2))
        fig = VGroup(C, haut, bas, e1, e2)

        self.au_fin("est négatif entre 0 et pi")
        b3 = self.sous(self.t("donc g′ < 0 sur [0 ; π]", 28, ROUGE_ERREUR), b2)
        self.play(FadeIn(b3))
        self.au_fin("et positif entre pi et 2 pi")
        b4 = self.sous(self.t("et g′ > 0 sur [π ; 2π]", 28, VERT_OK), b3)
        self.play(FadeIn(b4))

        # ⭐ Le tableau prend la place du cercle : les deux ne tiennent pas dans la
        # moitié gauche, et c'est bien la LECTURE du cercle qui le remplit.
        self.au_fin("décroît de 3 à moins 1")
        tab = self.tab_variations(("0", "π", "2π"), ("−", "+"),
                                  (("3", "−1"), ("−1", "3")), x0=-6.4, y=0.0)
        self.play(FadeOut(fig), FadeIn(tab), run_time=0.8)
        self.au_fin("Le minimum est en pi, et il vaut moins 1")
        b5 = self.sous(self.t("minimum en π : −1", 30, JAUNE_TITRE), b4)
        self.lettres(b5)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Dériver, résoudre, lire le signe", 36)
        self.play(Write(titre), run_time=0.5)

        # ⛔ Pas de cercle sur cet écran, et c'est assumé : il porte les FORMULES, et
        # un cercle de plus volerait la place des trois gestes sans rien prouver. Le
        # cercle revient en `05`, où il CONSTRUIT le √2.
        self.au_mot("Deux dérivées à connaître")
        f1 = self.t("(sin x)′ = cos x", 36, VERT_OK)
        self.play(FadeIn(self.gauche(f1, 1.9, xmax=1.4)))
        self.au_fin("c'est moins sinus de x")
        f2 = self.t("(cos x)′ = −sin x", 36, BLEU_CALCUL)
        self.play(FadeIn(self.gauche(f2, 0.9, xmax=1.4)))
        self.au_mot("attention au signe")
        cadre = SurroundingRectangle(f2, color=ROUGE_ERREUR, buff=0.14, stroke_width=3)
        self.play(Create(cadre), run_time=0.5)
        self.play(FadeIn(self.gauche(self.t("attention au signe", 26, ROUGE_ERREUR),
                                     0.25, xmax=1.4)))
        self.au_fin("c'est a fois cosinus de a x plus b")
        f3 = self.t("(sin(ax + b))′ = a cos(ax + b)", 32, VERT_OK)
        self.play(FadeIn(self.gauche(f3, -0.8, xmax=1.4)))

        self.au_mot("tient en trois gestes")
        gestes = [("on dérive", ""),
                  ("on résout f ′(x) = 0", "sur le cercle"),
                  ("on lit le signe", "sur l'arc")]
        prec = None
        for i, (l1, l2) in enumerate(gestes):
            lignes = [self.t(l1, 27)] + ([self.t(l2, 27)] if l2 else [])
            corps = VGroup(*lignes).arrange(DOWN, aligned_edge=LEFT, buff=0.06)
            g = VGroup(self.pastille(i + 1), corps).arrange(RIGHT, buff=0.24)
            g = self.pile([g], 2.4) if prec is None else self.sous(g, prec, buff=0.28)
            self.lettres(g)
            self.play(FadeIn(g))
            prec = g
        self.au_mot("le signe d'une dérivée, c'est une inéquation")
        fin = self.sous(self.pile([self.t("une dérivée a un SIGNE :", 27, ORANGE_RETENUE),
                                   self.t("c'est une inéquation", 29, ORANGE_RETENUE)],
                                  0), prec)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. On pose le cercle NU.
        # ⛔ Surtout pas la bissectrice, ni les deux ombres égales, ni un M à π/4 :
        # chacun de ces trois dessins DONNE π/4, c'est-à-dire la réponse. Ici le
        # cercle ne sert qu'à rappeler où l'on va chercher.
        C = self.cercle_trigo(centre=(-4.4, 0.6), r=1.35)
        self.add(C.cercle, C.axes, C.reperes)
        # ⭐ La DONNÉE, à gauche et en grand : la fonction et son intervalle. Elle
        # n'apprend rien de la réponse — il reste à savoir OÙ les deux ombres sont
        # égales, et c'est tout le travail.
        donnee = VGroup(self.t("f(x) = sin x + cos x", 34, BLEU_CALCUL),
                        self.t("sur [0 ; 2π]", 28))
        donnee.arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        self.add(self.gauche(donnee, -2.1, xmax=0.6, x0=-6.2))

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, C

    def reponse_1(self, cartes, pause, rebours, C):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⭐⭐ LA FIGURE QUI RÉPOND : le carré. En π/4 les deux ombres sont ÉGALES —
        # et c'est exactement ce que « la somme est la plus grande » demande. On le
        # voit sur la figure avant de l'écrire.
        self.au_mot("La somme des 2 ombres est la plus grande")
        m = self.c_M(C, PI / 4)
        self.play(FadeIn(m), FadeIn(self.c_proj_cos(C, PI / 4)),
                  FadeIn(self.c_proj_sin(C, PI / 4)), run_time=0.7)
        self.au_mot("les 2 ombres sont égales en pi sur 4")
        car = self.c_carre(C)
        self.play(Create(car.carre), Create(car.diagonale), run_time=0.8)
        self.play(FadeIn(self.c_angles(C, [(PI / 4, "π/4")])))
        self.au_mot("sur la bissectrice")
        self.play(FadeIn(self.c_valeurs(C, [(0.707, "√2/2")], "cos")),
                  FadeIn(self.c_valeurs(C, [(0.707, "√2/2")], "sin")))
        # ⛔ VU À LA PLANCHE : posé à y = −1,85, ce bloc passait sous −1,95 ET
        # dépassait x = 5,3 ; le garde-fou Ti-Margo de `col()` l'a RÉTRÉCI en
        # silence, et les deux lignes étaient illisibles. ⭐ Un bloc qu'on veut lire
        # se pose plus haut, il ne se rapetisse pas. Et un seul `col` : `pile()` en
        # fait déjà un, le second ne servait qu'à redescendre le bloc.
        # ⛔⛔ UNE LIGNE, UN REPÈRE — ET C'EST UNE CORRECTION DE MA PROPRE CORRECTION.
        # Premier jet : tout le bloc posé sur `au_fin("Le 1,41 de Thomas")`, pour tuer
        # 1,42 s d'avance sur le « 1,41 ». Mesuré après coup sur le HD : cette phrase
        # est la DERNIÈRE du clip, sa marque tombe à 30,33 s sur 31,52, et le bloc —
        # qui est la CONCLUSION de l'écran — ne restait plus que **1,67 s** à l'écran
        # au lieu de 4,49. ⚠️ J'avais optimisé une mesure (l'avance) sans regarder ce
        # qu'elle coûtait à l'autre (le temps de lecture). Deux lignes en 1,67 s ne se
        # lisent pas.
        # ⭐ Le remède est la règle de la maison, et elle règle les deux à la fois :
        # chaque ligne a SON repère. La première est posée quand la voix dit « c'est-
        # à-dire racine de 2 » — donc aucune avance, puisque c'est exactement ce
        # qu'elle énonce — et elle reste 4,49 s. La seconde, quatre mots qui renvoient
        # au 1,41 du début, paraît sur sa propre phrase.
        # ⚠️ Mesuré sur les 8 recalages de cette passe : c'est le SEUL qui tombait
        # sous 2 s (les autres laissent 3,4 à 40 s). Ce n'est pas une famille.
        l1 = self.t("√2/2 + √2/2 = √2", 34, VERT_OK)
        l2 = self.t("le 1,41 de Thomas", 28, VERT_OK)
        self.pile([l1, l2], -1.5, xl=1.0)
        self.au_fin("c'est-à-dire racine de 2")
        self.play(FadeIn(l1, scale=1.1))
        self.au_fin("Le 1,41 de Thomas")
        self.play(FadeIn(l2, scale=1.1))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'étude complète", 40)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        # ⭐ Même correction qu'en 02 : le bloc finit par « sur [0 ; 2π] », dit en
        # dernier. Posé sur « Faisons l'étude complète », l'intervalle était à l'écran
        # 5,39 s avant d'être prononcé.
        self.au_fin("sur 0 2 pi")
        b1 = self.pile([self.t("f(x) = sin x + cos x", 32, BLEU_CALCUL),
                        self.t("sur [0 ; 2π]", 28)], 2.5)
        self.play(FadeIn(b1))
        self.au_fin("La dérivée est cosinus de x moins sinus de x")
        b2 = self.sous(self.t("f ′(x) = cos x − sin x", 30, BLEU_CALCUL), b1)
        self.play(FadeIn(b2))

        # ⭐ f ′ = 0 ⟺ les deux ombres sont égales : c'est la bissectrice, et elle
        # coupe le cercle en DEUX points — π/4 et 5π/4. On les montre tous les deux.
        self.au_mot("Elle est nulle quand les 2 ombres sont égales")
        biss = DashedLine(self.c_pt(C, 5 * PI / 4, 1.12), self.c_pt(C, PI / 4, 1.12),
                          color=JAUNE_TITRE, stroke_width=3)
        p1, p2 = self.c_M(C, PI / 4, VERT_OK), self.c_M(C, 5 * PI / 4, VERT_OK)
        self.play(Create(biss), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.8)
        self.au_fin("en pi sur 4, et en 5 pi sur 4")
        eti = self.c_angles(C, [(PI / 4, "π/4"), (5 * PI / 4, "5π/4")])
        self.play(FadeIn(eti))

        # ⛔ Même correction qu'au `02` : tout ce qui est posé sur le cercle est
        # ramassé dans `fig`, sinon il reste par-dessus le tableau de variations.
        fig = VGroup(C, biss, p1, p2, eti)
        self.au_mot("le cosinus dépasse le sinus avant pi sur 4")
        arc_p = self.c_arc_solution(C, -3 * PI / 4, PI / 4)
        self.play(Create(arc_p), run_time=0.9)
        b3 = self.sous(self.t("f ′ > 0 hors de l'arc", 28, VERT_OK), b2)
        self.play(FadeIn(b3))
        self.au_mot("Entre les deux, elle est négative")
        arc_n = self.c_arc_solution(C, PI / 4, 5 * PI / 4, color=ROUGE_ERREUR)
        self.play(Create(arc_n), run_time=0.9)
        fig.add(arc_p, arc_n)

        # ⭐ Le carré donne √2/2 ; la SOMME des deux côtés donne √2. Le 1,41 de
        # l'accroche est donc construit sur la figure, pas annoncé.
        self.au_fin("f de pi sur 4 vaut racine de 2")
        car = self.c_carre(C)
        vc = self.c_valeurs(C, [(0.707, "√2/2")], "cos")
        vs = self.c_valeurs(C, [(0.707, "√2/2")], "sin")
        self.play(Create(car.carre), run_time=0.6)
        self.play(FadeIn(vc), FadeIn(vs))
        fig.add(car, vc, vs)
        self.au_fin("f de 2 pi vaut 1")
        tab = self.tab_variations(("0", "π/4", "5π/4", "2π"), ("+", "−", "+"),
                                  (("1", "√2"), ("√2", "−√2"), ("−√2", "1")),
                                  x0=-6.4, y=0.0)
        self.play(FadeOut(fig), FadeIn(tab), run_time=0.9)
        b4 = self.sous(self.t("max √2 en π/4", 30, JAUNE_TITRE), b3)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 44, ORANGE_RETENUE)
        self.play(Write(titre), run_time=0.5)

        # ⭐ Le contre-exemple est x³ : sa dérivée s'annule en 0 et la courbe MONTE
        # quand même. Une phrase ne convainc personne ici ; une courbe, si.
        ax, grad = self.plan_axes((-1.5, 1.5, 0.5), (-1.6, 1.6, 0.5),
                                  centre=(-3.6, 0.3), w=4.6, h=3.0,
                                  grad_x=[(0, "0")])
        self.au_mot("Une dérivée nulle")
        cube = self.courbe(ax, lambda x: x ** 3, -1.2, 1.2, color=C_COURBE)
        tang = Line(ax.c2p(-0.55, 0), ax.c2p(0.55, 0), color=JAUNE_TITRE, stroke_width=4)
        self.play(Create(ax), FadeIn(grad), Create(cube), run_time=1.0)
        b1 = self.lettres(self.pile([self.t("f ′(x) = 0", 32, JAUNE_TITRE),
                                     self.t("n'est PAS un extremum", 28,
                                            ROUGE_ERREUR)], 2.5))
        self.play(Create(tang), FadeIn(b1), run_time=0.7)
        self.au_mot("Il faut qu'elle CHANGE de signe")
        b2 = self.sous(self.t("il faut qu'elle CHANGE", 28, VERT_OK), b1)
        self.play(FadeIn(b2))
        self.au_mot("la fonction continue de monter")
        self.play(FadeIn(self.pt(ax, 0, 0, color=ROUGE_ERREUR, r=0.09)),
                  Indicate(cube, color=VERT_OK, scale_factor=1.0), run_time=0.8)
        self.au_mot("il n'y a aucun extremum")
        b3 = self.sous(self.t("ici : elle monte toujours", 28, ROUGE_ERREUR), b2)
        self.play(FadeIn(b3))

        # ⭐ Deuxième piège : sur un intervalle FERMÉ, le maximum peut être au bord.
        self.au_mot("le maximum peut être sur une BORNE")
        self.play(FadeOut(VGroup(cube, tang)), run_time=0.3)
        croiss = self.courbe(ax, lambda x: 0.9 * x, -1.2, 1.2, color=C_COURBE)
        borne = Dot(ax.c2p(1.2, 1.08), color=JAUNE_TITRE, radius=0.1)
        b4 = self.sous(self.t("le max peut être au BORD", 28, JAUNE_TITRE), b3)
        self.play(Create(croiss), FadeIn(borne, scale=2), FadeIn(b4), run_time=0.9)
        self.au_mot("On compare toujours les valeurs aux bornes")
        b5 = self.sous(self.t("on compare AUSSI les bornes", 28, VERT_OK), b4)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔ Mêmes règles qu'en `04` : la DONNÉE seule, et ici elle est MAIGRE —
        # un cercle nu. ⚠️ Marquer −1/2 sur l'axe des cosinus donnerait la méthode
        # entière (c'est l'inéquation à résoudre), et tracer la verticale donnerait
        # les deux bornes. Un cercle nu rappelle seulement OÙ l'on va chercher.
        C = self.cercle_trigo(centre=(-4.6, 0.75), r=1.2)
        self.add(C.cercle, C.axes, C.reperes)
        # ⭐ La DONNÉE : la fonction et sa dérivée, que la voix énonce toutes les
        # deux. ⚠️ Elles ne donnent pas la réponse — il reste à résoudre
        # cos x ≥ −1/2 sur le cercle, puis à couper au bord de [0 ; 2π], et c'est
        # exactement ce que les trois cartes départagent.
        donnee = VGroup(self.t("h(x) = x + 2 sin x", 32, BLEU_CALCUL),
                        self.t("sur [0 ; 2π]", 26),
                        self.t("h′(x) = 1 + 2 cos x", 32, BLEU_CALCUL))
        donnee.arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        self.add(self.gauche(donnee, -1.9, xmax=0.6, x0=-6.2))

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c, fs=26) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, C

    def reponse_2(self, cartes, pause, rebours, C):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.au_fin("plus grand ou égal à moins un demi")
        v = self.c_valeurs(C, [(-0.5, "−1/2")], "cos")
        self.lettres(v)
        self.play(FadeIn(v))
        d = self.c_droite_cos(C, -0.5)
        self.play(Create(d), run_time=0.6)
        self.au_fin("l'égalité donne 2 pi sur 3 et 4 pi sur 3")
        p1, p2 = self.c_M(C, 2 * PI / 3, VERT_OK), self.c_M(C, 4 * PI / 3, VERT_OK)
        self.play(FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.5)
        self.play(FadeIn(self.c_angles(C, [(2 * PI / 3, "2π/3"),
                                           (4 * PI / 3, "4π/3")], fs=22)))
        self.au_mot("celui qui entoure le point I")
        self.add(C.reperes)
        self.play(Create(self.c_arc_solution(C, -2 * PI / 3, 2 * PI / 3)), run_time=0.9)
        # ⛔⛔ PAS DE BLOC QUI RECOPIE LA CARTE GAGNANTE — même défaut qu'en E2 `07b`,
        # vu à la même planche : « [0 ; 2π/3] et [4π/3 ; 2π] » était réécrit sous la
        # carte C, qui le dit déjà, et il lui tombait dessus. ⭐ Un écran de réponse
        # dit ce que la carte NE dit pas : ici, pourquoi l'arc est coupé en deux.
        self.au_fin("et de 4 pi sur 3 à 2 pi")
        b = self.lettres(self.col(self.t("le bord [0 ; 2π] coupe l'arc", 26, VERT_OK),
                                  -2.0, xl=1.0))
        self.play(FadeIn(b))
        # ⭐ La ligne finit par « −1 » : on attend la FIN de la phrase qui le dit, pas
        # son début. 3,26 s d'avance sinon.
        self.au_fin("descend jusqu'à moins 1")
        self.play(FadeIn(self.col(self.t("A oublie que cos descend à −1", 26,
                                         ROUGE_ERREUR), -2.45, xl=1.0)))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        lignes = [("f ′ s'annule en π/4 en changeant de signe,",
                   "en changeant de signe"),
                  ("du positif au négatif.", "du positif au négatif"),
                  ("Donc f admet un maximum en π/4,",
                   "f admet un maximum en pi sur 4"),
                  ("et ce maximum vaut f(π/4) = √2.",
                   "c'est-à-dire racine de 2")]
        bloc = VGroup(*[self.t(s, 32, larg=10.6) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 0.8))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_mot("Trois choses dans la phrase")
        r = self.t("OÙ · le CHANGEMENT de signe · la VALEUR", 30, VERT_OK)
        self.play(FadeIn(r.move_to(P(-0.4, -1.6))))
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo(centre=(-4.2, -0.15), r=1.4)
        self.add(C.cercle, C.axes, C.reperes)
        self.au_fin("Donne les variations de f de x égale x moins 2 sinus de x")
        enonce = self.t("f(x) = x − 2 sin x", 44, BLEU_CALCUL)
        self.play(FadeIn(self.col(enonce, 1.9)))
        self.au_mot("sur l'intervalle de 0 à 2 pi")
        q = self.col(self.t("sur [0 ; 2π]", 34), 0.95)
        self.lettres(q)
        self.play(FadeIn(q, shift=UP * 0.15))
        self.au_mot("Attention au sens de l'inégalité")
        ind = self.col(self.t("attention au SENS", 30, ORANGE_RETENUE), 0.1)
        self.play(FadeIn(ind))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(ind, DOWN, buff=0.5)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_fin("La dérivée est 1 moins 2 cosinus de x")
        b1 = self.pile([self.t("f ′(x) = 1 − 2 cos x", 32, BLEU_CALCUL)], 2.5)
        self.play(FadeIn(b1))
        self.au_fin("plus petit ou égal à un demi")
        b2 = self.sous(self.t("f ′ ≥ 0 quand cos x ≤ 1/2", 30, VERT_OK), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        # ⭐⭐ LE PIÈGE DU DÉFI, ET IL EST DIT À L'ÉCRAN : au `02` on lisait l'arc où
        # le cosinus est GRAND ; ici c'est l'arc où il est PETIT. Même équation,
        # inégalité retournée, et c'est l'autre arc.
        self.au_mot("c'est l'inverse de tout à l'heure")
        b3 = self.sous(self.t("l'inégalité est RETOURNÉE", 28, ORANGE_RETENUE), b2)
        self.play(FadeIn(b3))

        self.au_fin("l'égalité donne pi sur 3 et 5 pi sur 3")
        val = self.c_valeurs(C, [(0.5, "1/2")], "cos")
        self.play(FadeIn(val))
        d = self.c_droite_cos(C, 0.5)
        p1, p2 = self.c_M(C, PI / 3, VERT_OK), self.c_M(C, -PI / 3, VERT_OK)
        self.play(Create(d), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.7)
        eti = self.c_angles(C, [(PI / 3, "π/3"), (5 * PI / 3, "5π/3")])
        self.play(FadeIn(eti))
        self.au_mot("est celui de GAUCHE")
        arc = self.c_arc_solution(C, PI / 3, 5 * PI / 3)
        self.play(Create(arc), run_time=1.0)
        fig = VGroup(C, val, d, p1, p2, eti, arc)

        # ⛔⛔ VU À LA PLANCHE : le tableau était posé à y = −1,6 PENDANT que le
        # cercle occupait y ∈ [−1,60 ; 1,90] — les deux se recouvraient, et on lisait
        # des flèches à travers un cercle. La moitié gauche ne tient qu'UNE figure à
        # la fois : le cercle s'en va, le tableau prend sa place, comme au `02` et
        # au `05`.
        self.au_fin("f décroît de 0 à pi sur 3")
        tab = self.tab_variations(("0", "π/3", "5π/3", "2π"), ("−", "+", "−"),
                                  (("0", "−0,7"), ("−0,7", "7,0"), ("7,0", "6,3")),
                                  x0=-6.4, y=0.0, larg=5.4)
        self.play(FadeOut(fig), FadeIn(tab), run_time=0.8)
        self.au_mot("Le minimum local est en pi sur 3")
        b4 = self.sous(self.t("minimum local en π/3", 28, JAUNE_TITRE), b3)
        self.play(FadeIn(b4))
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
            "(sin x)′ = cos x, et (cos x)′ = −sin x : le signe compte",
            "Le signe d'une dérivée est une inéquation",
            "Le signe du sinus : haut ou bas. Du cosinus : droite ou gauche",
            "Une dérivée nulle n'est un extremum que si elle CHANGE de signe",
            "Et sur un intervalle fermé, on compare aussi les bornes",
        ])
        self.page_abonnement()
