# lim_defi_short.py
# EleveAI — Maths Tle spé — SHORT « Lire une asymptote sur un graphe » (9:16),
# ceinture BLANCHE. Micro : limite_fonction_defi. Renvoie vers `terminale-lim-defi`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/lim_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE ET CE SHORT NE REJOUENT JAMAIS LE MÊME EXEMPLE (règle 9 du § 3 de
# manim/REPRISE-limites-terminale.md, qu'AUCUN instrument ne vérifie). Le paysage
# travaille sur N(t) = 500t/(t + 4) et g(t) = 300 + 200e^(−0,2t) ; ce short sur
# 4 + 3/(x − 1), qui a les DEUX asymptotes à la fois — ce que ni N ni g n'ont.
# ⭐ Un short, une idée : le paysage REDÉMONTRE tout par le calcul (c'est son propos,
# « un graphe n'est pas une preuve ») ; ici on ne fait que LIRE, parce qu'un sujet de
# bac commence souvent par « on donne la courbe ci-contre ».
#
# ⚠️⚠️ CE QUE J'AI ARBITRÉ, ET QUI EST REMONTÉ À LA SESSION QUI PORTE LA SÉRIE :
#   le manifeste donne ce short comme « lire une asymptote sur un graphe donné ».
#   ⛔ En 9:16 un écran de QUESTION ne peut PAS porter de figure, et c'est une mesure,
#   pas une opinion : `q_tete` pose la tête à y = 2,18, l'énoncé dessous et les trois
#   cartes ensuite, et la pile descend jusque vers −1,3 ; un repère lisible demande
#   3 unités de haut. Il n'en reste pas une.
#   ⭐ Le partage retenu : la LECTURE SUR LE GRAPHE est tout l'écran `01-image` (les
#   deux asymptotes, lues l'une après l'autre sur la figure), et la question porte sur
#   ce qui se trompe vraiment juste après — **la lettre de l'équation**. Un élève qui
#   a lu « finie au loin » et écrit « x = −2 » perd le point avec une lecture juste.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut (190 px par unité contre 60, facteur 3,2) : le repère devient une
#      ellipse et le rendu RÉUSSIT. `dry-limites.sh` le passe pour les six shorts ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage : un texte y occupe
#      trois fois plus de largeur relative. ⭐ Donc **un short ne met pas sa légende
#      DANS la figure, il la met dessous** ;
#   4. ⛔ la marge utile s'arrête à x = ±2,115, et les GRADUATIONS d'un axe sortent du
#      cadre sans un mot.
#
# ⛔⛔ LE MARCHEUR EST NU (`lire=False`), ET C'EST LE SOCLE QUI LE DEMANDE. Sa propre
#   docstring, mesurée au banc du 01/12 : « en 9:16 c'est plus serré encore — sur un
#   repère de 3,6 de large, les deux lectures sortent à essai n° 4/4 avec un
#   RECOUVREMENT ». ⭐ Le mouvement reste, et ce qui se lit est écrit sous la figure.
#
# ⚠️ Bonne réponse : B (§ 4.5 de REPRISE-limites-terminale.md).
#
# Rendu : MEDIA_SUFFIXE=-b bash manim/poste2/dry-limites.sh s6

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans_short import EcransLimShort, P
from charte import *

# ⛔⛔ TROIS CARTES, JAMAIS QUATRE : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# tronque EN SILENCE.
# ⭐ LES TROIS CHOIX TIENNENT CHACUN SUR UNE LIGNE, ET C'EST UNE CONTRAINTE DE PLACE
# MESURÉE : en 9:16 une pile de trois cartes à DEUX lignes ne laisse plus qu'une ligne
# sous les cartes pour toute la réponse (mesuré sur `lim_point_short.py` : le garde a
# crié trois fois avant que la place soit juste). ⭐ Les deux leurres gardent leur
# fausse justification, et la bonne réponse est la plus courte (§ 4.6).
Q02 = (["La limite de f(x) en +∞", "vaut −2. L'asymptote est :"],
       [("x = −2, la verticale",), ("y = −2",), ("y = 0, l'axe des x",)],
       {}, "B")

# 4 + 3/(x − 1) : elle a LES DEUX asymptotes, y = 4 et x = 1
DEUX_ASY = lambda x: 4.0 + 3.0 / (float(x) - 1.0)


