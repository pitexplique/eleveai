# lim_point.py
# EleveAI — Maths Tle spé — paysage « Le robinet goutte à goutte : combien de temps
# pour remplir ? » (16:9), ceinture VERTE. Micro du coach : limite_fonction_point
# (notion limite_fonction). Épisode 4 sur 6 de la série « LIMITES DE FONCTIONS ».
# Centre : nature-ecologie (liste fermée lib/videos/centres-interet.ts).
#
# ⭐⭐ POURQUOI CET ÉPISODE PASSE AVANT LES AUTRES SI LE TEMPS MANQUE : son micro,
# `limite_fonction_point`, est le DEUXIÈME plus demandé en remédiation du programme de
# terminale spé — 3 renvois de prérequis tombent dedans (§ 1 de
# manim/REPRISE-limites-terminale.md).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, la cuve de 120 L, et l'accroche « un trou dans le
#                     domaine, et deux côtés » ;
#   · 01-situation  : t(d) = 120/d, trois débits lus sur la courbe ;
#   · 02-idee       : LE MUR — le marcheur descend d vers 0 et la lecture s'envole ;
#   · 03-theoreme   : les deux chemins, et LE SIGNE DU DÉNOMINATEUR qui décide ;
#   · 04/04b        : question-pause n° 1 (lim 1/(x − 2)² en 2 → réponse C) ;
#   · 05-appliquer  : 1/(x − 2) à gauche PUIS à droite de 2 — deux réponses ;
#   · 06-piege      : ⛔⛔ 0/0 — (x² − 4)/(x − 2) en 2 vaut 4, pas l'infini ;
#   · 07/07b        : question-pause n° 2 (lim 3/(x − 1) en 1⁻ → réponse B) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — (x² − 9)/(x − 3) en 3, et 1/(x + 1) en −1⁺ et −1⁻ ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/lim_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici — et ce socle est GELÉ depuis que des
#   épisodes sont mesurés dessus.
# ⚠️ Bonne réponse : 04 → C, 07 → B (§ 4.5 de REPRISE-limites-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ LES DEUX ÉCRANS DE QUESTION NE PORTENT AUCUNE COURBE, ET C'EST UN ARBITRAGE
#   PESÉ, PAS UN OUBLI :
#   · `04-question` : la courbe de 1/(x − 2)² tracée là MONTRE les deux branches qui
#     s'envolent, donc elle donne la réponse C à l'œil. Et la courbe de 1/(x − 2),
#     posée à sa place, ferait paraître JUSTE le leurre B (« −∞ d'un côté, +∞ de
#     l'autre »), qui est précisément l'erreur visée. Les deux figures possibles
#     trichent, chacune dans un sens.
#   · `07-question` : la courbe de 3/(x − 1) montre la branche de gauche qui plonge —
#     c'est la réponse B, affichée.
#   ⭐ Donc la colonne de gauche porte LES DONNÉES et rien d'autre : la fonction, et
#     ce que la notation « 1⁻ » veut dire (une droite graduée et une flèche qui
#     s'approche de 1 par la gauche). La courbe arrive en `04b` et `07b`, où elle
#     PROUVE au lieu de souffler. C'est la leçon de `der_formules.py` (ses `07`/`07b`).
#
# ⛔⛔ ET LA RÈGLE N° 2 DU § 5.2 EST APPLIQUÉE À LA LETTRE : un `b-reponse` ne fait
#   JAMAIS de `clear()` (voulu : il garde les cartes), donc il hérite de TOUT ce que la
#   question a posé à gauche. Les deux `question_*()` RENDENT leurs objets
#   (`cartes, pause, rebours, fig_q`), et la réponse les efface AVANT de tracer.
#
# ⛔⛔ CAUSE N° 4 (§ 5.2) — « un texte posé sur une figure n'est vu par PERSONNE » :
#   sur `04b` et `07b` les cartes occupent la colonne de droite, donc la figure ET le
#   texte doivent tenir dans la moitié gauche. La figure est bornée à x ∈ [−6,4 ; −2,6]
#   (centre −4,5, largeur 3,8) et le texte part de x0 = −2,45 : 0,15 de blanc entre les
#   deux, et aucune cote n'est écrite en dur dans `reponse_*` — elles sont MESURÉES sur
#   la pile de cartes que le socle vient de poser.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   MEDIA_SUFFIXE=-b bash manim/poste2/dry-limites.sh e4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans import ROUGE_LIM, CompteARebours, EcransLim, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-limites.py`.
# ⛔ Elles ne sont recopiées nulle part.
# ⛔⛔ TROIS CARTES, JAMAIS QUATRE : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# tronque EN SILENCE — une quatrième carte ne serait jamais affichée et rien ne le
# dirait.
# ⭐ Les deux leurres portent leur FAUSSE JUSTIFICATION, celle qu'un élève écrit
# vraiment, donc la bonne réponse est la PLUS COURTE des trois (§ 4.6) : un leurre qui
# porte sa raison est un meilleur leurre ET il est plus long.
# ⛔ LE LEURRE B TIENT SUR UNE SEULE LIGNE, ET C'EST MESURÉ. Sur deux lignes
# (« −∞ d'un côté, / +∞ de l'autre »), sa carte était PLUS HAUTE que ses deux
# voisines — le seul cas sur les 18 questions de la série. Un élève élimine alors ce
# leurre SANS LIRE, et passe de 1 chance sur 3 à 1 sur 2. ⭐ L'erreur visée est
# intacte : donner DEUX valeurs de signes contraires là où le carré du dénominateur
# en impose une seule.
#
# ⛔⛔ ET LA PREMIÈRE VERSION DE CETTE CORRECTION A CASSÉ LA QUESTION, EN SILENCE :
# le commentaire avait été écrit À L'INTÉRIEUR de la liste, juste après
# `("−∞ et +∞",)`. Il a avalé la VIRGULE, et la liste est devenue
# `[("0",), ("−∞ et +∞",) ("+∞",)]` — Python y lit un APPEL de tuple, qui aurait levé
# `TypeError: 'tuple' object is not callable` au rendu.
# ⭐⭐ `ast.parse` répondait « syntaxe OK » : c'est la leçon du `bash -n` de cette
# nuit, repayée dans un autre langage. **Un commentaire se met AU-DESSUS, jamais au
# milieu d'une structure.** Ce qui l'a trouvée : le compteur du vérificateur, qui
# annonçait « 17 questions lues sur 18 » — le zéro portait sur un échantillon dont
# la seule question qui comptait était absente.
# ⭐⭐ TROIS LIGNES, ET LE GESTE N'EST PAS « couper en deux » MAIS « couper en PLUS
# de lignes ». Sur deux lignes l'enonce rapetissait encore (0,76 et 0,73) : c'est la
# SECONDE ligne, la plus longue, qui fixait la reduction. ⛔ Aucun mot retire, ni le
# texte ni la voix touches. ⚠️ Une ligne de plus rend la tete plus haute : BAS et
# RECOUVREMENT se remesurent sur la question ET sur sa reponse, que `q_tete` sert
# toutes les deux.
Q04 = (["La limite de 1/(x − 2)²", "quand x tend vers 2", "vaut :"],
       [("0",), ("−∞ et +∞",), ("+∞",)],
       {"fs_enonce": 32}, "C")

