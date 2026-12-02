# angle_relations.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, ANGLES A1 : ANGLES ADJACENTS, SUPPLÉMENTAIRES, OPPOSÉS PAR LE SOMMET
# (micro angle_relations), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-angle-relations-short
# (deux bâtons croisés : 50° en face de 50°, pas 130°).
# Décor et métier : Ilyes, COIFFEUR (les lames des ciseaux se croisent : 4 angles). Q1 B (70 → 110), Q2 A (35).
# Socle : bissectrice_6e_commun.py (même série « 6e fin », lot 2).
# Voix : manim/voix/6e-angle-relations.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py angle:relations
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/angle_relations.py AngleRelations6e
# python -m manim render -qh --disable_caching manim/scripts/6e/angle_relations.py AngleRelations6e -o eleveai-maths-6e-angle-relations --media_dir manim/scripts/6e/media-angles-07
# Sortie : manim/sorties/6e/maths/angles/07-relations/eleveai-maths-6e-angle-relations.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from bissectrice_6e_commun import *  # noqa: E402,F403

LAME_C = "#cbd5e1"


def croix(o, d, L=3.0, couleur=COTE, sw=7):
    """Deux droites qui se coupent en o : l'une horizontale, l'autre de direction d."""
    return VGroup(Line(pp(o, 180, L), pp(o, 0, L), color=couleur, stroke_width=sw),
                  Line(pp(o, d + 180, L), pp(o, d, L), color=couleur, stroke_width=sw))


def quatre(o, d, r=1.0, op=0.35):
    """Les 4 angles d'un croisement (droite horizontale + direction d) : 0→d, d→180, 180→180+d, 180+d→360.
    Les opposés ont la même couleur (orange pour d, rose pour 180 − d)."""
    return VGroup(angle_marque(o, 0, d, r, ANG1_C, op), angle_marque(o, d, 180, r * 0.85, ANG2_C, op),
                  angle_marque(o, 180, 180 + d, r, ANG1_C, op), angle_marque(o, 180 + d, 360, r * 0.85, ANG2_C, op))


