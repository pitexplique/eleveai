# cercle_distance.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, CERCLE C3 : PROBLÈMES DE DISTANCES À UN POINT
# (micro cercle_distance), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-cercle-distance-short
# (Biscotte, 4 m de corde, et le sandwich de Ti Margo à 6 m : sauvé).
# Décor et métier : Maëlle, ÉLEVEUSE DE CHÈVRES, et Biscotte attachée à un piquet (corde de 8 m).
# Q1 B (corde de 6 m : un disque de rayon 6 m), Q2 C (maison à 500 m exactement : sur le cercle, couverte).
# Voix : manim/voix/6e-cercle-distance.json (validée le 30/11) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:distance
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/cercle_distance.py CercleDistance6e --media_dir manim/scripts/6e/media-cercle-03
# python -m manim render -qh --disable_caching manim/scripts/6e/cercle_distance.py CercleDistance6e -o eleveai-maths-6e-cercle-distance --media_dir manim/scripts/6e/media-cercle-03
# Sortie : manim/sorties/6e/maths/cercle/03-distance/eleveai-maths-6e-cercle-distance.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F403

PRE_C, PRE_B = "#3f6212", "#1a2e05"   # le pré (vu de dessus)
CORDE_C = "#fde68a"                   # la corde
MAISON_C = "#fca5a5"


def pt(c, r, a):
    return np.array(c) + r * np.array([np.cos(a), np.sin(a), 0])


def pre(c, w=6.0, h=5.7):
    f = RoundedRectangle(width=w, height=h, corner_radius=0.25, fill_color=PRE_C, fill_opacity=1, stroke_color=PRE_B,
                         stroke_width=4).move_to(c)
    rng = np.random.default_rng(7)
    touffes = VGroup()
    for _ in range(26):
        p = np.array(c) + np.array([rng.uniform(-w / 2 + 0.3, w / 2 - 0.3), rng.uniform(-h / 2 + 0.3, h / 2 - 0.3), 0])
        touffes.add(VGroup(*[Line(p, p + 0.13 * np.array([np.cos(a), np.sin(a), 0]), color="#65a30d", stroke_width=3)
                             for a in (PI * 0.35, PI * 0.5, PI * 0.65)]))
    return VGroup(f, touffes)


def arbre(s=1.0):
    """Un arbre vu de dessus : un houppier rond, plus sombre au bord."""
    return VGroup(Circle(0.36 * s, fill_color="#14532d", fill_opacity=1, stroke_color="#052e16", stroke_width=3),
                  Circle(0.22 * s, fill_color="#166534", fill_opacity=1, stroke_width=0).shift(UL * 0.05 * s),
                  Circle(0.1 * s, fill_color="#22c55e", fill_opacity=1, stroke_width=0).shift(UL * 0.1 * s))


def buisson(s=1.0):
    return VGroup(*[Circle(0.13 * s, fill_color=col, fill_opacity=1, stroke_color="#365314", stroke_width=2)
                    .shift(0.11 * s * np.array([np.cos(a), np.sin(a), 0]))
                    for a, col in ((0.3, "#84cc16"), (2.4, "#a3e635"), (4.4, "#65a30d"))])


def maison(s=1.0, couleur=MAISON_C):
    mur = Square(0.42 * s, fill_color=couleur, fill_opacity=1, stroke_color="#7f1d1d", stroke_width=3)
    toit = Polygon(mur.get_corner(UL) + LEFT * 0.06 * s, mur.get_corner(UR) + RIGHT * 0.06 * s,
                   mur.get_top() + UP * 0.28 * s, fill_color="#b91c1c", fill_opacity=1, stroke_color="#7f1d1d",
                   stroke_width=3)
    porte = Rectangle(width=0.12 * s, height=0.2 * s, fill_color="#78350f", fill_opacity=1, stroke_width=0) \
        .align_to(mur, DOWN)
    return VGroup(mur, toit, porte)


