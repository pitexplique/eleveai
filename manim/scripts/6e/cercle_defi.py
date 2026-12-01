# cercle_defi.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, CERCLE C6 : DÉFIS DU CERCLE (micro cercle_defi), AVEC VOIX.
# Paysage 16:9, CEINTURE BLEUE. Short jumeau : 6e-cercle-defi-short (la brouette : 314 tours ou 100 tours ?).
# Décor et métier : Yohan, TRAVAUX PUBLICS : la bordure d'un rond-point, la roue de la brouette, une piste
# avec un demi-cercle. Q1 B (3,14 × 70 = 219,8 cm), Q2 A (arc d'un demi-cercle de 10 m : 15,7 m).
# Voix : manim/voix/6e-cercle-defi.json (validée le 30/11) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:defi
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/cercle_defi.py CercleDefi6e --media_dir manim/scripts/6e/media-cercle-06
# python -m manim render -qh --disable_caching manim/scripts/6e/cercle_defi.py CercleDefi6e -o eleveai-maths-6e-cercle-defi --media_dir manim/scripts/6e/media-cercle-06
# Sortie : manim/sorties/6e/maths/cercle/06-defi/eleveai-maths-6e-cercle-defi.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F403

TOUR_C = "#fbbf24"     # le tour déroulé
HERBE_C = "#4d7c0f"    # le rond-point
ROUTE_C = "#475569"


def pt(c, r, a):
    return np.array(c) + r * np.array([np.cos(a), np.sin(a), 0])


def rouler(scene, r, x0, y, run_time=1.4, rayons=8, couleur=TOUR_C):
    """Une roue de rayon r posée sur la ligne y (en x0) fait UN tour vers la droite :
    le tour se déroule derrière elle (recopie de cercle_proportionnel.py)."""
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


def rond_point(c, r):
    """Un rond-point vu du ciel : la route autour, l'îlot d'herbe, un palmier stylisé."""
    route = Circle(radius=r * 1.45, fill_color=ROUTE_C, fill_opacity=1, stroke_width=0).move_to(c)
    herbe = Circle(radius=r, fill_color=HERBE_C, fill_opacity=1, stroke_width=0).move_to(c)
    palme = VGroup(*[Ellipse(width=r * 0.5, height=r * 0.14, fill_color="#22c55e", fill_opacity=1, stroke_width=0)
                     .move_to(c + r * 0.22 * np.array([np.cos(a), np.sin(a), 0])).rotate(a)
                     for a in np.linspace(0, TAU, 6, endpoint=False)])
    return VGroup(route, herbe, palme, Dot(c, radius=r * 0.06, color="#78350f"))


def piste(c, a):
    """La piste : un carré de côté a dont le côté droit est remplacé par un demi-cercle (vers l'extérieur).
    Renvoie (côtés droits, demi-cercle, diamètre en pointillés)."""
    x, y = c[0], c[1]
    hg, bg, hd, bd = P(x - a / 2, y + a / 2), P(x - a / 2, y - a / 2), P(x + a / 2, y + a / 2), P(x + a / 2, y - a / 2)
    droits = VGroup(Line(bd, bg, color=WHITE, stroke_width=8), Line(bg, hg, color=WHITE, stroke_width=8),
                    Line(hg, hd, color=WHITE, stroke_width=8))
    demi = Arc(radius=a / 2, start_angle=PI / 2, angle=-PI, arc_center=P(x + a / 2, y), color=BORD_C, stroke_width=9)
    diam = DashedLine(hd, bd, dash_length=0.12, color=DIAM_C, stroke_width=5)
    return droits, demi, diam


