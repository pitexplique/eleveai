# quadri_conclusion.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q7 : CONCLURE SUR LA NATURE D'UN QUADRILATÈRE
# (micro quadrilatere_conclusion), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau :
# 6e-quadri-conclusion-short (« Deux angles droits, ça suffit ? »).
# Décor et métier : Robin, CONTRÔLEUR QUALITÉ dans une usine de carrelage (une fiche par carreau : ce qui est sûr).
# Q1 A (4 angles droits : rectangle à coup sûr, pas forcément carré), Q2 C (les deux : carré).
# Piège : une seule paire de côtés égaux ne suffit pas pour un losange. Contre-exemple : le carré qui s'aplatit.
# Voix : manim/voix/6e-quadri-conclusion.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:conclusion
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_conclusion.py QuadriConclusion6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh conclusion QuadriConclusion6e 07
# Sortie : manim/sorties/6e/maths/quadrilateres/07-conclusion/eleveai-maths-6e-quadri-conclusion.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_prop_6e_commun import *  # noqa: E402,F403

TUILE = "#f59e0b"   # un carreau de carrelage


def tapis(y, x0=-1.0, x1=6.6):
    """Le tapis roulant de l'usine : une bande grise et ses rouleaux."""
    b = Rectangle(width=x1 - x0, height=0.35, fill_color="#475569", fill_opacity=1, stroke_color="#94a3b8",
                  stroke_width=3).move_to(P((x0 + x1) / 2, y))
    r = VGroup(*[Circle(radius=0.14, fill_color="#1e293b", fill_opacity=1, stroke_color="#94a3b8", stroke_width=2)
                 .move_to(P(x, y - 0.32)) for x in np.arange(x0 + 0.35, x1, 0.8)])
    return VGroup(b, r)


def carte_fiche(titre, suite, fs=32, bord="#38bdf8", w=None):
    """Une fiche sur UNE ligne : « Fiche 1 : » puis la suite (posée au mot) ; [0] cadre, [1] titre, [2] suite."""
    t = Text(titre, font_size=fs, color=bord, weight=BOLD)
    if suite:
        s = Text(suite, font_size=fs, color=WHITE)
        VGroup(t, s).arrange(RIGHT, buff=0.2)
        s.align_to(t, DOWN)
    else:
        s = VGroup()
    l = VGroup(t, s) if suite else VGroup(t)
    cadre = RoundedRectangle(width=max(w or 0, l.width + 0.5), height=l.height + 0.42, corner_radius=0.14,
                             fill_color="#1e293b", fill_opacity=1, stroke_color=bord, stroke_width=4).move_to(l)
    l.align_to(cadre, LEFT).shift(RIGHT * 0.25)
    return VGroup(cadre, t, s)