class LimDefiShort(EcransLimShort):
    nom_voix = "terminale-lim-defi-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # garde « MARQUES » du dry run est DÉSARMÉ. ⛔ La SYNCHRONISATION N'EST PAS
    # MESURÉE tant que cette ligne vaut None.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_defi_short_marques.json"

    def deux_branches(self, f, a, xr, yr, eps_g, eps_d, **kw):
        """Un repère et la courbe de `f` DE PART ET D'AUTRE de son pôle `a`.

        ⛔⛔ POURQUOI DEUX TRACÉS ET PAS UN : `graphe` trace UN intervalle. Une courbe
        tracée à travers son pôle relie les deux branches par un trait quasi vertical
        — c'est-à-dire qu'elle dessine, au milieu de la figure, exactement ce que la
        série enseigne à ne pas croire : que la fonction « passe » par l'infini.
        ⭐ La seconde branche passe par `_g_inscrire` : sans ça elle ne serait dans
        AUCUN des quatre registres que `g_effacer` connaît, et elle SURVIVRAIT à
        l'écran suivant (§ 5.2, règle 1).
        ⚠️⚠️ ET ELLE EST RECOPIÉE DANS CHAQUE ÉPISODE QUI EN A BESOIN, PAS AJOUTÉE AU
        SOCLE : les deux socles sont GELÉS depuis qu'un épisode est mesuré sur eux
        (§ 10.1, interdit n° 3). ⛔ Duplication assumée, pas un oubli.
        ⚠️ Le garde `HORS-FENETRE` de `graphe` ne regarde QUE le premier tracé : on
        échantillonne donc la seconde branche ici, avec la même famille de marqueur."""
        G = self.graphe(f, xr, yr, trace=(xr[0], a - eps_g), **kw)
        droite = self.courbe(G.ax, f, a + eps_d, xr[1], color=BLEU_CALCUL)
        deborde = [(x, f(x)) for x in np.linspace(a + eps_d, xr[1], 40)
                   if not (yr[0] - 1e-9 <= f(x) <= yr[1] + 1e-9)]
        if deborde:
            pire = max(deborde, key=lambda c: abs(c[1]))
            print(f"HORS-FENETRE {getattr(self, '_cle_voix', '?')} deux_branches : la "
                  f"branche de DROITE sort de [{yr[0]} ; {yr[1]}] sur "
                  f"{len(deborde)}/40 points, au pire f({pire[0]:.2f}) = {pire[1]:.2f}",
                  flush=True)
        G.droite_branche = droite
        self._g_inscrire(G, droite)
        return G

    def sous_cartes(self, mob, cote, marge=0.25):
        """Poser `mob` SOUS la cote `cote`, et CRIER s'il descend sur Ti-Margo.

        ⛔⛔ `cote` EST MESURÉE PAR L'APPELANT sur la pile de cartes ou sur le bas de
        la figure, jamais écrite en dur : trois shorts de la série voisine portaient
        le commentaire « sa cote est mesurée sur la pile de cartes de ce short » —
        **elle ne l'était pas**, et la phrase a dispensé trois lecteurs de vérifier
        (§ 5.2, règle 3).
        ⚠️ ET LE GARDE `BAS` DU SOCLE NE PASSE PAS ICI : il vit dans `sous()`, que les
        shorts n'appellent jamais — donc son zéro ne regarde AUCUN bloc de short
        (§ 5.2, point 5). On le refait, sur la place de Ti-Margo, que le socle pose à
        y = −3,45."""
        mob.align_to(P(0, cote - marge), UP)
        plancher = -3.45 + 0.42
        if float(mob.get_bottom()[1]) < plancher:
            print(f"BAS sous_cartes {getattr(self, '_cle_voix', '?')} : le bloc "
                  f"descend a {float(mob.get_bottom()[1]):.2f}, sous {plancher:.2f} "
                  f"— il mordra Ti-Margo (posee a y = -3,45)", flush=True)
        return mob

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        # ⭐ Le titre ne contient pas la réponse de la question de ce short (y = −2) :
        # contre-contrôle du § 4.3, fait un par un.
        self.entete("Lire une asymptote", fs=30)
        self.au_mot("Tout est sur le dessin")
        self.play(FadeIn(self.para([("Tout est sur", WHITE),
                                    ("le dessin :", WHITE),
                                    ("où regarder,", JAUNE_TITRE),
                                    ("et quelle lettre ?", JAUNE_TITRE)], 0.6, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : les DEUX lectures sur la même courbe ────────────
        self.ouvrir("01-image")
        # ⚠️ CENTRE ET CÔTÉ CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115], et `xr` contient zéro, donc l'axe des ordonnées tombe à l'INTÉRIEUR
        # du repère et ses graduations ne risquent pas le bord (piège n° 4).
        # ⚠️ Le haut du repère s'arrête à 2,25 : le badge des ceintures descend à ~2,60.
        self.au_mot("Voici une courbe donnée")
        G = self.deux_branches(DEUX_ASY, 1.0, (-4.0, 9.0, 2), (-1.5, 9.5, 2),
                               0.6, 0.6, centre=(0.15, 0.75), w=3.3, h=3.0,
                               grad_x=(-2, 5), grad_y=(2, 8))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.9)
        # ⛔⛔ `FadeIn(M)` ET NON `FadeIn(M.pt)` : `g_effacer` teste l'appartenance à
        # la famille de la scène (docstring de `_g_inscrire`).
        M = self.g_marcheur(G, [2.5, 5.0, 8.5], lire=False)
        self.play(FadeIn(M), run_time=0.35)

        # ⭐⭐ PREMIÈRE LECTURE : LE COULOIR. `depuis=4` ne dessine la bande qu'à DROITE
        # de 4 — c'est ce qui fait voir « à partir d'un moment, elle ne la quitte
        # plus ». ⛔ Et la série ne dit jamais « sans jamais la toucher » (§ 4.1).
        self.au_mot("la courbe entre dans la bande ambre")
        self.play(FadeIn(self.g_couloir(G, 4.0, 0.8, depuis=4.0)), run_time=0.6)
        self.play(*M.vers(5.0), run_time=0.6)
        self.play(*M.vers(8.5), run_time=0.6)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16), et sa
        # cote est MESURÉE sur l'axe, qui porte la hauteur réelle du repère.
        self.au_fin("la droite y égale 4")
        bas_fig = float(G.ax.get_bottom()[1])
        g1 = self.para([("au loin : limite finie 4", WHITE),
                        ("⟹  horizontale  y = 4", VERT_OK)], 0, fs=25)
        self.lettres(g1)
        self.sous_cartes(g1, bas_fig, marge=0.36)
        self.play(FadeIn(g1, shift=UP * 0.12), run_time=0.5)

        # ⭐⭐ SECONDE LECTURE : LE MUR, et c'est la même courbe. Un sujet de bac donne
        # souvent une courbe qui a les deux, et c'est pour ça que celle-ci les a.
        self.au_mot("près de la droite ambre verticale")
        self.play(Create(self.g_mur(G, 1.0)), run_time=0.6)

        self.au_fin("la droite x égale 1")
        g2 = self.para([("en 1 : limite infinie", WHITE),
                        ("⟹  verticale  x = 1", VERT_OK)], 0, fs=25)
        self.lettres(g2)
        self.sous_cartes(g2, float(g1.get_bottom()[1]), marge=0.26)
        self.play(FadeIn(g2), run_time=0.45)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, 28, larg=None) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        # ⛔⛔ L'ÉNONCÉ ET LES CARTES SORTENT DE L'AUDIT, ET C'EST MESURÉ. `AUDIT=1`
        # cherche chaque nombre AFFICHÉ dans le texte de la voix ; l'écran écrit
        # « −2 » et la voix dit « moins 2 ». C'est la limite assumée de la série
        # (docstring de `lettres()`). ⭐ `lettres()` et non `sans_audit()` : avec
        # `AUDIT_TOUT=1` ces nombres redeviennent visibles.
        self.lettres(q)
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ LA COTE EST MESURÉE SUR LA PILE DE CARTES, ET LA LIGNE QUI SUIT EST LA
        # MESURE — pas un commentaire qui l'annonce (§ 5.2, règle 3).
        bas = min(float(c.get_bottom()[1]) for c in cartes)
        self.au_fin("une horizontale s'écrit toujours y égale quelque chose")
        g1 = self.para([("limite FINIE au loin", WHITE),
                        ("⟹  horizontale  y = −2", VERT_OK)], 0, fs=25)
        self.lettres(g1)
        self.sous_cartes(g1, bas, marge=0.26)
        self.play(FadeIn(g1), run_time=0.45)

        self.au_mot("La carte A écrit une verticale")
        g2 = self.para([("A : x = … est une verticale", ROUGE_ERREUR)], 0, fs=22)
        self.lettres(g2)
        self.sous_cartes(g2, float(g1.get_bottom()[1]), marge=0.24)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        # ⭐ La question dont la réponse N'EST PAS affichée : on répond en commentaire.
        self.commentaire("03-commentaire",
                         [("Et si  lim f(x) = +∞", WHITE),
                          ("quand  x → 3 :", WHITE),
                          ("quelle asymptote ?", JAUNE_TITRE)], y=1.2, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
