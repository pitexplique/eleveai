# quadri_nature.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q2 : RECONNAÎTRE CARRÉ, RECTANGLE, LOSANGE
# (micro quadrilatere_identifier_nature), AVEC VOIX. Paysage 16:9, CEINTURE VERTE.
# Short jumeau : 6e-quadri-nature-short (« Le carreau sur la pointe »).
# Décor et métier : Selma, MOSAÏSTE (les carreaux de mosaïque, triés en lisant les codages).
# Q1 A (4 côtés égaux sans angle droit : losange), Q2 C (4 angles droits, 2 cm et 5 cm : rectangle).
# Piège : un carré penché reste un carré.
# Voix : manim/voix/6e-quadri-nature.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:nature
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_nature.py QuadriNature6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh nature QuadriNature6e 02
# Sortie : manim/sorties/6e/maths/quadrilateres/02-nature/eleveai-maths-6e-quadri-nature.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_6e_commun import *  # noqa: E402,F403

RECT_C = "#60a5fa"    # le carreau rectangle, bleu
LOS_C = "#f472b6"     # le carreau losange, rose
CAR_C = "#facc15"     # le carreau carré, jaune
TUILES = ("#0ea5e9", "#f97316", "#facc15", "#22c55e", "#e11d48", "#a855f7", "#f8fafc")


def carreau_rect(c, w=2.2, h=1.3, deg=0, codes=True, couleur=RECT_C, cotes=(0, 0, 0, 0)):
    pts = pts_rect(c, w, h, deg)
    return pts, VGroup(quad(pts, couleur, 0.35), codages(pts, (0, 1, 2, 3) if codes else (), cotes, "rectangle"))


def carreau_los(c, dx=1.15, dy=0.75, deg=0, codes=True, couleur=LOS_C):
    pts = pts_losange(c, dx, dy, deg)
    return pts, VGroup(quad(pts, couleur, 0.35), codages(pts, (), (1, 1, 1, 1) if codes else (0, 0, 0, 0), "losange"))


def carreau_carre(c, s=1.4, deg=0, codes=True, couleur=CAR_C):
    pts = pts_carre(c, s, deg)
    return pts, VGroup(quad(pts, couleur, 0.35),
                       codages(pts, (0, 1, 2, 3) if codes else (), (1, 1, 1, 1) if codes else (0, 0, 0, 0), "carré"))


def mosaique(c, nx=7, ny=5, a=0.5):
    """Le sol de mosaïque : des petits carreaux de couleur, joints clairs."""
    c = np.array(c, dtype=float)
    g = VGroup()
    for i in range(nx):
        for j in range(ny):
            col = TUILES[(i * 3 + j * 5) % len(TUILES)]
            g.add(Square(side_length=a * 0.9, fill_color=col, fill_opacity=0.85, stroke_color="#e2e8f0", stroke_width=1)
                  .move_to(c + P((i - (nx - 1) / 2) * a, (j - (ny - 1) / 2) * a)))
    return g


