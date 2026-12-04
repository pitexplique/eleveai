# quadri_distinguer.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q3 : CE QUI DISTINGUE RECTANGLE, LOSANGE, CARRÉ
# (micro quadrilatere_distinguer), AVEC VOIX. Paysage 16:9, CEINTURE VERTE.
# Short jumeau : 6e-quadri-distinguer-short (« Les deux cadres de fenêtre »).
# Décor et métier : Liam, VITRIER (trois vitres : un rectangle, un losange, un carré ; le tableau des propriétés).
# Q1 C (le carré a en plus 4 côtés égaux), Q2 B (le carré a en plus 4 angles droits). Piège : le losange n'est pas
# un carré mal dessiné. Défi : vitre de 60 cm × 60 cm à 4 angles droits → rectangle, et plus précisément carré.
# Voix : manim/voix/6e-quadri-distinguer.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:distinguer
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_distinguer.py QuadriDistinguer6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh distinguer QuadriDistinguer6e 03
# Sortie : manim/sorties/6e/maths/quadrilateres/03-distinguer/eleveai-maths-6e-quadri-distinguer.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_6e_commun import *  # noqa: E402,F403

VITRE_C = "#7dd3fc"   # le verre
RECT_C = "#60a5fa"
LOS_C = "#f472b6"
CAR_C = "#facc15"


def vitre(pts, couleur=VITRE_C):
    """Une vitre : le verre bleuté, un cadre clair et deux reflets blancs."""
    v = Polygon(*pts, fill_color=couleur, fill_opacity=0.3, stroke_color=couleur, stroke_width=7)
    c = centre(pts)
    d = np.array(pts[3], dtype=float) - np.array(pts[0], dtype=float)
    e = np.array(pts[1], dtype=float) - np.array(pts[0], dtype=float)
    ref = VGroup(Line(c - 0.28 * e + 0.05 * d, c - 0.1 * e + 0.3 * d, stroke_color=WHITE, stroke_width=4, stroke_opacity=0.6),
                 Line(c - 0.12 * e + 0.0 * d, c + 0.02 * e + 0.2 * d, stroke_color=WHITE, stroke_width=3, stroke_opacity=0.5))
    return VGroup(v, ref)


def v_rect(c, w=3.0, h=1.75, droits=True, cotes=(0, 0, 0, 0)):
    p = pts_rect(c, w, h)
    return p, VGroup(vitre(p, RECT_C), codages(p, (0, 1, 2, 3) if droits else (), cotes, "rectangle"))


def v_carre(c, s=2.0, droits=True, cotes=(0, 0, 0, 0)):
    p = pts_carre(c, s)
    return p, VGroup(vitre(p, CAR_C), codages(p, (0, 1, 2, 3) if droits else (), cotes, "carré"))


def v_los(c, dx=1.35, dy=0.85, cotes=(1, 1, 1, 1)):
    p = pts_losange(c, dx, dy)
    return p, VGroup(vitre(p, LOS_C), codages(p, (), cotes, "losange"))


def coche(c, s=0.3, couleur=VERT_OK):
    c = np.array(c, dtype=float)
    return VMobject(stroke_color=couleur, stroke_width=8).set_points_as_corners(
        [c + P(-0.5, 0) * s, c + P(-0.15, -0.4) * s, c + P(0.55, 0.45) * s])


