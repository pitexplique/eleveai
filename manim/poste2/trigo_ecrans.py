# manim/poste2/trigo_ecrans.py
# LE SOCLE D'ÉCRAN DES 4 PAYSAGES de la série « FONCTIONS SINUS ET COSINUS », Tle spé.
#
# ⭐⭐ POURQUOI CE FICHIER EXISTE, ET POURQUOI IL EST RECOPIÉ (29/11/2026)
# Il est recopié de `manim/poste2/analyse_ecrans.py`, pas importé — convention terminale :
# « recopiés, rien importé » d'un CHAPITRE à l'autre. Et ici il y a deux raisons de plus,
# toutes les deux dans les règles de la maison :
#   · ⛔ `analyse_ecrans.py` sert la série « continuité et TVI », EN PRODUCTION depuis le
#     27/11. On n'y touche pas, exactement comme `espace_ecrans.py` avant lui ;
#   · cette série-ci dessine ce qu'aucun autre socle ne dessine : un CERCLE
#     TRIGONOMÉTRIQUE ANIMÉ, son point mobile, ses deux ombres, ses arcs solution, et
#     les trois figures qui PROUVENT ses valeurs remarquables.
#
# Ce qui est repris tel quel, parce que ce sont des défauts déjà payés :
#   · `col`, `ligne`, `pile`, `gauche` : les colonnes et leurs bords mesurés ;
#   · `q_tete` / `q_montrer_choix` / `q_pause` / `q_reponse` : la question-pause, avec
#     « Mets pause » qui s'EFFACE et le battement borné ;
#   · `choix2`, `choix3` : une phrase longue dans une carte de 4,1 tombe à ~10 px ;
#   · `plan_axes`, `courbe`, `pt`, `pointilles`, `bande`, `niveau`, `tab_variations` :
#     E3 vit de son tableau de variations, E4 de ses aires sous la courbe ;
#   · `au_fin` : une ligne qui finit par un nombre se pose à l'instant de CE nombre.
#     ⛔ Son absence avait coûté 163 `AUDIT-AVANCE` à la série continuité ;
#   · `page_abonnement`, `page_finale`, `echelle`, `add_mascotte`.
#
# Ce qui est NEUF ici, et c'est l'exigence de Frédéric : « il faudra bien montrer en
# animation les valeurs du cercle. »
#   · `cercle_trigo`, `c_pt`, `c_M`, `c_rayon`, `c_arc`, `c_proj_cos`, `c_proj_sin` ;
#   · `c_droite_cos` / `c_droite_sin` : la frontière — E1 la fait COUPER, E2 la fait
#     SÉPARER ;
#   · `c_arc_solution` : la réponse d'une inéquation, lue sur le cercle ;
#   · `c_equilateral_cos`, `c_equilateral_sin`, `c_basculer`, `c_carre` : les trois
#     figures qui prouvent 1/2 et √2/2. ⛔ AUCUNE valeur remarquable n'est écrite avant
#     que sa figure soit apparue, dans aucun des huit épisodes ;
#   · `c_roue`, `c_fleche_quart` : dériver est un quart de tour, primitiver est l'autre
#     sens — l'idée de E4, et l'origine du signe moins ;
#   · `aire_sous` : l'intégrale, à la main et pas par `get_area`.
#
# ⛔ TROIS CARTES DE CHOIX, PAS QUATRE. `q_tete` boucle sur `zip("ABC", choix)` : un
# quatrième choix serait tronqué EN SILENCE. Décision mesurée, voir
# REPRISE-sinus-cosinus-terminale.md § 7.1. Ne pas « améliorer » ça sans la rouvrir.
#
# ⛔⛔ « ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) SORTENT EN CARRÉ VIDE dans cette police, et ni
# le dry run ni l'audit ne voient un tofu. `EcransTrigo.t` les REFUSE. Les bons sont
# « ≤ » et « ≥ ». ⚠️ Contrairement à ce que disait la note de cadrage, le catalogue
# écrit bien le BON glyphe : c'est la note qui avait recopié le mauvais (§ 7.3).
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
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts" / "terminale"))
sys.path.insert(1, str(Path(__file__).resolve().parents[1] / "scripts" / "stmg"))
sys.path.insert(2, str(Path(__file__).resolve().parents[1] / "scripts" / "seconde"))
sys.path.insert(3, str(Path(__file__).resolve().parents[1]))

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
C_SAUT = ROUGE_ERREUR