class QuadriConclusion6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-conclusion"
    fichier_marques = "quadri_conclusion_marques.json"
    ceinture = "verte"
    XL = 0.75
    C0 = P(-3.55, -0.4)

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Conclure sur la nature d'un quadrilatère", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Conclure")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        pts = pts_rect(P(3.7, 0.15), 3.0, 1.8)
        f = figure_quad(pts, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=TUILE, op=0.35)
        q = self.bloc(["Les informations", "suffisent-elles ?"], 42, JAUNE_TITRE)
        q.move_to(P(0, 0.15)).align_to(P(-6.0, 0), LEFT)
        self.play(FadeIn(f), run_time=0.4)
        self.au_mot("Les informations")
        self.play(FadeIn(q, shift=UP * 0.2), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Robin, contrôleur qualité ──────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ro = robin(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Robin")
        nom = self.t("Robin", 40, BLEU_CALCUL).next_to(ro, UP, buff=0.35)
        self.play(FadeIn(ro, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est contrôleur qualité")
        met = self.bloc(["contrôleur", "qualité"], 28, BLEU_CALCUL).next_to(ro, DOWN, buff=0.15)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("dans une usine de carrelage")
        tp = tapis(-1.6, -2.8, 6.0)
        tuiles = VGroup(quad(pts_rect(P(-1.5, -0.75), 1.6, 1.0), TUILE, 0.45, 4),
                        quad(pts_losange(P(1.2, -0.7), 0.85, 0.55), TUILE, 0.45, 4),
                        quad(pts_carre(P(3.8, -0.75), 1.1), TUILE, 0.45, 4))
        self.play(FadeIn(tp), run_time=0.4)
        self.play(LaggedStart(*[FadeIn(t, shift=RIGHT * 1.2) for t in tuiles], lag_ratio=0.25), run_time=0.9)
        self.au_mot("Chaque carreau a une fiche")
        fi = VGroup(*[carte_fiche("Fiche", "", 26).scale(0.9).next_to(t, UP, buff=0.3) for t in tuiles])
        self.play(LaggedStart(*[FadeIn(f, shift=DOWN * 0.2) for f in fi], lag_ratio=0.2), run_time=0.7)
        self.au_mot("Robin doit dire ce qui est sûr")
        l = self.t("Qu'est-ce qui est sûr ?", 40, JAUNE_TITRE).move_to(P(1.6, 2.5))
        self.play(FadeIn(l, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 02 : la fiche 1 suffit ──────────────────────────────────────────────
    def ecran_suffit(self):
        self.ecran("02-suffit")
        pts = pts_rect(self.C0, 4.6, 2.3)
        f = figure_quad(pts, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=TUILE, op=0.35, nom="conclusion fiche 1")
        self.add(f[0])
        self.au_mot("Fiche 1")
        fi = fiche(["4 angles droits"], 36, titre="Fiche 1 :")
        fi.move_to(P(0, 2.2)).align_to(P(self.XL, 0), LEFT)
        self.play(FadeIn(fi[0]), FadeIn(fi[1][0]), run_time=0.35)
        self.au_mot("4 angles droits")
        self.play(FadeIn(fi[1][1], shift=UP * 0.1), Create(f[1]), run_time=0.5)
        self.au_mot("Est-ce sûr")
        q = self.t("Sûr : un rectangle ?", 38, JAUNE_TITRE)
        self.col(q, 0.95, self.XL)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Oui")
        o = self.t("Oui !", 46, VERT_OK)
        self.col(o, 0.15, self.XL)
        n = nom_sur("rectangle", centre(pts), 34, VERT_OK)
        self.play(FadeIn(o, scale=1.3), FadeIn(n, scale=1.3), run_time=0.4)
        self.au_mot("4 angles droits suffisent")
        l = self.bloc(["4 angles droits", "suffisent."], 40, VERT_OK)
        self.col(l, -0.85, self.XL)
        self.play(FadeIn(l, shift=UP * 0.1), Indicate(f[1], scale_factor=1.3), run_time=0.5)
        self.attendre_voix()

    # ── 03 : la fiche 2 ne suffit pas pour carré ────────────────────────────
    def ecran_manque(self):
        self.ecran("03-manque")
        pts = pts_losange_cote(self.C0, 2.6, 72)
        f = figure_quad(pts, "", (), (1, 1, 1, 1), couleur=TUILE, op=0.35, nom="conclusion fiche 2")
        self.add(f[0])
        self.au_mot("Fiche 2")
        fi = fiche(["4 côtés égaux"], 36, titre="Fiche 2 :")
        fi.move_to(P(0, 2.2)).align_to(P(self.XL, 0), LEFT)
        self.play(FadeIn(fi[0]), FadeIn(fi[1][0]), run_time=0.35)
        self.au_mot("4 côtés égaux")
        self.play(FadeIn(fi[1][1], shift=UP * 0.1), Create(f[1]), run_time=0.5)
        self.au_mot("Est-ce sûr")
        q = self.t("Sûr : un carré ?", 38, JAUNE_TITRE)
        self.col(q, 0.95, self.XL)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Non")
        o = self.t("Non !", 46, ROUGE_ERREUR)
        self.col(o, 0.2, self.XL)
        self.play(FadeIn(o, scale=1.3), run_time=0.35)
        self.au_mot("Rien ne dit que les angles")
        l = self.bloc(["Rien ne dit que", "les angles sont droits."], 36, WHITE)
        self.col(l, -0.7, self.XL)
        qs = VGroup(*[hors_audit(Text("?", font_size=36, color=JAUNE_TITRE, weight=BOLD))
                      .move_to(arr(p) + (centre(pts) - arr(p)) * 0.28) for p in pts])
        self.play(FadeIn(l, shift=UP * 0.1), LaggedStart(*[FadeIn(x, scale=1.5) for x in qs], lag_ratio=0.15),
                  run_time=0.6)
        self.au_mot("Ce qui est sûr")
        s = self.t("Sûr : un losange.", 40, VERT_OK)
        self.col(s, -1.75, self.XL)
        self.play(FadeOut(qs), FadeIn(s, shift=UP * 0.1), FadeIn(nom_sur("losange", centre(pts), 34, VERT_OK)),
                  run_time=0.45)
        self.attendre_voix()

    # ── 04 : le contre-exemple (le carré qui s'aplatit) ─────────────────────
    def ecran_contre_exemple(self):
        self.ecran("04-contre-exemple")
        c0, a = self.C0 + UP * 0.1, 2.7
        ang = ValueTracker(90)
        fig = always_redraw(lambda: figure_quad(pts_losange_cote(c0, a, ang.get_value()), "", (), (1, 1, 1, 1),
                                                couleur=TUILE, op=0.35))
        self.add(fig)
        self.au_mot("Pour dire non")
        l1 = self.bloc(["Pour dire non : une", "figure qui a les", "informations…"], 36, WHITE)
        self.col(l1, 1.9, self.XL)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("sans être la figure annoncée")
        l2 = self.t("… sans être la figure annoncée.", 34, JAUNE_TITRE)
        self.col(l2, 0.55, self.XL)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("Un losange aplati")
        self.play(ang.animate.set_value(52), run_time=1.4)
        fig.clear_updaters()
        self.au_mot("a 4 côtés égaux")
        l3 = self.bloc(["4 côtés égaux,", "mais pas un carré !"], 40, VERT_OK)
        self.col(l3, -0.75, self.XL)
        self.play(FadeIn(l3[0], shift=UP * 0.1), Indicate(fig[1], scale_factor=1.4), run_time=0.5)
        self.au_mot("mais ce n'est pas un carré")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        pts = pts_rect(P(-3.75, 1.8), 4.6, 1.9)
        f = figure_quad(pts, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=TUILE, op=0.35, nom="conclusion Q1")

        def h0(sc):
            sc.play(FadeIn(f[0]), Create(f[1]), run_time=0.5)

        def apres(sc):
            sc.play(FadeIn(nom_sur("rectangle", centre(pts), 34, VERT_OK), scale=1.3), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["Une fiche dit : 4 angles droits.", "Est-ce forcément un carré ?"],
                             [self.choixn(["non, seulement un", "rectangle à coup sûr"], 28),
                              self.choixn(["oui, forcément"], 28),
                              self.choixn(["non, ce n'est pas", "un quadrilatère"], 28)], 0,
                             ["4 angles droits : un rectangle.", "Allongé, ce n'est pas un carré."],
                             -0.05, mot_q="Une fiche dit", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (une seule paire de côtés égaux) ──────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        tr = [P(-5.6, -1.9), P(-1.6, -1.9), P(-2.6, 0.5), P(-4.6, 0.5)]   # trapèze : [BC] = [DA] seulement
        f = figure_quad(tr, "", (), (0, 1, 0, 1), couleur=TUILE, op=0.35, nom="conclusion piège trapèze")
        self.add(f[0])
        xl = 0.75
        self.au_mot("Une seule paire")
        l1 = self.bloc(["Une seule paire de", "côtés égaux :"], 38, WHITE)
        self.col(l1, 1.9, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(f[1]), run_time=0.5)
        self.au_mot("ne suffit pas")
        l2 = self.t("ne suffit pas !", 42, ROUGE_ERREUR)
        self.col(l2, 0.85, xl)
        n = nom_sur("losange ?", centre(tr), 32)
        x = croix_r(centre(tr), 0.45, 9)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(n), run_time=0.4)
        self.play(Create(x), run_time=0.3)
        self.au_mot("Pour un losange")
        l3 = self.bloc(["Pour un losange : les", "4 côtés égaux."], 38, VERT_OK)
        self.col(l3, -0.5, xl)
        lo = pts_losange(P(-3.6, -0.7), 1.9, 1.25)
        f2 = figure_quad(lo, "", (), (1, 1, 1, 1), couleur=TUILE, op=0.35, nom="conclusion piège losange")
        self.play(FadeIn(l3[0], shift=UP * 0.1), FadeOut(n), FadeOut(x), run_time=0.35)
        self.au_mot("4 côtés soient égaux")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Transform(f[0], f2[0]), Transform(f[1], f2[1]), run_time=0.8)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        pts = pts_carre(P(-3.5, 1.8), 2.3)
        f = figure_quad(pts, "", (0, 1, 2, 3), (1, 1, 1, 1), couleur=TUILE, op=0.35, nom="conclusion Q2")

        def h0(sc):
            sc.play(FadeIn(f[0]), Create(f[1][1]), run_time=0.45)

        def h1(sc):
            sc.play(Create(f[1][0]), run_time=0.4)

        def apres(sc):
            sc.play(FadeIn(nom_sur("carré", centre(pts), 34, VERT_OK), scale=1.3), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["Une fiche dit : 4 côtés égaux", "et 4 angles droits.", "Que conclut Robin ?"],
                             [self.choixn(["un losange, mais", "pas un carré"], 28),
                              self.choixn(["on ne peut", "rien dire"], 28),
                              self.choixn(["c'est un carré"], 28)], 2,
                             ["Les deux propriétés ensemble :", "c'est un carré, c'est sûr."],
                             -0.05, mot_q="Une fiche dit", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 08 : le défi (3 fiches) ─────────────────────────────────────────────
    FICHES = (("Fiche 1 :", "4 côtés égaux", "Fiche 1", "4 côtés égaux"),
              ("Fiche 2 :", "4 angles droits", "Fiche 2", "4 angles droits"),
              ("Fiche 3 :", "2 côtés égaux", "Fiche 3", "2 côtés égaux"))

    def fiches(self, ys=(1.7, 0.55, -0.6), x=-6.3, fs=34):
        g = VGroup()
        for (t, s, _, _), y in zip(self.FICHES, ys):
            fi = carte_fiche(t, s, fs, w=5.0)
            fi.move_to(P(0, y)).align_to(P(x, 0), LEFT)
            g.add(fi)
        return g

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        self.au_mot("Robin a 3 fiches")
        h = self.t("3 fiches :", 38, BLEU_CALCUL).move_to(P(0, 2.55)).align_to(P(-6.3, 0), LEFT)
        self.play(FadeIn(h, shift=UP * 0.1), run_time=0.3)
        fs = self.fiches()
        for fi, (_, _, m1, m2) in zip(fs, self.FICHES):
            self.au_mot(m1)
            self.play(FadeIn(fi[0]), FadeIn(fi[1]), run_time=0.3)
            self.au_mot(m2)
            self.play(FadeIn(fi[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Pour quelle fiche")
        q = self.bloc(["Pour quelle fiche", "ne peut-il dire", "ni rectangle,", "ni losange ?"], 38, JAUNE_TITRE)
        self.col(q, 0.7, 0.9)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.45)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        fs = self.fiches((2.3, 1.45, 0.6), fs=28)
        for fi in fs:
            hors_audit(fi)
        self.add(fs)
        n1 = nom_sur("losange", fs[0].get_right() + RIGHT * 0.75, 24, VERT_OK)
        n2 = nom_sur("rectangle", fs[1].get_right() + RIGHT * 0.85, 24, VERT_OK)
        n1.move_to(P(0, fs[0].get_y())).align_to(fs[0], RIGHT).shift(RIGHT * (n1.width + 0.2))
        n2.move_to(P(0, fs[1].get_y())).align_to(fs[1], RIGHT).shift(RIGHT * (n2.width + 0.2))
        self.add(n1, n2)
        self.au_mot("La fiche 3")
        cad = SurroundingRectangle(fs[2], color=JAUNE_TITRE, buff=0.1, corner_radius=0.16, stroke_width=6)
        self.play(Create(cad), fs[0].animate.set_opacity(0.45), fs[1].animate.set_opacity(0.45), run_time=0.5)
        b = P(-3.2, -2.5)
        A = b + 2.2 * P(np.cos(np.radians(185)), np.sin(np.radians(185)))
        C = b + 2.2 * P(np.cos(np.radians(75)), np.sin(np.radians(75)))
        qd = [A, b, C, P(-4.9, -0.75)]
        f = figure_quad(qd, "", (), (1, 1, 0, 0), couleur=TUILE, op=0.35, nom="conclusion correction")
        self.au_mot("2 côtés égaux ne suffisent")
        l1 = self.bloc(["2 côtés égaux ne", "suffisent pas."], 38, WHITE)
        self.col(l1, 2.0, 1.6)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(f), run_time=0.5)
        self.au_mot("ni pour un rectangle")
        l2 = self.bloc(["Ni rectangle,", "ni losange :"], 38, ROUGE_ERREUR)
        self.col(l2, 0.6, 1.6)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("c'est seulement un quadrilatère")
        l3 = self.bloc(["seulement un", "quadrilatère."], 40, VERT_OK)
        self.col(l3, -0.85, 1.6)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(f[0], scale_factor=1.08), run_time=0.45)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        r = figure_quad(pts_rect(P(0, 1.0), 2.4, 1.3), "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=TUILE, op=0.35, taille=0.22)
        lo = figure_quad(pts_losange_cote(P(0, -1.2), 1.6, 55), "", (), (1, 1, 1, 1), couleur=TUILE, op=0.35)
        fig = VGroup(r, lo)
        lignes = self.finale_gauche(fig, textes=[
            ("On conclut seulement si", "les informations suffisent."),
            ("4 angles droits : rectangle.", "4 côtés égaux : losange."),
            ("Pour dire non : on dessine", "une figure qui contredit.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("On conclut seulement")
        self.montrer_ligne(lignes[0])
        self.au_mot("4 angles droits")
        self.montrer_ligne(lignes[1], Indicate(fig, scale_factor=1.08))
        self.au_mot("Pour dire non")
        self.montrer_ligne(lignes[2], Indicate(lo, scale_factor=1.15))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_suffit()
        self.ecran_manque()
        self.ecran_contre_exemple()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