Q07 = (["La limite de 3/(x − 1)", "quand x tend vers 1⁻", "vaut :"],
       [("+∞",), ("−∞",), ("3",)],
       {"fs_enonce": 32}, "B")

# le temps de remplissage, en minutes, pour un débit de d litres par minute
ROB = lambda d: 120.0 / float(d)
# 1/(x − 2)² : le dénominateur est un CARRÉ, donc positif des deux côtés
CARRE_INV = lambda x: 1.0 / ((float(x) - 2.0) ** 2)
# 1/(x − 2) : le même pôle, mais le dénominateur CHANGE DE SIGNE
INV = lambda x: 1.0 / (float(x) - 2.0)
# (x² − 4)/(x − 2) = x + 2 sur tout son domaine. ⭐ On trace x + 2 : c'est la MÊME
# fonction partout où elle est définie, et le trou en 2 est dessiné à part.
TROU = lambda x: float(x) + 2.0
# 3/(x − 1) : numérateur positif FIXE, dénominateur qui change de signe en 1
TROIS = lambda x: 3.0 / (float(x) - 1.0)


class LimPoint(EcransLim):
    nom_voix = "terminale-lim-point"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # garde « MARQUES » du dry run est DÉSARMÉ. ⛔ Tant que cette ligne vaut None, la
    # SYNCHRONISATION N'EST PAS MESURÉE : les zéros de RETARD et d'AUDIT-AVANCE sont
    # muets PAR CONSTRUCTION, et les annoncer comme un acquittement serait une faute.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_point_marques.json"

    # ── les figures à deux branches ─────────────────────────────────────────

    def deux_branches(self, f, a, xr, yr, eps_g, eps_d, **kw):
        """Un repère et la courbe de `f` DE PART ET D'AUTRE de son pôle `a`.

        ⛔⛔ POURQUOI DEUX TRACÉS ET PAS UN : `graphe` trace UN intervalle. Une courbe
        tracée à travers son pôle relie les deux branches par un trait quasi vertical
        — c'est-à-dire qu'elle dessine, au milieu de la figure, exactement ce que
        l'épisode enseigne à ne pas croire : que la fonction « passe » par l'infini.
        ⭐ La seconde branche passe par `_g_inscrire` : sans ça elle ne serait dans
        AUCUN des quatre registres que `g_effacer` connaît (`G.ax`, `G.etiq`,
        `G.courbes`, `G.etiquettes`), et elle SURVIVRAIT à l'écran suivant. C'est la
        cause n° 1 des douze défauts visuels de la série voisine (§ 5.2, règle 1).
        ⚠️ Et le garde `HORS-FENETRE` de `graphe` ne regarde QUE le premier tracé : on
        échantillonne donc la seconde branche ici, avec la même famille de marqueur,
        parce qu'une courbe coupée par le bord ne le dit à personne."""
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

    def bande_milieu(self, cartes):
        """La bande de texte des ECRANS DE REPONSE : entre la figure et les cartes.

        ⛔⛔ RIEN N'EST ECRIT EN DUR ICI, ET C'EST LA REGLE 3 DU § 5.2 (six des douze
        defauts visuels de la serie voisine venaient d'un nombre ecrit a la main dans
        un `reponse_*()`). Les trois cotes rendues sont MESUREES, et les voici :
          · `xm` = le bord GAUCHE de la pile de cartes, moins 0,25 — interroge sur les
            cartes que le socle vient de poser, donc juste quelle que soit la largeur
            demandee a `q_tete` ;
          · `y0` = le haut utile du cadre REEL, lu par `_bornes_cadre()` du socle (et
            non un ±4,0 du 16:9 recopie) ;
          · `x0` = la borne droite de la figure, deduite de `XL`.
        ⭐ Et le commentaire ne promet aucune mesure qu'il ne fasse : les trois lignes
        ci-dessous SONT la mesure."""
        xm = min(float(c.get_left()[0]) for c in cartes) - 0.25
        _bx, by = self._bornes_cadre()
        return xm, by - 0.62

    def sous_milieu(self, mob, precedent, xm, buff=0.26, x0=-2.35):
        """Poser un bloc SOUS le precedent dans la bande du milieu, borne a droite.

        ⛔ `sous()` du socle borne a `BORD_X` (6,6) : utilise ici, il laisserait un
        bloc courir SOUS les cartes. On borne donc a `xm`, mesure sur les cartes.
        ⛔⛔ ET LE GARDE `BAS` DE `sous()` NE S'APPLIQUE PAS A CE CHEMIN : un bloc qui
        descend sans que personne ne le dise est exactement ce que le § 5.2 reproche.
        On le refait donc ici, avec le bas utile du cadre REEL."""
        mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        if mob.get_right()[0] > xm:
            mob.scale_to_fit_width(xm - x0)
            mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        _bx, by = self._bornes_cadre()
        if mob.get_bottom()[1] < -by + 0.45:
            print(f"BAS sous_milieu {getattr(self, '_cle_voix', '?')} : le bloc "
                  f"descend a {float(mob.get_bottom()[1]):.2f}, sous "
                  f"{-by + 0.45:.2f} (bas utile du cadre reel {-by:.3f})", flush=True)
        return mob

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Limites de fonctions", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("une cuve de 120 litres")
        h = self.lettres(self.t("120 litres à remplir", 42, ORANGE_RETENUE))
        self.play(FadeIn(h.move_to(P(-0.6, 1.25))))
        # ⭐ L'ACCROCHE, et elle paraît TÔT — vers 8 s de voix, comme le § 4.3 le
        # demande. ⛔ Elle ne contient la réponse d'aucune des deux questions-pauses
        # (contre-contrôle du § 4.3 : 04 → +∞, 07 → −∞).
        self.au_mot("Un trou dans le domaine, et deux côtés")
        a = self.t("un trou dans le domaine, et deux côtés", 34, GREY_A, larg=10.4)
        self.play(FadeIn(a.move_to(P(-0.6, 0.35)), shift=UP * 0.12))
        self.au_mot("combien de temps faut-il pour remplir")
        b = self.t("combien de temps pour remplir ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.75)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def cuve(self, xr=(-0.6, 6.4, 1), yr=(-10, 72, 10), grad_x=(2, 4, 6),
             grad_y=(20, 60), trace=(1.75, 6.2)):
        """Le repère du robinet : le temps de remplissage en fonction du débit.
        ⚠️ Le tracé démarre à 1,75 et pas à 0 : t(d) = 120/d vaut 68,6 en 1,75 et il
        EXPLOSE avant 0 — le garde `HORS-FENETRE` du socle le dirait, à juste titre.
        ⚠️ Et `xr` commence AVANT zéro, délibérément : sinon l'axe des ordonnées se
        colle au bord gauche du repère, les graduations lui prennent la place, et la
        lecture du marcheur part à DROITE, c'est-à-dire PAR-DESSUS la courbe —
        `_g_etiq` ne compare qu'aux textes, jamais aux tracés (§ 5.1 du socle)."""
        return self.graphe(ROB, xr, yr, grad_x=grad_x, grad_y=grad_y, trace=trace)

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le robinet de Léa", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.cuve()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        sec = self.t("d : litres par minute", 24)
        sec.next_to(G.ax.c2p(4.0, -10), DOWN, buff=0.16)
        mnt = self.t("temps (min)", 24, BLEU_CALCUL)
        # ⛔⛔ CORRIGE LE 06/12, ET AUCUN INSTRUMENT NE POUVAIT LE DIRE.
        # A la hauteur 66 la COURBE passe en d = 120/66 = 1,818, c'est-a-dire
        # EN PLEIN DANS l'etiquette : le trace coupait « (min) » en deux, et le
        # premier point (2 ; 60) se posait juste dessous. ⭐ La raison est ecrite
        # dans la docstring de `cuve()` elle-meme : « `_g_etiq` ne compare qu'aux
        # textes, jamais aux traces ». Trouve A L'IMAGE, nulle part ailleurs.
        # ⭐ Remede : la legende monte AU-DESSUS du repere, ou le trace ne va pas
        #   (il demarre a d = 1,75, soit y = 68,6 < 72). Elle y devient en plus
        #   SURVEILLEE : la-haut elle ne peut plus croiser qu'un TEXTE, et un
        #   texte, lui, a ses gardes.
        mnt.next_to(G.ax.c2p(0, 72), UP, buff=0.12)
        mnt.shift(RIGHT * (mnt.width / 2 + 0.05))
        self.play(FadeIn(self.sans_audit(sec)), FadeIn(self.sans_audit(mnt)))

        self.au_mot("le temps de remplissage est 120 divisé par d")
        self.play(Create(G.cf), run_time=0.9)
        b1 = self.pile([self.t("une cuve de 120 L", 30),
                        self.t("t(d) = 120/d", 36, BLEU_CALCUL)], 2.3)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("il faut 20 minutes")
        self.play(FadeIn(self.g_pt(G, 6.0, 20.0, BLEU_CALCUL), scale=2), run_time=0.3)
        b2 = self.sous(self.lettres(self.t("6 L/min  →  20 min", 30)), b1)
        self.play(FadeIn(b2))

        self.au_fin("il faut 30 minutes")
        self.play(FadeIn(self.g_pt(G, 4.0, 30.0, BLEU_CALCUL), scale=2), run_time=0.3)
        b3 = self.sous(self.lettres(self.t("4 L/min  →  30 min", 30)), b2)
        self.play(FadeIn(b3))

        self.au_fin("il faut déjà 60 minutes")
        self.play(FadeIn(self.g_pt(G, 2.0, 60.0, ORANGE_RETENUE), scale=2), run_time=0.3)
        b4 = self.sous(self.lettres(self.t("2 L/min  →  60 min", 30, ORANGE_RETENUE)),
                       b3)
        self.play(FadeIn(b4))

        self.au_mot("et si le débit s'effondre")
        fin = self.sous(self.pile([self.t("et si le débit", 28, JAUNE_TITRE),
                                   self.t("s'effondre ?", 28, JAUNE_TITRE)], 0), b4,
                        buff=0.28)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le mur du zéro", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ FENÊTRE ÉLARGIE VERS LE HAUT, ET C'EST NÉCESSAIRE : le marcheur descend
        # jusqu'à d = 1, où le temps vaut 120 min. Avec la fenêtre de `01-situation`
        # (qui s'arrête à 72) le garde `HORS-FENETRE` de `g_marcheur` crierait sur
        # deux pas sur quatre — et il vaut mieux l'éviter que l'entendre.
        # ⚠️ Les graduations sont CHOISIES POUR NE PAS TOMBER SOUS LES LECTURES du
        # marcheur : il lit 20, 40, 80 puis 120 en ordonnée, et 6, 3, 1,5 puis 1 en
        # abscisse. Une graduation « 3 » ou « 40 » aurait occupé exactement la place
        # d'une lecture, et `_g_etiq` l'aurait poussée d'un cran (PLACE n° 2/4).
        G = self.cuve(xr=(-0.8, 6.6, 1), yr=(-20, 140, 20), grad_x=(4,),
                      grad_y=(60, 100), trace=(0.92, 6.4))
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_fleche_infini(G, "y", 1)), run_time=0.4)

        # ⭐⭐ LE GESTE DE LA SÉRIE : le marcheur, et ses deux lectures sur les axes.
        # ⛔⛔ On joue l'objet RENDU, pas ses morceaux (`FadeIn(M)` et non
        # `FadeIn(M.pt)`) : `g_effacer` teste l'appartenance à la famille de la scène,
        # et un enfant ajouté tout seul n'y figure pas sous le nom du parent (§ 5.2,
        # règle 1 ; docstring de `_g_inscrire`).
        self.au_fin("le temps est 20 minutes")
        M = self.g_marcheur(G, [6.0, 3.0, 1.5, 1.0])
        self.play(FadeIn(M), run_time=0.4)
        b1 = self.pile([self.t("6 L/min  →  20 min", 28, VIOLET_ACCENT)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("le temps double, 40 minutes")
        self.play(*M.vers(3.0), run_time=0.9)
        b2 = self.sous(self.lettres(self.t("3 L/min  →  40 min", 28, VIOLET_ACCENT)),
                       b1)
        self.play(FadeIn(b2))

        self.au_fin("il faut 80 minutes")
        self.play(*M.vers(1.5), run_time=0.9)
        b3 = self.sous(self.lettres(self.t("1,5 L/min  →  80 min", 28, VIOLET_ACCENT)),
                       b2)
        self.play(FadeIn(b3))

        self.au_fin("on est à 120 minutes")
        self.play(*M.vers(1.0), run_time=0.9)
        b4 = self.sous(self.lettres(self.t("1 L/min  →  120 min", 28, VIOLET_ACCENT)),
                       b3)
        self.play(FadeIn(b4))

        # ⭐⭐ LE MUR : la verticale d = 0, en ambre. C'est « la limite est infinie en
        # a », VUE. ⛔ Et la série ne dit JAMAIS « la courbe devient verticale » : elle
        # dit « elle s'envole le long du mur », et elle montre le mur.
        self.au_mot("La droite ambre, en d égale zéro, est un mur")
        self.play(Create(self.g_mur(G, 0.0)), run_time=0.7)
        b5 = self.sous(self.lettres(self.pile([
            self.t("d = 0 est un MUR :", 28, ORANGE_RETENUE),
            self.t("interdit, et jamais franchi", 26, ORANGE_RETENUE)], 0)),
            b4, buff=0.28)
        self.play(FadeIn(b5))

        self.au_fin("est plus l'infini")
        b6 = self.sous(self.lettres(self.t("t(d) → +∞  quand d → 0⁺", 30, VERT_OK)),
                       b5, buff=0.28)
        self.play(FadeIn(b6, scale=1.1))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le signe décide", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE FIGURE ICI, ET C'EST MESURÉ : cet écran porte SIX lignes de règle.
        # Dans la colonne de droite (4,4 de large) elles tombent sous 20 px, illisibles
        # sur un téléphone — et un bloc rapetissé ne se voit nulle part ailleurs qu'à
        # l'image. Elles prennent donc toute la largeur.
        # ⭐ La figure a servi à `02-idee` : elle a fait son travail, et le propos de
        # cet écran est une RÈGLE, pas une lecture.
        self.au_mot("il y a deux chemins")
        d = self.lettres(self.t("deux chemins :  x → a⁻   et   x → a⁺", 38, JAUNE_TITRE,
                                larg=11.0))
        self.play(FadeIn(d.move_to(P(-0.4, 2.5))))

        # ⛔ Une ligne, un repère : sans cela les règles paraissent d'un coup, et leurs
        # symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("numérateur ≠ 0  et  dénominateur → 0  ⟹  limite INFINIE",
                   "la limite est infinie", BLEU_CALCUL, 34),
                  ("et c'est le SIGNE du dénominateur qui donne celui de la limite",
                   "c'est le signe du dénominateur qui décide", JAUNE_TITRE, 32),
                  ("dénominateur → 0 en restant positif  ⟹  +∞",
                   "donne plus l'infini", VERT_OK, 34),
                  ("dénominateur → 0 en restant négatif  ⟹  −∞",
                   "donne moins l'infini", VERT_OK, 34),
                  ("un CARRÉ au dénominateur est positif des deux côtés",
                   "une seule étude suffit", ORANGE_RETENUE, 32)]
        bloc = VGroup(*[self.t(s, fs, c, larg=11.0) for s, _, c, fs in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.05))
        self.lettres(bloc)
        for l, (_, mot, _c, _fs) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE DE GAUCHE PORTE LES DONNÉES, JAMAIS LE VERDICT — et ici elle
        # ne porte AUCUNE courbe : voir l'en-tête du fichier. Les deux figures
        # possibles trichent, chacune dans un sens. Ce qui reste est la donnée pure :
        # la fonction, et le calcul qui montre que le dénominateur s'annule.
        self.au_mot("La limite de 1 sur x moins 2")
        f1 = self.gauche(self.lettres(self.t("f(x) = 1/(x − 2)²", 48, BLEU_CALCUL)),
                         1.55, xmax=1.7)
        calc = self.gauche(self.lettres(self.t("en x = 2 :   2 − 2 = 0", 34)), 0.25,
                           xmax=1.7)
        den = self.gauche(self.t("le dénominateur s'annule", 30, GREY_A), -0.85,
                          xmax=1.7)
        fig_q = VGroup(f1, calc, den)
        self.play(FadeIn(f1), run_time=0.4)
        self.play(FadeIn(calc), FadeIn(den), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        # DOUBLE INTERDIT : LES CARTES SORTENT DE L'AUDIT, ET C'EST MESURE. `AUDIT=1`
        # cherche chaque nombre AFFICHE dans le texte de la voix ; la carte A de 04
        # ecrit « 0 » et la voix dit « zero », donc le dry run du 01/12 a sorti
        # `AUDIT-ABSENT 04-question 0`. C'est la limite assumee de la serie, decrite
        # dans la docstring de `lettres()` : l'ecran ecrit en chiffres ce que la voix
        # dit en lettres. ETOILE `lettres()` et non `sans_audit()` : avec
        # `AUDIT_TOUT=1` ces nombres redeviennent visibles, donc l'inventaire de ce que
        # l'audit ne couvre pas reste possible.
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "C")
        # ⭐ LA RÈGLE SANS EXCEPTION (§ 5.2, règle 2) : une `question_*()` REND ses
        # objets à son appelant, et la réponse les efface avant de tracer.
        return cartes, pause, rebours, fig_q

    def reponse_1(self, cartes, pause, rebours, fig_q):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # DOUBLE INTERDIT : UN ECRAN DE REPONSE NE FAIT PAS DE `clear()` : il herite
        # de tout ce que l'ecran de question a pose. Sans cet effacement, la figure de
        # preuve se tracerait PAR-DESSUS les trois lignes de donnees (SS 5.2, regle 2).
        self.play(FadeOut(fig_q), run_time=0.3)
        xm, y0 = self.bande_milieu(cartes)

        self.au_fin("il est strictement positif des deux côtés")
        b1 = self.gauche(self.lettres(self.t("(x − 2)² > 0", 42, VERT_OK)), y0,
                         xmax=xm, x0=-2.35)
        self.play(FadeIn(b1, scale=1.1))

        # ETOILE LA FIGURE ARRIVE MAINTENANT, ET ELLE PROUVE. Elle est bornee a la
        # moitie gauche de la moitie gauche : centre -4,6 et largeur 4,2, donc elle
        # s'arrete a x = -2,5 -- et la bande de texte part de -2,35. C'est la cause
        # n. 4 du SS 5.2, celle qu'aucun instrument ne voit : `BORDS` ne regarde que
        # le cadre, `RECOUVREMENT` ne compare que des blocs de TEXTE entre eux.
        # DOUBLE INTERDIT : LE MARCHEUR EST NU (`lire=False`), SUR UNE MESURE, PAS PAR
        # GOUT. Avec ses lectures, le dry run du 01/12 a sorti ici
        # `RECOUVREMENT marcheur_y 0,444 : aucune des 4 places n'est libre` plus quatre
        # `PLACE` dont un A BOUT (4/4) : sur un repere de 4,2 de large, il n'y a pas de
        # couloir libre a gauche de l'axe des ordonnees. C'est exactement ce que le
        # socle annonce dans la docstring de `g_marcheur`. ETOILE Le MOUVEMENT reste --
        # c'est le geste de la serie -- et les trois valeurs lues sont DITES par la
        # voix et ECRITES dans la bande du milieu, ou elles ont la place de se lire.
        self.au_mot("Marchons sur la branche de droite")
        G = self.deux_branches(CARRE_INV, 2.0, (-1.2, 4.4, 1), (-1.2, 8.0, 2),
                               0.37, 0.37, centre=(-4.6, -0.1), w=4.0, h=3.5,
                               grad_x=(1, 3), grad_y=(2, 5))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.8)
        self.play(Create(self.g_mur(G, 2.0)), run_time=0.4)
        M = self.g_marcheur(G, [4.0, 3.0, 2.5, 2.4], lire=False)
        self.play(FadeIn(M), run_time=0.4)

        self.au_fin("elle vaut 1")
        self.play(*M.vers(3.0), run_time=0.8)
        v1 = self.sous_milieu(self.lettres(self.t("en 3 :   1", 30, VIOLET_ACCENT)),
                              b1, xm)
        self.play(FadeIn(v1))
        self.au_fin("elle vaut 4")
        self.play(*M.vers(2.5), run_time=0.8)
        v2 = self.sous_milieu(self.lettres(self.t("en 2,5 :   4", 30, VIOLET_ACCENT)),
                              v1, xm, buff=0.16)
        self.play(FadeIn(v2))
        self.au_fin("elle vaut 6 virgule 25")
        self.play(*M.vers(2.4), run_time=0.8)
        v3 = self.sous_milieu(self.lettres(self.t("en 2,4 :   6,25", 30,
                                                  VIOLET_ACCENT)), v2, xm, buff=0.16)
        self.play(FadeIn(v3))

        self.au_mot("À gauche, c'est exactement pareil")
        b2 = self.sous_milieu(
            VGroup(self.t("à gauche : le MIROIR", 28, ORANGE_RETENUE),
                   self.t("le carré efface le signe", 26, ORANGE_RETENUE)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.14), v3, xm, buff=0.30)
        self.play(FadeIn(b2))

        self.au_mot("La carte A croit qu'un carré rend petit")
        a = self.sous_milieu(VGroup(
            self.t("A : un carré rend PLUS petit,", 25, ROUGE_LIM),
            self.t("donc le quotient plus grand", 25, ROUGE_LIM),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), b2, xm, buff=0.28)
        self.play(FadeIn(a))
        self.au_mot("la carte B confond")
        bb = self.sous_milieu(self.lettres(
            VGroup(
                self.t("B : c'est 1/(x − 2)", 25, ROUGE_LIM),
                self.t("qui change de signe", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10)), a, xm, buff=0.20)
        self.play(FadeIn(bb))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sans le carré, tout change", 38)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("prenons la fonction 1 sur x moins 2, sans carré")
        # ⚠️ Les graduations ÉVITENT les lectures du marcheur : il lit 1, 1,5 puis 1,8
        # en abscisse et −1, −2 puis −5 en ordonnée. Une graduation « 1 » ou « −5 »
        # aurait occupé la place exacte d'une lecture.
        G = self.deux_branches(INV, 2.0, (-0.4, 4.4, 1), (-7.0, 7.0, 2), 0.2, 0.2,
                               grad_x=(3, 4), grad_y=(2, 6))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.9)
        self.play(Create(self.g_mur(G, 2.0)), run_time=0.4)
        # ⭐ La valeur du mur est posée AVANT le marcheur : le registre d'étiquettes
        # est alors occupé, donc la lecture en 1,8 s'écartera d'elle-même au lieu de
        # lui tomber dessus.
        self.play(FadeIn(self.g_valeur_axe(G, "x", 2.0, "2", ORANGE_RETENUE)),
                  run_time=0.3)
        b1 = self.pile([self.t("f(x) = 1/(x − 2)", 36, BLEU_CALCUL)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("x moins 2 est négatif")
        b2 = self.sous(self.lettres(self.t("à gauche : x − 2 < 0", 30)), b1)
        self.play(FadeIn(b2))

        # ⛔⛔ CE MARCHEUR EST NU (`lire=False`), ET C'EST UNE CORRECTION MESURÉE À
        # L'IMAGE (02/12/2026, écran `05-appliquer` regardé un par un).
        # Avec sa lecture, l'étiquette « 1,8 » tombait SOUS L'AXE à 0,2 unité du mur
        # ambre de x = 2 : le trait vertical la TRAVERSAIT et la graduation « 2 » se
        # posait dessus. Trois objets au même endroit, et le nombre se lisait « 1|8 ».
        # ⛔ Aucun garde ne le voit : `BORDS` ne crie pas (rien ne dépasse du cadre),
        # `RECOUVREMENT` ne compare que des blocs de TEXTE entre eux, jamais un texte
        # et un trait. C'est la CAUSE 4 du § 5.2, celle dont la note dit qu'elle n'a
        # pas de remède automatique — seul l'œil la voit.
        # ⭐ Pourquoi `lire=False` plutôt que déplacer l'étiquette : à 0,2 unité du
        # mur il n'y a PAS de place, et la déplacer la mettrait ailleurs sans dire
        # qu'elle a bougé. Le mur marque déjà x = 2, la position du point montre
        # l'approche, et la voix dit les trois valeurs. ⚠️ Deux autres marcheurs de
        # cet épisode sont déjà nus pour une raison mesurée du même ordre.
        self.au_mot("Marchons : en 1, la fonction vaut moins 1")
        M = self.g_marcheur(G, [1.0, 1.5, 1.8], lire=False)
        self.play(FadeIn(M), run_time=0.4)
        self.au_fin("elle vaut moins 2")
        self.play(*M.vers(1.5), run_time=0.8)
        self.au_fin("elle vaut moins 5")
        self.play(*M.vers(1.8), run_time=0.8)

        self.au_fin("la limite à gauche est moins l'infini")
        b3 = self.sous(self.lettres(self.t("lim en 2⁻  =  −∞", 32, VERT_OK)), b2,
                       buff=0.28)
        self.play(FadeIn(b3, scale=1.1))

        # ⭐⭐ LE SECOND MARCHEUR EST NU (`lire=False`), ET C'EST UN ARBITRAGE MESURÉ.
        # Ses lectures en abscisse tomberaient à 2,2 et 2,13, soit à moins de 0,3
        # unité Manim des lectures du premier (1,8) : `_g_etiq` les pousserait d'un
        # cran, puis d'un autre, et la figure se remplirait de nombres décalés.
        # ⭐ Le mouvement reste — c'est le geste de la série — et les trois valeurs
        # sont DITES par la voix et écrites dans la colonne, où elles se lisent.
        self.au_mot("et tout se retourne")
        N = self.g_marcheur(G, [3.0, 2.5, 2.2], lire=False)
        self.play(FadeIn(N), run_time=0.4)
        b4 = self.sous(self.pile([self.t("à droite : x − 2 > 0", 30),
                                  self.t("1 → 2 → 5 → …", 28, VIOLET_ACCENT)], 0), b3,
                       buff=0.28)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.play(*N.vers(2.5), run_time=0.6)
        self.play(*N.vers(2.2), run_time=0.6)

        self.au_fin("La limite à droite est plus l'infini")
        b5 = self.sous(self.lettres(self.t("lim en 2⁺  =  +∞", 32, VERT_OK)), b4,
                       buff=0.28)
        self.play(FadeIn(b5, scale=1.1))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.lettres(self.titre_ecran("Le piège : 0/0", 42,
                                              ROUGE_LIM))
        self.play(Write(titre), run_time=0.5)

        self.au_mot("Prenons x au carré moins 4, divisé par x moins 2")
        # ⭐ La courbe tracée est x + 2, et c'est la MÊME fonction partout où elle est
        # définie : (x² − 4)/(x − 2) = x + 2 pour x ≠ 2. Le seul point qui manque est
        # dessiné à part, en cercle OUVERT — un disque plein dirait que le point
        # existe, c'est-à-dire exactement le contraire de ce que l'écran enseigne.
        G = self.deux_branches(TROU, 2.0, (-0.5, 4.5, 1), (-0.6, 7.2, 1), 0.12, 0.12,
                               grad_x=(1, 3), grad_y=(2, 6))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.9)
        b1 = self.pile([self.t("(x² − 4)/(x − 2)", 34, BLEU_CALCUL),
                        self.t("en x = 2", 30)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⛔⛔ CES DEUX BLOCS TENAIENT CHACUN SUR DEUX LIGNES, ET LE SOCLE A CRIÉ.
        # Mesure du dry run du 01/12 : avec six blocs dont trois de deux lignes, le
        # dernier descendait à −2,25 et `sous()` sortait son garde `BAS` (seuil
        # −2,15 : sous cette cote un bloc mord Ti-Margo dès que sa droite dépasse
        # 5,3). ⭐ Et le remède n'est PAS de rapetisser la police — un bloc rétréci
        # ne se voit nulle part ailleurs qu'à l'image : c'est le DÉCOUPAGE qui
        # change, deux lignes deviennent une, et pas un mot n'est perdu (règle 3
        # du § 3 : on allonge le temps, on ne raccourcit jamais le texte).
        self.au_fin("x au carré moins 4 vaut zéro en 2")
        b2 = self.sous(self.t("numérateur et\ndénominateur → 0", 26, ROUGE_LIM),
                       b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("il faut travailler")
        b3 = self.sous(self.t("0/0 : forme\nINDÉTERMINÉE", 30, ROUGE_LIM), b2,
                       buff=0.28)
        self.lettres(b3)
        self.play(FadeIn(b3))
        # PAS DE `insister()` ICI, ET C'EST MESURE : ce bloc occupe toute la largeur
        # de la colonne de droite (de x = 2,2 a 6,6), donc un battement a 1,12 pousse
        # son bord droit a 6,86 -- au-dela de la marge de 3 % (6,68). Le dry run du
        # 01/12 a sorti exactement ca : `BORD 06-piege Text x[1.9, 6.9]`, et un SVG
        # coupe ce qui depasse sans un mot. La forme indeterminee est deja soulignee
        # par sa couleur et par la voix.

        self.au_fin("c'est x moins 2 fois x plus 2")
        b4 = self.sous(self.lettres(self.t("= (x − 2)(x + 2)", 30)), b3, buff=0.28)
        self.play(FadeIn(b4))

        self.au_fin("Il reste x plus 2")
        b5 = self.sous(self.lettres(self.t("on simplifie :  x + 2", 28)), b4)
        self.play(FadeIn(b5))

        self.au_fin("La limite vaut 4")
        b6 = self.sous(self.lettres(self.t("la limite vaut 4", 32, VERT_OK)), b5,
                       buff=0.28)
        self.play(FadeIn(b6, scale=1.12))

        self.au_mot("un trou en 2")
        self.play(Create(self.g_frontiere(G, "y", 4.0, color=ORANGE_RETENUE)),
                  run_time=0.5)
        trou = Circle(radius=0.10, stroke_color=ROUGE_LIM, stroke_width=5,
                      fill_color=BLACK, fill_opacity=1).move_to(G.ax.c2p(2.0, 4.0))
        trou.set_z_index(5)
        self._g_inscrire(G, trou)
        self.play(GrowFromCenter(trou), run_time=0.4)
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def droite_graduee(self):
        """La notation « x → 1⁻ », MONTRÉE : une droite graduée, un repère en 1, et
        une flèche violette qui s'en approche PAR LA GAUCHE.

        ⛔⛔ C'EST LA DONNÉE DE `07-question`, ET PAS UNE COURBE — voir l'en-tête du
        fichier : la courbe de 3/(x − 1) montre sa branche de gauche qui plonge, donc
        elle affiche la réponse B. Ce qu'un élève ne sait pas, à cet endroit du
        chapitre, c'est ce que « 1 par valeurs inférieures » veut dire : ça, on le lui
        montre, et ça ne répond pas à la question.
        ⚠️ Et les textes sont posés AU-DESSUS et AU-DESSOUS de la droite, jamais
        dessus : un texte sur un trait n'est vu par aucun instrument (§ 5.2, cause 4).
        """
        y = 0.15
        axe = Line(P(-6.1, y), P(-1.5, y), stroke_width=3, color=GREY_B)
        x_un = -3.1
        tick = Line(P(x_un, y - 0.18), P(x_un, y + 0.18), stroke_width=3, color=WHITE)
        un = self.t("1", 28).next_to(P(x_un, y - 0.18), DOWN, buff=0.16)
        self.sans_audit(un)
        fl = Arrow(P(-5.3, y), P(x_un - 0.22, y), buff=0, stroke_width=5,
                   max_tip_length_to_length_ratio=0.12, color=VIOLET_ACCENT)
        note = self.t("x → 1⁻", 38, VIOLET_ACCENT).move_to(P(-4.4, y + 0.95))
        dit = self.t("x reste plus petit que 1", 28, GREY_A).move_to(P(-4.0, y - 1.05))
        g = VGroup(axe, tick, un, fl, note, dit)
        self.lettres(g)
        return g

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        self.au_mot("La limite de 3 sur x moins 1")
        f1 = self.gauche(self.lettres(self.t("f(x) = 3/(x − 1)", 46, BLEU_CALCUL)),
                         2.25, xmax=1.7)
        dg = self.droite_graduee()
        fig_q = VGroup(f1, dg)
        self.play(FadeIn(f1), run_time=0.4)
        self.play(Create(dg), run_time=0.7)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        # DOUBLE INTERDIT : LES CARTES SORTENT DE L'AUDIT, ET C'EST MESURE. `AUDIT=1`
        # cherche chaque nombre AFFICHE dans le texte de la voix ; la carte A de 04
        # ecrit « 0 » et la voix dit « zero », donc le dry run du 01/12 a sorti
        # `AUDIT-ABSENT 04-question 0`. C'est la limite assumee de la serie, decrite
        # dans la docstring de `lettres()` : l'ecran ecrit en chiffres ce que la voix
        # dit en lettres. ETOILE `lettres()` et non `sans_audit()` : avec
        # `AUDIT_TOUT=1` ces nombres redeviennent visibles, donc l'inventaire de ce que
        # l'audit ne couvre pas reste possible.
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "B")
        return cartes, pause, rebours, fig_q

    def reponse_2(self, cartes, pause, rebours, fig_q):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        self.play(FadeOut(fig_q), run_time=0.3)
        # DOUBLE INTERDIT : les cotes sont MESUREES -- voir `bande_milieu`.
        xm, y0 = self.bande_milieu(cartes)

        self.au_fin("x moins 1 est négatif")
        b1 = self.gauche(self.lettres(self.t("x < 1  ⟹  x − 1 < 0", 34)), y0,
                         xmax=xm, x0=-2.35)
        self.play(FadeIn(b1))
        self.au_fin("il est positif et il ne change pas")
        b2 = self.sous_milieu(self.lettres(self.t("et 3 > 0, toujours", 32)), b1, xm)
        self.play(FadeIn(b2))

        # ETOILE La figure arrive en PREUVE, bornee a la moitie gauche de la moitie
        # gauche. DOUBLE INTERDIT : marcheur NU pour la meme raison mesuree qu'en
        # `04b` : le dry run du 01/12 a sorti ici `PLACE marcheur_y -3 : essai n. 4/4`,
        # c'est-a-dire un placeur A BOUT -- la lecture en ordonnee venait tomber sur la
        # lecture en abscisse, parce qu'un repere de 4,2 de large pour 14,5 unites
        # d'ordonnee ecrase les deux l'une sur l'autre. Les valeurs sont dites, et
        # ecrites.
        # ATTENTION la branche de DROITE s'arrete a 0,6 du mur et pas a 0,34 : en
        # 1,34 la fonction vaut 8,82, au-dela du haut de fenetre (5,0) choisi pour
        # donner de la place au plongeon de gauche. Le garde `HORS-FENETRE` de
        # `deux_branches` le dirait, et il vaut mieux l'eviter que l'entendre.
        self.au_mot("Marchons pour le voir")
        G = self.deux_branches(TROIS, 1.0, (-1.6, 3.6, 1), (-9.5, 5.0, 2), 0.34, 0.6,
                               centre=(-4.6, -0.1), w=4.0, h=3.5,
                               grad_x=(-1, 3), grad_y=(3,))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.8)
        self.play(Create(self.g_mur(G, 1.0)), run_time=0.4)
        M = self.g_marcheur(G, [0.0, 0.5, 0.66], lire=False)
        self.play(FadeIn(M), run_time=0.4)
        self.au_fin("elle vaut moins 6")
        self.play(*M.vers(0.5), run_time=0.8)
        self.au_fin("moins 8,8")
        self.play(*M.vers(0.66), run_time=0.8)
        v = self.sous_milieu(self.lettres(
            VGroup(self.t("en 0 :  −3      en 0,5 :  −6", 28, VIOLET_ACCENT),
                   self.t("en 0,66 :  −8,8", 28, VIOLET_ACCENT)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.12)), b2, xm, buff=0.28)
        self.play(FadeIn(v))

        self.au_fin("La limite est donc moins l'infini")
        b3 = self.sous_milieu(self.lettres(self.t("lim en 1⁻  =  −∞", 36,
                                                  VERT_OK)), v, xm, buff=0.30)
        self.play(FadeIn(b3, scale=1.12))

        self.au_mot("La carte A regarde seulement le signe du numérateur")
        a = self.sous_milieu(VGroup(
                self.t("A : le signe du numérateur", 25, ROUGE_LIM),
                self.t("ne suffit pas", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), b3, xm, buff=0.28)
        self.play(FadeIn(a))
        self.au_mot("la carte C remplace x par 1")
        c = self.sous_milieu(self.lettres(
            VGroup(
                self.t("C : 3/0 n'est pas", 25, ROUGE_LIM),
                self.t("une écriture", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10)), a, xm, buff=0.20)
        self.play(FadeIn(c))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les cinq lignes paraissent d'un coup, et
        # leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("x → a : on étudie x → a⁻  PUIS  x → a⁺",
                   "a par valeurs supérieures"),
                  ("numérateur ≠ 0  et  dénominateur → 0   ⟹   limite infinie",
                   "alors la limite est infinie"),
                  ("le SIGNE du dénominateur donne le signe de la limite",
                   "le signe de la limite"),
                  ("un carré au dénominateur : +∞ de chaque côté",
                   "plus l'infini de chaque côté"),
                  ("numérateur → 0 aussi : c'est 0/0, on FACTORISE",
                   "il faut factoriser avant de conclure")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.32).move_to(P(-0.4, 0.5))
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
        self.au_mot("Deux limites, et les deux pièges")
        s = self.t("deux limites, et les deux pièges de l'épisode", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.95))))
        self.au_fin("quand x tend vers 3")
        q1 = self.lettres(self.t("lim  (x² − 9)/(x − 3)   quand x → 3", 42,
                                 BLEU_CALCUL, larg=11.0))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_fin("puis quand x tend vers moins 1 par valeurs inférieures")
        q2 = self.lettres(self.t("lim  1/(x + 1)   en −1⁺  puis en −1⁻", 42,
                                 VIOLET_ACCENT, larg=11.0))
        self.play(FadeIn(q2.move_to(P(-0.2, -0.35))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -1.65))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        # ⭐ LE TITRE NOMME LE GESTE, JAMAIS LE VERDICT (règle 8 du § 3) : ces titres
        # partent verbatim dans la description YouTube, et « La limite vaut 6 » se
        # lirait sans ouvrir la vidéo.
        titre = self.titre_ecran("On factorise, puis on regarde le signe", 36, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("c'est une forme indéterminée, zéro sur zéro")
        g1 = self.gauche(
            VGroup(self.t("(x² − 9)/(x − 3)  en 3", 30, BLEU_CALCUL),
                   self.t("0/0 : indéterminée", 28, ROUGE_LIM)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.16), 2.05, xmax=-0.5)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("est x moins 3 fois x plus 3")
        g2 = self.gauche(self.lettres(self.t("= (x − 3)(x + 3)", 30)), 0.85, xmax=-0.5)
        self.play(FadeIn(g2))
        self.au_fin("La limite vaut donc 6")
        g3 = self.gauche(self.lettres(self.t("→ x + 3 → 6", 36, VERT_OK)), -0.25,
                         xmax=-0.5)
        self.play(FadeIn(g3, scale=1.12))

        self.au_fin("il est positif et fixe")
        d1 = self.gauche(
            VGroup(self.t("1/(x + 1)  en −1", 30, VIOLET_ACCENT),
                   self.t("numérateur = 1 > 0", 28)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.16), 2.05, xmax=6.2,
            x0=0.3)
        self.lettres(d1)
        self.play(FadeIn(d1))
        self.au_fin("la limite est plus l'infini")
        d2 = self.gauche(self.lettres(self.t("en −1⁺ :  x + 1 > 0  →  +∞", 30,
                                             VERT_OK)), 0.85, xmax=6.2, x0=0.3)
        self.play(FadeIn(d2))
        self.au_fin("la limite est moins l'infini")
        d3 = self.gauche(self.lettres(self.t("en −1⁻ :  x + 1 < 0  →  −∞", 30,
                                             VERT_OK)), -0.25, xmax=6.2, x0=0.3)
        self.play(FadeIn(d3))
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
            ("Près d'une valeur interdite, il y a DEUX chemins :", "la gauche et la droite"),
            "Numérateur ≠ 0 et dénominateur → 0 : la limite est infinie",
            ("Et c'est le SIGNE du dénominateur",
             "qui donne le signe de la limite"),
            ("Un carré au dénominateur est positif",
             "des deux côtés : une seule étude"),
            ("Mais 0/0 est une forme indéterminée :",
             "on factorise d'abord"),
        ])
        self.page_abonnement()
