# trigo_equation_cos.py
# EleveAI — Maths Tle spé — paysage « Résoudre cos x = a ou sin x = a sur un
# intervalle » (16:9), ceinture VERTE. Micro du coach : trigo_equation_cos
# (notion fonctions_sinus_cosinus). Épisode 1 sur 4 de la série « FONCTIONS SINUS
# ET COSINUS ». Centre : sport (liste fermée lib/videos/centres-interet.ts, 15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et « ça se regarde » ;
#   · 01-situation  : la roue de Maëva, son réflecteur — qui DEVIENT le point M ;
#   · 02-idee       : cas 1, cos x = 1/2 sur [0 ; 2π] → π/3 et 5π/3, et le
#                     TRIANGLE ÉQUILATÉRAL qui donne le 1/2 ;
#   · 03-theoreme   : les deux symétries, le carré (√2/2) et la BASCULE du
#                     triangle (sin π/6 = 1/2 : le même triangle, couché) ;
#   · 04/04b        : question-pause n° 1 (sin x = √2/2 sur [0 ; π] → réponse A) ;
#   · 05-appliquer  : cas 3, cos x = −√3/2 sur [−π ; π] → ±5π/6 ;
#   · 06-piege      : cos x = 3/2 n'a aucune solution ; et l'INTERVALLE décide ;
#   · 07/07b        : question-pause n° 2 (cos x = −1 sur [0 ; 2π] → réponse B) ;
#   · 08-rediger    : la copie — l'angle de référence, la symétrie, l'intervalle ;
#   · 09/09b        : le défi — sin x = −1/2 sur [−π ; π] → −π/6 et −5π/6 ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/poste2/trigo_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ L'EXIGENCE DE FRÉDÉRIC : aucune valeur remarquable n'est écrite avant que sa
#   FIGURE soit apparue. Le 1/2 vient du triangle équilatéral (02 et 03), le √2/2 du
#   carré (03). ⛔ Il n'y a pas de tableau de valeurs dans cet épisode.
# ⚠️ Bonne réponse : 04 → A, 07 → B (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   python -m manim render -ql --disable_caching manim/scripts/terminale/trigo_equation_cos.py TrigoEquationCos -o e1-ql --media_dir manim/scripts/terminale/media

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
sys.path.insert(1, str(Path(__file__).resolve().parents[2] / "poste2"))

from manim import *

