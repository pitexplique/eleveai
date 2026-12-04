# quadri_lien.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q6 : DES PROPRIÉTÉS AU NOM DE LA FIGURE
# (micro quadrilatere_lien_propriete), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau :
# 6e-quadri-lien-short (« Le message du jardin »).
# Décor et métier : Eva, CARTOGRAPHE (elle reçoit les propriétés des champs par message, et écrit leur nom).
# Q1 A (4 angles droits : rectangle), Q2 B (4 côtés égaux et 4 angles droits : carré).
# Piège : 4 côtés égaux ne suffisent pas pour dire carré.
# Voix : manim/voix/6e-quadri-lien.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:lien
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_lien.py QuadriLien6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh lien QuadriLien6e 06
# Sortie : manim/sorties/6e/maths/quadrilateres/06-lien/eleveai-maths-6e-quadri-lien.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_prop_6e_commun import *  # noqa: E402,F403

CHAMP = "#4ade80"   # un champ sur la carte
CARTE = "#fef3c7"


def carte_fond(c, w, h):
    """La feuille de la carte : papier crème, bord brun."""
    return Rectangle(width=w, height=h, fill_color=CARTE, fill_opacity=0.16, stroke_color="#d6b36a",
                     stroke_width=4).move_to(arr(c))


def enveloppe(c, s=1.0):
    c = arr(c)
    r = Rectangle(width=1.0 * s, height=0.66 * s, fill_color=WHITE, fill_opacity=1, stroke_color="#64748b",
                  stroke_width=3).move_to(c)
    v = VMobject(stroke_color="#64748b", stroke_width=3).set_points_as_corners(
        [c + P(-0.5, 0.33) * s, c + P(0, -0.05) * s, c + P(0.5, 0.33) * s])
    return VGroup(r, v)


