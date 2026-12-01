# manim/scripts/terminale/ln_ecrans_short.py
# LE SOCLE DES 6 SHORTS de la série « FONCTION LOGARITHME NÉPÉRIEN », Tle spé.
#
# ⭐⭐ LA MÊME DÉCISION QUE LA SÉRIE SINUS, ET POUR LA MÊME RAISON : **on EMPRUNTE la
# boîte à miroir au socle paysage de CETTE série, on ne la recopie pas.** La convention
# de la maison est « recopier, rien importer » — mais elle le dit d'un CHAPITRE à
# l'autre, pour que deux séries ne se cassent pas l'une l'autre. Ici c'est la MÊME
# série, le MÊME miroir, le MÊME code couleur, et les six shorts sortent avec leurs six
# paysages. Recopier `miroir`, `m_rebond`, `m_reflechir` et leurs garde-fous, ce serait
# recopier aussi les contrôles qu'ils portent (le repère orthonormé vérifié, le rebond
# qui refuse de sortir du cadre) — et laisser la copie diverger à la première
# correction. « Deux copies d'une seule vérité divergent dès qu'on en touche une. »
#
# ⛔⛔ MAIS ON N'HÉRITE PAS DE `EcransLn`, ET C'EST UNE MESURE, PAS UN GOÛT.
# Il est bâti pour le PAYSAGE : son `col()` écrit dans une colonne de droite qui va de
# x = 2,2 à 6,6. Un short est en 9:16 — `frame_width = 4,5`, `frame_height = 8,0` —
# donc la marge de 3 % est x ∈ [−2,115 ; 2,115]. Hériter aurait posé chaque bloc hors
# cadre.
#
# ⚠️ ET LA LIMITE MESURÉE PAR LA SÉRIE ESPACE VAUT ICI AUSSI : on ne peut PAS emprunter
# une méthode qui appelle `super()` sans argument. Le `super()` à zéro argument se
# résout avec la cellule `__class__` du fichier d'origine (donc `EcransLn`) et exige que
# `self` en soit une instance : emprunter `EcransLn.dire` lèverait
# `TypeError: super(type, obj): obj must be an instance or subtype of type`. Les deux
# seules méthodes concernées — `dire` et `_marques` — sont donc RÉÉCRITES ici, et
# seulement elles.
#
# ⭐ Ce qui est emprunté, c'est TOUTE la boîte à miroir, y compris ses garde-fous :
#   · `miroir` (et son contrôle d'orthonormalité), `m_reflechir`, `m_rebond` (et son
#     refus de sortir du cadre), `m_triangle_pente`, `m_bout_a_bout`, `m_asymptote`,
#     `m_frontiere`, `m_demi_droite`, `m_pt`, `m_pt_nomme`, `m_valeur_axe`,
#     `m_etiq_courbe` ;
#   · `_lisible`, `_dans_cadre`, `_chevauche`, `_coupee`, `_noter_frontiere` ;
#   · `plan_axes`, `courbe`, `pt`, `bande`, `niveau`, `sans_audit`, `lettres`,
#     `nombre`, `t_pos`, `au_pos`, `au_fin`.
# ⭐ Tous lisent la marge sur `config.frame_width`, pas sur une constante : ils
#   fonctionnent donc tels quels en 9:16.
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
from ln_ecrans import ECART, EcransLn  # noqa: E402,F401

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


