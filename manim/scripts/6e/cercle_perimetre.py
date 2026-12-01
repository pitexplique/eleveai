# cercle_perimetre.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, CERCLE C5 : LE PÉRIMÈTRE D'UN DISQUE, P = π × d
# (micro cercle_perimetre), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-cercle-perimetre-short
# (Ti Margo coupe 2 × 20 = 40 cm de chocolat pour un gâteau de 20 cm : il en manque !).
# Décor et métier : Lina, PÂTISSIÈRE, qui entoure ses gâteaux d'une bande de chocolat.
# Q1 B (3,14 × 10 = 31,4), Q2 A (rayon 10 → diamètre 20 → 62,8).
# Voix : manim/voix/6e-cercle-perimetre.json (validée le 30/11) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:perimetre
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/cercle_perimetre.py CerclePerimetre6e --media_dir manim/scripts/6e/media-cercle-05
# python -m manim render -qh --disable_caching manim/scripts/6e/cercle_perimetre.py CerclePerimetre6e -o eleveai-maths-6e-cercle-perimetre --media_dir manim/scripts/6e/media-cercle-05
# Sortie : manim/sorties/6e/maths/cercle/05-perimetre/eleveai-maths-6e-cercle-perimetre.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F403

CHOCO_C = "#a16207"   # la bande de chocolat (le tour)
TOUR_C = "#fbbf24"    # le tour déroulé


def pt(c, r, a):
    return np.array(c) + r * np.array([np.cos(a), np.sin(a), 0])


def bande(c, r, sw=14, couleur="#5b3a1a"):
    """La bande de chocolat autour du gâteau (le tour), tracée en partant du haut."""
    return Arc(radius=r, start_angle=PI / 2, angle=-TAU, arc_center=c, color=couleur, stroke_width=sw)


