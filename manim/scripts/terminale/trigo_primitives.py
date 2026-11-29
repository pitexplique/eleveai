# trigo_primitives.py
# EleveAI — Maths Tle spé — paysage « Primitiver et intégrer sin(ax+b) et
# cos(ax+b) » (16:9), ceinture VERTE. Micro du coach : trigo_primitives (notion
# fonctions_sinus_cosinus). Épisode 4 sur 4 de la série « FONCTIONS SINUS ET
# COSINUS ». Centre : corps-sante (liste fermée, 15-18).
#
# ⭐⭐ C'EST L'ÉPISODE DE LA ROUE, ET C'EST LA TROUVAILLE DE LA SÉRIE.
# Aux angles 0, π/2, π, 3π/2 on pose `sin`, `cos`, `−sin`, `−cos`. Alors :
#   · DÉRIVER = avancer d'un quart de tour — sin → cos → −sin → −cos → sin. Les
#     quatre règles du chapitre deviennent UN SEUL geste ;
#   · PRIMITIVER = reculer d'un quart de tour. Depuis `sin` on tombe sur `−cos`.
# ⭐ Le signe moins que tout le monde oublie cesse d'être à retenir : il SE VOIT
#   TOURNER. C'est la raison d'être de cet épisode, et l'ordre des quatre
#   étiquettes n'est pas décoratif — le changer casse la règle.
#
# Clé de voix → écran :
#   · 00-garde      : « quatre règles, ou un quart de tour » ;
#   · 01-situation  : le spiromètre de Nadia — l'appareil mesure un DÉBIT, le
#                     médecin lit un VOLUME, et le volume est l'AIRE sous le débit ;
#   · 02-idee       : LA ROUE, et une primitive de sin x, vérifiée en dérivant ;
#   · 03-theoreme   : (ax + b), et d'où sort le 1/a — dériver FABRIQUE un a ;
#   · 04/04b        : question-pause n° 1 (primitive de cos(2x) → réponse C) ;
#   · 05-appliquer  : cas 3, sin(3x + π/4), et la vérification par dérivation ;
#   · 06-piege      : multiplier au lieu de diviser ; et le quart de tour À
#                     L'ENVERS, qui donne +cos ;
#   · 07/07b        : question-pause n° 2 (intégrale de 0 à π de sin x → A, 2) ;
#   · 08-rediger    : la copie — « UNE » primitive, et on vérifie en dérivant ;
#   · 09/09b        : le défi — intégrale nulle alors que la fonction ne l'est pas,
#                     parce que les deux lobes sont symétriques ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/poste2/trigo_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⛔⛔ LA ROUE NE S'AFFICHE PAS AVEC LES AXES DU CERCLE. `cercle_trigo` amène deux
#   étiquettes « cos » et « sin » sur ses axes ; la roue pose ses propres « sin »,
#   « cos », « −sin », « −cos ». Les deux ensemble, c'est quatre mots mêlés et une
#   roue illisible. Sur les écrans de roue on n'ajoute donc que `C.cercle` et
#   `C.O` — jamais `C.axes`.
# ⚠️ Bonne réponse : 04 → C, 07 → A (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   python -m manim render -ql --disable_caching manim/scripts/terminale/trigo_primitives.py TrigoPrimitives -o e4-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
sys.path.insert(1, str(Path(__file__).resolve().parents[2] / "poste2"))

import numpy as np

from manim import *

from trigo_ecrans import C_COURBE, PI, CompteARebours, EcransTrigo, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour les instruments de la série.
# ⚠️ Largeurs mesurées : « Une primitive de cos(2x), c'est : » fait 5,37 à 30 px,
# et la colonne posée à xl = 1,0 en offre 5,6. Les trois cartes tiennent sur UNE
# ligne, donc la hauteur ne pose pas de question.
Q04 = (["Une primitive de cos(2x), c'est :"],
       [("2 sin(2x)",), ("−(1/2) sin(2x)",), ("(1/2) sin(2x)",)],
       {"largeur": 4.6, "xl": 1.0, "fs_enonce": 30}, "C")