class QuadriLien6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-lien"
    fichier_marques = "quadri_lien_marques.json"
    ceinture = "verte"
    XL = 0.75
    C0 = P(-3.55, -0.3)   # le champ des écrans 02 → 04

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Des propriétés au nom de la figure", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Des propriétés")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        pts = pts_carre(P(3.7, 0.15), 2.3)
        f = figure_quad(pts, "", (0, 1, 2, 3), (1, 1, 1, 1), couleur=CHAMP, op=0.3)
        q = self.bloc(["Quelles propriétés", "suffisent ?"], 42, JAUNE_TITRE)
        q.move_to(P(0, 0.15)).align_to(P(-6.0, 0), LEFT)
        self.play(FadeIn(f[0]), run_time=0.4)
        self.au_mot("Quelles propriétés")
        self.play(FadeIn(q, shift=UP * 0.2), Create(f[1]), run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Eva, cartographe ───────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ev = eva(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Eva")
        nom = self.t("Eva", 40, BLEU_CALCUL).next_to(ev, UP, buff=0.35)
        self.play(FadeIn(ev, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est cartographe")
        met = self.t("cartographe", 30, BLEU_CALCUL).next_to(ev, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("elle dessine des cartes")
        cf = carte_fond(P(2.3, 0.3), 7.0, 4.6)
        champs = [pts_rect(P(0.4, 1.3), 2.4, 1.3), pts_losange(P(3.6, 1.3), 1.3, 0.85), pts_carre(P(1.0, -0.9), 1.7),
                  pts_rect(P(4.0, -0.9), 2.2, 1.6, 12)]
        ch = VGroup(*[quad(p, CHAMP, 0.35, 4) for p in champs])
        riv = CubicBezier(P(-1.2, -1.95), P(1.0, -1.2), P(2.5, -2.4), P(5.8, -1.6), stroke_color="#38bdf8",
                          stroke_width=8)
        self.play(FadeIn(cf), Create(riv), run_time=0.6)
        self.au_mot("Elle ne voit pas les champs")
        brouil = VGroup(*[RoundedRectangle(width=p_.width + 0.3, height=p_.height + 0.3, corner_radius=0.3,
                                           fill_color="#94a3b8", fill_opacity=0.55, stroke_width=0).move_to(p_)
                          for p_ in ch])
        self.play(FadeIn(brouil), run_time=0.4)
        self.au_mot("par message")
        env = enveloppe(P(-2.6, 2.4), 1.1)
        self.play(FadeIn(env, shift=RIGHT * 0.8), run_time=0.5)
        self.au_mot("Elle doit écrire leur nom")
        qs = VGroup(*[nom_sur("?", p_.get_center(), 40, JAUNE_TITRE) for p_ in brouil])
        self.play(LaggedStart(*[FadeIn(q, scale=1.4) for q in qs], lag_ratio=0.2), run_time=0.8)
        self.attendre_voix()

    # ── 02 → 04 : un message, un champ, un nom ──────────────────────────────
    def message(self, cle, pts, droits, cotes, lignes, nom, mot_nom, concl, fs_m=34):
        """lignes = [(texte, mot), …] : le message, ligne par ligne au mot (avec ses codages) ; puis le nom."""
        self.ecran(cle)
        f = figure_quad(pts, "", (), (0, 0, 0, 0), couleur=CHAMP, op=0.3)
        self.add(carte_fond(P(-3.55, -0.3), 5.9, 4.8), f)
        fi = fiche([s for s, _ in lignes], fs_m, titre="Message :", bord="#38bdf8")
        fi.move_to(P(0, 1.9)).align_to(P(self.XL, 0), LEFT)
        self.au_mot("Message")
        self.play(FadeIn(fi[0]), FadeIn(fi[1][0]), run_time=0.35)
        cod = codages(pts, droits, cotes, nom)
        for k, (s, mot) in enumerate(lignes):
            if mot is None:   # la suite de la ligne d'avant, déjà dite
                self.play(FadeIn(fi[1][k + 1], shift=UP * 0.1), run_time=0.3)
                continue
            self.au_mot(mot)
            anims = [FadeIn(fi[1][k + 1], shift=UP * 0.1)]
            if "angle" in s:
                anims.append(Create(cod[0]))
            if "côté" in s:
                anims.append(Create(cod[1]))
            self.play(*anims, run_time=0.5)
        self.au_mot(mot_nom)
        c = self.bloc(concl, 40, VERT_OK)
        self.col(c, fi.get_bottom()[1] - 0.45 - c.height / 2, self.XL)
        n = nom_sur(nom, centre(pts), 36, WHITE)
        self.play(FadeIn(c, shift=UP * 0.1), FadeIn(n, scale=1.3), run_time=0.5)
        self.insister(n, 1.15, 0.25)
        return f, cod, c

    def ecran_rectangle(self):
        self.message("02-rectangle", pts_rect(self.C0, 4.6, 2.3), (0, 1, 2, 3), (0, 0, 0, 0),
                     [("4 angles droits.", "4 angles droits")], "rectangle", "Cela suffit",
                     ["Cela suffit :", "c'est un rectangle."])
        self.attendre_voix()

    def ecran_losange(self):
        self.message("03-losange", pts_losange(self.C0, 2.5, 1.45), (), (1, 1, 1, 1),
                     [("4 côtés de", "4 côtés"), ("même longueur.", None)], "losange", "Cela suffit",
                     ["Cela suffit :", "c'est un losange."])
        self.attendre_voix()

    def ecran_carre(self):
        f, cod, c = self.message("04-carre", pts_carre(self.C0, 3.0), (0, 1, 2, 3), (1, 1, 1, 1),
                                 [("4 angles droits", "4 angles droits"), ("et 4 côtés de", "4 côtés"), ("même longueur.", None)],
                                 "carré", "C'est un carré", ["C'est un carré !"])
        self.au_mot("les propriétés du rectangle")
        l2 = self.bloc(["Il a les propriétés", "du rectangle"], 36, WHITE)
        self.col(l2, c.get_bottom()[1] - 0.35 - l2.height / 2, self.XL)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(cod[0], scale_factor=1.4), run_time=0.5)
        self.au_mot("et celles du losange")
        l3 = self.t("et celles du losange.", 36, WHITE)
        self.col(l3, l2.get_bottom()[1] - 0.12 - l3.height / 2, self.XL)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(cod[1], scale_factor=1.5), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        pts = pts_rect(P(-3.75, 1.8), 4.4, 2.0)
        f = figure_quad(pts, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=CHAMP, op=0.3, nom="lien Q1")

        def h0(sc):
            sc.play(FadeIn(f[0]), run_time=0.3)
            sc.play(Create(f[1]), run_time=0.4)

        def apres(sc):
            sc.play(FadeIn(nom_sur("rectangle", centre(pts), 34), scale=1.3), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un champ a 4 angles droits.", "Quel est son nom ?"],
                             [self.choixn(["un rectangle"], 30), self.choixn(["un losange"], 30),
                              self.choixn(["on ne peut", "pas savoir"], 30)], 0,
                             ["4 angles droits suffisent :", "c'est un rectangle."],
                             -0.05, mot_q="Un champ a", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (4 côtés égaux : losange, pas forcément carré) ────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        c0 = P(-3.6, -0.55)
        a = 2.6
        pl = pts_losange_cote(c0, a, 58)
        f = figure_quad(pl, "", (), (1, 1, 1, 1), couleur=CHAMP, op=0.3, nom="lien piège losange")
        self.add(f)
        xl = 0.75
        self.au_mot("4 côtés égaux ne suffisent pas")
        l1 = self.bloc(["4 côtés égaux ne", "suffisent pas pour", "dire carré."], 38, WHITE)
        self.col(l1, 1.75, xl)
        n = nom_sur("carré ?", centre(pl), 34, WHITE)
        x = croix_r(centre(pl), 0.5, 9)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(n), run_time=0.45)
        self.play(Create(x), run_time=0.35)
        self.au_mot("Pour un carré, il faut les deux")
        l2 = self.t("Pour un carré, il faut :", 38, JAUNE_TITRE)
        self.col(l2, 0.05, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeOut(x), FadeOut(n), run_time=0.4)
        self.au_mot("4 côtés égaux et")
        l3 = self.t("4 côtés égaux", 38, COTE_C)
        self.col(l3, -0.7, xl + 0.4)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(f[1], scale_factor=1.4), run_time=0.4)
        self.au_mot("4 angles droits")
        l4 = self.t("et 4 angles droits.", 38, DROIT_Q)
        self.col(l4, -1.35, xl + 0.4)
        pc = pts_losange_cote(c0, a, 90)
        f2 = figure_quad(pc, "", (0, 1, 2, 3), (1, 1, 1, 1), couleur=CHAMP, op=0.3, nom="lien piège carré")
        self.play(FadeIn(l4, shift=UP * 0.1), Transform(f[0], f2[0]), Transform(f[1], f2[1][1]), run_time=0.8)
        self.play(Create(f2[1][0]), run_time=0.4)
        self.play(FadeIn(nom_sur("carré", centre(pc), 34, VERT_OK), scale=1.3), run_time=0.35)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        pts = pts_carre(P(-3.4, 1.8), 2.4)
        f = figure_quad(pts, "", (0, 1, 2, 3), (1, 1, 1, 1), couleur=CHAMP, op=0.3, nom="lien Q2")
        lab = etiquette_cote("200 m", pts[3], pts[0], 30, COTE_C, dehors=centre(pts), ecart=0.25, audit=False)

        def h0(sc):
            sc.play(FadeIn(f[0]), Create(f[1][1]), FadeIn(lab), run_time=0.5)

        def h1(sc):
            sc.play(Create(f[1][0]), run_time=0.4)

        def apres(sc):
            sc.play(FadeIn(nom_sur("carré", centre(pts), 34), scale=1.3), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un champ a 4 côtés de 200 m,", "et 4 angles droits. Quel est",
                              "son nom le plus précis ?"],
                             [self.choixn(["un losange"], 30), self.choixn(["un carré"], 30),
                              self.choixn(["un rectangle"], 30)], 1,
                             ["4 côtés égaux et 4 angles", "droits : c'est un carré."],
                             -0.05, mot_q="Un champ a", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 08 : le défi (la clôture du champ en losange) ───────────────────────
    PD = pts_losange(P(-2.75, -0.45), 2.4, 1.5)

    def fig_defi(self):
        pts = self.PD
        f = figure_quad(pts, "", (), (1, 1, 1, 1), couleur=CHAMP, op=0.3, nom="lien défi")
        l1 = etiquette_cote("150 m", pts[3], pts[0], 30, WHITE, dehors=centre(pts), ecart=0.2, audit=False)
        return pts, f, l1

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        pts, f, l1 = self.fig_defi()
        xl = 1.4
        self.au_mot("Un champ en losange")
        t1 = self.t("Un champ en losange,", 38)
        self.col(t1, 2.1, xl)
        self.play(FadeIn(f), FadeIn(t1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("150 mètres")
        t2 = self.t("un côté de 150 m.", 38)
        self.col(t2, 1.4, xl)
        self.play(FadeIn(t2, shift=UP * 0.1), FadeIn(l1), run_time=0.35)
        self.au_mot("Eva dessine la clôture")
        t3 = self.t("La clôture tout autour :", 38, TOUR_C)
        self.col(t3, 0.5, xl)
        self.play(FadeIn(t3, shift=UP * 0.1), Create(tour(pts)), run_time=1.2)
        self.au_mot("Combien de mètres")
        q = self.bloc(["Combien de mètres", "de clôture ?"], 40, JAUNE_TITRE)
        self.col(q, -0.6, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        pts, f, l1 = self.fig_defi()
        self.add(f, l1, tour(pts))
        xl = 1.4
        self.au_mot("Un losange a 4 côtés égaux")
        t1 = self.bloc(["Un losange a", "4 côtés égaux."], 38, VERT_OK)
        self.col(t1, 2.0, xl)
        g = centre(pts)
        autres = VGroup(*[etiquette_cote("150 m", pts[i], pts[(i + 1) % 4], 30, WHITE, dehors=g, ecart=0.2, audit=False)
                          for i in (0, 1, 2)])
        self.play(FadeIn(t1, shift=UP * 0.1), LaggedStart(*[TransformFromCopy(l1, m) for m in autres], lag_ratio=0.2),
                  run_time=0.9)
        self.au_mot("4 fois 150")
        lg = self.ligne([("4 × 150", WHITE), ("= 600 m", VERT_OK)], 42, buff=0.25)
        self.col(lg, 0.4, 0.9)
        self.play(FadeIn(lg[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("600 mètres")
        self.play(FadeIn(lg[1], shift=UP * 0.1), run_time=0.35)
        self.insister(lg[1], 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        r = figure_quad(pts_rect(P(0, 1.55), 2.0, 1.0), "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=CHAMP, op=0.3, taille=0.2)
        lo = figure_quad(pts_losange(P(0, 0), 1.1, 0.65), "", (), (1, 1, 1, 1), couleur=CHAMP, op=0.3)
        ca = figure_quad(pts_carre(P(0, -1.65), 1.2), "", (0, 1, 2, 3), (1, 1, 1, 1), couleur=CHAMP, op=0.3, taille=0.2)
        fig = VGroup(r, lo, ca)
        lignes = self.finale_gauche(fig, textes=[
            ("4 angles droits :", "rectangle."),
            ("4 côtés égaux :", "losange."),
            ("Les deux propriétés", "ensemble : carré.")],
            fs=32, xl=-2.3)
        self.add(fig)
        self.au_mot("4 angles droits")
        self.montrer_ligne(lignes[0], Indicate(r, scale_factor=1.15))
        self.au_mot("4 côtés égaux")
        self.montrer_ligne(lignes[1], Indicate(lo, scale_factor=1.15))
        self.au_mot("Les deux propriétés")
        self.montrer_ligne(lignes[2], Indicate(ca, scale_factor=1.15))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_rectangle()
        self.ecran_losange()
        self.ecran_carre()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
