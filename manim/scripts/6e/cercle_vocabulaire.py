# cercle_vocabulaire.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, CERCLE C1 : LE VOCABULAIRE DU CERCLE (micro cercle_vocabulaire),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-cercle-vocabulaire-short (compas écarté de 30 : 15).
# Décor et métier : Jade, PIZZAÏOLA. Q1 A (rayon 4 → diamètre 8), Q2 B (un diamètre).
# Voix : manim/voix/6e-cercle-vocabulaire.json (validée le 30/11, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:vocabulaire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/cercle_vocabulaire.py CercleVocabulaire6e
# python -m manim render -qh --disable_caching manim/scripts/6e/cercle_vocabulaire.py CercleVocabulaire6e -o eleveai-maths-6e-cercle-vocabulaire --media_dir manim/scripts/6e/media-cercle-01
# Sortie : manim/sorties/6e/maths/cercle/01-vocabulaire/eleveai-maths-6e-cercle-vocabulaire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F403


def pt(c, r, a):
    return np.array(c) + r * np.array([np.cos(a), np.sin(a), 0])


class CercleVocabulaire6e(PaysageCercle6e):
    nom_voix = "6e-cercle-vocabulaire"
    fichier_marques = "cercle_vocabulaire_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le vocabulaire du cercle", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Le vocabulaire du cercle")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c = P(3.0, 0.4)
        r = 1.45
        q = self.bloc(["Centre, rayon,", "diamètre,", "cercle ou disque ?"], 38)
        q.move_to(P(0, 0.4)).align_to(P(-6.2, 0), LEFT)
        o = centre_pt(c)
        cer = bord(c, r)
        ray = seg(c, pt(c, r, 0.6))
        dia = seg(pt(c, r, PI + 2.2), pt(c, r, 2.2), DIAM_C)
        self.au_mot("Centre")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(o, scale=1.4), Create(cer), run_time=0.5)
        self.au_mot("rayon")
        self.play(Create(ray), run_time=0.35)
        self.au_mot("diamètre")
        self.play(FadeIn(q[1], shift=UP * 0.2), Create(dia), run_time=0.4)
        self.au_mot("entre un cercle")
        self.play(FadeIn(q[2], shift=UP * 0.2), run_time=0.3)
        self.au_mot("un disque")
        self.play(FadeIn(disque(c, r), run_time=0.5))
        self.attendre_voix(marge=0.6)

    # ── 01 : Jade, pizzaïola ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        jd = jade(1.3).move_to(P(-5.0, 0.0))
        self.au_mot("Voici Jade")
        nom = self.t("Jade", 40, BLEU_CALCUL).next_to(jd, UP, buff=0.35)
        self.play(FadeIn(jd, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est pizzaïola")
        met = self.t("pizzaïola", 30, BLEU_CALCUL).next_to(jd, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        c = P(1.2, 0.3)
        pz = pizza(2.3, c)
        self.au_mot("Elle étale")
        self.play(GrowFromCenter(pz), run_time=0.8)
        self.au_mot("bien ronde")
        self.play(Indicate(pz, color=JAUNE_TITRE, scale_factor=1.04), run_time=0.45)
        self.au_mot("en parts égales")
        coupes = VGroup(*[Line(c, pt(c, 2.3, a), color=WHITE, stroke_width=5) for a in np.linspace(0, TAU, 8,
                                                                                                    endpoint=False)])
        self.play(LaggedStart(*[Create(x) for x in coupes], lag_ratio=0.2), run_time=1.2)
        self.au_mot("du centre")
        o = Dot(c, radius=0.14, color=CENTRE_C)
        lab = self.t("le centre", 36, CENTRE_C).move_to(P(5.0, 2.4))
        fl = Arrow(lab.get_bottom(), c + UR * 0.15, color=CENTRE_C, buff=0.12, stroke_width=5)
        self.play(FadeIn(o, scale=2), FadeIn(lab, shift=DOWN * 0.1), GrowArrow(fl), run_time=0.45)
        self.play(Indicate(o, scale_factor=1.8, color=CENTRE_C), run_time=0.5)
        self.attendre_voix()

    # ── 02 : le centre et le rayon ──────────────────────────────────────────
    def ecran_centre_rayon(self):
        self.ecran("02-centre-rayon")
        c, r = P(-3.4, -0.1), 2.35
        pz = pizza(r, c).set_opacity(0.4)
        self.add(pz)
        xl = 0.45
        self.au_mot("Le centre O")
        o = centre_pt(c, sens=DL)
        l1 = self.ligne([("Le centre O :", CENTRE_C), ("au milieu", CENTRE_C)], 38)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(o, scale=1.6), run_time=0.35)
        self.au_mot("au milieu")
        self.play(FadeIn(l1[1], shift=UP * 0.1), Indicate(o, scale_factor=1.5), run_time=0.4)
        self.au_mot("Un rayon")
        l2 = self.ligne([("Un rayon :", RAYON_C), ("du centre au bord", RAYON_C)], 36)
        self.col(l2, 1.45, xl)
        a0 = 0.35
        ray = seg(c, pt(c, r, a0), RAYON_C, 9)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("du centre jusqu'au bord")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(ray), run_time=0.6)
        self.au_mot("15 centimètres")
        l3 = self.ligne([("Rayon :", WHITE), ("15 cm", RAYON_C)], 40)
        self.col(l3, 0.35, xl)
        e15 = etiquette_seg("15 cm", c, pt(c, r, a0), 32, RAYON_C, cote=1)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(e15, scale=1.3), run_time=0.4)
        self.insister(l3[1], 1.15, 0.25)
        self.au_mot("Tous les rayons")
        l4 = self.bloc(["Tous les rayons ont", "la même longueur."], 36, JAUNE_TITRE)
        self.col(l4, -1.0, xl)
        autres = VGroup(*[seg(c, pt(c, r, a0 + k * TAU / 6), RAYON_C, 7) for k in range(1, 6)])
        self.play(FadeIn(l4[0], shift=UP * 0.1), LaggedStart(*[Create(x) for x in autres], lag_ratio=0.25),
                  run_time=1.0)
        self.au_mot("la même longueur")
        self.play(FadeIn(l4[1], shift=UP * 0.1), Indicate(VGroup(ray, autres), color=RAYON_C, scale_factor=1.04),
                  run_time=0.5)
        self.attendre_voix()

    # ── 03 : le diamètre ────────────────────────────────────────────────────
    def ecran_diametre(self):
        self.ecran("03-diametre")
        c, r = P(-3.4, -0.1), 2.35
        pz = pizza(r, c).set_opacity(0.4)
        o = centre_pt(c, sens=DOWN)
        self.add(pz, o)
        xl = 0.45
        a = PI + 0.25
        p1, p2 = pt(c, r, a), pt(c, r, a + PI)
        self.au_mot("Un diamètre")
        l1 = self.bloc(["Un diamètre :", "il passe par le centre."], 36, DIAM_C)
        self.col(l1, 2.6, xl)
        dia = seg(p1, p2, DIAM_C, 9)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("traverse la pizza")
        self.play(Create(dia), run_time=0.8)
        self.au_mot("en passant par le centre")
        self.play(FadeIn(l1[1], shift=UP * 0.1), Indicate(o, scale_factor=1.6), run_time=0.45)
        self.au_mot("Il vaut deux rayons")
        l2 = self.t("Il vaut deux rayons :", 36)
        self.col(l2, 1.25, xl)
        r1 = seg(p1, c, RAYON_C, 9)
        r2 = seg(c, p2, RAYON_C, 9)
        e1 = etiquette_seg("15 cm", p1, c, 30, RAYON_C, cote=1)
        e2 = etiquette_seg("15 cm", c, p2, 30, RAYON_C, cote=1)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("15 plus 15")
        l3 = self.ligne([("15 + 15", BLEU_D), ("= 30 cm", DIAM_C)], 44, buff=0.3)
        self.col(l3, 0.3, xl)
        self.play(FadeIn(l3[0], scale=1.2), Create(r1), FadeIn(e1), run_time=0.35)
        self.play(Create(r2), FadeIn(e2), run_time=0.3)
        self.au_mot("30 centimètres")
        e30 = etiquette_seg("30 cm", p1, p2, 34, DIAM_C, cote=-1, buff=0.75)
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeOut(r1), FadeOut(r2), FadeIn(e30, scale=1.3), run_time=0.4)
        self.insister(l3[1], 1.15, 0.25)
        self.au_mot("Le diamètre est le double")
        l4 = self.bloc(["Le diamètre est", "le double du rayon."], 38, JAUNE_TITRE)
        self.col(l4, -0.9, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("le double du rayon")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 04 : le cercle et le disque ─────────────────────────────────────────
    def ecran_cercle_disque(self):
        self.ecran("04-cercle-disque")
        r = 1.75
        cg, cd = P(-3.3, 0.25), P(3.3, 0.25)
        pg, pd = pizza(r, cg).set_opacity(0.3), pizza(r, cd).set_opacity(0.3)
        self.add(pg, pd)
        self.au_mot("Le cercle")
        t1 = self.t("Le cercle", 44, BORD_C).move_to(P(-3.3, 2.75))
        cer = bord(cg, r, BORD_C, 14)
        self.play(FadeIn(t1, shift=DOWN * 0.1), run_time=0.3)
        self.au_mot("seulement le bord")
        s1 = self.t("seulement le bord", 34, BORD_C).move_to(P(-3.3, -2.05))
        self.play(Create(cer), FadeIn(s1, shift=UP * 0.1), run_time=0.8)
        self.au_mot("la croûte")
        s1b = self.t("la croûte", 34, GRAY_B).next_to(s1, DOWN, buff=0.15)
        self.play(FadeIn(s1b, shift=UP * 0.1), Indicate(cer, color=BORD_C, scale_factor=1.05), run_time=0.45)
        self.au_mot("Le disque")
        t2 = self.t("Le disque", 44, DISQUE_C).move_to(P(3.3, 2.75))
        self.play(FadeIn(t2, shift=DOWN * 0.1), run_time=0.3)
        self.au_mot("toute la surface")
        dq = disque(cd, r, DISQUE_C, 0.75)
        s2 = self.t("toute la surface", 34, DISQUE_C).move_to(P(3.3, -2.05))
        self.play(GrowFromCenter(dq), FadeIn(s2, shift=UP * 0.1), run_time=0.7)
        self.au_mot("avec la garniture")
        s2b = self.t("avec la garniture", 34, GRAY_B).next_to(s2, DOWN, buff=0.15)
        self.play(FadeIn(s2b, shift=UP * 0.1), pd.animate.set_opacity(1), dq.animate.set_opacity(0.35), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.45), 1.3
        cer = bord(c, r, BORD_C, 7)
        o = centre_pt(c, sens=DOWN, fs=28)
        ray = seg(c, pt(c, r, 0.0), RAYON_C, 7)
        e4 = etiquette_seg("4 cm", c, pt(c, r, 0.0), 26, RAYON_C, cote=1, buff=0.14)

        def h0(sc):
            sc.play(Create(cer), FadeIn(o), run_time=0.35)

        def h1(sc):
            sc.play(Create(ray), FadeIn(e4), run_time=0.3)

        def apres(sc):
            d = seg(pt(c, r, PI), pt(c, r, 0.0), DIAM_C, 7)
            sc.play(Create(d), run_time=0.35)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un cercle a un rayon", "de 4 cm.", "Combien mesure", "son diamètre ?"],
                             [self.choix("8 cm"), self.choix("2 cm"), self.choix("4 cm")], 0,
                             ["Le diamètre est", "le double du rayon :", "4 × 2 = 8 cm."],
                             -0.15, couper={2: ("4 × 2", "= 8 cm.")}, mot_q="Un cercle",
                             hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (on écarte le compas du rayon) ────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        c = P(-3.6, -0.55)
        u = 0.3  # 1 cm = 0,3 unité
        xl = 0.2
        self.au_mot("diamètre 10")
        l1 = self.ligne([("Un cercle de diamètre", JAUNE_TITRE), ("10 cm :", DIAM_C)], 36)
        self.col(l1, 2.1, xl)
        cer_vise = DashedVMobject(Circle(radius=5 * u, color=GRAY_B, stroke_width=4).move_to(c), num_dashes=40)
        d10 = seg(c + LEFT * 5 * u, c + RIGHT * 5 * u, DIAM_C, 7)
        e10 = etiquette_seg("10 cm", c + LEFT * 5 * u, c + RIGHT * 5 * u, 28, DIAM_C, cote=-1, buff=0.22)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(cer_vise), Create(d10), FadeIn(e10), run_time=0.6)
        self.au_mot("on n'écarte pas")
        l2 = self.bloc(["on n'écarte pas", "le compas de 10 !"], 36, ROUGE_ERREUR)
        self.col(l2, 1.05, xl)
        faux = compas(10 * u, 1.6).shift(c)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("compas de 10")
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(faux), run_time=0.35)
        trop = Circle(radius=10 * u, color=ROUGE_ERREUR, stroke_width=5).move_to(c)
        barre = Cross(faux, stroke_color=ROUGE_ERREUR, stroke_width=8)
        self.play(Create(trop), run_time=0.6)
        self.play(Create(barre), run_time=0.3)
        self.au_mot("On l'écarte du rayon")
        l3 = self.t("On l'écarte du rayon :", 36, RAYON_C)
        self.col(l3, -0.3, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeOut(faux), FadeOut(barre), FadeOut(trop), FadeOut(d10),
                  FadeOut(e10), run_time=0.4)
        self.au_mot("10 divisé par 2")
        l4 = self.ligne([("10 ÷ 2", BLEU_D), ("= 5 cm", VERT_OK)], 46, buff=0.3)
        self.col(l4, -1.3, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.3)
        self.au_mot("5 centimètres")
        self.play(FadeIn(l4[1], shift=UP * 0.1), run_time=0.3)
        ray = seg(c, c + RIGHT * 5 * u, RAYON_C, 7)
        e5 = etiquette_seg("5 cm", c, c + RIGHT * 5 * u, 28, RAYON_C, cote=1, buff=0.16)
        self.play(Create(ray), FadeIn(e5), run_time=0.3)
        tracer_au_compas(self, c, 5 * u, BORD_C, run_time=1.4, h=1.4)
        self.insister(l4[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.85), 1.15
        cer = bord(c, r, BORD_C, 7)
        o = centre_pt(c, sens=DOWN, fs=26)
        sg = seg(pt(c, r, PI + 0.5), pt(c, r, 0.5), DIAM_C, 7)
        qm = hors_audit(Text("?", font_size=40, color=JAUNE_TITRE, weight=BOLD)).next_to(cer, RIGHT, buff=0.25)

        def h1(sc):
            sc.play(Create(cer), FadeIn(o), run_time=0.35)

        def h2(sc):
            sc.play(Create(sg), FadeIn(qm), run_time=0.4)

        def apres(sc):
            sc.play(Indicate(sg, color=DIAM_C, scale_factor=1.08), FadeOut(qm), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un segment joint", "deux points du cercle", "en passant par le centre.",
                              "Comment s'appelle-t-il ?"],
                             [self.choix("un rayon"), self.choix("un diamètre"), self.choix("un arc")], 1,
                             ["Il passe par le centre", "et touche le cercle", "des deux côtés :",
                              "c'est un diamètre.", "Un rayon s'arrête", "au centre."],
                             0.4, mot_q="Un segment", hooks={1: h1, 2: h2}, autres_r=apres)

    # ── 08 : le défi (le plateau de 36 cm) ──────────────────────────────────
    def plateau(self):
        c = P(-3.5, -0.1)
        pl = Circle(radius=2.1, fill_color="#334155", fill_opacity=1, stroke_color="#94a3b8", stroke_width=6).move_to(c)
        return c, VGroup(pl)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        c, pl = self.plateau()
        xl = 0.4
        self.au_mot("un plateau rond")
        l1 = self.ligne([("Un plateau rond :", GRAY_B), ("36 cm", DIAM_C)], 36)
        self.col(l1, 2.2, xl)
        l1b = self.t("de diamètre.", 34, DIAM_C)
        self.col(l1b, 1.6, xl)
        self.play(FadeIn(pl, scale=0.9), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("36 centimètres")
        d = seg(c + LEFT * 2.1, c + RIGHT * 2.1, DIAM_C, 8)
        e36 = etiquette_seg("36 cm", c + LEFT * 2.1, c + RIGHT * 2.1, 32, DIAM_C, cote=-1, buff=0.25)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(d), FadeIn(e36), run_time=0.5)
        self.au_mot("de diamètre")
        self.play(FadeIn(l1b, shift=UP * 0.1), run_time=0.3)
        self.au_mot("tracer un cercle")
        l2 = self.bloc(["Elle veut tracer un cercle", "de la même taille au compas."], 32)
        self.col(l2, 0.75, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("au compas")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("De combien")
        q = self.bloc(["De combien écarte-t-elle", "son compas ?"], 38, JAUNE_TITRE)
        self.col(q, -0.45, xl)
        cp = compas(2.1, 1.7).shift(c)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(c + RIGHT * 1.05 + UP * 0.55)
        self.play(FadeIn(q, shift=UP * 0.1), FadeIn(cp), FadeIn(qm, scale=1.3), run_time=0.5)
        self.pause_defi(y=-2.15)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        c, pl = self.plateau()
        d = seg(c + LEFT * 2.1, c + RIGHT * 2.1, DIAM_C, 8)
        e36 = etiquette_seg("36 cm", c + LEFT * 2.1, c + RIGHT * 2.1, 32, DIAM_C, cote=-1, buff=0.25)
        self.add(pl, d, e36)
        xl = 0.4
        self.au_mot("Le compas s'écarte du rayon")
        l1 = self.t("Le compas s'écarte du rayon :", 34, RAYON_C)
        self.col(l1, 2.2, xl)
        ray = seg(c, c + RIGHT * 2.1, RAYON_C, 9)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(ray), run_time=0.45)
        self.au_mot("la moitié du diamètre")
        l2 = self.t("la moitié du diamètre.", 34)
        self.col(l2, 1.45, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(d, color=DIAM_C, scale_factor=1.04), run_time=0.4)
        self.au_mot("36 divisé par 2")
        l3 = self.ligne([("36 ÷ 2", BLEU_D), ("= 18 cm", VERT_OK)], 48, buff=0.45)   # à 0,3 on lisait « 2= »
        self.col(l3, 0.4, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("18 centimètres")
        e18 = etiquette_seg("18 cm", c, c + RIGHT * 2.1, 30, RAYON_C, cote=1, buff=0.2)
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(e18, scale=1.3), run_time=0.35)
        self.insister(l3[1], 1.15, 0.25)
        tracer_au_compas(self, c, 2.1, BORD_C, run_time=1.6, h=1.1)  # h=1.7 : le manche sortait en haut (HD 158,5 s)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c, r = ORIGIN, 1.45
        fig = VGroup(disque(c, r, DISQUE_C, 0.3), bord(c, r, BORD_C, 7), seg(c, pt(c, r, 0.5), RAYON_C, 7),
                     seg(pt(c, r, PI + 2.4), pt(c, r, 2.4), DIAM_C, 7), Dot(c, radius=0.09, color=CENTRE_C))
        lignes = self.finale_gauche(fig, textes=[
            ("Le centre :", "au milieu."),
            ("Le rayon :", "du centre au bord."),
            ("Le diamètre :", "par le centre, il vaut deux rayons."),
            ("Le cercle : le bord ;", "le disque : toute la surface.")],
            fs=30, xl=-2.6)
        self.add(fig)
        self.au_mot("Le centre")
        self.montrer_ligne(lignes[0], Indicate(fig[4], scale_factor=1.8))
        self.au_mot("Le rayon")
        self.montrer_ligne(lignes[1], Indicate(fig[2], scale_factor=1.1))
        self.au_mot("Le diamètre")
        self.montrer_ligne(lignes[2], Indicate(fig[3], scale_factor=1.1))
        self.au_mot("Le cercle est le bord")
        self.montrer_ligne(lignes[3], Indicate(fig[1], scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_centre_rayon()
        self.ecran_diametre()
        self.ecran_cercle_disque()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
