# lim_reference_short.py
# EleveAI — Maths Tle spé — SHORT « Deux fois plus loin, quatre fois plus petit »
# (9:16), ceinture BLANCHE. Micro : limite_fonction_reference. Renvoie vers
# `terminale-lim-reference`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/lim_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE FAIT MARCHER LE POINT SUR 1/x, CE SHORT LE FAIT SUR 1/x² — et c'est
# la règle du manifeste : le paysage ne rejoue jamais l'exemple de son short. Le
# paysage construit le couloir depuis le gâteau ; ici la même limite arrive quatre
# fois plus vite, et c'est tout le propos. Un short, une idée.
# ⚠️ Et la question ne porte PAS sur 1/x², justement parce que la figure donnerait sa
# réponse : le couloir y est dessiné. Elle porte sur x² en −∞, qui exerce la SEULE
# chose que le catalogue du paysage énonce sans jamais l'appliquer — un carré garde sa
# limite en +∞ quand on part de l'autre côté.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854` (c'est `dry-limites.sh` qui le pose) :
#      sinon la toile fait 854 de LARGE sur 480 de haut, le repère devient une ellipse
#      ET LE RENDU RÉUSSIT ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage, alors que la HAUTEUR
#      d'un texte ne change pas : un texte y occupe trois fois plus de largeur
#      relative. ⭐ Donc un short ne met pas sa légende DANS la figure, il la met
#      DESSOUS ;
#   4. ⛔⛔ ET LE PIÈGE PROPRE À CETTE SÉRIE, écrit dans la docstring de `g_marcheur` :
#      sur un repère de la largeur qu'un short autorise, les DEUX lectures du marcheur
#      sortent à `essai n° 4/4` avec un `RECOUVREMENT` — aucune des quatre places
#      n'est libre. ⭐ D'où `lire=False` : le point marche, et ce sont la VOIX et la
#      légende du dessous qui disent les valeurs. ⛔ Un marcheur qui lit les deux axes
#      ici sortirait une figure illisible, et le socle l'aurait dit.
#
# ⚠️ Bonne réponse : C (§ 4.5 de REPRISE-limites-terminale.md).
#
# Rendu : MEDIA_SUFFIXE=-a bash manim/poste2/dry-limites.sh s1

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans_short import ROUGE_LIM, EcransLimShort, P
from charte import *

# ⚠️ L'ÉNONCÉ TIENT SUR UNE SEULE LIGNE, ET C'EST UNE CONTRAINTE DE PLACE MESURÉE,
# pas un choix de style : en 9:16 la pile « entête + énoncé + trois cartes » descend
# vite, et les deux blocs de la réponse se posent SOUS les cartes. Un énoncé sur deux
# lignes pousse le bas des cartes de 0,5 et le second bloc tombe sur Ti-Margo
# (y = −3,45). ⛔ On ne raccourcit pas le texte pour autant : il dit mot pour mot ce
# que la voix dit, et c'est la POLICE qui s'ajuste (24,9 px mesurés contre 28).
# ⛔⛔ ESSAYE EN DEUX LIGNES LE 06/12, PUIS DEFAIT -- ET LA MESURE TRANCHE POUR LE
# COMMENTAIRE CI-DESSUS. Sur une ligne, l'enonce sort a **0,72** par `pose()` (LARG =
# 3,90) : il est donc plus petit que les cartes qu'il commande, ce qui est a l'envers.
# Sur DEUX lignes, les cartes descendent et le second bloc de `02b-reponse` **RECOUVRE
# Ti-Margo de 0,109** (`BAS 02b-reponse pose() : le bloc descend a −3,027, Ti-Margo
# monte a −2,918`). Le texte illisible sous la mascotte coute plus qu'un enonce a 0,72.
# ⭐⭐ CE QUI A CHANGE N'EST PAS LA DECISION, C'EST SON STATUT : le commentaire
# affirmait « deux lignes poussent le second bloc sur Ti-Margo (y = −3,45) » sans
# jamais l'avoir mesure -- et sa cote etait fausse, la mascotte monte a −2,918, pas
# −3,45. Le garde `BAS` des shorts, pose le meme jour, l'a MESURE en un rendu.
# ⭐ Une affirmation de commentaire devenue mesure : c'est tout ce qu'une porte
# apporte de plus qu'une note.
Q02 = (["La limite de x² en −∞ vaut :"],
       [("−∞",), ("0",),
        ("+∞",)],
       {}, "C")

INV2 = lambda x: 1.0 / (float(x) * float(x))