class QuadriDistinguer6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-distinguer"
    fichier_marques = "quadri_distinguer_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Ce qui les distingue", self.identite, self.ceinture, y_ech=-2.45)
        _, r = v_rect(P(-4.6, 0.35), 2.2, 1.3, cotes=(1, 2, 1, 2))
        _, l = v_los(P(-1.3, 0.35), 1.1, 0.7)
        _, k = v_carre(P(1.9, 0.35), 1.4, cotes=(1, 1, 1, 1))
        self.au_mot("Rectangle")
        self.play(FadeIn(r, scale=0.6), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.4)
        self.au_mot("losange")
        self.play(FadeIn(l, scale=0.6), run_time=0.3)
        self.au_mot("carré")
        self.play(FadeIn(k, scale=0.6), run_time=0.3)
        self.au_mot("ce qui les distingue")
        self.play(Write(titre), run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Liam, vitrier ──────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        li = liam(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Liam")
        nom = self.t("Liam", 40, BLEU_CALCUL).next_to(li, UP, buff=0.35)
        self.play(FadeIn(li, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est vitrier")
        met = self.t("vitrier", 30, BLEU_CALCUL).next_to(li, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("il compare trois vitres")
        t = self.t("Trois vitres :", 40, WHITE).move_to(P(0.9, 2.6))
        self.play(FadeIn(t, shift=UP * 0.1), run_time=0.35)
        xs = (-1.9, 1.15, 4.3)
        _, r = v_rect(P(xs[0], 0.4), 2.4, 1.45, droits=False)
        _, l = v_los(P(xs[1], 0.4), 1.25, 0.8, cotes=(0, 0, 0, 0))
        _, k = v_carre(P(xs[2], 0.4), 1.7, droits=False)
        for mot, x, f, nm, col in (("un rectangle", xs[0], r, "rectangle", RECT_C), ("un losange", xs[1], l, "losange", LOS_C),
                                   ("un carré", xs[2], k, "carré", CAR_C)):
            self.au_mot(mot)
            n = self.t(nm, 38, col).move_to(P(x, -1.15))
            self.play(FadeIn(f, shift=DOWN * 0.4), FadeIn(n, scale=1.2), run_time=0.4)
        self.attendre_voix()

    # ── 02 : rectangle et carré ─────────────────────────────────────────────
    def ecran_rect_carre(self):
        self.ecran("02-rectangle-carre")
        pr, r = v_rect(P(-3.4, 1.0), 3.4, 1.9, droits=False)
        pk, k = v_carre(P(2.9, 1.0), 2.2, droits=False)
        nr = self.t("rectangle", 40, RECT_C).move_to(P(-3.4, 2.75))
        nk = self.t("carré", 40, CAR_C).move_to(P(2.9, 2.75))
        self.add(r, k, nr, nk)
        self.au_mot("4 angles droits")
        ar, ak = codages(pr, (0, 1, 2, 3), (0, 0, 0, 0)), codages(pk, (0, 1, 2, 3), (0, 0, 0, 0))
        l1 = self.t("Tous les deux : 4 angles droits.", 38, DROIT_Q).move_to(P(-0.2, -0.65))
        self.play(Create(ar), Create(ak), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        ck = codage_cotes(pk, (1, 1, 1, 1), lg=0.24, ecart=0.13)
        verifier_codage(pk, (), (1, 1, 1, 1), "carré 02")
        l2 = self.ligne([("Le carré a, en plus,", WHITE), ("4 côtés égaux.", COTE_C)], 38)
        l2.move_to(P(-0.2, -1.5))
        self.au_mot("Mais le carré")
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 côtés égaux")
        self.play(Create(ck), FadeIn(l2[1], shift=UP * 0.1), run_time=0.5)
        self.play(Indicate(ck, color=JAUNE_TITRE, scale_factor=1.4), run_time=0.45)
        self.au_mot("Le rectangle, pas")
        cr = codage_cotes(pr, (1, 2, 1, 2), lg=0.24, ecart=0.13)
        verifier_codage(pr, (), (1, 2, 1, 2), "rectangle 02")
        l3 = self.t("Le rectangle, pas forcément.", 38, RECT_C).move_to(P(-0.2, -2.35))
        self.play(Create(cr), FadeIn(l3, shift=UP * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 03 : losange et carré ───────────────────────────────────────────────
    def ecran_los_carre(self):
        self.ecran("03-losange-carre")
        pl = pts_losange(P(-3.4, 1.0), 1.85, 1.1)
        pk, k = v_carre(P(2.9, 1.0), 2.2, droits=False)
        l_ = vitre(pl, LOS_C)
        nl = self.t("losange", 40, LOS_C).move_to(P(-3.4, 2.75))
        nk = self.t("carré", 40, CAR_C).move_to(P(2.9, 2.75))
        self.add(l_, k, nl, nk)
        self.au_mot("4 côtés égaux")
        cl, ck = codages(pl, (), (1, 1, 1, 1), "losange 03"), codages(pk, (), (1, 1, 1, 1), "carré 03")
        l1 = self.t("Tous les deux : 4 côtés égaux.", 38, COTE_C).move_to(P(-0.2, -0.65))
        self.play(Create(cl), Create(ck), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        ak = coins_droits(pk, taille=0.32)
        verifier_codage(pk, (0, 1, 2, 3), (), "carré 03")
        l2 = self.ligne([("Le carré a, en plus,", WHITE), ("4 angles droits.", DROIT_Q)], 38)
        l2.move_to(P(-0.2, -1.5))
        self.au_mot("Mais le carré")
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 angles droits")
        self.play(Create(ak), FadeIn(l2[1], shift=UP * 0.1), run_time=0.5)
        self.play(Indicate(ak, color=JAUNE_TITRE, scale_factor=1.5), run_time=0.45)
        self.au_mot("Le losange, pas")
        l3 = self.t("Le losange, pas forcément.", 38, LOS_C).move_to(P(-0.2, -2.35))
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(l_, color=LOS_C, scale_factor=1.05), run_time=0.5)
        self.attendre_voix()

    # ── 04 : le tableau de Liam ─────────────────────────────────────────────
    def tableau(self):
        """Le tableau : 2 lignes (propriétés) × 3 colonnes (rectangle, losange, carré)."""
        x0, y0, wl, wc, h = -6.3, 2.0, 4.2, 2.65, 1.1
        cases = VGroup()
        ent = VGroup()
        for j, (s, col) in enumerate((("rectangle", RECT_C), ("losange", LOS_C), ("carré", CAR_C))):
            x = x0 + wl + wc * (j + 0.5)
            ent.add(hors_audit(self.t(s, 34, col)).move_to(P(x, y0 + 0.5)))
        lig = VGroup()
        for i, (s, col) in enumerate((("4 angles droits", DROIT_Q), ("4 côtés égaux", COTE_C))):
            y = y0 - h * (i + 0.5)
            lig.add(self.t(s, 34, col).move_to(P(x0 + wl / 2, y)))
            for j in range(4):
                w = wl if j == 0 else wc
                x = x0 + (w / 2 if j == 0 else wl + wc * (j - 0.5))
                cases.add(Rectangle(width=w, height=h, stroke_color=GRAY_B, stroke_width=3).move_to(P(x, y)))
        centres = [[P(x0 + wl + wc * (j + 0.5), y0 - h * (i + 0.5)) for j in range(3)] for i in range(2)]
        return cases, ent, lig, centres

    def ecran_tableau(self):
        self.ecran("04-tableau")
        cases, ent, lig, cen = self.tableau()
        self.au_mot("Liam fait un tableau")
        self.play(Create(cases), FadeIn(ent), run_time=0.7)
        pf = lambda p: hors_audit(Text("pas forcément", font_size=24, color=GRAY_B, slant=ITALIC)).move_to(p)
        self.au_mot("4 angles droits")
        self.play(FadeIn(lig[0], shift=RIGHT * 0.2), run_time=0.3)
        self.au_mot("le rectangle et le carré")
        self.play(Create(coche(cen[0][0])), Create(coche(cen[0][2])), FadeIn(pf(cen[0][1])), run_time=0.5)
        self.au_mot("4 côtés égaux")
        self.play(FadeIn(lig[1], shift=RIGHT * 0.2), run_time=0.3)
        self.au_mot("le losange et le carré")
        self.play(Create(coche(cen[1][1])), Create(coche(cen[1][2])), FadeIn(pf(cen[1][0])), run_time=0.5)
        self.au_mot("Le carré a les deux")
        cad = SurroundingRectangle(VGroup(ent[2], *[Dot(cen[i][2]) for i in range(2)]), color=CAR_C, buff=0.45,
                                   stroke_width=6)
        l = self.t("Le carré a les deux !", 42, CAR_C).move_to(P(-0.3, -1.25))
        self.play(Create(cad), FadeIn(l, shift=UP * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C : 4 côtés égaux) ─────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        pr, r = v_rect(P(-4.9, 2.0), 2.0, 1.15)
        pk, k = v_carre(P(-2.0, 2.0), 1.3)

        def h0(sc):
            sc.play(FadeIn(k), FadeIn(r), run_time=0.35)

        def apres(sc):
            ck = codages(pk, (), (1, 1, 1, 1), "carré Q1")
            sc.play(Create(ck), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["Qu'est-ce qu'un carré a,", "et qu'un rectangle", "n'a pas forcément ?"],
                             [self.choixn(["4 angles droits"], 30), self.choixn(["4 sommets"], 30),
                              self.choixn(["4 côtés égaux"], 30)], 2,
                             ["Tous les deux ont", "4 angles droits et 4 sommets.", "Seul le carré a forcément",
                              "4 côtés égaux."],
                             0.05, mot_q="Qu'est-ce qu'un carré", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (le losange n'est pas un carré raté) ──────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        pl, l = v_los(P(-3.6, -0.3), 2.0, 1.25)
        self.add(l)
        xl = 0.5
        self.au_mot("Un losange n'est pas")
        l1 = self.bloc(["Un losange n'est pas", "un carré mal dessiné."], 40)
        self.col(l1, 1.75, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("Il a vraiment 4 côtés égaux")
        l2 = self.t("Il a vraiment 4 côtés égaux.", 38, COTE_C)
        self.col(l2, 0.4, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(l[1], color=COTE_C, scale_factor=1.4), run_time=0.5)
        self.au_mot("Ce qui lui manque")
        eq = equerre(pl[0], (pl[1] - pl[0]), 1.3)
        l3 = self.bloc(["Ce qui lui manque,", "ce sont les angles droits."], 38, ROUGE_ERREUR)
        l3[0].set_color(WHITE)
        self.col(l3, -1.0, xl)
        self.play(FadeIn(eq, shift=UP * 0.3), FadeIn(l3[0], shift=UP * 0.1), run_time=0.5)
        self.au_mot("les angles droits")
        x = croix_rouge(pl[0] + LEFT * 0.75 + UP * 0.25, 0.28, 8)
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(x), run_time=0.45)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B : 4 angles droits) ───────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        pl, l = v_los(P(-4.8, 2.0), 1.15, 0.72)
        pk, k = v_carre(P(-1.9, 2.0), 1.3, droits=False, cotes=(1, 1, 1, 1))

        def h0(sc):
            sc.play(FadeIn(k), FadeIn(l), run_time=0.35)

        def apres(sc):
            ak = coins_droits(pk, taille=0.24)
            sc.play(Create(ak), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["Qu'est-ce qu'un carré a,", "et qu'un losange", "n'a pas forcément ?"],
                             [self.choixn(["4 côtés égaux"], 30), self.choixn(["4 angles droits"], 30),
                              self.choixn(["2 diagonales"], 30)], 1,
                             ["Le losange a déjà", "4 côtés égaux.", "Ce qu'il n'a pas forcément,",
                              "ce sont les 4 angles droits."],
                             0.05, mot_q="Qu'est-ce qu'un carré", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (la vitre de 60 cm) ────────────────────────────────────
    def fig_defi(self):
        pk = pts_carre(P(-3.6, -0.35), 3.0)
        return pk, vitre(pk, VITRE_C)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        pk, v = self.fig_defi()
        o = centre(pk)
        self.add(v)
        xl = 0.4
        self.au_mot("Une vitre a 4 angles droits")
        ad = coins_droits(pk, taille=0.32)
        verifier_codage(pk, (0, 1, 2, 3), (), "vitre 60")
        l1 = self.t("Une vitre a 4 angles droits,", 36, DROIT_Q)
        self.col(l1, 2.2, xl)
        self.play(Create(ad), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("ses 4 côtés mesurent")
        l2 = self.t("ses 4 côtés mesurent 60 cm.", 36, WHITE)
        self.col(l2, 1.45, xl)
        et = VGroup(*[etiquette_cote("60 cm", pk[i], pk[(i + 1) % 4], 28, WHITE, o, 0.14) for i in range(4)])
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("60 centimètres")
        self.play(LaggedStart(*[FadeIn(e) for e in et], lag_ratio=0.15), run_time=0.5)
        self.au_mot("Liam dit")
        l3 = self.ligne([("Liam dit :", WHITE), ("« c'est un rectangle. »", RECT_C)], 36)
        self.col(l3, 0.45, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.au_mot("A-t-il raison")
        q = self.bloc(["A-t-il raison ?", "Y a-t-il un nom plus précis ?"], 38, JAUNE_TITRE)
        self.col(q, -0.75, xl)
        self.play(FadeIn(q[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Y a-t-il")
        self.play(FadeIn(q[1], shift=UP * 0.1), run_time=0.3)
        self.pause_defi(y=-2.3)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        pk, v = self.fig_defi()
        o = centre(pk)
        ad = coins_droits(pk, taille=0.32)
        et = VGroup(*[hors_audit(etiquette_cote("60 cm", pk[i], pk[(i + 1) % 4], 28, WHITE, o, 0.14)) for i in range(4)])
        self.add(v, ad, et)
        xl = 0.4
        self.au_mot("Oui")
        l1 = self.bloc(["Oui : 4 angles droits,", "c'est bien un rectangle."], 38, RECT_C)
        l1[0].set_color(WHITE)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Indicate(ad, color=JAUNE_TITRE, scale_factor=1.5), run_time=0.5)
        self.au_mot("c'est bien un rectangle")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Mais ses 4 côtés sont égaux")
        cc = codages(pk, (), (1, 1, 1, 1), "vitre 60 côtés")
        l2 = self.t("Mais ses 4 côtés sont égaux :", 38, COTE_C)
        self.col(l2, 0.55, xl)
        self.play(Create(cc), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.au_mot("le nom le plus précis")
        l3a = self.t("le nom le plus précis", 38, WHITE)
        self.col(l3a, -0.35, xl)
        l3 = self.ligne([("est", WHITE), ("carré.", CAR_C)], 44)
        self.col(l3, -1.25, xl)
        self.play(FadeIn(l3a, shift=UP * 0.1), FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("est carré")
        self.play(FadeIn(l3[1], scale=1.4), v[0].animate.set_fill(CAR_C, 0.35).set_stroke(CAR_C), run_time=0.45)
        self.insister(l3[1], 1.2, 0.3)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        _, k = v_carre(ORIGIN, 2.0, cotes=(1, 1, 1, 1))
        lignes = self.finale_gauche(k, textes=[
            ("Le carré, c'est un rectangle", "avec 4 côtés égaux,"),
            ("et un losange", "avec 4 angles droits."),
            ("Pour distinguer, on cherche", "la propriété en plus.")],
            fs=32, xl=-2.1)
        self.add(k[0])
        self.au_mot("Le carré, c'est un rectangle")
        self.montrer_ligne(lignes[0], Create(k[1][1]))
        self.au_mot("et un losange")
        self.montrer_ligne(lignes[1], Create(k[1][0]))
        self.au_mot("Pour distinguer")
        self.montrer_ligne(lignes[2], Indicate(k, color=JAUNE_TITRE, scale_factor=1.08))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_rect_carre()
        self.ecran_los_carre()
        self.ecran_tableau()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
