# symetrie_defi.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, SYMÉTRIE S6 : DÉFIS DE SYMÉTRIE (micro sym_defi), AVEC VOIX.
# Paysage 16:9, CEINTURE BLEUE. Short jumeau : 6e-symetrie-defi-short (le carré collé à l'axe, « 2 fois 8 »).
# Décor et métier : Mila, MAÇONNE (le muret le long de l'axe d'un jardin ; jardinières, dalle, banc).
# Q1 A (10 m), Q2 B (16 m²). Piège : le côté collé à l'axe ne compte pas dans le périmètre du grand rectangle.
# Voix : manim/voix/6e-symetrie-defi.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:defi
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/symetrie_defi.py SymetrieDefi6e
# HD (par la file) : bash <notes>/symetrie-paysage-hd.sh defi SymetrieDefi6e 06
# Sortie : manim/sorties/6e/maths/symetrie/06-defi/eleveai-maths-6e-symetrie-defi.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F403

DALLE_C = "#a8a29e"   # la dalle (pierre)
M = 0.75              # 1 m de dalle = 0,75 unité


def dalle(x0, y0, w, h, img=False):
    """Une dalle de pierre (rectangle) de coin bas-gauche (x0, y0), joints dessinés ; cadre bleu, ou orange
    pour l'image."""
    col = IMG_C if img else FIG_C
    r = Rectangle(width=w, height=h, fill_color=DALLE_C, fill_opacity=0.55, stroke_color=col, stroke_width=6) \
        .move_to(P(x0 + w / 2, y0 + h / 2))
    j = VGroup(*[Line(P(x0, y0 + h * k / 3), P(x0 + w, y0 + h * k / 3), stroke_color="#57534e", stroke_width=2)
                 for k in (1, 2)])
    return VGroup(r, j)


def muret(x, y0, y1):
    """Le muret, vu de dessus : une bande de briques le long de l'axe."""
    g = VGroup(Rectangle(width=0.32, height=y1 - y0, fill_color="#b45309", fill_opacity=0.9, stroke_color="#7c2d12",
                         stroke_width=3).move_to(P(x, (y0 + y1) / 2)))
    n = int((y1 - y0) / 0.3)
    for k in range(1, n):
        g.add(Line(P(x - 0.16, y0 + k * 0.3), P(x + 0.16, y0 + k * 0.3), stroke_color="#7c2d12", stroke_width=2))
    return g


def fond(acc):
    """Accolade dont la mesure passe sur l'axe : un fond noir sous la mesure, pour que l'axe ne la coupe pas
    (aperçu du 03/12 : « 4 |m », et « 10 m » + « d » qui se lisait « 10 dm »)."""
    return VGroup(BackgroundRectangle(acc[1], color=BLACK, fill_opacity=1, buff=0.06), acc)


