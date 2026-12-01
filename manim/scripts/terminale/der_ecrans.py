# manim/scripts/terminale/der_ecrans.py
# LE SOCLE D'ÉCRAN DES 8 PAYSAGES de la série « DÉRIVATION ET VARIATIONS », Tle spé.
#
# ⭐⭐ POURQUOI CE FICHIER EXISTE, ET POURQUOI IL EST RECOPIÉ (01/12/2026)
# Il est recopié de `manim/scripts/terminale/ln_ecrans.py`, pas importé — convention
# terminale : « recopiés, rien importé » d'un CHAPITRE à l'autre. Et ici il y a une
# raison de plus, qui vaut à elle seule :
#   · ⛔⛔ `der_ecrans.py` sert les douze épisodes de la série « fonction logarithme
#     népérien », **EN PRODUCTION DEPUIS CE MATIN** (01/12/2026, 12 vidéos en ligne et
#     branchées au coach). Un rendu lit son socle À L'IMPORT : modifier celui-là
#     changerait ce que sert une série vivante, SANS UN MOT ;
#   · ⛔ `trigo_ecrans.py` (série sinus-cosinus) et `analyse_ecrans.py` (continuité et
#     TVI) sont en production aussi. On n'y touche pas non plus.
#
# Ce qui est repris tel quel, parce que ce sont des défauts déjà payés :
#   · `col`, `ligne`, `pile`, `sous`, `gauche` : les colonnes et leurs bords mesurés ;
#   · `q_tete` / `q_montrer_choix` / `q_pause` / `q_reponse` : la question-pause, avec
#     « Mets pause » qui s'EFFACE et le battement borné ;
#   · `choix2`, `choix3` : une phrase longue dans une carte de 4,1 tombe à ~10 px ;
#   · `plan_axes`, `courbe`, `pt`, `pointilles`, `bande`, `niveau`, `tab_variations` :
#     ⭐ le tableau de variations est l'objet de E5, E7 et E8 ;
#   · `au_fin` : une ligne qui finit par un nombre se pose à l'instant de CE nombre.
#     ⛔ Son absence avait coûté 163 `AUDIT-AVANCE` à la série continuité ;
#   · `_lisible` (liseré noir + z_index), `_dans_cadre`, `_chevauche`, `_coupee`,
#     `page_abonnement`, `page_finale`, `echelle`, `add_mascotte`, `lettres` ;
#   · ⭐ `RESPIRATION = 0.7`, posée le 30/11 par décision de Frédéric et mesurée :
#     108 écrans sur 126 se fermaient entre 0,2 et 0,6 s après la dernière syllabe —
#     le temps de reconnaître un texte, jamais celui de le relire. ⛔ Ce n'est pas un
#     réglage à ajuster : elle coûte ~11 s par paysage et c'est le prix voulu.
#
# Ce qui est JETÉ, parce qu'un socle qui garde ce qu'il ne sert pas ment sur ce qu'il
# fait : TOUTE la boîte à MIROIR de la série du logarithme (`miroir`, `m_reflechir`,
# `m_rebond`, `m_bout_a_bout`, `m_triangle_pente`, `m_asymptote`, `m_demi_droite`,
# `m_effacer`, `m_etiq_courbe`, `m_valeur_axe`, `m_pt_nomme`, `m_pt`). Elle parlait de
# exp et de ln, et de la symétrie d'axe y = x : rien de tout ça n'est le propos ici.
#
# Ce qui est NEUF, et c'est le propos de la série — « la dérivée est un NOMBRE QU'ON
# LIT SUR UN DESSIN, pas une formule » :
#   · `graphe` : le repère et la courbe de f, adressables, avec le garde-fou
#     `HORS-FENETRE` (une courbe qui sort du cadre ne le dit à personne) ;
#   · `g_tangente` : la droite qui colle à la courbe, BORNÉE pour rester dans la
#     fenêtre — une tangente de pente 4 traverse sinon toute la colonne de droite ;
#   · `g_secante` : la pente MOYENNE, celle qui devient la tangente quand h → 0 ;
#   · ⭐⭐ `g_triangle_pente` : on avance de 1 vers la droite, on regarde de combien on
#     monte, et CE nombre est la dérivée. C'est le cœur du socle ;
#   · `chaine` : deux machines à la suite — l'objet de l'épisode 3, où l'ordre compte ;
#   · `_g_etiq`, et il n'y en a qu'UNE pour les quatre poseuses d'étiquette ;
#   · `g_etiq_courbe`, `g_pt`, `g_pt_nomme`, `g_valeur_axe`, `g_frontiere`, `g_effacer`.
#
# ⛔ TROIS CARTES DE CHOIX, PAS QUATRE. `q_tete` boucle sur `zip("ABC", choix)` : un
# quatrième choix serait tronqué EN SILENCE, et `q_montrer_choix` ne chercherait jamais
# un « D : » dans la voix. Décision mesurée, voir REPRISE-logarithme-terminale.md § 7.5.
#
# ⛔⛔ « ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) SORTENT EN CARRÉ VIDE dans cette police, et ni
# le dry run ni l'audit ne voient un tofu. `EcransDer.t` les REFUSE. Les bons sont
# « ≤ » (U+2264) et « ≥ » (U+2265).
#
# ⚠️ LES MARQUES N'EXISTENT PAS ENCORE, ET LE SOCLE LE DIT À CHAQUE RENDU.
# `dire()` imprime une bannière au premier clip. Une planche faite sans marques est
# bonne pour juger la MISE EN PAGE ; elle ne dit RIEN de la synchronisation.
import os
import sys
from pathlib import Path

# ⚠️ Les quatre modules dont ce socle hérite vivent dans QUATRE dossiers différents, et
# aucun n'est importable par son chemin : `proba_bin_defi` est en terminale,
# `stats_lycee_h2_commun` en STMG, `signes_expression_2de` en seconde, le reste à la
# racine de manim/. C'est le même quatuor que `espace_ecrans.py`, dans le même ordre.
# ⛔⛔ CE SOCLE A CHANGÉ DE DOSSIER PAR RAPPORT À CELUI DONT IL EST RECOPIÉ.
# `trigo_ecrans.py` vit dans manim/poste2/, donc `parents[1]` y désignait `manim/`.
# Celui-ci vit dans manim/scripts/terminale/, où `parents[1]` désigne `manim/scripts/`
# et `parents[2]` désigne `manim/`. Recopier les quatre lignes telles quelles aurait
# cherché `manim/scripts/scripts/terminale`, qui n'existe pas — et l'import aurait
# échoué en annonçant un module manquant, pas un chemin faux.
sys.path.insert(0, str(Path(__file__).resolve().parents[0]))
sys.path.insert(1, str(Path(__file__).resolve().parents[1] / "stmg"))
sys.path.insert(2, str(Path(__file__).resolve().parents[1] / "seconde"))
sys.path.insert(3, str(Path(__file__).resolve().parents[2]))

from proba_bin_defi import MotsCales, P  # noqa: E402

from manim import *  # noqa: E402,F401,F403

from canvas_proportion import AuditSynchro  # noqa: E402
from charte import *  # noqa: E402,F401,F403
from gabarit_sixieme import Notion6e  # noqa: E402
from mascotte import MascotteMargouillat  # noqa: E402
from signes_expression_2de import echelle_ceintures  # noqa: E402
from stats_lycee_h2_commun import CompteARebours, pastille_pause  # noqa: E402

import numpy as np  # noqa: E402

FOND_CARTE = "#0b1220"
XL, BORD_X = 2.2, 6.6          # la colonne de droite (marge de 3 % : 0,43 du bord)
C_COURBE = BLEU_CALCUL
PI = np.pi

# ⭐⭐ L'ÉCART MINIMAL ENTRE DEUX TEXTES POSÉS AUTOUR DU CERCLE, et c'est un seuil
# ÉTALONNÉ SUR L'IMAGE, pas une intuition. À 0,05 (le premier jet), « √2/2 » et
# l'étiquette « I » de E1 `03` passaient le test — leurs boîtes se manquaient de 36
# pixels sur une image de 1100 — et l'œil les lisait collés. Le test comparait des
# boîtes ; un lecteur, lui, a besoin d'un BLANC entre deux textes. 0,16 unité Manim,
# soit environ 12 px en 480p et 50 px en 1080p, est la distance à laquelle deux
# étiquettes se lisent séparément. ⛔ Le baisser fait revenir des collisions que la
# planche montrera et que l'instrument ne dira plus.
ECART = 0.16


