# quadri_construire.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q8 : CONSTRUIRE ET COMPLÉTER UN QUADRILATÈRE
# (micro quadrilatere_completer_construire), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau :
# 6e-quadri-construire-short (« Le carré à main levée »).
# Décor et métier : Lou, MARAÎCHÈRE (sa planche de potager 6 m × 2 m, dessinée d'abord sur le cahier :
# 6 cm × 2 cm, à la règle et à l'équerre).
# Q1 C (en B : un angle droit), Q2 B (rectangle + 4 côtés égaux = carré). Piège : pas de dernier côté à vue d'œil.
# Voix : manim/voix/6e-quadri-construire.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:construire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_construire.py QuadriConstruire6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh construire QuadriConstruire6e 08
# Sortie : manim/sorties/6e/maths/quadrilateres/08-construire/eleveai-maths-6e-quadri-construire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_prop_6e_commun import *  # noqa: E402,F403

TERRE = "#78350f"
BOIS_B = "#a16207"
TRAIT = "#e2e8f0"    # le crayon sur le cahier
CM = 0.8             # 1 cm du cahier = 0.8 unité


def planche(pts, rangs=2, par_rang=6):
    """Une planche de potager : terre brune, salades vertes en rangs."""
    p = quad(pts, TERRE, 0.85, 5).set_stroke(BOIS_B)
    a, b, c, d = [arr(q) for q in pts]
    sal = VGroup()
    for i in range(rangs):
        for j in range(par_rang):
            u, v = (j + 0.5) / par_rang, (i + 0.5) / rangs
            q = a + (b - a) * u + (d - a) * v
            sal.add(Circle(radius=0.13, fill_color="#22c55e", fill_opacity=1, stroke_color="#14532d", stroke_width=2)
                    .move_to(q))
    return VGroup(p, sal)


def demi_droite(a, d, l, couleur=TRAIT, sw=4):
    """Une demi-droite en pointillé, de a dans la direction d, longueur l."""
    a, d = arr(a), arr(d)
    return DashedLine(a, a + d / np.linalg.norm(d) * l, color=couleur, stroke_width=sw, dash_length=0.13)