from trigo_ecrans import PI, CompteARebours, EcransTrigo, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/mesure-sinus-cosinus.py`
# et pour `colonne-ne-donne-pas-la-reponse.py`. ⛔ Elles ne sont recopiées nulle part.
# ⚠️ L'énoncé tient sur DEUX lignes : avec trois lignes ET des cartes à deux lignes,
# le bas des cartes tombe sous −2,15 et recouvre Ti-Margo.
Q04 = (["sin x = √2/2 sur [0 ; π].", "Les solutions sont :"],
       [("π/4 et 3π/4",), ("π/4 seulement",), ("π/4 et −π/4",)],
       {"fs_enonce": 30}, "A")

Q07 = (["Sur [0 ; 2π], l'équation", "cos x = −1 a :"],
       [("deux solutions", "opposées"), ("une seule solution",),
        ("aucune solution",)],
       {"largeur": 5.0, "xl": 1.6, "fs_enonce": 30}, "B")


class TrigoEquationCos(EcransTrigo):
    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "trigo_equation_cos_marques.json"

    nom_voix = "terminale-trigo-equation-cos"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Résoudre cos x = a et sin x = a", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        coeur = self.t("ça ne se calcule pas", 56, BLEU_CALCUL).move_to(P(-0.6, 0.7))
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("ça se regarde")
        self.play(FadeIn(coeur))
        self.au_mot("On trace une droite")
        sous = self.t("…ça se regarde, sur le cercle", 38, ORANGE_RETENUE)
        self.play(FadeIn(sous.move_to(P(-0.6, -0.5)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La roue de Maëva")
        self.play(Write(titre), run_time=0.5)

        # La roue : un cercle, quatre rayons, le réflecteur sur l'un d'eux, et le sol.
        # ⭐ Elle est construite AUX MÊMES coordonnées que le cercle trigonométrique de
        # l'écran suivant (centre et rayon du socle) : la transformation de l'un en
        # l'autre est alors un simple échange, et l'élève voit que c'est le même objet.
        C = self.cercle_trigo()
        roue = Circle(radius=C.r, color=GREY_A, stroke_width=6).move_to(P(C.cx, C.cy))
        rayons = VGroup(*[Line(P(C.cx, C.cy), self.c_pt(C, k * PI / 2),
                               color=GREY_B, stroke_width=2) for k in range(4)])
        sol = Line(P(C.cx - C.r - 0.8, C.cy - C.r - 0.12),
                   P(C.cx + C.r + 0.8, C.cy - C.r - 0.12),
                   color=GREY_B, stroke_width=3)
        th = ValueTracker(0.0001)
        refl = always_redraw(lambda: self.c_M(C, th.get_value(), ORANGE_RETENUE, 0.11))
        self.au_mot("Voici Maëva")
        self.play(Create(roue), Create(rayons), Create(sol), run_time=0.9)
        self.au_mot("un réflecteur")
        self.add(refl)
        self.play(FadeIn(refl, scale=2), run_time=0.4)

        self.au_mot("il monte")
        hauteur = always_redraw(lambda: self.c_proj_sin(C, th.get_value())[1])
        self.add(hauteur)
        self.play(th.animate.set_value(PI / 2), run_time=1.0)
        self.au_mot("il redescend")
        self.play(th.animate.set_value(3 * PI / 2), run_time=1.2)
        self.au_mot("il repasse")
        self.play(th.animate.set_value(2 * PI + PI / 2), run_time=1.4)

        self.au_mot("c'est un point qui tourne")
        bloc = self.pile([self.t("le réflecteur monte,", 30),
                          self.t("descend, et repasse", 30),
                          self.t("à la même hauteur", 30, VERT_OK)], 1.3)
        self.play(FadeIn(bloc))
        self.au_mot("le cercle trigonométrique")
        self.play(FadeOut(rayons), FadeOut(sol),
                  ReplacementTransform(roue, C.cercle), run_time=0.8)
        self.play(FadeIn(C.axes), FadeIn(C.reperes), run_time=0.5)
        fin = self.sous(self.t("c'est le même objet", 32, ORANGE_RETENUE), bloc)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le cercle et ses deux ombres", 38)
        self.play(Write(titre), run_time=0.5)

        C = self.cercle_trigo()
        self.play(Create(C.cercle), FadeIn(C.axes), FadeIn(C.reperes), run_time=0.8)

        th = ValueTracker(0.0001)
        M = always_redraw(lambda: self.c_M(C, th.get_value()))
        ray = always_redraw(lambda: self.c_rayon(C, th.get_value()))
        arc = always_redraw(lambda: self.c_arc(C, 0, th.get_value()))
        self.au_mot("Le point M part de I")
        self.add(ray, arc, M)
        self.play(th.animate.set_value(1.15), run_time=1.1)

        pc = always_redraw(lambda: self.c_proj_cos(C, th.get_value()))
        self.au_mot("Son ombre sur l'axe horizontal")
        self.add(pc)
        self.play(FadeIn(pc), run_time=0.4)
        b1 = self.pile([self.t("ombre horizontale :", 28, BLEU_CALCUL),
                        self.t("le cosinus", 30, BLEU_CALCUL)], 2.4)
        self.play(FadeIn(b1))

        ps = always_redraw(lambda: self.c_proj_sin(C, th.get_value()))
        self.au_mot("Son ombre sur l'axe vertical")
        self.add(ps)
        self.play(FadeIn(ps), run_time=0.4)
        b2 = self.sous(self.pile([self.t("ombre verticale :", 28, VERT_OK),
                                  self.t("le sinus", 30, VERT_OK)], 0), b1)
        self.play(FadeIn(b2))

        # ⭐ LE GESTE DE LA SÉRIE : la droite, puis les points, puis LA FIGURE, et
        # seulement ensuite la valeur.
        self.au_fin("le cosinus vaut un demi")
        self.play(FadeOut(ps), FadeOut(pc), FadeOut(ray), FadeOut(arc), FadeOut(M),
                  run_time=0.3)
        d = self.c_droite_cos(C, 0.5)
        self.au_mot("on trace la verticale")
        self.play(Create(d), run_time=0.6)
        self.au_fin("en 2 points")
        p1, p2 = self.c_M(C, PI / 3, VERT_OK), self.c_M(C, -PI / 3, VERT_OK)
        self.play(FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.5)

        self.au_mot("Regarde le triangle")
        tri = self.c_equilateral_cos(C)
        self.play(Create(tri.tri), FadeIn(tri.cotes), run_time=0.9)
        # ⛔ VU PAR L'AUDIT : ancré sur « c'est un triangle équilatéral », ce bloc
        # portait son « 3 » à l'écran 7,67 s après que la voix l'ait dit — la phrase
        # du nombre est 56 caractères plus tôt. Un bloc qui porte un nombre s'ancre
        # sur LE NOMBRE, pas sur la fin de la phrase qui le contient.
        self.au_fin("ses 3 côtés valent 1")
        b3 = self.sous(self.t("3 côtés égaux", 30, ORANGE_RETENUE), b2)
        self.play(FadeIn(b3))
        self.au_mot("Le pied de M est donc au milieu")
        b4 = self.sous(self.t("le pied est au MILIEU", 28, ORANGE_RETENUE), b3)
        self.play(FadeIn(b4))
        # ⛔⛔ « vaut un demi » est dit DEUX fois dans ce clip (« dont le cosinus vaut
        # un demi » au début, « cosinus de pi sur 3 vaut un demi » ici). `au_fin` fait
        # un `find` : il visait la PREMIÈRE, 207 caractères en arrière, et le dry run
        # sortait « RETARD 02-idee pos 220 : 17,69 s ». ⚠️ `au_pos` ne recule pas : le
        # seul effet visible était que le 1/2 paraissait tout de suite.
        self.au_fin("cosinus de pi sur 3 vaut un demi")
        self.play(FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "cos"), scale=1.4))

        self.au_fin("et 5 pi sur 3")
        self.play(FadeOut(tri), run_time=0.3)
        self.play(FadeIn(self.c_angles(C, [(PI / 3, "π/3"), (-PI / 3, "5π/3")])))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Deux symétries, et rien de plus", 38)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_mot("Pour le cosinus, la droite est verticale")
        dv = self.c_droite_cos(C, 0.62)
        a1, a2 = self.c_M(C, 0.9, BLEU_CALCUL), self.c_M(C, -0.9, BLEU_CALCUL)
        self.play(Create(dv), FadeIn(a1, scale=2), FadeIn(a2, scale=2), run_time=0.7)
        b1 = self.pile([self.t("cos : symétrie par", 28, BLEU_CALCUL),
                        self.t("l'axe horizontal", 28, BLEU_CALCUL),
                        self.t("x₀  et  −x₀", 30, BLEU_CALCUL)], 2.5)
        self.play(FadeIn(b1))

        self.au_mot("Pour le sinus, la droite est horizontale")
        self.play(FadeOut(dv), FadeOut(a1), FadeOut(a2), run_time=0.25)
        dh = self.c_droite_sin(C, 0.62)
        s1, s2 = self.c_M(C, 0.67, VERT_OK), self.c_M(C, PI - 0.67, VERT_OK)
        self.play(Create(dh), FadeIn(s1, scale=2), FadeIn(s2, scale=2), run_time=0.7)
        b2 = self.sous(self.pile([self.t("sin : symétrie par", 28, VERT_OK),
                                  self.t("l'axe vertical", 28, VERT_OK),
                                  self.t("x₀  et  π − x₀", 30, VERT_OK)], 0), b1)
        self.play(FadeIn(b2))

        # ⭐ Le carré, puis la bascule du triangle : les deux valeurs remarquables de
        # l'épisode, construites l'une après l'autre.
        self.au_mot("Le carré du cercle")
        self.play(FadeOut(dh), FadeOut(s1), FadeOut(s2), run_time=0.25)
        car = self.c_carre(C)
        self.play(Create(car.carre), Create(car.diagonale), run_time=0.8)
        self.au_fin("égale racine de 2 sur 2")
        self.play(FadeIn(self.c_angles(C, [(PI / 4, "π/4")])),
                  FadeIn(self.c_valeurs(C, [(0.707, "√2/2")], "cos"), scale=1.3))

        self.au_mot("Le même triangle équilatéral")
        self.play(FadeOut(car), run_time=0.3)
        tri = self.c_equilateral_cos(C)
        self.play(Create(tri.tri), FadeIn(tri.cotes), run_time=0.6)
        self.c_basculer(tri, C)
        self.au_fin("sinus de pi sur 6 égale un demi")
        self.play(FadeIn(self.c_angles(C, [(PI / 6, "π/6")])),
                  FadeIn(self.c_valeurs(C, [(0.5, "1/2")], "sin"), scale=1.3))
        self.au_mot("Un seul triangle")
        b3 = self.sous(self.t("un seul triangle,", 30, ORANGE_RETENUE), b2)
        b4 = self.sous(self.t("deux valeurs", 30, ORANGE_RETENUE), b3)
        self.play(FadeIn(b3), FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. Mesuré par
        # `colonne-ne-donne-pas-la-reponse.py`. Ici on pose le cercle et la VALEUR
        # √2/2 sur l'axe des sinus — c'est l'énoncé, rien de plus.
        # ⛔ On ne trace NI la droite horizontale, NI les points d'intersection : la
        # droite montrerait qu'il y a deux points, ce qui éliminerait la carte B
        # (« π/4 seulement ») sans que l'élève ait rien à savoir. C'est exactement le
        # défaut payé sur E1 `07` de la série continuité, où le rappel de la colonne
        # donnait la réponse mot pour mot.
        C = self.cercle_trigo(centre=(-4.4, 0.15), r=1.45)
        self.add(C.cercle, C.axes, C.reperes)
        self.play(FadeIn(self.c_valeurs(C, [(0.707, "√2/2")], "sin")), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, C

    def reponse_1(self, cartes, pause, rebours, C):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        self.au_mot("c'est le carré du cercle")
        car = self.c_carre(C)
        self.play(Create(car.carre), Create(car.diagonale), run_time=0.6)
        self.play(FadeIn(self.c_angles(C, [(PI / 4, "π/4")])))
        self.au_mot("le symétrique par rapport à l'axe vertical")
        self.play(FadeOut(car), run_time=0.25)
        dh = self.c_droite_sin(C, 0.707)
        p1, p2 = self.c_M(C, PI / 4, VERT_OK), self.c_M(C, 3 * PI / 4, VERT_OK)
        self.play(Create(dh), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.7)
        self.au_fin("c'est-à-dire 3 pi sur 4")
        self.play(FadeIn(self.c_angles(C, [(3 * PI / 4, "3π/4")])))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Un cosinus négatif", 40)
        self.play(Write(titre), run_time=0.5)
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_fin("moins racine de 3 sur 2")
        b1 = self.pile([self.t("cos x = −√3/2", 34, BLEU_CALCUL),
                        self.t("sur [−π ; π]", 28)], 2.4)
        self.play(FadeIn(b1))
        self.au_mot("une ombre du côté gauche")
        self.play(FadeIn(self.c_valeurs(C, [(-0.866, "−√3/2")], "cos")))
        d = self.c_droite_cos(C, -0.866)
        self.play(Create(d), run_time=0.6)
        self.au_fin("en 2 points")
        p1, p2 = self.c_M(C, 5 * PI / 6, VERT_OK), self.c_M(C, -5 * PI / 6, VERT_OK)
        self.play(FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.5)
        self.au_fin("est 5 pi sur 6")
        self.play(FadeIn(self.c_angles(C, [(5 * PI / 6, "5π/6")])))
        # ⛔ VU PAR L'AUDIT : posé APRÈS les deux étiquettes, ce bloc mettait « 5 » et
        # « 6 » à l'écran 5,67 s après que la voix les ait dits. Il se pose donc à
        # l'instant de « 5 pi sur 6 », et les étiquettes suivent.
        b2 = self.sous(self.pile([self.t("symétrie par l'axe", 28, BLEU_CALCUL),
                                  self.t("horizontal : ±5π/6", 30, VERT_OK)], 0), b1)
        self.play(FadeIn(b2))
        self.au_fin("est moins 5 pi sur 6")
        self.play(FadeIn(self.c_angles(C, [(-5 * PI / 6, "−5π/6")])))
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

        self.au_fin("égale 3 sur 2")
        b1 = self.pile([self.t("cos x = 3/2", 34, ROUGE_ERREUR)], 2.5)
        self.play(FadeIn(b1))
        self.au_mot("passe au-delà du cercle")
        d = self.c_droite_cos(C, 1.5, color=ROUGE_ERREUR)
        self.play(Create(d), run_time=0.6)
        # ⛔ Ce bloc de deux lignes finit par « −1 ≤ cos x ≤ 1 », et la voix ne dit
        # « entre moins 1 et 1 » qu'une phrase plus loin : posé sur « elle ne le
        # rencontre nulle part », ses deux « 1 » étaient à l'écran 6,53 s avant d'être
        # dits. ⭐ Une ligne qui finit par un nombre se pose à l'instant de CE nombre.
        self.au_fin("entre moins 1 et 1")
        b2 = self.sous(self.pile([self.t("aucune solution :", 28, ROUGE_ERREUR),
                                  self.t("−1 ≤ cos x ≤ 1", 30, ROUGE_ERREUR)], 0), b1)
        self.play(FadeIn(b2))

        self.au_mot("l'intervalle décide")
        self.play(FadeOut(d), run_time=0.25)
        d2 = self.c_droite_cos(C, 0.5)
        p1, p2 = self.c_M(C, PI / 3, VERT_OK), self.c_M(C, -PI / 3, ROUGE_ERREUR)
        self.play(Create(d2), FadeIn(p1, scale=2), FadeIn(p2, scale=2), run_time=0.7)
        # ⭐ L'intervalle [0 ; π] est SURLIGNÉ sur le cercle : c'est la moitié haute,
        # et l'élève voit que le second point n'y est pas. C'est la même lecture que
        # l'épisode suivant fera des inéquations — le fil de la série.
        self.au_fin("sur l'intervalle de 0 à pi")
        # ⛔ Même correction qu'en 05 : ce bloc porte le « 0 » de [0 ; π], et il
        # paraissait 5,33 s après que la voix l'ait dit.
        b3 = self.sous(self.pile([self.t("une seule solution", 28, JAUNE_TITRE),
                                  self.t("sur [0 ; π]", 28, JAUNE_TITRE)], 0), b2)
        self.play(Create(self.c_arc_solution(C, 0, PI, color=JAUNE_TITRE, sw=8)),
                  FadeIn(b3), run_time=0.8)
        self.au_mot("parce que 5 pi sur 3 n'y est pas")
        self.play(Create(self.croix(r=0.20).move_to(self.c_pt(C, -PI / 3))),
                  run_time=0.4)
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔ Mêmes règles qu'en `04` : la DONNÉE seule. On marque −1 sur l'axe des
        # cosinus, et on ne trace PAS la droite — la voir tangente au cercle donnerait
        # « une seule solution » sans aucun raisonnement.
        C = self.cercle_trigo(centre=(-4.4, 0.15), r=1.45)
        self.add(C.cercle, C.axes, C.reperes)
        self.play(FadeIn(self.c_valeurs(C, [(-1.0, "−1")], "cos")), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "B")
        return cartes, pause, rebours, C

    def reponse_2(self, cartes, pause, rebours, C):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        self.au_mot("elle est tangente au cercle")
        d = self.c_droite_cos(C, -1.0)
        self.play(Create(d), run_time=0.6)
        p = self.c_M(C, PI, VERT_OK, r=0.11)
        self.play(FadeIn(p, scale=2.5),
                  Flash(p, color=VERT_OK, line_length=0.22), run_time=0.6)
        self.au_mot("Cet angle, c'est pi")
        eti = self.c_angles(C, [(PI, "π")])
        self.play(FadeIn(eti))
        # ⛔ PREMIER JET : deux étiquettes posées au MÊME point du cercle, « π » puis
        # « = −π ». `c_angles` a refusé — il cherchait une place libre, n'en trouvait
        # aucune dans le cadre, et l'a dit (SERRE). Il avait raison : deux textes au
        # même endroit, c'est la bouillie qu'il existe pour empêcher.
        # ⭐ Ce qu'il fallait écrire : UNE étiquette qui DEVIENT l'autre. C'est aussi
        # mieux pédagogiquement — l'élève voit π se réécrire en « π = −π », au lieu de
        # voir deux noms apparaître côte à côte.
        self.au_fin("le même point du cercle que pi")
        self.play(ReplacementTransform(eti, self.c_angles(C, [(PI, "π = −π")])),
                  run_time=0.6)
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les trois lignes paraissent d'un coup, et
        # leurs nombres sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("cos(π/3) = 1/2", "Cosinus de pi sur 3 vaut un demi"),
                  ("cos est symétrique par l'axe horizontal,",
                   "symétrique par rapport à l'axe horizontal"),
                  ("donc x = π/3 ou x = −π/3, modulo 2π.",
                   "moins pi sur 3, modulo 2 pi"),
                  ("Dans [0 ; 2π] : x = π/3 ou x = 5π/3.",
                   "c'est-à-dire 5 pi sur 3")]
        bloc = VGroup(*[self.t(s, 32, larg=10.6) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 0.8))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_mot("On nomme l'angle de référence")
        r = self.t("l'ANGLE de référence, la SYMÉTRIE, l'INTERVALLE", 30, VERT_OK)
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
        self.au_fin("égale moins un demi")
        # ⚠️ L'écran écrit « −1/2 », la voix dit « moins un demi » : c'est la règle de
        # la série (les entiers en chiffres, les FRACTIONS en mots), donc l'audit ne
        # peut rien y reconnaître et le marquage est ici légitime. Il l'avait sorti en
        # AUDIT-ABSENT, et c'est la preuve qu'il est bien armé.
        enonce = self.lettres(self.t("sin x = −1/2", 52, BLEU_CALCUL))
        self.play(FadeIn(self.col(enonce, 1.9)))
        self.play(FadeIn(self.c_valeurs(C, [(-0.5, "−1/2")], "sin")))
        self.au_mot("sur l'intervalle de moins pi à pi")
        q = self.col(self.t("sur [−π ; π]", 34), 0.9)
        self.play(FadeIn(q, shift=UP * 0.15))
        self.au_mot("une ombre sous l'axe horizontal")
        ind = self.col(self.t("une ombre SOUS l'axe", 30, ORANGE_RETENUE), -0.1)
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
        C = self.cercle_trigo()
        self.add(C.cercle, C.axes, C.reperes)

        self.au_fin("est moins pi sur 6")
        d = self.c_droite_sin(C, -0.5)
        p1 = self.c_M(C, -PI / 6, VERT_OK)
        self.play(Create(d), FadeIn(p1, scale=2), run_time=0.7)
        self.play(FadeIn(self.c_angles(C, [(-PI / 6, "−π/6")])))
        b1 = self.pile([self.t("sin(π/6) = 1/2", 30, VERT_OK),
                        self.t("donc −π/6", 30, VERT_OK)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("c'est-à-dire 7 pi sur 6")
        p2 = self.c_M(C, -5 * PI / 6, VERT_OK)
        self.play(FadeIn(p2, scale=2), run_time=0.4)
        b2 = self.sous(self.t("π − (−π/6) = 7π/6", 30), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_mot("On retire 2 pi")
        b3 = self.sous(self.t("7π/6 − 2π = −5π/6", 30, JAUNE_TITRE), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.play(FadeIn(self.c_angles(C, [(-5 * PI / 6, "−5π/6")])))
        self.au_fin("moins pi sur 6 et moins 5 pi sur 6")
        b4 = self.sous(self.t("−π/6  et  −5π/6", 36, VERT_OK), b3)
        self.lettres(b4)
        self.play(FadeIn(b4, scale=1.2))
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
            "L'ombre horizontale est le cosinus, la verticale le sinus",
            "Une équation, c'est une droite qui coupe le cercle",
            "cos : symétrie par l'axe horizontal — x₀ et −x₀",
            "sin : symétrie par l'axe vertical — x₀ et π − x₀",
            "Et l'intervalle décide à la fin de ce qu'on garde",
        ])
        self.page_abonnement()
