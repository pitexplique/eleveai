# manim/scripts/terminale/ln_ecrans.py
# LE SOCLE D'ÉCRAN DES 6 PAYSAGES de la série « FONCTION LOGARITHME NÉPÉRIEN », Tle spé.
#
# ⭐⭐ POURQUOI CE FICHIER EXISTE, ET POURQUOI IL EST RECOPIÉ (29/11/2026)
# Il est recopié de `manim/poste2/trigo_ecrans.py`, pas importé — convention terminale :
# « recopiés, rien importé » d'un CHAPITRE à l'autre. Et ici il y a deux raisons de plus,
# toutes les deux dans les règles de la maison :
#   · ⛔ `trigo_ecrans.py` sert la série « fonctions sinus et cosinus », QUI PART EN VOIX
#     EN CE MOMENT dans une autre session. Un rendu lit son socle À L'IMPORT : modifier
#     celui-là changerait ce qu'elle est en train de rendre, SANS UN MOT ;
#   · ⛔ `analyse_ecrans.py` sert la série « continuité et TVI », EN PRODUCTION depuis le
#     27/11. On n'y touche pas non plus.
#
# Ce qui est repris tel quel, parce que ce sont des défauts déjà payés :
#   · `col`, `ligne`, `pile`, `sous`, `gauche` : les colonnes et leurs bords mesurés ;
#   · `q_tete` / `q_montrer_choix` / `q_pause` / `q_reponse` : la question-pause, avec
#     « Mets pause » qui s'EFFACE et le battement borné ;
#   · `choix2`, `choix3` : une phrase longue dans une carte de 4,1 tombe à ~10 px ;
#   · `plan_axes`, `courbe`, `pt`, `pointilles`, `bande`, `niveau`, `tab_variations` :
#     E6 vit de son tableau de variations ;
#   · `au_fin` : une ligne qui finit par un nombre se pose à l'instant de CE nombre.
#     ⛔ Son absence avait coûté 163 `AUDIT-AVANCE` à la série continuité ;
#   · `_lisible` (liseré noir + z_index), `_dans_cadre`, `page_abonnement`,
#     `page_finale`, `echelle`, `add_mascotte`.
#
# Ce qui est JETÉ, parce qu'un socle qui garde ce qu'il ne sert pas ment sur ce qu'il
# fait : tout le bloc du CERCLE TRIGONOMÉTRIQUE (`cercle_trigo`, `c_M`, `c_arc`,
# `c_equilateral_*`, `c_carre`, `c_roue`, `c_valeurs`, `c_angles`…), `aire_sous`,
# `deux_morceaux` et `marche`.
#
# Ce qui est NEUF ici, et c'est l'exigence de Frédéric — « ils doivent comprendre que
# ln(exp(x)) = x » :
#   · `miroir` : le repère ORTHONORMÉ (vérifié, pas supposé), la bissectrice en
#     pointillés, les courbes de exp et de ln ;
#   · `m_reflechir` : la VRAIE symétrie d'axe y = x — c'est elle qui fait que la courbe
#     de ln n'est pas tracée mais OBTENUE ;
#   · `m_rebond` : ⭐⭐ l'aller-retour en CINQ SEGMENTS, et il se referme exactement sur
#     son point de départ. C'est le cœur de la série : l'égalité ne s'écrit qu'APRÈS ;
#   · `m_triangle_pente` : le triangle qui, retourné, donne (ln x)′ = 1/x sans formule ;
#   · `m_bout_a_bout` : ln a + ln b qui atteint ln(ab), vu avant d'être écrit ;
#   · `m_asymptote`, `m_frontiere`, `m_demi_droite`, `m_valeur_axe`, `m_pt_nomme`.
#
# ⛔ TROIS CARTES DE CHOIX, PAS QUATRE. `q_tete` boucle sur `zip("ABC", choix)` : un
# quatrième choix serait tronqué EN SILENCE. Décision mesurée, voir
# REPRISE-logarithme-terminale.md § 7.5. Ne pas « améliorer » ça sans la rouvrir.
#
# ⛔⛔ « ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) SORTENT EN CARRÉ VIDE dans cette police, et ni
# le dry run ni l'audit ne voient un tofu. `EcransLn.t` les REFUSE. Les bons sont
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