class LimReferenceShort(EcransLimShort):
    nom_voix = "terminale-lim-reference-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_reference_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        # ⚠️ TITRE COURT, ET C'EST MESURÉ : `entete` borne à LARG = 3,90, donc une
        # question de 44 caractères y tomberait à 17 px. ⭐ Et il ne contient pas la
        # réponse de la question-pause (+∞).
        self.entete("Où va 1/x² ?", fs=34)
        self.au_mot("où elle va quand x s'en va")
        self.play(FadeIn(self.para([("Une fonction,", WHITE),
                                    ("un seul nombre :", WHITE),
                                    ("où elle VA", JAUNE_TITRE),
                                    ("quand x", JAUNE_TITRE),
                                    ("s'en va loin", JAUNE_TITRE)], 0.7,
                                   fs=38), shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : le marcheur, puis le couloir ────────────────────
        self.ouvrir("01-image")
        # ⚠️ Centre et côté CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115], le badge des ceintures descend à y ≈ 2,60, et la légende a besoin de
        # la bande du dessous. ⚠️ Le tracé démarre à x = 1 : 1/x² explose en 0, et le
        # garde `HORS-FENETRE` du socle crierait, à juste titre.
        # ⭐⭐ LA PILE DU BAS EST REMONTÉE, ET LES COTES SONT MESURÉES (06/12/2026).
        # Ti-Margo monte à **−2,918** en 9:16 (mesuré, échelle 0,38) ; le second bloc
        # de légende descendait à -3,221 — il mordait la mascotte de 0,303, et on
        # lisait « quand🦎x → +∞ ». ⛔ `BAS` ne le voyait pas : il vit dans
        # `EcransLim.sous()`, et aucun bloc de short n'y passe. Le garde est posé.
        # ⛔ ET REMONTER LE SEUL BLOC DU BAS NE MARCHAIT PAS : il fallait 0,40 de
        # mieux, et son haut passait alors AU-DESSUS du bas du bloc précédent — une
        # correction qui en fabrique une autre. ⭐ C'est la FIGURE qui libère la
        # place : au-dessus d'elle, l'écran était vide jusqu'au bord utile (3,865),
        # parce que `01-image` ne porte ni titre ni badge. 2,07 de place perdue.
        # Nouvelle pile, écart à Ti-Margo **+0,148**, écarts entre blocs ≥ 0,21.
        G = self.graphe(INV2, (-1.5, 11.0, 5), (-0.15, 1.15, 0.5),
                        centre=(0.0, 1.00), w=3.4, h=2.7,
                        grad_x=(1, 5, 10), grad_y=(1,), trace=(1.0, 11.0))
        self.add(G.ax, G.etiq)

        self.au_mot("Voici la courbe de 1 sur x au carré")
        self.play(Create(G.cf), run_time=0.7)
        self.add(self.g_etiq_courbe(G, "1/x²", x=3.2, fs=22))
        # ⛔ `lire=False` : voir le piège n° 4 de l'en-tête. Et on ajoute l'objet
        # RENDU (`M`), pas ses morceaux.
        M = self.g_marcheur(G, [1.0, 2.0, 3.0, 10.0], lire=False)
        self.play(FadeIn(M), run_time=0.4)

        self.au_fin("elle vaut un quart")
        self.play(*M.vers(2.0, run_time=0.6))
        self.au_fin("un neuvième")
        self.play(*M.vers(3.0, run_time=0.6))
        self.au_fin("un centième")
        self.play(*M.vers(10.0, run_time=0.7))

        # ⭐⭐ LE COULOIR AMBRE, et il n'est dessiné qu'à partir de x = 5 : c'est ce
        # qui fait voir « à partir d'un moment, elle ne le quitte plus ».
        self.au_mot("Regarde la bande ambre")
        self.play(FadeIn(self.g_couloir(G, 0.0, 0.09, depuis=5.0)), run_time=0.5)
        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        g = self.para([("elle entre dans la bande", ORANGE_RETENUE),
                       ("et elle n'en sort plus", ORANGE_RETENUE)], -1.30, fs=28)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)

        self.au_fin("plus l'infini vaut 0")
        g2 = self.para([("1/x²  →  0", VERT_OK), ("quand x → +∞", VERT_OK)], -2.35,
                       fs=28)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 28, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "C")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ ON NE DEVINE PAS LA COTE DE LA BANDE LIBRE : elle est MESURÉE sur la
        # pile de cartes que `q_tete` vient de poser. Six des douze défauts visuels de
        # la série voisine venaient d'un nombre écrit à la main là où il fallait
        # interroger le mobject — et trois de ses shorts portaient le commentaire
        # « sa cote est mesurée sur la pile de cartes », alors qu'elle ne l'était pas.
        bas = min(float(c.get_bottom()[1]) for c in cartes)
        self.au_fin("fait plus un million")
        g1 = self.para([("(−10)² = +100", VERT_OK),
                        ("(−1 000)² = +1 000 000", VERT_OK)], bas - 0.62, fs=26)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("x au carré part vers plus l'infini")
        # ⛔ COUPE EN DEUX LIGNES (06/12) : 29 caracteres a fs=26 sortaient a 0,74.
        g2 = self.para([("un carré est", JAUNE_TITRE),
                        ("TOUJOURS positif", JAUNE_TITRE)],
                       bas - 1.35, fs=24)
        self.play(FadeIn(g2), run_time=0.4)
        # ⚠️ Mesure permanente, en minuscules A DESSEIN : un marqueur ancré en
        # majuscules serait une famille non déclarée dans `dry-limites.sh`, et le
        # garde n° 3 crierait. C'est le seul instrument qui regarde si le dernier
        # bloc reste au-dessus de Ti-Margo — le garde `BAS` du socle vit dans
        # `sous()`, et AUCUN bloc de short n'y passe.
        print(f"  mesure s1 : bas des cartes = {bas:.2f}, bas de g2 = "
              f"{float(g2.get_bottom()[1]):.2f} "
              f"(Ti-Margo centre a -3.45)", flush=True)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et une autre :", WHITE),
                          ("1/x³ en +∞", BLEU_CALCUL),
                          ("ça fait combien ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