class ShortLn(AuditSynchro, MotsCales, Short6e):
    """Un short de la série « logarithme népérien » : 9:16, six clips, une seule idée.

    Gabarit : `00-accroche` · `01-image` · `02-question` · `02b-reponse` ·
    `03-commentaire` · `04-abonne`.
    ⛔ Une correction d'OUTIL se fait ICI ; une correction de la boîte à MIROIR se
    fait dans `ln_ecrans.py`, et elle profite aux douze épisodes d'un coup.
    """

    identite = "Maths Tle spé — EleveAI"
    ceinture = "blanche"        # ⭐ les shorts sont blancs, les paysages verts
    fichier_marques = None      # ⏳ tant qu'il n'y a pas de WAV

    Y_TITRE, Y_BADGE = 3.50, 2.86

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
    GLYPHES_INTERDITS = EcransLn.GLYPHES_INTERDITS

    # ── LA RESPIRATION APRÈS LA VOIX (30/11/2026) ───────────────────────────
    # ⭐ Le même réglage que les paysages, et le NOMBRE n'est écrit qu'une fois :
    # il est lu sur `EcransLn`. Le raisonnement complet — pourquoi on ajoute au lieu
    # d'écraser le défaut, et pourquoi 0,7 — est dans `ln_ecrans.py`, au-dessus de
    # `RESPIRATION`. ⛔ Ne pas poser un second nombre ici : un short et un paysage qui
    # respirent différemment, c'est la même série à deux rythmes.
    # ⛔⛔ On ne peut PAS écrire `attendre_voix = EcransLn.attendre_voix` : le `super()`
    # sans argument de cette méthode est lié à `EcransLn`, et une instance de `ShortLn`
    # n'en est pas une — `super(EcransLn, self)` lèverait un TypeError au rendu, pas à
    # l'import. La méthode est donc réécrite, et c'est la duplication la moins chère.
    RESPIRATION = EcransLn.RESPIRATION

    def attendre_voix(self, marge=0.7):
        """La marge demandée, plus la respiration de la série (voir `ln_ecrans.py`)."""
        super().attendre_voix(marge=marge + self.RESPIRATION)

    def t(self, texte, fs=30, color=WHITE, larg=LARG):
        for mauvais, bon in self.GLYPHES_INTERDITS.items():
            if mauvais in texte:
                raise ValueError(
                    f"« {mauvais} » ne se rend pas dans cette police (carré vide) : "
                    f"écrire « {bon} » — texte : {texte[:40]}")
        t = Text(texte, font_size=fs, color=color)
        t._fs = fs
        if larg and t.width > larg:
            t.scale_to_fit_width(larg)
        return t

    def pose(self, mob, y, larg=LARG):
        """Centre un objet à l'ordonnée y, et le réduit s'il dépasse la largeur.
        ⚠️ La réduction est SILENCIEUSE à l'image — c'est elle qui a fait tomber une
        question à 19 px dans la série espace. Quand on l'évite, on le mesure."""
        mob.move_to(P(0, y))
        if larg and mob.width > larg:
            mob.scale_to_fit_width(larg).move_to(P(0, y))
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
    t_pos = EcransLn.t_pos
    au_pos = EcransLn.au_pos
    au_fin = EcransLn.au_fin
    nombre = EcransLn.nombre
    sans_audit = EcransLn.sans_audit
    lettres = EcransLn.lettres
    _lisible = EcransLn._lisible
    _coupee = EcransLn._coupee
    _noter_frontiere = EcransLn._noter_frontiere
    # ── la boîte à MIROIR, empruntée au socle paysage de la série ───────────
    # ⛔ Une correction d'OUTIL de miroir se fait dans `ln_ecrans.py`, et elle profite
    # aux douze épisodes d'un coup. Ici, rien à corriger : juste des emprunts.
    miroir = EcransLn.miroir
    m_etiq_courbe = EcransLn.m_etiq_courbe
    m_reflechir = EcransLn.m_reflechir
    m_pt = EcransLn.m_pt
    m_pt_nomme = EcransLn.m_pt_nomme
    m_valeur_axe = EcransLn.m_valeur_axe
    m_rebond = EcransLn.m_rebond
    m_triangle_pente = EcransLn.m_triangle_pente
    m_bout_a_bout = EcransLn.m_bout_a_bout
    m_asymptote = EcransLn.m_asymptote
    m_frontiere = EcransLn.m_frontiere
    m_demi_droite = EcransLn.m_demi_droite
    _dans_cadre = EcransLn._dans_cadre
    _chevauche = EcransLn._chevauche

    # les outils de dessin généraux
    plan_axes = EcransLn.plan_axes
    courbe = EcransLn.courbe
    pt = EcransLn.pt
    bande = EcransLn.bande
    niveau = EcransLn.niveau

    # ── l'entête ────────────────────────────────────────────────────────────
    def entete(self, titre, fs=36):
        """Le titre et l'échelle des ceintures, posés et joués."""
        badge = echelle_ceintures(self.ceinture)
        badge.scale_to_fit_width(config.frame_width * 0.70).move_to(P(0, self.Y_BADGE))
        self.sans_audit(badge)
        t = self.pose(self.t(titre, fs, JAUNE_TITRE, larg=None), self.Y_TITRE)
        self.play(Write(t), FadeIn(badge), run_time=0.6)
        return t, badge

    def ouvrir(self, voix):
        self.clear()
        self.margo_bas()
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
        """⛔⛔ RÉÉCRIT, ET PAS EMPRUNTÉ : `EcransLn.q_reponse` borne le battement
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
        """La page d'abonnement, identique aux quatre shorts.
        ⛔ Pas de `Flash` au CENTRE de « @eleveai974 » : le cercle d'étincelles tombe
        sur le nom, qui prend toute la largeur d'un 9:16. On fait grandir le nom."""
        self.ouvrir(voix)
        entraine = self.pose(self.t("Entraîne-toi sur", 36, JAUNE_TITRE, larg=None),
                             2.30)
        site = self.pose(self.t("eleveai.fr", 50, BLEU_CALCUL, larg=None), 1.35)
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.18, stroke_width=3)
        abonne = self.pose(self.t("Abonne-toi !", 38, VERT_OK, larg=None), 0.10)
        poignee = self.pose(self.t("@eleveai974", 40, VERT_OK, larg=None), -0.80)
        self.sans_audit(poignee)
        self.play(Write(entraine), run_time=0.4)
        # ⭐ « éleveai » est dit DEUX fois dans ce clip (le site, puis la
        # poignée) : le garde-fou `_ambigu` l'a signalé au dry run. On ancre
        # donc sur un extrait UNIQUE, sinon `find` viserait la première.
        self.au_mot("sur éleveai point fr")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        self.au_mot("abonne-toi")
        self.play(FadeIn(abonne, shift=UP * 0.15), GrowFromCenter(poignee),
                  run_time=0.45)
        self.insister(poignee, 1.08)
        self.attendre_voix(marge=1.0)
