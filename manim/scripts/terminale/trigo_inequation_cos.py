# trigo_inequation_cos.py
# EleveAI — Maths Tle spé — paysage « Résoudre cos x ≥ a ou sin x ≥ a sur
# [−π ; π] » (16:9), ceinture VERTE. Micro du coach : trigo_inequation_cos
# (notion fonctions_sinus_cosinus). Épisode 2 sur 4 de la série « FONCTIONS SINUS
# ET COSINUS ». Centre : meteo-climat (liste fermée lib/videos/centres-interet.ts).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et « la réponse n'est plus un angle » ;
#   · 01-situation  : la courbe de température d'Inès, la droite à 26, et la
#                     TRANCHE d'heures — puis le cercle qui prend sa place ;
#   · 02-idee       : cas 1, cos x ≥ 1/2 sur [−π ; π] → UN intervalle, [−π/3 ; π/3],
#                     et l'arc qui s'épaissit à droite de la frontière ;
#   · 03-theoreme   : les trois gestes, et la mise en garde cos / sin ;
#   · 04/04b        : question-pause n° 1 (sin x ≥ 1/2 sur [−π ; π] → réponse B) ;
#   · 05-appliquer  : cas 3, cos x ≤ −√2/2 → l'arc ENJAMBE π : 2 intervalles ;
#   · 06-piege      : un arc coupé s'écrit en 2 morceaux ; et le CROCHET ;
#   · 07/07b        : question-pause n° 2 (sin x ≤ −1/2 sur [−π ; π] → réponse C) ;
#   · 08-rediger    : la copie — on nomme l'arc, jamais « on voit que » ;
#   · 09/09b        : le défi — LA MÊME inéquation que `02`, sur [0 ; 2π] : 2
#                     intervalles au lieu d'un. ⭐⭐ C'est la leçon de l'épisode,
#                     et elle se referme sur son ouverture ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/poste2/trigo_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ L'EXIGENCE DE FRÉDÉRIC : aucune valeur remarquable n'est écrite avant que sa
#   FIGURE soit apparue. Ici le 1/2 vient du triangle équilatéral (`02`), le √2/2 du
#   carré (`05`), et le 1/2 du sinus du triangle COUCHÉ (`04b`). ⛔ Il n'y a pas de
#   tableau de valeurs dans cet épisode.
# ⚠️ Sur un écran de QUESTION, la valeur est marquée sur son axe SANS sa figure :
#   c'est une donnée d'énoncé, pas un enseignement, et la figure vient dans la
#   réponse. C'est exactement ce que fait E1 (`04` et `07`), dont la planche a été
#   regardée et validée.
# ⚠️ Bonne réponse : 04 → B, 07 → C (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
# ⛔ Pas de « ⟺ » non plus : il n'est PAS dans la liste des glyphes vérifiés du socle
#   (« ≠ », « ∞ », « ℝ », « √ », « ⟹ » le sont). `08-rediger` écrit « équivaut à »
#   en mots — un tofu ne se voit ni au dry run ni à l'audit, et la copie d'un élève
#   s'écrit aussi bien en français.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   python -m manim render -ql --disable_caching manim/scripts/terminale/trigo_inequation_cos.py TrigoInequationCos -o e2-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
sys.path.insert(1, str(Path(__file__).resolve().parents[2] / "poste2"))

import numpy as np

from manim import *

from trigo_ecrans import PI, CompteARebours, EcransTrigo, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour les instruments de la série.
# ⛔ Elles ne sont recopiées nulle part.
Q04 = (["sin x ≥ 1/2 sur [−π ; π].", "La solution est :"],
       [("[−π/6 ; π/6]",), ("[π/6 ; 5π/6]",), ("[−π/3 ; π/3]",)],
       {"fs_enonce": 30}, "B")

# ⚠️ La carte A tient sur DEUX lignes (26 caractères) : d'où `largeur = 5.2` et
# `xl = 1.45`. Une carte de 4,1 posée à x = 2,2 n'offre que 2,95 à son texte, et la
# réduction l'aurait écrasée SANS LE DIRE. La donnée de gauche (le cercle) s'arrête
# à x = −2,4 : elle ne touche pas la colonne.
Q07 = (["sin x ≤ −1/2 sur [−π ; π].", "La solution est :"],
       [("[−π ; −5π/6]", "et [−π/6 ; π]"), ("[π/3 ; 2π/3]",),
        ("[−5π/6 ; −π/6]",)],
       {"largeur": 5.2, "xl": 1.45, "fs_enonce": 30}, "C")


