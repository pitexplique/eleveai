# lim_asymptote_short.py
# EleveAI — Maths Tle spé — SHORT « La droite qu'elle ne quitte plus » (9:16),
# ceinture BLANCHE. Micro : limite_fonction_asymptote. Renvoie vers
# `terminale-lim-asymptote`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/lim_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE ET CE SHORT NE REJOUENT JAMAIS LE MÊME EXEMPLE (règle 9 du § 3 de
# manim/REPRISE-limites-terminale.md, qu'AUCUN instrument ne vérifie). Le paysage
# travaille sur 100 − 80e^(−0,4t), 2 + 1/x, (3x + 1)/(x − 1), 2 + (sin x)/x,
# 5/(x − 3) et (2x − 1)/(x + 2) ; ce short sur 20 + 60e^(−0,1t) et (x + 2)/(x + 1).
# ⚠️ ET LE CHOIX DE LA PREMIÈRE EST DÉLIBÉRÉ, PAS UN HASARD : c'est une exponentielle
# comme celle du paysage, mais elle DESCEND vers son asymptote au lieu de monter
# vers elle. Un élève qui n'a vu que la batterie monter vers 100 croit volontiers
# qu'une asymptote est un « plafond » ; ici c'est un plancher, et c'est la même
# notion. ⭐ Un short, une idée : le paysage montre le couloir se refermer, ce short
# ne fait qu'une chose, écrire l'équation sans se tromper de lettre.
# ⚠️ Et la question ne porte PAS sur la courbe affichée, justement parce que la figure
# donne sa réponse (le couloir ambre y est tracé autour de y = 20). Elle porte sur
# (x + 2)/(x + 1), où il faut TRANSFORMER l'écriture — ce que la figure n'enseigne pas.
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
#      cadre sans un mot. D'où le repère légèrement décalé à droite.
#
# ⛔⛔ LE MARCHEUR EST NU (`lire=False`), ET C'EST LE SOCLE QUI LE DEMANDE. Sa propre
#   docstring, mesurée au banc du 01/12 : « en 9:16 c'est plus serré encore — sur un
#   repère de 3,6 de large, les deux lectures sortent à essai n° 4/4 avec un
#   RECOUVREMENT ». ⚠️ Et ici une seconde raison s'ajoute : les trois températures
#   valent 56,39 · 33,39 · 22,99, donc la lecture écrirait des étiquettes de cinq
#   caractères — du bruit là où l'écran veut une hauteur.
#
# ⚠️ Bonne réponse : C (§ 4.5 de REPRISE-limites-terminale.md).
#
# Rendu : MEDIA_SUFFIXE=-b bash manim/poste2/dry-limites.sh s5

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans_short import ROUGE_LIM, EcransLimShort, P
from charte import *

# ⛔⛔ TROIS CARTES, JAMAIS QUATRE : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# tronque EN SILENCE.
# ⭐ LES TROIS CHOIX TIENNENT CHACUN SUR UNE LIGNE, ET C'EST UNE CONTRAINTE DE PLACE
# MESURÉE : en 9:16 une pile de trois cartes à DEUX lignes sous un énoncé de trois
# lignes descend à −2,2, et il ne reste plus qu'une ligne sous les cartes pour toute
# la réponse. Un choix d'une ligne tient si son texte reste sous ~20 caractères, ce
# qui est le cas des trois. ⭐ Les deux leurres portent quand même leur fausse
# justification, et la bonne réponse est la plus courte (§ 4.6).
Q02 = (["L'asymptote horizontale", "de (x + 2)/(x + 1) est :"],
       [("y = 2",), ("x = −1",), ("y = 1",)],
       {}, "C")

# la température du processeur, en degrés, t secondes après la fin du calcul
TEMP = lambda t: 20.0 + 60.0 * float(np.exp(-0.1 * float(t)))