class EcransDer(AuditSynchro, MotsCales, Notion6e):
    """Les outils d'écran communs aux 8 paysages. Un épisode en hérite et ajoute ses
    15 écrans. ⛔ Une correction d'OUTIL se fait ICI, jamais recopiée dans un épisode."""

    identite = "Maths Tle spé — EleveAI"
    ceinture = "verte"
    fichier_marques = None          # ⏳ tant qu'il n'y a pas de WAV

    # ── outils de texte et de colonnes (repris de espace_ecrans.py) ─────────

    # ⛔⛔ DEUX GLYPHES NE SE RENDENT PAS DANS CETTE POLICE, ET ILS NE PRÉVIENNENT PAS :
    # « ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) sortent en CARRÉ VIDE. Vu à la planche de
    # l'épisode 1, sur « x ⩽ 2 » et « x ⩾ 1 » — le dry run ne dit rien, l'audit non plus,
    # un tofu n'est ni un bord ni un nombre. Les bons sont « ≤ » (U+2264) et « ≥ »
    # (U+2265), qui se rendent. ⚠️ « ≠ », « ∞ », « ℝ », « √ » et « ⟹ » sont vérifiés bons.
    GLYPHES_INTERDITS = {"⩽": "≤", "⩾": "≥"}

    # ── LA RESPIRATION APRÈS LA VOIX (30/11/2026) ───────────────────────────
    #
    # ⭐ LA DÉCISION EST DE FRÉDÉRIC, et elle est simple : « oui, PARTOUT ». La même
    # marge allongée sur les 126 écrans de la série, pas une marge par type d'écran.
    # Mesure qui la motive : sur 126 écrans, 108 se fermaient entre 0,2 et 0,6 s après
    # la dernière syllabe — le temps de reconnaître un texte, jamais celui de le relire.
    #
    # ⛔⛔ ET LE « UN SEUL ENDROIT » ÉVIDENT ÉTAIT UN PIÈGE, MESURÉ LE 30/11. La consigne
    # reçue disait « la valeur par défaut de `attendre_voix`, un seul endroit ». Comptés :
    # les 12 épisodes et les 2 socles font **90 appels à `attendre_voix`, et les 90
    # passent un `marge=` explicite** (0,2 · 0,4 · 0,6 · 0,8 · 1,0 · 1,2 · 1,4 · 1,5).
    # ZÉRO appel prend le défaut. Changer le défaut n'aurait rien allongé du tout — et
    # rien ne l'aurait dit : les douze films seraient sortis identiques, la mesure de
    # lecture aurait redonné les mêmes 16 blocs, et on aurait cherché l'erreur ailleurs.
    # ⛔ Deuxième raison de ne pas y toucher : ce défaut vit dans
    # `manim/gabarit_seconde.py`, dont héritent TOUTES les séries — dont la série
    # sinus-cosinus qui rend ses HD en ce moment. Un film validé aurait changé de durée.
    #
    # ⭐⭐ D'OÙ LE MÉCANISME : on n'écrase pas le défaut, on AJOUTE à ce qui est demandé.
    # Chacun des 90 appels garde sa marge propre — la respiration d'un écran de question
    # (0,2) n'est pas celle de la page d'abonnement (1,4), et c'était voulu — et tous
    # gagnent exactement la même chose. « Partout » devient alors vérifiable : au dry
    # run, l'écran n° k d'un paysage doit démarrer (k−1) × RESPIRATION plus tard.
    #
    # ⭐⭐ LA VALEUR SORT D'UN ÉCART MESURÉ, PAS D'UN GOÛT. Pour chacun des 16 blocs
    # au-dessus de 3,0 mots/s, le temps qu'il lui manque vaut `mots/3,0 − temps à
    # l'écran`. Les 16 se rangent en deux familles séparées par un vrai vide :
    #   · HUIT blocs à qui il manque de 0,06 à 0,49 s — il leur manque du TEMPS ;
    #   · HUIT blocs à qui il manque de 0,93 à 3,40 s — ils sont trop DENSES.
    # Tout nombre entre 0,49 et 0,93 corrige exactement les mêmes huit. On se pose donc
    # au MILIEU de ce vide, 0,7 — la règle qui avait déjà fixé le seuil de 3,0 mots/s :
    # un réglage collé à un bord bascule au premier cas limite.
    # ⛔ ET CE QU'ELLE NE PEUT PAS FAIRE, écrit ici pour qu'on ne le redemande pas : les
    # huit blocs denses ne passent qu'à 3,40 s de respiration, soit **+51 s par paysage
    # et +20 s par short**. Ce n'est plus une respiration, c'est un autre film. Leur
    # levier est le repère ou le découpage du bloc, qui ne coûte AUCUNE seconde.
    RESPIRATION = 0.7

    def attendre_voix(self, marge=0.7):
        """La marge demandée, plus la respiration de la série. Voir le bloc au-dessus.

        ⚠️ `marge` garde le défaut du gabarit (0,7) : aucun appel de la série ne
        l'utilise, mais un futur appel sans argument ne doit pas sauter la respiration.
        """
        super().attendre_voix(marge=marge + self.RESPIRATION)

    def t(self, texte, fs=36, color=WHITE, larg=None):
        for mauvais, bon in self.GLYPHES_INTERDITS.items():
            if mauvais in texte:
                raise ValueError(
                    f"« {mauvais} » ne se rend pas dans cette police (carré vide) : "
                    f"écrire « {bon} » — texte : {texte[:40]}")
        t = Text(texte, font_size=fs, color=color)
        if larg and t.width > larg:
            t.scale_to_fit_width(larg)
        return t

    def titre_ecran(self, texte, fs=40, color=JAUNE_TITRE, buff=0.45):
        """Le titre d'un écran — borné pour qu'il n'atteigne PAS la colonne de droite.

        ⛔⛔ VU À LA PLANCHE DE E1, ÉCRAN `03-theoreme`. Un titre `to_edge(UP)` est
        centré sur TOUT le cadre : « Deux symétries, et rien de plus » s'étendait
        jusqu'à x = 2,4, et le premier bloc de la colonne de droite (posé à x = 2,2)
        s'écrivait dessus. Les deux objets étaient pourtant chacun dans le cadre, donc
        `BORDS=1` ne voyait rien — deux objets qui se chevauchent sont tous les deux
        dans la marge. C'est la famille des trois chevauchements de la série
        continuité, à un endroit qu'elle n'avait pas rencontré : le TITRE.
        ⭐ Le remède : le titre est centré sur la moitié GAUCHE (x = −2,2) et sa
        largeur est bornée à 8,6, donc son bord droit ne dépasse jamais x = 2,1 — la
        colonne de droite commence à 2,2. Un titre trop long rétrécit, visiblement.
        ⚠️ `to_edge(UP, buff=0.45)` et pas 0,40 : la marge verticale mesurée est 3,573
        (3 % de la LARGEUR du cadre, sur les deux axes), et 0,40 la dépasse."""
        t = self.t(texte, fs, color, larg=8.6)
        t.move_to(P(-2.2, 0)).to_edge(UP, buff=buff)
        return t

    def col(self, mob, y, xl=XL):
        """La colonne de droite : alignée à gauche sur xl, jamais près du bord.
        ⚠️ Le second test est le garde-fou Ti-Margo : un bloc qui descend sous −1,95
        et dépasse x = 5,3 lui écrirait sur la tête."""
        mob.move_to(P(0, y)).align_to(P(xl, 0), LEFT)
        if mob.get_right()[0] > BORD_X:
            mob.scale_to_fit_width(BORD_X - xl).align_to(P(xl, 0), LEFT)
        if mob.get_bottom()[1] < -1.95 and mob.get_right()[0] > 5.3:
            mob.scale_to_fit_width(5.3 - xl).align_to(P(xl, 0), LEFT)
        return mob

    def ligne(self, *morceaux, y, xl=XL, buff=0.15):
        return self.col(VGroup(*morceaux).arrange(RIGHT, buff=buff), y, xl)

    def pile(self, morceaux, y, xl=XL, buff=0.16):
        g = VGroup(*morceaux).arrange(DOWN, aligned_edge=LEFT, buff=buff)
        return self.col(g, y, xl)

    def sous(self, mob, precedent, buff=0.30, xl=XL):
        """Poser un bloc SOUS le précédent, aligné à gauche, ET borné à droite.

        ⭐⭐ C'EST LA SYNTHÈSE DE DEUX RÈGLES QUI SE CONTREDISAIENT, et il a fallu les
        payer toutes les deux sur la même ligne du pilote pour le voir :
          · la série continuité a corrigé TROIS chevauchements avec la règle « un bloc
            se pose par rapport au PRÉCÉDENT, jamais à une ordonnée devinée » —
            `next_to(precedent, DOWN).align_to(premier, LEFT)` ;
          · mais `next_to` NE PASSE PAS par `col()`, donc plus personne ne borne le
            bord droit. Mesuré au dry run du pilote : une ligne posée ainsi partait à
            x = 6,8, au-delà de la marge de 3 % (6,68). `BORDS=1` l'a dit ; rien
            d'autre ne l'aurait dit, et un SVG coupe ce qui dépasse sans un mot.
        ⭐ `sous()` fait les deux : l'ordonnée vient du bloc du dessus, et la largeur
        est bornée comme dans `col()`. ⛔ Dans cette série, un bloc empilé passe par
        ICI — pas par un `next_to` nu.
        ⚠️ Elle ne refait PAS le garde-fou Ti-Margo de `col()` (bas sous −1,95 et
        droite au-delà de 5,3 → réduire), parce qu'il RÉTRÉCIT en silence et que c'est
        précisément ce qu'on veut voir. Si le bloc descend trop bas, c'est l'écran
        qu'il faut réécrire, pas le texte qu'il faut rapetisser."""
        mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        if mob.get_right()[0] > BORD_X:
            mob.scale_to_fit_width(BORD_X - mob.get_left()[0])
            mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        if mob.get_bottom()[1] < -2.15:
            print(f"BAS sous() : le bloc descend à {mob.get_bottom()[1]:.2f}, "
                  f"sous −2,15 — il mordra Ti-Margo si sa droite dépasse 5,3",
                  flush=True)
        return mob

    def gauche(self, mob, y, xmax, x0=-6.5):
        """Une colonne à gauche, bornée à droite par `xmax`. ⛔ Sans cette borne, une
        ligne de calcul traverse la figure — et la planche ne le montre pas, parce
        qu'elle prend la DERNIÈRE image, où d'autres objets recouvrent la collision."""
        mob.move_to(P(0, y)).align_to(P(x0, 0), LEFT)
        if mob.get_right()[0] > xmax:
            mob.scale_to_fit_width(xmax - x0).align_to(P(x0, 0), LEFT)
        return mob

    def nombre(self, v):
        """Un nombre à la française. ⛔ `str(0.5)` donne « 0.5 », avec un POINT : à
        l'écran d'un cours de maths français c'est une faute, et la voix dit « zéro
        virgule cinq ». Le moins est le vrai − (U+2212), pas le trait d'union."""
        s = f"{v:g}" if isinstance(v, float) else str(v)
        return s.replace(".", ",").replace("-", "−")

    def insister(self, mob, k=1.25, run_time=0.25):
        self.play(mob.animate.scale(k), run_time=run_time)
        self.play(mob.animate.scale(1 / k), run_time=run_time)

    def sans_audit(self, mob):
        """Les nombres qu'on LIT (graduations, noms d'axes) : hors audit."""
        for f in mob.get_family():
            f._pas_audit = True
        return mob

    def lettres(self, mob):
        """UN NOMBRE QUE LA VOIX DIT EN TOUTES LETTRES ET QUE L'ÉCRAN ÉCRIT EN CHIFFRES.

        ⛔⛔ C'EST LA LIMITE LA PLUS IMPORTANTE DE CETTE SÉRIE, ET ELLE EST ASSUMÉE.
        `AUDIT=1` cherche chaque nombre affiché dans le TEXTE de la voix. Les voix de la
        série espace écrivent les valeurs en chiffres (« a pour coordonnées 1, 2, 3 »),
        donc l'audit y couvrait presque tout. Les voix de CETTE série les écrivent en
        toutes lettres (« f de 1 vaut moins 3 » s'y lit « f de un vaut moins trois ») :
        l'audit ne peut donc rien y reconnaître, et sans cette marque il crierait
        `AUDIT-ABSENT` sur chaque nombre de chaque écran — un instrument qui crie
        partout ne se lit plus.
        ⭐ Ce que l'on perd : le contrôle « un nombre est-il à l'écran sans être dit ».
        Ce que l'on garde en entier : `BORDS=1` (ce qui dépasse du cadre), la planche,
        et la passe maths, qui recalcule les nombres au lieu de les relire.
        ⭐ Ce qui le rendrait : une passe sur `VOIX-sinus-cosinus.md` qui écrit les
        VALEURS en chiffres, comme la série espace — mécanique, à faire AVANT les WAV.
        Elle n'est pas faite : décision à Frédéric et au chef d'orchestre.
        ⚠️ `grep -c "self.lettres(" <script>` compte ce que l'audit ne voit pas.

        ⭐⭐ `AUDIT_TOUT=1` NEUTRALISE CETTE MARQUE, et c'est un outil de MESURE, pas un
        mode de rendu. Il sert à répondre à une seule question : « si la voix disait ce
        nombre, l'audit le couvrirait-il ? » On lance un dry run avec `AUDIT=1
        AUDIT_TOUT=1`, et la liste des `AUDIT-ABSENT` est exactement l'inventaire de ce
        que la passe « valeurs en chiffres » doit rattraper. ⛔ Ne jamais rendre une
        vidéo avec : l'audit crierait sur des nombres légitimement dits en lettres."""
        if os.environ.get("AUDIT_TOUT") == "1":
            return mob
        return self.sans_audit(mob)

    def echelle(self):
        return echelle_ceintures(self.ceinture).move_to(P(-0.6, 0))

    def croix(self, color="#dc2626", r=0.16, sw=6):
        return VGroup(Line(P(-r, -r), P(r, r)), Line(P(-r, r), P(r, -r))).set_stroke(color, sw)

    def add_mascotte(self, scale=0.5):
        m = MascotteMargouillat().scale(scale).to_corner(DOWN + RIGHT, buff=0.45)
        self.add(m)
        self._margo = m
        return m

    def _marques(self):
        """⛔ `MotsCales._marques` fait `parent / self.fichier_marques` SANS vérifier
        qu'il y en a un : avec `fichier_marques = None` il lève un TypeError obscur
        (`WindowsPath / NoneType`), et c'est l'état NORMAL de cette série tant que les
        WAV n'existent pas. On rend {} — le repli vers l'estimation est annoncé par la
        bannière de `dire()`, il n'est pas silencieux.
        ⭐ Le jour où les marques arrivent, il suffit de poser `fichier_marques` dans
        l'épisode : rien d'autre ne change, et `au_mot` devient exact."""
        if self.fichier_marques is None:
            return {}
        return super()._marques()

    # ⭐ Le registre des positions déjà occupées sur le cercle (valeurs sur les axes,
    # étiquettes d'angle). Il est remis à zéro à chaque écran par `dire()`.
    _poses = None

    # ⭐⭐ LES FRONTIÈRES POSÉES SUR CET ÉCRAN — `{"x": [...], "y": [...]}`.
    # ⛔⛔ POURQUOI CE SECOND REGISTRE EXISTE, ALORS QUE LA LEÇON N° 2 DU § 10.4 DIT
    # « UN SEUL REGISTRE ». Parce qu'une droite n'est pas un texte, et que les deux
    # ne se gardent pas de la même façon. Mesuré à la planche de E2 `02`, en plein
    # écran et au zoom : la frontière pointillée de `c_droite_cos(C, 1/2)` passait
    # EXACTEMENT par l'étiquette « −π/3 », entre le signe moins et le π — ça se lit
    # comme un moins barré, c'est-à-dire comme une faute de signe sur une vidéo qui
    # enseigne les signes. Et c'est SYSTÉMATIQUE : une étiquette d'angle est posée à
    # k·r·cos θ, la frontière à r·cos θ, donc elles sont toujours à 0,26·r·cos θ
    # l'une de l'autre — moins que la demi-largeur d'un texte.
    # ⚠️ IL N'EST CONSULTÉ QUE PAR `c_angles`, ET C'EST DÉLIBÉRÉ :
    #   · `c_valeurs` n'en a pas besoin — son décalage latéral (voir plus bas) met la
    #     frontière au RAS du texte par construction, jamais dedans ;
    #   · et l'y brancher ferait du MAL : une frontière effacée par un `FadeOut` reste
    #     inscrite (le registre ne vit que par écran, pas par objet), et `c_valeurs`
    #     ferait alors basculer une valeur pour une droite qui n'est plus à l'écran.
    #     Mesuré sur E1 `03`, qui efface sa frontière en 0,62 avant de poser √2/2.
    #     Dans `c_angles` la même erreur ne coûte qu'un cran vers l'extérieur, que
    #     l'œil ne distingue pas. ⭐ Un garde-fou se branche là où son erreur est
    #     bénigne, pas partout.
    _frontieres = None

    def _noter_frontiere(self, axe, v):
        if self._frontieres is None:
            self._frontieres = {"x": [], "y": []}
        self._frontieres[axe].append(v)

    def _coupee(self, mob, C=None):
        """`mob` est-il TRAVERSÉ par une frontière ? ⛔ Test STRICT, sans la marge
        `ECART` : une droite qui longe un texte ne le gêne pas, une droite qui passe
        dedans le barre.

        ⛔⛔ LES DEUX AXES DU CERCLE SONT LUS SUR `C`, PAS DANS LE REGISTRE, et c'est
        une correction payée deux fois à la planche de E1 `07b`. Premier jet : le
        cercle inscrivait ses axes comme frontières dans sa construction. Ça marche
        tant qu'un écran construit SON cercle — mais `04`/`04b` et `07`/`07b`
        partagent le leur : il naît dans l'écran de QUESTION et sert dans celui de la
        RÉPONSE, où `dire()` vient de vider le registre. Résultat mesuré : le dry run
        annonçait 0 SERRE et « π = −π » restait écrit EN TRAVERS de l'axe horizontal,
        par-dessus le point solution. ⭐ Un axe n'est pas un fait d'écran, c'est une
        propriété du cercle : il se lit sur l'objet, et aucun `dire()` ne l'efface."""
        f = self._frontieres or {"x": [], "y": []}
        xs = list(f["x"]) + ([C.cx] if C is not None else [])
        ys = list(f["y"]) + ([C.cy] if C is not None else [])
        g, d = mob.get_left()[0], mob.get_right()[0]
        b, h = mob.get_bottom()[1], mob.get_top()[1]
        return any(g < x < d for x in xs) or any(b < y < h for y in ys)

    def _lisible(self, t):
        """Un LISERÉ NOIR derrière le texte, pour qu'il se lise par-dessus le dessin.

        ⛔⛔ VU À LA PLANCHE DE E2 `07b`, AU ZOOM : l'étiquette « −5π/6 », posée à
        k = 1,11, avait son « 6 » SOUS l'arc solution — un trait vert épais de 11.
        ⚠️ Et aucun placement ne le réglait : à k = 1,26 l'étiquette touche encore
        l'anneau, au cran suivant elle sort du cadre. Sur un cercle de rayon 1,45 il
        n'y a tout simplement pas de couloir libre entre l'anneau et la marge.
        ⭐ Donc on ne déplace pas le texte, on le rend LISIBLE : un liseré de fond
        noir de 5, et l'étiquette se lit par-dessus l'arc, le cercle, la projection,
        n'importe quoi. C'est ce qu'un graphiste fait, et ça couvre tous les cas que
        la géométrie ne peut pas éviter.
        ⛔ Ça ne remplace PAS les garde-fous : deux TEXTES superposés restent
        illisibles même avec un liseré, et c'est le registre qui les sépare. Le
        liseré règle le texte sur un TRAIT, le registre le texte sur un TEXTE.

        ⛔⛔ ET LE LISERÉ SEUL N'A RIEN CHANGÉ — mesuré : planche refaite, zoom repris,
        le « 6 » était toujours sous l'arc. Un liseré met un halo DERRIÈRE le glyphe
        DANS SON PROPRE objet ; il ne dit rien de l'ordre où la scène dessine deux
        objets. Or l'arc est créé APRÈS l'étiquette (la voix nomme l'angle, puis
        épaissit l'arc), donc il passe par-dessus. ⭐ Ce qui règle l'ordre est le
        `z_index`, et le poser ICI le règle pour les 8 épisodes, quel que soit
        l'ordre d'écriture des `play`.
        ⭐⭐ La leçon : quand un remède ne change RIEN à l'image, ce n'est pas qu'il
        est trop faible — c'est qu'il ne traite pas la cause. Le liseré reste (il sert
        contre le cercle gris et les pointillés, dessinés AVANT), mais ce n'était pas
        lui qui manquait."""
        t.set_stroke(BLACK, width=5, background=True)
        t.set_z_index(10)
        return t

    def dire(self, nom, dossier=None):
        self._poses = {}
        self._frontieres = {"x": [], "y": []}
        if os.environ.get("BORDS") or os.environ.get("AUDIT"):
            print(f"ECRAN {nom} t={self.renderer.time:.2f}", flush=True)
        if not getattr(self, "_banniere_dite", False):
            self._banniere_dite = True
            if self._marques():
                print(f"MARQUES {self.nom_voix} : {len(self._marques())} clip(s) calés",
                      flush=True)
            else:
                print(f"⚠️ SANS MARQUES ({self.nom_voix}) — les au_mot sont ESTIMÉS au "
                      "prorata des caractères. La planche juge la mise en page, pas la "
                      "synchronisation.", flush=True)
        return super().dire(nom, dossier)

    # ── la boîte à dessin d'une série d'ANALYSE ─────────────────────────────

    def plan_axes(self, xr, yr, centre=(-3.5, 0.1), w=5.4, h=4.0, grad_x=(), grad_y=()):
        """Un repère du plan, posé dans la moitié gauche.

        ⛔ JAMAIS `include_numbers` : Manim écrirait « 0.5 » avec un POINT, et il
        graduerait tout l'axe. Les graduations utiles se posent à la main, avec la
        virgule, et elles sortent de l'audit : ce sont des nombres qu'on LIT, pas des
        nombres que la voix énonce.
        ⚠️ `xr` et `yr` sont (min, max, pas). Le pas ne sert qu'aux tirets.

        ⭐⭐ NEUF DANS CE SOCLE : UNE GRADUATION PEUT ÊTRE UN TEXTE. Vu à la planche du
        pilote — un axe de trigonométrie gradué « 0,785 » et « 1,571 » au lieu de
        « π/4 » et « π/2 ». C'est juste, et c'est illisible : aucun élève ne reconnaît
        π/4 sous 0,785, et toute la série est en radians. Une entrée de `grad_x` ou de
        `grad_y` peut donc être soit un nombre (formaté à la française comme avant),
        soit un couple `(valeur, "texte")` — la valeur place, le texte s'affiche.
        ⛔ Le défaut ne faisait crier ni le dry run, ni BORDS, ni l'audit : une
        graduation hors audit qui dit un nombre juste est invisible à tous les
        instruments. Seule la planche REGARDÉE l'a sorti."""
        ax = Axes(x_range=list(xr), y_range=list(yr), x_length=w, y_length=h, tips=False,
                  axis_config={"stroke_width": 2}).move_to(P(centre[0], centre[1]))
        # ⛔⛔ UNE GRADUATION S'ANCRE SUR L'AXE, PAS SUR LE ZÉRO — mesuré au dry run du
        # pilote, et c'est un défaut qui ne prévient pas. `ax.c2p(0, v)` EXTRAPOLE quand
        # l'intervalle des x ne contient pas 0 : avec x de 6 à 12,4, les étiquettes de
        # l'axe vertical partaient à x = −11,9, soit très au-delà du cadre (±7,1). Elles
        # ne s'affichaient nulle part, et rien ne le disait — c'est exactement « un SVG
        # coupe ce qui dépasse, sans un mot ». Seul `BORDS=1` l'a vu : 6 étiquettes sur
        # 3 écrans. On ancre donc sur la borne de l'intervalle quand 0 n'y est pas.
        ax_x = 0 if xr[0] <= 0 <= xr[1] else xr[0]
        ax_y = 0 if yr[0] <= 0 <= yr[1] else yr[0]
        def _vt(e):
            """une graduation : un nombre, ou un couple (valeur, texte)."""
            return (e[0], e[1]) if isinstance(e, (tuple, list)) else (e, self.nombre(e))

        etiq = VGroup()
        for e in grad_x:
            v, s = _vt(e)
            etiq.add(self.t(s, 22).next_to(ax.c2p(v, ax_y), DOWN, buff=0.14))
        for e in grad_y:
            v, s = _vt(e)
            etiq.add(self.t(s, 22).next_to(ax.c2p(ax_x, v), LEFT, buff=0.12))
        self.sans_audit(ax)
        self.sans_audit(etiq)
        return ax, etiq

    def courbe(self, ax, f, x0, x1, color=C_COURBE, sw=4):
        return ax.plot(f, x_range=[x0, x1], color=color, stroke_width=sw)

    def pt(self, ax, x, y, color=VERT_OK, r=0.085):
        return Dot(ax.c2p(x, y), color=color, radius=r)

    def pointilles(self, ax, x, y, color=GREY_B):
        """Les deux pointillés qui ramènent un point sur les axes : c'est ce qui rend
        une image LISIBLE sans graduer tout l'axe.

        ⛔⛔ MÊME DÉFAUT QUE LES GRADUATIONS, ET IL A ÉCHAPPÉ À LA PREMIÈRE CORRECTION.
        `ax.c2p(x, 0)` et `ax.c2p(0, y)` EXTRAPOLENT quand l'intervalle ne contient pas
        0 : sur l'écran du Maïdo (x de 6 à 12,4), les pointillés partaient à x = −11,4,
        hors cadre. ⚠️ J'avais corrigé `plan_axes` sans regarder les AUTRES fonctions
        qui appellent `c2p` avec un zéro — corriger un helper ne corrige pas sa famille.
        Trouvé par `BORDS=1`, et seulement parce qu'un dry run est repassé sur E2 : le
        défaut dormait depuis l'ajout des pointillés, qu'aucun contrôle n'avait suivi."""
        ax_x = 0 if ax.x_range[0] <= 0 <= ax.x_range[1] else ax.x_range[0]
        ax_y = 0 if ax.y_range[0] <= 0 <= ax.y_range[1] else ax.y_range[0]
        return VGroup(DashedLine(ax.c2p(x, ax_y), ax.c2p(x, y), color=color, stroke_width=2),
                      DashedLine(ax.c2p(ax_x, y), ax.c2p(x, y), color=color, stroke_width=2))

    def bande(self, ax, x0, x1, color=VERT_OK, opacite=0.14):
        """Un intervalle de l'axe des x, surligné. Sert à montrer le MORCEAU sur lequel
        on applique le théorème — c'est le geste central de l'épisode 5."""
        haut, bas = ax.y_range[1], ax.y_range[0]
        p = [ax.c2p(x0, bas), ax.c2p(x1, bas), ax.c2p(x1, haut), ax.c2p(x0, haut)]
        return Polygon(*p, stroke_width=0, fill_color=color, fill_opacity=opacite)

    def niveau(self, ax, k=0.0, color=JAUNE_TITRE):
        """La droite horizontale y = k : celle que la courbe doit couper."""
        return DashedLine(ax.c2p(ax.x_range[0], k), ax.c2p(ax.x_range[1], k),
                          color=color, stroke_width=3)

    def tab_variations(self, bornes, signes, valeurs, x0=-6.4, y=0.0, larg=5.6, h=2.3):
        """LE TABLEAU DE VARIATIONS, dessiné à la main.

        `bornes`  : les abscisses, en texte — ("0", "1", "2")
        `signes`  : le signe de f ′ sur chaque intervalle — ("−", "+")
        `valeurs` : (départ, arrivée) de f sur chaque intervalle — (("1","−1"), ("−1","3"))

        ⭐ Trois lignes : x, f ′(x), f(x). Les flèches sont de vraies flèches obliques :
        une flèche qui monte et une qui descend se lisent d'un coup d'œil, un « ↗ » en
        caractère ne se rend pas dans cette police.
        ⚠️ Les nombres du tableau sortent de l'audit : la voix dit « f de zéro vaut un »,
        l'écran écrit « 0 » et « 1 » dans deux cases différentes. C'est la même famille
        que les graduations.
        ⛔ Le tableau est RENDU adressable (`g.cases`, `g.fleches`) : un `play` sur un
        glyphe pris au hasard dans un groupe, c'est le défaut déjà payé sur `trip`."""
        n = len(bornes)
        if len(signes) != n - 1 or len(valeurs) != n - 1:
            raise ValueError("tab_variations : il faut n−1 signes et n−1 couples pour "
                             f"{n} bornes")
        pas = larg / (n - 1)
        xs = [x0 + 0.9 + i * pas for i in range(n)]
        y_x, y_s, y_f = y + h / 2, y, y - h / 2

        traits = VGroup(
            Line(P(x0, y_x - 0.42), P(xs[-1] + 0.6, y_x - 0.42), stroke_width=2, color=GREY_B),
            Line(P(x0, y_s - 0.52), P(xs[-1] + 0.6, y_s - 0.52), stroke_width=2, color=GREY_B),
            Line(P(x0 + 0.78, y_x + 0.42), P(x0 + 0.78, y_f - 0.55), stroke_width=2, color=GREY_B),
        )
        tetes = VGroup(self.t("x", 26).move_to(P(x0 + 0.38, y_x)),
                       self.t("f ′(x)", 24).move_to(P(x0 + 0.38, y_s)),
                       self.t("f(x)", 24).move_to(P(x0 + 0.38, y_f)))
        cases = VGroup(*[self.t(b, 26).move_to(P(xs[i], y_x)) for i, b in enumerate(bornes)])
        sg = VGroup(*[self.t(s, 30, VERT_OK if s == "+" else ROUGE_ERREUR)
                      .move_to(P((xs[i] + xs[i + 1]) / 2, y_s)) for i, s in enumerate(signes)])

        # ⛔⛔ L'ECART DE 0,42 ETAIT CONSTANT, LA LARGEUR DES VALEURS NE L'EST PAS.
        # Les fleches partaient toujours a 0,42 du bord de colonne, quelle que soit la
        # valeur ecrite la. Pour « 0 » ou « -1 » (demi-largeur ~ 0,10) c'est large ;
        # pour « 1+ln 2 » (demi-largeur ~ 0,55) la pointe rouge mordait sur le « 1 »
        # et la queue verte partait du « 2 ». Mesure sur la planche de E6 `02-idee` le
        # 30/11 : des pixels PARTAGES entre la pointe et le chiffre.
        # ⭐⭐ C'est la troisieme fois du jour, sous une troisieme robe : un ecart
        # ABSOLU en face d'un objet dont la taille ne l'est pas (§ 19.6 pour la police
        # d'etiquette, § 23 pour la place sur l'axe). ⛔ La regle : un garde-fou de
        # placement se calcule sur la TAILLE MESUREE de ce qu'il doit eviter.
        # ⭐ On construit donc les valeurs d'ABORD, et chaque fleche s'ecarte de la
        # demi-largeur reelle de ses deux voisines, sans jamais descendre sous 0,42.
        fleches, bouts = VGroup(), VGroup()
        ys, par_colonne = {}, {}
        for i, (a, b) in enumerate(valeurs):
            monte = signes[i] == "+"
            ya, yb = (y_f - 0.42, y_f + 0.42) if monte else (y_f + 0.42, y_f - 0.42)
            ys[i] = (ya, yb)
            par_colonne[i] = self.t(a, 24).move_to(P(xs[i] - 0.02, ya))
            if i == len(valeurs) - 1:
                par_colonne[i + 1] = self.t(b, 24).move_to(P(xs[i + 1] + 0.02, yb))
        for k in sorted(par_colonne):
            bouts.add(par_colonne[k])

        # la place que la valeur de la colonne k occupe de part et d'autre du bord
        def _degage(k):
            t = par_colonne.get(k)
            return 0.42 if t is None else max(0.42, t.width / 2 + 0.12)

        for i, (a, b) in enumerate(valeurs):
            monte = signes[i] == "+"
            ya, yb = ys[i]
            fleches.add(Arrow(P(xs[i] + _degage(i), ya), P(xs[i + 1] - _degage(i + 1), yb),
                              buff=0, stroke_width=3, max_tip_length_to_length_ratio=0.12,
                              color=VERT_OK if monte else ROUGE_ERREUR))

        g = VGroup(traits, tetes, cases, sg, fleches, bouts)
        self.sans_audit(g)
        g.cases, g.signes, g.fleches, g.bouts = cases, sg, fleches, bouts
        return g

    # ── LA PENTE — l'objet de CETTE série, et il est NEUF ───────────────────
    #
    # ⭐⭐ CE QUE LA SÉRIE DOIT FAIRE COMPRENDRE : la dérivée n'est pas une formule,
    # c'est UN NOMBRE QU'ON LIT SUR UN DESSIN — la pente de la tangente. Tant que
    # l'élève n'a pas vu ce nombre se lire, « f ′(x) = 2x » n'est qu'une recette.
    # D'où `g_tangente` et surtout `g_triangle_pente`, qui est au cœur du socle : on
    # avance de 1 vers la droite, on regarde de combien on monte, et CE nombre est la
    # dérivée. Les formules (E1) sont alors des raccourcis pour un nombre déjà vu.
    #
    # LE CODE COULEUR DE LA SÉRIE, et il tient les seize épisodes :
    #   bleu   = la courbe de f        — ce qu'on observe ;
    #   ambre  = la tangente, la pente — c'est la DÉRIVÉE, vue ;
    #   violet = la sécante, et la courbe de f ′ quand on la trace à côté ;
    #   vert   = le résultat juste, le trajet parcouru ;
    #   rouge  = l'erreur, le piège ;
    #   gris pointillé = les constructions de lecture (pointillés, niveaux).
    #
    # ⛔ CE SOCLE N'A PAS DE CONTRAINTE D'ORTHONORMALITÉ, ET C'EST UNE DÉCISION.
    # `miroir()` de la série du logarithme LÈVE si les deux échelles diffèrent, parce
    # qu'une symétrie par y = x n'y ressemblerait plus. Ici le propos est une PENTE,
    # et une pente n'est pas un angle : « +1 à droite, +4 en haut » se lit sur un
    # repère non orthonormé exactement comme sur un repère carré, pourvu que les deux
    # côtés du triangle portent leur valeur écrite. ⚠️ La contrepartie est écrite une
    # fois pour toutes : **la série ne dit JAMAIS « la tangente fait 45° »**, ni
    # « regarde l'angle » — elle dit toujours un nombre. Le § 19.2 de la note du
    # logarithme nomme le prix de l'autre choix : imposer une contrainte là où elle ne
    # sert pas coûte les trois quarts de la figure.
    #
    # ⭐⭐ UNE SEULE POSEUSE D'ÉTIQUETTE POUR TOUTE LA SÉRIE — `_g_etiq`. Le socle du
    # logarithme portait la même logique à TROIS endroits (`m_pt_nomme`,
    # `m_valeur_axe`, `m_etiq_courbe`) avec trois niveaux de rigueur, et sa note le
    # résume ainsi : « c'est toujours le moins rigoureux qui décide de ce qu'on voit à
    # l'écran » (§ 20.4, piège n° 2, qui a mordu DEUX fois). Ici les quatre poseuses
    # passent par la même, qui essaie des places, vérifie le cadre ET le registre, et
    # CRIE quand aucune place n'est libre.

    def graphe(self, f, xr, yr, centre=(-3.55, 0.1), w=5.4, h=4.0, grad_x=(), grad_y=(),
               fp=None, color=BLEU_CALCUL, trace=None, sw=4, nom=None):
        """Le repère et la courbe de f, rendus ADRESSABLES (`G.ax`, `G.etiq`, `G.cf`).

        `f`     : la fonction, `fp` : sa dérivée (facultative — sinon elle est
                  approchée par un taux d'accroissement centré, ce qui suffit à
                  DESSINER une tangente mais ⛔ ne doit jamais servir à AFFICHER un
                  nombre : un nombre affiché se calcule à la main dans l'épisode) ;
        `trace` : (x0, x1) si la courbe ne se trace pas sur tout l'intervalle.

        ⭐ Un `play` sur un glyphe pris au hasard dans un groupe est un défaut déjà
        payé trois fois dans la maison : tout ce qui s'anime a un nom.

        ⛔⛔ LE GARDE-FOU QUI REMPLACE CELUI DE L'ORTHONORMALITÉ : **une courbe qui
        sort de la fenêtre ne le dit à personne.** Un SVG coupe ce qui dépasse sans un
        mot, `BORDS=1` ne surveille que les objets inscrits, et une courbe tronquée
        reste une courbe. On échantillonne donc le tracé et on CRIE le dépassement
        avec sa valeur mesurée. ⚠️ Sortir du cadre est parfois VOULU (on préfère
        sortir que comprimer l'échelle) : d'où un `print`, pas une exception."""
        ax, etiq = self.plan_axes(xr, yr, centre=centre, w=w, h=h,
                                  grad_x=grad_x, grad_y=grad_y)
        x0, x1 = trace if trace else (xr[0], xr[1])
        g = VGroup(ax, etiq)
        g.ax, g.etiq = ax, etiq
        g.f, g.fp = f, fp
        g.xr, g.yr = tuple(xr), tuple(yr)
        g.x0, g.x1 = x0, x1
        # ⭐ Le registre des textes déjà posés DÉMARRE avec les graduations de l'axe :
        # une graduation est un texte comme un autre, et c'est une correction payée à
        # la planche de E1 du logarithme (une étiquette collée à la graduation « 1 »).
        g.etiquettes = list(etiq)
        g.ux = float(np.linalg.norm(ax.c2p(1, 0) - ax.c2p(0, 0)))
        g.uy = float(np.linalg.norm(ax.c2p(0, 1) - ax.c2p(0, 0)))
        g.cf = self.courbe(ax, f, x0, x1, color=color, sw=sw)
        g.courbes = [g.cf]
        g.nom = nom
        deborde = [(x, f(x)) for x in np.linspace(x0, x1, 60)
                   if not (yr[0] - 1e-9 <= f(x) <= yr[1] + 1e-9)]
        if deborde:
            pire = max(deborde, key=lambda c: abs(c[1]))
            print(f"HORS-FENETRE {getattr(self, '_cle_voix', '?')} : la courbe sort de "
                  f"[{yr[0]} ; {yr[1]}] sur {len(deborde)}/60 points, au pire "
                  f"f({pire[0]:.2f}) = {pire[1]:.2f}", flush=True)
        return g

    def g_fp(self, G, a):
        """f ′(a) : la dérivée donnée si elle l'est, sinon un taux centré.

        ⛔ Ne JAMAIS afficher ce nombre quand `G.fp` est absente : un taux
        d'accroissement sur 1e−5 donne 0,4999999 là où l'écran doit écrire 0,5, et une
        vidéo de maths qui affiche 0,4999999 est une faute. Il sert à DESSINER."""
        if G.fp is not None:
            return float(G.fp(a))
        h = 1e-5
        return (float(G.f(a + h)) - float(G.f(a - h))) / (2 * h)

    def g_effacer(self, G):
        """Les animations qui effacent TOUT le graphe — axes, graduations, courbes et
        ÉTIQUETTES.

        ⛔⛔ POURQUOI CETTE MÉTHODE EXISTE : `graphe()` rend un `VGroup(ax, etiq)` dont
        les courbes et les étiquettes sont des ATTRIBUTS, pas des enfants. `FadeOut(G)`
        n'efface donc QUE les axes, et les courbes restent à l'écran sans un mot — la
        série du logarithme l'a payé sur sa planche de E1 `04b`, où trois blocs de
        réponse s'écrivaient par-dessus les courbes de la question.
        ⭐ Et elle n'oublie PAS les étiquettes : c'était le piège n° 1 de ce socle-là
        (§ 19.6 de sa note), qui a laissé un « ln » orphelin flotter sur E4 `04b`
        parce que chaque épisode le contournait à la main — et **un contournement par
        épisode est un contournement qu'un épisode oubliera**."""
        objets = [G.ax, G.etiq] + list(getattr(G, "courbes", [])) \
            + list(getattr(G, "etiquettes", []))
        vus, sortie = set(), []
        for m in objets:
            if id(m) in vus or m not in self.mobjects:
                continue
            vus.add(id(m))
            sortie.append(FadeOut(m))
        return sortie

    def _dans_cadre(self, mob, marge=0.18):
        """⛔⛔ UN SVG COUPE CE QUI DÉPASSE, SANS UN MOT. Le dry run ne le dit pas,
        l'audit ne le dit pas : un texte hors cadre est simplement absent de l'image.
        D'où ce test, appelé à chaque pose d'étiquette.
        ⚠️ Les bornes sont celles du 16:9. ⛔ Le socle des SHORTS le RÉÉCRIT sur le
        cadre réel : en 9:16 la marge utile s'arrête à x = 2,115, et ces ±7,1
        laisseraient passer une étiquette largement hors de l'image."""
        g, d = mob.get_left()[0], mob.get_right()[0]
        b, h = mob.get_bottom()[1], mob.get_top()[1]
        return (g > -7.1 + marge and d < 7.1 - marge
                and b > -4.0 + marge and h < 4.0 - marge)

    def _chevauche(self, G, mob):
        """`mob` touche-t-il un texte déjà posé sur CE repère ? ⭐ Avec la marge
        `ECART` : un lecteur a besoin d'un BLANC entre deux textes, pas seulement de
        deux boîtes qui ne se croisent pas. Seuil étalonné sur l'image par la série
        sinus-cosinus — à 0,05 deux étiquettes passaient le test et se lisaient
        collées."""
        for autre in G.etiquettes:
            if (abs(mob.get_center()[0] - autre.get_center()[0])
                    < (mob.width + autre.width) / 2 + ECART
                    and abs(mob.get_center()[1] - autre.get_center()[1])
                    < (mob.height + autre.height) / 2 + ECART):
                return True
        return False

    def _g_etiq(self, G, texte, ancre, essais, color=WHITE, fs=24, buff=0.14,
                quoi="etiq", hors_audit=False):
        """LA POSEUSE D'ÉTIQUETTE DE LA SÉRIE — et il n'y en a qu'une.

        Elle essaie les places de `essais` dans l'ordre, garde la PREMIÈRE qui est
        dans le cadre et ne chevauche aucun texte déjà posé sur CE graphe, et CRIE si
        aucune n'est libre.

        ⭐ L'ordre des essais garde la place habituelle EN PREMIER : sur un repère
        pleine taille, rien ne bouge.
        ⭐⭐ « CHANGER DE PLACE, PAS DÉPLACER UN PEU » — la leçon du § 19.6 de la note
        du logarithme : un essai à un demi-pas (juste au-dessus du point d'ancrage)
        retombe sur la courbe, qui est l'objet qu'on voulait éviter. Les essais d'une
        étiquette sortent donc du couloir d'un coup, en diagonale.
        ⛔⛔ ET LE REGISTRE VIT SUR `G`, PAS SUR LA SCÈNE : un écran de QUESTION
        construit son repère, l'écran de RÉPONSE le réutilise sans `clear()`, et
        `dire()` vient de vider tout registre porté par la scène. La bonne portée
        n'est ni l'appel ni l'écran, c'est LE REPÈRE."""
        t = self._lisible(self.t(texte, fs, color))
        # ⛔⛔ UN NOMBRE QU'ON LIT SUR UNE FIGURE SORT DE L'AUDIT, ET C'EST UNE
        # INCOHÉRENCE DU SOCLE VOISIN QUI EST CORRIGÉE ICI. `AUDIT=1` cherche chaque
        # nombre affiché dans le TEXTE de la voix. Une valeur posée sur un axe, ou le
        # « +1 » d'un triangle de pente, est un nombre qu'on LIT — exactement comme
        # une graduation, qui est `sans_audit` depuis toujours.
        # ⚠️ Et dans le socle du logarithme la MÊME étiquette était auditée ou non
        # selon le hasard : `m_valeur_axe` RECOLORE la graduation quand l'axe porte
        # déjà cette valeur (donc elle rend un objet `sans_audit`), et en pose une
        # neuve sinon (donc auditée). Mesuré sur E1 de cette série : `05-appliquer`
        # criait `AUDIT-ABSENT « 3 »` parce que la voix dit « à la troisième seconde »
        # et l'écran écrit « 3 » — un faux positif que rien ne distinguait d'un vrai.
        # ⭐ `lettres()` et pas `sans_audit()` : `AUDIT_TOUT=1` les rend visibles, donc
        # l'inventaire de ce que l'audit ne couvre pas reste possible.
        if hors_audit:
            self.lettres(t)
        for i, d in enumerate(essais):
            b = buff if not isinstance(d, tuple) else d[1]
            dd = d if not isinstance(d, tuple) else d[0]
            t.next_to(ancre, dd, buff=b)
            if self._dans_cadre(t) and not self._chevauche(G, t):
                break
        else:
            i = len(essais) - 1
            print(f"RECOUVREMENT {quoi} « {texte[:22]} » : aucune des {len(essais)} "
                  f"places n'est libre sur ce repere (cote reduit ?)", flush=True)
        if i:
            print(f"PLACE {getattr(self, '_cle_voix', '?')} {quoi} « {texte[:22]} » : "
                  f"essai n° {i + 1}/{len(essais)}", flush=True)
        G.etiquettes.append(t)
        return t

    def g_etiq_courbe(self, G, nom, x=None, color=None, fs=26, dessous=False):
        """Le nom d'une courbe, posé sur elle. ⛔ Sans ça, deux courbes de couleurs
        différentes restent deux courbes de couleurs différentes : l'élève doit
        pouvoir les NOMMER.

        ⭐⭐ LA TAILLE D'UNE ÉTIQUETTE EST ABSOLUE, CELLE DE LA FIGURE NE L'EST PAS —
        c'est le mécanisme qui a coûté deux défauts à la série du logarithme (§ 20.4).
        Le placement qui dégage l'axe sur un repère de 4,9 tombe dessus sur un repère
        de 2,9. D'où le passage par `_g_etiq`, qui MESURE au lieu de supposer."""
        x = G.x1 - 0.12 * (G.x1 - G.x0) if x is None else x
        color = color or G.cf.get_color()
        ancre = G.ax.c2p(x, float(G.f(x)))
        essais = ([DOWN + RIGHT, DOWN, RIGHT, (DOWN + RIGHT) * 1.9, UP + RIGHT]
                  if dessous else
                  [UP + RIGHT, UP, RIGHT, (UP + RIGHT) * 1.9, DOWN + RIGHT, LEFT])
        return self._g_etiq(G, nom, ancre, essais, color, fs, 0.12, "etiq_courbe")

    def g_pt(self, G, x, y, color=VERT_OK, r=0.085):
        return Dot(G.ax.c2p(x, y), color=color, radius=r)

    def g_pt_nomme(self, G, x, y, texte, color=VERT_OK, fs=24, fuite=None):
        """Un point et son étiquette, posée LOIN de ce qui est déjà là."""
        p = self.g_pt(G, x, y, color)
        essais = ([fuite] if fuite is not None else []) + [
            UP + RIGHT, DOWN + RIGHT, UP + LEFT, DOWN + LEFT, UP, DOWN, LEFT, RIGHT]
        t = self._g_etiq(G, texte, p, essais, color, fs, 0.14, "pt_nomme")
        return VGroup(p, t)

    def g_valeur_axe(self, G, axe, v, texte, color=None, fs=24):
        """Une valeur posée SUR un axe, à l'endroit où elle est lue.

        ⭐⭐ SI L'AXE PORTE DÉJÀ CETTE VALEUR, ON LA RECOLORE au lieu d'en poser une
        seconde — et c'est la vraie cause du défaut mesuré sur la série voisine, pas
        le placement : on y écrivait un « 2 » ambre par-dessus la courbe pour désigner
        une abscisse que l'axe écrivait déjà en blanc, 0,4 unité plus bas.
        ⛔⛔ ON S'ÉCARTE PERPENDICULAIREMENT À L'AXE, JAMAIS LE LONG : glisser un « 2 »
        de 0,4 vers la droite le ferait désigner une AUTRE abscisse, et une étiquette
        de valeur qui bouge le long de son axe devient FAUSSE — c'est pire qu'un
        chevauchement. On ne traverse de l'autre côté qu'en dernier recours, parce que
        de l'autre côté il y a les COURBES, que le registre ne surveille pas."""
        color = color or (BLEU_CALCUL if axe == "y" else WHITE)
        ax_x = 0 if G.xr[0] <= 0 <= G.xr[1] else G.xr[0]
        ax_y = 0 if G.yr[0] <= 0 <= G.yr[1] else G.yr[0]
        ancre = G.ax.c2p(v, ax_y) if axe == "x" else G.ax.c2p(ax_x, v)
        axe_i = 0 if axe == "x" else 1
        for e in G.etiquettes:
            if getattr(e, "original_text", "") != texte:
                continue
            if abs(e.get_center()[axe_i] - ancre[axe_i]) < 0.28:
                e.set_color(color)
                return e
        ecart = 0.46 if axe == "x" else 0.62
        d1, d2 = (DOWN, UP) if axe == "x" else (LEFT, RIGHT)
        essais = [(d1, 0.16), (d1, 0.16 + ecart), (d2, 0.16), (d2, 0.16 + ecart)]
        return self._g_etiq(G, texte, ancre, essais, color, fs, 0.16, "valeur_axe",
                            hors_audit=True)

    def g_frontiere(self, G, axe, v, color=JAUNE_TITRE, sw=3):
        """La droite x = v ou y = v, en pointillés, et INSCRITE au registre des
        frontières — `_coupee` s'en sert pour ne pas faire barrer un texte par un
        trait."""
        if axe == "y":
            l = DashedLine(G.ax.c2p(G.xr[0], v), G.ax.c2p(G.xr[1], v),
                           color=color, stroke_width=sw)
        else:
            l = DashedLine(G.ax.c2p(v, G.yr[0]), G.ax.c2p(v, G.yr[1]),
                           color=color, stroke_width=sw)
        self._noter_frontiere(axe, float(l.get_center()[0 if axe == "x" else 1]))
        self.sans_audit(l)
        l.set_z_index(-1)
        return l

    def _g_bornes_droite(self, G, a, pente, demi):
        """Les deux bouts d'un segment de droite de pente donnée passant par
        (a ; f(a)), COUPÉS pour rester dans la fenêtre.

        ⛔⛔ C'EST LE DÉFAUT QUE LA SÉRIE AURAIT PAYÉ SEIZE FOIS. Une tangente est une
        droite : dès que la pente dépasse (yr[1] − yr[0]) / (2 × demi), elle sort du
        cadre par le haut et par le bas. En paysage ça fait un trait qui traverse la
        colonne de droite ; en 9:16, où le cadre fait 4,5 d'unités de large pour 8 de
        haut, ça arrive pour une pente de 2. ⭐ On borne donc en x ET en y, et le
        segment reste une tangente — il montre la DIRECTION, pas la droite entière."""
        ya = float(G.f(a))
        dx = demi
        if abs(pente) > 1e-9:
            dx = min(dx, abs((G.yr[1] - ya) / pente), abs((ya - G.yr[0]) / pente))
        xg = max(G.xr[0], a - dx)
        xd = min(G.xr[1], a + dx)
        return xg, xd, ya

    def g_tangente(self, G, a, demi=1.25, color=ORANGE_RETENUE, sw=5, pente=None):
        """LA TANGENTE en a : la droite qui colle à la courbe, juste là.

        `pente` force f ′(a) — à utiliser quand l'épisode la connaît exactement.
        ⭐ Elle est TRACÉE comme un segment court et centré sur son point de contact :
        une tangente dessinée d'un bord à l'autre du repère ne se distingue plus d'une
        droite quelconque, et c'est le contact qui est le propos."""
        p = self.g_fp(G, a) if pente is None else float(pente)
        xg, xd, ya = self._g_bornes_droite(G, a, p, demi)
        l = Line(G.ax.c2p(xg, ya + p * (xg - a)), G.ax.c2p(xd, ya + p * (xd - a)),
                 color=color, stroke_width=sw)
        self.sans_audit(l)
        return l

    def g_secante(self, G, a, h, color=VIOLET_ACCENT, sw=4, prolonger=0.35):
        """LA SÉCANTE entre (a ; f(a)) et (a+h ; f(a+h)) — la pente MOYENNE.

        ⭐ C'est l'objet qui fait comprendre la dérivée : on rapproche h de 0 et la
        sécante devient la tangente. Elle se prolonge un peu de chaque côté, sinon
        elle ressemble à une corde et non à une droite."""
        ya, yb = float(G.f(a)), float(G.f(a + h))
        p = (yb - ya) / h
        xg, xd = a - prolonger * abs(h), a + h + prolonger * abs(h)
        xg, xd = max(G.xr[0], xg), min(G.xr[1], xd)
        l = Line(G.ax.c2p(xg, ya + p * (xg - a)), G.ax.c2p(xd, ya + p * (xd - a)),
                 color=color, stroke_width=sw)
        self.sans_audit(l)
        return l

    def g_triangle_pente(self, G, a, dx=1.0, color=ORANGE_RETENUE, pente=None,
                         texte_dx=None, texte_dy=None, fs=22, sw=4):
        """⭐⭐ LE GESTE DE LA SÉRIE : on avance de `dx` vers la droite, on regarde de
        combien on monte, et CE nombre est la dérivée.

        Rendu adressable : `T.h` (le côté horizontal), `T.v` (le vertical),
        `T.etiq_h`, `T.etiq_v`, `T.sommet`.
        ⛔ Les deux côtés portent leur valeur ÉCRITE, et c'est ce qui autorise un
        repère non orthonormé (voir le bloc en tête de cette boîte) : la pente se lit
        sur les deux nombres, jamais sur l'angle.
        ⚠️ `texte_dy` se passe à la main dès que le nombre n'est pas rond : la dérivée
        approchée de `g_fp` ne doit JAMAIS s'afficher."""
        p = self.g_fp(G, a) if pente is None else float(pente)
        ya = float(G.f(a))
        dy = p * dx
        A, B, C = G.ax.c2p(a, ya), G.ax.c2p(a + dx, ya), G.ax.c2p(a + dx, ya + dy)
        hh = Line(A, B, color=color, stroke_width=sw)
        vv = Line(B, C, color=color, stroke_width=sw)
        g = VGroup(hh, vv)
        g.h, g.v, g.sommet = hh, vv, C
        self.sans_audit(g)
        t_h = texte_dx if texte_dx is not None else f"+{self.nombre(dx)}"
        t_v = texte_dy if texte_dy is not None else self.nombre(round(dy, 4))
        g.etiq_h = self._g_etiq(G, t_h, hh, [DOWN, (DOWN, 0.42), UP], color, fs,
                                0.12, "triangle_dx", hors_audit=True)
        g.etiq_v = self._g_etiq(G, t_v, vv, [RIGHT, (RIGHT, 0.42), LEFT], color, fs,
                                0.12, "triangle_dy", hors_audit=True)
        return VGroup(g, g.etiq_h, g.etiq_v)

    def rect_produit(self, u=2.0, v=1.4, du=0.55, dv=0.42, centre=(-3.6, -0.3),
                     k=1.25, fs=24):
        """⭐⭐ LE RECTANGLE QUI GRANDIT — la règle du produit, VUE avant d'être écrite.

        Un rectangle de côtés u et v a pour aire u × v. Quand u gagne un peu et v
        gagne un peu, l'aire gagne **DEUX bandes** — u′v à droite, uv′ en haut — plus
        un petit carré de coin qui disparaît. C'est pour ça que (uv)′ a deux termes,
        et c'est la seule façon de le faire comprendre sans démonstration.

        Adressable : `R.base`, `R.bande_u` (la bande de droite), `R.bande_v` (celle du
        haut), `R.coin`, `R.cotes` (les quatre étiquettes), `R.etiq_u`, `R.etiq_v`.
        ⛔ Chaque morceau est nommé : un `play` sur un glyphe pris au hasard dans un
        groupe est un défaut déjà payé trois fois dans la maison.
        ⚠️ `k` met tout à l'échelle de l'écran — les longueurs sont en unités Manim,
        pas en unités de données : ce dessin n'est pas un graphe, il n'a pas de repère,
        et c'est voulu. Un rectangle posé dans un repère obligerait à graduer des axes
        qui ne disent rien ici.
        """
        x0, y0 = centre[0] - k * (u + du) / 2, centre[1] - k * (v + dv) / 2
        U, V, DU, DV = k * u, k * v, k * du, k * dv

        def rect(ax, ay, w, h, coul, op):
            return Polygon(P(ax, ay), P(ax + w, ay), P(ax + w, ay + h), P(ax, ay + h),
                           stroke_width=0, fill_color=coul, fill_opacity=op)

        base = rect(x0, y0, U, V, BLEU_CALCUL, 0.30)
        bande_u = rect(x0 + U, y0, DU, V, ORANGE_RETENUE, 0.45)
        bande_v = rect(x0, y0 + V, U, DV, VIOLET_ACCENT, 0.45)
        coin = rect(x0 + U, y0 + V, DU, DV, GREY_B, 0.35)
        cadre = Polygon(P(x0, y0), P(x0 + U + DU, y0), P(x0 + U + DU, y0 + V + DV),
                        P(x0, y0 + V + DV), stroke_color=GREY_A, stroke_width=2,
                        fill_opacity=0)
        g = VGroup(base, bande_u, bande_v, coin, cadre)
        g.base, g.bande_u, g.bande_v, g.coin, g.cadre = (base, bande_u, bande_v,
                                                         coin, cadre)
        g.etiq_u = self._lisible(self.t("u", fs, BLEU_CALCUL)).next_to(
            base, DOWN, buff=0.12)
        g.etiq_v = self._lisible(self.t("v", fs, BLEU_CALCUL)).next_to(
            base, LEFT, buff=0.12)
        g.etiq_du = self._lisible(self.t("u′", fs, ORANGE_RETENUE)).next_to(
            bande_u, DOWN, buff=0.12)
        g.etiq_dv = self._lisible(self.t("v′", fs, VIOLET_ACCENT)).next_to(
            bande_v, LEFT, buff=0.12)
        g.cotes = VGroup(g.etiq_u, g.etiq_v, g.etiq_du, g.etiq_dv)
        # ⛔ Les quatre lettres sont des étiquettes de FIGURE : elles sortent de
        # l'audit, comme les graduations d'un axe. La voix dit « un rectangle de côtés
        # u et v », elle n'énonce pas un nombre.
        self.lettres(g.cotes)
        if not self._dans_cadre(VGroup(g, g.cotes)):
            print(f"HORS-CADRE rect_produit : le rectangle sort du cadre "
                  f"(k = {k}) — reduire k", flush=True)
        return VGroup(g, g.cotes)

    def chaine(self, etapes, y=0.0, x=-3.55, larg=6.2, fs=26, buff=0.28):
        """UNE CHAÎNE DE MACHINES : des valeurs et des boîtes, reliées par des flèches.

        `etapes` : une liste de `(texte, genre, couleur)` où `genre` vaut « val » (une
        valeur nue) ou « machine » (une boîte). C'est l'objet de l'épisode 3 : une
        composée est DEUX MACHINES À LA SUITE, et l'ordre n'est pas un détail.

        ⭐ Adressable : `g.cases` (chaque étape dans l'ordre) et `g.fleches`.
        ⚠️ Elle est bornée en largeur, et la borne est MESURÉE : `BORDS=1` a sorti
        `x[−6,80 ; −0,20]` sur la chaîne de cinq étapes du banc d'essai, pour une marge
        de 3 % qui s'arrête à 6,68. Une largeur de 6,6 centrée en x = −3,55 part donc à
        −6,85 — hors cadre, et un SVG coupe ce qui dépasse sans un mot. 6,2 tient avec
        0,03 de reste à gauche."""
        cases, fleches = VGroup(), VGroup()
        morceaux = VGroup()
        for i, (txt, genre, coul) in enumerate(etapes):
            if i:
                fl = Arrow(ORIGIN, RIGHT * 0.62, buff=0, stroke_width=4,
                           max_tip_length_to_length_ratio=0.3, color=GREY_A)
                self.sans_audit(fl)
                fleches.add(fl)
                morceaux.add(fl)
            t = self.t(txt, fs, coul)
            if genre == "machine":
                cadre = RoundedRectangle(width=t.width + 0.44,
                                         height=max(0.72, t.height + 0.34),
                                         corner_radius=0.12, stroke_color=coul,
                                         stroke_width=3, fill_color=FOND_CARTE,
                                         fill_opacity=1)
                case = VGroup(cadre, t.move_to(cadre))
            else:
                case = VGroup(t)
            cases.add(case)
            morceaux.add(case)
        morceaux.arrange(RIGHT, buff=buff).move_to(P(x, y))
        if morceaux.width > larg:
            morceaux.scale_to_fit_width(larg).move_to(P(x, y))
        g = VGroup(morceaux)
        g.cases, g.fleches = cases, fleches
        return g

    # ── la question-pause (reprise telle quelle de espace_ecrans.py) ────────

    def carte_choix(self, lettre, corps, largeur=4.1, fs=32):
        rond = Circle(radius=0.25 * fs / 32, fill_color=BLEU_CALCUL, fill_opacity=1, stroke_width=0)
        l = Text(lettre, font_size=fs, color=WHITE, weight=BOLD).move_to(rond)
        c = corps if isinstance(corps, Mobject) else Text(corps, font_size=fs, color=WHITE)
        ligne = VGroup(VGroup(rond, l), c).arrange(RIGHT, buff=0.25)
        if ligne.width > largeur - 1.15:
            ligne.scale_to_fit_width(largeur - 1.15)
        cadre = RoundedRectangle(width=largeur, height=max(0.72, ligne.height + 0.28),
                                 corner_radius=0.14, stroke_color=BLEU_CALCUL, stroke_width=3,
                                 fill_color=FOND_CARTE, fill_opacity=1)
        ligne.move_to(cadre).align_to(cadre.get_left() + RIGHT * 0.2, LEFT)
        return VGroup(cadre, ligne)

    def q_tete(self, question, choix, largeur=4.1, xl=XL):
        """« Question ! », l'énoncé, les TROIS cartes, la pause.

        ⭐⭐ `largeur` et `xl` : une carte de 4,1 posée à x = 2,2 n'offre que 2,20 à son
        texte, et un choix de quatre lignes y tombe à 14,6 px QUELLE QUE SOIT la police
        demandée — c'est la réduction qui décide, pas la police. Le remède est la
        LARGEUR : `largeur=6.0, xl=0.6` offre 4,10, et le même choix tient à 26 px. La
        donnée de gauche doit alors s'arrêter avant x = 0,4.
        ⚠️ Le bas de `pause` doit rester au-dessus de −2,15, sinon il s'écrit sur la
        tête de Ti-Margo."""
        tete = VGroup(pastille_pause(0.38), self.t("Question !", 38, ORANGE_RETENUE)).arrange(RIGHT, buff=0.22)
        self.col(tete, 3.15)
        rebours = CompteARebours(5, r=0.34, fs=32).next_to(tete, RIGHT, buff=0.35)
        if rebours.get_right()[0] > BORD_X:
            rebours.shift(LEFT * (rebours.get_right()[0] - BORD_X))
        q = VGroup(*[x if isinstance(x, Mobject) else self.t(x, 32) for x in question])
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(q, 0, xl)
        q.align_to(P(0, tete.get_bottom()[1] - 0.25), UP)
        cartes = VGroup(*[self.carte_choix(l, c, largeur=largeur)
                          for l, c in zip("ABC", choix)]).arrange(DOWN, buff=0.16)
        self.col(cartes, 0, xl)
        cartes.align_to(P(0, q.get_bottom()[1] - 0.3), UP)
        pause = self.col(self.t("Mets pause, et choisis !", 32, ORANGE_RETENUE),
                         cartes.get_bottom()[1] - 0.45, xl)
        if pause.width < 3.5:
            pause = VGroup(self.t("Mets pause,", 32, ORANGE_RETENUE),
                           self.t("et choisis !", 32, ORANGE_RETENUE))
            pause.arrange(DOWN, aligned_edge=LEFT, buff=0.08)
            pause.move_to(P(0, cartes.get_bottom()[1] - 0.2), aligned_edge=UP).align_to(P(xl, 0), LEFT)
        return tete, q, cartes, pause, rebours

    def choix2(self, l1, l2, fs=28):
        """Un choix en DEUX lignes : une phrase longue dans une carte de 4,1 tombe à
        ~10 px, illisible sur un téléphone."""
        return VGroup(self.t(l1, fs), self.t(l2, fs)).arrange(DOWN, aligned_edge=LEFT, buff=0.06)

    def choix3(self, l1, l2, l3, fs=28):
        """Un choix en TROIS lignes de 14 caractères au plus : le texte tient à ~20 px.
        ⚠️ Avec trois choix à trois lignes, la question ne doit pas dépasser DEUX
        lignes, sinon le bas des cartes descend sur Ti-Margo."""
        return VGroup(self.t(l1, fs), self.t(l2, fs), self.t(l3, fs)).arrange(
            DOWN, aligned_edge=LEFT, buff=0.06)

    def q_montrer_choix(self, cartes):
        """Les cartes paraissent quand la voix les dit, une par une."""
        voix = self._texte_voix
        deb = [voix.find(f"{L} : ") for L in "ABC"]
        for k, (c, L) in enumerate(zip(cartes, "ABC")):
            i = deb[k]
            if i < 0:
                raise ValueError(f"« {L} : » absent de la voix {self._cle_voix}")
            self.au_pos(i)
            self.play(FadeIn(c[0]), FadeIn(c[1][0], shift=RIGHT * 0.15), run_time=0.2)
            self.au_pos(i + 4)
            self.play(FadeIn(c[1][1], shift=RIGHT * 0.15), run_time=0.2)

    def t_pos(self, i):
        """L'instant où la voix atteint le caractère i. Avec les marques si elles sont
        là ; sinon au prorata des caractères, comme `Notion6e.au_mot`."""
        m = self._marques().get(getattr(self, "_cle_voix", None)) or []
        if m:
            return self._debut_voix + max([x[1] for x in m if x[0] <= i] or [0.0])
        if not self._duree_voix:
            return self.renderer.time
        return self._debut_voix + self._duree_voix * i / max(1, len(self._texte_voix))

    def au_pos(self, i):
        reste = self.t_pos(i) - self.renderer.time
        if reste < -0.3 and self._marques():
            print(f"RETARD {self._cle_voix} pos {i} : {-reste:.2f} s", flush=True)
        if reste > 0.03:
            self.wait(reste)

    def au_fin(self, extrait, n=1):
        """Attend que la voix ait FINI de dire `extrait`, et non qu'elle le COMMENCE.

        ⛔⛔ CE HELPER MANQUAIT, ET C'EST LA CAUSE DE 163 `AUDIT-AVANCE` (27/11, après
        les WAV). `analyse_ecrans.py` a été recopié de `espace_ecrans.py` « sans le
        3D » — et `au_fin` est tombé dans la recopie. Mesure : les 5 épisodes de cette
        série l'appelaient **0 fois** ; `ps_espace_angle.py` l'appelle 50 fois et
        `espace_plan_equation.py` 28 fois. Les deux séries ont le même besoin, une
        seule avait l'outil.

        ⭐⭐ CE QU'IL SOIGNE. Une ligne entière paraît d'un coup. Posée au PREMIER mot
        de ce que la voix en dit, ses derniers nombres sont à l'écran avant d'être dits
        — « f(1) = 5 » posé sur « f de 1 » met le 5 à l'écran 7 s avant qu'on l'entende.
        C'est le piège n° 6 de la série des entiers : **une ligne qui finit par un
        nombre se pose à l'instant de CE nombre.** La série espace l'avait mesuré sur
        son épisode 3 : 40 `AUDIT-AVANCE`, dont 35 de cette seule cause, et aucun ne
        dépassait 1,9 s — donc aucun ne sautait aux yeux. Ici ils montent à 17 s.

        ⚠️ L'extrait doit couvrir la ligne JUSQU'À son dernier nombre, intervalle
        compris : `au_fin("f de 1 vaut 5")`, pas `au_fin("f de 1")`.
        ⚠️ Sans marques, `t_pos` estime au prorata des caractères et la fin de
        l'extrait est alors une MEILLEURE estimation que son début — le repli reste bon.
        """
        i = -1
        for _ in range(n):
            i = self._texte_voix.find(extrait, i + 1)
            if i < 0:
                raise ValueError(f"« {extrait} » (n = {n}) absent de la voix "
                                 f"{self._cle_voix}")
        j = i + len(extrait)
        m = self._marques().get(self._cle_voix) or []
        dedans = [p for p, _ in m if i <= p < j]
        self.au_pos(max(dedans) if dedans else j - 1)

    def q_pause(self, pause, rebours, cle_q, t0, bonne):
        self.au_mot("Mets pause")
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.4)
        self.attendre_voix(marge=0.2)
        rebours.jouer(self)
        print(f"QUESTION {cle_q} t={int(t0 // 60):02d}:{int(t0 % 60):02d} ({t0:.2f}) "
              f"reponse={bonne}", flush=True)

    def q_reponse(self, cartes, bonne, pause, rebours):
        """La carte gagnante : vert, les deux autres estompées, la coche, un battement.

        ⛔⛔ Le battement peut faire SORTIR la carte du cadre : `scale(1.12)` pousse le
        bord droit à cx + 1,12 × demi, soit 6,96 pour une carte de 6,0 centrée en 3,6 —
        au-delà de la marge de 3 % (6,68). On borne le facteur sur les deux bords, et
        s'il ne reste plus de place on ne bat pas.
        ⛔ Et `pause` DOIT être effacé ici : laissé en place, « Mets pause, et choisis ! »
        reste affiché par-dessus toute l'explication."""
        b = cartes[bonne]
        anims = [b[0].animate.set_stroke(VERT_OK, width=7).set_fill("#052e16", 1),
                 b[1][0][0].animate.set_fill(VERT_OK)]
        anims += [cartes[j].animate.set_opacity(0.3) for j in range(len(cartes)) if j != bonne]
        self.play(*anims, FadeOut(rebours), FadeOut(pause), run_time=0.25)
        ok = self.coche(VERT_OK, 0.2).move_to(b[0].get_right() + LEFT * 0.35)
        demi, cx = max(1e-6, b.width / 2), float(b.get_center()[0])
        k = min(1.12, (6.68 - cx) / demi, (6.68 + cx) / demi)
        if k <= 1.005:
            self.play(Create(ok), run_time=0.3)
            return ok
        self.play(b.animate.scale(k), Create(ok), run_time=0.25)
        self.play(b.animate.scale(1 / k), ok.animate.scale(1 / k, about_point=b.get_center()),
                  run_time=0.25)
        return ok

    def pastille(self, k, color=BLEU_CALCUL, r=0.24):
        n = Text(str(k), font_size=30, color=BLACK, weight=BOLD)
        n._pas_audit = True
        return VGroup(Circle(radius=r, fill_color=color, fill_opacity=1, stroke_width=0), n)

    # ── les écrans communs ──────────────────────────────────────────────────

    def page_abonnement(self, voix="11-abonne"):
        self.clear()
        self.dire(voix)
        self.add_mascotte(scale=0.9)
        entraine = self.t("Entraîne-toi sur", 46, JAUNE_TITRE).move_to(P(0, 2.05))
        site = self.t("eleveai.fr", 62, BLEU_CALCUL).move_to(P(0, 1.0))
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.26, stroke_width=3)
        abonne = self.t("Abonne-toi !", 44, VERT_OK).move_to(P(0, -0.6))
        poignee = self.t("@eleveai974", 48, VERT_OK).move_to(P(0, -1.6))
        self.sans_audit(poignee)
        self.play(Write(entraine), run_time=0.6)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.6)
        self.au_mot("abonne-toi")
        self.play(FadeIn(abonne, shift=UP * 0.15), run_time=0.4)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Flash(poignee, color=VERT_OK, line_length=0.3))
        self.attendre_voix(marge=1.4)

    def page_finale(self, lignes, voix="10-finale", titre="Ce que tu as appris"):
        """Le récapitulatif. ⛔ Chaque nombre dit ici est ENSEIGNÉ : c'est le premier
        endroit où l'on relit."""
        self.clear()
        self.dire(voix)
        self.add_mascotte(scale=0.6)
        t = self.t(titre, 44, JAUNE_TITRE).to_edge(UP, buff=0.55)
        self.play(Write(t), run_time=0.6)
        bloc = VGroup(*[VGroup(self.pastille(i + 1), self.t(s, 30, larg=10.4)).arrange(RIGHT, buff=0.3)
                        for i, s in enumerate(lignes)])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.35, -0.2))
        # ⚠️ La finale aussi écrit en chiffres ce que la voix dit en lettres : « f(x) = 0 »
        # contre « f de x égale zéro ». Trouvé par AUDIT sur le pilote — c'était le SEUL
        # nombre de l'épisode qui n'était pas déjà marqué, et l'audit l'a sorti. Preuve
        # que l'instrument fonctionne encore là où on ne l'a pas désarmé.
        self.lettres(bloc)
        for ligne in bloc:
            self.play(FadeIn(ligne, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.8)
