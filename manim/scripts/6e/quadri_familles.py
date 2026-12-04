# quadri_familles.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q9 : DÉFIS, LES FAMILLES DE QUADRILATÈRES
# (micro quadrilatere_propriete_defi), AVEC VOIX. Paysage 16:9, CEINTURE BLEUE. Short jumeau :
# 6e-quadri-familles-short (« Le carré a deux familles »).
# Décor et métier : Malo, ILLUSTRATEUR DE BANDES DESSINÉES (ses cases rangées en familles : deux grandes
# bulles qui se chevauchent, les rectangles et les losanges ; les carrés dans les deux à la fois).
# Q1 B (un carré est toujours un rectangle), Q2 A (tout carré est un losange). Piège : un losange n'est pas
# toujours un carré.
# Voix : manim/voix/6e-quadri-familles.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:familles
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_familles.py QuadriFamilles6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh familles QuadriFamilles6e 09
# Sortie : manim/sorties/6e/maths/quadrilateres/09-familles/eleveai-maths-6e-quadri-familles.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_prop_6e_commun import *  # noqa: E402,F403

FAM_R = "#4ade80"   # la famille des rectangles
FAM_L = "#facc15"   # la famille des losanges
CASE = "#f8fafc"


def familles(c=ORIGIN, w=5.0, h=3.9, ecart=2.5, fs=30, noms=True):
    """Les deux familles : deux ellipses qui se chevauchent ; [0] rectangles, [1] losanges, [2] et [3] leurs noms.
    Le milieu (le chevauchement) est la famille des carrés."""
    c = arr(c)
    er = Ellipse(width=w, height=h, stroke_color=FAM_R, stroke_width=5, fill_color=FAM_R, fill_opacity=0.08) \
        .move_to(c + LEFT * ecart / 2)
    el = Ellipse(width=w, height=h, stroke_color=FAM_L, stroke_width=5, fill_color=FAM_L, fill_opacity=0.08) \
        .move_to(c + RIGHT * ecart / 2)
    g = VGroup(er, el)
    if noms:
        nr = hors_audit(Text("Rectangles", font_size=fs, color=FAM_R, weight=BOLD)).next_to(er, UP, buff=0.1) \
            .shift(LEFT * w * 0.18)
        nl = hors_audit(Text("Losanges", font_size=fs, color=FAM_L, weight=BOLD)).next_to(el, UP, buff=0.1) \
            .shift(RIGHT * w * 0.18)
        g.add(nr, nl)
    return g