def borne_wifi(s=1.0, couleur="#e2e8f0"):
    """Une borne : un boîtier et trois ondes."""
    boite = RoundedRectangle(width=0.36 * s, height=0.24 * s, corner_radius=0.05 * s, fill_color="#334155",
                             fill_opacity=1, stroke_color=couleur, stroke_width=3)
    ondes = VGroup(*[Arc(radius=r * s, start_angle=PI / 4, angle=PI / 2, color=couleur, stroke_width=4)
                     .move_arc_center_to(boite.get_top()) for r in (0.14, 0.26, 0.38)])
    return VGroup(boite, ondes)


class CercleDistance6e(PaysageCercle6e):
    nom_voix = "6e-cercle-distance"
    fichier_marques = "cercle_distance_marques.json"
    ceinture = "verte"

    C = P(-3.25, -0.2)   # le piquet
    U = 0.32             # 1 m = 0,32 unité : corde de 8 m = 2,56

    def biscotte(self, a=0.0, d=8, s=0.75):
        """Biscotte au bout de sa corde, tendue dans la direction a."""
        p = pt(self.C, d * self.U, a)
        ch = chevre(s, vers=RIGHT if np.cos(a) >= 0 else LEFT).move_to(p)
        corde = Line(self.C, p, color=CORDE_C, stroke_width=4)
        return corde, ch

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Distances à un point", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Problèmes de distances à un point")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c, r = P(3.2, 0.35), 1.45
        q = self.bloc(["Le cercle répond", "à la question :", "jusqu'où peut-on aller ?"], 38)
        q.move_to(P(0, 0.4)).align_to(P(-6.2, 0), LEFT)
        pq = piquet(1.2).move_to(c)
        self.au_mot("Le cercle répond")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(pq, scale=1.5), run_time=0.4)
        self.au_mot("à la question")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.3)
        self.au_mot("jusqu'où peut-on aller")
        self.play(FadeIn(q[2], shift=UP * 0.2), run_time=0.3)
        tracer_au_compas(self, c, r, BORD_C, run_time=1.2)
        self.play(FadeIn(disque(c, r, DISQUE_C, 0.35)), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Maëlle, éleveuse de chèvres ────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ml = maelle(1.0).move_to(P(4.4, 1.0))
        self.au_mot("Voici Maëlle")
        nom = self.t("Maëlle", 40, BLEU_CALCUL).next_to(ml, UP, buff=0.35)
        self.play(FadeIn(ml, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle élève des chèvres")
        met = self.bloc(["éleveuse", "de chèvres"], 30, BLEU_CALCUL).next_to(ml, DOWN, buff=0.18)
        pr = pre(self.C)
        self.play(FadeIn(met, shift=DOWN * 0.1), FadeIn(pr, scale=0.97), run_time=0.45)
        self.au_mot("Elle attache Biscotte")
        corde, ch = self.biscotte(0.5)
        bis = self.t("Biscotte", 30, WHITE).next_to(ch, UP, buff=0.12)
        pq = piquet(1.1).move_to(self.C)
        self.play(FadeIn(ch, shift=LEFT * 0.2), FadeIn(bis), run_time=0.4)
        self.au_mot("à un piquet")
        self.play(FadeIn(pq, scale=1.6), Create(corde), run_time=0.4)
        self.add(pq)
        self.au_mot("une corde de 8 mètres")
        l = self.t("Une corde de 8 m", 38, CORDE_C).move_to(P(-3.25, 3.15))
        e8 = etiquette_seg("8 m", self.C, corde.get_end(), 28, CORDE_C, cote=-1, buff=0.18)
        self.play(FadeIn(l, shift=DOWN * 0.1), FadeIn(e8), Indicate(corde, color=CORDE_C), run_time=0.5)
        self.au_mot("Où Biscotte peut-elle brouter")
        q = self.bloc(["Où peut-elle", "brouter ?"], 40, JAUNE_TITRE).next_to(met, DOWN, buff=0.3)
        self.play(FadeIn(q, shift=UP * 0.1), Wiggle(ch), run_time=0.7)
        self.attendre_voix()

    # ── 02 : la zone, un disque ─────────────────────────────────────────────
    def ecran_zone(self):
        self.ecran("02-zone")
        self.add(pre(self.C))
        R = 8 * self.U
        xl = 0.45
        a = ValueTracker(0.5)

        def corde_():
            return Line(self.C, pt(self.C, R, a.get_value()), color=CORDE_C, stroke_width=4)

        def chevre_():
            v = a.get_value()
            return chevre(0.75, vers=RIGHT if np.sin(v) < 0 else LEFT).move_to(pt(self.C, R, v))

        corde = always_redraw(corde_)
        ch = always_redraw(chevre_)
        pq = piquet(1.1).move_to(self.C)
        self.add(corde, pq, ch)
        self.au_mot("La corde tendue fait 8 mètres")
        l1 = self.t("Corde tendue : 8 m.", 38, CORDE_C)
        self.col(l1, 2.55, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(pq, scale_factor=1.4), run_time=0.45)
        self.au_mot("Biscotte peut aller partout")
        l2 = VGroup(self.t("Partout", 38), self.ligne([("à 8 m", WHITE), ("ou moins", WHITE)], 38),
                    self.t("du piquet.", 38)).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(l2, 1.3, xl)
        trace = TracedPath(lambda: pt(self.C, R, a.get_value()), stroke_color=BORD_C, stroke_width=7)
        self.add(trace)
        self.play(FadeIn(l2[0], shift=UP * 0.1), a.animate.set_value(0.5 + PI * 0.6), run_time=0.45, rate_func=linear)
        self.au_mot("à 8 mètres ou moins")
        self.play(FadeIn(l2[1][0], shift=UP * 0.1), a.animate.set_value(0.5 + PI * 1.0), run_time=0.4,
                  rate_func=linear)
        self.au_mot("ou moins")
        self.play(FadeIn(l2[1][1], shift=UP * 0.1), a.animate.set_value(0.5 + PI * 1.5), run_time=0.5,
                  rate_func=linear)
        self.au_mot("du piquet")
        self.play(FadeIn(l2[2], shift=UP * 0.1), a.animate.set_value(0.5 + TAU), run_time=0.6, rate_func=linear)
        trace.clear_updaters()
        self.remove(trace)
        cer = bord(self.C, R, BORD_C, 7)
        dq = disque(self.C, R, DISQUE_C, 0.5)
        self.add(cer)
        self.au_mot("Sa zone est un disque")
        l3 = self.t("Sa zone : un disque.", 40, DISQUE_C)
        self.col(l3, -0.15, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), GrowFromCenter(dq), run_time=0.7)
        self.bring_to_front(corde, pq, ch)
        self.au_mot("le centre, c'est le piquet")
        l4 = self.ligne([("centre :", CENTRE_C), ("le piquet", CENTRE_C)], 36)
        self.col(l4, -0.95, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), Indicate(pq, scale_factor=1.6, color=CENTRE_C), run_time=0.45)
        self.au_mot("et le rayon")
        l5 = self.t("rayon : 8 m", 36, RAYON_C)
        self.col(l5, -1.7, xl)
        corde.clear_updaters()
        ray = seg(self.C, pt(self.C, R, 0.5), RAYON_C, 7)
        e8 = etiquette_seg("8 m", self.C, pt(self.C, R, 0.5), 28, RAYON_C, cote=-1, buff=0.18)
        self.play(FadeIn(l5, shift=UP * 0.1), Create(ray), FadeIn(e8), run_time=0.5)
        self.attendre_voix()

    # ── 03 : atteindre ou pas ───────────────────────────────────────────────
    def ecran_atteindre(self):
        self.ecran("03-atteindre")
        R = 8 * self.U
        self.add(pre(self.C), disque(self.C, R, DISQUE_C, 0.4), bord(self.C, R, BORD_C, 6))
        corde, ch = self.biscotte(PI * 1.3)
        pq = piquet(1.1).move_to(self.C)
        self.add(corde, pq, ch)
        xl = 0.45
        pa = pt(self.C, 9 * self.U, 0.12)
        ar = arbre(1.1).move_to(pa)
        sa = DashedLine(self.C, pa, dash_length=0.1, color=WHITE, stroke_width=4)
        self.au_mot("Un arbre est à 9 mètres")
        l1 = self.t("Un arbre à 9 m :", 38)
        self.col(l1, 2.45, xl)
        e9 = etiquette_seg("9 m", self.C, pa, 28, WHITE, cote=1, buff=0.18)
        self.play(FadeIn(ar, scale=1.4), Create(sa), FadeIn(e9), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("9 est plus grand")
        l2 = self.ligne([("9", JAUNE_TITRE), ("> 8", JAUNE_TITRE)], 48)
        self.col(l2, 1.6, xl + 0.3)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("plus grand que 8")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("Biscotte ne peut pas l'atteindre")
        l3 = self.bloc(["Biscotte ne peut pas", "l'atteindre."], 34, DEHORS_C)
        self.col(l3, 0.75, xl)
        x = Cross(stroke_color=DEHORS_C, stroke_width=7).scale(0.22).next_to(ar, UP, buff=0.08)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(x, scale=1.5), run_time=0.3)
        pb = pt(self.C, 6 * self.U, PI * 0.72)
        bu = buisson(1.3).move_to(pb)
        sb = DashedLine(self.C, pb, dash_length=0.1, color=WHITE, stroke_width=4)
        self.au_mot("Un buisson à 6 mètres")
        l4 = self.t("Un buisson à 6 m ?", 38)
        self.col(l4, -0.45, xl)
        e6 = etiquette_seg("6 m", self.C, pb, 28, WHITE, cote=-1, buff=0.18)
        self.play(FadeIn(bu, scale=1.4), Create(sb), FadeIn(e6), FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Elle le mange")
        l5 = self.t("Elle le mange !", 40, VERT_OK)
        self.col(l5, -1.3, xl)
        corde2, ch2 = self.biscotte(PI * 0.72, d=6)
        self.play(FadeIn(l5, shift=UP * 0.1), Transform(corde, corde2), Transform(ch, ch2), run_time=0.4)
        self.play(FadeOut(bu, scale=0.3), FadeIn(self.coche(VERT_OK, 0.22).next_to(ch2, UP, buff=0.1)), run_time=0.45)
        self.attendre_voix()

    # ── 04 : deux conditions, deux cercles ──────────────────────────────────
    def ecran_deux_cercles(self):
        self.ecran("04-deux-cercles")
        u = 0.5
        A, B = P(-5.0, -0.35), P(-2.5, -0.35)
        xl = 0.45
        self.au_mot("Deux piquets")
        l1 = self.ligne([("Deux piquets,", WHITE), ("A et B,", CENTRE_C)], 36)
        self.col(l1, 2.6, xl)
        pa, pb = piquet(1.0).move_to(A), piquet(1.0).move_to(B)
        na = point_nomme(A, "A", CENTRE_C, DL, 32)[1]
        nb = point_nomme(B, "B", CENTRE_C, DR, 32)[1]
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(pa, scale=1.6), FadeIn(pb, scale=1.6), run_time=0.4)
        self.au_mot("A et B")
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(na), FadeIn(nb), run_time=0.3)
        self.au_mot("sont à 5 mètres")
        l2 = self.ligne([("à 5 m", WHITE), ("l'un de l'autre.", WHITE)], 36)
        self.col(l2, 1.95, xl)
        sab = seg(A, B, WHITE, 4)
        e5 = etiquette_seg("5 m", A, B, 26, WHITE, cote=-1, buff=0.48)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(sab), FadeIn(e5), run_time=0.4)
        self.au_mot("l'un de l'autre")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("On cherche les points")
        l3 = self.t("On cherche les points", 36, JAUNE_TITRE)
        self.col(l3, 1.05, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("à 3 mètres de A")
        l4 = self.ligne([("à 3 m de A", RAYON_C), ("et à 4 m de B :", DIAM_C)], 36)
        self.col(l4, 0.4, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.25)
        tracer_au_compas(self, A, 3 * u, RAYON_C, run_time=0.7, sw=6)
        self.au_mot("à 4 mètres de B")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.25)
        tracer_au_compas(self, B, 4 * u, DIAM_C, run_time=0.7, sw=6)
        self.au_mot("On trace deux cercles")
        l5 = self.t("On trace deux cercles :", 36, BORD_C)
        self.col(l5, -0.45, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.25)
        self.au_mot("ils se coupent")
        l6 = self.ligne([("ils se coupent", JAUNE_TITRE), ("en 2 points.", JAUNE_TITRE)], 36)
        self.col(l6, -1.2, xl)
        self.play(FadeIn(l6[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("en 2 points")
        # triangle 3-4-5 : le point est à 1,8 m de A sur AB, et à 2,4 m de part et d'autre
        m1, m2 = A + RIGHT * 1.8 * u + UP * 2.4 * u, A + RIGHT * 1.8 * u + DOWN * 2.4 * u
        d1, d2 = Dot(m1, radius=0.13, color=JAUNE_TITRE), Dot(m2, radius=0.13, color=JAUNE_TITRE)
        e3 = etiquette_seg("3 m", A, m1, 24, RAYON_C, cote=1, buff=0.2)
        e4 = etiquette_seg("4 m", B, m1, 24, DIAM_C, cote=-1, buff=0.2)
        self.play(FadeIn(l6[1], shift=UP * 0.1), FadeIn(d1, scale=2.5), FadeIn(d2, scale=2.5),
                  Create(seg(A, m1, RAYON_C, 4)), Create(seg(B, m1, DIAM_C, 4)), FadeIn(e3), FadeIn(e4), run_time=0.6)
        self.play(Indicate(d1, scale_factor=1.7), Indicate(d2, scale_factor=1.7), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.35), 1.4
        pq = piquet(0.9).move_to(c)
        p = pt(c, r, 0.4)
        corde = Line(c, p, color=CORDE_C, stroke_width=4)
        ch = chevre(0.4).move_to(p)
        e6 = etiquette_seg("6 m", c, p, 26, CORDE_C, cote=-1, buff=0.16)
        dq = disque(c, r, DISQUE_C, 0.5)
        cer = bord(c, r, BORD_C, 7)

        def h0(sc):
            sc.play(FadeIn(pq, scale=1.5), Create(corde), FadeIn(ch), FadeIn(e6), run_time=0.45)

        def apres(sc):
            sc.add(dq, cer)
            sc.bring_to_front(corde, pq, ch, e6)
            sc.play(GrowFromCenter(dq), Create(cer), run_time=0.6)

        self.question_cercle("05-question", "05b-reponse",
                             ["Une chèvre a une corde de 6 m.", "Quelle est la forme de la zone",
                              "où elle peut brouter ?"],
                             [self.choix("un carré de 6 m de côté"), self.choix("un disque de rayon 6 m"),
                              self.choix("un segment de 6 m")], 1,
                             ["Partout à 6 m ou moins", "du piquet : c'est un disque", "de rayon 6 m."],
                             -0.25, couper={0: ("Partout à 6 m", "ou moins")}, mot_q="Une chèvre",
                             hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (la corde = le rayon) ─────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        c, R = P(-3.4, -0.5), 2.25
        dq = disque(c, R, DISQUE_C, 0.4)
        cer = bord(c, R, BORD_C, 6)
        pq = piquet(1.0).move_to(c)
        self.add(dq, cer)
        xl = 0.3
        self.au_mot("La corde donne le rayon")
        l1 = self.ligne([("La corde donne", WHITE), ("le rayon,", RAYON_C)], 36)
        self.col(l1, 2.1, xl)
        p = pt(c, R, 0.45)
        corde = Line(c, p, color=RAYON_C, stroke_width=7)
        ch = chevre(0.5).move_to(p)
        self.add(pq)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(corde), FadeIn(ch), run_time=0.5)
        self.au_mot("pas le diamètre")
        l2 = self.t("pas le diamètre !", 36, DIAM_C)
        self.col(l2, 1.3, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Avec 8 mètres de corde")
        l3 = self.t("Avec 8 m de corde,", 36, RAYON_C)
        self.col(l3, 0.3, xl)
        e8 = etiquette_seg("8 m", c, p, 28, RAYON_C, cote=1, buff=0.2)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(e8), Indicate(corde, color=RAYON_C), run_time=0.45)
        self.au_mot("la zone fait 16 mètres")
        l4 = VGroup(self.t("la zone fait 16 m", 36, DIAM_C), self.t("d'un bord à l'autre.", 36, DIAM_C)).arrange(
            DOWN, aligned_edge=LEFT, buff=0.16)
        self.col(l4, -0.75, xl)
        a, b = pt(c, R, PI * 0.9), pt(c, R, PI * 1.9)
        dia = DoubleArrow(a, b, buff=0, color=DIAM_C, stroke_width=6, tip_length=0.25)
        e16 = etiquette_seg("16 m", a, b, 30, DIAM_C, cote=-1, buff=0.25)
        self.play(FadeIn(l4[0], shift=UP * 0.1), GrowFromCenter(dia), FadeIn(e16), run_time=0.5)
        self.au_mot("d'un bord à l'autre")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.insister(e16, 1.25, 0.3)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.3), 1.4
        bo = borne_wifi(1.3).move_to(c)
        dq = disque(c, r, DISQUE_C, 0.4)
        cer = bord(c, r, BORD_C, 6)
        rp = pt(c, r, PI * 1.15)
        ray = seg(c, rp, RAYON_C, 5)
        e500 = etiquette_seg("500 m", c, rp, 24, RAYON_C, cote=1, buff=0.14)
        hp = pt(c, r, 0.35)
        ma = maison(0.9).move_to(hp)

        def h0(sc):
            sc.play(FadeIn(bo, scale=1.5), run_time=0.3)

        def h1(sc):
            sc.add(dq)
            sc.bring_to_front(bo)
            sc.play(GrowFromCenter(dq), Create(cer), Create(ray), FadeIn(e500), run_time=0.5)

        def h3(sc):
            sc.play(FadeIn(ma, shift=DOWN * 0.2), run_time=0.35)

        def apres(sc):
            sc.play(Indicate(ma, color=VERT_OK, scale_factor=1.4), cer.animate.set_stroke(width=11), run_time=0.5)
            sc.play(FadeIn(self.coche(VERT_OK, 0.2).next_to(ma, UR, buff=0.02)), run_time=0.3)

        self.question_cercle("07-question", "07b-reponse",
                             ["Une borne Wi-Fi couvre tout", "ce qui est à 500 m", "ou moins.",
                              "Une maison est à 500 m", "exactement. Est-elle couverte ?"],
                             [self.choix("non, elle est trop loin"), self.choix("on ne peut pas savoir"),
                              self.choix("oui, elle est sur le cercle")], 2,
                             ["500 m ou moins :", "la maison, à 500 m exactement,", "est sur le cercle.",
                              "Elle est couverte."],
                             -0.15, couper={0: ("500 m", "ou moins :"), 1: ("la maison, à 500 m", "exactement,")},
                             mot_q="Une borne", hooks={0: h0, 1: h1, 3: h3}, autres_r=apres)

    # ── 08 : le défi (deux chèvres, A et B à 10 m) ──────────────────────────
    A, B, UD = P(-5.0, -0.4), P(-1.2, -0.4), 0.38   # 10 m = 3,8 ; corde de 4 m = 1,52

    def deux_chevres(self):
        A, B, u = self.A, self.B, self.UD
        pa, pb = piquet(1.0).move_to(A), piquet(1.0).move_to(B)
        na = point_nomme(A, "A", CENTRE_C, DOWN, 32)[1]
        nb = point_nomme(B, "B", CENTRE_C, DOWN, 32)[1]
        ca, cb = A + RIGHT * 4 * u, B + LEFT * 4 * u
        # (01/12) chaque chèvre AU BOUT de sa corde, le museau sur le bout : 2 m de vide entre les museaux (NON)
        ga, gb = chevre(0.55, vers=RIGHT), chevre(0.55, vers=LEFT)
        ga.shift(ca - np.array([ga.get_right()[0], ga.get_center()[1], 0]) + UP * 0.08)
        gb.shift(cb - np.array([gb.get_left()[0], gb.get_center()[1], 0]) + UP * 0.08)
        ra = Line(A, ca, color=CORDE_C, stroke_width=4)
        rb = Line(B, cb, color=CORDE_C, stroke_width=4)
        return VGroup(pa, pb), VGroup(na, nb), VGroup(ra, rb), VGroup(ga, gb)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)  # colonne de droite à xl = 0.45
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        pqs, noms, cordes, chs = self.deux_chevres()
        xl = 0.45
        self.au_mot("Deux piquets")
        l1 = self.ligne([("Deux piquets,", WHITE), ("A et B,", CENTRE_C)], 36)
        self.col(l1, 2.3, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(pqs, scale=1.6), run_time=0.35)
        self.au_mot("A et B")
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(noms), run_time=0.3)
        self.au_mot("sont à 10 mètres")
        l2 = self.ligne([("à 10 m", WHITE), ("l'un de l'autre.", WHITE)], 36)
        self.col(l2, 1.6, xl)
        cote = DoubleArrow(self.A + DOWN * 0.75, self.B + DOWN * 0.75, buff=0, color=WHITE, stroke_width=4,
                           tip_length=0.2)
        e10 = etiquette_seg("10 m", self.A + DOWN * 0.75, self.B + DOWN * 0.75, 28, WHITE, cote=-1, buff=0.25)
        self.play(FadeIn(l2[0], shift=UP * 0.1), GrowFromCenter(cote), FadeIn(e10), run_time=0.4)
        self.au_mot("l'un de l'autre")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("Deux chèvres ont chacune")
        l3 = self.t("Deux chèvres :", 36)
        self.col(l3, 0.75, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(chs, shift=UP * 0.15), run_time=0.35)
        self.au_mot("une corde de 4 mètres")
        l4 = self.t("chacune une corde de 4 m,", 36, CORDE_C)
        self.col(l4, 0.1, xl)
        e4 = VGroup(etiquette_seg("4 m", self.A, cordes[0].get_end(), 24, CORDE_C, cote=1, buff=0.28),
                    etiquette_seg("4 m", self.B, cordes[1].get_end(), 24, CORDE_C, cote=-1, buff=0.28))
        self.play(FadeIn(l4, shift=UP * 0.1), Create(cordes), FadeIn(e4), run_time=0.45)
        self.bring_to_front(pqs, chs)
        self.au_mot("l'autre en B")
        l5 = self.t("l'une en A, l'autre en B.", 34)
        self.col(l5, -0.55, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Peuvent-elles se toucher le museau")
        q = self.bloc(["Peuvent-elles se toucher", "le museau ?"], 38, JAUNE_TITRE)
        self.col(q, -1.4, xl)
        self.play(FadeIn(q, shift=UP * 0.1), Wiggle(chs), run_time=0.6)
        self.pause_defi(y=-2.6)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        pqs, noms, cordes, chs = self.deux_chevres()
        u = self.UD
        R = 4 * u
        da, db = disque(self.A, R, DISQUE_C, 0.4), disque(self.B, R, DISQUE_C, 0.4)
        ca, cb = bord(self.A, R, BORD_C, 6), bord(self.B, R, BORD_C, 6)
        self.add(da, db, ca, cb, cordes, pqs, noms, chs)
        self.remove(da, db, ca, cb)
        xl = 0.45
        self.au_mot("Chaque chèvre")
        l1 = VGroup(self.t("Chaque chèvre :", 34), self.ligne([("4 m", CORDE_C), ("de son piquet.", CORDE_C)], 34))
        l1.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        l1 = VGroup(l1[0], l1[1][0], l1[1][1])
        self.col(l1, 1.95, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(da), FadeIn(db), Create(ca), Create(cb), run_time=0.4)
        self.bring_to_front(cordes, pqs, chs)
        self.au_mot("4 mètres de son")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.2)
        self.au_mot("de son piquet")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.2)
        self.au_mot("Ensemble")
        l2 = self.ligne([("Ensemble :", WHITE), ("4 + 4", JAUNE_TITRE), ("= 8 m.", JAUNE_TITRE)], 38)
        self.col(l2, 1.05, xl)
        b8 = BraceBetweenPoints(self.A, cordes[1].get_end(), UP, color=JAUNE_TITRE).shift(UP * 1.05)
        e4a = etiquette_seg("4 m", self.A, cordes[0].get_end(), 24, CORDE_C, cote=1, buff=0.28)
        e4b = etiquette_seg("4 m", self.B, cordes[1].get_end(), 24, CORDE_C, cote=-1, buff=0.28)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeIn(e4a), FadeIn(e4b), run_time=0.3)
        self.au_mot("4 plus 4")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("8 mètres")
        self.play(FadeIn(l2[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("8 est plus petit que 10")
        l3 = self.t("8 < 10", 46, JAUNE_TITRE)
        self.col(l3, 0.3, xl + 0.3)
        cote = DoubleArrow(self.A + DOWN * 0.75, self.B + DOWN * 0.75, buff=0, color=WHITE, stroke_width=4,
                           tip_length=0.2)
        e10 = etiquette_seg("10 m", self.A + DOWN * 0.75, self.B + DOWN * 0.75, 28, WHITE, cote=-1, buff=0.25)
        self.play(FadeIn(l3, shift=UP * 0.1), GrowFromCenter(cote), FadeIn(e10), run_time=0.4)
        self.au_mot("il reste 2 mètres entre elles")
        l4 = self.t("il reste 2 m entre elles.", 36, DEHORS_C)
        self.col(l4, -0.4, xl)
        g1, g2 = cordes[0].get_end(), cordes[1].get_end()
        trou = seg(g1, g2, DEHORS_C, 8)
        e2 = etiquette_seg("2 m", g1, g2, 28, DEHORS_C, cote=1, buff=0.62)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(trou), FadeIn(e2), run_time=0.45)
        self.insister(e2, 1.3, 0.3)
        self.au_mot("Elles ne peuvent pas se toucher")
        l5 = self.bloc(["Elles ne peuvent pas", "se toucher."], 38, DEHORS_C)
        self.col(l5, -1.4, xl)
        x = Cross(stroke_color=DEHORS_C, stroke_width=7).scale(0.22).move_to((g1 + g2) / 2 + UP * 1.25)
        self.play(FadeIn(l5, shift=UP * 0.1), FadeIn(x, scale=1.5), run_time=0.45)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c, r = ORIGIN, 1.2
        c2 = c + RIGHT * 1.5
        fig = VGroup(disque(c, r, DISQUE_C, 0.4), bord(c, r, BORD_C, 7), seg(c, pt(c, r, 2.3), RAYON_C, 6),
                     Dot(c, radius=0.09, color=CENTRE_C),
                     hors_audit(Text("r", font_size=34, color=RAYON_C, weight=BOLD)).move_to(pt(c, r * 0.5, 2.3) + UR * 0.22),
                     bord(c2, 1.0, DIAM_C, 5),
                     Dot(pt(c, r, 0.62), radius=0.1, color=JAUNE_TITRE),
                     Dot(pt(c, r, -0.62), radius=0.1, color=JAUNE_TITRE))
        # les deux points d'intersection des cercles (c, 1,2) et (c2, 1,0)
        x = (r ** 2 - 1.0 ** 2 + 1.5 ** 2) / (2 * 1.5)
        y = np.sqrt(r ** 2 - x ** 2)
        fig[6].move_to(c + np.array([x, y, 0]))
        fig[7].move_to(c + np.array([x, -y, 0]))
        lignes = self.finale_gauche(fig, textes=[
            ("Les points à r ou moins", "d'un point forment un disque."),
            ("Pour savoir si on atteint un point,", "on compare sa distance au rayon."),
            ("Deux conditions de distance ?", "Deux cercles, et on regarde où ils se coupent.")],
            fs=30, xl=-2.6)
        self.add(fig[:5])
        self.au_mot("Les points à r ou moins")
        self.montrer_ligne(lignes[0], Indicate(fig[0], scale_factor=1.05))
        self.au_mot("Pour savoir si on atteint un point")
        self.montrer_ligne(lignes[1], Indicate(fig[2], scale_factor=1.1))
        self.au_mot("Deux conditions de distance")
        self.montrer_ligne(lignes[2], Create(fig[5]))
        self.play(FadeIn(fig[6], scale=2), FadeIn(fig[7], scale=2), run_time=0.4)
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_zone()
        self.ecran_atteindre()
        self.ecran_deux_cercles()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
