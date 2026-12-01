# cercle_proportionnel.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, CERCLE C4 : LE TOUR EST PROPORTIONNEL AU DIAMÈTRE
# (micro cercle_proportionnel), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-cercle-proportionnel-short
# (Ti Margo et sa roue de trottinette : 10 cm de plus au diamètre ≠ 10 cm de plus au tour).
# Décor et métier : Sami, MÉCANICIEN, et ses roues qu'on fait rouler : le tour se déroule en segment.
# Q1 C (diamètre doublé : tour doublé), Q2 A (60 = 3 × 20 : 3 fois le tour).
# Voix : manim/voix/6e-cercle-proportionnel.json (validée le 30/11) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:proportionnel
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/cercle_proportionnel.py CercleProportionnel6e --media_dir manim/scripts/6e/media-cercle-04
# python -m manim render -qh --disable_caching manim/scripts/6e/cercle_proportionnel.py CercleProportionnel6e -o eleveai-maths-6e-cercle-proportionnel --media_dir manim/scripts/6e/media-cercle-04
# Sortie : manim/sorties/6e/maths/cercle/04-proportionnel/eleveai-maths-6e-cercle-proportionnel.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F403

TOUR_C = "#fbbf24"   # le tour déroulé (le mètre ruban)


def pt(c, r, a):
    return np.array(c) + r * np.array([np.cos(a), np.sin(a), 0])


def rouler(scene, r, x0, y, run_time=1.4, rayons=8, garder=True, couleur=TOUR_C):
    """Une roue de rayon r posée sur la ligne y (en x0) fait UN tour vers la droite :
    le tour se déroule derrière elle en un segment de longueur 2πr."""
    L = TAU * r
    v = ValueTracker(0)
    rl = always_redraw(lambda: roue(r, P(x0 + v.get_value() * L, y + r), rayons).rotate(-v.get_value() * TAU))
    trace = always_redraw(lambda: Line(P(x0, y), P(x0 + max(0.001, v.get_value() * L), y), color=couleur,
                                       stroke_width=9))
    scene.add(trace, rl)
    scene.play(v.animate.set_value(1), run_time=run_time, rate_func=linear)
    rl.clear_updaters()
    trace.clear_updaters()
    return rl, trace