class CercleDefi6e(PaysageCercle6e):
    nom_voix = "6e-cercle-defi"
    fichier_marques = "cercle_defi_marques.json"
    ceinture = "bleue"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis du cercle", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Défis du cercle")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        y = 0.3
        self.au_mot("Roues")
        w = roue(0.85, P(-4.3, y), 10)
        t1 = self.t("Roues", 34, TOUR_C).next_to(w, DOWN, buff=0.25)
        self.play(FadeIn(w, scale=0.6), FadeIn(t1), run_time=0.4)
        self.play(Rotate(w, -PI, run_time=0.3))
        self.au_mot("rond-point")
        rp = rond_point(P(0, y), 0.6)
        t2 = self.t("rond-point", 34, VERT_OK).next_to(rp, DOWN, buff=0.12)
        self.play(FadeIn(rp, scale=0.6), FadeIn(t2), run_time=0.45)
        self.au_mot("demi-cercles")
        dr, dc, dd = piste(P(3.9, y), 1.5)
        t3 = self.t("demi-cercles", 34, BORD_C).next_to(VGroup(dr, dc), DOWN, buff=0.25)
        self.play(Create(dr), Create(dc), FadeIn(t3), run_time=0.7)
        self.attendre_voix(marge=0.6)

    # ── 01 : Yohan, travaux publics ─────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        yh = yohan(1.3).move_to(P(-5.0, 0.0))
        self.au_mot("Voici Yohan")
        nom = self.t("Yohan", 40, BLEU_CALCUL).next_to(yh, UP, buff=0.35)
        self.play(FadeIn(yh, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("dans les travaux publics")
        met = self.t("travaux publics", 30, BLEU_CALCUL).next_to(yh, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        c, r = P(0.9, 0.1), 1.6
        rp = rond_point(c, r)
        self.au_mot("Il construit un rond-point")
        self.play(GrowFromCenter(rp), run_time=0.7)
        self.au_mot("pose les bordures")
        bords = VGroup(*[Arc(radius=r * 1.02, start_angle=a, angle=TAU / 16 * 0.8, arc_center=c, color=BORD_C,
                             stroke_width=14) for a in np.linspace(0, TAU, 16, endpoint=False)])
        self.play(LaggedStart(*[Create(b) for b in bords], lag_ratio=0.15), run_time=0.9)
        self.au_mot("tout autour")
        l = self.bloc(["Les bordures :", "tout le tour !"], 30, BORD_C).move_to(P(4.85, 0.2))
        self.play(FadeIn(l, shift=UP * 0.1), Indicate(bords, color=JAUNE_TITRE, scale_factor=1.03), run_time=0.6)
        self.attendre_voix()

    # ── 02 : la bordure du rond-point ───────────────────────────────────────
    def ecran_rond_point(self):
        self.ecran("02-rond-point")
        c, r = P(-3.5, -0.1), 1.6
        xl = 0.45
        self.add(rond_point(c, r))
        self.au_mot("Le rond-point a un diamètre")
        l1 = self.ligne([("Diamètre :", DIAM_C), ("20 m", DIAM_C)], 40)
        self.col(l1, 2.3, xl)
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 8)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(d), run_time=0.4)
        self.au_mot("20 mètres")
        e20 = etiquette_seg("20 m", c + LEFT * r, c + RIGHT * r, 30, DIAM_C, cote=1, buff=0.22)
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(e20, scale=1.3), run_time=0.35)
        self.au_mot("La bordure fait le tour")
        l2 = self.t("La bordure fait le tour :", 38, BORD_C)
        self.col(l2, 1.3, xl)
        cer = Arc(radius=r * 1.02, start_angle=PI / 2, angle=-TAU, arc_center=c, color=BORD_C, stroke_width=14)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(cer), run_time=1.0)
        self.au_mot("3,14 fois 20")
        l3 = self.ligne([("3,14 ×", WHITE), ("20", DIAM_C)], 46)
        self.col(l3, 0.25, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("fois 20")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("62,8 mètres")
        l4 = self.t("= 62,8 m", 52, TOUR_C)
        self.col(l4, -0.85, xl + 0.4)
        self.play(FadeIn(l4, shift=UP * 0.1), Indicate(cer, color=TOUR_C, scale_factor=1.03), run_time=0.45)
        self.insister(l4, 1.12, 0.25)
        self.attendre_voix()

    # ── 03 : la roue de la brouette ─────────────────────────────────────────
    def ecran_roue(self):
        self.ecran("03-roue")
        xl, x0, y = 0.45, -6.5, -1.6
        r = 0.9   # diamètre 50 cm = 1,8 ; tour 157 cm = 5,65
        self.add(Line(P(-6.6, y), P(-0.2, y), color=GRAY_B, stroke_width=3))
        self.au_mot("Sa brouette a une roue")
        l1 = self.ligne([("Une roue de", WHITE), ("50 cm", DIAM_C), ("de diamètre :", DIAM_C)], 36)
        self.col(l1, 2.4, xl)
        w = roue(r, P(x0 + r, y + r), 10)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(w, scale=0.6), run_time=0.4)
        self.au_mot("50 centimètres")
        d = seg(w.get_left(), w.get_right(), DIAM_C, 6)
        e50 = etiquette("50 cm", w, UP, 28, DIAM_C)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(d), FadeIn(e50), run_time=0.35)
        self.au_mot("de diamètre")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.25)
        self.au_mot("En un tour")
        l2 = self.t("En un tour, elle avance de", 34)
        self.col(l2, 1.5, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeOut(d), FadeOut(e50), run_time=0.3)
        self.remove(w)
        rl, tr = rouler(self, r, x0, y, run_time=1.0, rayons=10)
        self.au_mot("3,14 fois 50")
        l3 = self.ligne([("3,14 ×", WHITE), ("50", DIAM_C)], 44)
        self.col(l3, 0.55, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("fois 50")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("157 centimètres")
        l4 = self.t("= 157 cm,", 48, TOUR_C)
        self.col(l4, -0.45, xl + 0.4)
        b = Brace(tr, DOWN, color=TOUR_C)
        e157 = self.t("157 cm", 28, TOUR_C).next_to(b, DOWN, buff=0.08)
        self.play(FadeIn(l4, shift=UP * 0.1), GrowFromCenter(b), FadeIn(e157), run_time=0.4)
        self.au_mot("soit 1,57")
        l5 = self.t("soit 1,57 m.", 44, VERT_OK)
        self.col(l5, -1.45, xl + 0.4)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.35)
        self.insister(l5, 1.12, 0.25)
        self.attendre_voix()

    # ── 04 : la piste avec un demi-cercle ───────────────────────────────────
    def ecran_demi_cercle(self):
        self.ecran("04-demi-cercle")
        a = 2.6   # 10 m = 2,6
        c = P(-4.6, -0.2)
        xl = 0.2
        droits, demi, diam = piste(c, a)
        self.au_mot("Une piste")
        l1 = self.ligne([("Un carré de 10 m", WHITE), ("de côté,", WHITE)], 34)
        self.col(l1, 2.65, xl)
        carre_d = DashedLine(P(c[0] + a / 2, c[1] + a / 2), P(c[0] + a / 2, c[1] - a / 2), dash_length=0.12,
                             color=WHITE, stroke_width=5)
        self.au_mot("un carré de 10")
        self.play(FadeIn(l1, shift=UP * 0.1), Create(droits), Create(carre_d), run_time=0.8)
        e10 = etiquette_seg("10 m", P(c[0] - a / 2, c[1] + a / 2), P(c[0] + a / 2, c[1] + a / 2), 28, WHITE, cote=1,
                            buff=0.2)
        self.play(FadeIn(e10), run_time=0.25)
        self.au_mot("dont un côté est remplacé")
        l2 = self.bloc(["un côté remplacé", "par un demi-cercle"], 34, BORD_C)   # sur une ligne, la police rétrécissait
        self.col(l2, 1.75, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Indicate(carre_d, color=BORD_C), run_time=0.4)
        self.au_mot("par un demi-cercle")
        self.play(FadeIn(l2[1], shift=UP * 0.1), ReplacementTransform(carre_d, diam), Create(demi), run_time=0.7)
        self.au_mot("de diamètre 10")
        l2b = self.t("de diamètre 10 m.", 34, DIAM_C)
        self.col(l2b, 0.95, xl)
        self.play(FadeIn(l2b, shift=UP * 0.1), Indicate(diam, color=DIAM_C), run_time=0.35)
        self.au_mot("Les 3 côtés droits")
        l3 = self.ligne([("3 côtés droits :", WHITE), ("30 m.", WHITE)], 38)
        self.col(l3, 0.3, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), Indicate(droits, color=JAUNE_TITRE, scale_factor=1.03),
                  run_time=0.45)
        self.au_mot("30 mètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Le demi-cercle")
        l4 = self.ligne([("Demi-cercle : la moitié", BORD_C), ("de 31,4,", BORD_C)], 36)
        self.col(l4, -0.45, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), Indicate(demi, color=BORD_C, scale_factor=1.04), run_time=0.4)
        self.au_mot("la moitié de 31,4")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("15,7 mètres")
        l5 = self.t("15,7 m.", 40, TOUR_C)
        self.col(l5, -1.25, xl + 0.4)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.3)
        self.au_mot("En tout")
        l6 = self.ligne([("En tout :", VERT_OK), ("45,7 m.", VERT_OK)], 46)
        self.col(l6, -2.2, xl)
        self.play(FadeIn(l6[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("45,7 mètres")
        self.play(FadeIn(l6[1], scale=1.2), Indicate(VGroup(droits, demi), color=VERT_OK, scale_factor=1.03),
                  run_time=0.5)
        self.insister(l6[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        r = 0.7
        x0, y = -6.5, 1.0
        w = roue(r, P(x0 + r, y + r), 12)
        d = seg(w.get_left(), w.get_right(), DIAM_C, 5)
        e70 = etiquette("70 cm", w, UP, 26, DIAM_C)
        sol = Line(P(-6.6, y), P(-0.4, y), color=GRAY_B, stroke_width=3)

        def h0(sc):
            sc.play(FadeIn(sol), FadeIn(w, scale=0.6), Create(d), FadeIn(e70), run_time=0.4)

        def apres(sc):
            sc.play(FadeOut(d), FadeOut(e70), run_time=0.15)
            sc.remove(w)
            rouler(sc, r, x0, y, run_time=1.2, rayons=12)

        self.question_cercle("05-question", "05b-reponse",
                             ["Une roue de vélo a un", "diamètre de 70 cm.", "De combien avance le vélo",
                              "en un tour de roue ?", "Prends π = 3,14."],
                             [self.choix("140 cm"), self.choix("219,8 cm"), self.choix("73,14 cm")], 1,
                             ["En un tour, la roue", "déroule son périmètre :", "3,14 × 70 = 219,8 cm,",
                              "environ 2,2 m."],
                             -0.4, couper={2: ("3,14 ×", "70", "= 219,8 cm,")}, mot_q="Une roue de vélo",
                             hooks={1: h0}, autres_r=apres)

    # ── 06 : le piège (la moitié du tour, sans le diamètre) ─────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        a = 2.6
        c = P(-4.6, -0.3)
        xl = 0.2
        droits, demi, diam = piste(c, a)
        self.add(droits, diam)
        centre = P(c[0] + a / 2, c[1])
        self.au_mot("Dans une figure avec un demi-cercle")
        l1 = self.bloc(["Avec un demi-cercle :", "la moitié du tour."], 38, BORD_C)
        self.col(l1, 2.1, xl)
        autre = DashedVMobject(Arc(radius=a / 2, start_angle=PI / 2, angle=PI, arc_center=centre, color=GRAY_B,
                                   stroke_width=5), num_dashes=16)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(demi), run_time=0.6)
        self.au_mot("que la moitié du tour")
        x1 = Cross(stroke_color=ROUGE_ERREUR, stroke_width=6).scale(0.2).move_to(centre + LEFT * a / 2 * 0.72)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(autre), run_time=0.6)
        self.play(FadeIn(x1, scale=1.4), Indicate(demi, color=BORD_C, scale_factor=1.05), run_time=0.45)
        self.au_mot("Et on ne compte pas le diamètre")
        l2 = self.bloc(["Le diamètre ne compte pas :", "il est à l'intérieur !"], 38, ROUGE_ERREUR)
        self.col(l2, 0.2, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeOut(autre), FadeOut(x1), diam.animate.set_color(ROUGE_ERREUR),
                  run_time=0.45)
        self.au_mot("il est à l'intérieur")
        x2 = Cross(stroke_color=ROUGE_ERREUR, stroke_width=7).scale(0.25).move_to(centre)
        fond = Polygon(*[droits[0].get_end(), droits[1].get_end(), droits[2].get_end(), droits[0].get_start()],
                       fill_color=DISQUE_C, fill_opacity=0.25, stroke_width=0)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(fond), FadeIn(x2, scale=1.5), run_time=0.5)
        l3 = hors_audit(self.t("le bord seulement", 38, VERT_OK))
        self.col(l3, -1.3, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(VGroup(droits, demi), color=VERT_OK, scale_factor=1.03),
                  run_time=0.6)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, R = P(-3.6, 1.0), 1.4
        arc = Arc(radius=R, start_angle=0, angle=PI, arc_center=c, color=BORD_C, stroke_width=9)
        dd = DashedLine(c + LEFT * R, c + RIGHT * R, dash_length=0.12, color=DIAM_C, stroke_width=5)
        e10 = etiquette_seg("10 m", c + LEFT * R, c + RIGHT * R, 26, DIAM_C, cote=-1, buff=0.14)
        qm = hors_audit(Text("?", font_size=48, color=JAUNE_TITRE, weight=BOLD)).move_to(c + UP * (R + 0.4))
        bas = DashedVMobject(Arc(radius=R, start_angle=PI, angle=PI, arc_center=c, color=GRAY_B, stroke_width=5),
                             num_dashes=16)

        def h0(sc):
            sc.play(Create(arc), Create(dd), FadeIn(e10), run_time=0.45)

        def h1(sc):
            sc.play(FadeIn(qm, scale=1.3), Indicate(arc, color=JAUNE_TITRE, scale_factor=1.04), run_time=0.4)

        def apres(sc):
            sc.play(FadeOut(qm), Create(bas), run_time=0.5)
            sc.play(FadeOut(bas), Indicate(arc, color=BORD_C, scale_factor=1.05), run_time=0.5)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un demi-cercle a un", "diamètre de 10 m.", "Combien mesure son arc ?"],
                             [self.choix("15,7 m"), self.choix("31,4 m"), self.choix("5 m")], 0,
                             ["Le tour entier :", "3,14 × 10 = 31,4.", "La moitié : 15,7 m."],
                             -0.5, couper={1: ("3,14 ×", "10", "= 31,4."), 2: ("La moitié :", "15,7 m.")},
                             mot_q="Un demi-cercle", hooks={1: h0, 2: h1}, autres_r=apres)

    # ── 08 : le défi (combien de tours ?) ───────────────────────────────────
    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        xl, x0, y, r = 0.45, -6.6, -0.6, 0.45
        route = Line(P(x0, y), P(-0.3, y), color=GRAY_B, stroke_width=4)
        w = roue(r, P(x0 + r, y + r), 10)
        self.au_mot("La roue de la brouette avance")
        l1 = self.ligne([("La roue avance de", WHITE), ("1,57 m", TOUR_C)], 36)
        self.col(l1, 2.25, xl)
        self.play(FadeIn(route), FadeIn(w, scale=0.6), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.remove(w)
        self.au_mot("1,57 mètre")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.2)
        rl, tr = rouler(self, r, x0, y, run_time=0.6, rayons=10)
        e1 = hors_audit(self.t("1,57 m", 28, TOUR_C)).next_to(tr, DOWN, buff=0.15)
        self.play(FadeIn(e1), run_time=0.2)
        self.au_mot("à chaque tour")
        l1b = self.t("à chaque tour.", 36)
        self.col(l1b, 1.6, xl)
        self.play(FadeIn(l1b, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Combien de tours")
        q = self.bloc(["Combien de tours", "pour avancer de 157 m ?"], 38, JAUNE_TITRE)
        self.col(q, 0.55, xl)
        self.play(FadeIn(q[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("157 mètres")
        fl = DoubleArrow(P(x0, y - 0.85), P(-0.3, y - 0.85), buff=0, color=JAUNE_TITRE, stroke_width=4,
                         tip_length=0.2)
        e157 = self.t("157 m", 30, JAUNE_TITRE).next_to(fl, DOWN, buff=0.12)
        self.play(FadeIn(q[1], shift=UP * 0.1), GrowFromCenter(fl), FadeIn(e157), run_time=0.45)
        self.pause_defi(y=-1.1)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        xl, x0, y = 0.45, -6.6, -0.6
        self.add(Line(P(x0, y), P(-0.3, y), color=GRAY_B, stroke_width=4))
        self.au_mot("1,57 fois 100")
        l1 = self.ligne([("1,57 ×", TOUR_C), ("100", JAUNE_TITRE), ("= 157", VERT_OK)], 48, 0.25)
        self.col(l1, 1.9, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("fois 100")
        n = 20
        pas = (6.3) / n
        bouts = VGroup(*[Line(P(x0 + k * pas, y), P(x0 + (k + 1) * pas, y), color=TOUR_C if k % 2 == 0 else "#fde68a",
                              stroke_width=10) for k in range(n)])
        self.play(FadeIn(l1[1], scale=1.3), LaggedStart(*[Create(b) for b in bouts], lag_ratio=0.3), run_time=0.5)
        self.au_mot("157")
        e = self.t("157 m", 30, VERT_OK).next_to(bouts, DOWN, buff=0.2)
        self.play(FadeIn(l1[2], shift=UP * 0.1), FadeIn(e), run_time=0.3)
        self.au_mot("La roue fait 100 tours")
        l2 = self.t("La roue fait 100 tours.", 38, VERT_OK)
        self.col(l2, 0.6, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.insister(l2, 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        droits, demi, diam = piste(ORIGIN, 1.9)
        fig = VGroup(droits, demi)
        fig.move_to(ORIGIN)
        lignes = self.finale_gauche(fig, textes=[
            ("Une roue avance de son", "périmètre à chaque tour."),
            ("Un demi-cercle :", "la moitié du tour."),
            ("Figure composée : on additionne", "seulement les morceaux du bord.")],
            fs=30, xl=-2.6)
        self.add(droits)
        self.au_mot("Une roue avance")
        self.montrer_ligne(lignes[0])
        self.au_mot("Pour un demi-cercle")
        self.montrer_ligne(lignes[1], Create(demi))
        self.au_mot("Dans une figure composée")
        self.montrer_ligne(lignes[2], Indicate(fig, color=VERT_OK, scale_factor=1.04))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_rond_point()
        self.ecran_roue()
        self.ecran_demi_cercle()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