def temperature(h):
    """La journée d'Inès à Saint-Denis : minimum 21 °C vers 1 h, maximum 29 °C vers
    13 h. ⭐ Elle dépasse 26 °C de 7,97 h à 18,03 h — c'est la TRANCHE, et c'est
    pourquoi la bande est dessinée de 8 à 18. ⚠️ Recalculé par
    `controler-maths-sinus-cosinus.py` : rien ici n'est arrondi à vue."""
    return 25 + 4 * np.sin(PI * (h - 7) / 12)


class TrigoInequationCos(EcransTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_inequation_cos_marques.json"

    nom_voix = "terminale-trigo-inequation-cos"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Résoudre cos x ≥ a et sin x ≥ a", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("n'est plus un angle")
        coeur = self.t("ce n'est plus un angle", 50, ORANGE_RETENUE).move_to(P(-0.6, 0.8))
        self.play(FadeIn(coeur))
        self.au_mot("c'est un arc de cercle")
        arc = self.t("c'est un ARC", 56, VERT_OK).move_to(P(-0.6, -0.25))
        self.play(FadeIn(arc, scale=1.3))
        self.au_mot("on le lit comme un intervalle")
        sous = self.t("…et un arc se lit comme un intervalle", 34, BLEU_CALCUL)
        self.play(FadeIn(sous.move_to(P(-0.6, -1.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La tranche d'heures d'Inès", 38)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ La graduation des heures est DONNÉE EN TEXTE : « 0 h », « 6 h »… `nombre()`
        # écrirait « 0 », « 6 », et l'élève ne saurait pas que l'axe porte des heures.
        # C'est le premier usage, hors trigonométrie, de la graduation-texte ajoutée au
        # socle après la planche du pilote.
        # ⛔ MESURÉ AU DRY RUN (`BORDS=1`), ET LE DÉFAUT EST DANS LE PLACEMENT, PAS
        # DANS LE SOCLE. Premier jet : `centre=(-3.6, 0)`, `w=5.6`. L'axe vertical
        # part alors de x = −6,40, et `plan_axes` pose l'étiquette « 26° » À SA GAUCHE
        # (buff 0,12) : elle s'étendait jusqu'à x = −7,00, au-delà de la marge de 3 %
        # (−6,68), où un SVG l'aurait coupée sans un mot. ⚠️ L'intervalle des x est
        # (0 ; 24), il ne contient pas 0 : l'étiquette s'ancre donc sur la BORNE de
        # l'axe, qui est son bord gauche — c'est le cas que `plan_axes` a été corrigé
        # pour gérer, et il décale tout vers l'extérieur. 5,0 de large à partir de
        # x = −3,3 ramène l'étiquette à −6,40 au plus.
        ax, grad = self.plan_axes((0, 24, 6), (20, 30, 2), centre=(-3.3, 0.0),
                                  w=5.0, h=3.6,
                                  grad_x=[(0, "0 h"), (6, "6 h"), (12, "12 h"),
                                          (18, "18 h"), (24, "24 h")],
                                  grad_y=[(26, "26°")])
        self.au_mot("Voici Inès")
        self.play(Create(ax), FadeIn(grad), run_time=0.9)
        self.au_mot("monte et redescend")
        courbe = self.courbe(ax, temperature, 0, 24)
        self.play(Create(courbe), run_time=1.1)

        b1 = self.pile([self.t("la question n'est pas", 28),
                        self.t("« à quelle heure ? »", 30, ROUGE_ERREUR)], 2.4)
        self.au_fin("il fait 26 degrés")
        d = self.niveau(ax, 26)
        self.play(Create(d), FadeIn(b1), run_time=0.7)

        self.au_mot("pendant combien de temps")
        # ⭐ La bande est l'objet de l'épisode : une TRANCHE, pas un instant. Elle va
        # de 8 h à 18 h — les deux heures où la courbe franchit 26 °C.
        bande = self.bande(ax, 8, 18, color=VERT_OK, opacite=0.18)
        b2 = self.sous(self.pile([self.t("mais « pendant", 28),
                                  self.t("combien de temps ? »", 30, VERT_OK)], 0), b1)
        self.play(FadeIn(bande), FadeIn(b2), run_time=0.7)

        self.au_mot("Pas un instant, une tranche")
        # ⭐ Le même dessin, sur le cercle : la droite reste une frontière, et la
        # tranche devient un ARC. C'est le pont vers l'écran suivant, et c'est le seul
        # endroit de l'épisode où les deux représentations se touchent.
        C = self.cercle_trigo()
        self.play(FadeOut(VGroup(ax, grad, courbe, d)),
                  ReplacementTransform(bande, C.cercle), run_time=0.9)
        self.play(FadeIn(C.axes), FadeIn(C.reperes), run_time=0.5)
        self.play(Create(self.c_arc_solution(C, -1.0, 1.0)), run_time=0.7)
        self.add(C.reperes)     # ⛔ l'arc épais recouvrait le point I : on le remonte
        fin = self.sous(self.t("une tranche = un ARC", 30, ORANGE_RETENUE), b2)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La droite devient une frontière", 36)
        self.play(Write(titre), run_time=0.5)

        C = self.cercle_trigo()
        self.play(Create(C.cercle), FadeIn(C.axes), FadeIn(C.reperes), run_time=0.8)
        self.au_mot("Cherchons les x de l'intervalle")
        b1 = self.pile([self.t("cos x ≥ 1/2", 36, BLEU_CALCUL),
                        self.t("sur [−π ; π]", 28)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LE GESTE DE LA SÉRIE : le 1/2 n'est pas écrit, il est CONSTRUIT. Le
        # triangle équilatéral paraît d'abord, ses trois côtés valent r, donc le pied
        # de M est au milieu de [OI]. ⛔ E1 l'a déjà montré, et on le remontre : un
        # épisode se regarde seul, et la valeur lue serait une valeur perdue.
        self.au_mot("On commence par l'égalité")
        tri = self.c_equilateral_cos(C)
        self.play(Create(tri.tri), FadeIn(tri.cotes), run_time=0.8)
        self.au_mot("la verticale en un demi")
        self.play(FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "cos"), scale=1.3))
        self.play(FadeOut(tri), run_time=0.3)
        d = self.c_droite_cos(C, 0.5)
        self.play(Create(d), run_time=0.6)
        self.au_fin("en pi sur 3 et moins pi sur 3")
        p1, p2 = self.c_M(C, PI / 3, VERT_OK), self.c_M(C, -PI / 3, VERT_OK)
        self.play(FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.5)
        self.play(FadeIn(self.c_angles(C, [(PI / 3, "π/3"), (-PI / 3, "−π/3")])))

        self.au_fin("Ces 2 angles sont les bords")
        b2 = self.sous(self.t("les 2 bords : ±π/3", 30, JAUNE_TITRE), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("Maintenant, de quel côté ?")
        b3 = self.sous(self.t("de quel côté ?", 30, ORANGE_RETENUE), b2)
        self.play(FadeIn(b3))
        # ⭐ « Une ombre plus à droite » : on le MONTRE avec un M pris dans l'arc, dont
        # le segment bleu dépasse la frontière. Sans ce geste, « plus grand » reste un
        # mot ; avec lui, c'est une longueur qu'on voit.
        self.au_mot("c'est une ombre plus à droite")
        m = self.c_M(C, 0.45)
        self.play(FadeIn(m), FadeIn(self.c_proj_cos(C, 0.45)), run_time=0.6)

        self.au_mot("on garde l'arc à droite de la droite")
        arc = self.c_arc_solution(C, -PI / 3, PI / 3)
        self.play(Create(arc), run_time=0.9)
        self.au_mot("Cet arc passe par le point I")
        self.add(C.reperes)     # ⛔ même correction : I est sous l'arc, on le remonte
        self.play(Flash(C.I, color=VERT_OK, line_length=0.25), run_time=0.6)
        self.au_fin("de moins pi sur 3 à pi sur 3")
        b4 = self.sous(self.t("x ∈ [−π/3 ; π/3]", 32, VERT_OK), b3)
        self.play(FadeIn(b4))
        self.au_mot("Un seul intervalle")
        b5 = self.sous(self.t("un seul intervalle", 28, VERT_OK), b4)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Résoudre, épaissir, lire", 40)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_mot("tient en trois gestes")
        gestes = [("on résout l'égalité :", "elle donne les bords"),
                  ("on épaissit l'arc", "du bon côté"),
                  ("on lit l'intervalle", "sur l'arc")]
        blocs, prec = [], None
        for i, (l1, l2) in enumerate(gestes):
            corps = VGroup(self.t(l1, 27), self.t(l2, 27)).arrange(
                DOWN, aligned_edge=LEFT, buff=0.06)
            g = VGroup(self.pastille(i + 1), corps).arrange(RIGHT, buff=0.24)
            g = self.pile([g], 2.45) if prec is None else self.sous(g, prec, buff=0.26)
            blocs.append(g)
            prec = g

        self.au_mot("on résout l'égalité")
        dv = self.c_droite_cos(C, 0.55)
        self.play(Create(dv), FadeIn(blocs[0]), run_time=0.7)
        self.au_mot("on épaissit l'arc")
        th = np.arccos(0.55)
        self.play(Create(self.c_arc_solution(C, -th, th, color=BLEU_CALCUL)),
                  FadeIn(blocs[1]), run_time=0.9)
        self.au_mot("on lit l'intervalle sur l'arc")
        self.play(FadeIn(blocs[2]))

        # ⭐ La mise en garde est une FIGURE, pas une phrase : l'arc du cosinus entoure
        # le point I, celui du sinus entoure le haut du cercle. Les deux sont montrés
        # l'un après l'autre, au même endroit, pour qu'on voie que ce n'est pas le même.
        self.au_mot("pour le cosinus la frontière est verticale")
        avert = self.sous(self.t("cos : l'arc entoure I", 28, BLEU_CALCUL), blocs[2])
        self.play(FadeIn(avert))
        self.au_mot("Pour le sinus la frontière est horizontale")
        self.play(FadeOut(dv), run_time=0.25)
        dh = self.c_droite_sin(C, 0.55)
        self.play(Create(dh), run_time=0.5)
        self.au_mot("n'est pas centré sur I du tout")
        self.play(Create(self.c_arc_solution(C, th, PI - th)), run_time=0.9)
        a2 = self.sous(self.t("sin : il entoure le HAUT", 28, VERT_OK), avert)
        self.play(FadeIn(a2))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. On pose le cercle et la
        # valeur 1/2 sur l'axe des SINUS — c'est l'énoncé.
        # ⛔ On ne trace NI la droite horizontale, NI l'arc : la droite montrerait que
        # l'arc n'est pas centré sur 0, ce qui éliminerait A et C d'un coup d'œil, sans
        # que l'élève ait rien à savoir.
        C = self.cercle_trigo(centre=(-4.4, 0.15), r=1.45)
        self.add(C.cercle, C.axes, C.reperes)
        self.play(FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "sin")), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "B")
        return cartes, pause, rebours, C

    def reponse_1(self, cartes, pause, rebours, C):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⭐ La figure arrive ICI, dans la réponse : le triangle équilatéral COUCHÉ, qui
        # donne sin(π/6) = 1/2. Le 1/2 était la donnée de l'énoncé ; π/6 est ce qu'il
        # fallait trouver, et il naît de la figure.
        self.au_fin("donne pi sur 6 et 5 pi sur 6")
        tri = self.c_equilateral_sin(C)
        self.play(Create(tri.tri), run_time=0.7)
        dh = self.c_droite_sin(C, 0.5)
        p1, p2 = self.c_M(C, PI / 6, VERT_OK), self.c_M(C, 5 * PI / 6, VERT_OK)
        self.play(Create(dh), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.7)
        self.au_mot("symétriques par l'axe vertical")
        self.play(FadeOut(tri), run_time=0.25)
        self.play(FadeIn(self.c_angles(C, [(PI / 6, "π/6"), (5 * PI / 6, "5π/6")])))
        self.au_mot("c'est une ombre plus haute")
        m = self.c_M(C, PI / 2 - 0.2)
        self.play(FadeIn(m), FadeIn(self.c_proj_sin(C, PI / 2 - 0.2)), run_time=0.6)
        self.au_mot("on garde l'arc au-dessus de l'horizontale")
        self.play(Create(self.c_arc_solution(C, PI / 6, 5 * PI / 6)), run_time=0.9)
        self.au_fin("Il se lit de pi sur 6 à 5 pi sur 6")
        bloc = self.col(self.t("x ∈ [π/6 ; 5π/6]", 34, VERT_OK), -1.55)
        self.play(FadeIn(bloc, scale=1.15))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Un arc qui enjambe le bord", 38)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        # ⭐ La première ligne finit par « −√2/2 », et la voix ne dit « moins racine de
        # 2 sur 2 » qu'à la fin de sa phrase : posée sur « Cosinus de x plus petit »,
        # elle mettait ses deux « 2 » à l'écran 3,36 s avant qu'on les entende.
        # ⚠️ Le carré ci-dessous porte le MÊME repère : les deux paraissent donc coup
        # sur coup, dans l'ordre où la voix les amène (l'énoncé, puis la figure qui
        # explique d'où vient le √2/2). Deux repères à la même position ne reculent pas.
        self.au_fin("moins racine de 2 sur 2")
        b1 = self.pile([self.t("cos x ≤ −√2/2", 34, BLEU_CALCUL),
                        self.t("sur [−π ; π]", 28)], 2.5)
        self.play(FadeIn(b1))
        # ⭐ Le √2/2 vient du CARRÉ : en π/4 les deux ombres sont égales, la diagonale
        # vaut r, donc chaque côté vaut r√2/2. Puis la symétrie donne −√2/2 à gauche.
        self.au_fin("moins racine de 2 sur 2")
        car = self.c_carre(C)
        self.play(Create(car.carre), Create(car.diagonale), run_time=0.8)
        self.play(FadeIn(self.c_valeurs(C, [(0.707, "√2/2")], "cos"), scale=1.2))

        self.au_mot("L'égalité donne 3 pi sur 4")
        self.play(FadeOut(car), run_time=0.25)
        self.play(FadeIn(self.c_valeurs(C, [(-0.707, "−√2/2")], "cos")))
        d = self.c_droite_cos(C, -0.707)
        p1, p2 = self.c_M(C, 3 * PI / 4, VERT_OK), self.c_M(C, -3 * PI / 4, VERT_OK)
        self.play(Create(d), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.7)
        self.au_fin("et moins 3 pi sur 4")
        self.play(FadeIn(self.c_angles(C, [(3 * PI / 4, "3π/4"),
                                           (-3 * PI / 4, "−3π/4")])))

        self.au_mot("c'est une ombre plus à gauche")
        m = self.c_M(C, 2.6)
        self.play(FadeIn(m), FadeIn(self.c_proj_cos(C, 2.6)), run_time=0.6)
        self.au_mot("on garde l'arc à gauche")
        arc = self.c_arc_solution(C, 3 * PI / 4, 5 * PI / 4)
        b2 = self.sous(self.t("l'arc est à GAUCHE", 28, BLEU_CALCUL), b1)
        self.play(Create(arc), FadeIn(b2), run_time=0.9)

        # ⛔⛔ PAS D'ÉTIQUETTE « π = −π » SUR LE CERCLE ICI, ET C'EST UNE MESURE.
        # Premier jet : `c_angles(C, [(PI, "π = −π")])`. Le helper a imprimé `SERRE` —
        # il ne trouvait AUCUNE place libre. Mesuré : à k = 1,26 l'étiquette tombe en
        # x = −5,91, et « −√2/2 », déjà posé sous l'axe des cosinus en x = −4,94, est
        # à 0,97 d'elle — sous le seuil de 1,16 (demi-largeurs + ÉCART). Le cran
        # suivant (k = 1,56) part en x = −6,43, bord gauche à −6,9 : HORS CADRE. Il
        # n'y a tout simplement pas de place à gauche d'un cercle de rayon 1,75.
        # ⭐ Et le helper a eu raison de le dire plutôt que de l'empiler : le point π
        # est déjà JAUNE et il FLASHE, et la colonne le nomme à la ligne suivante
        # (« il passe par π : coupé »). L'information est portée deux fois, sans
        # bouillie. ⛔ Ne pas la remettre : E1 a pu étiqueter π en `07b` seulement
        # parce que son cercle y est réduit (centre −4,4, r 1,45) et que rien n'est
        # posé sur son axe des cosinus.
        self.au_mot("qui est justement le bord de l'intervalle")
        pi_pt = self.c_M(C, PI, JAUNE_TITRE, r=0.10)
        self.play(FadeIn(pi_pt, scale=2.2),
                  Flash(pi_pt, color=JAUNE_TITRE, line_length=0.22), run_time=0.7)
        # ⭐⭐ LE GESTE CENTRAL DE L'ÉCRAN : l'arc unique est REMPLACÉ par deux arcs.
        # Ils occupent exactement la même place — et c'est le point : un seul arc, deux
        # intervalles. Si on les dessinait côte à côte, l'élève croirait à deux arcs.
        self.au_mot("les bornes le coupent en deux")
        a_haut = self.c_arc_solution(C, 3 * PI / 4, PI)
        a_bas = self.c_arc_solution(C, -PI, -3 * PI / 4)
        b3 = self.sous(self.t("il passe par π : coupé", 28, JAUNE_TITRE), b2)
        self.play(FadeOut(arc), Create(a_haut), Create(a_bas), FadeIn(b3), run_time=0.9)

        self.au_fin("de moins pi à moins 3 pi sur 4")
        b4 = self.sous(self.t("[−π ; −3π/4]", 32, VERT_OK), b3)
        self.play(FadeIn(b4))
        self.au_fin("et de 3 pi sur 4 à pi")
        b5 = self.sous(self.t("et [3π/4 ; π]", 32, VERT_OK), b4)
        self.play(FadeIn(b5))
        self.au_mot("Un seul arc, 2 intervalles")
        b6 = self.sous(self.t("un arc, 2 intervalles", 28, ORANGE_RETENUE), b5)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 44, ORANGE_RETENUE)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_mot("Voilà le piège")
        d = self.c_droite_cos(C, -0.707)
        arcs1 = VGroup(self.c_arc_solution(C, 3 * PI / 4, PI),
                       self.c_arc_solution(C, -PI, -3 * PI / 4))
        self.play(Create(d), Create(arcs1), run_time=0.9)
        self.au_fin("s'écrit en 2 morceaux")
        b1 = self.pile([self.t("un arc coupé par le bord", 28, JAUNE_TITRE),
                        self.t("= 2 intervalles", 30, JAUNE_TITRE)], 2.5)
        self.play(FadeIn(b1))
        self.au_mot("ce n'est pas une faute")
        b2 = self.sous(self.t("ce n'est PAS une faute", 28, VERT_OK), b1)
        self.play(FadeIn(b2))

        # ⭐ Le second piège se joue sur UN point : la frontière. Un disque plein dit
        # qu'elle appartient à la solution, un cercle vide qu'elle n'y est pas. C'est
        # la même convention que les fonctions en deux morceaux du socle — un élève
        # qui a vu l'une lit l'autre.
        # ⛔ VU À LA PLANCHE : seule la droite était effacée, les DEUX ARCS du
        # premier piège restaient. Le second exemple dessinait son arc par-dessus, et
        # l'élève voyait presque tout le cercle en vert — c'est-à-dire « tout est
        # solution ». Un exemple qui s'en va emporte TOUT son dessin.
        self.au_mot("et il coûte un point : le crochet")
        self.play(FadeOut(d), FadeOut(arcs1), run_time=0.25)
        d2 = self.c_droite_cos(C, 0.5)
        self.play(Create(d2),
                  Create(self.c_arc_solution(C, -PI / 3, PI / 3)), run_time=0.8)
        self.au_mot("donne un crochet fermé")
        plein = self.c_M(C, PI / 3, VERT_OK, r=0.10)
        b3 = self.sous(self.pile([self.t("cos x ≥ 1/2  →  [ ]", 30, VERT_OK),
                                  self.t("la frontière est DEDANS", 26, VERT_OK)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(plein, scale=2.2), FadeIn(b3), run_time=0.7)
        self.au_mot("donne un crochet ouvert")
        vide = Circle(radius=0.10, color=ROUGE_ERREUR, stroke_width=4).move_to(
            self.c_pt(C, PI / 3))
        b4 = self.sous(self.pile([self.t("cos x > 1/2  →  ] [", 30, ROUGE_ERREUR),
                                  self.t("la frontière est DEHORS", 26, ROUGE_ERREUR)],
                                 0), b3)
        self.lettres(b4)
        self.play(FadeOut(plein), Create(vide), FadeIn(b4), run_time=0.7)
        self.au_mot("avant d'écrire le crochet")
        self.play(FadeIn(self.sous(self.t("on lit le signe D'ABORD", 28, ORANGE_RETENUE),
                                   b4)))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔ Mêmes règles qu'en `04` : la DONNÉE seule. On marque −1/2 sur l'axe des
        # sinus, et on ne trace NI la droite NI l'arc — voir l'arc du bas ne toucher
        # aucune borne donnerait « un seul morceau », c'est-à-dire la réponse.
        # ⚠️ Le cercle s'arrête à x = −2,40 (axe compris) : la colonne commence à 1,45.
        C = self.cercle_trigo(centre=(-4.4, 0.15), r=1.45)
        self.add(C.cercle, C.axes, C.reperes)
        v = self.c_valeurs(C, [(-0.5, "−1/2")], "sin")
        self.lettres(v)
        self.play(FadeIn(v), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v2 for k, v2 in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, C

    def reponse_2(self, cartes, pause, rebours, C):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.au_fin("L'égalité donne moins pi sur 6 et moins 5 pi sur 6")
        dh = self.c_droite_sin(C, -0.5)
        p1, p2 = self.c_M(C, -PI / 6, VERT_OK), self.c_M(C, -5 * PI / 6, VERT_OK)
        self.play(Create(dh), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.7)
        self.play(FadeIn(self.c_angles(C, [(-PI / 6, "−π/6"),
                                           (-5 * PI / 6, "−5π/6")])))
        self.au_mot("c'est une ombre plus basse")
        m = self.c_M(C, -PI / 2 + 0.25)
        self.play(FadeIn(m), FadeIn(self.c_proj_sin(C, -PI / 2 + 0.25)), run_time=0.6)
        self.au_mot("l'arc est sous l'horizontale")
        self.play(Create(self.c_arc_solution(C, -5 * PI / 6, -PI / 6)), run_time=0.9)
        # ⭐ Le cœur de la réponse : l'arc ne touche AUCUNE borne. On le montre en
        # allumant les deux bords de l'intervalle, à droite du cercle, loin de l'arc.
        self.au_mot("ne touche pas les bords de l'intervalle")
        bords = VGroup(self.c_M(C, PI, JAUNE_TITRE, r=0.09))
        self.play(FadeIn(bords, scale=2),
                  Flash(bords[0], color=JAUNE_TITRE, line_length=0.2), run_time=0.6)
        # ⛔⛔ VU À LA PLANCHE : un bloc « [−5π/6 ; −π/6] » était posé sous les
        # cartes — il RECOPIAIT la carte C mot pour mot, et il lui tombait dessus.
        # ⭐ La carte gagnante PORTE DÉJÀ la réponse : la réécrire ne dit rien de
        # plus, et un écran de réponse a mieux à faire que se répéter. Ce qui reste
        # est ce que la carte ne dit pas : pourquoi un seul morceau.
        self.au_mot("un seul morceau")
        self.play(FadeIn(self.col(self.t("un seul morceau : l'arc", 28, VERT_OK), -1.9)))
        self.au_mot("La réponse A refait le découpage")
        self.play(FadeIn(self.col(self.t("ne touche aucune borne", 28, VERT_OK), -2.3)))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les quatre lignes paraissent d'un coup, et
        # leurs nombres sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("cos x ≥ 1/2 équivaut à x ∈ [−π/3 ; π/3].",
                   "de moins pi sur 3 à pi sur 3"),
                  ("On résout l'égalité cos x = 1/2,",
                   "on résout l'égalité"),
                  ("on lit l'arc à droite de la droite,",
                   "on lit l'arc à droite de la droite"),
                  ("puis on écrit l'intervalle.", "on écrit l'intervalle")]
        bloc = VGroup(*[self.t(s, 32, larg=10.6) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 0.8))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_mot("On n'écrit jamais")
        r = self.t("jamais « on voit que » : on NOMME l'arc", 30, VERT_OK)
        self.play(FadeIn(r.move_to(P(-0.4, -1.6))))
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo(centre=(-4.2, -0.15), r=1.4)
        self.add(C.cercle, C.axes, C.reperes)
        self.au_mot("Résous cosinus de x plus grand")
        enonce = self.lettres(self.t("cos x ≥ 1/2", 50, BLEU_CALCUL))
        self.play(FadeIn(self.col(enonce, 1.9)))
        self.play(FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "cos")))
        self.au_mot("la même inéquation que tout à l'heure")
        rappel = self.col(self.t("la MÊME inéquation", 30, ORANGE_RETENUE), 1.0)
        self.play(FadeIn(rappel))
        self.au_mot("sur l'intervalle de 0 à 2 pi")
        q = self.col(self.t("mais sur [0 ; 2π]", 36, JAUNE_TITRE), 0.15)
        self.lettres(q)
        self.play(FadeIn(q, shift=UP * 0.15))
        self.au_mot("seul l'intervalle a changé")
        ind = self.col(self.t("seul l'intervalle a changé", 28, ORANGE_RETENUE), -0.65)
        self.play(FadeIn(ind))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(ind, DOWN, buff=0.45)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_mot("L'arc est le même")
        d = self.c_droite_cos(C, 0.5)
        arc = self.c_arc_solution(C, -PI / 3, PI / 3)
        self.play(Create(d), Create(arc), run_time=0.9)
        self.au_mot("celui qui entoure le point I")
        self.add(C.reperes)     # ⛔ même correction qu'au `02`
        self.play(Flash(C.I, color=VERT_OK, line_length=0.25), run_time=0.5)
        self.au_fin("entre moins pi sur 3 et pi sur 3")
        b1 = self.pile([self.t("le même arc :", 28),
                        self.t("de −π/3 à π/3", 30, VERT_OK)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LA LEÇON DE L'ÉPISODE, ET ELLE SE REFERME SUR SON OUVERTURE. Même
        # inéquation qu'au `02`, même arc — et deux intervalles, parce que le bord de
        # [0 ; 2π] tombe EN 0, c'est-à-dire au milieu de l'arc. ⛔ On ne redessine pas
        # l'arc : on le COUPE, et le point I porte le ciseau.
        self.au_mot("le bord tombe en 0")
        self.play(FadeIn(self.c_angles(C, [(0.0, "0 = 2π")], color=JAUNE_TITRE)))
        self.play(Create(self.croix(JAUNE_TITRE, r=0.16).move_to(self.c_pt(C, 0.0))),
                  run_time=0.5)
        self.au_mot("il coupe cet arc en deux")
        a1 = self.c_arc_solution(C, 0.0, PI / 3)
        a2 = self.c_arc_solution(C, 5 * PI / 3, 2 * PI)
        b2 = self.sous(self.t("le bord tombe EN 0", 28, JAUNE_TITRE), b1)
        self.play(FadeOut(arc), Create(a1), Create(a2), FadeIn(b2), run_time=0.9)

        self.au_fin("se lit de 0 à pi sur 3")
        self.play(FadeIn(self.c_angles(C, [(PI / 3, "π/3")])))
        b3 = self.sous(self.t("[0 ; π/3]", 32, VERT_OK), b2)
        self.play(FadeIn(b3))
        self.au_fin("de 5 pi sur 3 à 2 pi")
        self.play(FadeIn(self.c_angles(C, [(5 * PI / 3, "5π/3")])))
        b4 = self.sous(self.t("et [5π/3 ; 2π]", 32, VERT_OK), b3)
        self.play(FadeIn(b4))
        self.au_mot("c'est l'intervalle qui décide")
        b5 = self.sous(self.t("l'intervalle décide", 28, ORANGE_RETENUE), b4)
        self.play(FadeIn(b5, scale=1.1))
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
            "Trois gestes : l'égalité, l'arc épaissi, l'intervalle",
            "cos : frontière verticale — l'arc entoure le point I",
            "sin : frontière horizontale — l'arc entoure le haut",
            "Un arc coupé par le bord s'écrit en 2 intervalles",
            "Et le crochet suit le signe : fermé pour ≥, ouvert pour >",
        ])
        self.page_abonnement()