class CercleProportionnel6e(PaysageCercle6e):
    nom_voix = "6e-cercle-proportionnel"
    fichier_marques = "cercle_proportionnel_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le tour et le diamètre", self.identite, self.ceinture, y_ech=-2.45)
        hors_audit(titre)
        self.au_mot("Le tour d'un disque")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        q = hors_audit(self.bloc(["Le tour d'un disque", "est proportionnel", "à son diamètre."], 38))
        q.move_to(P(0, 0.6)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(q[0], shift=UP * 0.2), run_time=0.3)
        self.au_mot("est proportionnel")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.3)
        self.au_mot("à son diamètre")
        c1, c2 = P(2.0, 0.6), P(4.3, 0.6)
        p, g = bord(c1, 0.6, BORD_C, 6), bord(c2, 1.2, BORD_C, 7)
        d1 = seg(c1 + LEFT * 0.6, c1 + RIGHT * 0.6, DIAM_C, 5)
        d2 = seg(c2 + LEFT * 1.2, c2 + RIGHT * 1.2, DIAM_C, 6)
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(p), Create(d1), run_time=0.5)
        self.au_mot("Double le diamètre")
        l2 = hors_audit(self.t("Double le diamètre :", 34, DIAM_C)).move_to(P(0, -0.85)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(l2, shift=UP * 0.2), TransformFromCopy(d1, d2), run_time=0.5)
        self.au_mot("le tour double")
        l3 = hors_audit(self.t("le tour double.", 34, BORD_C)).next_to(l2, RIGHT, buff=0.25)
        aligner_base(VGroup(l2, l3))
        self.play(FadeIn(l3, shift=UP * 0.2), TransformFromCopy(p, g), run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Sami, mécanicien ───────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        sm = sami(1.2).move_to(P(4.4, 0.45))
        self.au_mot("Voici Sami")
        nom = self.t("Sami", 40, BLEU_CALCUL).next_to(sm, UP, buff=0.35)
        self.play(FadeIn(sm, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est mécanicien")
        met = self.t("mécanicien", 30, BLEU_CALCUL).next_to(sm, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("Il répare des vélos")
        c = P(-3.0, -0.1)
        rv = roue(1.6, c, 12)
        l1 = self.ligne([("Des vélos,", WHITE), ("des trottinettes…", WHITE)], 36).move_to(P(-3.0, 3.1))
        self.play(FadeIn(rv, scale=0.8), FadeIn(l1[0], shift=DOWN * 0.1), run_time=0.45)
        self.au_mot("et des trottinettes")
        rt = roue(0.55, P(0.25, -1.2), 6, jante="#f472b6")
        self.play(FadeIn(l1[1], shift=DOWN * 0.1), FadeIn(rt, scale=0.6), run_time=0.4)
        self.au_mot("Il mesure le tour de chaque roue")
        l2 = self.t("Le tour de la roue ?", 38, TOUR_C).next_to(rv, DOWN, buff=0.3)
        ruban = Arc(radius=1.62, start_angle=PI / 2, angle=-TAU, arc_center=c, color=TOUR_C, stroke_width=10)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec un mètre ruban")
        boite = RoundedRectangle(width=0.5, height=0.36, corner_radius=0.06, fill_color="#eab308", fill_opacity=1,
                                 stroke_color="#713f12", stroke_width=3).move_to(c + UP * 1.85)
        self.play(FadeIn(boite, scale=1.4), Create(ruban), run_time=1.1)
        self.attendre_voix()

    # ── 02 : deux roues, deux tours ─────────────────────────────────────────
    K = 0.045   # 1 cm = 0,045 unité : diamètre 20 cm = 0,9

    def ecran_mesures(self):
        self.ecran("02-mesures")
        K, x0, xl = self.K, -6.5, 0.6
        r1, r2 = 10 * K, 20 * K
        y1, y2 = 1.15, -1.75
        self.au_mot("Une roue de 20 centimètres")
        l1 = VGroup(self.t("Une roue de 20 cm", 34), self.t("de diamètre :", 34, DIAM_C)).arrange(
            RIGHT, buff=0.2)
        l1.arrange(DOWN, aligned_edge=LEFT, buff=0.1) if l1.width > 6.0 else None
        self.col(l1, 2.75, xl)
        w1 = roue(r1, P(x0 + r1, y1 + r1), 8)
        d1 = seg(P(x0, y1 + r1), P(x0 + 2 * r1, y1 + r1), DIAM_C, 5)
        e1 = etiquette("20 cm", w1, UP, 26, DIAM_C)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(w1, scale=0.6), Create(d1), FadeIn(e1), run_time=0.35)
        self.au_mot("de diamètre")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.25)
        self.play(FadeOut(d1), FadeOut(e1), run_time=0.15)
        self.remove(w1)
        rl1, tr1 = rouler(self, r1, x0, y1, run_time=0.8)
        self.au_mot("62,8 centimètres")
        l2 = self.t("son tour ≈ 62,8 cm.", 34, TOUR_C)
        self.col(l2, 1.85, xl)
        b1 = Brace(tr1, DOWN, color=TOUR_C)
        e62 = self.t("62,8 cm", 28, TOUR_C).next_to(b1, DOWN, buff=0.08)
        self.play(FadeIn(l2, shift=UP * 0.1), GrowFromCenter(b1), FadeIn(e62), run_time=0.35)
        self.au_mot("Une roue de 40 centimètres")
        l3 = self.t("Une roue de 40 cm :", 34, WHITE)
        self.col(l3, 0.95, xl)
        w2 = roue(r2, P(x0 + r2, y2 + r2), 10)
        d2 = seg(P(x0, y2 + r2), P(x0 + 2 * r2, y2 + r2), DIAM_C, 6)
        e2 = etiquette("40 cm", w2, UP, 26, DIAM_C)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(w2, scale=0.6), Create(d2), FadeIn(e2), run_time=0.45)
        self.play(FadeOut(d2), FadeOut(e2), run_time=0.15)
        self.remove(w2)
        rl2, tr2 = rouler(self, r2, x0, y2, run_time=0.8)
        self.au_mot("125,6 centimètres")
        l4 = self.t("≈ 125,6 cm.", 34, TOUR_C)
        self.col(l4, 0.3, xl)
        b2 = Brace(tr2, DOWN, color=TOUR_C)
        e125 = self.t("125,6 cm", 28, TOUR_C).next_to(b2, DOWN, buff=0.08)
        self.play(FadeIn(l4, shift=UP * 0.1), GrowFromCenter(b2), FadeIn(e125), run_time=0.35)
        self.au_mot("Le diamètre a doublé")
        l5 = hors_audit(self.t("Le diamètre a doublé,", 36, DIAM_C))
        self.col(l5, -0.75, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.3)
        self.au_mot("le tour aussi")
        l6 = hors_audit(self.t("le tour aussi !", 40, TOUR_C))
        self.col(l6, -1.55, xl)
        c1 = tr1.copy().set_color(TOUR_C)
        c2 = tr1.copy().set_color("#fde68a").next_to(c1, RIGHT, buff=0)
        g = VGroup(c1, c2).move_to(tr2.get_center() + UP * 0.22)
        self.play(FadeIn(l6, shift=UP * 0.1), TransformFromCopy(tr1, c1), run_time=0.4)
        self.play(TransformFromCopy(tr1, c2), run_time=0.4)
        self.attendre_voix()

    # ── 03 : le tableau de proportionnalité ─────────────────────────────────
    def ecran_tableau(self):
        self.ecran("03-tableau")
        self.au_mot("Dans un tableau")
        tit = self.t("Dans un tableau :", 44, JAUNE_TITRE).move_to(P(0, 2.9))
        ys = [1.4, 0.2]
        g = VGroup()
        # (01/12, relecture HD) 1re colonne élargie (-4.4 au lieu de -3.6) et en-têtes en 32 :
        # « Diamètre (cm) » touchait les deux traits de sa case
        cadre = VGroup(*[Line(P(-4.4, y), P(6.6, y), color="#64748b", stroke_width=3) for y in (2.0, 0.8, -0.4)],
                       *[Line(P(x, 2.0), P(x, -0.4), color="#64748b", stroke_width=3) for x in (-4.4, -0.1, 2.1, 4.35, 6.6)])
        h1 = hors_audit(self.t("Diamètre (cm)", 32, DIAM_C)).move_to(P(-2.25, ys[0]))
        h2 = hors_audit(self.t("Tour (cm)", 32, TOUR_C)).move_to(P(-2.25, ys[1]))
        self.play(Write(tit), Create(cadre), FadeIn(h1), FadeIn(h2), run_time=0.4)
        cases = [("diamètre 20", "20", 1, 0, DIAM_C), ("tour 62,8", "62,8", 1, 1, TOUR_C),
                 ("Diamètre 40", "40", 2, 0, DIAM_C), ("tour 125,6", "125,6", 2, 1, TOUR_C),
                 ("Diamètre 60", "60", 3, 0, DIAM_C), ("tour 188,4", "188,4", 3, 1, TOUR_C)]
        for mot, s, i, j, c in cases:
            self.au_mot(mot)
            m = self.t(s, 40, c)
            m.move_to(P([0, 1.0, 3.225, 5.475][i], ys[j]))
            g.add(m)
            self.play(FadeIn(m, scale=1.3), run_time=0.3)
        # trois roues sous le tableau, de diamètres 20, 40 et 60
        K = 0.03
        rs = VGroup(*[roue(d * K / 2, P(x, -1.42), 8) for d, x in ((20, 1.0), (40, 3.225), (60, 5.2))])   # la roue de 60 touchait Ti-Margo
        self.play(LaggedStart(*[FadeIn(r, scale=0.6) for r in rs], lag_ratio=0.3), run_time=0.6)
        self.au_mot("C'est un tableau de proportionnalité")
        l = self.bloc(["C'est un tableau", "de proportionnalité."], 38, VERT_OK)
        l.move_to(P(-3.6, -1.6)).align_to(P(-6.3, 0), LEFT)
        self.play(FadeIn(l, shift=UP * 0.1), Indicate(cadre, color=VERT_OK, scale_factor=1.0), run_time=0.6)
        self.attendre_voix()

    # ── 04 : le coefficient, π ──────────────────────────────────────────────
    def ecran_coefficient(self):
        self.ecran("04-coefficient")
        xl, K = 0.45, 0.06
        r = 10 * K   # diamètre 20 cm = 1,2
        x0, y = -6.5, 1.3
        self.au_mot("Divise le tour par le diamètre")
        l1 = self.ligne([("Tour", TOUR_C), ("÷", WHITE), ("diamètre :", DIAM_C)], 38)
        self.col(l1, 2.55, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.25)
        rl, tr = rouler(self, r, x0, y, run_time=0.4)
        self.au_mot("62,8 divisé par 20")
        l2 = self.ligne([("62,8 ÷ 20", WHITE), ("≈ 3,14", JAUNE_TITRE)], 40)
        self.col(l2, 1.7, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        # le diamètre reporté trois fois sous le tour : il en reste un petit bout
        d = 2 * r
        ds = VGroup(*[Line(P(x0 + k * d, y - 0.45), P(x0 + (k + 1) * d, y - 0.45), color=DIAM_C, stroke_width=9)
                      for k in range(3)])
        for m in ds:
            m.add(Line(m.get_start() + UP * 0.12, m.get_start() + DOWN * 0.12, color=WHITE, stroke_width=3))
        reste = Line(P(x0 + 3 * d, y - 0.45), P(x0 + TAU * r, y - 0.45), color=DEHORS_C, stroke_width=9)
        self.au_mot("environ 3,14")
        self.play(FadeIn(l2[1], shift=UP * 0.1), LaggedStart(*[GrowFromEdge(m, LEFT) for m in ds], lag_ratio=0.5),
                  run_time=0.9)
        self.play(GrowFromEdge(reste, LEFT), run_time=0.3)
        self.au_mot("Pour toutes les roues")
        l3 = self.t("Pour toutes les roues,", 36)
        self.col(l3, 0.8, xl)
        r2 = 0.42
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        rl2, tr2 = rouler(self, r2, x0, -1.0, run_time=0.8, couleur="#fde68a")
        self.au_mot("on trouve le même nombre")
        l4 = self.t("le même nombre :", 36)
        self.col(l4, 0.1, xl)
        d2 = 2 * r2
        ds2 = VGroup(*[Line(P(x0 + k * d2, -1.45), P(x0 + (k + 1) * d2, -1.45), color=DIAM_C, stroke_width=8)
                       for k in range(3)])
        reste2 = Line(P(x0 + 3 * d2, -1.45), P(x0 + TAU * r2, -1.45), color=DEHORS_C, stroke_width=8)
        self.play(FadeIn(l4, shift=UP * 0.1), LaggedStart(*[GrowFromEdge(m, LEFT) for m in ds2], lag_ratio=0.4),
                  run_time=0.7)
        self.play(GrowFromEdge(reste2, LEFT), run_time=0.25)
        self.au_mot("un peu plus de 3")
        l5 = self.t("un peu plus de 3.", 36, DEHORS_C)
        self.col(l5, -0.6, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), Indicate(reste, color=DEHORS_C), Indicate(reste2, color=DEHORS_C),
                  run_time=0.5)
        self.au_mot("Ce nombre s'appelle pi")
        l6 = self.t("Ce nombre s'appelle", 36, JAUNE_TITRE)
        self.col(l6, -1.45, xl)
        pi = hors_audit(Text("π", font_size=100, color=JAUNE_TITRE)).next_to(l6, DOWN, buff=0.05).align_to(l6, LEFT).shift(RIGHT * 1.6)
        self.play(FadeIn(l6, shift=UP * 0.1), run_time=0.3)
        self.play(GrowFromCenter(pi), run_time=0.4)
        self.insister(pi, 1.3, 0.3)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c1, c2 = P(-5.3, 1.3), P(-2.6, 1.3)
        p = bord(c1, 0.6, BORD_C, 6)
        d1 = seg(c1 + LEFT * 0.6, c1 + RIGHT * 0.6, DIAM_C, 5)
        g = bord(c2, 1.2, BORD_C, 7)
        d2 = seg(c2 + LEFT * 1.2, c2 + RIGHT * 1.2, DIAM_C, 6)
        q2 = hors_audit(Text("?", font_size=60, color=JAUNE_TITRE, weight=BOLD)).move_to(c2 + UP * 0.55)

        def h0(sc):
            sc.play(Create(p), Create(d1), run_time=0.35)
            sc.play(TransformFromCopy(d1, d2), FadeIn(q2), run_time=0.4)

        def apres(sc):
            sc.play(FadeOut(q2), TransformFromCopy(p, g), run_time=0.6)
            sc.play(Indicate(g, color=BORD_C, scale_factor=1.05), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Le diamètre d'un disque double.", "Que devient son tour ?"],
                             [self.choix("il augmente de 2"), self.choix("il ne change pas"), self.choix("il double")], 2,
                             ["Proportionnel :", "diamètre × 2, tour × 2."],
                             -0.25, couper={1: ("diamètre × 2, tour ×", "2.")}, mot_q="Le diamètre",
                             hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (+ 10 cm au diamètre ≠ + 10 cm au tour) ───────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        K, x0, xl = 0.05, -6.5, 0.3
        d1, d2 = 20 * K, 30 * K
        y1, y2 = 0.9, -1.6
        t1 = Line(P(x0, y1), P(x0 + PI * d1, y1), color=TOUR_C, stroke_width=9)
        t2 = Line(P(x0, y2), P(x0 + PI * d2, y2), color=TOUR_C, stroke_width=9)
        w1 = roue(d1 / 2, P(x0 + PI * d1 + d1 / 2, y1 + d1 / 2), 8)
        w2 = roue(d2 / 2, P(x0 + PI * d2 + d2 / 2, y2 + d2 / 2), 10)
        self.add(t1, w1)
        self.au_mot("Si on ajoute 10 centimètres au diamètre")
        l1 = self.ligne([("Si on ajoute 10 cm", DIAM_C), ("au diamètre,", DIAM_C)], 36)
        self.col(l1, 2.15, xl)
        dd = seg(w2.get_left(), w2.get_right(), DIAM_C, 5)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(w2, scale=0.7), Create(dd), run_time=0.5)
        self.au_mot("on n'ajoute pas 10 centimètres")
        l2 = self.ligne([("on n'ajoute pas 10 cm", DEHORS_C), ("au tour !", DEHORS_C)], 36)
        self.col(l2, 1.35, xl)
        faux = Line(P(x0 + PI * d1, y1 + 0.35), P(x0 + PI * d1 + 10 * K, y1 + 0.35), color=DEHORS_C, stroke_width=9)
        x = Cross(stroke_color=DEHORS_C, stroke_width=6).scale(0.2).next_to(faux, UP, buff=0.1)
        self.play(FadeIn(l2, shift=UP * 0.1), GrowFromEdge(faux, LEFT), FadeIn(x), Create(t2), run_time=0.4)
        self.au_mot("On ajoute environ")
        l3 = self.ligne([("On ajoute environ", VERT_OK), ("31,4 cm :", VERT_OK)], 36)
        self.col(l3, 0.35, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("31,4 centimètres")
        ajout = Line(P(x0 + PI * d1, y2 - 0.3), P(x0 + PI * d2, y2 - 0.3), color=VERT_OK, stroke_width=9)
        rep = DashedLine(P(x0 + PI * d1, y1), P(x0 + PI * d1, y2 - 0.3), dash_length=0.1, color=WHITE, stroke_width=3)
        e31 = self.t("31,4 cm", 28, VERT_OK).next_to(ajout, DOWN, buff=0.12)
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(rep), GrowFromEdge(ajout, LEFT), FadeIn(e31), run_time=0.25)
        self.au_mot("3,14 fois plus")
        l4 = self.ligne([("3,14", JAUNE_TITRE), ("fois plus.", JAUNE_TITRE)], 44)
        self.col(l4, -0.55, xl + 0.3)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.insister(l4, 1.15, 0.25)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        K = 0.035
        rp, rg = 10 * K, 30 * K
        wp = roue(rp, P(-5.6, 0.9), 8)
        wg = roue(rg, P(-2.8, 0.9), 12)
        ep = etiquette("20 cm", wp, UP, 26, DIAM_C)
        eg = etiquette("60 cm", wg, UP, 26, DIAM_C)
        dp = seg(wp.get_left(), wp.get_right(), DIAM_C, 4)
        dg = seg(wg.get_left(), wg.get_right(), DIAM_C, 5)
        y = 3.3
        tp = Line(P(-6.3, y), P(-6.3 + PI * 2 * rp, y), color=TOUR_C, stroke_width=8)
        tg = VGroup(*[Line(P(-6.3 + k * PI * 2 * rp, y - 0.35), P(-6.3 + (k + 1) * PI * 2 * rp, y - 0.35),
                           color=TOUR_C if k % 2 == 0 else "#fde68a", stroke_width=8) for k in range(3)])

        def h1(sc):
            sc.play(FadeIn(wp, scale=0.6), Create(dp), FadeIn(ep), run_time=0.35)

        def h2(sc):
            sc.play(FadeIn(wg, scale=0.6), Create(dg), FadeIn(eg), run_time=0.35)

        def apres(sc):
            sc.play(Create(tp), run_time=0.35)
            sc.play(LaggedStart(*[GrowFromEdge(m, LEFT) for m in tg], lag_ratio=0.6), run_time=0.9)

        self.question_cercle("07-question", "07b-reponse",
                             ["Une petite roue a un", "diamètre de 20 cm,", "une grande roue de 60 cm.",
                              "Le tour de la grande vaut…"],
                             [self.choix("3 fois le tour de la petite"), self.choix("40 cm de plus"),
                              self.choix("2 fois le tour de la petite")], 0,
                             ["c'est 3 fois 20.", "Le diamètre est multiplié par 3 :", "le tour aussi."],
                             -0.15, couper={0: ("c'est 3", "fois 20."), 1: ("Le diamètre est multiplié", "par 3 :")}, mot_q="Une petite roue",
                             hooks={1: h1, 2: h2}, autres_r=apres)

    # ── 08 : le défi ────────────────────────────────────────────────────────
    KD = 0.17   # 1 cm = 0,17 unité : diamètre 2 cm = 0,34 ; tour 6,28 cm = 1,07

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        K, xl, x0 = self.KD, 0.45, -6.0
        r = K
        w = roue(r, P(x0 + r, 1.6), 6)
        d = seg(w.get_left(), w.get_right(), DIAM_C, 4)
        self.au_mot("Une roue de 2 centimètres")
        l1 = self.ligne([("Une roue de 2 cm", WHITE), ("de diamètre", DIAM_C)], 36)
        self.col(l1, 2.25, xl)
        e2 = etiquette("2 cm", w, UP, 26, DIAM_C)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(w, scale=0.5), Create(d), FadeIn(e2), run_time=0.45)
        self.au_mot("de diamètre")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("a un tour de 6,28")
        l2 = self.t("a un tour de 6,28 cm.", 36, TOUR_C)
        self.col(l2, 1.55, xl)
        t1 = Line(P(x0, 0.85), P(x0 + 6.28 * K, 0.85), color=TOUR_C, stroke_width=9)
        e6 = self.t("6,28 cm", 26, TOUR_C).next_to(t1, DOWN, buff=0.12)
        self.play(FadeIn(l2, shift=UP * 0.1), GrowFromEdge(t1, LEFT), FadeIn(e6), run_time=0.45)
        self.au_mot("Quel diamètre donne")
        l3 = self.t("Quel diamètre donne", 36, JAUNE_TITRE)
        self.col(l3, 0.6, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("un tour de 18,84")
        l4 = self.t("un tour de 18,84 cm ?", 36, JAUNE_TITRE)
        self.col(l4, -0.1, xl)
        t2 = Line(P(x0, -0.9), P(x0 + 18.84 * K, -0.9), color=TOUR_C, stroke_width=9)
        e18 = self.t("18,84 cm", 26, TOUR_C).next_to(t2, DOWN, buff=0.12)
        wq = bord(P(x0 + 1.0, -2.0 + 0.0), 0.5, BORD_C, 5).set_stroke(opacity=0.0)
        qd = hors_audit(Text("diamètre ?", font_size=30, color=DIAM_C)).move_to(P(x0 + 1.6, -0.35))
        self.play(FadeIn(l4, shift=UP * 0.1), GrowFromEdge(t2, LEFT), FadeIn(e18), FadeIn(qd), run_time=0.5)
        self.add(wq)
        self.pause_defi(y=-2.2)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        K, xl, x0 = self.KD, 0.45, -6.0
        t1 = Line(P(x0, 1.7), P(x0 + 6.28 * K, 1.7), color=TOUR_C, stroke_width=9)
        e6 = self.t("6,28 cm", 26, TOUR_C).next_to(t1, UP, buff=0.12)
        t2 = Line(P(x0, 0.6), P(x0 + 18.84 * K, 0.6), color=TOUR_C, stroke_width=9)
        e18 = self.t("18,84 cm", 26, TOUR_C).next_to(t2, UP, buff=0.12)
        self.add(t1, t2)
        self.au_mot("18,84, c'est")
        l1 = self.ligne([("18,84,", TOUR_C), ("c'est 3 × 6,28.", TOUR_C)], 36)
        self.col(l1, 2.3, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(e18), run_time=0.3)
        self.au_mot("3 fois 6,28")
        cps = VGroup(*[Line(P(x0 + k * 6.28 * K, 0.25), P(x0 + (k + 1) * 6.28 * K, 0.25),
                            color=TOUR_C if k % 2 == 0 else "#fde68a", stroke_width=9) for k in range(3)])
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(e6), run_time=0.3)
        self.play(LaggedStart(*[TransformFromCopy(t1, m) for m in cps], lag_ratio=0.5), run_time=0.5)
        self.au_mot("Le tour est multiplié par 3")
        l2 = self.ligne([("Le tour est multiplié", TOUR_C), ("par 3 :", TOUR_C)], 34)
        self.col(l2, 1.5, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.25)
        self.au_mot("le diamètre aussi")
        l3 = self.t("le diamètre aussi.", 36, DIAM_C)
        self.col(l3, 0.8, xl)
        w1 = roue(K, P(x0 + K, -1.0), 6)
        w3 = roue(3 * K, P(x0 + 2.0, -1.4), 8)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(w1, scale=0.5), run_time=0.25)
        self.au_mot("2 fois 3")
        l4 = self.ligne([("2 ×", JAUNE_TITRE), ("3", JAUNE_TITRE), ("= 6 cm.", JAUNE_TITRE)], 48, 0.3)
        self.col(l4, -0.2, xl + 0.3)
        e2 = etiquette("2 cm", w1, DOWN, 26, DIAM_C)
        self.play(FadeIn(l4[0], shift=UP * 0.1), FadeIn(e2), run_time=0.25)
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.2)
        self.au_mot("6 centimètres")
        d3 = seg(w3.get_left(), w3.get_right(), DIAM_C, 5)
        e3 = etiquette("6 cm", w3, DOWN, 26, DIAM_C)
        self.play(FadeIn(l4[2], shift=UP * 0.1), TransformFromCopy(w1, w3), run_time=0.4)
        self.play(Create(d3), FadeIn(e3), run_time=0.3)
        self.insister(l4, 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c1, c2 = P(-0.7, 0.3), P(0.75, 0.3)
        fig = VGroup(bord(c1, 0.55, BORD_C, 6), seg(c1 + LEFT * 0.55, c1 + RIGHT * 0.55, DIAM_C, 5),
                     bord(c2, 1.1, BORD_C, 7), seg(c2 + LEFT * 1.1, c2 + RIGHT * 1.1, DIAM_C, 6))
        fig.move_to(ORIGIN)
        lignes = self.finale_gauche(fig, textes=[
            ("Le tour d'un disque est", "proportionnel à son diamètre."),
            ("Diamètre doublé :", "tour doublé."),
            ("Le coefficient : toujours le même", "nombre, π, environ 3,14.")],
            fs=30, xl=-2.6)
        self.add(fig[:2])
        self.au_mot("Le tour d'un disque")
        self.montrer_ligne(lignes[0], Indicate(fig[0], scale_factor=1.1))
        self.au_mot("Diamètre doublé")
        self.montrer_ligne(lignes[1], TransformFromCopy(fig[0], fig[2]), TransformFromCopy(fig[1], fig[3]))
        self.au_mot("Le coefficient est toujours")
        self.montrer_ligne(lignes[2])
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_mesures()
        self.ecran_tableau()
        self.ecran_coefficient()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
