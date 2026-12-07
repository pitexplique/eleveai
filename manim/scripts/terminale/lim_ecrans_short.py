# manim/scripts/terminale/lim_ecrans_short.py
# LE SOCLE DES 6 SHORTS de la série « LIMITES DE FONCTIONS », Tle spé.
#
# ⛔⛔ CE SOCLE EST RECOPIÉ DE `der_ecrans_short.py`, QUI SERT SEIZE VIDÉOS RENDUES EN
# HD LE 01/12/2026. Un rendu lit son socle À L'IMPORT : le modifier aurait changé ce
# que servent huit shorts en ligne, SANS UN MOT. Même raison pour `ln_ecrans_short.py`
# et `trigo_ecrans_short.py`.
#
# ⭐⭐ MAIS LA BOÎTE À LIMITE EST **EMPRUNTÉE** AU SOCLE PAYSAGE DE CETTE SÉRIE, PAS
# RECOPIÉE. La convention de la maison est « recopier, rien importer » — mais elle le
# dit d'un CHAPITRE à l'autre, pour que deux séries ne se cassent pas l'une l'autre.
# Ici c'est la MÊME série, le MÊME marcheur, le MÊME code couleur, et les six shorts
# sortent avec leurs six paysages. Recopier `graphe`, `g_marcheur`, `g_couloir`,
# `g_mur` et leurs garde-fous, ce serait recopier aussi les contrôles qu'ils portent
# (`HORS-FENETRE`, la poseuse unique d'étiquette, l'inscription au registre) — et
# laisser la copie diverger à la première correction.
# « Deux copies d'une seule vérité divergent dès qu'on en touche une. »
#
# ⛔⛔ MAIS ON N'HÉRITE PAS DE `EcransLim`, ET C'EST UNE MESURE, PAS UN GOÛT.
# Il est bâti pour le PAYSAGE : son `col()` écrit dans une colonne de droite qui va de
# x = 2,2 à 6,6. Un short est en 9:16 — `frame_width = 4,5`, `frame_height = 8,0` —
# donc la marge de 3 % est x ∈ [−2,115 ; 2,115]. Hériter aurait posé chaque bloc hors
# cadre.
#
# ⚠️ ET LA LIMITE MESURÉE PAR LA SÉRIE ESPACE VAUT ICI AUSSI : on ne peut PAS emprunter
# une méthode qui appelle `super()` sans argument. Le `super()` à zéro argument se
# résout avec la cellule `__class__` du fichier d'origine (donc `EcransLim`) et exige
# que `self` en soit une instance : emprunter `EcransLim.dire` lèverait
# `TypeError: super(type, obj): obj must be an instance or subtype of type`. Les trois
# seules méthodes concernées — `dire`, `_marques` et `au_mot` — sont donc RÉÉCRITES
# ici, et seulement elles.
#
# ⛔⛔ ET LA CORRECTION DE CADRE QUI VIENT DE `der_ecrans_short.py`, GARDÉE ICI ET
# VÉRIFIÉE APRÈS LA COPIE : `_dans_cadre` N'EST PAS EMPRUNTÉ. Celui du socle paysage
# teste des bornes ÉCRITES EN DUR (±7,1 et ±4,0), qui sont celles du 16:9. En 9:16 la
# marge utile est x ∈ [−2,115 ; 2,115] : une étiquette posée à x = 3 passait donc le
# test « dans le cadre » tout en étant HORS de l'image, et un SVG coupe ce qui dépasse
# sans un mot. ⭐ Il est réécrit ici sur `bord_x` / `bord_y`, qui lisent le cadre RÉEL.
# ⚠️ Le même emprunt existe encore dans `ln_ecrans_short.py` et
#    `trigo_ecrans_short.py` : ⛔ HORS DE MON PÉRIMÈTRE, pas corrigé ici.
# ⭐⭐ ET LE MÊME PIÈGE, AILLEURS, EST TRAITÉ PAR DEUX ATTRIBUTS DE CLASSE :
#   · `TABLE_PLACE` — la place offerte à `tab_limites`. Les trois chiffres du 16:9
#     (x = −3,55, 6,2 de large) auraient posé la table ENTIÈREMENT hors d'un cadre
#     large de 4,5. Ils sont donc portés par la CLASSE, pas par la méthode ;
#   · `_bornes_cadre` (dans le socle paysage) lit `config.frame_width` à l'APPEL, donc
#     `g_fleche_infini` se borne au bon cadre dans les deux formats.
#
# ⭐ Ce qui est emprunté, c'est TOUTE la boîte à limite, y compris ses garde-fous :
#   · `graphe` (et son `HORS-FENETRE`), `g_marcheur` (et le sien), `g_couloir`,
#     `g_mur`, `g_fleche_infini`, `tab_limites`, `_g_inscrire`, `_bornes_cadre`,
#     `_m_etiq`, `_g_etiq`, `g_etiq_courbe`, `g_pt`, `g_pt_nomme`, `g_valeur_axe`,
#     `g_frontiere`, `g_effacer` ;
#   · `_lisible`, `_chevauche`, `_coupee`, `_noter_frontiere` ;
#   · `plan_axes`, `courbe`, `pt`, `pointilles`, `bande`, `niveau`, `tab_variations`,
#     `sans_audit`, `lettres`, `nombre`, `t_pos`, `au_pos`, `au_fin`.
# ⭐ Tous lisent la marge sur `config.frame_width` ou sur un attribut de classe, pas
#   sur une constante de module : ils fonctionnent donc tels quels en 9:16 — sauf
#   `_dans_cadre`, voir ci-dessus.
#
# ⛔ CE QUI N'EST PAS EMPRUNTÉ, PARCE QUE CE SOCLE NE LE PORTE PLUS : toute la boîte de
# la DÉRIVÉE (`g_fp`, `g_tangente`, `g_secante`, `g_triangle_pente`,
# `_g_bornes_droite`, `rect_produit`, `chaine`). Elle est JETÉE du socle paysage aussi.
#
# ⭐⭐ LES DEUX CORRECTIONS DU 01/12 (la lecture en deux temps, et `g_effacer` qui
# ne peut plus ne rien faire en silence) sont dans `lim_ecrans.py` et profitent
# aux shorts par emprunt : `g_marcheur` et `g_effacer` sont les MÊMES objets.
# ⛔ Elles ont été posées APRÈS avoir regardé l'image, et avant le premier
# épisode — voir l'en-tête de `lim_ecrans.py`.
#
# ⛔⛔ « ⩽ » et « ⩾ » SORTENT EN CARRÉ VIDE : écrire « ≤ » et « ≥ ». `t` les refuse.
# ⛔ TROIS cartes, jamais quatre : `zip("ABC", choix)` tronque en silence.

