# lim_point_short.py
# EleveAI — Maths Tle spé — SHORT « Un mur, et la courbe s'envole » (9:16), ceinture
# BLANCHE. Micro : limite_fonction_point. Renvoie vers `terminale-lim-point`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/lim_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE ET CE SHORT NE REJOUENT JAMAIS LE MÊME EXEMPLE (règle 9 du § 3 de
# manim/REPRISE-limites-terminale.md, qu'AUCUN instrument ne vérifie). Le paysage
# travaille sur 120/d, 1/(x − 2)², 1/(x − 2), (x² − 4)/(x − 2), 3/(x − 1),
# (x² − 9)/(x − 3) et 1/(x + 1) ; ce short sur 2/(x − 5)² et 1/(x − 4) — aucun
# recoupement. ⭐ Et un short, une idée : le paysage FAIT MARCHER le point en lisant
# les deux valeurs à chaque pas ; ici on ne fait qu'une chose, voir le mur.
# ⚠️ Et la question ne porte PAS sur 2/(x − 5)², justement parce que la figure donne
# sa réponse : le carré y est visible, les deux branches montent, et la limite se lit.
# Elle porte sur 1/(x − 4) en 4⁺, c'est-à-dire sur le CÔTÉ — la seule chose que la
# figure du carré n'enseigne pas, puisqu'un carré rend les deux côtés identiques.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut (190 px par unité contre 60, facteur 3,2) : le repère devient une
#      ellipse et le rendu RÉUSSIT. `dry-limites.sh` le passe pour les six shorts ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage, alors que la
#      HAUTEUR d'un texte ne change pas : un texte y occupe trois fois plus de
#      largeur relative. ⭐ Donc **un short ne met pas sa légende DANS la figure, il
#      la met dessous** ;
#   4. ⛔⛔ et la marge utile s'arrête à x = ±2,115 : les GRADUATIONS d'un axe des
#      ordonnées posé au bord gauche du repère sortent du cadre sans un mot. D'où le
#      repère DÉCALÉ À DROITE (centre x = 0,15) et pas centré.
#
# ⛔⛔ LE MARCHEUR EST NU (`lire=False`), ET C'EST LE SOCLE QUI LE DEMANDE. Sa propre
#   docstring, mesurée au banc du 01/12 : « en 9:16 c'est plus serré encore — sur un
#   repère de 3,6 de large, les deux lectures sortent à essai n° 4/4 avec un
#   RECOUVREMENT : aucune des quatre places n'est libre ». ⭐ Le MOUVEMENT reste —
#   c'est le geste de la série — et les trois valeurs sont dites par la voix et
#   écrites SOUS la figure, où elles ont la place de se lire.
#
# ⚠️ Bonne réponse : A (§ 4.5 de REPRISE-limites-terminale.md).
#
# Rendu : MEDIA_SUFFIXE=-b bash manim/poste2/dry-limites.sh s4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans_short import ROUGE_LIM, EcransLimShort, P
from charte import *

# ⛔⛔ TROIS CARTES, JAMAIS QUATRE : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# tronque EN SILENCE. ⭐ Les deux leurres portent leur FAUSSE JUSTIFICATION, donc la
# bonne réponse est la PLUS COURTE (§ 4.6).
Q02 = (["La limite de 1/(x − 4)", "quand x → 4⁺ vaut :"],
       [("+∞",), ("−∞",), ("0",)],
       {}, "A")

# 2/(x − 5)² : le dénominateur est un CARRÉ, donc positif des deux côtés du mur
CARRE_INV = lambda x: 2.0 / ((float(x) - 5.0) ** 2)