class LimAsymptoteShort(EcransLimShort):
    nom_voix = "terminale-lim-asymptote-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # garde « MARQUES » du dry run est DÉSARMÉ. ⛔ La SYNCHRONISATION N'EST PAS
    # MESURÉE tant que cette ligne vaut None.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_asymptote_short_marques.json"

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
        # ⭐ Le titre ne contient pas la réponse de la question de ce short (y = 1) :
        # contre-contrôle du § 4.3, fait un par un.
        self.entete(("La droite qu'elle", "ne quitte plus"), fs=30)
        self.au_mot("Cette droite a un nom")
        self.play(FadeIn(self.para([("Elle descend,", WHITE),
                                    ("elle longe", WHITE),
                                    ("une droite,", WHITE),
                                    ("et elle ne s'en", JAUNE_TITRE),
                                    ("écarte plus", JAUNE_TITRE)], 0.6, fs=36),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : le couloir qui se referme ───────────────────────
        self.ouvrir("01-image")
        # ⚠️ CENTRE ET CÔTÉ CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115] et les graduations de l'axe des ordonnées se posent ENCORE à gauche
        # de l'axe. Le repère est donc légèrement décalé à droite et borné à 3,3 de
        # large. ⚠️ Son haut s'arrête à 2,25 : le badge des ceintures descend à ~2,60.
        G = self.graphe(TEMP, (-4.0, 42.0, 10), (-8.0, 92.0, 20),
                        centre=(0.15, 0.75), w=3.3, h=3.0, grad_x=(10, 30),
                        grad_y=(20, 80), trace=(0.0, 40.0))
        self.au_mot("Sa température vaut 20 plus 60 fois e puissance")
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.9)
        # ⭐ Le NOM reste sur sa courbe : un short se regarde une fois, et sans le nom
        # posé dessus l'élève n'a que la couleur.
        self.add(self.g_etiq_courbe(G, "T(t)", x=14.0, fs=20))

        # ⛔⛔ `FadeIn(M)` ET NON `FadeIn(M.pt)` : `g_effacer` teste l'appartenance à
        # la famille de la scène, et un enfant ajouté tout seul n'y figure pas sous le
        # nom du parent (docstring de `_g_inscrire`).
        self.au_mot("Regarde le point violet descendre")
        M = self.g_marcheur(G, [5.0, 15.0, 30.0], lire=False)
        self.play(FadeIn(M), run_time=0.35)
        self.play(*M.vers(15.0), run_time=0.7)
        self.play(*M.vers(30.0), run_time=0.7)

        # ⭐⭐ LE COULOIR : la bande y = 20 ± 5, et la droite y = 20. `depuis=22` ne
        # dessine la bande qu'à DROITE de 22 — c'est ce qui fait voir « à partir d'un
        # moment, elle ne la quitte plus ».
        self.au_mot("Je trace maintenant une bande ambre")
        self.play(FadeIn(self.g_couloir(G, 20.0, 5.0, depuis=22.0)), run_time=0.7)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16), et sa
        # cote est MESURÉE sur l'axe, qui porte la hauteur réelle du repère.
        self.au_fin("est une asymptote horizontale")
        bas_fig = float(G.ax.get_bottom()[1])
        g = self.para([("56°  →  33°  →  23°", VIOLET_ACCENT),
                       ("y = 20 : asymptote", VERT_OK)], 0, fs=27)
        self.lettres(g)
        self.sous_cartes(g, bas_fig, marge=0.40)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)

        # ⛔⛔ LA DÉCISION DE SÉRIE, TENUE ICI AUSSI (§ 4.1) : aucun écran ne dit « elle
        # ne la touche jamais » comme une règle. Le couloir se referme, il n'interdit
        # rien — et c'est `06-piege` du paysage qui le démontre sur une courbe qui
        # traverse la sienne.
        self.au_mot("elle ne s'en éloigne plus")
        # ⛔ DEUX LIGNES, PAS TROIS — ET C'EST MON PROPRE GARDE QUI L'A DIT. Premier
        # jet : trois lignes, et `BAS sous_cartes 01-image : le bloc descend a −3,30,
        # sous −3,03`. Sous la figure (qui s'arrête à −0,75) et au-dessus de Ti-Margo
        # il n'y a que 2,28 unités, pour DEUX légendes.
        g2 = self.para([("elle ne s'en éloigne plus,", WHITE),
                        ("et elle PEUT la toucher", ORANGE_RETENUE)], 0, fs=23)
        self.lettres(g2)
        self.sous_cartes(g2, float(g.get_bottom()[1]), marge=0.22)
        self.play(FadeIn(g2), run_time=0.45)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, 28, larg=None) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        # ⛔⛔ LES CARTES ET L'ÉNONCÉ SORTENT DE L'AUDIT, ET C'EST MESURÉ. `AUDIT=1`
        # cherche chaque nombre AFFICHÉ dans le texte de la voix ; l'écran écrit
        # « −1 » et la voix dit « moins 1 ». C'est la limite assumée de la série
        # (docstring de `lettres()`) : l'écran écrit en chiffres ce que la voix dit en
        # lettres. ⭐ `lettres()` et non `sans_audit()` : avec `AUDIT_TOUT=1` ces
        # nombres redeviennent visibles, donc l'inventaire reste possible.
        self.lettres(q)
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "C")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ LA COTE EST MESURÉE SUR LA PILE DE CARTES, ET LA LIGNE QUI SUIT EST LA
        # MESURE — pas un commentaire qui l'annonce (§ 5.2, règle 3).
        bas = min(float(c.get_bottom()[1]) for c in cartes)
        # ⛔⛔ TROIS LIGNES SOUS LES CARTES, ET PAS QUATRE — SUR DEUX MESURES DE MON
        # PROPRE GARDE. Premier jet, quatre lignes et un énoncé de trois lignes : « le
        # bloc descend a −3,18 » puis « a −3,60 ». La place réelle est celle-ci :
        # l'énoncé est passé à DEUX lignes (ce qui remonte la pile de cartes de 0,45),
        # la pile tombe alors vers −1,25, le plancher de Ti-Margo est à −3,03, il
        # reste donc environ 1,5 unité, soit TROIS lignes.
        # ⛔ Le remède n'est pas de rapetisser la police — « si le bloc descend trop
        # bas, c'est l'écran qu'il faut réécrire » (docstring de `sous()`). La voix ne
        # perd PAS un mot : elle démonte les deux leurres en entier (règle 3 du § 3).
        self.au_fin("1 plus 1 sur x plus 1")
        g1 = self.para([("x + 2 = (x + 1) + 1", WHITE),
                        ("=  1 + 1/(x + 1)", BLEU_CALCUL)], 0, fs=26)
        self.lettres(g1)
        self.sous_cartes(g1, bas, marge=0.26)
        self.play(FadeIn(g1), run_time=0.45)

        self.au_fin("donc la fraction tend vers 1")
        g2 = self.para([("1/(x + 1) → 0   ⟹   y = 1", VERT_OK)], 0, fs=25)
        self.lettres(g2)
        self.sous_cartes(g2, float(g1.get_bottom()[1]), marge=0.24)
        self.play(FadeIn(g2, scale=1.08), run_time=0.45)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        # ⭐ La question dont la réponse N'EST PAS affichée : on répond en commentaire.
        self.commentaire("03-commentaire",
                         [("Et son asymptote", WHITE),
                          ("VERTICALE,", WHITE),
                          ("celle en x = … ?", JAUNE_TITRE)], y=1.2, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