class EcransLn(AuditSynchro, MotsCales, Notion6e):
    """Les outils d'écran communs aux 6 paysages. Un épisode en hérite et ajoute ses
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

    # ── LE MIROIR — l'objet de CETTE série, et il est NEUF ──────────────────
    #
    # ⭐⭐ L'EXIGENCE DE FRÉDÉRIC, 29/11/2026 : « ils doivent comprendre que
    # ln(exp(x)) = x ». Elle ne se satisfait pas d'une égalité écrite : elle demande
    # que l'élève PARCOURE le chemin. D'où `m_rebond`, qui est le cœur du socle.
    #
    # LE CODE COULEUR DE LA SÉRIE, et il tient les douze épisodes :
    #   ambre = exp  = ce que l'élève sait déjà ;
    #   bleu  = ln   = ce qu'on construit ;
    #   gris pointillé = la bissectrice y = x — c'est un MIROIR, pas une courbe ;
    #   vert  = le trajet parcouru ;
    #   rouge = l'erreur, le piège.
    #
    # ⛔ LE REPÈRE EST ORTHONORMÉ, ET CE N'EST PAS NÉGOCIABLE. Dès que l'échelle des
    # deux axes diffère, une symétrie par y = x ne RESSEMBLE plus à une symétrie, et
    # tout l'édifice de la série tombe. `miroir()` le garantit par construction et
    # LÈVE une erreur sinon — un socle qui laisse passer un repère écrasé laisserait
    # passer douze épisodes faux.

    def miroir(self, centre=(-3.55, 0.0), cote=4.9, vmin=-1.6, vmax=4.2):
        """Le repère ORTHONORMÉ, la bissectrice, et de quoi tracer exp et ln.

        ⭐ Rendu ADRESSABLE (`M.ax`, `M.etiq`, `M.bis`, `M.exp`, `M.ln`) : un `play`
        sur un glyphe pris au hasard dans un groupe est un défaut déjà payé.
        ⚠️ La fenêtre est la MÊME sur les deux axes — c'est ce qui rend la symétrie
        lisible. `vmin`/`vmax` valent donc pour x ET pour y.
        ⛔ exp sort du cadre par le haut après x ≈ 1,435 (e^1,435 ≈ 4,2), et c'est
        VOULU : on préfère sortir du cadre que comprimer l'échelle."""
        if vmax <= vmin:
            raise ValueError(f"fenêtre vide : {vmin} .. {vmax}")
        # ⛔⛔ LES GRADUATIONS SE CALCULENT SUR LA FENÊTRE, ELLES NE SONT PAS ÉCRITES
        # EN DUR. Vu à la planche de E1 `09b-correction`, qui DÉZOOME à [−2,2 ; 8] pour
        # montrer ln 7 et e² ≈ 7,39 : avec un (1, 2, 3) codé en dur, les deux points se
        # lisaient à des abscisses 7 et 7,39 sans AUCUNE graduation au-delà de 3 — deux
        # points posés dans le vide. ⚠️ Et rien ne le disait : un axe sous-gradué n'est
        # ni un bord, ni une collision, ni un nombre faux. Seule la planche REGARDÉE
        # l'a sorti.
        pas = 1 if (vmax - vmin) <= 7 else 2
        grad = tuple(k for k in range(int(vmin) - 1, int(vmax) + 2)
                     if k != 0 and k % pas == 0 and vmin + 0.25 < k < vmax - 0.15)
        ax, etiq = self.plan_axes((vmin, vmax, 1), (vmin, vmax, 1),
                                  centre=centre, w=cote, h=cote,
                                  grad_x=grad, grad_y=grad)
        # ⛔⛔ LE CONTRÔLE D'ORTHONORMALITÉ, MESURÉ SUR L'IMAGE ET PAS SUPPOSÉ.
        # On compare la longueur Manim d'une unité en x et d'une unité en y. Un socle
        # recopié dont on change `cote` sans changer la fenêtre produirait un repère
        # écrasé en silence, et douze épisodes de symétries fausses.
        ux = np.linalg.norm(ax.c2p(1, 0) - ax.c2p(0, 0))
        uy = np.linalg.norm(ax.c2p(0, 1) - ax.c2p(0, 0))
        if abs(ux - uy) > 1e-6:
            raise ValueError(
                f"repère NON orthonormé : 1 unité vaut {ux:.4f} en x et {uy:.4f} en y. "
                "Une symétrie par y = x n'y ressemblerait pas à une symétrie.")
        g = VGroup(ax, etiq)
        g.ax, g.etiq, g.vmin, g.vmax = ax, etiq, vmin, vmax
        g.ux = ux
        # ⛔⛔ LE REGISTRE DES TEXTES DÉJÀ POSÉS DÉMARRE AVEC LES GRADUATIONS DE L'AXE,
        # ET C'EST UNE CORRECTION PAYÉE À LA PLANCHE DE E1. `_chevauche` ne connaissait
        # que les étiquettes posées par `m_pt_nomme` : l'étiquette « (1 ; 0) » s'est donc
        # écrite COLLÉE à la graduation « 1 » de l'axe des abscisses, et la valeur
        # « 1,10 » de `05-appliquer` par-dessus la graduation « 1 » de l'axe vertical.
        # ⭐ Une graduation est un texte comme un autre : elle entre dans le registre
        # dès la naissance du repère, et les deux cas disparaissent d'un coup pour les
        # douze épisodes.
        g.etiquettes = list(etiq)
        # la bissectrice : d'un coin à l'autre, puisque la fenêtre est carrée
        g.bis = DashedLine(ax.c2p(vmin, vmin), ax.c2p(vmax, vmax),
                           color=GREY_B, stroke_width=3, dash_length=0.12)
        self.sans_audit(g.bis)
        # exp, coupée là où elle sort du cadre ; ln, coupée là où elle y entre
        g.x_exp = min(vmax, float(np.log(vmax))) if vmax > 0 else vmin
        g.x_ln = max(float(np.exp(vmin)), 1e-4)
        g.exp = self.courbe(ax, lambda x: float(np.exp(x)), vmin, g.x_exp,
                            color=ORANGE_RETENUE)
        g.ln = self.courbe(ax, lambda x: float(np.log(x)), g.x_ln, vmax,
                           color=BLEU_CALCUL)
        return g

    def m_effacer(self, M):
        """Les animations qui effacent TOUT le miroir — axes, graduations, bissectrice
        et les deux courbes.

        ⛔⛔ POURQUOI CETTE MÉTHODE EXISTE, ET C'EST UN PIÈGE PAYÉ À LA PLANCHE DE E1.
        `miroir()` rend un `VGroup(ax, etiq)` dont `bis`, `exp` et `ln` sont des
        ATTRIBUTS, pas des enfants — et c'est voulu : un écran qui ne veut montrer que
        la courbe de exp (E1 `07`) ne doit pas se voir imposer celle de ln. Mais la
        conséquence est que `FadeOut(M)` n'efface QUE les axes : les deux courbes et la
        bissectrice restent à l'écran, sans un mot. Mesuré sur `04b-reponse`, où les
        trois blocs de la réponse s'écrivaient par-dessus les courbes de la question.
        ⭐ `self.play(*self.m_effacer(M))` efface ce qu'il faut, et seulement ce qui est
        effectivement à l'écran.

        ⛔⛔ ET ELLE OUBLIAIT LES ÉTIQUETTES — c'était le piège n° 1 du § 19.6,
        diagnostiqué le 29/11 et laissé en l'état. Les noms de courbe posés par
        `m_etiq_courbe`, les valeurs de `m_valeur_axe`, les points de `m_pt_nomme` ne
        sont enfants NI de `ax` NI de `etiq` : ce sont des objets de scène à part, et
        ils survivaient à l'effacement. Mesuré le 30/11 sur la planche de **E4
        `04b-reponse`** : un « ln » bleu orphelin flottait sous « on repasse par
        l'exponentielle », l'écran de réponse ayant effacé le repère de sa question
        mais pas son nom de courbe. E5 le contournait à la main
        (`FadeOut(etiq_ln)`), E4 non — et **un contournement par épisode est un
        contournement qu'un épisode oubliera**.
        ⭐ Le registre `M.etiquettes` les connaît toutes : on l'efface avec le reste.
        ⚠️ Les graduations d'axe y sont aussi, mais elles sont ENFANTS de `M.etiq` et
        ne paraissent donc pas dans `self.mobjects` : le test les écarte de lui-même,
        et elles partent avec leur parent."""
        objets = [M.ax, M.etiq, M.bis, M.exp, M.ln] + list(getattr(M, "etiquettes", []))
        vus, sortie = set(), []
        for m in objets:
            if id(m) in vus or m not in self.mobjects:
                continue
            vus.add(id(m))
            sortie.append(FadeOut(m))
        return sortie

    def m_etiq_courbe(self, M, quoi="exp", fs=28):
        """Le nom d'une courbe, posé sur elle. ⛔ Sans ça, deux courbes de couleurs
        différentes restent deux courbes de couleurs différentes : l'élève doit
        pouvoir les NOMMER.

        ⛔⛔ ELLE NE CONSULTAIT PAS LE REGISTRE, ET C'ÉTAIT LE PIÈGE n° 2 DU § 19.6 —
        diagnostiqué le 29/11, non corrigé, et il a mordu une SECONDE fois. Il avait
        coûté E5 `07b` (« (1 ; 0) » collé à « ln ») ; mesuré le 30/11, il coûtait
        aussi E1 `07-question`, où « exp » s'écrivait PAR-DESSUS l'axe des ordonnées
        et sa graduation « 3 » — on lisait « 3exp ».
        ⭐⭐ ET LE MÉCANISME MÉRITE D'ÊTRE NOMMÉ, parce qu'il reviendra : la taille
        d'une étiquette est ABSOLUE (fs=28), celle de la figure ne l'est pas. Le même
        placement qui dégage l'axe sur un repère `cote=4,9` tombe dessus sur un
        repère `cote=3,6` — et la série a des repères de 2,9 à 4,9. Un placement
        FIXE ne peut donc pas être juste partout : il faut mesurer.
        ⛔ Et c'est invisible partout ailleurs : on est DANS le cadre (donc `BORDS`
        se tait), et les graduations ne passaient pas par le registre de la scène
        (donc `SERRE` se tait aussi). Seul le zoom le sortait — la vignette de
        planche ne le montre pas, et cet écran-là est un écran de QUESTION, que la
        planche ne montre JAMAIS.
        ⭐ Le remède est celui des deux voisines (`m_pt_nomme`, `m_valeur_axe`) : on
        ESSAIE des places, on garde la première qui est dans le cadre et ne chevauche
        rien, et on s'INSCRIT au registre. Troisième garde-fou du même socle remis à
        la rigueur des deux autres.
        ⚠️ L'ordre des essais garde la place habituelle EN PREMIER : sur un repère
        pleine taille, rien ne bouge, et les planches déjà regardées restent vraies.
        """
        if quoi == "exp":
            x = min(1.15, M.x_exp)
            ancre = M.ax.c2p(x, float(np.exp(x)))
            t = self.t("exp", fs, ORANGE_RETENUE)
            # la place habituelle d'abord, puis l'autre côté de la courbe, puis plus loin
            # ⭐ `UP + RIGHT` AVANT `UP`, ET C'EST LA LEÇON « CHANGER DE PLACE, PAS
            # DÉPLACER UN PEU ». Premier jet : `[LEFT, UP, …]`. Sur E1 `07-question`
            # la place habituelle est prise par la graduation « 3 », donc l'essai
            # retenu était `UP` — juste au-dessus du point d'ancrage, c'est-à-dire
            # SUR la courbe, que le nom traversait entre le « x » et le « p ».
            # ⚠️ Ça restait lisible (c'est le cas que `_lisible` est fait pour tenir :
            # un texte sur un TRAIT), mais c'est un demi-pas, pas une place : la
            # diagonale sort du couloir de la courbe d'un coup.
            essais = [LEFT, UP + RIGHT, RIGHT, UP, LEFT * 2.0, (UP + RIGHT) * 1.9]
            buff = 0.14
        else:
            x = min(M.vmax - 0.35, 3.4)
            ancre = M.ax.c2p(x, float(np.log(x)))
            t = self.t("ln", fs, BLEU_CALCUL)
            essais = [DOWN + RIGHT, DOWN, RIGHT, UP + RIGHT, (DOWN + RIGHT) * 1.9]
            buff = 0.10
        t = self._lisible(t)
        for d in essais:
            t.next_to(ancre, d, buff=buff)
            if self._dans_cadre(t) and not self._chevauche(M, t):
                break
        else:
            # ⛔ Aucune place libre : on le DIT. Un placement qu'on sait mauvais et
            # qu'on pose quand même en silence est exactement ce qui a coûté les deux
            # défauts ci-dessus. ⭐ La règle de manim/REGLES.md : un garde-fou parle.
            print(f"RECOUVREMENT etiq_courbe « {quoi} » : aucune des "
                  f"{len(essais)} places n'est libre sur ce repere (cote reduit ?)")
        M.etiquettes.append(t)
        return t

    def m_reflechir(self, M, mob):
        """L'image de `mob` par la symétrie d'axe y = x — la VRAIE symétrie, calculée
        dans le repère de l'écran.

        ⭐⭐ C'EST CE QUI FAIT QUE LA COURBE DE ln N'EST PAS TRACÉE, MAIS OBTENUE.
        La bissectrice passe par l'origine du repère et porte la direction
        c2p(1,1) − c2p(0,0). Comme le repère est orthonormé (vérifié par `miroir`),
        la réflexion s'écrit exactement v ⟼ 2(v·d)d − v.
        ⛔ Ne JAMAIS remplacer ça par un `rotate(90°)` ou un `flip()` : une rotation
        n'est pas une symétrie, et un `flip` sur un axe de l'écran ne retombe sur la
        bissectrice que si le repère est centré, ce qu'il n'est pas."""
        O = M.ax.c2p(0, 0)
        d = M.ax.c2p(1, 1) - O
        d = d / np.linalg.norm(d)

        def refl(p):
            v = p - O
            return O + 2 * float(np.dot(v, d)) * d - v

        c = mob.copy()
        c.apply_function(refl)
        return c

    def m_pt(self, M, x, y, color=VERT_OK, r=0.085):
        return Dot(M.ax.c2p(x, y), color=color, radius=r)

    def m_pt_nomme(self, M, x, y, texte, color=VERT_OK, fs=24, fuite=None):
        """Un point et son étiquette, l'étiquette POSÉE LOIN de ce qui est déjà là.

        ⛔⛔ LE REGISTRE DES TEXTES DÉJÀ POSÉS VIT SUR L'OBJET `M`, PAS SUR LA SCÈNE —
        et c'est une leçon payée par la série sinus-cosinus, § 10.4 de sa note. Un
        écran de QUESTION construit son repère, l'écran de RÉPONSE le réutilise sans
        `clear()`, et `dire()` vient de vider un registre porté par la scène : tout ce
        que la question avait posé était encore à l'image et le registre l'avait
        oublié. ⭐ La bonne portée n'est ni l'appel ni l'écran : c'est LE REPÈRE.
        ⚠️ `fuite` force la direction d'échappement quand l'épisode sait mieux."""
        p = self.m_pt(M, x, y, color, r=0.085)
        t = self._lisible(self.t(texte, fs, color))
        for direction in ([fuite] if fuite is not None else []) + [
                UP + RIGHT, DOWN + RIGHT, UP + LEFT, DOWN + LEFT, UP, DOWN, LEFT, RIGHT]:
            t.next_to(p, direction, buff=0.14)
            if (self._dans_cadre(t) and not self._chevauche(M, t)):
                break
        M.etiquettes.append(t)
        return VGroup(p, t)

    def _dans_cadre(self, mob, marge=0.18):
        """⛔⛔ UN SVG COUPE CE QUI DÉPASSE, SANS UN MOT. Le dry run ne le dit pas,
        l'audit ne le dit pas : un texte hors cadre est simplement absent de l'image.
        D'où ce test, appelé à chaque pose d'étiquette."""
        g, d = mob.get_left()[0], mob.get_right()[0]
        b, h = mob.get_bottom()[1], mob.get_top()[1]
        return (g > -7.1 + marge and d < 7.1 - marge
                and b > -4.0 + marge and h < 4.0 - marge)

    def _chevauche(self, M, mob):
        """`mob` touche-t-il un texte déjà posé sur CE repère ? ⭐ Avec la marge
        `ECART` : un lecteur a besoin d'un BLANC entre deux textes, pas seulement de
        deux boîtes qui ne se croisent pas. Seuil étalonné sur l'image par la série
        sinus-cosinus — à 0,05 deux étiquettes passaient le test et se lisaient
        collées."""
        for autre in M.etiquettes:
            if (abs(mob.get_center()[0] - autre.get_center()[0])
                    < (mob.width + autre.width) / 2 + ECART
                    and abs(mob.get_center()[1] - autre.get_center()[1])
                    < (mob.height + autre.height) / 2 + ECART):
                return True
        return False

    def m_valeur_axe(self, M, axe, v, texte, color=None, fs=24):
        """Une valeur posée SUR un axe, à l'endroit où elle est lue.

        ⛔⛔ ELLE CONSULTE LE REGISTRE, ET C'EST UNE CORRECTION PAYÉE À LA PLANCHE DE
        E4. `m_pt_nomme` évitait déjà les textes déjà posés ; celle-ci, non — elle
        posait sa valeur à un endroit fixe et tant pis. Résultat mesuré sur
        `02-idee` : le « e » de l'axe des abscisses s'est écrit COLLÉ à la graduation
        « 3 », et ça se lit « e3 ». ⚠️ Ni BORD (on est dans le cadre) ni SERRE (les
        graduations ne passaient pas par le registre de la scène) n'ont rien dit.
        ⭐ Deux garde-fous du même socle n'avaient pas la même rigueur, et c'est
        toujours le moins rigoureux qui décide de ce qu'on voit à l'écran."""
        color = color or (BLEU_CALCUL if axe == "y" else WHITE)
        ancre = M.ax.c2p(v, 0) if axe == "x" else M.ax.c2p(0, v)

        # ⭐⭐ SI L'AXE PORTE DÉJÀ CETTE VALEUR, ON LA RECOLORE AU LIEU D'EN POSER UNE
        # SECONDE — et c'est la vraie cause du défaut, pas le placement.
        # Mesuré le 30/11 : sur les 8 appels de la série, **6 n'obtiennent pas leur
        # place par défaut et 5 traversent l'axe**. Pour QUATRE d'entre eux, la place
        # du bas était occupée par la graduation qui porte **le même chiffre** : on
        # écrivait un « 2 » orange par-dessus la courbe pour désigner une abscisse
        # que l'axe écrivait déjà en blanc, 0,4 unité plus bas.
        # ⭐ La règle que le short de E2 avait déjà trouvée à la main (« ⛔ PAS de
        # `m_valeur_axe(…, 3, "3")` ici : l'axe EST déjà gradué 3 ») devient le
        # comportement du socle, et elle vaut pour les douze.
        # ⚠️ L'étiquette recolorée reste celle de l'axe : elle garde la couleur après
        # l'écran, ce qui est voulu — c'est la valeur qu'on vient de lire.
        axe_i = 0 if axe == "x" else 1
        for e in M.etiquettes:
            if getattr(e, "original_text", "") != texte:
                continue
            if abs(e.get_center()[axe_i] - ancre[axe_i]) < 0.28:
                e.set_color(color)
                return e

        t = self._lisible(self.t(texte, fs, color))
        # l'ordre d'essai : la place habituelle, puis l'autre côté, puis plus loin
        # ⛔⛔ CHANGER DE CÔTÉ, C'EST CHANGER DE DEMI-PLAN — ET LA COURBE EST DANS
        # L'AUTRE. Le registre `M.etiquettes` ne contient que des TEXTES ; quand la
        # place du bas est prise par la graduation, `_chevauche` pousse l'étiquette
        # vers `UP`, c'est-à-dire du côté où passe la courbe, que RIEN ne surveille.
        # Mesuré le 30/11 sur E2 `02-idee` : le « 2 » orange s'est écrit SUR la courbe
        # de ln, à la hauteur ln 2 ≈ 0,69. Lisible (le halo coupe le trait), mais la
        # courbe y porte une encoche. ⭐ C'est le même accident que `m_etiq_courbe`
        # (§ 19.6) : une correction qui écarte d'un objet INSCRIT dépose sur un objet
        # NON INSCRIT. On essaie donc d'abord de glisser LE LONG de l'axe, du même
        # côté, avant de traverser.
        # ⛔⛔ ON S'ÉCARTE PERPENDICULAIREMENT À L'AXE, JAMAIS LE LONG. Glisser un
        # « 2 » de 0,4 vers la droite le ferait désigner une autre abscisse : une
        # étiquette de valeur qui bouge le long de son axe devient FAUSSE, et c'est
        # pire qu'un chevauchement. On s'éloigne donc dans la direction qui ne change
        # pas la valeur désignée, et on ne traverse qu'en dernier recours — de l'autre
        # côté, c'est le demi-plan des COURBES, que le registre ne surveille pas.
        # ⚠️ `DOWN * 2.1` ne servait à rien : `next_to` ne multiplie que le `buff`
        # (0,16 → 0,34), soit 2 mm. L'écart est donc écrit en clair.
        ECART_2E = 0.46 if axe == "x" else 0.62
        d1, d2 = (DOWN, UP) if axe == "x" else (LEFT, RIGHT)
        essais = [(d1, 0.16), (d1, 0.16 + ECART_2E), (d2, 0.16), (d2, 0.16 + ECART_2E)]
        for i, (d, b) in enumerate(essais):
            t.next_to(ancre, d, buff=b)
            if self._dans_cadre(t) and not self._chevauche(M, t):
                break
        else:
            i = len(essais) - 1
        if i:
            # ⚠️ Un instrument qui dit COMBIEN il a regardé : la place par défaut
            # n'était pas libre, et on veut savoir laquelle a été prise.
            print(f"VALEUR-AXE {getattr(self, '_cle_voix', '?')} « {texte} » "
                  f"essai n° {i + 1}/{len(essais)}"
                  f"{'  ⚠️ DE L AUTRE COTE DE L AXE' if i >= 2 else ''}", flush=True)
        M.etiquettes.append(t)
        return t

    def m_rebond(self, M, x0, premier="exp", color=VERT_OK, sw=5):
        """⭐⭐ LE GESTE DE LA SÉRIE : l'aller-retour, en CINQ SEGMENTS, et il se
        referme exactement sur son point de départ.

        Avec `premier="exp"` (le paysage de E1) et x₀ = 1 :
          1. on MONTE de (x₀ ; 0) à (x₀ ; e^x₀)   — exp agit
          2. on va à l'HORIZONTALE jusqu'à la bissectrice : (e^x₀ ; e^x₀)
             ⭐ c'est LE REBOND : il échange les deux coordonnées, une hauteur
             devient une abscisse
          3. on DESCEND jusqu'à la courbe de ln : (e^x₀ ; x₀)   — ln agit
          4. on va à l'HORIZONTALE jusqu'à la bissectrice : (x₀ ; x₀)
          5. on DESCEND sur l'axe : x₀ — ON EST REVENU AU DÉPART.

        Avec `premier="ln"` (le short de E1), c'est le même circuit parcouru dans
        l'autre sens, et il démontre e^(ln x) = x.

        ⚠️ LE CINQUIÈME SEGMENT RETRACE LE BAS DU PREMIER, et c'est voulu : la boucle
        revient littéralement sur son propre premier trait. Il porte donc une POINTE
        et un trait plus épais, sinon l'élève ne voit rien se passer — un segment
        dessiné par-dessus un segment identique est invisible.
        ⛔ Rendu adressable (`g.seg` est la liste des cinq) : un épisode les crée un
        par un, au rythme de la voix. Un `Create` sur le groupe entier dirait
        l'identité avant que la voix l'ait dite.
        ⛔ LÈVE une erreur si le circuit sort du cadre : un rebond tronqué raconte le
        contraire de ce qu'il doit montrer."""
        f = (lambda t: float(np.exp(t))) if premier == "exp" else (
            lambda t: float(np.log(t)))
        if premier == "ln" and x0 <= 0:
            raise ValueError(f"premier='ln' exige x0 > 0, reçu {x0}")
        y1 = f(x0)                       # la première image
        sommets = [(x0, 0.0), (x0, y1), (y1, y1), (y1, x0), (x0, x0), (x0, 0.0)]
        for (a, b) in sommets:
            if not (M.vmin <= a <= M.vmax and M.vmin <= b <= M.vmax):
                raise ValueError(
                    f"le rebond sur x0={x0} sort du cadre au point ({a:.3f} ; {b:.3f}) "
                    f"— fenêtre [{M.vmin} ; {M.vmax}]. Un circuit tronqué ne se "
                    "refermerait pas à l'écran, et c'est tout ce qu'il doit montrer.")
        seg = []
        for i in range(5):
            a, b = sommets[i], sommets[i + 1]
            if i == 4:
                s = Arrow(M.ax.c2p(*a), M.ax.c2p(*b), color=JAUNE_TITRE,
                          stroke_width=sw + 3, buff=0, max_tip_length_to_length_ratio=0.22)
            else:
                s = Line(M.ax.c2p(*a), M.ax.c2p(*b), color=color, stroke_width=sw)
            self.sans_audit(s)
            seg.append(s)
        g = VGroup(*seg)
        g.seg = seg
        g.depart = self.m_pt(M, x0, 0.0, JAUNE_TITRE, r=0.10)
        g.arrivee = self.m_pt(M, x0, 0.0, JAUNE_TITRE, r=0.10)
        g.sommets = sommets
        g.y1 = y1
        return g

    def m_triangle_pente(self, M, x, dx=0.55, quoi="exp", color=ORANGE_RETENUE):
        """Le petit triangle de pente en un point d'une courbe — l'objet de E3.

        ⭐⭐ C'est LUI qui démontre (ln x)′ = 1/x, et sans aucune formule : passé au
        miroir par `m_reflechir`, ses deux côtés ÉCHANGENT leurs rôles, donc le
        rapport montée/avancée devient son inverse.
        ⛔ Le triangle est construit sur la TANGENTE, pas sur la corde : une corde
        donnerait un taux d'accroissement, et l'élève croirait que la pente dépend de
        dx. `g.pente` est la pente exacte, pour que l'épisode l'affiche sans la
        recalculer à sa façon."""
        if quoi == "exp":
            f, fp = (lambda t: float(np.exp(t))), (lambda t: float(np.exp(t)))
        else:
            f, fp = (lambda t: float(np.log(t))), (lambda t: 1.0 / t)
        y, p = f(x), fp(x)
        A = (x, y)
        B = (x + dx, y)
        C = (x + dx, y + p * dx)
        g = VGroup(
            Line(M.ax.c2p(*A), M.ax.c2p(*B), color=color, stroke_width=4),
            Line(M.ax.c2p(*B), M.ax.c2p(*C), color=color, stroke_width=4),
            DashedLine(M.ax.c2p(*A), M.ax.c2p(*C), color=color, stroke_width=3),
        )
        self.sans_audit(g)
        g.pente, g.point, g.sommets = p, A, (A, B, C)
        return g

    def m_bout_a_bout(self, M, a, b, color=VERT_OK, sw=7):
        """⭐⭐ L'OBJET DE E2 : les deux hauteurs ln a et ln b, puis la seconde posée
        AU SOMMET de la première — et le total tombe exactement sur ln(ab).

        `g.h_a`, `g.h_b` sont les deux segments à leur place d'origine ; `g.empile`
        est la copie de `g.h_a` posée au sommet de `g.h_b` ; `g.cible` est la hauteur
        de la courbe en ab, que l'empilement doit atteindre.
        ⛔ LÈVE une erreur si ln(ab) sort du cadre : l'élève doit VOIR les deux
        hauteurs coïncider, pas croire qu'elles coïncident hors de l'écran."""
        la, lb, lab = float(np.log(a)), float(np.log(b)), float(np.log(a * b))
        for v, nom in ((a, "a"), (b, "b"), (a * b, "ab")):
            if not (M.x_ln <= v <= M.vmax):
                raise ValueError(
                    f"l'abscisse {nom} = {v:.3f} est hors du cadre "
                    f"[{M.x_ln:.3f} ; {M.vmax}] : la mise bout à bout ne se verrait pas.")
        if not (M.vmin <= lab <= M.vmax):
            raise ValueError(f"ln(ab) = {lab:.3f} sort du cadre vertical.")
        seg = lambda x, y0, y1, c, w: Line(M.ax.c2p(x, y0), M.ax.c2p(x, y1),
                                           color=c, stroke_width=w)
        g = VGroup()
        g.h_a = seg(a, 0, la, ORANGE_RETENUE, sw)
        g.h_b = seg(b, 0, lb, color, sw)
        g.empile = seg(b, lb, lb + la, ORANGE_RETENUE, sw)
        g.cible = seg(a * b, 0, lab, JAUNE_TITRE, sw)
        g.add(g.h_a, g.h_b)
        for m in (g.h_a, g.h_b, g.empile, g.cible):
            self.sans_audit(m)
        g.valeurs = (la, lb, lab)
        return g

    def m_asymptote(self, M, quoi="verticale", color=ROUGE_ERREUR, sw=6):
        """L'axe sur lequel une courbe vient se coller — l'objet de E5.

        ⭐ `quoi="horizontale"` surligne l'axe des abscisses (l'asymptote de exp en
        −∞) ; `quoi="verticale"` surligne l'axe des ordonnées (celle de ln en 0⁺).
        C'est le MÊME objet avant et après le miroir, et c'est tout l'épisode."""
        if quoi == "horizontale":
            l = Line(M.ax.c2p(M.vmin, 0), M.ax.c2p(M.vmax, 0), color=color, stroke_width=sw)
        else:
            l = Line(M.ax.c2p(0, M.vmin), M.ax.c2p(0, M.vmax), color=color, stroke_width=sw)
        self.sans_audit(l)
        return l

    def m_frontiere(self, M, axe, v, color=JAUNE_TITRE, sw=3):
        """Une droite de niveau : horizontale `y = v` ou verticale `x = v`.
        ⭐ E4 la fait COUPER (une équation), puis SÉPARER (une inéquation)."""
        if axe == "y":
            l = DashedLine(M.ax.c2p(M.vmin, v), M.ax.c2p(M.vmax, v),
                           color=color, stroke_width=sw)
            self._noter_frontiere("y", M.ax.c2p(0, v)[1])
        else:
            l = DashedLine(M.ax.c2p(v, M.vmin), M.ax.c2p(v, M.vmax),
                           color=color, stroke_width=sw)
            self._noter_frontiere("x", M.ax.c2p(v, 0)[0])
        self.sans_audit(l)
        return l

    def m_demi_droite(self, M, x0, sens=+1, color=VERT_OK, sw=11):
        """L'ensemble des solutions d'une inéquation, épaissi SUR L'AXE DES ABSCISSES.
        ⭐ C'est la différence avec la série du cercle, où la solution était un ARC :
        ici ln est strictement croissante, donc une inéquation donne toujours une
        demi-droite, jamais un morceau au milieu."""
        bout = M.vmax if sens > 0 else max(M.x_ln, M.vmin)
        l = Line(M.ax.c2p(x0, 0), M.ax.c2p(bout, 0), color=color, stroke_width=sw)
        self.sans_audit(l)
        l.set_z_index(-1)
        return l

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