# ⚠️ L'énoncé est écrit EN TOUTES LETTRES (« L'intégrale de 0 à π »), exactement
# comme la voix le dit — et pas avec le signe « ∫ », qui n'est pas dans la liste
# des glyphes vérifiés du socle. Le signe sert sur les écrans de cours, où une
# planche le contrôle ; sur une carte de question, un carré vide coûterait la
# question entière.
Q07 = (["L'intégrale de 0 à π", "de sin x dx vaut :"],
       [("2",), ("0",), ("1",)],
       {"largeur": 4.1, "xl": 1.6, "fs_enonce": 32}, "A")


def debit(t):
    """Le débit d'air de Nadia : nul au départ, maximal à mi-souffle, nul à la fin.
    ⭐ Son AIRE sur [0 ; 4] vaut 0,9 × 4/π × 2 ≈ 2,29 — c'est le volume, et c'est
    ce que le médecin lit. ⚠️ Aucun de ces nombres n'est affiché : l'écran montre
    une aire qui se remplit et une barre qui monte, pas un compteur."""
    return 0.9 * np.sin(PI * t / 4)


def volume(b):
    """∫₀ᵇ débit = 0,9 × (4/π) × (1 − cos(πb/4)). Calculé, pas approché."""
    return 0.9 * (4 / PI) * (1 - np.cos(PI * b / 4))