class SymetrieDefi6e(PaysageSymetrie6e):
    nom_voix = "6e-symetrie-defi"
    fichier_marques = "symetrie_defi_marques.json"
    ceinture = "bleue"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis de symétrie", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Défis")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        xa = 3.6
        ax = axe_v(xa, -1.4, 1.9, nom="d")
        d1 = dalle(xa - 1.2, -0.8, 1.2, 1.8)
        d2 = dalle(xa, -0.8, 1.2, 1.8, True)
        self.play(FadeIn(ax), FadeIn(d1), run_time=0.4)
        q = self.bloc(["Distances,", "figures collées à l'axe,", "et périmètres."], 36)
        q.move_to(P(0, 0.2)).align_to(P(-6.2, 0), LEFT)
        for m in q:
            m.set_color(EGAL_C)
        for i, mot in ((0, "Distances"), (1, "figures collées"), (2, "et périmètres")):
            self.au_mot(mot)
            anims = [FadeIn(q[i], shift=UP * 0.2)]
            if i == 1:
                anims.append(TransformFromCopy(d1, d2))
            self.play(*anims, run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Mila, maçonne ──────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        mi = mila(1.3).move_to(P(-5.3, -0.4))
        self.au_mot("Voici Mila")
        nom = self.t("Mila", 40, BLEU_CALCUL).next_to(mi, UP, buff=0.35)
        self.play(FadeIn(mi, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est maçonne")
        met = self.t("maçonne", 30, BLEU_CALCUL).next_to(mi, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        xa = 1.6
        jard = RoundedRectangle(width=8.0, height=6.0, corner_radius=0.3, fill_color="#14532d", fill_opacity=0.55,
                                stroke_color="#22c55e", stroke_width=3).move_to(P(xa, -0.2))
        self.au_mot("Elle construit un muret")
        self.play(FadeIn(jard), run_time=0.4)
        mu = muret(xa, -3.0, 2.6)
        self.play(Create(mu), run_time=0.8)
        self.au_mot("l'axe d'un jardin")
        ax = axe_v(xa, -3.1, 2.7, nom="d", sw=4)
        self.play(Create(ax), run_time=0.5)
        self.au_mot("De chaque côté")
        objs = [jardiniere(P(xa - 2.4, 1.5)), jardiniere(P(xa - 1.4, -1.9)), banc(P(xa - 3.2, -0.6))]
        ims = [o.copy().move_to(refl_x(o.get_center(), xa)) for o in objs]
        self.play(LaggedStart(*[FadeIn(o, scale=0.7) for o in objs], lag_ratio=0.2), run_time=0.6)
        self.au_mot("tout doit être symétrique")
        self.play(*[TransformFromCopy(o, i) for o, i in zip(objs, ims)], run_time=0.8)
        self.attendre_voix()

    # ── 02 : la distance ────────────────────────────────────────────────────
    def ecran_distance(self):
        self.ecran("02-distance")
        xa, y = -2.6, 0.2
        u = 1.0   # 1 m = 1 unité
        ax = axe_v(xa, -3.0, 3.0, nom="d")
        self.add(ax)
        j1 = jardiniere(P(xa - 2 * u, y), 1.2)
        xl = 1.2
        self.au_mot("Une jardinière est à 2 mètres")
        l1 = self.bloc(["Une jardinière", "à 2 m de l'axe."], 40, FIG_C)
        self.col(l1, 2.3, xl)
        self.play(FadeIn(j1, scale=0.7), FadeIn(l1[0], shift=UP * 0.1), run_time=0.4)
        self.au_mot("2 mètres de l'axe")
        g1 = accolade(P(xa - 2 * u, y - 0.45), P(xa, y - 0.45), "2 m", DOWN, 32, EGAL_C, buff=0.2)
        h1 = DashedLine(P(xa - 2 * u, y), P(xa, y), color=EGAL_C, stroke_width=3, dash_length=0.08)
        self.play(FadeIn(g1), Create(h1), FadeIn(l1[1], shift=UP * 0.1), run_time=0.4)
        self.bring_to_front(j1)
        self.au_mot("Sa symétrique est à 2 mètres")
        j2 = jardiniere(P(xa + 2 * u, y), 1.2)
        h2 = DashedLine(P(xa, y), P(xa + 2 * u, y), color=EGAL_C, stroke_width=3, dash_length=0.08)
        g2 = accolade(P(xa, y - 0.45), P(xa + 2 * u, y - 0.45), "2 m", DOWN, 32, EGAL_C, buff=0.2)
        l2 = self.bloc(["Sa symétrique : 2 m,", "de l'autre côté."], 40, IMG_C)
        self.col(l2, 0.85, xl)
        self.play(TransformFromCopy(j1, j2), Create(h2), run_time=0.5)
        self.bring_to_front(j2)   # les tirets passaient sur la jardinière de droite (HD du 03/12)
        self.au_mot("2 mètres, de l'autre côté")
        self.play(FadeIn(g2), FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("Entre les deux")
        l3 = self.ligne([("2 + 2", BLEU_D), ("= 4 m", VERT_OK)], 46, buff=0.3)
        self.col(l3, -0.75, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 mètres")
        g4 = fond(accolade(P(xa - 2 * u, y + 0.45), P(xa + 2 * u, y + 0.45), "4 m", UP, 36, VERT_OK, buff=0.2))
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(g4), run_time=0.4)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 03 : une dalle collée à l'axe ───────────────────────────────────────
    XA, Y0 = -2.4, -1.4

    def fig_dalles(self, y1=2.8):
        xa, y0 = self.XA, self.Y0
        ax = axe_v(xa, -3.1, y1, nom="d")
        d1 = dalle(xa - 2 * M, y0, 2 * M, 3 * M)
        d2 = dalle(xa, y0, 2 * M, 3 * M, True)
        return xa, y0, ax, d1, d2

    def cote3(self, xa, y0):
        return accolade(P(xa - 2 * M, y0), P(xa - 2 * M, y0 + 3 * M), "3 m", LEFT, 32, EGAL_C, buff=0.2)

    def cote2(self, xa, y0):
        return accolade(P(xa - 2 * M, y0), P(xa, y0), "2 m", DOWN, 32, EGAL_C, buff=0.2)

    def ecran_colle(self):
        self.ecran("03-colle")
        xa, y0, ax, d1, d2 = self.fig_dalles()
        self.add(ax)
        xl = 0.9
        self.au_mot("Mila pose une dalle")
        l1 = self.t("Une dalle", 40, FIG_C)
        self.col(l1, 2.4, xl)
        self.play(FadeIn(d1, shift=RIGHT * 0.3), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("de 3 mètres sur 2 mètres")
        g3 = self.cote3(xa, y0)
        l1b = self.ligne([("de 3 m", FIG_C), ("sur 2 m,", FIG_C)], 40)
        self.col(l1b, 1.7, xl)
        self.play(FadeIn(g3), FadeIn(l1b[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("sur 2 mètres")
        g2 = self.cote2(xa, y0)
        self.play(FadeIn(g2), FadeIn(l1b[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec son côté de 3 mètres contre l'axe")
        cote = Line(P(xa, y0), P(xa, y0 + 3 * M), stroke_color=VERT_OK, stroke_width=12)
        l2 = self.bloc(["le côté de 3 m", "contre l'axe."], 40, VERT_OK)
        self.col(l2, 0.4, xl)
        self.play(Create(cote), FadeIn(l2, shift=UP * 0.1), run_time=0.45)
        self.au_mot("Avec son image")
        self.play(FadeOut(cote), TransformFromCopy(d1, d2), run_time=0.7)
        self.au_mot("un grand rectangle")
        grand = Rectangle(width=4 * M, height=3 * M, stroke_color=VERT_OK, stroke_width=8).move_to(
            P(xa, y0 + 1.5 * M))
        l3 = self.t("Un grand rectangle", 40, VERT_OK)
        self.col(l3, -0.95, xl)
        l3b = self.ligne([("de 3 m", VERT_OK), ("sur 4 m.", VERT_OK)], 40)
        self.col(l3b, -1.6, xl)   # même interligne que les autres lignes
        self.play(Create(grand), FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        self.au_mot("de 3 mètres sur 4")
        self.play(FadeIn(l3b[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 mètres", 1)
        g4 = fond(accolade(P(xa - 2 * M, y0 + 3 * M), P(xa + 2 * M, y0 + 3 * M), "4 m", UP, 34, VERT_OK, buff=0.2))
        self.play(FadeIn(g4), FadeIn(l3b[1], shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 04 : le côté sur l'axe ──────────────────────────────────────────────
    def ecran_sur_axe(self):
        self.ecran("04-sur-axe")
        xa, y0, ax, d1, d2 = self.fig_dalles()
        self.add(ax, d1, d2)
        xl = 0.9
        self.au_mot("Le côté collé à l'axe")
        cote = Line(P(xa, y0), P(xa, y0 + 3 * M), stroke_color=VERT_OK, stroke_width=14)
        l1 = self.bloc(["Le côté collé à l'axe", "ne bouge pas :"], 40, VERT_OK)
        self.col(l1, 1.6, xl)
        self.play(Create(cote), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("il est commun")
        l2 = self.bloc(["il est commun à la dalle", "et à son image."], 40, WHITE)
        self.col(l2, 0.0, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(d1[0], color=FIG_C, scale_factor=1.04),
                  Indicate(d2[0], color=IMG_C, scale_factor=1.04), run_time=0.7)
        self.play(Indicate(cote, color=VERT_OK, scale_factor=1.08), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        xa = -3.4
        # s'arrête au-dessus du texte de réponse ; « d » en bas (en haut, il collait à « 10 m ») (aperçus du 03/12)
        ax = axe_v(xa, 0.45, 2.25, nom="d", haut=False)
        u = 0.5   # 1 m = 0,5 unité
        y = 1.6
        b1 = banc(P(xa - 5 * u, y), 0.9)
        g5 = hors_audit(accolade(P(xa - 5 * u, y - 0.6), P(xa, y - 0.6), "5 m", DOWN, 28, EGAL_C, buff=0.15))
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(P(xa + 5 * u, y))

        def h0(sc):
            sc.play(FadeIn(ax), FadeIn(b1), FadeIn(g5), FadeIn(qm), run_time=0.4)

        def apres(sc):
            b2 = banc(P(xa + 5 * u, y), 0.9)
            g10 = hors_audit(fond(accolade(P(xa - 5 * u, y + 0.65), P(xa + 5 * u, y + 0.65), "10 m", UP, 30,
                                           VERT_OK, buff=0.15)))
            sc.play(FadeOut(qm), TransformFromCopy(b1, b2), run_time=0.5)
            sc.play(FadeIn(g10), run_time=0.35)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un banc est à 5 m de l'axe.", "Quelle distance le sépare", "de son symétrique ?"],
                             [self.choixn(["10 m"], 30), self.choixn(["5 m"], 30), self.choixn(["2,5 m"], 30)], 0,
                             ["Le symétrique est à 5 m", "de l'autre côté :", "5 + 5 = 10 m."],
                             -0.2, mot_q="Un banc est", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (le périmètre du grand rectangle) ─────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        xa, y0, ax, d1, d2 = self.fig_dalles(2.2)   # l'axe s'arrête sous le titre
        self.add(ax, d1, d2)
        xl = 0.9
        self.au_mot("Le périmètre du grand rectangle")
        tour = Rectangle(width=4 * M, height=3 * M, stroke_color=VERT_OK, stroke_width=9).move_to(P(xa, y0 + 1.5 * M))
        l1 = self.bloc(["Le périmètre du grand", "rectangle n'est pas", "2 fois celui de la dalle."], 36, WHITE)
        self.col(l1, 1.9, xl)
        self.play(Create(tour), FadeIn(l1[0], shift=UP * 0.1), run_time=0.6)
        self.au_mot("n'est pas 2 fois")
        r1 = Rectangle(width=2 * M, height=3 * M, stroke_color=FAUX_S, stroke_width=6).move_to(
            P(xa - M, y0 + 1.5 * M)).shift(LEFT * 0.08)
        r2 = r1.copy().shift(RIGHT * (2 * M + 0.16))
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(l1[2], shift=UP * 0.1), Create(r1), Create(r2), run_time=0.6)
        self.au_mot("Le côté collé à l'axe est à l'intérieur")
        cote = Line(P(xa, y0), P(xa, y0 + 3 * M), stroke_color=JAUNE_TITRE, stroke_width=14)
        l2 = self.bloc(["Le côté collé à l'axe", "est à l'intérieur :"], 36, JAUNE_TITRE)
        self.col(l2, 0.0, xl)
        self.play(FadeOut(r1), FadeOut(r2), Create(cote), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.au_mot("on ne le compte pas")
        l3 = self.t("on ne le compte pas !", 40, ROUGE_ERREUR)
        self.col(l3, -1.25, xl)
        x = croix_rouge(P(xa, y0 + 1.5 * M), 0.35, 9)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(x), run_time=0.45)
        self.play(Indicate(tour, color=VERT_OK, scale_factor=1.04), run_time=0.5)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        xa = -3.4
        ax = axe_v(xa, 0.2, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        a = 0.45   # 1 m = 0,45 unité ; le carré fait 4 m de côté
        x0, y0 = xa - 0.6 - 4 * a, 0.2
        car = VGroup(Square(side_length=4 * a, fill_color=FIG_C, fill_opacity=0.35, stroke_color=FIG_C,
                            stroke_width=5).move_to(P(x0 + 2 * a, y0 + 2 * a)),
                     quadrillage(x0, y0, 4, 4, a, "#93c5fd", 1))
        ar = hors_audit(Text("16 m²", font_size=30, color=WHITE, weight=BOLD)).move_to(car[0]).set_stroke(
            BLACK, 4, background=True)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(refl_x(car.get_center(), xa))

        def h0(sc):
            sc.play(FadeIn(ax), FadeIn(car), FadeIn(ar), FadeIn(qm), run_time=0.4)

        def apres(sc):
            im = car.copy().move_to(refl_x(car.get_center(), xa))
            im[0].set_color(IMG_C).set_fill(IMG_C, 0.35)
            im[1].set_color("#fdba74")
            a2 = ar.copy().move_to(im[0])
            sc.play(FadeOut(qm), TransformFromCopy(car, im), run_time=0.55)
            sc.play(FadeIn(a2), run_time=0.3)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un carré a une aire de 16 m².", "Quelle est l'aire", "de son symétrique ?"],
                             [self.choixn(["32 m²"], 30), self.choixn(["16 m²"], 30), self.choixn(["8 m²"], 30)], 1,
                             ["La symétrie conserve", "les aires : 16 m²."],
                             -0.2, mot_q="Un carré a une aire", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (périmètre du grand rectangle) ─────────────────────────
    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        xa, y0, ax, d1, d2 = self.fig_dalles(2.4)
        self.add(ax)
        xl = 1.2
        self.au_mot("La dalle de 3 mètres sur 2 mètres")
        l1 = self.ligne([("La dalle de 3 m", FIG_C), ("sur 2 m", FIG_C)], 38)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(d1), FadeIn(self.cote3(xa, y0)), FadeIn(l1[0], shift=UP * 0.1), run_time=0.4)
        self.au_mot("sur 2 mètres")
        self.play(FadeIn(self.cote2(xa, y0)), FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("et son image")
        l2 = self.bloc(["et son image forment", "un grand rectangle."], 38, IMG_C)
        self.col(l2, 1.05, xl)
        self.play(TransformFromCopy(d1, d2), FadeIn(l2, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Quel est son périmètre")
        q = self.t("Quel est son périmètre ?", 42, JAUNE_TITRE)
        self.col(q, -0.25, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        xa, y0, ax, d1, d2 = self.fig_dalles(2.4)
        ax = axe_v(xa, y0 - 0.08, 2.4, nom="d")   # s'arrête sous la dalle : il passait sous « 4 m » (HD du 03/12)
        self.add(ax, d1, d2, self.cote3(xa, y0))
        xl = 1.0
        self.au_mot("Le grand rectangle mesure 3 mètres sur 4 mètres")
        tour = Rectangle(width=4 * M, height=3 * M, stroke_color=VERT_OK, stroke_width=9).move_to(P(xa, y0 + 1.5 * M))
        l1 = self.bloc(["Le grand rectangle :", "3 m sur 4 m."], 38, VERT_OK)
        self.col(l1, 2.0, xl)   # plus loin du titre « Correction » (aperçu 03/12 : ils se touchaient)
        self.play(Create(tour), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("sur 4 mètres")
        g4 = fond(accolade(P(xa - 2 * M, y0), P(xa + 2 * M, y0), "4 m", DOWN, 32, VERT_OK, buff=0.2))
        self.play(FadeIn(g4), FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("3 plus 4")
        l2 = self.ligne([("3 + 4", BLEU_D), ("= 7", WHITE)], 40, buff=0.22)
        self.col(l2, 0.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2 fois 7")
        l3 = self.ligne([("2 × 7", BLEU_D), ("= 14 m", VERT_OK)], 44, buff=0.22)
        self.col(l3, -0.05, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("14 mètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(tour, color=VERT_OK, scale_factor=1.04), run_time=0.45)
        self.insister(l3[1], 1.12, 0.25)
        self.au_mot("Pas 2 fois 10")
        l4 = self.ligne([("Pas", FAUX_S), ("2 ×", FAUX_S), ("10", FAUX_S), ("= 20 m", FAUX_S)], 36, buff=0.22)
        self.col(l4, -1.1, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("10, 20")
        self.play(FadeIn(l4[2], shift=UP * 0.1), run_time=0.25)
        self.au_mot("20 mètres")
        self.play(FadeIn(l4[3], shift=UP * 0.1), run_time=0.3)
        self.au_mot("le côté commun ne compte pas")
        cote = Line(P(xa, y0), P(xa, y0 + 3 * M), stroke_color=JAUNE_TITRE, stroke_width=12)
        l5 = self.bloc(["le côté commun", "ne compte pas."], 36, JAUNE_TITRE)
        self.col(l5, -2.15, xl)
        self.play(Create(cote), FadeIn(l5, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, a2 = P(-1.4, 1.2), P(1.4, 1.2)
        fig = VGroup(Line(P(0, -1.9), P(0, 1.9), stroke_color=AXE_C, stroke_width=6),
                     perp_pointillee(a, a2), point(a, "A", UP, 28, FIG_C), point(a2, "A'", UP, 28, IMG_C),
                     VGroup(codage_seg(a, P(0, 1.2), 2, EGAL_C), codage_seg(P(0, 1.2), a2, 2, EGAL_C)),
                     dalle(-0.9, -1.6, 0.9, 1.6), dalle(0, -1.6, 0.9, 1.6, True),
                     Rectangle(width=1.8, height=1.6, stroke_color=VERT_OK, stroke_width=6).move_to(P(0, -0.8)))
        lignes = self.finale_gauche(fig, textes=[
            ("Un point et son symétrique : même distance", "à l'axe ; leur écart est le double."),
            ("Une figure collée à l'axe forme,", "avec son image, une grande figure."),
            ("Longueurs, angles et aires", "sont conservés.")],
            fs=29, xl=-2.3)
        self.add(fig)
        self.au_mot("Un point et son symétrique")
        self.montrer_ligne(lignes[0], Indicate(fig[4], scale_factor=1.5))
        self.au_mot("Une figure collée à l'axe")
        self.montrer_ligne(lignes[1], Indicate(fig[7], color=VERT_OK, scale_factor=1.1))
        self.au_mot("Longueurs, angles et aires")
        self.montrer_ligne(lignes[2], Indicate(VGroup(fig[5], fig[6]), scale_factor=1.1))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_distance()
        self.ecran_colle()
        self.ecran_sur_axe()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