class CerclePerimetre6e(PaysageCercle6e):
    nom_voix = "6e-cercle-perimetre"
    fichier_marques = "cercle_perimetre_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le périmètre d'un disque", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Le périmètre d'un disque")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c, r = P(3.4, 0.4), 1.45
        g = gateau(r, c)
        self.play(FadeIn(g, scale=0.8), run_time=0.4)
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 7)
        f = hors_audit(self.t("P = π × d", 54, JAUNE_TITRE)).move_to(P(0, 0.75)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("P égale pi")
        self.play(FadeIn(f, shift=UP * 0.2), run_time=0.4)
        self.au_mot("fois d")
        self.play(Create(d), Create(bande(c, r * 1.04, 10, BORD_C)), run_time=0.8)
        self.au_mot("3,14")
        f2 = self.t("π ≈ 3,14", 46, JAUNE_TITRE).next_to(f, DOWN, buff=0.4).align_to(f, LEFT)
        self.play(FadeIn(f2, shift=UP * 0.2), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Lina, pâtissière ───────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ln = lina_patissiere(1.3).move_to(P(-5.0, 0.0))
        self.au_mot("Voici Lina")
        nom = self.t("Lina", 40, BLEU_CALCUL).next_to(ln, UP, buff=0.35)
        self.play(FadeIn(ln, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est pâtissière")
        met = self.t("pâtissière", 30, BLEU_CALCUL).next_to(ln, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        c, r = P(0.6, 0.2), 2.0
        g = gateau(r, c)
        self.au_mot("Elle entoure un gâteau rond")
        self.play(GrowFromCenter(g), run_time=0.6)
        self.au_mot("d'une bande de chocolat")
        b = bande(c, r * 1.04, 16)
        self.play(Create(b), run_time=1.4)
        self.au_mot("Quelle longueur de bande")
        q = self.bloc(["Quelle longueur", "de bande ?"], 30, JAUNE_TITRE).move_to(P(4.6, 0.3))
        self.play(FadeIn(q, shift=UP * 0.1), Indicate(b, color=JAUNE_TITRE, scale_factor=1.03), run_time=0.6)
        self.attendre_voix()

    # ── 02 : la formule ─────────────────────────────────────────────────────
    def ecran_formule(self):
        self.ecran("02-formule")
        c, r = P(-3.5, -0.1), 2.1
        xl = 0.45
        dq = disque(c, r, DISQUE_C, 0.25)
        self.add(dq)
        self.au_mot("Le tour d'un disque")
        l1 = self.bloc(["Le tour d'un disque,", "c'est son périmètre."], 38, BORD_C)
        self.col(l1, 2.3, xl)
        cer = bord(c, r, BORD_C, 10)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(cer), run_time=0.9)
        self.au_mot("c'est son périmètre")
        self.play(FadeIn(l1[1], shift=UP * 0.1), Indicate(cer, color=BORD_C, scale_factor=1.04), run_time=0.45)
        self.au_mot("P égale pi")
        f = hors_audit(self.t("P = π × d", 64, JAUNE_TITRE))
        self.col(f, 0.6, xl + 0.4)
        self.play(FadeIn(f, scale=1.2), run_time=0.4)
        self.au_mot("fois d")
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 8)
        ed = etiquette_seg("d", c + LEFT * r, c + RIGHT * r, 36, DIAM_C, cote=1, buff=0.25)
        self.play(Create(d), FadeIn(ed), run_time=0.5)
        self.insister(f, 1.12, 0.25)
        self.au_mot("On prend pi environ")
        l3 = self.ligne([("On prend", WHITE), ("π ≈ 3,14.", JAUNE_TITRE)], 44)
        self.col(l3, -0.9, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("3,14")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 03 : avec le diamètre (le moule de 24 cm) ───────────────────────────
    def ecran_diametre(self):
        self.ecran("03-diametre")
        c, r = P(-3.5, 0.5), 1.9
        xl = 0.45
        g = gateau(r, c)
        self.add(g)
        self.au_mot("Le moule a un diamètre")
        l1 = self.ligne([("Le moule :", WHITE), ("d = 24 cm", DIAM_C)], 40)
        self.col(l1, 2.4, xl)
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 8)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(d), run_time=0.45)
        self.au_mot("24 centimètres")
        e24 = etiquette_seg("24 cm", c + LEFT * r, c + RIGHT * r, 30, DIAM_C, cote=1, buff=0.25)
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(e24, scale=1.3), run_time=0.35)
        self.au_mot("P égale 3,14")
        l2 = self.ligne([("P = 3,14 ×", WHITE), ("24", DIAM_C)], 44)
        self.col(l2, 1.4, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("fois 24")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("75,36 centimètres")
        l3 = self.t("= 75,36 cm", 48, TOUR_C)
        self.col(l3, 0.4, xl + 0.4)
        L = 75.36 * 0.075
        x0 = -6.3
        tr = Line(P(x0, -2.3), P(x0 + L, -2.3), color=CHOCO_C, stroke_width=14)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(bande(c, r * 1.04, 12)), run_time=0.6)
        self.insister(l3, 1.12, 0.25)
        self.au_mot("Lina coupe une bande")
        l4 = self.bloc(["Lina coupe une bande", "d'environ 75 cm."], 38, VERT_OK)
        self.col(l4, -0.9, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), GrowFromEdge(tr, LEFT), run_time=0.6)
        self.au_mot("environ 75")
        e75 = etiquette("≈ 75 cm", tr, DOWN, 30, CHOCO_C)
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(e75), run_time=0.35)
        self.attendre_voix()

    # ── 04 : avec le rayon, on le double d'abord ────────────────────────────
    def ecran_rayon(self):
        self.ecran("04-rayon")
        c, r = P(-3.6, 0.2), 2.0
        xl = 0.3
        cer = bord(c, r, BORD_C, 7)
        o = centre_pt(c, sens=UL)   # en bas à gauche, « O » cachait « 10 cm »
        self.add(disque(c, r, DISQUE_C, 0.2), cer, o)
        self.au_mot("Si on connaît le rayon")
        l1 = self.bloc(["Avec le rayon :", "on le double d'abord."], 38, RAYON_C)
        self.col(l1, 2.5, xl)
        ray = seg(c, c + RIGHT * r, RAYON_C, 9)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(ray), run_time=0.45)
        self.au_mot("on le double d'abord")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Rayon 5")
        l2 = self.ligne([("Rayon 5 cm,", RAYON_C), ("diamètre 10 cm.", DIAM_C)], 38)
        self.col(l2, 1.35, xl)
        e5 = etiquette_seg("5 cm", c, c + RIGHT * r, 30, RAYON_C, cote=1, buff=0.22)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeIn(e5, scale=1.3), run_time=0.35)
        self.au_mot("diamètre 10")
        d = seg(c + LEFT * r, c, DIAM_C, 9)
        e10 = etiquette_seg("10 cm", c + LEFT * r, c + RIGHT * r, 30, DIAM_C, cote=-1, buff=0.25)
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(d), ray.animate.set_color(DIAM_C), FadeIn(e10), run_time=0.45)
        self.au_mot("P égale 3,14")
        l3 = self.ligne([("P = 3,14 ×", WHITE), ("10", DIAM_C)], 42)
        self.col(l3, 0.35, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("fois 10")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("31,4 centimètres")
        l4 = self.t("= 31,4 cm", 46, TOUR_C)
        self.col(l4, -0.55, xl + 0.4)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(bande(c, r * 1.04, 10, TOUR_C)), run_time=0.7)
        self.au_mot("Autre écriture")
        l5 = self.t("Autre écriture :", 34, GRAY_B)
        self.col(l5, -1.55, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.3)
        self.au_mot("2 fois pi fois r")
        l6 = self.t("P = 2 × π × r", 44, JAUNE_TITRE)
        self.col(l6, -2.35, xl + 0.4)
        self.play(FadeIn(l6, scale=1.15), run_time=0.4)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.5), 1.3
        cer = bord(c, r, BORD_C, 7)
        dq = disque(c, r, DISQUE_C, 0.3)
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 7)
        e10 = etiquette_seg("10 cm", c + LEFT * r, c + RIGHT * r, 26, DIAM_C, cote=1, buff=0.16)
        tour = bande(c, r * 1.06, 8, TOUR_C)

        def h0(sc):
            sc.play(FadeIn(dq), Create(cer), run_time=0.35)

        def h1(sc):
            sc.play(Create(d), FadeIn(e10), run_time=0.3)

        def apres(sc):
            sc.play(Create(tour), run_time=0.7)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un disque a un diamètre", "de 10 cm.", "Quel est son périmètre ?",
                              "Prends π = 3,14."],
                             [self.choix("3,14 cm"), self.choix("31,4 cm"), self.choix("13,14 cm")], 1,
                             ["P = π × d :", "3,14 × 10 = 31,4 cm."],
                             -0.25, couper={1: ("3,14 ×", "10", "= 31,4 cm.")}, mot_q="Un disque",
                             hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (le rayon pris pour le diamètre) ──────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        c, r = P(-3.6, -0.4), 2.0
        xl = 0.2
        cer = bord(c, r, GRAY_B, 5)
        o = centre_pt(c, sens=DL)
        ray = seg(c, c + RIGHT * r, RAYON_C, 9)
        self.au_mot("Avec un rayon de 4")
        l1 = self.t("Avec un rayon de 4 cm,", 36, RAYON_C)
        self.col(l1, 2.1, xl)
        e4 = etiquette_seg("4 cm", c, c + RIGHT * r, 30, RAYON_C, cote=1, buff=0.22)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(cer), FadeIn(o), Create(ray), FadeIn(e4), run_time=0.45)
        self.au_mot("3,14 fois 4")
        l2 = self.ligne([("3,14 ×", ROUGE_ERREUR), ("4", ROUGE_ERREUR)], 42)
        self.col(l2, 1.2, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("fois 4")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("ne donne que la moitié du tour")
        l3 = self.t("ne donne que la moitié du tour !", 34, ROUGE_ERREUR)
        self.col(l3, 0.4, xl)
        moitie = Arc(radius=r, start_angle=0, angle=PI, arc_center=c, color=ROUGE_ERREUR, stroke_width=11)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(moitie), run_time=0.8)
        self.au_mot("Le diamètre vaut 8")
        l4 = self.t("Le diamètre vaut 8 cm :", 36, DIAM_C)
        self.col(l4, -0.5, xl)
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 9)
        e8 = etiquette_seg("8 cm", c + LEFT * r, c + RIGHT * r, 30, DIAM_C, cote=-1, buff=0.25)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(d), FadeIn(e8), FadeOut(e4), run_time=0.45)
        self.au_mot("P égale 3,14")
        l5 = self.ligne([("P = 3,14 ×", WHITE), ("8", DIAM_C)], 42)
        self.col(l5, -1.4, xl)
        self.play(FadeIn(l5[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("fois 8")
        self.play(FadeIn(l5[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("25,12 centimètres")
        l6 = self.t("= 25,12 cm", 46, VERT_OK)
        self.col(l6, -2.35, xl + 0.4)
        tout = Arc(radius=r, start_angle=PI, angle=PI, arc_center=c, color=VERT_OK, stroke_width=11)
        self.play(FadeIn(l6, shift=UP * 0.1), moitie.animate.set_color(VERT_OK), Create(tout), run_time=0.7)
        self.insister(l6, 1.12, 0.25)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.55), 1.35
        tarte = gateau(r, c)
        o = Dot(c, radius=0.08, color=CENTRE_C)
        ray = seg(c, c + RIGHT * r, RAYON_C, 7)
        e10 = etiquette_seg("10 cm", c, c + RIGHT * r, 26, RAYON_C, cote=1, buff=0.12)
        d = seg(c + LEFT * r, c, DIAM_C, 7)

        def h0(sc):
            sc.play(FadeIn(tarte, scale=0.8), FadeIn(o), run_time=0.35)
            sc.play(Create(ray), FadeIn(e10), run_time=0.3)

        def apres(sc):
            sc.play(Create(d), ray.animate.set_color(DIAM_C), run_time=0.4)
            sc.play(Create(bande(c, r * 1.05, 8, TOUR_C)), run_time=0.6)

        self.question_cercle("07-question", "07b-reponse",
                             ["Une tarte a un rayon", "de 10 cm.", "Quel est son périmètre ?"],
                             [self.choix("62,8 cm"), self.choix("31,4 cm"), self.choix("314 cm")], 0,
                             ["Le diamètre vaut 20 cm.", "P = 3,14 × 20 = 62,8 cm."],
                             -0.15, couper={1: ("P = 3,14 ×", "20", "= 62,8 cm.")}, mot_q="Une tarte",
                             hooks={1: h0}, autres_r=apres)

    # ── 08 : le défi (retrouver le diamètre) ────────────────────────────────
    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        c, r = P(-3.5, 0.0), 1.9
        xl = 0.45
        g = gateau(r, c)
        self.au_mot("Une bande de chocolat")
        l1 = self.ligne([("Une bande de chocolat", CHOCO_C), ("de 31,4 cm", CHOCO_C)], 36)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(g, scale=0.8), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("31,4 centimètres")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("fait juste le tour")
        l2 = self.t("fait juste le tour d'un gâteau.", 34)
        self.col(l2, 1.45, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(bande(c, r * 1.04, 14)), run_time=1.0)
        self.au_mot("Quel est le diamètre")
        q = self.bloc(["Quel est le diamètre", "du gâteau ?"], 40, JAUNE_TITRE)
        self.col(q, 0.2, xl)
        d = DashedLine(c + LEFT * r, c + RIGHT * r, dash_length=0.15, color=DIAM_C, stroke_width=7)
        qm = hors_audit(Text("?", font_size=60, color=JAUNE_TITRE, weight=BOLD)).move_to(c + UP * 0.45)
        self.play(FadeIn(q, shift=UP * 0.1), Create(d), FadeIn(qm, scale=1.3), run_time=0.5)
        self.pause_defi(y=-1.3)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        c, r = P(-3.5, 0.0), 1.9
        xl = 0.45
        self.add(gateau(r, c), bande(c, r * 1.04, 14))
        self.au_mot("On cherche le nombre")
        l1 = self.bloc(["On cherche le nombre qui,", "multiplié par 3,14,", "donne 31,4."], 36)
        self.col(l1, 1.75, xl)   # col centre le bloc : à 2,25 il touchait « Correction »
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("multiplié par 3,14")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("donne 31,4")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("3,14 fois 10")
        l2 = self.ligne([("3,14 ×", WHITE), ("10", DIAM_C), ("= 31,4", CHOCO_C)], 46, 0.25)
        self.col(l2, 0.25, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("fois 10")
        self.play(FadeIn(l2[1], scale=1.3), run_time=0.25)
        self.au_mot("31,4", 2)
        self.play(FadeIn(l2[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Le diamètre est 10")
        l3 = self.t("Le diamètre : 10 cm.", 36, VERT_OK)
        self.col(l3, -0.8, xl)
        d = seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 9)
        e10 = etiquette_seg("10 cm", c + LEFT * r, c + RIGHT * r, 32, DIAM_C, cote=1, buff=0.25)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(d), FadeIn(e10, scale=1.3), run_time=0.5)
        self.insister(l3, 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c, r = ORIGIN, 1.4
        fig = VGroup(disque(c, r, DISQUE_C, 0.25), bord(c, r, BORD_C, 8), seg(c + LEFT * r, c + RIGHT * r, DIAM_C, 7),
                     seg(c, pt(c, r, PI / 2), RAYON_C, 7))
        lignes = self.finale_gauche(fig, textes=[
            ("Le périmètre d'un disque :", "P = π × d, avec π ≈ 3,14."),
            ("Avec le rayon :", "on le double d'abord."),
            ("Pour retrouver le diamètre : le nombre", "qui, multiplié par π, donne P.")],
            fs=30, xl=-2.6)
        self.add(fig[0])
        self.au_mot("Le périmètre d'un disque")
        self.montrer_ligne(lignes[0], Create(fig[1]), Create(fig[2]))
        self.au_mot("Avec le rayon")
        self.montrer_ligne(lignes[1], Create(fig[3]))
        self.au_mot("Pour retrouver le diamètre")
        self.montrer_ligne(lignes[2], Indicate(fig[2], color=DIAM_C, scale_factor=1.08))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_formule()
        self.ecran_diametre()
        self.ecran_rayon()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