class QuadriFamilles6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-familles"
    fichier_marques = "quadri_familles_marques.json"
    ceinture = "bleue"
    XL = 2.0
    VC = P(-2.35, -0.55)   # le centre des deux familles (écrans 02 → 04)

    def fam(self):
        return familles(self.VC, 4.9, 3.9, 2.4)

    def zone(self, k):
        """k = -1 : rectangles seulement ; 0 : les deux (carrés) ; 1 : losanges seulement."""
        return self.VC + RIGHT * k * 2.25

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis : les familles de quadrilatères", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Défis")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        fa = familles(P(3.4, 0.0), 3.6, 2.6, 1.7, 24)
        ca = figure_quad(pts_carre(P(3.4, -0.1), 0.9), "", (0, 1, 2, 3), (1, 1, 1, 1), op=0.3, taille=0.16)
        self.play(FadeIn(fa), run_time=0.4)
        self.au_mot("Un carré est-il un rectangle")
        q = self.bloc(["Un carré est-il", "un rectangle ?"], 42, JAUNE_TITRE)
        q.move_to(P(0, 0.15)).align_to(P(-6.0, 0), LEFT)
        self.play(FadeIn(q, shift=UP * 0.2), FadeIn(ca, scale=0.5), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Malo, illustrateur de BD ───────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ma = malo(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Malo")
        nom = self.t("Malo", 40, BLEU_CALCUL).next_to(ma, UP, buff=0.35)
        self.play(FadeIn(ma, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est illustrateur")
        met = self.bloc(["illustrateur", "de BD"], 28, BLEU_CALCUL).next_to(ma, DOWN, buff=0.15)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        page = Rectangle(width=6.0, height=4.6, fill_color=WHITE, fill_opacity=0.08, stroke_color=WHITE,
                         stroke_width=3).move_to(P(1.4, 0.2))
        cases = [pts_rect(P(-0.2, 1.4), 2.4, 1.4), pts_carre(P(2.25, 1.4), 1.4), pts_rect(P(3.75, 1.4), 1.1, 1.4),
                 pts_losange(P(0.0, -0.8), 1.3, 0.85), pts_carre(P(2.0, -0.8), 1.45), pts_rect(P(3.75, -0.8), 1.6, 1.0)]
        cs = VGroup(*[quad(p, CASE, 0.1, 4) for p in cases])
        self.au_mot("Ses cases ont 4 côtés")
        self.play(FadeIn(page), LaggedStart(*[Create(c) for c in cs], lag_ratio=0.12), run_time=0.9)
        self.au_mot("Il les range en familles")
        coul = (FAM_R, "#60a5fa", FAM_R, FAM_L, "#60a5fa", FAM_R)
        self.play(*[c.animate.set_fill(k, 0.4).set_stroke(k) for c, k in zip(cs, coul)], run_time=0.6)
        l = VGroup(self.t("les rectangles,", 32, FAM_R), self.t("les losanges", 32, FAM_L),
                   self.t("et les carrés.", 32, "#60a5fa")).arrange(RIGHT, buff=0.25).move_to(P(1.4, -2.75))
        for i, mot in enumerate(("les rectangles", "les losanges", "et les carrés")):
            self.au_mot(mot)
            self.play(FadeIn(l[i], shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 02 : un carré est un rectangle ──────────────────────────────────────
    def carre(self, c, codes=True, coins=True, s=1.25):
        return figure_quad(pts_carre(c, s), "", (0, 1, 2, 3) if coins else (), (1, 1, 1, 1) if codes else (0, 0, 0, 0),
                           op=0.35, taille=0.2, nom="familles carré")

    def ecran_carre_rectangle(self):
        self.ecran("02-carre-rectangle")
        fa = self.fam()
        self.add(fa[0], fa[2])
        ca = self.carre(P(-5.6, 2.2), codes=False)
        self.add(ca[0])
        xl = self.XL
        self.au_mot("Un carré a 4 angles droits")
        l1 = self.bloc(["Un carré a", "4 angles droits :"], 36, DROIT_Q)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(ca[1]), run_time=0.5)
        self.au_mot("Donc un carré est aussi un rectangle")
        l2 = self.bloc(["c'est aussi", "un rectangle !"], 40, FAM_R)
        self.col(l2, 0.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), ca.animate.move_to(self.zone(0)), run_time=0.8)
        self.play(Indicate(fa[0], color=FAM_R, scale_factor=1.03), run_time=0.5)
        self.au_mot("un rectangle particulier")
        l3 = self.bloc(["Un rectangle particulier,", "avec 4 côtés égaux."], 32, WHITE)
        self.col(l3, -0.6, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec 4 côtés égaux")
        cod = codage_cotes(pts_carre(self.zone(0), 1.25), (1, 1, 1, 1))
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(cod), run_time=0.45)
        self.attendre_voix()

    # ── 03 : un carré est un losange ────────────────────────────────────────
    def ecran_carre_losange(self):
        self.ecran("03-carre-losange")
        fa = self.fam()
        ca = self.carre(self.zone(0), codes=True, coins=False)
        self.add(fa[0], fa[2], ca)
        xl = self.XL
        self.au_mot("Un carré a aussi 4 côtés égaux")
        l1 = self.bloc(["Un carré a aussi", "4 côtés égaux :"], 36, COTE_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(ca[1][1], scale_factor=1.5), run_time=0.5)
        self.au_mot("Donc un carré est aussi un losange")
        l2 = self.bloc(["c'est aussi", "un losange !"], 40, FAM_L)
        self.col(l2, 0.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(fa[1]), FadeIn(fa[3]), run_time=0.7)
        self.play(Indicate(fa[1], color=FAM_L, scale_factor=1.03), run_time=0.5)
        self.au_mot("un losange particulier")
        l3 = self.bloc(["Un losange particulier,", "avec 4 angles droits."], 32, WHITE)
        self.col(l3, -0.6, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("avec 4 angles droits")
        co = coins_droits(pts_carre(self.zone(0), 1.25), taille=0.2)
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(co), run_time=0.45)
        self.attendre_voix()

    # ── 04 : dans les deux familles ; l'inverse est faux ────────────────────
    def ecran_familles(self):
        self.ecran("04-familles")
        fa = self.fam()
        ca = self.carre(self.zone(0))
        self.add(fa, ca)
        xl = self.XL
        self.au_mot("Le carré est à la fois")
        l1 = self.bloc(["Le carré est dans", "les deux familles."], 36, "#60a5fa")
        self.col(l1, 2.2, xl)
        zone = Intersection(fa[0], fa[1], fill_color="#60a5fa", fill_opacity=0.35, stroke_width=0)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(zone), run_time=0.6)
        self.bring_to_front(ca)
        self.au_mot("Mais l'inverse est faux")
        l2 = self.t("L'inverse est faux :", 38, ROUGE_ERREUR)
        self.col(l2, 0.75, xl)
        rp = pts_rect(self.zone(-1) + LEFT * 0.2, 1.3, 0.7)
        re_ = figure_quad(rp, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=FAM_R, op=0.35, taille=0.16, nom="familles rect")
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(re_), run_time=0.45)
        self.au_mot("un rectangle n'est pas toujours un carré")
        l3 = self.bloc(["un rectangle n'est pas", "toujours un carré."], 36, WHITE)
        self.col(l3, -0.3, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(re_, scale_factor=1.15), run_time=0.5)
        self.play(re_.animate.move_to(self.zone(0) + UP * 1.0), run_time=0.6)
        x = croix_r(re_.get_center(), 0.4, 8)
        self.play(Create(x), run_time=0.3)
        self.play(FadeOut(x), re_.animate.move_to(self.zone(-1) + LEFT * 0.2), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c0 = P(-3.7, 1.8)
        ca = figure_quad(pts_carre(c0, 2.1), "", (0, 1, 2, 3), (1, 1, 1, 1), op=0.35, nom="familles Q1")

        def h0(sc):
            sc.play(FadeIn(ca), run_time=0.45)

        def apres(sc):
            sc.play(Indicate(ca[1][0], scale_factor=1.4), run_time=0.5)
            sc.play(FadeIn(nom_sur("rectangle", c0, 32, FAM_R), scale=1.3), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un carré est-il", "un rectangle ?"],
                             [self.choixn(["non, jamais"], 30), self.choixn(["oui, toujours"], 30),
                              self.choixn(["seulement s'il", "est grand"], 30)], 1,
                             ["Un carré a 4 angles droits :", "c'est toujours un rectangle."],
                             -0.05, mot_q="Un carré est-il", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (un losange n'est pas toujours un carré) ──────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        pl = pts_losange(P(-3.4, -0.6), 2.4, 1.45)
        f = figure_quad(pl, "", (), (1, 1, 1, 1), couleur=FAM_L, op=0.3, nom="familles piège")
        self.add(f[0])
        xl = 0.75
        self.au_mot("Un losange n'est pas toujours un carré")
        l1 = self.bloc(["Un losange n'est pas", "toujours un carré."], 38, ROUGE_ERREUR)
        self.col(l1, 1.9, xl)
        n = nom_sur("carré ?", centre(pl), 32)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(n), run_time=0.45)
        self.play(Create(croix_r(centre(pl), 0.45, 9)), run_time=0.3)
        self.au_mot("Il a 4 côtés égaux")
        l2 = self.t("4 côtés égaux,", 38, COTE_C)
        self.col(l2, 0.6, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(f[1]), run_time=0.45)
        self.au_mot("mais pas forcément d'angle droit")
        l3 = self.bloc(["mais pas forcément", "d'angle droit."], 38, WHITE)
        self.col(l3, -0.6, xl)
        A, B = arr(pl[3]), arr(pl[0])   # le coin de gauche (aigu) et le bas
        eq = equerre(A, B - A, 1.3, couleur=ROUGE_ERREUR, fond=ROUGE_ERREUR)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(eq), run_time=0.5)
        self.play(Indicate(eq, color=ROUGE_ERREUR), run_time=0.5)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        fa = familles(P(-3.6, 1.55), 3.4, 2.3, 1.7, 24)
        ca = figure_quad(pts_carre(P(-3.6, 1.45), 0.75), "", (0, 1, 2, 3), (1, 1, 1, 1), op=0.35, taille=0.14)

        def h0(sc):
            sc.play(FadeIn(fa), FadeIn(ca), run_time=0.5)

        def apres(sc):
            sc.play(Indicate(fa[1], color=FAM_L, scale_factor=1.04), Indicate(ca, scale_factor=1.3), run_time=0.6)

        self.question_cercle("07-question", "07b-reponse",
                             ["Laquelle de ces phrases", "est vraie ?"],
                             [self.choixn(["tout carré est", "un losange"], 28),
                              self.choixn(["tout losange est", "un carré"], 28),
                              self.choixn(["tout rectangle", "est un carré"], 28)], 0,
                             ["Un carré a 4 côtés égaux :", "c'est un losange."],
                             -0.05, mot_q="Laquelle", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (la page de BD) ────────────────────────────────────────
    def page_bd(self):
        page = Rectangle(width=5.8, height=4.3, fill_color=WHITE, fill_opacity=0.06, stroke_color=WHITE,
                         stroke_width=3).move_to(P(-3.3, -0.45))
        car = [pts_carre(P(-5.25, 0.75), 1.3), pts_carre(P(-1.4, 0.75), 1.3), pts_carre(P(-3.3, -1.55), 1.3)]
        rec = [pts_rect(P(-3.3, 0.75), 2.0, 1.15), pts_rect(P(-1.35, -1.55), 1.5, 0.9)]
        los = [pts_losange(P(-5.2, -1.55), 0.95, 0.62)]
        cases = VGroup(*[quad(p, CASE, 0.1, 4) for p in car + rec + los])
        return page, car, rec, los, cases

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        page, car, rec, los, cases = self.page_bd()
        self.play(FadeIn(page), run_time=0.3)
        xl = 0.95
        lignes = (("3 cases carrées,", "3 cases carrées", cases[0:3]), ("2 cases rectangles", "2 cases rectangles", cases[3:5]),
                  ("non carrées,", "qui ne sont pas carrées", None), ("1 case en losange.", "1 case en losange", cases[5:6]))
        y = 2.2
        for txt, mot, cs in lignes:
            self.au_mot(mot)
            t = self.t(txt, 36)
            self.col(t, y, xl + (0.4 if cs is None else 0))
            anims = [FadeIn(t, shift=UP * 0.1)]
            if cs is not None:
                anims.append(LaggedStart(*[Create(c) for c in cs], lag_ratio=0.2))
            self.play(*anims, run_time=0.45)
            y -= 0.62
        self.au_mot("Combien de cases ont 4 angles droits")
        q = self.bloc(["Combien de cases ont", "4 angles droits ?"], 38, JAUNE_TITRE)
        self.col(q, -0.65, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        page, car, rec, los, cases = self.page_bd()
        self.add(page, cases)
        xl = 0.95
        self.au_mot("Les carrés et les rectangles")
        l1 = self.bloc(["Carrés et rectangles :", "4 angles droits."], 38, VERT_OK)
        self.col(l1, 2.0, xl)
        co = VGroup(*[coins_droits(p, taille=0.2) for p in car + rec])
        self.play(FadeIn(l1, shift=UP * 0.1), Create(co),
                  *[c.animate.set_fill(VERT_OK, 0.3) for c in cases[0:5]], run_time=0.7)
        self.au_mot("3 plus 2")
        lg = self.ligne([("3 + 2", WHITE), ("= 5 cases", VERT_OK)], 44, buff=0.25)
        self.col(lg, 0.6, xl)
        self.play(FadeIn(lg[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("5 cases")
        self.play(FadeIn(lg[1], shift=UP * 0.1), run_time=0.3)
        self.insister(lg[1], 1.12, 0.25)
        self.au_mot("Le losange n'a pas d'angle droit")
        l3 = self.bloc(["Le losange : pas", "d'angle droit."], 36, ROUGE_ERREUR)
        self.col(l3, -0.75, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(croix_r(centre(los[0]), 0.35, 7)), run_time=0.45)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        fa = familles(ORIGIN, 2.7, 2.2, 1.2, 22)
        ca = figure_quad(pts_carre(P(0, -0.1), 0.7), "", (0, 1, 2, 3), (1, 1, 1, 1), op=0.35, taille=0.14)
        fig = VGroup(fa, ca)
        lignes = self.finale_gauche(fig, textes=[
            ("Un carré est à la fois", "un rectangle et un losange."),
            ("Mais un rectangle, ou un", "losange, n'est pas toujours", "un carré.")],
            fs=30, xl=-2.0)
        self.add(fig)
        self.au_mot("Un carré est à la fois")
        self.montrer_ligne(lignes[0], Indicate(ca, scale_factor=1.3))
        self.au_mot("Mais un rectangle")
        self.montrer_ligne(lignes[1], Indicate(fa, scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_carre_rectangle()
        self.ecran_carre_losange()
        self.ecran_familles()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