class AngleRelations6e(PaysageBissectrice6e):
    nom_voix = "6e-angle-relations"
    fichier_marques = "angle_relations_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Angles et croisements", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Angles")
        o = P(3.0, 0.2)
        cr = croix(o, 50, 2.3)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), Create(cr), run_time=0.6)
        q = self.bloc(["Adjacents,", "supplémentaires,", "opposés par le sommet."], 38)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        qa = quatre(o, 50, 0.9)
        self.au_mot("adjacents")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(qa[0]), FadeIn(qa[1]), run_time=0.4)
        self.au_mot("supplémentaires")
        self.play(FadeIn(q[1], shift=UP * 0.2), Indicate(VGroup(qa[0], qa[1])), run_time=0.45)
        self.au_mot("opposés par le sommet")
        self.play(FadeIn(q[2], shift=UP * 0.2), FadeIn(qa[2]), FadeIn(qa[3]), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Ilyes, coiffeur ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        il = ilyes(1.3).move_to(P(-5.2, 0.0))
        self.au_mot("Voici Ilyes")
        nom = self.t("Ilyes", 40, BLEU_CALCUL).next_to(il, UP, buff=0.35)
        self.play(FadeIn(il, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est coiffeur")
        met = self.t("coiffeur", 30, BLEU_CALCUL).next_to(il, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        o = P(1.6, 0.0)
        v = ValueTracker(6.0)
        cs = always_redraw(lambda: ciseaux(o, v.get_value() / 2, 180 - v.get_value() / 2 + 180, 2.8, LAME_C)
                           .rotate(0, about_point=o))
        self.au_mot("Quand il ouvre ses ciseaux")
        self.add(cs)
        self.play(v.animate.set_value(50), run_time=0.9)
        cs.clear_updaters()
        self.au_mot("se croisent en un point")
        pt = Dot(o, radius=0.14, color=SOMMET)
        self.play(FadeIn(pt, scale=2), run_time=0.35)
        self.play(Indicate(pt, scale_factor=1.6, color=SOMMET), run_time=0.4)
        self.au_mot("Elles forment 4 angles")
        qa = VGroup(angle_marque(o, -25, 25, 0.9, ANG1_C, 0.4), angle_marque(o, 25, 155, 0.75, ANG2_C, 0.4),
                    angle_marque(o, 155, 205, 0.9, ANG1_C, 0.4), angle_marque(o, 205, 335, 0.75, ANG2_C, 0.4))
        lab = self.t("4 angles", 40, JAUNE_TITRE).move_to(P(5.2, 2.2))
        self.play(LaggedStart(*[FadeIn(x, scale=0.6) for x in qa], lag_ratio=0.25), FadeIn(lab), run_time=0.8)
        self.attendre_voix()

    # ── 02 : adjacents ──────────────────────────────────────────────────────
    def ecran_adjacents(self):
        self.ecran("02-adjacents")
        o, L = P(-5.6, -2.2), 4.0
        xl = 0.3
        c1, c2, c3 = demi(o, 0, L), demi(o, 40, L, WHITE, 8), demi(o, 85, L)
        so = sommet_pt(o, "O", DL, 32)
        self.au_mot("Deux angles adjacents")
        tit = self.t("Deux angles adjacents :", 42, JAUNE_TITRE)
        self.col(tit, 2.7, xl)
        a1 = angle_marque(o, 0, 40, 1.7, ANG1_C, 0.4)
        a2 = angle_marque(o, 40, 85, 1.4, ANG2_C, 0.4)
        self.play(Write(tit), Create(c1), Create(c2), Create(c3), FadeIn(a1), FadeIn(a2), run_time=0.6)
        self.au_mot("le même sommet")
        l1 = self.t("le même sommet,", 36, SOMMET)
        self.col(l1, 1.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(so, scale=1.6), run_time=0.35)
        self.play(Indicate(so, scale_factor=1.6, color=SOMMET), run_time=0.4)
        self.au_mot("un côté commun")
        l2 = self.t("et un côté commun.", 36)
        self.col(l2, 0.7, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(c2, color=WHITE, scale_factor=1.04), run_time=0.5)
        self.au_mot("Ils sont côte à côte")
        l3 = self.bloc(["Ils sont côte à côte,", "sans se chevaucher."], 36, VERT_OK)
        self.col(l3, -0.6, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), a1.animate.shift(pp(ORIGIN, 20, 0.15)),
                  a2.animate.shift(pp(ORIGIN, 62, 0.15)), run_time=0.45)
        self.au_mot("sans se chevaucher")
        self.play(FadeIn(l3[1], shift=UP * 0.1), a1.animate.shift(pp(ORIGIN, 20, -0.15)),
                  a2.animate.shift(pp(ORIGIN, 62, -0.15)), run_time=0.45)
        self.attendre_voix()

    # ── 03 : supplémentaires ────────────────────────────────────────────────
    def ecran_supplementaires(self):
        self.ecran("03-supplementaires")
        o, L = P(-3.4, -1.9), 2.9
        xl = 0.7
        lame = Line(pp(o, 180, L), pp(o, 0, L), color=LAME_C, stroke_width=9)
        r = demi(o, 40, L, COTE, 7)
        self.add(lame, Dot(o, radius=0.09, color=SOMMET))
        self.au_mot("Deux angles supplémentaires")
        tit = self.bloc(["Deux angles", "supplémentaires :"], 40, JAUNE_TITRE)
        self.col(tit, 2.65, xl)
        self.play(Write(tit), run_time=0.45)
        self.au_mot("font 180 degrés")
        l1 = self.ligne([("180°", ANG1_C), ("à eux deux.", WHITE)], 38)
        self.col(l1, 1.5, xl)
        plat = angle_marque(o, 0, 180, 0.6, WHITE, 0.12)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(plat), run_time=0.4)
        self.au_mot("Le long d'une lame")
        l2 = self.bloc(["Le long d'une lame :", "un angle plat."], 34)
        self.col(l2, 0.55, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(r), run_time=0.45)
        self.au_mot("forment un angle plat")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Indicate(lame, color=LAME_C, scale_factor=1.02), run_time=0.4)
        self.au_mot("40 degrés et 140")
        a1 = angle_marque(o, 0, 40, 1.55, ANG1_C, 0.4)
        a2 = angle_marque(o, 40, 180, 1.2, ANG2_C, 0.4)
        e1 = etiq_angle("40°", o, 0, 40, 2.25, 30, ANG1_C)
        e2 = etiq_angle("140°", o, 40, 180, 1.85, 30, ANG2_C)
        self.play(FadeOut(plat), FadeIn(a1), FadeIn(e1), run_time=0.3)  # (relecture HD : pas de 3e arc)
        self.au_mot("140 degrés")
        self.play(FadeIn(a2), FadeIn(e2), run_time=0.3)
        self.au_mot("40 plus 140")
        l3 = self.ligne([("40 + 140", BLEU_D), ("= 180", VERT_OK)], 48, buff=0.35)
        self.col(l3, -0.7, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("180", 2)
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 04 : opposés par le sommet ──────────────────────────────────────────
    def ecran_opposes(self):
        self.ecran("04-opposes")
        o = P(-3.3, -0.4)
        xl = 0.9
        cr = croix(o, 40, 2.8)
        self.add(cr, Dot(o, radius=0.09, color=SOMMET))
        self.au_mot("Deux angles face à face")
        tit = self.bloc(["Face à face :", "opposés par le sommet."], 38, JAUNE_TITRE)
        self.col(tit, 2.6, xl)
        qa = quatre(o, 40, 1.15, 0.4)
        self.play(FadeIn(tit[0], shift=UP * 0.1), FadeIn(qa[0]), FadeIn(qa[2]), run_time=0.45)
        self.au_mot("sont opposés par le sommet")
        self.play(FadeIn(tit[1], shift=UP * 0.1), Indicate(VGroup(qa[0], qa[2]), color=ANG1_C), run_time=0.5)
        self.au_mot("Ils ont la même mesure")
        l1 = self.t("Ils ont la même mesure :", 36)
        self.col(l1, 1.3, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("40 degrés en face")
        l2 = self.ligne([("40°", ANG1_C), ("en face de", WHITE), ("40°,", ANG1_C)], 38)
        self.col(l2, 0.3, xl)
        e1 = etiq_angle("40°", o, 0, 40, 1.85, 28, ANG1_C)
        e3 = etiq_angle("40°", o, 180, 220, 1.85, 28, ANG1_C)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(e1), FadeIn(e3), run_time=0.45)
        self.au_mot("140 en face de 140")
        l3 = self.ligne([("140°", ANG2_C), ("en face de", WHITE), ("140°.", ANG2_C)], 38)
        self.col(l3, -0.6, xl)
        e2 = etiq_angle("140°", o, 40, 180, 1.6, 28, ANG2_C)
        e4 = etiq_angle("140°", o, 220, 360, 1.6, 28, ANG2_C)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(qa[1]), FadeIn(qa[3]), FadeIn(e2), FadeIn(e4), run_time=0.45)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, L = P(-3.7, 0.3), 2.3
        dr_ = Line(pp(o, 180, L), pp(o, 0, L), color=COTE, stroke_width=6)
        r = demi(o, 70, L, COTE, 6)
        a1 = angle_marque(o, 0, 70, 1.0, ANG1_C, 0.4)
        e1 = etiq_angle("70°", o, 0, 70, 1.55, 24, ANG1_C)
        a2 = angle_marque(o, 70, 180, 0.8, ANG2_C, 0.4)
        qm = etiq_angle("?", o, 70, 180, 1.45, 34, JAUNE_TITRE)

        def h0(sc):
            sc.play(Create(dr_), Create(r), FadeIn(Dot(o, radius=0.08, color=SOMMET)), run_time=0.4)

        def h1(sc):
            sc.play(FadeIn(a1), FadeIn(e1), FadeIn(a2), FadeIn(qm, scale=1.3), run_time=0.4)

        def apres(sc):
            e2 = etiq_angle("110°", o, 70, 180, 1.45, 24, ANG2_C)
            sc.play(FadeOut(qm), FadeIn(e2, scale=1.3), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Deux angles sont", "supplémentaires.", "L'un mesure 70°.", "Combien mesure l'autre ?"],
                             [self.choix("20°"), self.choix("110°"), self.choix("70°")], 1,
                             ["Supplémentaires :", "la somme fait 180°.", "180 − 70 = 110°."],
                             -0.5, couper={2: ("180 − 70", "= 110°.")}, mot_q="Deux angles",
                             hooks={1: h0, 2: h1}, autres_r=apres)

    # ── 06 : le piège (côte à côte ≠ face à face) ───────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        o = P(-3.5, -0.7)
        xl = 0.9
        cr = croix(o, 40, 2.6)
        self.add(cr, Dot(o, radius=0.09, color=SOMMET))
        qa = quatre(o, 40, 1.15, 0.45)
        self.au_mot("deux angles côte à côte")
        l1 = self.bloc(["Côte à côte :", "pas opposés !"], 38, ROUGE_ERREUR)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(qa[0]), FadeIn(qa[1]), run_time=0.45)
        self.au_mot("ne sont pas opposés")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("ils sont adjacents")
        l2 = self.t("Ils sont adjacents.", 36, ANG2_C)
        self.col(l2, 0.95, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(VGroup(qa[0], qa[1]), color=WHITE), run_time=0.45)
        self.au_mot("Les angles opposés sont face à face")
        l3 = self.bloc(["Opposés : face à face,", "ils ne se touchent que", "par le sommet."], 34, VERT_OK)
        self.col(l3, -0.4, xl)
        self.play(FadeOut(qa[1]), FadeIn(qa[2]), FadeIn(l3[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("Ils ne se touchent")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("que par le sommet")
        pt = Dot(o, radius=0.14, color=SOMMET)
        self.play(FadeIn(l3[2], shift=UP * 0.1), FadeIn(pt), Indicate(pt, scale_factor=1.8, color=SOMMET),
                  run_time=0.55)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        o = P(-3.7, 0.9)
        cr = croix(o, 35, 2.2, COTE, 6)
        a1 = angle_marque(o, 0, 35, 1.0, ANG1_C, 0.4)
        e1 = etiq_angle("35°", o, 0, 35, 1.6, 24, ANG1_C)
        a3 = angle_marque(o, 180, 215, 1.0, ANG1_C, 0.4)
        qm = etiq_angle("?", o, 180, 215, 1.55, 32, JAUNE_TITRE)

        def h0(sc):
            sc.play(Create(cr), FadeIn(Dot(o, radius=0.08, color=SOMMET)), run_time=0.4)

        def h1(sc):
            sc.play(FadeIn(a1), FadeIn(e1), run_time=0.35)

        def h2(sc):
            sc.play(FadeIn(a3), FadeIn(qm, scale=1.3), run_time=0.35)

        def apres(sc):
            e3 = etiq_angle("35°", o, 180, 215, 1.6, 24, ANG1_C)
            sc.play(FadeOut(qm), FadeIn(e3, scale=1.3), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["Deux droites se coupent.", "Un angle mesure 35°.", "Combien mesure l'angle",
                              "opposé par le sommet ?"],
                             [self.choix("35°"), self.choix("145°"), self.choix("55°")], 0,
                             ["Deux angles opposés", "par le sommet ont", "la même mesure : 35°."],
                             -0.7, mot_q="Deux droites", hooks={0: h0, 1: h1, 3: h2}, autres_r=apres)

    # ── 08 : le défi (les ciseaux à 30°) ────────────────────────────────────
    # (relecture HD 02/12) les ciseaux étaient MINUSCULES et les étiquettes sur les lames : grands ciseaux
    # (lames de 3,8), et les 4 étiquettes HORS des lames et des disques (dans l'ouverture, loin des anneaux).
    O_CIS = P(-3.5, -0.45)
    CIS = ((-15, 15, 1.45, 2.55), (15, 165, 1.05, 1.75), (165, 195, 0.95, 1.7), (195, 345, 1.05, 1.75))

    def grands_ciseaux(self):
        return ciseaux(self.O_CIS, 15, 165 + 180, 3.8, LAME_C, anneau=0.42)

    def cis_angle(self, k):
        d1, d2, r, _ = self.CIS[k]
        return angle_marque(self.O_CIS, d1, d2, r, ANG1_C if k % 2 == 0 else ANG2_C, 0.45 if k % 2 == 0 else 0.4)

    def cis_etiq(self, s, k, couleur, fs=32):
        d1, d2, _, re = self.CIS[k]
        return etiq_angle(s, self.O_CIS, d1, d2, re, fs, couleur)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        o, xl = self.O_CIS, 0.5
        cs = self.grands_ciseaux()
        self.au_mot("Ilyes ouvre ses ciseaux")
        l1 = self.t("Les ciseaux s'ouvrent :", 34, GRAY_B)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(cs), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("Un des 4 angles")
        l2 = self.ligne([("un des 4 angles :", WHITE), ("30°.", ANG1_C)], 34)
        self.col(l2, 1.25, xl)
        a1, e1 = self.cis_angle(0), self.cis_etiq("30°", 0, ANG1_C)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(a1), FadeIn(e1), run_time=0.45)
        self.au_mot("Combien mesurent les 3 autres")
        q = self.bloc(["Combien mesurent", "les 3 autres ?"], 40, JAUNE_TITRE)
        self.col(q, 0.0, xl)
        qs = VGroup(self.cis_etiq("?", 1, JAUNE_TITRE, 40), self.cis_etiq("?", 2, JAUNE_TITRE, 40),
                    self.cis_etiq("?", 3, JAUNE_TITRE, 40))
        self.play(FadeIn(q, shift=UP * 0.1), LaggedStart(*[FadeIn(x, scale=1.3) for x in qs], lag_ratio=0.2),
                  run_time=0.6)
        self.pause_defi(y=-1.6)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        o, xl = self.O_CIS, 0.5
        self.add(self.grands_ciseaux())
        a1, e1 = self.cis_angle(0), self.cis_etiq("30°", 0, ANG1_C)
        self.add(a1, e1)
        self.au_mot("L'angle opposé")
        l1 = self.ligne([("L'angle opposé :", WHITE), ("30°.", ANG1_C)], 34)
        self.col(l1, 2.2, xl)
        a3, e3 = self.cis_angle(2), self.cis_etiq("30°", 2, ANG1_C)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(a3), FadeIn(e3), run_time=0.45)
        self.au_mot("Les deux angles voisins")
        l2 = self.bloc(["Les deux voisins sont", "supplémentaires :"], 34)
        self.col(l2, 1.2, xl)
        a2, a4 = self.cis_angle(1), self.cis_angle(3)
        self.play(FadeIn(l2[0], shift=UP * 0.1), FadeIn(a2), FadeIn(a4), run_time=0.4)
        self.au_mot("supplémentaires")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("180 moins 30")
        l3 = self.ligne([("180 − 30", BLEU_D), ("= 150°", VERT_OK)], 46, buff=0.4)
        self.col(l3, 0.15, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("150 degrés chacun")
        e2, e4 = self.cis_etiq("150°", 1, ANG2_C), self.cis_etiq("150°", 3, ANG2_C)
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(e2), FadeIn(e4), run_time=0.4)
        self.au_mot("30, 150", 2)
        l4 = self.ligne([("30,", ANG1_C), ("150,", ANG2_C), ("30", ANG1_C), ("et 150.", ANG2_C)], 40, buff=0.25)
        self.col(l4, -0.85, xl)
        self.play(FadeIn(l4[0]), run_time=0.2)
        self.au_mot("150", 2)
        self.play(FadeIn(l4[1]), run_time=0.2)
        self.au_mot("30 et 150")
        self.play(FadeIn(l4[2]), run_time=0.2)
        self.au_mot("150", 3)
        self.play(FadeIn(l4[3]), run_time=0.2)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o = ORIGIN
        fig = VGroup(croix(o, 50, 1.6), quatre(o, 50, 0.7, 0.4), Dot(o, radius=0.08, color=SOMMET))
        lignes = self.finale_gauche(fig, textes=[
            ("Adjacents : même sommet", "et un côté commun."),
            ("Supplémentaires : 180°", "à eux deux."),
            ("Opposés par le sommet :", "face à face, et de même mesure.")],
            fs=32, xl=-2.4)
        self.add(fig)
        self.au_mot("Adjacents")
        self.montrer_ligne(lignes[0], Indicate(VGroup(fig[1][0], fig[1][1]), scale_factor=1.06))
        self.au_mot("Supplémentaires")
        self.montrer_ligne(lignes[1], Indicate(VGroup(fig[1][0], fig[1][1]), scale_factor=1.06))
        self.au_mot("Opposés par le sommet")
        self.montrer_ligne(lignes[2], Indicate(VGroup(fig[1][0], fig[1][2]), scale_factor=1.06))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_adjacents()
        self.ecran_supplementaires()
        self.ecran_opposes()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
