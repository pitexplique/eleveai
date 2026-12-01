# distance_definition.py
# EleveAI — Maths 6e — série « 6e fin », lot 1 DISTANCES, épisode 01 : DISTANCE ENTRE DEUX POINTS
# (micro distance_definition), AVEC VOIX. Paysage 16:9, CEINTURE VERTE.
# Short jumeau : 6e-distance-definition-short (la carte au trésor : « la droite AB = 10 pas »).
# Décor et métier : Léa, GÉOMÈTRE (bornes, décamètre).
# Écrans : garde (00), Léa et son terrain (01), la droite (AB) sans fin (02), le segment [AB] (03),
# la longueur AB = 50 m (04), QUESTION 1 (05, réponse B : AB = 7 cm), piège [AB] = 7 cm (06),
# QUESTION 2 (07, réponse A : la longueur du segment), défi (08 : AC = 20, AB = 50 → CB = 30),
# appris (09), fin du 26/11 (10).
# Voix : manim/voix/6e-distance-definition.json (validée le 30/11, Julie, débit −6) ;
# marques : distance_definition_marques.json (python manim/scripts/6e/aire_surface_marques.py distance:definition).
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/distance_definition.py DistanceDefinition6e
# python -m manim render -qh --disable_caching manim/scripts/6e/distance_definition.py DistanceDefinition6e -o eleveai-maths-6e-distance-definition --media_dir manim/scripts/6e/media-distance-01
# Sortie : manim/sorties/6e/maths/distance/01-definition/eleveai-maths-6e-distance-definition.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from distance_6e_commun import *  # noqa: E402,F403

Y0 = -0.9                       # la ligne des points A et B (écrans 02 à 04)
A0, B0 = P(-4.7, Y0), P(-0.7, Y0)


def pointes(ligne, couleur=DROITE_C, t=0.22):
    """Deux pointes de flèche aux deux bouts de la droite : elle continue des deux côtés."""
    a, b = ligne.get_start(), ligne.get_end()
    g = VGroup()
    for p, sens in ((a, LEFT), (b, RIGHT)):
        tri = Triangle(fill_color=couleur, fill_opacity=1, stroke_width=0).scale(t).rotate(-PI / 2 if sens is RIGHT
                                                                                          else PI / 2)
        g.add(tri.move_to(p - sens * t * 0.6))
    return g