import os
import sys
from pathlib import Path

# ⛔⛔ CE SOCLE A CHANGÉ DE DOSSIER PAR RAPPORT À CELUI DONT IL EST RECOPIÉ.
# `trigo_ecrans_short.py` vit dans manim/poste2/, donc `parents[1]` y désignait la
# racine du dépôt. Celui-ci vit dans manim/scripts/terminale/ : `parents[1]` désigne
# `manim/scripts/` et `parents[2]` désigne `manim/`. Recopier les lignes telles quelles
# aurait cherché un dossier qui n'existe pas, et l'import aurait annoncé un module
# manquant, pas un chemin faux.
_ICI = Path(__file__).resolve().parent
sys.path.insert(0, str(_ICI))
sys.path.insert(1, str(_ICI.parents[0] / "stmg"))
sys.path.insert(2, str(_ICI.parents[0] / "seconde"))
sys.path.insert(3, str(_ICI.parents[1]))

from proba_bin_defi import MotsCales, P  # noqa: E402

from manim import *  # noqa: E402,F401,F403

from canvas_proportion import AuditSynchro  # noqa: E402
from charte import *  # noqa: E402,F401,F403
from gabarit_sixieme import Short6e  # noqa: E402
from signes_expression_2de import echelle_ceintures  # noqa: E402
from stats_lycee_h2_commun import CompteARebours, pastille_pause  # noqa: E402
from lim_ecrans import ECART, ROUGE_LIM, EcransLim  # noqa: E402,F401

import numpy as np  # noqa: E402,F401

FOND_CARTE = "#0b1220"

# ⭐ La largeur offerte à un texte, MESURÉE : la marge de 3 % s'arrête à x = ±2,115,
# donc 4,23 en tout ; 3,90 laisse 0,165 de chaque côté, de quoi absorber un
# `SurroundingRectangle` de buff 0,12. (Chiffre repris de `espace_commun_short.py`,
# où il a servi six shorts.)
LARG = 3.90

# ⚠️ Le bas de l'écran appartient à Ti-Margo : `ShortSeconde.margo_bas()` le pose à
# y = −3,45 à l'échelle 0,38.
Y_MARGO = -3.45