class QuadriConstruire6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-construire"
    fichier_marques = "quadri_construire_marques.json"
    ceinture = "verte"
    XL = 0.75
    PTS = pts_rect(P(-3.4, -0.6), 6 * CM, 2 * CM)   # A (bas-gauche), B, C, D : 6 cm × 2 cm sur le cahier

    def cahier(self):
        return VGroup(Rectangle(width=6.2, height=4.8, fill_color="#f8fafc", fill_opacity=0.06, stroke_color=GRAY_B,
                                stroke_width=3).move_to(P(-3.4, -0.3)),
                      quadrillage(-6.4, -2.6, 15, 11, 0.4, GRILLE_C, 1.5))

    def lettre(self, i, pts=None):
        return noms_sommets(pts or self.PTS, "ABCD", 38)[i]

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Construire et compléter un quadrilatère", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Construire")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        pts = pts_rect(P(3.6, 0.0), 3.4, 1.4)
        f = figure_quad(pts, "", (0, 1, 2, 3), (0, 0, 0, 0), couleur=TRAIT, op=0.08)
        self.play(FadeIn(f), run_time=0.4)
        q = self.bloc(["Avec la règle", "et l'équerre."], 42, JAUNE_TITRE)
        q.move_to(P(0, 0.15)).align_to(P(-6.0, 0), LEFT)
        self.au_mot("Avec la règle")
        rg = regle(pts[0], pts[1], CM, dy=-0.42)
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(rg), run_time=0.45)
        self.au_mot("et l'équerre")
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeIn(equerre(pts[1], UP, 1.2)), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Lou, maraîchère ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        lo = lou(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Lou")
        nom = self.t("Lou", 40, BLEU_CALCUL).next_to(lo, UP, buff=0.4)
        self.play(FadeIn(lo, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est maraîchère")
        met = self.t("maraîchère", 30, BLEU_CALCUL).next_to(lo, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("une planche de potager")
        pl = planche(pts_rect(P(1.6, 1.45), 5.4, 1.8), 2, 9)
        self.play(FadeIn(pl, shift=UP * 0.2), run_time=0.6)
        self.au_mot("6 mètres")
        m1 = etiquette_cote("6 m", pts_rect(P(1.6, 1.45), 5.4, 1.8)[2], pts_rect(P(1.6, 1.45), 5.4, 1.8)[3], 32, WHITE,
                            dehors=P(1.6, 1.45))
        self.play(FadeIn(m1), run_time=0.3)
        self.au_mot("2 mètres")
        pp_ = pts_rect(P(1.6, 1.45), 5.4, 1.8)
        m2 = etiquette_cote("2 m", pp_[3], pp_[0], 32, WHITE, dehors=P(1.6, 1.45))
        self.play(FadeIn(m2), run_time=0.3)
        self.au_mot("sur son cahier")
        cah = VGroup(Rectangle(width=5.2, height=2.3, fill_color="#f8fafc", fill_opacity=0.06, stroke_color=GRAY_B,
                               stroke_width=3).move_to(P(1.6, -1.25)),
                     quadrillage(-1.0, -2.4, 13, 5, 0.4, GRILLE_C, 1.5))
        cp = pts_rect(P(1.4, -1.2), 6 * 0.6, 2 * 0.6)
        r = quad(cp, TRAIT, 0.06, 4)
        self.play(FadeIn(cah), Create(r), run_time=0.6)
        self.au_mot("6 centimètres")
        c1 = etiquette_cote("6 cm", cp[2], cp[3], 28, JAUNE_TITRE, dehors=centre(cp), ecart=0.1)
        self.play(FadeIn(c1), run_time=0.3)
        self.au_mot("2 centimètres")
        c2 = etiquette_cote("2 cm", cp[3], cp[0], 28, JAUNE_TITRE, dehors=centre(cp), ecart=0.12)
        self.play(FadeIn(c2), run_time=0.3)
        self.attendre_voix()

    # ── 02 : étapes 1 et 2 (le côté, les deux angles droits) ────────────────
    def ecran_premier_cote(self):
        self.ecran("02-premier-cote")
        A, B, C, D = [arr(p) for p in self.PTS]
        self.add(self.cahier())
        xl = self.XL
        self.au_mot("Étape 1")
        e1 = self.t("Étape 1 :", 38, JAUNE_TITRE)
        self.col(e1, 2.3, xl)
        self.play(FadeIn(e1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("elle trace le côté A B")
        rg = regle(A, B, CM, dy=-0.45)
        ab = Line(A, B, stroke_color=TRAIT, stroke_width=6)
        t1 = self.t("le côté AB,", 38)
        self.col(t1, 1.65, xl + 0.3)
        self.play(FadeIn(rg), FadeIn(t1, shift=UP * 0.1), run_time=0.4)
        self.play(Create(ab), FadeIn(self.lettre(0)), FadeIn(self.lettre(1)), run_time=0.6)
        self.au_mot("de 6 centimètres")
        t1b = self.t("de 6 cm.", 38, COTE_C)
        self.col(t1b, 1.0, xl + 0.3)
        self.play(FadeIn(t1b, shift=UP * 0.1), Indicate(ab, color=COTE_C), run_time=0.4)
        self.au_mot("Étape 2")
        e2 = self.t("Étape 2 :", 38, JAUNE_TITRE)
        self.col(e2, 0.0, xl)
        self.play(FadeIn(e2, shift=UP * 0.1), FadeOut(rg), run_time=0.3)
        self.au_mot("avec l'équerre")
        t2 = self.bloc(["un angle droit en A", "et un angle droit en B."], 36)
        self.col(t2, -0.9, xl + 0.3)
        eq = equerre(A, RIGHT, 1.5)
        self.play(FadeIn(eq), run_time=0.35)
        self.au_mot("un angle droit en A")
        da = demi_droite(A, UP, 2.6)
        self.play(Create(da), Create(coins_droits(self.PTS, (0,))), FadeIn(t2[0], shift=UP * 0.1), run_time=0.5)
        self.au_mot("un angle droit en B")
        eq2 = equerre(B, UP, 1.5)
        self.play(ReplacementTransform(eq, eq2), run_time=0.4)
        db = demi_droite(B, UP, 2.6)
        self.play(Create(db), Create(coins_droits(self.PTS, (1,))), FadeIn(t2[1], shift=UP * 0.1), run_time=0.5)
        self.play(FadeOut(eq2), run_time=0.3)
        self.attendre_voix()

    # ── 03 : étapes 3 et 4 (reporter, fermer, vérifier) ─────────────────────
    def ecran_fermer(self):
        self.ecran("03-fermer")
        A, B, C, D = [arr(p) for p in self.PTS]
        self.add(self.cahier(), Line(A, B, stroke_color=TRAIT, stroke_width=6), demi_droite(A, UP, 2.6),
                 demi_droite(B, UP, 2.6), coins_droits(self.PTS, (0, 1)), self.lettre(0), self.lettre(1))
        xl = self.XL
        self.au_mot("Étape 3")
        e3 = self.t("Étape 3 :", 38, JAUNE_TITRE)
        self.col(e3, 2.3, xl)
        self.play(FadeIn(e3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("elle reporte 2 centimètres")
        t3 = self.t("reporter 2 cm :", 38, COTE_C)
        self.col(t3, 1.65, xl + 0.3)
        r1 = regle(A, D + UP * 0.4, CM, dy=0.45, deborde=0.2)
        self.play(FadeIn(r1), FadeIn(t3, shift=UP * 0.1), run_time=0.45)
        self.au_mot("elle place D et C")
        t3b = self.t("D et C.", 38)
        self.col(t3b, 1.0, xl + 0.3)
        self.play(FadeIn(croix(D, TRAIT)), FadeIn(self.lettre(3)), FadeIn(t3b, shift=UP * 0.1), run_time=0.4)
        r2 = regle(B, C + UP * 0.4, CM, dy=-0.45, deborde=0.2)
        self.play(ReplacementTransform(r1, r2), run_time=0.35)
        self.play(FadeIn(croix(C, TRAIT)), FadeIn(self.lettre(2)), run_time=0.3)
        self.play(FadeOut(r2), run_time=0.2)
        self.au_mot("Étape 4")
        e4 = self.t("Étape 4 :", 38, JAUNE_TITRE)
        self.col(e4, 0.0, xl)
        self.play(FadeIn(e4, shift=UP * 0.1), run_time=0.3)
        self.au_mot("elle relie C et D")
        t4 = self.t("relier C et D.", 38)
        self.col(t4, -0.65, xl + 0.3)
        cd = Line(C, D, stroke_color=TRAIT, stroke_width=6)
        self.play(Create(cd), FadeIn(t4, shift=UP * 0.1), run_time=0.5)
        self.au_mot("Elle vérifie à l'équerre")
        eq = equerre(C, LEFT, 1.2)
        self.play(FadeIn(eq), run_time=0.3)
        self.play(Create(coins_droits(self.PTS, (2,))), run_time=0.25)
        eq2 = equerre(D, DOWN, 1.2)
        self.play(ReplacementTransform(eq, eq2), run_time=0.35)
        self.play(Create(coins_droits(self.PTS, (3,))), run_time=0.25)
        self.au_mot("4 angles droits")
        t5 = self.t("4 angles droits !", 42, VERT_OK)
        self.col(t5, -1.5, xl)
        self.play(FadeOut(eq2), FadeIn(t5, shift=UP * 0.1), FadeIn(quad(self.PTS, COTE_C, 0.25, 0)), run_time=0.45)
        self.attendre_voix()

    # ── 04 : compléter en carré ─────────────────────────────────────────────
    def ecran_completer(self):
        self.ecran("04-completer")
        xl = self.XL
        c0 = P(-3.5, -0.3)
        self.au_mot("Pour compléter en carré")
        t0 = self.t("Compléter en carré :", 40, JAUNE_TITRE)
        self.col(t0, 2.4, xl)
        r = figure_quad(pts_rect(c0, 4.4, 2.2), "", (0, 1, 2, 3), (0, 0, 0, 0), nom="construire rect")
        self.play(FadeIn(t0, shift=UP * 0.1), FadeIn(r), run_time=0.45)
        self.au_mot("un rectangle devient un carré")
        t1 = self.bloc(["Rectangle → carré :", "4 côtés égaux."], 38)
        t1[1].set_color(COTE_C)
        self.col(t1, 1.25, xl)
        self.play(FadeIn(t1[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("4 côtés sont égaux")
        ca = figure_quad(pts_carre(c0, 3.0), "", (0, 1, 2, 3), (1, 1, 1, 1), nom="construire carré 1")
        self.play(FadeIn(t1[1], shift=UP * 0.1), Transform(r[0], ca[0]), Transform(r[1][0], ca[1][0]), run_time=0.8)
        self.play(Create(ca[1][1]), run_time=0.35)
        self.add(ca)
        self.remove(r)
        self.au_mot("Un losange devient un carré")
        lo = figure_quad(pts_losange(c0, 2.3, 1.45), "", (), (1, 1, 1, 1), nom="construire losange")
        t2 = self.bloc(["Losange → carré :", "des angles droits."], 38)
        t2[1].set_color(DROIT_Q)
        self.col(t2, -0.35, xl)
        self.play(FadeOut(ca), FadeIn(lo), FadeIn(t2[0], shift=UP * 0.1), run_time=0.5)
        self.au_mot("s'il a des angles droits")
        cb = figure_quad(pts_losange(c0, 1.75, 1.75), "", (0, 1, 2, 3), (1, 1, 1, 1), nom="construire carré 2")
        self.play(FadeIn(t2[1], shift=UP * 0.1), Transform(lo[0], cb[0]), Transform(lo[1][1], cb[1][1]), run_time=0.8)
        self.play(Create(cb[1][0]), run_time=0.4)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        A, B = P(-5.9, 0.7), P(-1.7, 0.7)
        pts = [A, B, B + UP * 1.4, A + UP * 1.4]
        ab = Line(A, B, stroke_color=TRAIT, stroke_width=6)
        lab = etiquette_cote("6 cm", A, B, 30, COTE_C, dehors=A + UP, ecart=0.15, audit=False)
        la, lb = noms_sommets(pts, "AB", 38)
        da = demi_droite(A, UP, 2.4)
        ca = coins_droits(pts, (0,))
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(B + P(-0.45, 0.75))

        def h0(sc):
            sc.play(Create(ab), FadeIn(la), FadeIn(lb), FadeIn(lab), run_time=0.5)
            sc.play(Create(da), Create(ca), run_time=0.45)

        def h1(sc):
            sc.play(FadeIn(qm, scale=1.5), run_time=0.3)

        def apres(sc):
            eq = equerre(B, UP, 1.3)
            sc.play(FadeOut(qm), FadeIn(eq), run_time=0.35)
            sc.play(Create(demi_droite(B, UP, 2.4, VERT_OK)), Create(coins_droits(pts, (1,), couleur=VERT_OK)),
                    run_time=0.5)
            sc.play(FadeOut(eq), run_time=0.25)

        self.question_cercle("05-question", "05b-reponse",
                             ["Lou a tracé AB et l'angle", "droit en A. Que trace-t-elle", "en B ?"],
                             [self.choixn(["un cercle"], 30), self.choixn(["un côté de 6 cm"], 30),
                              self.choixn(["un angle droit"], 30)], 2,
                             ["Un rectangle a 4 angles droits :", "en B aussi, à l'équerre."],
                             -0.05, mot_q="Lou a tracé", hooks={0: h0, 2: h1}, autres_r=apres)

    # ── 06 : le piège (pas à vue d'œil) ─────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        pts = pts_rect(P(-3.4, -1.0), 6 * CM, 2 * CM)
        A, B, C, D = [arr(p) for p in pts]
        base = VGroup(Line(A, B, stroke_color=TRAIT, stroke_width=6), Line(B, B + UP * 2.2, stroke_color=TRAIT,
                                                                                stroke_width=6),
                      Line(A, A + UP * 2.2, stroke_color=TRAIT, stroke_width=6), coins_droits(pts, (0, 1)),
                      noms_sommets(pts, "AB", 38)[0], noms_sommets(pts, "AB", 38)[1])
        self.add(base)
        xl = 0.75
        self.au_mot("On ne trace pas le dernier côté")
        l1 = self.bloc(["Pas de dernier côté", "à vue d'œil !"], 38, ROUGE_ERREUR)
        self.col(l1, 1.9, xl)
        tordu = VMobject(stroke_color=ROUGE_ERREUR, stroke_width=6).set_points_smoothly(
            [A + UP * 2.0, A + P(1.2, 1.55), A + P(2.6, 2.05), A + P(3.8, 1.35), B + UP * 1.75])
        self.play(FadeIn(l1, shift=UP * 0.1), Create(tordu), run_time=0.7)
        x = croix_r(A + P(2.4, 1.75), 0.35, 8)
        self.play(Create(x), run_time=0.3)
        self.au_mot("On reporte la longueur")
        l2 = self.bloc(["On reporte la longueur", "avec la règle,"], 38, COTE_C)
        self.col(l2, 0.4, xl)
        rg = regle(A, D + UP * 0.4, CM, dy=0.45, deborde=0.2)
        self.play(FadeOut(tordu), FadeOut(x), FadeIn(rg), FadeIn(l2, shift=UP * 0.1), FadeIn(croix(D, TRAIT)),
                  run_time=0.45)
        self.play(rg.animate.become(regle(B, C + UP * 0.4, CM, dy=-0.45, deborde=0.2)), run_time=0.3)
        self.play(FadeIn(croix(C, TRAIT)), FadeOut(rg), Create(Line(D, C, stroke_color=TRAIT, stroke_width=6)),
                  run_time=0.35)
        self.au_mot("puis on vérifie les angles droits")
        l3 = self.bloc(["puis on vérifie les", "angles droits à l'équerre."], 38, VERT_OK)
        self.col(l3, -1.1, xl)
        eq = equerre(C, LEFT, 1.1)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(eq), Create(coins_droits(pts, (2,))), run_time=0.5)
        eq2 = equerre(D, DOWN, 1.1)
        self.play(ReplacementTransform(eq, eq2), run_time=0.35)
        self.play(Create(coins_droits(pts, (3,))), FadeOut(eq2), run_time=0.35)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c0 = P(-3.75, 1.8)
        f = figure_quad(pts_rect(c0, 4.4, 2.0), "", (0, 1, 2, 3), (0, 0, 0, 0), nom="construire Q2")

        def h0(sc):
            sc.play(FadeIn(f[0]), Create(f[1]), run_time=0.5)

        def apres(sc):
            ca = figure_quad(pts_carre(c0, 2.3), "", (0, 1, 2, 3), (1, 1, 1, 1), nom="construire Q2 carré")
            sc.play(Transform(f[0], ca[0]), Transform(f[1][0], ca[1][0]), run_time=0.8)
            sc.play(Create(ca[1][1]), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un rectangle a 4 angles droits", "codés. Que faut-il en plus",
                              "pour que ce soit un carré ?"],
                             [self.choixn(["un angle droit", "de plus"], 28), self.choixn(["4 côtés égaux"], 28),
                              self.choixn(["une diagonale"], 28)], 1,
                             ["Un carré : un rectangle dont", "les 4 côtés sont égaux."],
                             -0.05, mot_q="Un rectangle a", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (la bordure de la planche carrée) ──────────────────────
    PD = pts_carre(P(-2.9, -0.45), 2.7)

    def fig_defi(self):
        pts = self.PD
        pl = planche(pts, 4, 4)
        l1 = etiquette_cote("3 m", pts[3], pts[0], 32, WHITE, dehors=centre(pts), ecart=0.2, audit=False)
        return pts, pl, l1

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        pts, pl, l1 = self.fig_defi()
        xl = 1.2
        self.au_mot("Lou fait aussi")
        t1 = self.t("Une planche carrée :", 38)
        self.col(t1, 2.1, xl)
        self.play(FadeIn(pl), FadeIn(t1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("3 mètres")
        t2 = self.ligne([("3 m", WHITE), ("de côté.", WHITE)], 38, buff=0.2)   # la synchro calait « 3 m de côté » sur « côté »
        self.col(t2, 1.4, xl)
        self.play(FadeIn(t2[0], shift=UP * 0.1), FadeIn(l1), run_time=0.3)
        self.au_mot("de côté")
        self.play(FadeIn(t2[1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("une bordure en bois")
        t3 = self.bloc(["Une bordure en bois", "tout autour."], 38, TOUR_C)
        self.col(t3, 0.35, xl)
        self.play(FadeIn(t3, shift=UP * 0.1), Create(tour(pts, BOIS_B, 16)), run_time=1.2)
        self.au_mot("Combien de mètres")
        q = self.bloc(["Combien de mètres", "de bordure ?"], 40, JAUNE_TITRE)
        self.col(q, -0.9, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        pts, pl, l1 = self.fig_defi()
        self.add(pl, l1, tour(pts, BOIS_B, 16))
        xl = 1.2
        self.au_mot("Un carré a 4 côtés égaux")
        t1 = self.bloc(["Un carré a", "4 côtés égaux."], 38, VERT_OK)
        self.col(t1, 2.0, xl)
        g = centre(pts)
        autres = VGroup(*[etiquette_cote("3 m", pts[i], pts[(i + 1) % 4], 32, WHITE, dehors=g, ecart=0.2, audit=False)
                          for i in (0, 1, 2)])
        self.play(FadeIn(t1, shift=UP * 0.1), LaggedStart(*[TransformFromCopy(l1, m) for m in autres], lag_ratio=0.2),
                  run_time=0.9)
        self.au_mot("4 fois 3")
        lg = self.ligne([("4 × 3", WHITE), ("= 12 m", VERT_OK)], 44, buff=0.25)
        self.col(lg, 0.4, xl)
        self.play(FadeIn(lg[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("12 mètres")
        self.play(FadeIn(lg[1], shift=UP * 0.1), run_time=0.35)
        self.insister(lg[1], 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        pts = pts_rect(P(0, 0), 3.0, 1.2)
        fig = VGroup(figure_quad(pts, "ABCD", (0, 1, 2, 3), (0, 0, 0, 0), couleur=TRAIT, op=0.08, fs=28),
                     equerre(pts[1], UP, 0.9))
        lignes = self.finale_gauche(fig, textes=[
            ("Construire un rectangle :", "un côté, deux angles droits", "à l'équerre,"),
            ("on reporte la largeur,", "on ferme."),
            ("On vérifie toujours", "les angles.")],
            fs=30, xl=-2.1)
        self.add(fig)
        self.au_mot("Pour construire un rectangle")
        self.montrer_ligne(lignes[0], Indicate(fig[1], scale_factor=1.2))
        self.au_mot("on reporte la largeur")
        self.montrer_ligne(lignes[1])
        self.au_mot("Et on vérifie toujours")
        self.montrer_ligne(lignes[2], Indicate(fig[0][1], scale_factor=1.3))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_premier_cote()
        self.ecran_fermer()
        self.ecran_completer()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