class EcransTrigo(AuditSynchro, MotsCales, Notion6e):
    """Les outils d'écran communs aux 4 paysages. Un épisode en hérite et ajoute ses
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

    def _poses_cercle(self, C):
        """Le registre des textes posés autour de CE cercle — et il vit SUR LE CERCLE.

        ⛔⛔ QUATRIÈME CORRECTION DU REGISTRE, ET C'EST UNE CORRECTION DE PORTÉE.
        Le § 10.4 (leçon 1) avait déplacé le registre d'un APPEL vers la SCÈNE, remis
        à zéro par `dire()` — « c'est exactement la portée du problème, puisqu'un
        clear() efface tout ce qui était posé ». C'était vrai des écrans qui
        construisent leur propre cercle. Ça ne l'est PAS de la paire question /
        réponse : `04`/`04b` et `07`/`07b` partagent un cercle, et l'écran de réponse
        ne fait pas de `clear()` — tout ce que la question a posé est ENCORE à
        l'image, et `dire()` venait de l'oublier.
        ⭐ Mesuré à la planche de E1 `07b`, au zoom : « π = −π » s'écrivait par-dessus
        la valeur « −1 » posée dans l'écran de question. 0 SERRE au dry run, parce
        que le registre était vide.
        ⭐⭐ La bonne portée n'est donc ni l'appel, ni l'écran : c'est LE CERCLE.
        Il naît avec l'écran dans le cas normal (donc rien ne change), il survit avec
        lui dans le cas de la paire. Un registre dure exactement ce que dure ce qu'il
        décrit."""
        if not hasattr(C, "_registre"):
            C._registre = [(m.get_center()[0], m.get_center()[1], m.width, m.height)
                           for m in getattr(C, "etiquettes", ())]
        return C._registre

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

        fleches, bouts = VGroup(), VGroup()
        for i, (a, b) in enumerate(valeurs):
            monte = signes[i] == "+"
            ya, yb = (y_f - 0.42, y_f + 0.42) if monte else (y_f + 0.42, y_f - 0.42)
            fleches.add(Arrow(P(xs[i] + 0.42, ya), P(xs[i + 1] - 0.42, yb),
                              buff=0, stroke_width=3, max_tip_length_to_length_ratio=0.12,
                              color=VERT_OK if monte else ROUGE_ERREUR))
            bouts.add(self.t(a, 24).move_to(P(xs[i] - 0.02, ya)))
            if i == len(valeurs) - 1:
                bouts.add(self.t(b, 24).move_to(P(xs[i + 1] + 0.02, yb)))

        g = VGroup(traits, tetes, cases, sg, fleches, bouts)
        self.sans_audit(g)
        g.cases, g.signes, g.fleches, g.bouts = cases, sg, fleches, bouts
        return g

    def deux_morceaux(self, ax, f1, f2, a, c, b, recolle=True):
        """Une fonction définie par deux morceaux, de part et d'autre de c.

        ⭐ Quand elle NE recolle pas, le saut doit se VOIR : un cercle vide au bout du
        premier morceau, un disque plein au départ du second, et le segment vertical en
        pointillés qui dit la taille du saut. Sans ces trois signes, une courbe en deux
        morceaux se lit comme une courbe continue mal tracée."""
        g1 = ax.plot(f1, x_range=[a, c], color=C_COURBE, stroke_width=4)
        g2 = ax.plot(f2, x_range=[c, b], color=C_COURBE, stroke_width=4)
        g = VGroup(g1, g2)
        g.m1, g.m2 = g1, g2
        if recolle:
            g.marque = VGroup(Dot(ax.c2p(c, f2(c)), color=VERT_OK, radius=0.09))
        else:
            vide = Circle(radius=0.09, color=C_SAUT, stroke_width=4).move_to(ax.c2p(c, f1(c)))
            plein = Dot(ax.c2p(c, f2(c)), color=C_SAUT, radius=0.09)
            saut = DashedLine(ax.c2p(c, f1(c)), ax.c2p(c, f2(c)), color=C_SAUT, stroke_width=3)
            g.marque = VGroup(saut, vide, plein)
        return g

    def marche(self, ax, bornes, hauteurs, color=C_SAUT):
        """Une fonction en escalier : des paliers, et des cercles aux ruptures."""
        g = VGroup()
        for i, h in enumerate(hauteurs):
            g.add(Line(ax.c2p(bornes[i], h), ax.c2p(bornes[i + 1], h),
                       color=color, stroke_width=5))
        return g

    # ── LE CERCLE TRIGONOMÉTRIQUE ANIMÉ — le cœur de cette série ────────────
    #
    # ⭐⭐ L'EXIGENCE DE FRÉDÉRIC, EN CODE : « il faudra bien montrer en animation les
    # valeurs du cercle. » Donc : AUCUNE valeur remarquable n'est jamais écrite avant
    # d'avoir été construite par une figure. Le geste est toujours en trois temps —
    # M tourne, la figure qui PROUVE paraît, et alors seulement la valeur s'écrit.
    #
    # ⭐ Le code couleur tient les quatre épisodes, et il n'a pas le droit de changer :
    #   bleu  = cosinus = l'axe HORIZONTAL et l'ombre horizontale ;
    #   vert  = sinus   = l'axe VERTICAL et l'ombre verticale, et l'arc solution ;
    #   ambre = l'angle, l'arc parcouru, le point mobile ;
    #   rouge = l'erreur, le côté exclu.
    # Un élève qui a vu E1 lit E4 sans réapprendre à regarder.

    def cercle_trigo(self, centre=(-3.7, 0.15), r=1.75):
        """Le cercle, ses deux axes nommés, O et I. ⛔ Il est rendu ADRESSABLE
        (`g.cercle`, `g.ah`, `g.av`, `g.O`, `g.I`, `g.axes`) : un `play` sur un glyphe
        pris au hasard dans un groupe est un défaut déjà payé sur `trip`.
        ⚠️ `r = 1,75` et le centre à (−3,7 ; 0,15) : le cercle occupe
        x ∈ [−5,45 ; −1,95] et y ∈ [−1,60 ; 1,90] ; les axes dépassent de 0,55, soit
        −6,00 au plus à gauche et −2,10 en bas — dans la marge de 3 % (±6,68 et ±3,57),
        et à gauche de la colonne de texte, qui commence à XL = 2,2.
        ⭐ 1,75 et pas 1,6 : à 1,6 le cercle ne faisait que 40 % de la hauteur de
        l'image, et sur un téléphone les deux ombres et l'arc de l'angle devenaient
        difficiles à suivre — vu à la planche du pilote, à taille réelle.

        ⛔⛔ ET IL FAUT AJOUTER LE GROUPE ENTIER, OU `C.cercle` + `C.axes` + `C.reperes`.
        Le pilote a d'abord fait `FadeIn(C.axes), FadeIn(C.O), FadeIn(C.I)` : l'étiquette
        « I » n'était dans aucun des trois, et elle a simplement manqué à l'écran. Rien
        ne l'a dit — ni le dry run, ni BORDS : un objet jamais ajouté n'a pas de bord.
        D'où `g.reperes`, qui porte O, I ET son étiquette : les trois groupes nommés
        couvrent maintenant tout le cercle, sans reste."""
        cx, cy = centre
        cercle = Circle(radius=r, color=GREY_B, stroke_width=3).move_to(P(cx, cy))
        # ⛔⛔ LES AXES SONT GRIS, ET C'EST UNE CORRECTION DE PLANCHE, PAS UN GOUT.
        # Premier jet : axe horizontal BLEU, axe vertical VERT, « parce que bleu =
        # cosinus et vert = sinus ». Résultat vu à l'image : l'ombre verticale, qui est
        # un segment vert épais POSÉ SUR l'axe vertical vert, était invisible — on ne
        # voyait pas le sinus du tout. Le segment et son support avaient la même
        # couleur. ⭐ La couleur appartient donc à l'OMBRE (ce qui bouge, ce qu'on
        # mesure) ; l'axe n'est qu'un support, il est gris. Les NOMS « cos » et « sin »,
        # eux, gardent la couleur : c'est là que la convention s'apprend.
        ah = Line(P(cx - r - 0.55, cy), P(cx + r + 0.55, cy),
                  stroke_width=2, color=GREY_B)
        av = Line(P(cx, cy - r - 0.5), P(cx, cy + r + 0.5),
                  stroke_width=2, color=GREY_B)
        O = Dot(P(cx, cy), radius=0.055, color=WHITE)
        I = Dot(P(cx + r, cy), radius=0.075, color=WHITE)
        # ⚠️ « cos » et « sin » sont des NOMS d'axes : la voix ne les énonce pas comme
        # des nombres, et ils sortent de l'audit — même famille que les graduations.
        nh = self.sans_audit(self.t("cos", 24, BLEU_CALCUL)
                             .next_to(ah.get_right(), UP, buff=0.10))
        nv = self.sans_audit(self.t("sin", 24, VERT_OK)
                             .next_to(av.get_top(), RIGHT, buff=0.10))
        eti = self.sans_audit(self.t("I", 22).next_to(I, DOWN, buff=0.12))
        g = VGroup(ah, av, nh, nv, cercle, O, I, eti)
        g.cx, g.cy, g.r = cx, cy, r
        g.cercle, g.ah, g.av, g.O, g.I = cercle, ah, av, O, I
        g.axes = VGroup(ah, av, nh, nv)
        g.reperes = VGroup(O, I, eti)
        # ⛔⛔ TROISIÈME CORRECTION DU REGISTRE, vue à la planche de E1 `03` : « √2/2 »
        # posé sur l'axe des cosinus venait toucher l'étiquette « I ». Les deux
        # helpers ne connaissaient que ce QU'EUX avaient posé — or le cercle arrive
        # déjà avec trois textes à lui (« I », « cos », « sin »), et personne ne les
        # avait déclarés. ⭐ Un registre de collision ne vaut que s'il contient TOUT ce
        # qui est à l'écran : le cercle y inscrit donc ses propres étiquettes dès sa
        # construction.
        # ⛔ L'inscription au registre se faisait ICI, à la construction. Elle n'y
        # est plus : un seul chemin, `_poses_cercle`, qui marche AUSSI quand le
        # cercle survit à un changement d'écran. Deux endroits pour une seule vérité,
        # c'est la leçon n° 2 du § 10.4 — et cette fois le second n'ensemençait rien
        # au bon moment.
        # ⭐ Elles restent accessibles SUR l'objet : un cercle construit dans un
        # écran de question sert encore dans l'écran de réponse, où `dire()` a vidé
        # le registre. `_poses_cercle` les y remet (voir sa docstring).
        g.etiquettes = (eti, nh, nv)
        return g

    def c_pt(self, C, th, k=1.0):
        """Le point du plan à l'angle `th` et au rayon `k × r`."""
        return P(C.cx + k * C.r * np.cos(th), C.cy + k * C.r * np.sin(th))

    def c_M(self, C, th, color=ORANGE_RETENUE, r=0.085):
        return Dot(self.c_pt(C, th), color=color, radius=r)

    def c_rayon(self, C, th, color=ORANGE_RETENUE, sw=3):
        return Line(P(C.cx, C.cy), self.c_pt(C, th), color=color, stroke_width=sw)

    def c_arc(self, C, t0, t1, color=ORANGE_RETENUE, sw=5, k=0.30):
        """L'arc de l'ANGLE, près du centre : c'est lui qui dit « l'angle se construit ».
        ⚠️ `k = 0,30` le pose à 30 % du rayon — assez loin de O pour être visible, assez
        près pour ne pas se confondre avec l'arc SOLUTION, qui est sur le cercle (k = 1)."""
        return Arc(radius=k * C.r, start_angle=t0, angle=t1 - t0,
                   arc_center=P(C.cx, C.cy), color=color, stroke_width=sw)

    def c_arc_solution(self, C, t0, t1, color=VERT_OK, sw=11):
        """L'arc SOLUTION, épais, SUR le cercle. C'est la réponse d'une inéquation —
        l'objet central de E2, et ce qu'on lit ensuite comme un intervalle."""
        return Arc(radius=C.r, start_angle=t0, angle=t1 - t0,
                   arc_center=P(C.cx, C.cy), color=color, stroke_width=sw)

    def c_proj_cos(self, C, th):
        """L'ombre HORIZONTALE : les pointillés qui DESCENDENT de M sur l'axe, puis le
        segment épais de O au pied. ⭐ C'est ce segment qui EST le cosinus — pas un
        nombre écrit à côté."""
        m, pied = self.c_pt(C, th), P(C.cx + C.r * np.cos(th), C.cy)
        return VGroup(
            DashedLine(m, pied, color=GREY_B, stroke_width=2, dash_length=0.08),
            Line(P(C.cx, C.cy), pied, color=BLEU_CALCUL, stroke_width=8))

    def c_proj_sin(self, C, th):
        """L'ombre VERTICALE, même geste : les pointillés GLISSENT vers l'axe vertical."""
        m, pied = self.c_pt(C, th), P(C.cx, C.cy + C.r * np.sin(th))
        return VGroup(
            DashedLine(m, pied, color=GREY_B, stroke_width=2, dash_length=0.08),
            Line(P(C.cx, C.cy), pied, color=VERT_OK, stroke_width=8))

    def c_droite_cos(self, C, a, color=JAUNE_TITRE, sw=3):
        """La droite VERTICALE d'abscisse a : la frontière du cosinus.
        ⚠️ Elle dépasse le cercle de 0,45 des deux côtés, pour qu'on voie qu'elle
        TRAVERSE — et pour que le cas `cos x = 3/2`, où elle passe à côté, se voie."""
        x = C.cx + a * C.r
        self._noter_frontiere("x", x)
        return DashedLine(P(x, C.cy - C.r - 0.45), P(x, C.cy + C.r + 0.45),
                          color=color, stroke_width=sw)

    def c_droite_sin(self, C, a, color=JAUNE_TITRE, sw=3):
        """La droite HORIZONTALE d'ordonnée a : la frontière du sinus."""
        y = C.cy + a * C.r
        self._noter_frontiere("y", y)
        return DashedLine(P(C.cx - C.r - 0.50, y), P(C.cx + C.r + 0.50, y),
                          color=color, stroke_width=sw)

    # ⚠️ `c_angle` et `c_valeur` (au singulier) sont conservés pour les cas où une seule
    # étiquette est posée, mais ils PASSENT PAR les pluriels : un seul chemin, un seul
    # registre. ⛔ Les appeler en les contournant ferait revenir le chevauchement.
    def c_angle(self, C, th, texte, k=1.26, fs=24, color=ORANGE_RETENUE):
        """L'étiquette d'un angle, posée DEHORS, au bout de son rayon.
        ⛔ Le texte est centré sur le point à 1,26 r : à 1,0 il mordrait le cercle, et à
        1,5 il sortirait du cadre pour les angles proches de ±π."""
        return self.c_angles(C, [(th, texte)], k=k, fs=fs, color=color)[0]

    def c_valeur(self, C, v, texte, axe="cos", fs=24, color=None):
        """La VALEUR, écrite sur son axe — et seulement après sa figure.
        `axe="cos"` la pose sous l'axe horizontal à l'abscisse v ; `axe="sin"` à gauche
        de l'axe vertical à l'ordonnée v."""
        return self.c_valeurs(C, [(v, texte)], axe=axe, fs=fs, color=color)[0]

    def c_valeurs(self, C, liste, axe="cos", fs=24, color=None):
        """PLUSIEURS valeurs sur le même axe, SANS qu'elles se chevauchent.

        `liste` : des couples (v, "texte"). Rend un VGroup, dans l'ordre donné.

        ⛔⛔ POURQUOI CE HELPER EXISTE, ET POURQUOI IL MESURE AU LIEU DE PRÉVENIR.
        Vu à la planche du pilote : « 1/2 » posé à 0,5 r et « √2/2 » posé à 0,707 r sur
        l'axe des cosinus sont distants de 0,33 unité, alors que chaque texte en fait
        près de 0,5 de large. À l'écran ça donnait « 1/2√2/2 » — une bouillie, et aucun
        instrument ne la voit : ce ne sont ni des bords, ni des nombres non dits.
        C'est la famille des TROIS chevauchements de la série continuité, et la leçon y
        était déjà écrite : « un bloc se pose par rapport au précédent ».
        ⭐ Ici on va un cran plus loin : au lieu de l'écrire dans une note que le
        prochain ne lira pas, on MESURE la largeur réellement rendue, et on bascule la
        valeur de l'autre côté de l'axe quand elle mordrait sa voisine. Le défaut ne
        peut donc pas revenir par inattention.
        ⛔⛔ ET LE REGISTRE EST COMMUN AUX VALEURS ET AUX ANGLES — deuxième correction,
        trouvée à la planche de E1. Les deux helpers tenaient chacun SA liste : une
        valeur ne mordait jamais une valeur, une étiquette d'angle jamais une étiquette
        d'angle, et « √2/2 » sur l'axe des sinus s'écrivait tranquillement sur
        « 3π/4 ». Deux garde-fous qui se tournent le dos ne gardent rien. Il n'y a donc
        plus qu'un registre, `"cercle"`, et tout ce qui se pose autour du cercle y
        passe.
        ⚠️ Ce que ça ne règle pas : trois textes très serrés. Le deuxième bascule, le
        troisième retombe du premier côté et peut mordre le premier. Le helper le DIT
        (il imprime `SERRE`) au lieu de faire semblant."""
        color = color or (BLEU_CALCUL if axe == "cos" else VERT_OK)
        # ⛔⛔ LE REGISTRE VIT SUR LA SCÈNE, ET LA PREMIÈRE VERSION NE PROTÉGEAIT RIEN.
        # Il était local à l'appel : deux valeurs posées dans DEUX `play` différents —
        # ce qui est le cas normal, puisqu'elles paraissent l'une après l'autre quand la
        # voix les dit — ne se voyaient pas l'une l'autre. Le helper mesurait, et se
        # taisait. ⭐ Le registre est donc porté par la scène et remis à zéro par
        # `dire()`, c'est-à-dire à chaque nouvel écran : c'est exactement la portée du
        # problème, puisqu'un `clear()` efface tout ce qui était posé.
        poses = self._poses_cercle(C)
        g = VGroup()
        for v, s in liste:
            t = self.t(s, fs, color)
            cote, bascule = (DOWN, UP) if axe == "cos" else (LEFT, RIGHT)
            ancre = (P(C.cx + v * C.r, C.cy) if axe == "cos"
                     else P(C.cx, C.cy + v * C.r))

            # ⛔⛔ QUATRIÈME CORRECTION DU PLACEMENT, ET ELLE NE VIENT PAS D'UN
            # CHEVAUCHEMENT DE TEXTES : vue à la planche de E2 `02`, en plein écran.
            # Une valeur est posée sous (ou à gauche de) SA GRADUATION, donc CENTRÉE
            # sur elle. Or la frontière de l'épisode — `c_droite_cos`, `c_droite_sin` —
            # passe exactement PAR cette graduation : le trait pointillé traversait
            # « 1/2 » en son milieu, entre le 1 et la barre. ⚠️ Aucun instrument ne
            # peut le voir : le registre de collision ne contient que des TEXTES, et
            # une droite n'en est pas un ; ce n'est ni un bord, ni un nombre non dit.
            # ⛔ Et ce n'est pas un cas isolé : « poser la valeur, puis tracer la
            # frontière en cette valeur » est LE geste de la série, il revient dans
            # les 8 épisodes. C'est donc le socle qui se corrige, pas chaque écran.
            # ⭐ Le remède est celui des manuels : la valeur se pose À CÔTÉ de sa
            # graduation, pas DESSUS. Pour l'axe des cosinus, son bord GAUCHE se cale
            # sur la graduation (décalage vers la droite d'une demi-largeur) ; pour
            # l'axe des sinus, son bord BAS (décalage vers le haut d'une demi-hauteur).
            # La frontière passe alors au ras du texte, sans jamais le couper.
            # ⚠️ Le registre de collision continue de tourner APRÈS le décalage : deux
            # valeurs voisines se voient toujours, et la bascule marche comme avant.
            #
            # ⛔⛔ ET LE SENS DU DÉCALAGE SE CHERCHE, IL NE SE DÉCRÈTE PAS. Deux jets
            # ont échoué avant celui-ci, chacun vu à l'image :
            #   · « toujours vers l'extérieur » : « √2/2 » tombait sur l'étiquette
            #     « I » (à 0,008 de son centre) puis, basculé, sur le nom « cos » —
            #     le bord de l'axe est encombré, c'est là que vivent I, cos et sin ;
            #   · « toujours vers l'origine » : dans E2 `05`, « −√2/2 » et « √2/2 »
            #     migraient tous les deux vers le centre et finissaient CÔTE À CÔTE,
            #     chacun loin de sa propre graduation. Deux étiquettes qui ne se
            #     chevauchent pas peuvent très bien être illisibles ensemble.
            # ⭐ Les quatre placements sont donc ESSAYÉS, dans un ordre de préférence,
            # et c'est la mesure qui tranche cas par cas : d'abord vers l'EXTÉRIEUR
            # du côté naturel (une valeur se lit en prolongement de sa graduation),
            # puis vers l'origine, puis les deux mêmes de l'autre côté de l'axe.
            # ⭐⭐ La leçon, et elle vaut au-delà d'ici : quand deux règles opposées
            # échouent chacune sur un cas, c'est qu'il n'y a pas de règle — il y a une
            # recherche. Un helper qui MESURE trouve ce qu'aucune règle ne couvre.
            def _poser(direction, vers_exterieur):
                t.next_to(ancre, direction, buff=0.16)
                sens = (1.0 if v > 0 else -1.0) * (1.0 if vers_exterieur else -1.0)
                if axe == "cos":
                    t.shift(RIGHT * sens * (t.width / 2 + 0.08))
                else:
                    t.shift(UP * sens * (t.height / 2 + 0.07))

            def _mord():
                return any(
                    abs(t.get_center()[0] - p[0]) < (t.width + p[2]) / 2 + ECART
                    and abs(t.get_center()[1] - p[1]) < (t.height + p[3]) / 2 + ECART
                    for p in poses)

            # ⛔⛔ ET LE DÉCALAGE DOIT RESTER DANS LA LARGEUR DU CERCLE. Troisième
            # défaut vu à l'image, sur E2 `05` : « −√2/2 », poussé vers l'extérieur,
            # partait à 1,82 r du centre — c'est-à-dire PAR-DESSUS le cercle et
            # par-dessus l'arc solution, qui y est épais de 11. ⚠️ Ni le registre ni
            # `BORDS` ne le voient : un arc n'est pas un texte, et l'étiquette est
            # parfaitement dans le cadre. ⭐ Une valeur de l'axe des cosinus se lit
            # SOUS le diamètre horizontal ; au-delà, elle n'est plus sur son axe,
            # elle est sur le dessin. La contrainte est donc géométrique et se
            # calcule : le texte entier reste à moins de r du centre.
            def _dans_cercle():
                if axe == "cos":
                    return max(abs(t.get_left()[0] - C.cx),
                               abs(t.get_right()[0] - C.cx)) <= C.r + 0.05
                return max(abs(t.get_bottom()[1] - C.cy),
                           abs(t.get_top()[1] - C.cy)) <= C.r + 0.05

            placements = [(cote, True), (cote, False), (bascule, True), (bascule, False)]
            trouve = False
            # ⚠️ DEUX PASSES, ET L'ORDRE DIT CE QU'ON SACRIFIE EN DERNIER : on cherche
            # d'abord une place libre QUI TIENT dans le cercle ; à défaut seulement,
            # une place libre qui déborde. Un texte sur le dessin se lit encore ; deux
            # textes l'un sur l'autre, non.
            for exige_dedans in (True, False):
                for direction, dehors in placements:
                    _poser(direction, dehors)
                    if not _mord() and (_dans_cercle() or not exige_dedans):
                        trouve = True
                        break
                if trouve:
                    break
            if not trouve:
                # ⛔ Aucune des quatre ne va : on reprend la première, et on le DIT.
                _poser(*placements[0])
                print(f"SERRE c_valeurs : « {s} » mord un texte déjà posé sur le "
                      f"cercle, dans les 4 placements de l'axe {axe}", flush=True)
            poses.append((t.get_center()[0], t.get_center()[1], t.width, t.height))
            self.lettres(self._lisible(t))
            g.add(t)
        return g

    def c_angles(self, C, liste, k=1.26, fs=24, color=ORANGE_RETENUE):
        """PLUSIEURS étiquettes d'angle autour du cercle, sans chevauchement.

        `liste` : des couples (theta, "texte").

        ⛔ Même défaut, même cause : π/6, π/4 et π/3 sont à 15° l'un de l'autre, donc
        leurs étiquettes posées au même rayon se superposent — vu à la planche du
        pilote, où « π/3 », « π/4 » et « π/6 » formaient un pâté au-dessus du cercle.
        ⭐ Le remède est le RAYON : on pousse l'étiquette suivante d'un cran vers
        l'extérieur tant qu'elle mord la précédente. Un cran vaut 0,30 — mesuré pour
        qu'une étiquette de deux lignes passe.
        ⚠️ Et le cadre borne tout ça : au-delà de k = 1,95 l'étiquette sortirait de la
        marge pour un cercle de rayon 1,6 centré à x = −3,8. Le helper s'arrête là et
        l'IMPRIME (`SERRE`) : il préfère dire qu'il n'y arrive pas plutôt que poser
        l'étiquette hors cadre, où un SVG la couperait sans un mot."""
        poses = self._poses_cercle(C)
        g = VGroup()
        for th, s in liste:
            t = self.t(s, fs, color)
            # ⛔⛔ LE PLAFOND EST LE CADRE, PAS UN NOMBRE. Première version : « k ≤ 1,95 ».
            # Ça tenait pour r = 1,6 ; en passant le cercle à 1,75, une étiquette à
            # k = 1,95 part à 3,41 du centre, soit x = −7,11 pour un cercle centré en
            # −3,7 — HORS CADRE, où un SVG la coupe sans un mot. Un seuil écrit en dur
            # vieillit dès qu'on touche à la géométrie : on teste donc la position
            # obtenue contre la marge réelle, à chaque cran.
            mg = config.frame_width * 0.03
            lx, ly = config.frame_width / 2 - mg, config.frame_height / 2 - mg
            # ⭐⭐ ON CHERCHE VERS L'EXTÉRIEUR, PUIS VERS L'INTÉRIEUR — et la seconde
            # moitié manquait. Mesuré sur E1 `07b` : l'étiquette de l'angle π, sur un
            # cercle décalé à gauche, n'a AUCUNE place libre vers l'extérieur (le bord
            # du cadre est à 0,45 du cercle). Le repli « on revient à k » la reposait
            # alors HORS CADRE, et `BORDS=1` criait derrière — le helper créait le
            # défaut qu'il existe pour éviter. L'intérieur du cercle, lui, est presque
            # toujours vide : c'est la place naturelle d'un angle proche de ±π.
            # ⚠️ On ne descend pas sous k = 0,5 : plus près du centre, l'étiquette
            # mordrait l'arc de l'angle, qui est posé à k = 0,30.
            # ⭐⭐ ET LE RAYON NE SUFFIT PAS : IL FAUT AUSSI LE PERPENDICULAIRE.
            # ⛔⛔ Vu à la planche de E1 `07b`, en plein écran et au zoom — un écran
            # que la série avait pourtant déjà « regardé » : l'étiquette « π = −π »
            # était écrite À CHEVAL SUR L'AXE HORIZONTAL et sur le point solution,
            # avec la frontière pointillée par-dessus. Illisible, et invisible à la
            # vignette de planche. ⚠️ La cause est structurelle, pas accidentelle :
            # une étiquette d'angle est posée SUR son rayon, et le rayon d'un angle
            # 0, ±π/2 ou π EST un axe. Pousser plus loin le long du rayon ne sort
            # jamais de l'axe — c'est un remède qui ne peut pas marcher.
            # ⭐ On ajoute donc, à chaque rayon essayé, deux variantes décalées
            # PERPENDICULAIREMENT au rayon (d'une demi-hauteur de texte + ÉCART). Une
            # étiquette qui tombe sur un axe monte ou descend juste à côté, et reste
            # au bout de son rayon. Les axes sont inscrits comme frontières par
            # `cercle_trigo`, donc le test les voit.
            ux, uy = np.cos(th), np.sin(th)
            perp = np.array([-uy, ux, 0.0])
            # ⛔⛔ LE DÉCALAGE SE MESURE DANS LA DIRECTION OÙ L'ON POUSSE, PAS EN
            # HAUTEUR. Premier jet : `t.height / 2 + ECART`. Il est juste pour un
            # angle 0 ou π, où le perpendiculaire est VERTICAL — et faux de moitié
            # pour ±π/2, où il est HORIZONTAL et où c'est la LARGEUR du texte qui
            # décide. Mesuré au dry run de S2 : « −π/2 », décalé de 0,33 alors qu'il
            # fait 0,9 de large, restait à cheval sur l'axe vertical, et `c_angles`
            # n'avait plus aucune place à proposer (`repli 4`).
            # ⭐ On projette donc la demi-boîte sur la direction du décalage. Pour un
            # angle quelconque les deux comptent, chacune à sa part.
            ecart_perp = (abs(perp[0]) * t.width / 2
                          + abs(perp[1]) * t.height / 2 + ECART)

            def _essai(kk, dp):
                t.move_to(self.c_pt(C, th, kk) + perp * dp)
                dehors = (t.get_left()[0] < -lx or t.get_right()[0] > lx
                          or t.get_bottom()[1] < -ly or t.get_top()[1] > ly)
                libre = not any(
                    abs(t.get_center()[0] - p[0]) < (t.width + p[2]) / 2 + ECART
                    and abs(t.get_center()[1] - p[1]) < (t.height + p[3]) / 2 + ECART
                    for p in poses)
                # ⭐ et ni une frontière ni un axe ne doit la BARRER (`_frontieres`).
                return libre and not dehors and not self._coupee(t, C)

            # ⚠️ LE PAS VERS L'INTÉRIEUR EST PLUS FIN QUE CELUI VERS L'EXTÉRIEUR, et
            # c'est une mesure. Avec un pas de 0,30 des deux côtés, « π = −π » de
            # E1 `07b` n'avait AUCUN candidat : il lui fallait tomber entre la
            # tangente (x = −5,85) et l'axe vertical (x = −4,40), un couloir de 1,45
            # pour un texte de 1,10 — donc k ∈ [0,38 ; 0,62], et la grille ne
            # proposait que 0,96 puis 0,66. ⭐ Dehors, la place manque et un cran fin
            # ne sert à rien ; DEDANS, le couloir entre deux frontières est étroit et
            # c'est le pas qui décide. 0,15 à l'intérieur, 0,30 à l'extérieur.
            crans = [0.0, 0.30, 0.60, 0.90, 1.20, -0.15, -0.30, -0.45, -0.60, -0.75]
            rayons = [k + c for c in crans]
            rayons = [e for e in rayons if 0.45 <= e <= 2.4]
            # ⚠️ L'ORDRE EST LA PRÉFÉRENCE : à rayon égal on essaie d'abord sans
            # décalage (l'étiquette est alors pile au bout du rayon, ce qui se lit le
            # mieux), et on ne s'éloigne du rayon que si la place est prise.
            essais = [(e, dp) for e in rayons for dp in (0.0, ecart_perp, -ecart_perp)]
            pose = next((c for c in essais if _essai(*c)), None)
            if pose is None:
                # ⛔⛔ AUCUNE PLACE PARFAITE : LE REPLI EST GRADUÉ, ET L'ORDRE EST UNE
                # DÉCISION. Premier jet : « la première qui tient dans le cadre ».
                # Elle a reposé « π = −π » PILE SUR L'AXE HORIZONTAL — exactement le
                # défaut qu'on venait de corriger. ⭐ Un repli doit sacrifier le moins
                # grave : un chevauchement de textes se lit encore (deux mots côte à
                # côte), un texte traversé par un trait ne se lit plus (le moins de
                # « −π » devient un moins barré). On préfère donc, dans l'ordre :
                #   2. dans le cadre et traversée par RIEN ;
                #   3. dans le cadre et pas traversée par un AXE (un pointillé fin
                #      gêne moins qu'un trait plein qui porte le dessin) ;
                #   4. dans le cadre, à défaut.
                def _poser_essai(c):
                    t.move_to(self.c_pt(C, th, c[0]) + perp * c[1])
                    return t

                def _dans_cadre(c):
                    _poser_essai(c)
                    return (-lx <= t.get_left()[0] and t.get_right()[0] <= lx
                            and -ly <= t.get_bottom()[1] and t.get_top()[1] <= ly)

                dedans = [c for c in essais if _dans_cadre(c)]
                sans_trait = [c for c in dedans
                              if (_poser_essai(c) is not None
                                  and not self._coupee(t, C))]
                hors_axe = [c for c in dedans
                            if (_poser_essai(c) is not None
                                and not (t.get_bottom()[1] < C.cy < t.get_top()[1])
                                and not (t.get_left()[0] < C.cx < t.get_right()[0]))]
                choix = (sans_trait or hors_axe or dedans or [(k, 0.0)])[0]
                _poser_essai(choix)
                rang = ("2 (traversée par rien)" if sans_trait else
                        "3 (hors axe, mais un pointillé la traverse)" if hors_axe else
                        "4 (dans le cadre seulement)" if dedans else
                        "5 (HORS CADRE, à corriger)")
                print(f"SERRE c_angles : « {s} » ne trouve aucune place LIBRE — "
                      f"posée à k = {choix[0]:.2f}, décalage {choix[1]:+.2f}, "
                      f"repli {rang} — à regarder à la planche", flush=True)
            else:
                t.move_to(self.c_pt(C, th, pose[0]) + perp * pose[1])
            poses.append((t.get_center()[0], t.get_center()[1], t.width, t.height))
            self.lettres(self._lisible(t))
            g.add(t)
        return g

    # ── LES TROIS FIGURES QUI PROUVENT UNE VALEUR ───────────────────────────
    # ⭐⭐ C'est ici que la série se distingue d'un cours filmé. Une valeur remarquable
    # n'est pas une ligne de tableau : c'est la conséquence d'une figure que l'élève voit
    # apparaître. Les trois figures ci-dessous sont les seules dont on ait besoin, et la
    # première et la deuxième sont LA MÊME, à une rotation près.

    def c_equilateral_cos(self, C, color=ORANGE_RETENUE):
        """LE TRIANGLE QUI DONNE cos(π/3) = 1/2.

        Sommets O, I, et M à l'angle π/3. |OI| = |OM| = r (deux rayons) et
        |IM| = 2 r sin(π/6) = r : les TROIS côtés valent r, le triangle est
        équilatéral. Sa hauteur issue de M coupe donc [OI] EN SON MILIEU — et ce
        milieu est précisément le pied de l'ombre horizontale de M.
        ⭐ Donc cos(π/3) = 1/2. On le VOIT ; on ne le lit pas.
        ⚠️ Vérifié numériquement par `controler-maths-sinus-cosinus.py` § 1, sans
        passer par la fonction cosinus."""
        o, i, m = P(C.cx, C.cy), self.c_pt(C, 0.0), self.c_pt(C, PI / 3)
        tri = Polygon(o, i, m, color=color, stroke_width=4,
                      fill_color=color, fill_opacity=0.12)
        cotes = VGroup(*[self.sans_audit(self.t("r", 20, color))
                         for _ in range(3)])
        cotes[0].move_to((o + i) / 2 + DOWN * 0.26)
        cotes[1].move_to((i + m) / 2 + RIGHT * 0.24)
        cotes[2].move_to((o + m) / 2 + LEFT * 0.24 + UP * 0.1)
        g = VGroup(tri, cotes)
        g.tri, g.cotes = tri, cotes
        return g

    def c_equilateral_sin(self, C, color=ORANGE_RETENUE):
        """LE MÊME TRIANGLE, COUCHÉ — et il donne sin(π/6) = 1/2.

        Sommets O, M(π/6) et M(−π/6). Les deux premiers côtés sont des rayons, et
        |MM′| = 2 r sin(π/6) = r : encore équilatéral. Le segment [MM′] est VERTICAL,
        de longueur r, et M est à sa moitié supérieure : son ordonnée vaut r/2.
        ⭐ Donc sin(π/6) = 1/2.
        ⭐⭐ ET C'EST LE MÊME TRIANGLE QUE `c_equilateral_cos` : une rotation de −π/6
        autour de O envoie I sur M(−π/6) et M(π/3) sur M(π/6). D'où `c_basculer`, qui
        fait le lien en UNE animation — « π/3 et π/6, c'est un seul triangle regardé
        deux fois »."""
        o = P(C.cx, C.cy)
        a, b = self.c_pt(C, PI / 6), self.c_pt(C, -PI / 6)
        tri = Polygon(o, a, b, color=color, stroke_width=4,
                      fill_color=color, fill_opacity=0.12)
        g = VGroup(tri)
        g.tri = tri
        return g

    def c_basculer(self, mob, C, run_time=1.1):
        """La bascule : le triangle de cos(π/3) DEVIENT celui de sin(π/6).
        ⛔ Une rotation de −π/6 autour de O, et rien d'autre. Si un jour quelqu'un
        « améliore » ça en redessinant un second triangle, la leçon disparaît : ce
        qu'on montre, c'est que c'est LE MÊME."""
        self.play(Rotate(mob, -PI / 6, about_point=P(C.cx, C.cy)), run_time=run_time)

    def c_carre(self, C, color=ORANGE_RETENUE):
        """LE CARRÉ QUI DONNE cos(π/4) = sin(π/4) = √2/2.

        Sommets O, le pied de l'ombre horizontale de M(π/4), M(π/4), et le pied de son
        ombre verticale. En π/4 les deux ombres sont ÉGALES, donc c'est un carré ; sa
        diagonale est [OM], de longueur r. Un carré de côté c a pour diagonale c√2,
        donc c√2 = r et c = r/√2 = r√2/2.
        ⭐ Donc cos(π/4) = √2/2 — construit, pas récité."""
        o = P(C.cx, C.cy)
        c = C.r * np.sqrt(2) / 2
        a, m, b = P(C.cx + c, C.cy), self.c_pt(C, PI / 4), P(C.cx, C.cy + c)
        car = Polygon(o, a, m, b, color=color, stroke_width=4,
                      fill_color=color, fill_opacity=0.12)
        diag = Line(o, m, color=JAUNE_TITRE, stroke_width=3)
        g = VGroup(car, diag)
        g.carre, g.diagonale = car, diag
        return g

    # ── LA ROUE DES DÉRIVÉES — l'idée de E4 ─────────────────────────────────

    def c_roue(self, C, k=1.34, fs=30):
        """Les quatre fonctions aux quatre points cardinaux : `sin`, `cos`, `−sin`,
        `−cos` aux angles 0, π/2, π, 3π/2.

        ⭐⭐ DÉRIVER = +π/2, et les quatre règles deviennent UN SEUL geste :
        sin → cos, cos → −sin, −sin → −cos, −cos → sin. Donc PRIMITIVER = −π/2, et
        une primitive de sin se lit en reculant d'un quart de tour : −cos. Le signe
        moins que tout le monde oublie cesse d'être à retenir — il se voit tourner.
        ⛔ L'ordre des quatre n'est pas décoratif : le changer casse la règle."""
        noms = ["sin", "cos", "−sin", "−cos"]
        g = VGroup()
        for i, nom in enumerate(noms):
            t = self.t(nom, fs, BLEU_CALCUL if i % 2 else VERT_OK)
            t.move_to(self.c_pt(C, i * PI / 2, k))
            # ⭐ Même liseré + `z_index` que les valeurs et les angles : les flèches
            # de `c_fleche_quart` passent à k = 1,06 et viennent mordre le bord
            # intérieur des étiquettes. Vu à la planche de E4 `02`, sur « sin » —
            # la pointe de la flèche ambre s'appuyait dessus.
            self.sans_audit(self._lisible(t))
            g.add(t)
        g.noms = noms
        return g

    def c_fleche_quart(self, C, depart, k=1.06, color=ORANGE_RETENUE, sens=1):
        """La flèche d'un quart de tour, de `depart × π/2` au suivant (sens = +1 pour
        DÉRIVER, −1 pour PRIMITIVER). ⚠️ `k = 1,06` la pose juste à l'extérieur du
        cercle : à 1,0 elle se confondrait avec lui."""
        t0 = depart * PI / 2
        a = Arc(radius=k * C.r, start_angle=t0, angle=sens * PI / 2 * 0.82,
                arc_center=P(C.cx, C.cy), color=color, stroke_width=5)
        a.add_tip(tip_length=0.22)
        return a

    # ── l'aire sous une courbe, pour les intégrales de E4 ───────────────────

    def aire_sous(self, ax, f, a, b, color=VERT_OK, opacite=0.30, n=120):
        """L'aire entre la courbe et l'axe des abscisses, de a à b.

        ⛔ Construite à la main par un Polygon échantillonné, et PAS par `ax.get_area` :
        l'API de `get_area` a changé de signature entre deux versions de Manim dans ce
        dépôt, et une aire qui ne se dessine pas ne lève souvent aucune erreur — elle
        est simplement absente. Un polygone de 120 points est lisible et ne dépend de
        rien.
        ⚠️ Elle est de la MÊME couleur quel que soit le signe : c'est l'épisode qui
        colore en rouge le lobe négatif, parce que c'est une décision pédagogique et
        pas une propriété de la figure."""
        xs = [a + (b - a) * i / n for i in range(n + 1)]
        haut = [ax.c2p(x, f(x)) for x in xs]
        bas = [ax.c2p(x, 0.0) for x in reversed(xs)]
        return Polygon(*haut, *bas, stroke_width=0,
                       fill_color=color, fill_opacity=opacite)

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