class TrigoPrimitives(EcransTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_primitives_marques.json"

    nom_voix = "terminale-trigo-primitives"

    # ── la roue, montée une fois et réemployée ──────────────────────────────

    def poser_roue(self, centre=(-3.7, 0.15), r=1.45, fs=30, montrer=True):
        """Le cercle NU (sans ses axes) et les quatre étiquettes de la roue.
        ⛔ `C.axes` n'est PAS ajouté : il porte ses propres « cos » et « sin », qui
        se mêleraient aux quatre noms de la roue.
        ⛔⛔ `montrer=True` AJOUTE les étiquettes, et ce n'est pas un détail : vu à
        la planche, les écrans `04`, `05` et `06` montraient un cercle VIDE avec
        une flèche dessus. `c_roue` CONSTRUIT le groupe, il ne l'ajoute pas — et
        un objet jamais ajouté n'a pas de bord, donc `BORDS=1` ne dit rien, et le
        dry run non plus. C'est exactement le défaut n° 5 du socle (« l'étiquette
        I jamais affichée »), à un autre endroit. Seul `02`, qui les fait paraître
        une par une au rythme de la voix, appelle avec `montrer=False`."""
        C = self.cercle_trigo(centre=centre, r=r)
        self.add(C.cercle, C.O)
        roue = self.c_roue(C, fs=fs)
        if montrer:
            self.add(roue)
        return C, roue

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Primitiver sin et cos", 48, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("Quatre règles à retenir")
        coeur = self.t("quatre règles à retenir…", 44, ROUGE_ERREUR)
        self.play(FadeIn(coeur.move_to(P(-0.6, 0.9))))
        self.au_mot("ou un quart de tour sur le cercle")
        sous = self.t("…ou un quart de tour", 54, VERT_OK)
        self.play(FadeIn(sous.move_to(P(-0.6, -0.3)), scale=1.2))
        self.au_mot("Je te montre le quart de tour")
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le spiromètre de Nadia", 38)
        self.play(Write(titre), run_time=0.5)

        ax, grad = self.plan_axes((0, 4, 1), (0, 1.1, 0.5), centre=(-3.3, 0.2),
                                  w=5.0, h=2.8, grad_x=[(0, "0"), (4, "fin")])
        self.au_mot("Voici Nadia")
        self.play(Create(ax), FadeIn(grad), run_time=0.7)
        self.au_mot("Elle souffle dans un spiromètre")
        courbe = self.courbe(ax, debit, 0, 4)
        self.play(Create(courbe), run_time=1.0)
        self.au_mot("il mesure le DÉBIT")
        b1 = self.pile([self.t("la courbe : le DÉBIT", 30, BLEU_CALCUL),
                        self.t("(la vitesse de l'air)", 26)], 2.4)
        self.play(FadeIn(b1))

        # ⭐⭐ LE VOLUME EST UNE AIRE, ET ON LE MONTRE EN LE REMPLISSANT. La barre de
        # droite monte exactement comme l'aire grandit : deux images d'une seule
        # grandeur. ⚠️ Aucun nombre n'est affiché — un compteur chiffré serait un
        # nombre que la voix ne dit pas, et l'audit aurait raison de crier.
        tr = ValueTracker(0.001)
        aire = always_redraw(lambda: self.aire_sous(ax, debit, 0, tr.get_value()))
        h_max = float(volume(4.0))
        socle_barre = ax.c2p(4.45, 0)

        def _barre():
            h = 2.6 * float(volume(tr.get_value())) / h_max
            r = Rectangle(width=0.38, height=max(0.02, h), stroke_width=2,
                          stroke_color=VERT_OK, fill_color=VERT_OK, fill_opacity=0.55)
            return r.move_to(socle_barre, aligned_edge=DOWN)

        barre = always_redraw(_barre)
        self.au_mot("c'est le VOLUME")
        b2 = self.sous(self.pile([self.t("ce qu'on lit : le VOLUME", 30, VERT_OK),
                                  self.t("(l'air accumulé)", 26)], 0), b1)
        self.add(aire, barre)
        self.play(FadeIn(b2), run_time=0.4)
        self.au_mot("l'aire sous la courbe du débit")
        self.play(tr.animate.set_value(4.0), run_time=2.2, rate_func=linear)
        self.au_mot("c'est primitiver")
        b3 = self.sous(self.t("débit → volume : PRIMITIVER", 28, ORANGE_RETENUE), b2)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 02 · LA ROUE ────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La roue des quatre", 40)
        self.play(Write(titre), run_time=0.5)
        C, roue = self.poser_roue(montrer=False)

        # ⭐ Les quatre étiquettes se posent UNE PAR UNE, au rythme de la voix, et
        # chacune après un quart de tour : c'est le geste qu'on veut faire entrer.
        self.au_mot("Posons quatre étiquettes sur le cercle")
        b1 = self.pile([self.t("la roue :", 30),
                        self.t("sin · cos · −sin · −cos", 28, VERT_OK)], 2.55)
        self.play(FadeIn(b1))
        for mot, eti in zip(("En 0, sinus", "Un quart de tour plus loin, cosinus",
                             "Encore un quart, moins sinus",
                             "Encore un quart, moins cosinus"), roue):
            self.au_mot(mot)
            self.play(FadeIn(eti, scale=1.5), run_time=0.4)

        # ⭐⭐ LES QUATRE RÈGLES EN UN SEUL GESTE. Une flèche d'un quart de tour part
        # de chaque étiquette et arrive sur la suivante, pendant que la voix énonce
        # la règle correspondante. L'élève ne mémorise pas quatre lignes : il voit
        # une roue tourner.
        self.au_mot("Maintenant regarde")
        fleches = VGroup()
        for i, mot in enumerate(("dériver sinus donne cosinus",
                                 "dériver cosinus donne moins sinus",
                                 "dériver moins sinus donne moins cosinus",
                                 "dériver moins cosinus redonne sinus")):
            self.au_mot(mot)
            fl = self.c_fleche_quart(C, i, color=VERT_OK, sens=1)
            fleches.add(fl)
            self.play(Create(fl), Flash(roue[(i + 1) % 4], color=VERT_OK,
                                        line_length=0.18), run_time=0.55)
        self.au_mot("Dériver, c'est AVANCER d'un quart de tour")
        b2 = self.sous(self.pile([self.t("DÉRIVER =", 28, VERT_OK),
                                  self.t("avancer d'un quart de tour", 26, VERT_OK)],
                                 0), b1)
        self.play(FadeIn(b2))

        # ⭐⭐ ET LE MOINS SE VOIT TOURNER. On recule d'un quart de tour depuis `sin`,
        # dans l'autre sens, en ambre : on tombe sur `−cos`. Le signe n'est plus une
        # chose à retenir, c'est une position sur la roue.
        self.au_mot("Alors primitiver, c'est reculer")
        b3 = self.sous(self.pile([self.t("PRIMITIVER =", 28, ORANGE_RETENUE),
                                  self.t("reculer d'un quart de tour", 26,
                                         ORANGE_RETENUE)], 0), b2)
        self.play(FadeIn(b3))
        # ⛔ LES QUATRE FLÈCHES VERTES S'EN VONT AVANT L'AMBRE. Vu à la planche : les
        # quatre bout à bout forment un ANNEAU complet autour du cercle, et la
        # flèche ambre, qui est l'idée de l'épisode, n'était plus qu'un morceau de
        # plus dans cet anneau. ⭐ « Reculer » n'a de sens que si l'écran est
        # d'abord vidé de ce qui avance.
        self.au_mot("Pars de sinus, recule d'un quart de tour")
        self.play(FadeOut(fleches), run_time=0.3)
        fl = self.c_fleche_quart(C, 0, color=ORANGE_RETENUE, sens=-1)
        self.play(Create(fl), run_time=0.8)
        self.au_mot("tu tombes sur moins cosinus")
        self.play(Flash(roue[3], color=ORANGE_RETENUE, line_length=0.25),
                  roue[3].animate.set_color(JAUNE_TITRE), run_time=0.7)
        self.au_fin("c'est moins cosinus de x")
        b4 = self.sous(self.t("primitive de sin x : −cos x", 28, JAUNE_TITRE), b3)
        self.play(FadeIn(b4))
        self.au_mot("Et on vérifie")
        b5 = self.sous(self.t("vérif : (−cos x)′ = sin x", 26, VERT_OK), b4)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ LE SEUL TITRE DE LA SÉRIE QUI PORTE UN CHIFFRE (28 titres relevés), et
        # il sortait « AUDIT-AVANCE 03-theoreme « 1 » 20,02 s » — la plus grosse avance
        # d'exposition de la série. ⛔ CE N'EST PAS UN DÉFAUT DE SYNCHRONISATION : un
        # titre est posé à la première seconde de son écran par construction, il
        # annonce le sujet, et la voix ne dit « 1 sur a » qu'au tiers du clip. C'est la
        # famille documentée des « nombres qu'on LIT, pas des nombres que la voix
        # énonce » — celle des graduations d'axe, hors audit depuis toujours.
        # ⚠️ Je n'ai PAS touché au texte du titre : décider qu'un titre ne doit pas
        # nommer la conclusion de son écran est une décision d'écriture, donc de
        # Frédéric. L'audit, lui, n'a rien à mesurer ici.
        titre = self.sans_audit(self.titre_ecran("Le 1/a, et d'où il sort", 38))
        self.play(Write(titre), run_time=0.5)

        # ⭐ Le 1/a n'est pas une règle de plus : c'est la RÉPARATION de ce que la
        # dérivation fabrique. On montre donc la dérivation d'abord, et le facteur
        # qu'elle crée, en rouge.
        self.au_mot("Avec un a x plus b, un facteur apparaît")
        d1 = self.t("(sin(ax + b))′ = a cos(ax + b)", 34, VERT_OK)
        self.play(FadeIn(self.gauche(d1, 1.9, xmax=1.6)))
        self.au_mot("on FABRIQUE un a")
        marque = self.t("← dériver FABRIQUE un a", 26, ROUGE_ERREUR)
        self.play(FadeIn(self.gauche(marque, 1.25, xmax=1.6)))
        self.au_mot("il faut diviser par a")
        b1 = self.pile([self.t("dériver fabrique un a,", 27),
                        self.t("donc on DIVISE par a", 29, ORANGE_RETENUE)], 2.5)
        self.play(FadeIn(b1))
        self.au_mot("pour l'effacer d'avance")
        b2 = self.sous(self.t("pour l'effacer d'avance", 26), b1)
        self.play(FadeIn(b2))

        # ⚠️ Le signe « ∫ » n'est pas dans la liste des glyphes vérifiés du socle.
        # Il est utilisé ICI, sur un écran de cours, et CONTRÔLÉ à la planche en
        # plein écran. ⛔ S'il sortait en carré vide, il faudrait l'écrire en toutes
        # lettres partout — et ni le dry run ni l'audit ne le diraient.
        self.au_fin("fois sinus de a x plus b")
        fc = self.t("∫ cos(ax + b) dx = (1/a) sin(ax + b) + C", 30, BLEU_CALCUL)
        self.play(FadeIn(self.gauche(fc, 0.1, xmax=1.6)))
        # ⛔⛔ « fois cosinus de a x plus b » est dit DEUX fois dans ce clip : d'abord
        # pour la DÉRIVÉE (« c'est a fois cosinus de a x plus b »), puis ici pour la
        # primitive. `au_fin` visait la première, 180 caractères en arrière — « RETARD
        # 03-theoreme pos 109 : 14,96 s » — et tout le reste de l'écran partait avec
        # elle : le bloc « le 1/a » sortait 20,02 s avant d'être dit.
        self.au_fin("moins 1 sur a, fois cosinus de a x plus b")
        fs_ = self.t("∫ sin(ax + b) dx = −(1/a) cos(ax + b) + C", 30, BLEU_CALCUL)
        self.play(FadeIn(self.gauche(fs_, -0.8, xmax=1.6)))
        self.au_mot("Le 1 sur a, et le moins")
        b3 = self.sous(self.pile([self.t("deux choses à ne pas", 27, JAUNE_TITRE),
                                  self.t("oublier : le 1/a,", 27, JAUNE_TITRE),
                                  self.t("et le moins du sinus", 27, JAUNE_TITRE)],
                                 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))
        # ⛔⛔ MARGE PORTÉE DE 0,5 À 3,0 — ET C'EST UNE MESURE, PAS UN CONFORT.
        # `temps-de-lecture-trigo.py` sortait ce bloc à **5,04 mots/s**, le pire de la
        # série, au-dessus même du défaut connu de E3 `04b` (5,38 → illisible).
        # 14 mots en 2,81 s : trois lignes qu'on n'a pas le temps de lire.
        # ⚠️ Et il n'y a PAS de repère plus tôt : ce bloc récapitule ce que la voix dit
        # dans sa toute dernière phrase (« Le 1 sur a, et le moins »), donc le poser
        # avant serait une avance. Le seul levier est le TEMPS, et sur un écran le
        # temps est la marge.
        # ⭐ Le chiffre est calculé, pas choisi : 2,31 s accompagnés par la voix + 3,0
        # de marge = 5,31 s pour 14 mots = **2,64 mots/s**, dans la bande des blocs
        # dont on sait qu'ils se lisent (1,11 à 2,40). Une marge de 2,0 donnerait 3,25,
        # encore au-dessus du seuil ; 2,5 donnerait 2,91, trop juste pour un seuil à 3.
        # ⭐ Trois secondes d'image fixe sur le « deux choses à ne pas oublier » d'un
        # écran de cours, c'est exactement le moment où on veut que l'élève s'arrête.
        self.attendre_voix(marge=3.0)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. On repose la ROUE,
        # nue — elle rappelle l'outil sans rien résoudre : la roue donne le SENS
        # (on arrive sur un sinus, sans moins), elle ne dit rien du facteur 1/2,
        # qui est justement ce que les trois cartes départagent.
        C, roue = self.poser_roue(centre=(-4.4, 0.85), r=1.05, fs=24)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        # ⚠️ Les trois cartes portent « (1/2) », que la voix dit « un demi » :
        # marquage légitime (la règle de la série — entiers en chiffres, FRACTIONS
        # en mots). L'audit les avait sorties en AUDIT-ABSENT, ce qui prouve qu'il
        # n'est pas endormi. ⭐ On passe donc des Text, pas des chaînes :
        # `carte_choix` les accepte tels quels, et on peut les marquer.
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [self.lettres(self.t(c[0], 32)) if len(c) == 1 else self.choix2(*c)
             for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "C")
        return cartes, pause, rebours, C, roue

    def reponse_1(self, cartes, pause, rebours, C, roue):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.au_mot("on arrive sur un sinus")
        fl = self.c_fleche_quart(C, 1, color=ORANGE_RETENUE, sens=-1)
        self.play(Create(fl), Flash(roue[0], color=ORANGE_RETENUE,
                                    line_length=0.2), run_time=0.8)
        # ⛔ VU À LA PLANCHE : posées à −1,8 et −2,3, ces deux lignes passaient sous
        # −1,95 et dépassaient x = 5,3 ; le garde-fou Ti-Margo de `col()` les a
        # RÉTRÉCIES en silence. ⭐ Ce qui ne tient pas sous les cartes se met à
        # GAUCHE, où la moitié de l'écran est libre — pas en plus petit.
        self.au_mot("il n'y a pas de moins")
        b1 = self.t("on part de cos, on recule :", 28, VERT_OK)
        self.play(FadeIn(self.gauche(b1, -1.6, xmax=0.6, x0=-6.2)))
        self.au_mot("Et le a vaut 2, donc on divise par 2")
        b2 = self.t("on arrive sur sin, SANS moins", 28, VERT_OK)
        self.play(FadeIn(self.gauche(b2, -2.2, xmax=0.6, x0=-6.2)))
        self.au_fin("c'est-à-dire cosinus de 2 x")
        b3 = self.lettres(self.t("vérif : ((1/2) sin(2x))′ = cos(2x)", 28,
                                 JAUNE_TITRE))
        self.play(FadeIn(self.gauche(b3, -2.8, xmax=0.6, x0=-6.2)))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Un cas complet, vérifié", 38)
        self.play(Write(titre), run_time=0.5)
        C, roue = self.poser_roue(centre=(-3.9, 0.95), r=1.05, fs=24)

        self.au_fin("Soit f de x égale sinus de 3 x plus pi sur 4")
        b1 = self.pile([self.t("f(x) = sin(3x + π/4)", 32, BLEU_CALCUL)], 2.55)
        self.play(FadeIn(b1))
        self.au_mot("On primitive un sinus : il y a un moins")
        fl = self.c_fleche_quart(C, 0, color=ORANGE_RETENUE, sens=-1)
        self.play(Create(fl), Flash(roue[3], color=ORANGE_RETENUE,
                                    line_length=0.2), run_time=0.8)
        b2 = self.sous(self.t("sin → on recule → −cos", 27, ORANGE_RETENUE), b1)
        self.play(FadeIn(b2))
        self.au_mot("Le a vaut 3 : on divise par 3")
        b3 = self.sous(self.t("a = 3, donc on divise par 3", 27), b2)
        self.play(FadeIn(b3))
        self.au_fin("plus une constante")
        rep = self.t("F(x) = −(1/3) cos(3x + π/4) + C", 32, VERT_OK)
        self.play(FadeIn(self.gauche(rep, -1.5, xmax=1.6)))

        # ⭐⭐ ON VÉRIFIE EN DÉRIVANT, À L'ÉCRAN. C'est gratuit, ça sauve une copie,
        # et c'est la seule façon de rendre une primitive CERTAINE plutôt que
        # probable — donc ça se montre, ça ne se recommande pas.
        self.au_mot("Et on vérifie en dérivant")
        v1 = self.t("F′(x) = −(1/3) × (−3 sin(3x + π/4))", 28, JAUNE_TITRE)
        self.play(FadeIn(self.gauche(v1, -2.2, xmax=1.6)))
        self.au_fin("C'est bien f")
        b4 = self.sous(self.pile([self.t("= sin(3x + π/4)", 28, VERT_OK),
                                  self.t("c'est bien f ✓", 28, VERT_OK)], 0), b3)
        self.play(FadeIn(b4))
        # ⛔ MÊME CAUSE, MÊME REMÈDE : 8 mots en 1,68 s = **4,93 mots/s**. Le bloc est
        # la conclusion de la vérification (« = sin(3x + π/4) / c'est bien f ✓ »), et
        # la voix le dit dans sa dernière phrase : aucun repère plus tôt n'est juste.
        # ⭐ 1,18 s accompagnés + 2,0 de marge = 3,18 s pour 8 mots = **2,51 mots/s**.
        self.attendre_voix(marge=2.0)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 44, ORANGE_RETENUE)
        self.play(Write(titre), run_time=0.5)
        C, roue = self.poser_roue(centre=(-3.9, 0.35), r=1.25, fs=26)

        self.au_mot("MULTIPLIENT par a au lieu de diviser")
        b1 = self.pile([self.t("multiplier par a", 30, ROUGE_ERREUR),
                        self.t("au lieu de diviser", 28, ROUGE_ERREUR)], 2.55)
        self.play(FadeIn(b1))
        self.au_mot("si tu dérives ta primitive et que tu trouves un facteur en trop")
        b2 = self.sous(self.t("la dérivée le dit tout de suite", 26), b1)
        self.play(FadeIn(b2))

        # ⭐⭐ LE SECOND PIÈGE SE VOIT TOURNER, ET C'EST TOUT L'INTÉRÊT DE LA ROUE :
        # un quart de tour dans le MAUVAIS sens part de `sin` et arrive sur `cos`.
        # La flèche rouge montre l'erreur au lieu de la décrire.
        self.au_mot("Deuxième piège : le moins")
        faux = self.c_fleche_quart(C, 0, color=ROUGE_ERREUR, sens=1)
        self.play(Create(faux), run_time=0.7)
        self.au_mot("Un quart de tour dans le mauvais sens donne plus cosinus")
        self.play(Create(self.croix(ROUGE_ERREUR, r=0.18)
                         .move_to(self.c_pt(C, PI / 2, 1.34))), run_time=0.5)
        b3 = self.sous(self.t("le mauvais sens donne +cos", 27, ROUGE_ERREUR), b2)
        self.play(FadeIn(b3))
        self.au_fin("pas en sinus")
        b4 = self.sous(self.t("et (cos x)′ = −sin x, pas sin x", 26, ROUGE_ERREUR), b3)
        self.play(FadeIn(b4))
        self.au_mot("Vérifier une primitive en la dérivant, c'est gratuit")
        b5 = self.sous(self.t("vérifier en dérivant : GRATUIT", 27, VERT_OK), b4)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔ La DONNÉE : l'arche de sinus sur [0 ; π], et son aire. ⚠️ Elle ne donne
        # pas la réponse — une aire ne se lit pas en nombre sur un dessin, et c'est
        # précisément la différence entre « voir » et « évaluer aux bornes ». Elle
        # rend en revanche le leurre B (« 0 ») moins tentant, ce qui est honnête :
        # une aire non nulle se voit.
        ax, grad = self.plan_axes((0, PI, PI / 2), (0, 1.15, 0.5),
                                  centre=(-4.5, 1.25), w=3.4, h=2.0,
                                  grad_x=[(0, "0"), (PI, "π")])
        self.add(ax, grad, self.courbe(ax, np.sin, 0, PI),
                 self.aire_sous(ax, np.sin, 0, PI))

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "A")
        return cartes, pause, rebours, ax

    def reponse_2(self, cartes, pause, rebours, ax):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ VU À LA PLANCHE : ces quatre lignes étaient posées dans la COLONNE DE
        # DROITE, à xl = 1,6 — c'est-à-dire exactement sur les trois cartes, qui y
        # sont toujours. Une réponse ne recouvre pas sa question. ⭐ Elles
        # descendent donc dans la moitié GAUCHE, sous l'arche de sinus, qui est
        # libre et qui est d'ailleurs ce qu'elles calculent.
        # ⛔ Une ligne, un repère : chacune porte son nombre, et elle paraît à
        # l'instant où la voix le dit.
        lignes = [("une primitive : −cos x", "est moins cosinus de x"),
                  ("−cos π = 1", "donc moins cosinus de pi vaut 1"),
                  ("−cos 0 = −1", "donc moins cosinus de 0 vaut moins 1"),
                  ("1 − (−1) = 2", "fait 2")]
        y = -0.75
        for texte, mot in lignes:
            self.au_fin(mot)
            b = self.lettres(self.t(texte, 30, VERT_OK if "= 2" in texte else WHITE))
            self.play(FadeIn(self.gauche(b, y, xmax=0.9, x0=-6.2),
                             shift=RIGHT * 0.15), run_time=0.35)
            y -= 0.62
        self.au_mot("L'aire sous une arche de sinus vaut 2")
        self.play(Indicate(self.aire_sous(ax, np.sin, 0, PI, color=JAUNE_TITRE,
                                          opacite=0.35), color=JAUNE_TITRE),
                  run_time=0.8)
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        lignes = [("F définie sur ℝ par F(x) = (1/2) sin(2x)",
                   "F de x égale un demi sinus de 2 x"),
                  ("vérifie F′(x) = cos(2x).", "égale cosinus de 2 x"),
                  ("Donc F est UNE primitive de f sur ℝ.",
                   "est une primitive de f sur l'ensemble des réels")]
        bloc = VGroup(*[self.t(s, 32, larg=10.6) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 0.9))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_mot("On donne la fonction, on la dérive, on conclut")
        r = self.t("on DONNE · on DÉRIVE · on CONCLUT", 30, VERT_OK)
        self.play(FadeIn(r.move_to(P(-0.4, -1.1))))
        self.au_mot("il y en a une infinité, à une constante près")
        r2 = self.t("« UNE » : il y en a une infinité, à une constante près",
                    28, ORANGE_RETENUE, larg=11.0)
        self.play(FadeIn(r2.move_to(P(-0.4, -1.9))))
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        ax, grad = self.plan_axes((0, PI / 2, PI / 4), (-1.15, 1.15, 0.5),
                                  centre=(-4.0, 0.0), w=4.0, h=2.6,
                                  grad_x=[(0, "0"), (PI / 2, "π/2")])
        self.add(ax, grad, self.courbe(ax, lambda x: np.cos(2 * x), 0, PI / 2))
        self.au_fin("Calcule l'intégrale de 0 à pi sur 2 de cosinus de 2 x d x")
        enonce = self.t("∫ de 0 à π/2", 40, BLEU_CALCUL)
        e2 = self.t("de cos(2x) dx", 40, BLEU_CALCUL)
        g = VGroup(enonce, e2).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.lettres(g)
        self.play(FadeIn(self.col(g, 1.7)))
        self.au_mot("regarde le signe de la fonction sur cet intervalle")
        ind = self.col(self.t("regarde le SIGNE", 32, ORANGE_RETENUE), 0.3)
        self.play(FadeIn(ind))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(ind, DOWN, buff=0.5)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        ax, grad = self.plan_axes((0, PI / 2, PI / 4), (-1.15, 1.15, 0.5),
                                  centre=(-3.9, -0.1), w=4.2, h=2.8,
                                  grad_x=[(0, "0"), (PI / 4, "π/4"), (PI / 2, "π/2")])
        courbe = self.courbe(ax, lambda x: np.cos(2 * x), 0, PI / 2)
        self.add(ax, grad, courbe)

        self.au_fin("Une primitive de cosinus de 2 x est un demi sinus de 2 x")
        b1 = self.pile([self.t("F(x) = (1/2) sin(2x)", 30, BLEU_CALCUL)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_fin("Sinus de pi vaut 0, et sinus de 0 vaut 0")
        b2 = self.sous(self.pile([self.t("(1/2) sin π − (1/2) sin 0", 28),
                                  self.t("= 0 − 0", 28)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_mot("Donc l'intégrale vaut 0")
        b3 = self.sous(self.t("l'intégrale vaut 0", 32, VERT_OK), b2)
        self.play(FadeIn(b3))

        # ⭐⭐ ET L'AIRE LE MONTRE : deux lobes exactement symétriques, l'un au-dessus
        # de l'axe, l'autre en dessous. Une intégrale nulle sur un intervalle où la
        # fonction ne l'est pas — c'est contre-intuitif, et c'est pour ça que ça se
        # dessine au lieu de se démontrer.
        self.au_fin("positif de 0 à pi sur 4")
        a1 = self.aire_sous(ax, lambda x: np.cos(2 * x), 0, PI / 4, color=VERT_OK)
        self.play(FadeIn(a1), run_time=0.6)
        self.au_fin("négatif de pi sur 4 à pi sur 2")
        a2 = self.aire_sous(ax, lambda x: np.cos(2 * x), PI / 4, PI / 2,
                            color=ROUGE_ERREUR)
        self.play(FadeIn(a2), run_time=0.6)
        self.au_mot("les 2 lobes sont exactement symétriques")
        b4 = self.sous(self.t("2 lobes symétriques", 28, JAUNE_TITRE), b3)
        self.play(FadeIn(b4))
        self.au_mot("Ils s'annulent")
        self.play(Indicate(a1, color=JAUNE_TITRE), Indicate(a2, color=JAUNE_TITRE),
                  run_time=0.8)
        b5 = self.sous(self.pile([self.t("ils s'annulent :", 27, VERT_OK),
                                  self.t("l'aire nette est nulle", 27, VERT_OK)],
                                 0), b4)
        self.play(FadeIn(b5))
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
            "Sur la roue, dériver avance d'un quart de tour",
            "Primitiver recule : c'est de là que vient le moins",
            "Avec ax + b, on DIVISE par a, car dériver fabrique un a",
            "On vérifie toujours sa primitive en la dérivant",
            "Et une intégrale peut être nulle sans que la fonction le soit",
        ])
        self.page_abonnement()