class EcransLimShort(AuditSynchro, MotsCales, Short6e):
    """Un short de la série « limites de fonctions » : 9:16, SIX clips, une idée.

    Gabarit : `00-accroche` · `01-image` · `02-question` · `02b-reponse` ·
    `03-commentaire` · `04-abonne` — 6 écrans, et 6 shorts font 36 des 126 écrans
    de la série.
    ⛔ Une correction d'OUTIL de SHORT se fait ICI ; une correction de la boîte à
    LIMITE se fait dans `lim_ecrans.py`, et elle profite aux douze d'un coup.
    ⛔⛔ ET CE SOCLE EST GELÉ dès qu'un short est mesuré sur lui : une correction de
    socle périme toutes les planches déjà faites.
    """

    identite = "Maths Tle spé — EleveAI"
    ceinture = "blanche"        # ⭐ les shorts sont blancs, les paysages verts
    fichier_marques = None      # ⏳ tant qu'il n'y a pas de WAV

    Y_TITRE, Y_BADGE = 3.50, 2.86
    # ⭐ Seuil du garde badge/titre d'`entete()`, posé ENTRE les deux
    # populations mesurées le 06/12 : +0,158 (le plus serré des titres d'une
    # ligne) et −0,193 (le moins pire des deux titres de deux lignes).
    ECART_BADGE = 0.08

    # ── les bords, lus sur le cadre RÉEL ────────────────────────────────────
    # ⛔ Pas de constante de module : `config.frame_width` ne vaut 4,5 qu'APRÈS
    # `ShortSeconde.__init__`. Une constante calculée à l'import porterait la marge
    # du 16:9 — un chiffre faux et parfaitement plausible.
    @property
    def bord_x(self):
        return config.frame_width / 2 - config.frame_width * 0.03

    @property
    def bord_y(self):
        return config.frame_height / 2 - config.frame_width * 0.03

    # ── le texte ────────────────────────────────────────────────────────────
    GLYPHES_INTERDITS = EcransLim.GLYPHES_INTERDITS

    # ── LA RESPIRATION APRÈS LA VOIX (30/11/2026) ───────────────────────────
    # ⭐ Le même réglage que les paysages, et le NOMBRE n'est écrit qu'une fois :
    # il est lu sur `EcransLim`. Le raisonnement complet — pourquoi on ajoute au lieu
    # d'écraser le défaut, et pourquoi 0,7 — est dans `lim_ecrans.py`, au-dessus de
    # `RESPIRATION`. ⛔ Ne pas poser un second nombre ici : un short et un paysage qui
    # respirent différemment, c'est la même série à deux rythmes.
    # ⛔⛔ On ne peut PAS écrire `attendre_voix = EcransLim.attendre_voix` : le `super()`
    # sans argument de cette méthode est lié à `EcransLim`, et une instance de `EcransLimShort`
    # n'en est pas une — `super(EcransLim, self)` lèverait un TypeError au rendu, pas à
    # l'import. La méthode est donc réécrite, et c'est la duplication la moins chère.
    RESPIRATION = EcransLim.RESPIRATION

    def attendre_voix(self, marge=0.7):
        """La marge demandée, plus la respiration de la série (voir `lim_ecrans.py`)."""
        super().attendre_voix(marge=marge + self.RESPIRATION)

    # ⛔⛔⛔ LE GARDE `RAPETISSE`, RECOPIE DU SOCLE PAYSAGE — ET IL MANQUAIT ICI
    # (01/12/2026). Le socle des paysages a recu ce garde en premier, et le chef
    # d'orchestre a mesure le trou : les 6 shorts passaient par QUATRE chemins muets
    # (`t`, `pose`, `entete`, `carte_choix`), donc leur dry run rendait **0
    # RAPETISSE sur 6 clips** pendant que les 6 paysages en sortaient **66**.
    # ⭐⭐ Un zero rendu par un socle qui n'a pas le garde ressemble trait pour trait
    # a un zero rendu par une serie saine. C'est `SERRE` une fois de plus.
    #
    # ⚠️⚠️ ET LE PLUS INSTRUCTIF : LA DOCSTRING DE `pose()`, JUSTE EN DESSOUS,
    # NOMMAIT DEJA LE DANGER — « La reduction est SILENCIEUSE a l'image — c'est elle
    # qui a fait tomber une question a 19 px dans la serie espace. Quand on l'evite,
    # on le mesure. » Elle ne le mesurait pas. C'est la TROISIEME docstring de ces
    # socles qui enonce la regle au-dessus du code qui la viole (`sous()` et `col()`
    # dans le socle paysage). ⭐ Une note qui enonce une regle ne la fait pas
    # appliquer, et elle dispense le lecteur suivant de verifier qu'elle l'est.
    SEUIL_RAPETISSE = 0.85

    def _rapetisse(self, mob, cible, ou, texte=""):
        """Dire qu'un texte va etre mis a l'echelle, et de combien."""
        try:
            large = float(mob.width)
        except Exception:
            return
        if large <= 0:
            return
        f = float(cible) / large
        if f < self.SEUIL_RAPETISSE:
            extrait = (texte or getattr(mob, "text", "")
                       or " / ".join(getattr(m, "text", "") for m in
                                     getattr(mob, "submobjects", [])[:3]))[:46]
            print(f"RAPETISSE {getattr(self, '_cle_voix', '?')} {ou} "
                  f"facteur {f:.2f} « {extrait} »", flush=True)

    def t(self, texte, fs=30, color=WHITE, larg=LARG):
        for mauvais, bon in self.GLYPHES_INTERDITS.items():
            if mauvais in texte:
                raise ValueError(
                    f"« {mauvais} » ne se rend pas dans cette police (carré vide) : "
                    f"écrire « {bon} » — texte : {texte[:40]}")
        t = Text(texte, font_size=fs, color=color)
        t._fs = fs
        if larg and t.width > larg:
            self._rapetisse(t, larg, "t(larg=)", texte)
            t.scale_to_fit_width(larg)
        return t

    # ⭐⭐ LE TROU DE `BAS` DANS LES SHORTS, FERMÉ LE 06/12/2026 — ET IL ÉTAIT ÉCRIT.
    # La table de `manim/poste2/dry-limites.sh` le dit depuis le 01/12, mot pour mot :
    # « BAS vit dans `EcransLim.sous()`. Un bloc qui ne passe pas par `sous()` — TOUS
    # ceux des shorts — n'est jamais mesuré, et BAS rend 0 pour eux. Son zéro sur un
    # short ne vaut donc rien. »
    # ⛔⛔ Une note qui décrit une faute ne l'empêche pas : il a fallu DEUX Ti-Margo
    # posés par-dessus du texte, sur deux livrables (`s1 01-image` et `s2 01-image`,
    # relus à l'image le 02/12), pour que ce zéro coûte quelque chose. Le voici en
    # porte.
    # ⭐ Il ne devine AUCUNE cote : il lit le haut RÉEL de Ti-Margo, et non le −2,15
    # du socle paysage — là-bas le cadre fait 8 × 14,2, ici 4,5 × 8, et la mascotte
    # est à l'échelle 0,38. Mesure du 06/12 en 9:16 : son haut est à **−2,918**, sa
    # hauteur à 1,064.
    # ⚠️ 0,12 n'est PAS le seuil du franc : c'est la hauteur de la zone de
    # FROLEMENT, au-dessus du recouvrement. Le franc, lui, n'a pas de seuil — il se
    # declenche quand les deux boites se recouvrent, point. Mesures du 06/12 : les
    # deux vrais defauts recouvraient de 0,303 (s1 01-image) et 0,252 (s2 01-image) ;
    # `s2 02b-reponse` laisse +0,055, et le releve du 02/12 le classait MINEUR.
    ECART_MARGO = 0.12

    def _mord_margo(self, mob, ou):
        """Crier si un bloc descend sur Ti-Margo. ⛔ Crier, pas corriger : remonter
        un bloc d'office le pousserait dans celui du dessus, et une correction non
        remesurée en crée une autre."""
        m = getattr(self, "margo", None)
        if m is None:
            return
        try:
            bas, haut = float(mob.get_bottom()[1]), float(m.get_top()[1])
        except Exception:
            return
        # ⛔⛔ DEUX ZONES, ET UN SEUL CRI DE FRANC. Ma premiere version criait `BAS`
        # des 0,10 d'ecart et ecrivait « il le mord » — sur `s2 02b-reponse` l'ecart
        # mesure est **+0,055** : le bloc ne mord RIEN, il frole. ⛔ Une alarme qui
        # dit plus que ce qu'elle a mesure s'apprend a etre ignoree, et le releve du
        # 02/12 classait d'ailleurs ce cas MINEUR, pas franc.
        # ⭐ Donc : `BAS` (famille FRANCHE) uniquement quand ca se recouvre vraiment,
        # et une mesure en minuscules dans la zone de frolement — minuscules A
        # DESSEIN, comme le `print` deja present dans `lim_operations_short.py` : une
        # famille en majuscules non declaree dans `dry-limites.sh` ferait crier son
        # garde n° 3.
        if bas < haut:
            print(f"BAS {getattr(self, '_cle_voix', '?')} {ou} : le bloc descend à "
                  f"{bas:+.3f}, Ti-Margo monte à {haut:+.3f} — il le RECOUVRE "
                  f"de {haut - bas:.3f}", flush=True)
        elif bas < haut + self.ECART_MARGO:
            print(f"  frole Ti-Margo : {getattr(self, '_cle_voix', '?')} {ou} à "
                  f"{bas:+.3f}, mascotte à {haut:+.3f}, il reste {bas - haut:.3f} "
                  f"(zone de frolement : {self.ECART_MARGO})", flush=True)

    def pose(self, mob, y, larg=LARG):
        """Centre un objet à l'ordonnée y, et le réduit s'il dépasse la largeur.
        ⚠️ La réduction est SILENCIEUSE à l'image — c'est elle qui a fait tomber une
        question à 19 px dans la série espace. Quand on l'évite, on le mesure."""
        mob.move_to(P(0, y))
        if larg and mob.width > larg:
            self._rapetisse(mob, larg, "pose()")
            mob.scale_to_fit_width(larg).move_to(P(0, y))
        self._mord_margo(mob, "pose()")
        return mob

    def para(self, lignes, y, fs=30, buff=0.14, larg=LARG, couleur=WHITE):
        """Un paragraphe centré : chaque ligne est un objet, pour la dévoiler à son
        mot. `lignes` accepte une chaîne, un (chaîne, couleur) ou un Mobject."""
        g = VGroup()
        for x in lignes:
            if isinstance(x, Mobject):
                g.add(x)
            elif isinstance(x, tuple):
                g.add(self.t(x[0], fs, x[1], larg=None))
            else:
                g.add(self.t(x, fs, couleur, larg=None))
        g.arrange(DOWN, buff=buff)
        return self.pose(g, y, larg)

    def croix(self, color="#dc2626", r=0.14, sw=5):
        return VGroup(Line(P(-r, -r), P(r, r)),
                      Line(P(-r, r), P(r, -r))).set_stroke(color, sw)

    def insister(self, mob, k=1.1, run_time=0.25):
        self.play(mob.animate.scale(k), run_time=run_time)
        self.play(mob.animate.scale(1 / k), run_time=run_time)

    # ── la voix ─────────────────────────────────────────────────────────────
    # ⚠️ `dire`, `_marques` et `au_mot` sont RÉÉCRITS : les trois appellent `super()`
    # à zéro argument dans le socle paysage, et un emprunt lèverait un TypeError.
    _poses = None
    _frontieres = None

    def _marques(self):
        if self.fichier_marques is None:
            return {}
        return super()._marques()

    def dire(self, nom, dossier=None):
        self._poses = {}
        self._frontieres = {"x": [], "y": []}
        if os.environ.get("BORDS") or os.environ.get("AUDIT"):
            print(f"ECRAN {nom} t={self.renderer.time:.2f}", flush=True)
        if not getattr(self, "_banniere_dite", False):
            self._banniere_dite = True
            if not self._marques():
                print(f"⚠️ SANS MARQUES ({self.nom_voix}) — les au_mot sont ESTIMÉS "
                      "au prorata des caractères. La planche juge la mise en page, "
                      "pas la synchronisation.", flush=True)
        return super().dire(nom, dossier)

    def au_mot(self, extrait, n=1):
        """⭐ Avec le garde-fou d'ambiguïté de la série espace : un extrait présent
        DEUX fois dans le clip ferait viser la première occurrence par `find`, et
        l'objet s'afficherait en avance sur la sienne."""
        if n == 1 and (self._texte_voix or "").count(extrait) > 1:
            print(f"AMBIGU {getattr(self, '_cle_voix', '?')} « {extrait[:40]} » : "
                  f"{self._texte_voix.count(extrait)} occurrences — `find` vise la 1re",
                  flush=True)
        if n == 1:
            return super().au_mot(extrait)
        i = -1
        for _ in range(n):
            i = self._texte_voix.find(extrait, i + 1)
            if i < 0:
                raise ValueError(f"« {extrait} » (n = {n}) absent de la voix")
        self.au_pos(i)

    # ── ⭐ LES EMPRUNTS AU SOCLE PAYSAGE : une seule implémentation ──────────
    # ⛔ Relus un par un : aucun n'appelle `super()`, et tous lisent la marge sur
    # `config.frame_width` — donc tous fonctionnent tels quels en 9:16.
    t_pos = EcransLim.t_pos
    au_pos = EcransLim.au_pos
    au_fin = EcransLim.au_fin
    nombre = EcransLim.nombre
    sans_audit = EcransLim.sans_audit
    lettres = EcransLim.lettres
    _lisible = EcransLim._lisible
    _coupee = EcransLim._coupee
    _noter_frontiere = EcransLim._noter_frontiere
    # ── la boîte à LIMITE, empruntée au socle paysage de la série ──────────
    # ⛔ Une correction d'OUTIL de limite se fait dans `lim_ecrans.py`, et elle profite
    # aux douze d'un coup. Ici, rien à corriger : juste des emprunts.
    graphe = EcransLim.graphe
    g_effacer = EcransLim.g_effacer
    _g_etiq = EcransLim._g_etiq
    g_etiq_courbe = EcransLim.g_etiq_courbe
    g_pt = EcransLim.g_pt
    g_pt_nomme = EcransLim.g_pt_nomme
    g_valeur_axe = EcransLim.g_valeur_axe
    g_frontiere = EcransLim.g_frontiere
    _chevauche = EcransLim._chevauche
    # ⭐⭐ LES CINQ OBJETS NEUFS DE LA SÉRIE, et leurs deux aides.
    # ⛔⛔ `g_marcheur`, `g_couloir`, `g_mur` et `g_fleche_infini` s'inscrivent
    # elles-mêmes dans `G.courbes` (`_g_inscrire`), donc `g_effacer` les reprend —
    # c'est la correction de fond de ce socle, et un short en profite comme un
    # paysage. ⛔ Pas un `FadeOut` à la main dans un short.
    _g_inscrire = EcransLim._g_inscrire
    _bornes_cadre = EcransLim._bornes_cadre
    _m_etiq = EcransLim._m_etiq
    g_marcheur = EcransLim.g_marcheur
    g_couloir = EcransLim.g_couloir
    g_mur = EcransLim.g_mur
    g_fleche_infini = EcransLim.g_fleche_infini
    # ⚠️⚠️ `_tl_normaliser` est un `staticmethod` DANS le socle paysage, et
    # `EcransLim._tl_normaliser` rend la fonction NUE : l'affecter tel quel en ferait
    # une méthode ordinaire ici, donc `self._tl_normaliser("0/0")` passerait `self`
    # comme premier argument et la détection des formes indéterminées serait fausse
    # SANS LEVER — toutes les cases en blanc, et le compte imprimé à 0. On le
    # re-décore. ⭐ C'est la même famille que le `super()` à zéro argument ci-dessus :
    # un emprunt ne transporte pas le contexte de son fichier d'origine.
    _tl_normaliser = staticmethod(EcransLim._tl_normaliser)
    _tl_case = EcransLim._tl_case
    tab_limites = EcransLim.tab_limites
    FORMES_INDETERMINEES = EcransLim.FORMES_INDETERMINEES
    _INDETERMINEES_LUES = EcransLim._INDETERMINEES_LUES
    # ⭐⭐ LA PLACE DE LA TABLE EN 9:16, ET ELLE N'EST PAS CELLE DU PAYSAGE.
    # (centre x, largeur, hauteur) — mesurés : la marge de 3 % s'arrête à x = ±2,115,
    # donc 3,90 laisse 0,165 de chaque côté (le chiffre de `LARG`, qui a servi six
    # shorts) ; et un short a 8,0 de haut, dont le titre (y = 3,50), le badge
    # (y = 2,86) et Ti-Margo (y = −3,45) : 5,2 est ce qui reste entre les deux.
    # ⛔ Les trois chiffres du paysage (−3,55 ; 6,2 ; 4,3) auraient posé la table
    # ENTIÈREMENT hors d'un cadre large de 4,5 — voir l'en-tête du fichier.
    TABLE_PLACE = (0.0, 3.90, 5.2)

    # ⛔⛔ `_dans_cadre` N'EST PAS EMPRUNTÉ — voir l'en-tête du fichier. Celui du socle
    # paysage porte les bornes du 16:9 ÉCRITES EN DUR (±7,1 et ±4,0) ; en 9:16 la
    # marge utile est x ∈ [−2,115 ; 2,115], donc une étiquette posée à x = 3 passait le
    # test tout en étant hors de l'image. ⭐ Celui-ci lit le cadre RÉEL.
    def _dans_cadre(self, mob, marge=0.10):
        g, d = mob.get_left()[0], mob.get_right()[0]
        b, h = mob.get_bottom()[1], mob.get_top()[1]
        return (g > -self.bord_x + marge and d < self.bord_x - marge
                and b > -self.bord_y + marge and h < self.bord_y - marge)

    # les outils de dessin généraux
    plan_axes = EcransLim.plan_axes
    courbe = EcransLim.courbe
    pt = EcransLim.pt
    pointilles = EcransLim.pointilles
    bande = EcransLim.bande
    niveau = EcransLim.niveau
    tab_variations = EcransLim.tab_variations

    # ── l'entête ────────────────────────────────────────────────────────────
    def entete(self, titre, fs=36):
        """Le titre et l'échelle des ceintures, posés et joués."""
        badge = echelle_ceintures(self.ceinture)
        # ⛔ PAS de garde `RAPETISSE` ici, ET C'EST MESURE : le badge est une IMAGE
        # decorative qu'on ajuste VOLONTAIREMENT a 70 % du cadre. Garde, il criait
        # « facteur 0,37 » sur les SIX shorts, a chaque fois pour un comportement
        # voulu. ⭐ Un temoin qui crie sur du voulu s'apprend a etre ignore, et il
        # entraine le lecteur a sauter les 25 lignes qui, elles, portent du texte
        # devenu plus petit. Le garde sert la LISIBILITE D'UN TEXTE, pas le
        # redimensionnement d'un decor.
        badge.scale_to_fit_width(config.frame_width * 0.70).move_to(P(0, self.Y_BADGE))
        self.sans_audit(badge)
        # ⭐⭐ UN TITRE D'ACCROCHE PEUT S'ÉCRIRE SUR DEUX LIGNES, et c'est une
        # correction mesurée (02/12/2026). Posé d'un bloc, un titre plus large que
        # `LARG` était RAPETISSÉ par `pose()` : mesuré **8 alarmes sur les seuls
        # `00-accroche`**, jusqu'à 0,70 — un titre demandé à 26 s'affichait à 18.
        # ⛔ Et c'est le texte qui décide si le spectateur reste : le rapetisser, c'est
        # rapetisser la seule phrase qu'il lira peut-être.
        # ⛔⛔ CE QU'IL NE FALLAIT PAS FAIRE, et qui était tentant : baisser le `fs` au
        # point d'appel. Le texte aurait eu EXACTEMENT la même taille à l'écran —
        # seule l'alarme aurait disparu. **Faire taire l'instrument n'agrandit pas le
        # texte.** Sur deux lignes, il reste à sa taille demandée.
        # ⛔ Et on ne touche PAS à `LARG` : 3.90 est identique dans
        # `der_ecrans_short.py` et `ln_ecrans_short.py`, deux séries EN LIGNE. Ce
        # n'est pas une cote écrite par accident, c'est l'étalon de la maison.
        # ⚠️ Inerte pour tout titre qui tient déjà : une chaîne simple suit le chemin
        # d'avant, donc aucun pixel ne bouge là où il n'y avait rien à corriger.
        if isinstance(titre, (tuple, list)):
            corps = VGroup(*[self.t(x, fs, JAUNE_TITRE, larg=None) for x in titre]
                           ).arrange(DOWN, buff=0.12)
        else:
            corps = self.t(titre, fs, JAUNE_TITRE, larg=None)
        t = self.pose(corps, self.Y_TITRE)
        # ⛔⛔ UN TITRE SUR DEUX LIGNES EST PLUS HAUT, ET `Y_TITRE` LE CENTRE :
        # sa première ligne sortait donc PAR LE HAUT du cadre. Mesuré par `BORDS=1`
        # au premier rendu qui a suivi — `BORD 00-accroche VGroup y[3.0, 4.0]` sur
        # s3 et s5, **4 défauts francs d'un coup**.
        # ⭐⭐ C'est le garde qui a trouvé ma propre correction fautive, dans le rendu
        # suivant : une correction n'est bonne qu'une fois REMESURÉE, et c'est la
        # raison d'être de la boucle « corriger → re-rendre → relire ».
        # ⭐ Le remède ne devine aucune cote : on lit le bord RÉEL et on redescend le
        # bloc juste ce qu'il faut, donc un titre d'une seule ligne ne bouge pas.
        haut = float(t.get_top()[1])
        if haut > self.bord_y:
            t.shift(DOWN * (haut - self.bord_y))
        # ⭐⭐ ET LA CORRECTION DU DESSUS EN FABRIQUE UNE AUTRE, MESURÉE LE 06/12 :
        # redescendre un titre de deux lignes le pousse SUR le badge, dont la cote
        # `Y_BADGE = 2.86` est FIXE et dont rien ne mesurait la hauteur réelle.
        # ⛔ Ce garde CRIE, il ne déplace rien. Déplacer le badge périmerait les
        # planches des six shorts, dont quatre sont hors du périmètre du jour.
        # ⭐⭐ LES SIX TITRES, MESURÉS (écart titre_bas − badge_haut, badge à 3,150
        # de large pour 0,544 de haut) :
        #     s1 « Où va 1/x² ? »            1 ligne  → +0,158  libre
        #     s2 « ∞ − ∞ fait 0 ? »          1 ligne  → +0,186  libre
        #     s3 « Qui commande, / … »       2 lignes → **−0,205  CHEVAUCHEMENT**
        #     s4 « Un mur, et ça s'envole »  1 ligne  → +0,202  libre
        #     s5 « La droite qu'elle / … »   2 lignes → **−0,193  CHEVAUCHEMENT**
        #     s6 « Lire une asymptote »      1 ligne  → +0,176  libre
        # ⭐ Le seuil 0,08 est posé ENTRE les deux populations (+0,158 d'un côté,
        # −0,193 de l'autre) : ni un chiffre rond, ni une marge devinée.
        # ⛔⛔ ET C'EST L'INVERSE DE CE QU'UN RELEVÉ À L'ŒIL AVAIT ÉCRIT, qui donnait
        # le chevauchement sur `s1` et `s2`. Un écart de +0,158 fait **38 px** dans
        # un cadre rendu de 1920 de haut, donc ~4 px sur une planche-contact : à
        # cette taille, un badge blanc 38 px sous un titre clair SE LIT comme collé.
        # ⭐ Une planche sert à trouver un défaut, jamais à le mesurer.
        bas_t, haut_b = float(t.get_bottom()[1]), float(badge.get_top()[1])
        if haut_b > bas_t - self.ECART_BADGE:
            print(f"RECOUVREMENT {getattr(self, '_cle_voix', '?')} badge/titre : le "
                  f"badge monte à {haut_b:+.3f}, le titre descend à {bas_t:+.3f} "
                  f"(écart {bas_t - haut_b:+.3f}, seuil {self.ECART_BADGE}) — "
                  f"Y_BADGE={self.Y_BADGE} est une cote FIXE", flush=True)
        self.play(Write(t), FadeIn(badge), run_time=0.6)
        return t, badge

    def ouvrir(self, voix):
        self.clear()
        # ⭐ Ti-Margo est RETENU, et c'est ce qui rend `BAS` mesurable ici : le socle
        # paysage compare a la cote fixe −2,15, qui ne veut rien dire en 9:16.
        self.margo = self.margo_bas()
        self.dire(voix)

    # ── la question-pause ───────────────────────────────────────────────────
    def carte_choix(self, lettre, corps, largeur=3.95, fs=26):
        """⛔⛔ MESURÉ (série espace, épisode 5) : `carte_choix` réduit le GROUPE
        rond + lettre + corps pour tenir dans `largeur − 0,95`, et le rond ne
        rétrécit pas de bon cœur. Augmenter la police ne change RIEN — c'est la
        largeur qui décide. 3,95 est le maximum que la marge du 9:16 autorise."""
        rond = Circle(radius=0.21 * fs / 26, fill_color=BLEU_CALCUL,
                      fill_opacity=1, stroke_width=0)
        l = Text(lettre, font_size=fs, color=WHITE, weight=BOLD).move_to(rond)
        l._pas_audit = True                  # « A », « B », « C » ne sont pas des nombres
        c = corps if isinstance(corps, Mobject) else self.t(corps, fs, WHITE, larg=None)
        ligne = VGroup(VGroup(rond, l), c).arrange(RIGHT, buff=0.20)
        if ligne.width > largeur - 0.95:
            self._rapetisse(ligne, largeur - 0.95, f"carte_choix({lettre})")
            ligne.scale_to_fit_width(largeur - 0.95)
        cadre = RoundedRectangle(width=largeur, height=max(0.60, ligne.height + 0.24),
                                 corner_radius=0.12, stroke_color=BLEU_CALCUL,
                                 stroke_width=3, fill_color=FOND_CARTE, fill_opacity=1)
        ligne.move_to(cadre).align_to(cadre.get_left() + RIGHT * 0.16, LEFT)
        return VGroup(cadre, ligne)

    def choix2(self, l1, l2, fs=24):
        g = VGroup(self.t(l1, fs, larg=None), self.t(l2, fs, larg=None))
        return g.arrange(DOWN, aligned_edge=LEFT, buff=0.05)

    def q_tete(self, question, choix, largeur=3.95, fs_q=28, fs_c=26, y_tete=2.18,
               duree=3):
        """« Question ! », l'énoncé, les TROIS cartes, la pause et le rebours.

        ⚠️ Le compte à rebours d'un short est à 3 s, pas 5 : on ne tient pas un
        spectateur de short cinq secondes sur un écran fixe (gabarit des shorts de
        terminale déjà produits).
        ⛔ `q_reponse` DOIT recevoir `pause` ET `rebours` pour les effacer, sinon
        « Mets pause » reste affiché par-dessus toute l'explication."""
        tete = VGroup(pastille_pause(0.30),
                      self.t("Question !", 32, ORANGE_RETENUE, larg=None))
        tete.arrange(RIGHT, buff=0.16)
        rebours = CompteARebours(duree, r=0.24, fs=24).next_to(tete, RIGHT, buff=0.22)
        self.pose(VGroup(tete, rebours), y_tete)
        q = VGroup(*[x if isinstance(x, Mobject) else self.t(x, fs_q, larg=None)
                     for x in question])
        q.arrange(DOWN, buff=0.10)
        self.pose(q, 0)
        q.align_to(P(0, tete.get_bottom()[1] - 0.22), UP)
        cartes = VGroup(*[self.carte_choix(l, c, largeur=largeur, fs=fs_c)
                          for l, c in zip("ABC", choix)]).arrange(DOWN, buff=0.10)
        cartes.move_to(P(0, 0)).align_to(P(0, q.get_bottom()[1] - 0.26), UP)
        # ⚠️ 24 px et pas 26 : « Mets pause, et choisis ! » fait 4,06 de large à 26 px
        # pour 3,90 offerts, donc il serait RÉDUIT à 23,8 px — et une ligne rétrécie
        # ne se voit nulle part ailleurs qu'à l'image.
        pause = self.pose(self.t("Mets pause, et choisis !", 24, ORANGE_RETENUE,
                                 larg=None), cartes.get_bottom()[1] - 0.32)
        return tete, q, cartes, pause, rebours

    def q_montrer_choix(self, cartes):
        """Les cartes paraissent quand la voix les dit, une par une."""
        voix = self._texte_voix
        for k, (c, L) in enumerate(zip(cartes, "ABC")):
            i = voix.find(f"{L} : ")
            if i < 0:
                raise ValueError(f"« {L} : » absent de la voix {self._cle_voix}")
            self.au_pos(i)
            self.play(FadeIn(c[0]), FadeIn(c[1][0], shift=RIGHT * 0.12), run_time=0.18)
            self.au_pos(i + 4)
            self.play(FadeIn(c[1][1], shift=RIGHT * 0.12), run_time=0.18)

    def q_pause(self, pause, rebours, cle_q, t0, bonne):
        self.au_mot("Mets pause")
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.35)
        self.attendre_voix(marge=0.2)
        rebours.jouer(self)
        print(f"QUESTION {cle_q} t={int(t0 // 60):02d}:{int(t0 % 60):02d} ({t0:.2f}) "
              f"reponse={bonne}", flush=True)

    def q_reponse(self, cartes, bonne, pause, rebours):
        """⛔⛔ RÉÉCRIT, ET PAS EMPRUNTÉ : `EcransLim.q_reponse` borne le battement
        sur **6,68**, la marge du PAYSAGE. En 9:16 la marge est à 2,115 : avec le
        chiffre du paysage, une carte de 3,95 centrée en 0 battrait à 1,12, donc
        jusqu'à x = ±2,212 — hors cadre."""
        b = cartes[bonne]
        anims = [b[0].animate.set_stroke(VERT_OK, width=6).set_fill("#052e16", 1),
                 b[1][0][0].animate.set_fill(VERT_OK)]
        anims += [cartes[j].animate.set_opacity(0.3)
                  for j in range(len(cartes)) if j != bonne]
        self.play(*anims, FadeOut(rebours), FadeOut(pause), run_time=0.25)
        ok = self.coche(VERT_OK, 0.15).move_to(b[0].get_right() + LEFT * 0.26)
        demi, cx, bx = max(1e-6, b.width / 2), float(b.get_center()[0]), self.bord_x
        k = min(1.10, (bx - cx) / demi, (bx + cx) / demi)
        if k <= 1.005:
            self.play(Create(ok), run_time=0.3)
            return ok
        self.play(b.animate.scale(k), Create(ok), run_time=0.25)
        self.play(b.animate.scale(1 / k),
                  ok.animate.scale(1 / k, about_point=b.get_center()), run_time=0.25)
        return ok

    # ── les deux derniers écrans ────────────────────────────────────────────
    def commentaire(self, voix, lignes, y=1.5, fs=30):
        """⭐ La question dont la réponse N'EST PAS affichée : on répond en
        commentaire. C'est la règle des shorts de la maison.

        ⛔⛔ TROUVÉ PAR LA LECTURE, AVANT LE PREMIER RENDU — et il aurait fait échouer
        LES SIX shorts d'un coup. Cette méthode est recopiée de la série sinus, dont
        les six voix disent « Réponds en commentaire ». Les six voix de CETTE série
        disent **« Dis-le en commentaire ! »** : `au_mot("Réponds en commentaire")`
        aurait levé un `ValueError` au premier `-ql`, six fois.
        ⭐ Deux corrections, et la seconde compte autant que la première :
          1. l'ancre est « en commentaire », le morceau COMMUN aux deux formulations —
             et le seul dont on soit sûr qu'il survive à une relecture de la voix ;
          2. **l'écran écrit ce que la voix DIT** (règle de la maison : chaque mot dit
             est écrit). La voix dit « Dis-le », l'écran écrivait « Réponds ». Corriger
             l'ancre sans corriger le texte aurait rendu six shorts où la voix et
             l'écran ne disent pas la même chose, et aucun instrument ne le voit.
        ⚠️ Ce socle n'avait JAMAIS été exercé : le corriger ne périme aucune planche."""
        self.ouvrir(voix)
        self.play(Write(self.pose(self.t("À toi !", 42, JAUNE_TITRE, larg=None), 2.8)),
                  run_time=0.5)
        g = self.para(lignes, y, fs=fs)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)
        self.au_mot("en commentaire")
        appel = self.para(["Dis-le", "en commentaire !"], -1.1, fs=32,
                          couleur=VERT_OK)
        self.play(FadeIn(appel, scale=0.8), run_time=0.4)
        self.insister(appel, 1.06)
        self.attendre_voix(marge=0.4)

    def fin_short(self, voix="04-abonne"):
        """L'ecran de fin, identique aux SIX shorts.
        ⛔ Elle disait « aux quatre shorts » depuis le 01/12, et il y en a SIX depuis
        le premier jour : ce socle sert `s1` à `s6`. ⭐ Un docstring faux est un TÉMOIN
        faux — trois ont déjà été pris en flagrant délit dans cette série (§ 9.7 de la
        note de reprise), et celui-là annonçait un DÉNOMINATEUR.
        ⛔ Pas de `Flash` au CENTRE de « @eleveai974 » : le cercle d'étincelles tombe
        sur le nom, qui prend toute la largeur d'un 9:16. On fait grandir le nom."""
        self.ouvrir(voix)
        entraine = self.pose(self.t("Entraîne-toi sur", 36, JAUNE_TITRE, larg=None),
                             2.30)
        site = self.pose(self.t("eleveai.fr", 50, BLEU_CALCUL, larg=None), 1.35)
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.18, stroke_width=3)
        youtube = self.pose(self.t("ou sur YouTube", 34, VERT_OK, larg=None), 0.10)
        poignee = self.pose(self.t("@eleveai974", 40, VERT_OK, larg=None), -0.80)
        self.sans_audit(poignee)
        self.play(Write(entraine), run_time=0.4)
        # ⭐ « éleveai » est dit DEUX fois dans ce clip (le site, puis la
        # poignée) : le garde-fou `_ambigu` l'a signalé au dry run. On ancre
        # donc sur un extrait UNIQUE, sinon `find` viserait la première.
        # ⛔⛔ LES ANCRES DE CET ECRAN SONT LIEES AU TEXTE DE LA FIN, ET LE STANDARD
        # DU 26/11 LES A CASSEES (mesure du 06/12). « abonne-toi » n'est PLUS dit :
        # la nouvelle fin est « Entraine-toi sur eleveai point f r, ou sur YouTube :
        # eleveai neuf sept quatre ! », et `au_mot` LEVE une ValueError sur un extrait
        # absent. Le rendu d'e6 est mort la, en code 1, APRES avoir compte ses 15
        # ecrans : le journal disait « ecr 15/15 » et la video n'existait pas.
        # ⭐⭐ « 12 clips de voix, 0 pixel » etait FAUX : la voix porte les reperes de
        # l'animation. Changer un mot de la voix change le CODE de l'ecran.
        # ⚠️ Et « point fr » devenu « point f r » cassait la seconde ancre du short :
        # deux mots differents pour l'oreille, deux chaines differentes pour `find`.
        # ⭐ Les ancres choisies sont des morceaux presents dans LES DOUZE fins, et
        # « eleveai point f r » plutot que « eleveai » seul, qui y est DEUX fois.
        self.au_mot("sur éleveai point f r")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        # ⛔⛔ ET L'ECRAN DISAIT « Abonne-toi ! » SUR CES MOTS-LA — un mot ecrit que la
        # voix ne dit plus (corrige le 06/12/2026, sur la parole de Frederic : « corrige
        # l'ecran »). ⭐⭐ AUCUN DES 18 CONTROLES NE POUVAIT LE VOIR : `AUDIT-ABSENT` ne
        # cherche que les NOMBRES affiches dans le texte de la voix, jamais les MOTS.
        # ⭐ Le libelle retenu est EXACTEMENT l'extrait de l'ancre ci-dessous : l'ecrit,
        # le dit et le repere sont la MEME chaine, donc un futur changement de la voix
        # cassera le rendu au lieu de le laisser mentir.
        # ⭐⭐ ET IL EST A 34, PAS A 38, PARCE QU'UN 9:16 N'A QUE `LARG = 3,90` : mesure
        # du 06/12, `Text(..., font_size=38).width` vaut 4,106 pour « ou sur YouTube »
        # contre 3,217 pour « Abonne-toi ! ». A 38, `pose()` l'aurait RAPETISSE a 0,950
        # en silence ; a 34 il fait 3,673, soit la meme marge que « @eleveai974 » (3,538).
        # ⚠️ 36 donnerait 3,890 — sous la limite de 0,01 unite, c'est de la chance, pas
        # une marge. ⛔ On ne reduit pas non plus `LARG`, etalon de la maison.
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(youtube, shift=UP * 0.15), GrowFromCenter(poignee),
                  run_time=0.45)
        self.insister(poignee, 1.08)
        self.attendre_voix(marge=1.0)