class QuadriNature6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-nature"
    fichier_marques = "quadri_nature_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Carré, rectangle, losange", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Reconnaître")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        _, r = carreau_rect(P(-4.6, 0.3), 1.9, 1.1, codes=False)
        _, l = carreau_los(P(-1.4, 0.3), 1.0, 0.65, codes=False)
        _, k = carreau_carre(P(1.8, 0.3), 1.2, codes=False)
        self.play(LaggedStart(*[FadeIn(x, scale=0.6) for x in (k, r, l)], lag_ratio=0.3), run_time=0.7)
        self.au_mot("On lit les codages")
        _, r2 = carreau_rect(P(-4.6, 0.3), 1.9, 1.1, cotes=(1, 2, 1, 2))
        _, l2 = carreau_los(P(-1.4, 0.3), 1.0, 0.65)
        _, k2 = carreau_carre(P(1.8, 0.3), 1.2)
        q = self.t("On lit les codages.", 40, VERT_OK).move_to(P(-1.4, -1.45))
        self.play(FadeIn(VGroup(r2[1], l2[1], k2[1])), FadeIn(q, shift=UP * 0.2), run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Selma, mosaïste ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        se = selma(1.3).move_to(P(-5.3, -0.4))
        self.au_mot("Voici Selma")
        nom = self.t("Selma", 40, BLEU_CALCUL).next_to(se, UP, buff=0.35)
        self.play(FadeIn(se, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est mosaïste")
        met = self.t("mosaïste", 30, BLEU_CALCUL).next_to(se, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("elle assemble")
        mo = mosaique(P(1.2, 1.3), 9, 4, 0.55)
        self.play(LaggedStart(*[FadeIn(t, scale=0.4) for t in mo], lag_ratio=0.02), run_time=1.2)
        self.au_mot("Elle trie ses carreaux")
        l1 = self.ligne([("ses carreaux à", WHITE), ("4 côtés", JAUNE_TITRE)], 38)
        l1.move_to(P(1.2, -0.45))
        pr, r = carreau_rect(P(-1.3, -1.95), 1.9, 1.1, codes=False)
        pl, l = carreau_los(P(1.2, -1.95), 1.0, 0.7, codes=False)
        pk, k = carreau_carre(P(3.6, -1.95), 1.2, codes=False)
        self.play(mo.animate.set_opacity(0.35), FadeIn(l1, shift=UP * 0.1),
                  LaggedStart(*[FadeIn(x, shift=DOWN * 0.8) for x in (r, l, k)], lag_ratio=0.3), run_time=0.9)
        self.au_mot("elle lit les codages")
        _, r2 = carreau_rect(P(-1.3, -1.95), 1.9, 1.1, cotes=(1, 2, 1, 2))
        _, l2 = carreau_los(P(1.2, -1.95), 1.0, 0.7)
        _, k2 = carreau_carre(P(3.6, -1.95), 1.2)
        l2t = self.t("Elle lit les codages.", 38, VERT_OK).move_to(P(1.2, 0.0) + DOWN * 0.0)
        self.play(FadeOut(l1), run_time=0.2)
        self.play(FadeIn(l2t.move_to(P(1.2, -0.45))), LaggedStart(*[Create(x[1]) for x in (r2, l2, k2)], lag_ratio=0.3),
                  run_time=0.8)
        self.attendre_voix()

    # ── 02 : les deux codages ───────────────────────────────────────────────
    def ecran_codages(self):
        self.ecran("02-codages")
        xl = 0.4
        # un coin (deux côtés à angle droit)
        o = P(-5.2, 0.6)
        coin = VGroup(Line(o, o + RIGHT * 2.8, stroke_color=QUAD_C, stroke_width=7),
                      Line(o, o + UP * 2.2, stroke_color=QUAD_C, stroke_width=7))
        self.au_mot("Un petit carré dans un coin")
        ad = angle_droit(o, RIGHT, UP, 0.45, DROIT_Q, 6)
        l1 = self.bloc(["Un petit carré dans un coin :", "c'est un angle droit."], 38)
        l1[1].set_color(DROIT_Q)
        self.col(l1, 2.0, xl)
        self.play(Create(coin), FadeIn(l1[0], shift=UP * 0.1), run_time=0.5)
        self.play(Create(ad), run_time=0.3)
        self.play(Indicate(ad, color=JAUNE_TITRE, scale_factor=1.6), run_time=0.4)
        self.au_mot("c'est un angle droit")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        # deux côtés de même longueur
        a1, b1 = P(-5.6, -1.4), P(-2.6, -1.4)
        a2, b2 = P(-5.6, -2.6), P(-2.6, -2.6)
        self.au_mot("Les mêmes petits traits")
        s1 = Line(a1, b1, stroke_color=QUAD_C, stroke_width=7)
        s2 = Line(a2, b2, stroke_color=QUAD_C, stroke_width=7)
        cod = VGroup(codage_seg(a1, b1, 2, COTE_C, 0.24, 0.13, 6), codage_seg(a2, b2, 2, COTE_C, 0.24, 0.13, 6))
        l2 = self.bloc(["Les mêmes petits traits", "sur deux côtés :", "même longueur."], 38)
        l2[2].set_color(COTE_C)
        self.col(l2, -1.0, xl)
        self.play(Create(s1), Create(s2), FadeIn(l2[0], shift=UP * 0.1), FadeIn(l2[1], shift=UP * 0.1), run_time=0.5)
        self.play(Create(cod), run_time=0.4)
        self.au_mot("ces côtés ont la même longueur")
        self.play(FadeIn(l2[2], shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 03 : rectangle et losange ───────────────────────────────────────────
    def ecran_rect_los(self):
        self.ecran("03-rectangle-losange")
        self.au_mot("4 angles droits")
        _, r = carreau_rect(P(-3.5, 0.9), 3.4, 1.9, codes=False)
        rc = coins_droits(pts_rect(P(-3.5, 0.9), 3.4, 1.9), taille=0.34)
        verifier_codage(pts_rect(P(-3.5, 0.9), 3.4, 1.9), (0, 1, 2, 3), (), "rectangle 03")
        t1 = self.t("4 angles droits :", 38, DROIT_Q).move_to(P(-3.5, -0.75))
        self.play(FadeIn(r[0]), FadeIn(t1, shift=UP * 0.1), run_time=0.4)
        self.play(LaggedStart(*[Create(x) for x in rc], lag_ratio=0.25), run_time=0.8)
        self.au_mot("c'est un rectangle")
        n1 = self.t("rectangle", 50, RECT_C).move_to(P(-3.5, -1.6))
        self.play(FadeIn(n1, scale=1.3), run_time=0.4)
        self.au_mot("4 côtés de même longueur")
        lp = pts_losange(P(3.2, 0.9), 1.75, 1.05)
        _, l = carreau_los(P(3.2, 0.9), 1.75, 1.05, codes=False)
        lc = codage_cotes(lp, (1, 1, 1, 1), lg=0.24, ecart=0.13)
        verifier_codage(lp, (), (1, 1, 1, 1), "losange 03")
        t2 = self.bloc(["4 côtés de", "même longueur :"], 38, COTE_C).move_to(P(3.2, -1.0))
        self.play(FadeIn(l[0]), FadeIn(t2, shift=UP * 0.1), run_time=0.4)
        self.play(LaggedStart(*[Create(x) for x in lc], lag_ratio=0.25), run_time=0.8)
        self.au_mot("c'est un losange")
        n2 = self.t("losange", 50, LOS_C).move_to(P(3.2, -2.2))
        self.play(FadeIn(n2, scale=1.3), run_time=0.4)
        self.attendre_voix()

    # ── 04 : le carré ───────────────────────────────────────────────────────
    def ecran_carre(self):
        self.ecran("04-carre")
        kp = pts_carre(P(-3.6, 0.35), 3.0)
        sq = quad(kp, CAR_C, 0.35)
        verifier_codage(kp, (0, 1, 2, 3), (1, 1, 1, 1), "carré 04")
        xl = 0.3
        self.au_mot("4 angles droits et")
        l1 = self.ligne([("4 angles droits", DROIT_Q), ("et", WHITE)], 38)
        self.col(l1, 2.3, xl)
        rc = coins_droits(kp, taille=0.34)
        self.play(FadeIn(sq), FadeIn(l1, shift=UP * 0.1), LaggedStart(*[Create(x) for x in rc], lag_ratio=0.2), run_time=0.8)
        self.au_mot("4 côtés de même longueur")
        l2 = self.t("4 côtés de même longueur :", 38, COTE_C)
        self.col(l2, 1.55, xl)
        cc = codage_cotes(kp, (1, 1, 1, 1), lg=0.24, ecart=0.13)
        self.play(FadeIn(l2, shift=UP * 0.1), LaggedStart(*[Create(x) for x in cc], lag_ratio=0.2), run_time=0.8)
        self.au_mot("c'est un carré")
        l3 = self.ligne([("c'est un", WHITE), ("carré.", CAR_C)], 46)
        self.col(l3, 0.6, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.insister(l3[1], 1.2, 0.3)
        self.au_mot("Un carré est à la fois")
        l4 = self.bloc(["Un carré est à la fois", "un rectangle", "et un losange."], 40)
        l4[1].set_color(RECT_C)
        l4[2].set_color(LOS_C)
        self.col(l4, -0.95, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("un rectangle et")
        self.play(FadeIn(l4[1], shift=UP * 0.1), Indicate(rc, color=RECT_C, scale_factor=1.5), run_time=0.5)
        self.au_mot("un losange.")
        self.play(FadeIn(l4[2], shift=UP * 0.1), Indicate(cc, color=LOS_C, scale_factor=1.5), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A : losange) ───────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        lp = pts_losange(P(-4.0, 2.0), 1.25, 0.75)
        fig = VGroup(quad(lp, LOS_C, 0.35), codages(lp, (), (1, 1, 1, 1), "losange Q1"))

        def h0(sc):
            sc.play(FadeIn(fig[0]), run_time=0.3)

        def h1(sc):
            sc.play(Create(fig[1]), run_time=0.4)

        def apres(sc):
            n = hors_audit(self.t("losange", 40, LOS_C)).next_to(fig, RIGHT, buff=0.35)
            sc.play(FadeIn(n, scale=1.3), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un carreau a 4 côtés codés égaux,", "et aucun angle droit.", "Qu'est-ce que c'est ?"],
                             [self.choixn(["un losange"], 30), self.choixn(["un rectangle"], 30),
                              self.choixn(["un carré"], 30)], 0,
                             ["4 côtés égaux", "sans angle droit :", "c'est un losange.", "Pas un carré : il lui manque",
                              "les angles droits."],
                             0.05, mot_q="Un carreau", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (le carré penché) ─────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        c = P(-3.6, -0.4)
        kp = pts_carre(c, 2.4, 0)
        k45 = pts_carre(c, 2.4, 45)
        fig0 = VGroup(quad(kp, CAR_C, 0.35), codages(kp, (0, 1, 2, 3), (1, 1, 1, 1), "carré droit"))
        fig = VGroup(quad(k45, CAR_C, 0.35), codages(k45, (0, 1, 2, 3), (1, 1, 1, 1), "carré penché"))
        xl = 0.5
        self.au_mot("Un carré penché")
        l1 = self.bloc(["Un carré penché", "reste un carré."], 46, CAR_C)
        l1[0].set_color(WHITE)
        self.col(l1, 1.6, xl)
        self.play(FadeIn(fig0), FadeIn(l1[0], shift=UP * 0.1), run_time=0.4)
        self.play(Transform(fig0, fig), run_time=0.6)
        self.au_mot("reste un carré")
        self.play(FadeIn(l1[1], shift=UP * 0.1), Indicate(fig0[1], color=JAUNE_TITRE, scale_factor=1.3), run_time=0.5)
        self.au_mot("On ne regarde pas")
        l2 = self.bloc(["On ne regarde pas comment", "la figure est tournée :"], 36)
        self.col(l2, -0.2, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Rotate(fig0, PI / 12, about_point=c, rate_func=there_and_back), run_time=0.8)
        self.au_mot("on lit les codages")
        l3 = self.t("on lit les codages !", 42, VERT_OK)
        self.col(l3, -1.6, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(fig0[1], color=VERT_OK, scale_factor=1.4), run_time=0.6)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C : rectangle) ─────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        cm = 0.55
        rp = pts_rect(P(-4.0, 2.05), 5 * cm, 2 * cm)
        fig = VGroup(quad(rp, RECT_C, 0.35), codages(rp, (0, 1, 2, 3), (0, 0, 0, 0), "rectangle Q2"))
        o = centre(rp)
        c5 = etiquette_cote("5 cm", rp[0], rp[1], 28, WHITE, o, 0.12)
        c2 = etiquette_cote("2 cm", rp[1], rp[2], 28, WHITE, o, 0.14)

        def h0(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        def h1(sc):
            sc.play(FadeIn(c2), run_time=0.3)

        def h2(sc):
            sc.play(FadeIn(c5), run_time=0.3)

        def apres(sc):
            n = hors_audit(self.t("rectangle", 38, RECT_C)).next_to(fig, UP, buff=0.18)
            sc.play(FadeIn(n, scale=1.3), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un carreau a 4 angles droits.", "Ses côtés mesurent", "2 cm et 5 cm.", "Qu'est-ce que c'est ?"],
                             [self.choixn(["un losange"], 30), self.choixn(["un carré"], 30),
                              self.choixn(["un rectangle"], 30)], 2,
                             ["4 angles droits :", "c'est un rectangle.", "Ses côtés ne sont pas tous égaux :",
                              "ce n'est pas un carré."],
                             0.05, mot_q="Un carreau", hooks={0: h0, 1: h1, 2: h2}, autres_r=apres)

    # ── 08 : le défi (3 carreaux) ───────────────────────────────────────────
    def trois(self, noms=False):
        xs = (-4.6, -0.9, 2.7)
        y = 0.2
        _, r = carreau_rect(P(xs[0], y), 2.6, 1.4, cotes=(1, 2, 1, 2))
        _, k = carreau_carre(P(xs[1], y), 1.8)
        _, l = carreau_los(P(xs[2], y), 1.35, 0.85)
        nums = VGroup(*[hors_audit(Text(s, font_size=40, color=JAUNE_TITRE, weight=BOLD)).move_to(P(x, 1.65))
                        for s, x in zip("123", xs)])
        return xs, VGroup(r, k, l), nums

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        xs, figs, nums = self.trois()
        self.au_mot("Selma a 3 carreaux")
        l0 = self.t("Selma a 3 carreaux.", 40).move_to(P(0, 2.45))
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.35)
        ys = -1.35
        txt = [self.bloc(["4 angles droits,", "côtés pas", "tous égaux"], 28),
               self.bloc(["4 côtés égaux", "et 4 angles", "droits"], 28),
               self.bloc(["4 côtés égaux,", "sans angle", "droit"], 28)]
        for k, (mot, x) in enumerate(zip(("Le premier", "Le deuxième", "Le troisième"), xs)):
            self.au_mot(mot)
            txt[k].move_to(P(x, ys - 0.45))
            self.play(FadeIn(figs[k], scale=0.7), FadeIn(nums[k]), FadeIn(txt[k], shift=UP * 0.1), run_time=0.5)
        self.au_mot("Donne le nom de chacun")
        q = self.t("Donne le nom de chacun.", 40, JAUNE_TITRE).move_to(P(-1.0, -2.75))
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.35)
        self.pause_defi(y=-3.4)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        xs, figs, nums = self.trois()
        self.add(figs, nums)
        noms = [("rectangle", RECT_C), ("carré", CAR_C), ("losange", LOS_C)]
        for k, (mot, x) in enumerate(zip(("Le premier", "Le deuxième", "Le troisième"), xs)):
            self.au_mot(mot)
            n = self.t(noms[k][0], 44, noms[k][1]).move_to(P(x, -1.55))
            self.play(FadeIn(n, scale=1.3), Indicate(figs[k][1], color=noms[k][1], scale_factor=1.2), run_time=0.5)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        _, r = carreau_rect(P(0, 1.3), 1.9, 1.05)
        _, l = carreau_los(P(0, -0.3), 1.0, 0.6)
        _, k = carreau_carre(P(0, -1.9), 1.1)
        fig = VGroup(r, l, k)
        lignes = self.finale_gauche(fig, textes=[
            ("4 angles droits : rectangle.",),
            ("4 côtés égaux : losange.",),
            ("Les deux à la fois : carré.",),
            ("On lit les codages,", "pas l'allure de la figure.")],
            fs=32, xl=-2.1)
        fig.move_to(P(-4.6, -0.3))
        self.add(fig)
        self.au_mot("4 angles droits")
        self.montrer_ligne(lignes[0], Indicate(r, scale_factor=1.15))
        self.au_mot("4 côtés égaux")
        self.montrer_ligne(lignes[1], Indicate(l, scale_factor=1.15))
        self.au_mot("Les deux à la fois")
        self.montrer_ligne(lignes[2], Indicate(k, scale_factor=1.15))
        self.au_mot("On lit les codages")
        self.montrer_ligne(lignes[3], Indicate(VGroup(r[1], l[1], k[1]), color=VERT_OK, scale_factor=1.2))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_codages()
        self.ecran_rect_los()
        self.ecran_carre()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