class LimPointShort(EcransLimShort):
    nom_voix = "terminale-lim-point-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # garde « MARQUES » du dry run est DÉSARMÉ. ⛔ Tant que cette ligne vaut None, la
    # SYNCHRONISATION N'EST PAS MESURÉE.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_point_short_marques.json"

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
        SOCLE : `lim_ecrans.py` et `lim_ecrans_short.py` sont GELÉS depuis qu'un
        épisode est mesuré sur eux (§ 10.1, interdit n° 3), et une correction de socle
        périmerait toutes les planches faites. ⛔ C'est une duplication assumée, pas
        un oubli : le jour où le socle rouvre, elle y monte.
        ⚠️ Enfin, le garde `HORS-FENETRE` de `graphe` ne regarde QUE le premier tracé :
        on échantillonne donc la seconde branche ici, avec la même famille de
        marqueur, parce qu'une courbe coupée par le bord ne le dit à personne."""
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

        ⛔⛔ `cote` EST MESURÉE PAR L'APPELANT SUR LA PILE DE CARTES, jamais écrite en
        dur : trois shorts de la série voisine portaient le commentaire « sa cote est
        mesurée sur la pile de cartes de ce short » — **elle ne l'était pas**, et la
        phrase a dispensé trois lecteurs de vérifier (§ 5.2, règle 3).
        ⚠️ ET LE GARDE `BAS` DU SOCLE NE PASSE PAS ICI : il vit dans `sous()`, que les
        shorts n'appellent jamais — donc son zéro ne regarde AUCUN bloc de short
        (§ 5.2, point 5). On le refait, sur le bas utile du cadre RÉEL et sur la place
        de Ti-Margo, qui est posée à y = −3,45 par le socle."""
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
        # ⭐ Le titre ne contient pas la réponse de la question de ce short (+∞) :
        # contre-contrôle du § 4.3, fait un par un.
        self.entete("Un mur, et ça s'envole", fs=30)
        self.au_mot("Une valeur interdite")
        self.play(FadeIn(self.para([("Une valeur", WHITE),
                                    ("interdite,", WHITE),
                                    ("et la courbe", WHITE),
                                    ("s'envole", JAUNE_TITRE),
                                    ("le long du mur", JAUNE_TITRE)], 0.6, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : le mur, et le point qui monte ───────────────────
        self.ouvrir("01-image")
        # ⚠️ CENTRE ET CÔTÉ CHOISIS POUR LE 9:16, ET LE DÉCALAGE EST MESURÉ. La marge
        # utile est x ∈ [−2,115 ; 2,115]. Comme `xr` ne contient PAS zéro (le pôle est
        # en 5), `plan_axes` ancre l'axe des ordonnées sur `xr[0]`, donc au BORD GAUCHE
        # du repère — et ses graduations se posent ENCORE à gauche de ce bord. Centré
        # en 0 avec 3,5 de large, elles partaient à x = −2,07 et `BORDS=1` les sortait.
        # ⭐ Le repère est donc décalé à droite (centre 0,15, largeur 3,3) : les
        # graduations tiennent, et le bord droit reste à 1,8.
        # ⚠️ Le haut du repère s'arrête à 2,25 : le badge des ceintures descend à ~2,60.
        G = self.deux_branches(CARRE_INV, 5.0, (3.2, 6.8, 1), (-1.2, 9.0, 2),
                               0.5, 0.5, centre=(0.15, 0.75), w=3.3, h=3.0,
                               grad_x=(4, 6), grad_y=(4, 8))
        self.au_mot("Voici la fonction 2 sur x moins 5")
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.9)
        # ⭐ Le NOM reste sur sa courbe : un short se regarde une fois, et sans le nom
        # posé dessus l'élève n'a que la couleur.
        self.add(self.g_etiq_courbe(G, "2/(x − 5)²", x=3.9, fs=20))

        self.au_mot("La droite ambre en x égale 5 est un mur")
        self.play(Create(self.g_mur(G, 5.0)), run_time=0.6)

        # ⛔⛔ `FadeIn(M)` ET NON `FadeIn(M.pt)` : `g_effacer` teste l'appartenance à
        # la famille de la scène, et un enfant ajouté tout seul n'y figure pas sous le
        # nom du parent (docstring de `_g_inscrire`).
        self.au_mot("Regarde le point violet qui s'approche")
        M = self.g_marcheur(G, [3.5, 4.0, 4.5], lire=False)
        self.play(FadeIn(M), run_time=0.35)
        self.play(*M.vers(4.0), run_time=0.7)
        self.play(*M.vers(4.5), run_time=0.7)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        # ⛔ Et sa cote est MESURÉE sur le bas de la figure, pas devinée : la figure
        # est un VGroup(ax, etiq) dont les courbes sont des ATTRIBUTS, donc on
        # interroge l'axe, qui porte la hauteur réelle du repère.
        self.au_fin("elle vaut 8")
        bas_fig = float(G.ax.get_bottom()[1])
        g = self.para([("x = 5 est interdit", WHITE),
                       ("0,9  →  2  →  8  →  …", VIOLET_ACCENT)], 0, fs=28)
        self.lettres(g)
        self.sous_cartes(g, bas_fig, marge=0.45)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)

        self.au_fin("à gauche comme à droite")
        g2 = self.para([("2/(x − 5)² > 0 toujours", WHITE),
                        ("limite = +∞ des deux côtés", VERT_OK)], 0, fs=26)
        self.lettres(g2)
        self.sous_cartes(g2, float(g.get_bottom()[1]), marge=0.30)
        self.play(FadeIn(g2), run_time=0.45)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, 28, larg=None) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        # ⛔⛔ LES CARTES SORTENT DE L'AUDIT, ET C'EST MESURÉ. `AUDIT=1` cherche chaque
        # nombre AFFICHÉ dans le texte de la voix ; la carte C écrit « 0 » et la voix
        # dit « zéro ». C'est la limite assumée de la série (docstring de `lettres()`) :
        # l'écran écrit en chiffres ce que la voix dit en lettres. ⭐ `lettres()` et non
        # `sans_audit()` : avec `AUDIT_TOUT=1` ces nombres redeviennent visibles.
        self.lettres(q)
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ LA COTE EST MESURÉE SUR LA PILE DE CARTES, ET LA LIGNE QUI SUIT EST LA
        # MESURE — pas un commentaire qui l'annonce. Voir `sous_cartes`.
        bas = min(float(c.get_bottom()[1]) for c in cartes)
        # ⛔⛔ DEUX LIGNES SOUS LES CARTES, ET PAS CINQ — SUR TROIS MESURES SUCCESSIVES,
        # TOUTES SORTIES PAR MON PROPRE GARDE. Premier jet, cinq lignes : « le bloc
        # descend a −3,17 » puis « a −4,17 », avec deux `BORD` à la clé. Deuxième jet,
        # trois lignes : « a −3,35 », encore sous le plancher. La place réelle est
        # celle-ci, et elle est MESURÉE, pas estimée : le bas de la pile de cartes
        # tombe à −1,88 (une pile de trois cartes à deux lignes sous un énoncé de
        # deux lignes), le plancher de Ti-Margo est à −3,03, il reste 0,89 unité —
        # soit DEUX lignes.
        # ⭐⭐ Et mes deux premières estimations « à la main » donnaient −1,48 : c'est
        # exactement pourquoi la cote se MESURE sur les cartes et pourquoi le garde
        # existe. Un commentaire qui annonce une mesure sans la faire coûte plus cher
        # qu'un silence (§ 5.2, règle 3).
        # ⛔ Le remède n'est pas de rapetisser la police — « si le bloc descend trop
        # bas, c'est l'écran qu'il faut réécrire » (docstring de `sous()`). La voix,
        # elle, ne perd PAS un mot : elle dit les trois erreurs en entier (règle 3).
        # ⛔⛔⛔ PANNEAU — UNE ALARME CONNUE, NON CORRIGEE, ET C'EST VOULU (02/12/2026)
        #
        #     RAPETISSE 02b-reponse pose() facteur 0,72
        #     « x − 4 > 0 ⟹ 1/(x − 4) → +∞ »
        #
        # Cette ligne sort a 72 % de sa taille demandee. ⛔ NE LA CORRIGE PAS SANS
        # POUVOIR RE-RENDRE CE SHORT.
        #
        # POURQUOI ELLE RESTE : ce short est GELE. Sa voix fait 139,6 s, tres au-dessus
        # du plafond de 1 min 58 (118 s) que Frederic veut, et il attend sa decision.
        # Trois raisons de ne pas y toucher, et la troisieme est la vraie :
        #   1. une correction qu'on ne peut pas RE-RENDRE est une correction qu'on ne
        #      peut pas VERIFIER -- et le 02/12, quatre defauts francs et un mineur
        #      sont nes de correctifs non remesures ;
        #   2. le texte de ce short changera de toute facon : il faut lui retirer plus
        #      de 20 s de voix, et une coupe posee maintenant serait jetee ;
        #   3. ⛔⛔ ET SURTOUT ELLE MENTIRAIT DANS LES COMPTES. L'alarme disparaitrait
        #      du total et cet episode compterait comme assaini, alors qu'AUCUN OEIL
        #      ne l'aurait vu. C'est « un plantage ressemble a une correction » sous
        #      une autre forme : une baisse qui ne vient pas d'un progres.
        #
        # ⭐ LE REMEDE, LE JOUR OU CE SHORT DEGELE : couper la ligne en deux a la
        # fleche (« x − 4 > 0 » / « ⟹ 1/(x − 4) → +∞ »), puis RE-RENDRE et REGARDER.
        # ⭐ Et le panneau est ICI, pas dans un journal : un releve annexe ne sera
        # jamais relu, un commentaire au-dessus de la ligne, si.
        self.au_fin("x moins 4 est positif")
        g1 = self.para([("x − 4 > 0   ⟹   1/(x − 4) → +∞", VERT_OK)], 0, fs=25)
        self.lettres(g1)
        self.sous_cartes(g1, bas, marge=0.26)
        self.play(FadeIn(g1), run_time=0.45)

        self.au_mot("La carte B aurait raison pour 4 moins")
        g2 = self.para([("B : ce serait en 4⁻   ·   C : 1/0 ≠ 0", ROUGE_LIM)], 0,
                       fs=22)
        self.lettres(g2)
        self.sous_cartes(g2, float(g1.get_bottom()[1]), marge=0.24)
        self.play(FadeIn(g2), run_time=0.45)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        # ⭐ La question dont la réponse N'EST PAS affichée : on répond en commentaire.
        self.commentaire("03-commentaire",
                         [("Et en 4⁻,", WHITE),
                          ("par la gauche :", WHITE),
                          ("quelle limite ?", JAUNE_TITRE)], y=1.2, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