class DistanceDefinition6e(PaysageDistance6e):
    nom_voix = "6e-distance-definition"
    fichier_marques = "distance_definition_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Distance entre deux points", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Distance entre")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        q = self.bloc(["Trois écritures", "à ne pas confondre :"], 38)
        q.move_to(P(0, 0.6)).align_to(P(-6.2, 0), LEFT)
        rangs = VGroup(*[self.ligne([(a, c), (b, WHITE)], 40, buff=0.35) for a, c, b in
                         (("(AB)", DROITE_C, "la droite"), ("[AB]", SEGMENT_C, "le segment"),
                          ("AB", LONGUEUR_C, "la longueur"))]).arrange(DOWN, aligned_edge=LEFT, buff=0.3)
        col = max(r[0].width for r in rangs)
        for r in rangs:
            r[1].next_to(r[0], RIGHT, buff=0.35 + col - r[0].width)
        rangs.move_to(P(2.6, 0.55))
        self.au_mot("Trois écritures")
        self.play(FadeIn(q[0], shift=UP * 0.2), run_time=0.35)
        self.au_mot("à ne pas confondre")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.35)
        for r, m in zip(rangs, ("la droite", "le segment", "la longueur")):
            self.au_mot(m)
            self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.6)

    # ── 01 : Léa, géomètre ──────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        le = lea(1.0).move_to(P(-5.3, 0.1))
        self.au_mot("Voici Léa")
        nom = self.t("Léa", 40, BLEU_CALCUL).next_to(le, UP, buff=0.25)
        self.play(FadeIn(le, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est géomètre")
        met = self.t("géomètre", 28, BLEU_CALCUL).next_to(le, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        coins = [P(-2.3, 2.3), P(4.3, 2.6), P(4.7, -1.4), P(-1.9, -1.8)]
        terrain = Polygon(*coins, fill_color=TERRAIN_C, fill_opacity=1, stroke_color=TERRAIN_B, stroke_width=4)
        self.au_mot("Elle plante")
        self.play(FadeIn(terrain, scale=0.95), run_time=0.45)
        bornes = VGroup(*[borne(1.1).move_to(c + UP * 0.2) for c in coins])
        self.au_mot("des bornes")
        self.play(LaggedStart(*[FadeIn(b, shift=DOWN * 0.3) for b in bornes], lag_ratio=0.25), run_time=0.9)
        self.au_mot("elle mesure")
        r = ruban(coins[3], coins[2], dy=0.0)
        self.play(GrowFromEdge(r, LEFT), run_time=0.9)
        self.au_mot("entre deux bornes")
        self.play(Indicate(bornes[3], scale_factor=1.3), Indicate(bornes[2], scale_factor=1.3), run_time=0.5)
        self.au_mot("en ligne droite")
        ld = self.t("en ligne droite", 38, JAUNE_TITRE).move_to(P(1.4, -2.65))
        self.play(FadeIn(ld, shift=UP * 0.15), Indicate(r, color=WHITE, scale_factor=1.04), run_time=0.45)
        self.attendre_voix()

    # ── 02 : la droite (AB), sans fin ───────────────────────────────────────
    def points_ab(self):
        return point(A0, "A"), point(B0, "B")

    def ecran_droite(self):
        self.ecran("02-droite")
        pa, pb = self.points_ab()
        ba, bb = borne(0.9).next_to(pa[0], UP, buff=0.08), borne(0.9).next_to(pb[0], UP, buff=0.08)
        self.au_mot("Deux bornes")
        self.play(FadeIn(ba, shift=DOWN * 0.2), FadeIn(bb, shift=DOWN * 0.2), run_time=0.4)
        self.au_mot("A et B. La")
        self.play(FadeIn(pa, scale=1.3), FadeIn(pb, scale=1.3), run_time=0.4)
        xl = 0.6
        self.au_mot("La droite A B")
        l1 = self.ligne([("La droite", WHITE), ("(AB)", DROITE_C)], 46)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec des parenthèses")
        l2 = self.t("avec des parenthèses", 36, GRAY_B)
        self.col(l2, 1.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.3)
        self.insister(l1[1], 1.35, 0.25)
        d = droite_par(A0, B0, -6.55, 6.55)
        self.au_mot("Elle passe par A")
        self.play(Create(d), FadeOut(ba), FadeOut(bb), run_time=0.4)
        self.bring_to_front(pa, pb)
        self.au_mot("par A et")
        self.play(Indicate(pa, scale_factor=1.5), run_time=0.35)
        self.au_mot("par B,")
        self.play(Indicate(pb, scale_factor=1.5), run_time=0.35)
        self.au_mot("elle ne s'arrête")
        l3 = self.t("Elle ne s'arrête jamais.", 36, DROITE_C)
        self.col(l3, 0.75, xl)
        fl = pointes(d)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(fl, scale=1.5), run_time=0.4)
        self.play(Wiggle(fl), run_time=0.6)
        self.au_mot("On ne peut pas")
        l4 = self.bloc(["On ne peut pas", "la mesurer !"], 38, ROUGE_ERREUR)
        self.col(l4, -2.4, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 03 : le segment [AB] ────────────────────────────────────────────────
    def ecran_segment(self):
        self.ecran("03-segment")
        pa, pb = self.points_ab()
        d = droite_par(A0, B0, -6.55, 6.55).set_stroke(opacity=0.3)
        self.add(d, pa, pb)
        xl = 0.6
        self.au_mot("Le segment A B")
        l1 = self.ligne([("Le segment", WHITE), ("[AB]", SEGMENT_C)], 46)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec des crochets")
        l2 = self.t("avec des crochets", 36, GRAY_B)
        self.col(l2, 1.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.3)
        self.insister(l1[1], 1.35, 0.25)
        s = segment(A0, B0)
        self.au_mot("C'est le morceau")
        l3 = self.bloc(["Le morceau de droite", "qui va de A à B."], 36)
        self.col(l3, 0.55, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("qui va de A")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(s), run_time=0.9)
        self.bring_to_front(pa, pb)
        self.au_mot("Il a deux bouts")
        l4 = self.t("Deux bouts : A et B.", 36, SEGMENT_C)
        self.col(l4, -2.3, xl)
        bt = bouts(A0, B0)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(bt), run_time=0.4)
        self.au_mot("A et B.")
        self.play(Indicate(pa, scale_factor=1.5), Indicate(pb, scale_factor=1.5), run_time=0.5)
        self.attendre_voix()

    # ── 04 : la longueur AB ─────────────────────────────────────────────────
    def ecran_longueur(self):
        self.ecran("04-longueur")
        pa, pb = self.points_ab()
        s = segment(A0, B0)
        self.add(s, pa, pb)
        xl = 0.6
        self.au_mot("A B, sans rien")
        l1 = self.ligne([("AB", LONGUEUR_C), ("sans rien autour :", WHITE)], 44, buff=0.3)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.insister(l1[0], 1.35, 0.25)
        self.au_mot("c'est un nombre")
        l2 = self.t("c'est un nombre,", 36)
        self.col(l2, 1.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("la longueur du")
        l3 = self.t("la longueur du segment.", 36, LONGUEUR_C)
        self.col(l3, 1.15, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(s, color=LONGUEUR_C, scale_factor=1.05), run_time=0.4)
        le = lea(0.62).move_to(P(-6.0, -2.3))
        r = ruban(A0, B0)
        self.au_mot("Léa mesure")
        self.play(FadeIn(le, shift=UP * 0.2), run_time=0.35)
        self.play(GrowFromEdge(r, LEFT), run_time=0.9)
        self.au_mot("50 mètres")
        res = self.gros("AB = 50 m", LONGUEUR_C, 54)
        self.col(res, 0.05, xl)
        acc = accolade(A0, B0, "50 m", UP, buff=0.25)
        self.play(FadeIn(res, scale=1.2), FadeIn(acc, shift=DOWN * 0.1), run_time=0.45)
        self.insister(res, 1.12, 0.25)
        self.au_mot("C'est la distance")
        l4 = self.bloc(["C'est la distance", "entre A et B."], 36, JAUNE_TITRE)
        self.col(l4, -2.3, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.4, 1.45), P(-1.8, 1.45)
        fig = VGroup(segment(a, b), point(a, "A", fs=34), point(b, "B", fs=34),
                     hors_audit(accolade(a, b, "7 cm", UP, fs=30, buff=0.2)))

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        self.question_gauche("05-question", "05b-reponse",
                             ["Le segment [AB]", "mesure 7 cm.", "Comment l'écrire ?"],
                             [self.choix("[AB] = 7 cm"), self.choix("AB = 7 cm"), self.choix("(AB) = 7 cm")], 1,
                             ["Une longueur est un nombre :", "on écrit AB, sans crochets.", "AB = 7 cm."],
                             0.2, mot_q="Le segment", autres_q=autres_q)

    # ── 06 : le piège ([AB] = 7 cm est faux) ────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        a, b = P(-5.9, -0.6), P(-2.5, -0.6)
        s = segment(a, b)
        pa, pb = point(a, "A"), point(b, "B")
        self.play(Create(s), FadeIn(pa), FadeIn(pb), run_time=0.5)
        xl = -1.2
        self.au_mot("Avec des crochets")
        l0 = self.t("Avec des crochets :", 34, GRAY_B)
        self.col(l0, 2.0, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.3)
        self.au_mot("7 centimètres")
        l1 = self.t("[AB] = 7 cm", 46, ROUGE_ERREUR)
        self.col(l1, 1.25, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("c'est faux")
        barre = Line(l1.get_left() + LEFT * 0.1, l1.get_right() + RIGHT * 0.1, stroke_color=ROUGE_ERREUR,
                     stroke_width=7)
        faux = self.t("faux !", 40, ROUGE_ERREUR).next_to(l1, RIGHT, buff=0.4)
        self.play(Create(barre), FadeIn(faux, scale=1.3), run_time=0.4)
        self.au_mot("Les crochets désignent")
        l2 = self.ligne([("[AB]", SEGMENT_C), ("= le dessin du segment", WHITE)], 34)
        self.col(l2, 0.25, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("le dessin")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Indicate(s, color=SEGMENT_C, scale_factor=1.06), run_time=0.45)
        self.au_mot("Sans rien autour")
        l3 = self.ligne([("AB", LONGUEUR_C), ("= sa longueur", LONGUEUR_C)], 40)
        self.col(l3, -1.2, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.35)
        self.insister(l3[0], 1.3, 0.2)
        self.au_mot("sa longueur")
        acc = hors_audit(accolade(a, b, "7 cm", UP, buff=0.2))
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(acc, shift=DOWN * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.4, 1.0), P(-1.8, 1.0)
        s = segment(a, b)
        ch = chemin_courbe(a, b, 1.3)
        fig = VGroup(ch, s, point(a, "A", fs=34), point(b, "B", fs=34))

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        def apres(sc):
            sc.play(FadeOut(ch), Indicate(s, color=VERT_OK, scale_factor=1.06), run_time=0.45)

        self.question_gauche("07-question", "07b-reponse",
                             ["Qu'est-ce que la distance", "entre deux points A et B ?"],
                             [self.choix("la longueur de [AB]"),
                              self.choix("la longueur de (AB)"),
                              self.choix("n'importe quel chemin")], 0,
                             ["La longueur du segment [AB] :", "en ligne droite.", "Une droite n'a pas",
                              "de longueur."],
                             0.0, mot_q="Qu'est-ce", autres_q=autres_q, autres_r=apres)

    # ── 08 : le défi (C sur [AB]) ───────────────────────────────────────────
    A8, B8 = P(-5.9, 0.4), P(-1.1, 0.4)

    def c8(self):
        return self.A8 + (self.B8 - self.A8) * 0.4

    def figure_defi(self):
        a, b, c = self.A8, self.B8, self.c8()
        return segment(a, b), point(a, "A"), point(b, "B"), point(c, "C", couleur=JAUNE_TITRE)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        s, pa, pb, pc = self.figure_defi()
        self.play(Create(s), FadeIn(pa), FadeIn(pb), run_time=0.5)
        xl = 0.5
        self.au_mot("Léa place une borne C")
        l1 = self.ligne([("Une borne C", JAUNE_TITRE), ("sur [AB].", WHITE)], 36)
        self.col(l1, 2.15, xl)
        bc = borne(0.8).next_to(pc[0], UP, buff=0.06)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(pc, scale=1.3), FadeIn(bc, shift=DOWN * 0.2), run_time=0.45)
        self.au_mot("20 mètres")
        l2 = self.t("AC = 20 m", 40)
        self.col(l2, 1.35, xl)
        acc1 = accolade(self.A8, self.c8(), "20 m", UP, fs=30, buff=0.75)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(acc1), run_time=0.4)
        self.au_mot("50 mètres")
        l3 = self.t("AB = 50 m", 40)
        self.col(l3, 0.6, xl)
        acc2 = accolade(self.A8, self.B8, "50 m", DOWN, fs=30, buff=0.75)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(acc2), run_time=0.4)
        self.au_mot("Combien mesure")
        q = self.ligne([("CB = ?", JAUNE_TITRE)], 50)
        self.col(q, -0.35, xl)
        acc3 = accolade(self.c8(), self.B8, "?", UP, fs=36, couleur=JAUNE_TITRE, buff=0.75)
        self.play(FadeIn(q, scale=1.2), FadeIn(acc3), run_time=0.45)
        self.pause_defi(y=-1.6)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        s, pa, pb, pc = self.figure_defi()
        acc1 = hors_audit(accolade(self.A8, self.c8(), "20 m", UP, fs=30, buff=0.75))
        acc2 = hors_audit(accolade(self.A8, self.B8, "50 m", DOWN, fs=30, buff=0.75))
        self.add(s, pa, pb, pc, acc1, acc2)
        xl = 0.5
        self.au_mot("C est sur le segment")
        l1 = self.t("C est sur [AB] :", 36, JAUNE_TITRE)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(pc, scale_factor=1.4), run_time=0.4)
        self.au_mot("A C plus C B")
        l2 = self.t("AC + CB = AB", 42)
        self.col(l2, 1.4, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("20 plus")
        l3 = self.ligne([("20 +", BLEU_D), ("30", VERT_OK), ("= 50", BLEU_D)], 46, buff=0.25)
        self.col(l3, 0.5, xl)
        aligner_base(l3)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("30 égale")
        self.play(FadeIn(l3[1], scale=1.3), run_time=0.25)
        self.au_mot("50. Donc")
        self.play(FadeIn(l3[2], shift=UP * 0.1), run_time=0.25)
        self.au_mot("C B égale 30")
        res = self.gros("CB = 30 m", fs=50)
        self.col(res, -0.6, xl)
        acc3 = accolade(self.c8(), self.B8, "30 m", UP, fs=30, couleur=VERT_OK, buff=0.75)
        self.play(FadeIn(res, scale=1.2), FadeIn(acc3), run_time=0.45)
        self.insister(res, 1.1, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        d = Line(P(-1.6, 0), P(1.6, 0), stroke_color=DROITE_C, stroke_width=6)
        f1 = VGroup(d, pointes(d, t=0.16), croix(P(-0.7, 0)), croix(P(0.7, 0)))
        s2 = VGroup(segment(P(-0.9, 0), P(0.9, 0)), bouts(P(-0.9, 0), P(0.9, 0)))
        s3 = VGroup(segment(P(-0.9, 0), P(0.9, 0)), hors_audit(accolade(P(-0.9, 0), P(0.9, 0), "AB", UP,
                                                                         fs=28, buff=0.15)))
        fig = VGroup(f1, s2, s3).arrange(DOWN, buff=0.75)
        lignes = self.finale_gauche(fig, textes=[
            ("(AB) : la droite, sans fin.",),
            ("[AB] : le segment.",),
            ("AB : sa longueur,", "la distance entre A et B.")],
            fs=34, xl=-2.4)
        self.add(fig)
        self.au_mot("Avec des parenthèses")
        self.montrer_ligne(lignes[0], Indicate(f1, scale_factor=1.05))
        self.au_mot("Avec des crochets")
        self.montrer_ligne(lignes[1], Indicate(s2, scale_factor=1.05))
        self.au_mot("A B tout seul")
        self.montrer_ligne(lignes[2], Indicate(s3, scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_droite()
        self.ecran_segment()
        self.ecran_longueur()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.page_abonnement("10-abonne")
