# mediatrice_defi.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, MÉDIATRICE M5 : DÉFIS (micro mediatrice_defi),
# AVEC VOIX. Paysage 16:9, CEINTURE BLEUE. Short jumeau : 6e-mediatrice-defi-short (le goûter des trois copains).
# Décor et métier : Bastien, SAPEUR-POMPIER (la caserne à égale distance de trois villages).
# Un point à égale distance de 3 points (2 médiatrices, la 3e passe aussi) ; le sommet d'un triangle isocèle.
# Q1 C (sur les trois médiatrices), Q2 B (isocèle en E : EF = EG).
# Voix : manim/voix/6e-mediatrice-defi.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py mediatrice:defi
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/mediatrice_defi.py MediatriceDefi6e
# python -m manim render -qh --disable_caching manim/scripts/6e/mediatrice_defi.py MediatriceDefi6e -o eleveai-maths-6e-mediatrice-defi --media_dir manim/scripts/6e/media-mediatrice-05
# Sortie : manim/sorties/6e/maths/mediatrice/05-defi/eleveai-maths-6e-mediatrice-defi.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F403
from mediatrice_6e_commun import _n  # noqa: E402

MED2_C, MED3_C = "#c084fc", "#38bdf8"   # les médiatrices de [BC] (violette) et de [AC] (bleue)


def centre_3(a, b, c):
    """Le point à égale distance de a, b, c (le croisement des médiatrices)."""
    ax, ay, bx, by, cx, cy = a[0], a[1], b[0], b[1], c[0], c[1]
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return np.array([ux, uy, 0.0])


def med_par(o, p, q, au_dela=1.0, en_deca=1.0, couleur=MED_C, sw=6):
    """La médiatrice de [pq], qui passe par o : du côté du milieu prolongée de au_dela, de l'autre de en_deca."""
    o, p, q = (np.array(x, dtype=float) for x in (o, p, q))
    m = (p + q) / 2
    u = _n(p, q)
    if np.dot(m - o, u) < 0:
        u = -u
    return Line(o - u * en_deca, m + u * au_dela, stroke_color=couleur, stroke_width=sw)


def caserne(s=1.0):
    """La caserne de pompiers : un bâtiment rouge, sa grande porte, le gyrophare."""
    m = Rectangle(width=1.0 * s, height=0.6 * s, fill_color="#dc2626", fill_opacity=1, stroke_color="#7f1d1d",
                  stroke_width=2).move_to(P(0, 0.3 * s))
    porte = Rectangle(width=0.5 * s, height=0.38 * s, fill_color="#fde68a", fill_opacity=1, stroke_width=0) \
        .move_to(P(0, 0.19 * s))
    gyro = Circle(radius=0.08 * s, fill_color="#38bdf8", fill_opacity=1, stroke_width=0).move_to(P(0, 0.68 * s))
    return VGroup(m, porte, gyro)


def pointille(p, q, couleur=MIL_C, sw=5):
    return DashedLine(np.array(p, dtype=float), np.array(q, dtype=float), color=couleur, stroke_width=sw,
                      dash_length=0.14)


class MediatriceDefi6e(PaysageMediatrice6e):
    nom_voix = "6e-mediatrice-defi"
    fichier_marques = "mediatrice_defi_marques.json"
    ceinture = "bleue"

    def villages(self, a, b, c, s=0.8, noms=True, fs=34):
        g = VGroup(*[maison(s).move_to(x, aligned_edge=DOWN) for x in (a, b, c)])
        if noms:
            g.add(point(a, "A", DL, fs), point(b, "B", DR, fs), point(c, "C", UL, fs))
        return g

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis de médiatrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Défis")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        a, b, c = P(1.3, -1.0), P(4.9, -0.7), P(2.6, 1.6)
        o = centre_3(a, b, c)
        tri = Polygon(a, b, c, stroke_color=SEG_C, stroke_width=5, fill_opacity=0)
        q = self.bloc(["À égale distance", "de trois points,", "et le triangle isocèle."], 36)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("Un point à égale distance")
        self.play(FadeIn(q[0], shift=UP * 0.2), Create(tri), run_time=0.5)
        self.au_mot("de trois points")
        self.play(FadeIn(q[1], shift=UP * 0.2), Create(med_par(o, a, b, 0.4, 0.5)), Create(med_par(o, b, c, 0.4, 0.5, MED2_C)),
                  Create(med_par(o, a, c, 0.4, 0.5, MED3_C)), run_time=0.6)
        self.play(FadeIn(Dot(o, radius=0.1, color=WHITE), scale=2), run_time=0.3)
        self.au_mot("le triangle isocèle")
        self.play(FadeIn(q[2], shift=UP * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.6)

    # ── 01 : Bastien, sapeur-pompier ────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        bs = bastien(1.3).move_to(P(-4.9, -0.4))
        self.au_mot("Voici Bastien")
        nom = self.t("Bastien", 40, BLEU_CALCUL).next_to(bs, UP, buff=0.35)
        self.play(FadeIn(bs, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est sapeur-pompier")
        met = self.t("sapeur-pompier", 26, BLEU_CALCUL).next_to(bs, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b, c = P(-1.9, -2.1), P(4.5, -1.6), P(1.8, 1.7)
        champ = Rectangle(width=8.0, height=6.0, fill_color="#166534", fill_opacity=0.35, stroke_width=0).move_to(P(1.4, -0.3))
        self.au_mot("une caserne")   # le champ entre AVEC la caserne (relecture HD : il restait vide 5 s)
        cs = caserne(1.1).move_to(P(1.6, -0.6))
        qm = hors_audit(Text("?", font_size=48, color=JAUNE_TITRE, weight=BOLD)).next_to(cs, UP, buff=0.12)
        self.play(FadeIn(champ), FadeIn(cs, scale=0.6), run_time=0.45)
        self.au_mot("trois villages")
        vg = self.villages(a, b, c, noms=False)
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in vg], lag_ratio=0.3), run_time=0.8)
        self.au_mot("A, B et C")
        pts = VGroup(point(a, "A", DL, 36), point(b, "B", DR, 36), point(c, "C", UL, 36))
        self.play(LaggedStart(*[FadeIn(x) for x in pts], lag_ratio=0.3), run_time=0.6)
        self.au_mot("Où la placer")
        self.play(FadeIn(qm, scale=1.5), run_time=0.35)
        self.play(cs.animate.shift(LEFT * 1.0), run_time=0.4)
        self.play(cs.animate.shift(RIGHT * 1.6 + UP * 0.4), run_time=0.4)
        self.play(cs.animate.shift(LEFT * 0.6 + DOWN * 0.4), run_time=0.35)
        self.attendre_voix()

    # ── 02 : deux médiatrices ───────────────────────────────────────────────
    def fig_tri(self):
        a, b, c = P(-5.6, -1.9), P(-1.3, -1.5), P(-3.7, 2.2)
        return a, b, c, centre_3(a, b, c)

    def ecran_deux(self):
        self.ecran("02-deux")
        a, b, c, o = self.fig_tri()
        self.add(self.villages(a, b, c, 0.6))
        xl = 0.3
        self.au_mot("À égale distance de A et de B")
        l1 = self.bloc(["À égale distance de A et de B :", "sur la médiatrice de [AB]."], 32, MED_C)
        self.col(l1, 2.3, xl)
        m1 = med_par(o, a, b, 0.9, 1.6)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(DashedLine(a, b, color=SEG_C, stroke_width=4)), run_time=0.45)
        self.au_mot("sur la médiatrice de A B")
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(m1), run_time=0.6)
        self.au_mot("À égale distance de B et de C")
        l2 = self.bloc(["À égale distance de B et de C :", "sur la médiatrice de [BC]."], 32, MED2_C)
        self.col(l2, 0.8, xl)
        m2 = med_par(o, b, c, 0.9, 1.6, MED2_C)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(DashedLine(b, c, color=SEG_C, stroke_width=4)), run_time=0.45)
        self.au_mot("sur la médiatrice de B C")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(m2), run_time=0.6)
        self.au_mot("La caserne est")
        l3 = self.t("La caserne est au croisement :", 32, WHITE)
        self.col(l3, -0.5, xl)
        cs = caserne(0.55).move_to(o + DOWN * 0.05, aligned_edge=DOWN)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(cs, scale=0.5), run_time=0.45)
        self.au_mot("On l'appelle O")
        l4 = self.t("on l'appelle O.", 36, JAUNE_TITRE)
        self.col(l4, -1.3, xl)
        po = point(o, "O", RIGHT, 38)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(po, scale=1.5), run_time=0.4)
        self.attendre_voix()

    # ── 03 : la troisième passe aussi ───────────────────────────────────────
    def ecran_trois(self):
        self.ecran("03-trois")
        a, b, c, o = self.fig_tri()
        self.add(self.villages(a, b, c, 0.6), med_par(o, a, b, 0.9, 1.6), med_par(o, b, c, 0.9, 1.6, MED2_C),
                 point(o, "O", RIGHT, 38))
        xl = 0.3
        self.au_mot("Alors O A égale O B")
        sa, sb, sc = pointille(o, a), pointille(o, b), pointille(o, c)
        l1 = self.ligne([("OA = OB,", MED_C), ("et OB = OC.", MED2_C)], 38)
        self.col(l1, 2.3, xl)
        self.play(Create(sa), Create(sb), FadeIn(l1[0], shift=UP * 0.1), run_time=0.45)
        self.au_mot("et O B égale O C")
        self.play(Create(sc), FadeIn(l1[1], shift=UP * 0.1), run_time=0.45)
        self.play(*[Create(codage_seg(o, x, 1, MIL_C)) for x in (a, b, c)], run_time=0.35)
        self.au_mot("Donc O A égale O C")
        l2 = self.t("Donc OA = OC :", 40, MED3_C)
        self.col(l2, 1.3, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(VGroup(sa, sc), color=MED3_C, scale_factor=1.03), run_time=0.45)
        self.au_mot("O est aussi sur la médiatrice")
        l3 = self.t("O est aussi sur la médiatrice de [AC].", 30, MED3_C)
        self.col(l3, 0.45, xl)
        m3 = med_par(o, a, c, 0.9, 1.6, MED3_C)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(DashedLine(a, c, color=SEG_C, stroke_width=4)), Create(m3),
                  run_time=0.7)
        self.au_mot("Les trois médiatrices")
        l4 = self.bloc(["Les trois médiatrices", "se croisent au même point."], 38, JAUNE_TITRE)
        self.col(l4, -0.9, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), Flash(o, color=JAUNE_TITRE, line_length=0.3, num_lines=12), run_time=0.6)
        self.attendre_voix()

    # ── 04 : le triangle isocèle ────────────────────────────────────────────
    def ecran_isocele(self):
        self.ecran("04-isocele")
        a, b, c = P(-3.6, 2.2), P(-5.6, -1.6), P(-1.6, -1.6)
        m = (b + c) / 2
        xl = 0.3
        self.au_mot("Autre défi")
        l0 = self.t("Autre défi", 40, JAUNE_TITRE)
        self.col(l0, 2.8, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.3)
        self.au_mot("isocèle en A")
        tri = Polygon(a, b, c, stroke_color=SEG_C, stroke_width=6, fill_opacity=0)
        pts = VGroup(point(a, "A", LEFT, 36), point(b, "B", DL, 36), point(c, "C", DR, 36))
        l1 = self.t("ABC est isocèle en A :", 34)
        self.col(l1, 1.9, xl)
        self.play(Create(tri), FadeIn(pts), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("A B égale A C")
        l2 = self.t("AB = AC.", 40, MIL_C)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(codage_seg(a, b, 1, MIL_C)), Create(codage_seg(a, c, 1, MIL_C)),
                  run_time=0.45)
        self.au_mot("Alors A est sur la médiatrice")
        l3 = self.bloc(["Alors A est sur la", "médiatrice de [BC]."], 36, MED_C)
        self.col(l3, 0.0, xl)
        med = Line(m + DOWN * 1.2, a + UP * 0.8, stroke_color=MED_C, stroke_width=7)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(med), run_time=0.7)
        self.add(pts)
        self.au_mot("C'est la droite")
        l4 = self.bloc(["C'est la droite qui passe par A", "et par le milieu de [BC]."], 32)
        self.col(l4, -1.35, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(croix(m, MIL_C), scale=1.5), Create(codage_moities(b, c, 2)),
                  Create(angle_droit(m, RIGHT, UP, 0.28)), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b, c = P(-5.8, 0.4), P(-2.2, 0.6), P(-4.4, 2.8)
        o = centre_3(a, b, c)
        tri = VGroup(Polygon(a, b, c, stroke_color=SEG_C, stroke_width=5, fill_opacity=0),
                     point(a, "A", DL, 26), point(b, "B", DR, 26), point(c, "C", UL, 26))
        po = point(o, "O", RIGHT, 28)
        po[1].shift(UP * 0.13)
        ds = VGroup(*[pointille(o, x) for x in (a, b, c)])

        def h0(sc):
            sc.play(FadeIn(tri), FadeIn(po), Create(ds), run_time=0.5)

        def h1(sc):
            sc.play(*[Create(codage_seg(o, x, 1, MIL_C)) for x in (a, b, c)], run_time=0.3)

        def apres(sc):
            sc.play(Create(med_par(o, a, b, 0.35, 0.4)), Create(med_par(o, b, c, 0.35, 0.4, MED2_C)),
                    Create(med_par(o, a, c, 0.35, 0.4, MED3_C)), run_time=0.7)

        self.question_cercle("05-question", "05b-reponse",
                             ["OA, OB et OC mesurent", "tous 5 km. Sur combien", "des médiatrices du triangle",
                              "ABC est le point O ?"],
                             [self.choix("une seule"), self.choix("deux"), self.choix("trois")], 2,
                             ["O est à égale distance", "de A et B, de B et C,", "et de A et C :",
                              "sur les trois médiatrices."],
                             -0.7, mot_q="O A, O B", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (trois villages alignés) ──────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        a, b, c = P(-5.7, -0.6), P(-3.7, -0.6), P(-0.7, -0.6)
        xl = 0.4
        self.au_mot("Si les trois villages")
        vg = self.villages(a, b, c, 0.6)
        ligne_ = Line(P(-6.2, -0.6), P(-0.2, -0.6), stroke_color=SEG_C, stroke_width=4)
        l1 = self.bloc(["Si les trois villages sont", "sur une même ligne droite :"], 34)
        self.col(l1, 2.1, xl)
        self.play(Create(ligne_), FadeIn(vg), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("les médiatrices sont parallèles")
        m1 = med_droite(a, b, 2.4)
        m2 = med_droite(b, c, 2.4, MED2_C)
        l2 = self.t("les médiatrices sont parallèles.", 32, MED_C)
        self.col(l2, 1.0, xl)
        self.play(Create(m1), Create(m2), FadeIn(l2, shift=UP * 0.1), run_time=0.7)
        self.au_mot("Elles ne se croisent jamais")
        l3 = self.t("Elles ne se croisent jamais :", 34, FAUX_C)
        self.col(l3, -0.1, xl)
        fl = DoubleArrow(m1.get_start() + RIGHT * 0.05 + UP * 0.6, m2.get_start() + LEFT * 0.05 + UP * 0.6,
                         color=FAUX_C, buff=0, stroke_width=4, tip_length=0.15)
        self.play(FadeIn(l3, shift=UP * 0.1), GrowFromCenter(fl), run_time=0.45)
        self.au_mot("aucun point")
        l4 = self.bloc(["aucun point n'est à égale", "distance des trois."], 34, FAUX_C)
        self.col(l4, -1.2, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        e, f, g = P(-3.9, 2.85), P(-5.4, 0.35), P(-2.4, 0.35)
        m = (f + g) / 2
        tri = VGroup(Polygon(e, f, g, stroke_color=SEG_C, stroke_width=5, fill_opacity=0),
                     point(e, "E", RIGHT, 26), point(f, "F", DL, 26), point(g, "G", DR, 26))
        cod = VGroup(codage_seg(e, f, 1, MIL_C), codage_seg(e, g, 1, MIL_C))

        def h0(sc):
            sc.play(FadeIn(tri), run_time=0.4)

        def h1(sc):
            sc.play(Create(cod), run_time=0.3)

        def apres(sc):
            sc.play(Create(Line(m + DOWN * 0.45, e + UP * 0.35, stroke_color=MED_C, stroke_width=6)),
                    Create(angle_droit(m, RIGHT, UP, 0.24)), run_time=0.6)

        self.question_cercle("07-question", "07b-reponse",
                             ["Le triangle EFG est", "isocèle en E. Le point E est-il", "sur la médiatrice de [FG] ?"],
                             [self.choix2("non, seul le milieu", "de [FG] y est"), self.choix("oui, car EF = EG", 26),
                              self.choix("on ne peut pas savoir", 26)], 1,
                             ["Isocèle en E : EF = EG.", "E est à égale distance", "de F et de G : sur la",
                              "médiatrice de [FG]."],
                             -0.65, mot_q="Le triangle", hooks={0: h0, 1: h1}, autres_r=apres, hors=(0,))

    # ── 08 : le défi (la caserne à 6 km de A) ───────────────────────────────
    def fig_defi(self):
        a, b, c = P(-5.6, -1.7), P(-1.4, -1.3), P(-3.6, 1.9)
        o = centre_3(a, b, c)
        g = VGroup(self.villages(a, b, c, 0.55), caserne(0.5).move_to(o + DOWN * 0.05, aligned_edge=DOWN),
                   point(o, "O", DOWN, 34))
        return a, b, c, o, g

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, c, o, g = self.fig_defi()
        xl = 0.4
        self.au_mot("La caserne O")
        l1 = self.bloc(["La caserne O est à égale", "distance des trois villages."], 32)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(g), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("6 kilomètres")
        l2 = self.ligne([("OA", WHITE), ("= 6 km", MIL_C)], 42)
        self.col(l2, 1.2, xl)
        oa = segment(o, a, MIL_C, 6)
        e6 = etiquette_seg("6 km", o, a, 28, MIL_C, cote=-1, buff=0.45)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(oa), FadeIn(e6), run_time=0.45)
        self.au_mot("Le camion part de O")
        l3 = self.bloc(["Le camion part de O, va en B,", "puis revient en O."], 32, FAUX_C)
        self.col(l3, 0.15, xl)
        # l'aller sous [OB], le retour au-dessus, bien écartés, et loin de la maison B (relecture HD du 02/12)
        u = (b - o) / np.linalg.norm(b - o)
        n = np.array([-u[1], u[0], 0.0])
        aller = Arrow(o + u * 0.4 - n * 0.2, b - u * 0.62 - n * 0.2, buff=0, color=FAUX_C, stroke_width=5,
                      max_tip_length_to_length_ratio=0.12)
        retour = Arrow(b - u * 0.62 + n * 0.22, o + u * 0.4 + n * 0.22, buff=0, color=FAUX_C, stroke_width=5,
                       max_tip_length_to_length_ratio=0.12)
        self.play(FadeIn(l3[0], shift=UP * 0.1), GrowArrow(aller), run_time=0.5)
        self.au_mot("puis revient en O")
        self.play(FadeIn(l3[1], shift=UP * 0.1), GrowArrow(retour), run_time=0.45)
        self.au_mot("Combien de kilomètres")
        q = self.t("Combien de kilomètres fait-il ?", 34, JAUNE_TITRE)
        self.col(q, -0.95, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-1.9)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, c, o, g = self.fig_defi()
        self.add(g, segment(o, a, MIL_C, 6), etiquette_seg("6 km", o, a, 28, MIL_C, cote=-1, buff=0.45))
        xl = 0.4
        self.au_mot("O B égale O A")
        l1 = self.ligne([("OB = OA", WHITE), ("= 6 km", MIL_C)], 44)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("6 kilomètres")
        ob = segment(o, b, MIL_C, 6)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(ob), FadeIn(etiquette_seg("6 km", o, b, 28, MIL_C, cote=1,
                                                                                  buff=0.3)), run_time=0.4)
        self.au_mot("Aller et retour")
        l2 = self.t("Aller et retour :", 38, FAUX_C)
        self.col(l2, 0.9, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(ob, color=FAUX_C, scale_factor=1.05), run_time=0.4)
        self.au_mot("6 plus 6")
        l3 = self.ligne([("6 + 6", BLEU_D), ("= 12 km", VERT_OK)], 50, buff=0.35)
        self.col(l3, -0.2, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("12 kilomètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b, c = P(-1.5, -1.2), P(1.5, -1.0), P(-0.2, 1.4)
        o = centre_3(a, b, c)
        fig = VGroup(Polygon(a, b, c, stroke_color=SEG_C, stroke_width=5, fill_opacity=0),
                     med_par(o, a, b, 0.3, 0.4), med_par(o, b, c, 0.3, 0.4, MED2_C), Dot(o, radius=0.09))
        lignes = self.finale_gauche(fig, textes=[
            ("À égale distance de trois points :", "deux médiatrices,", "et leur croisement."),
            ("Triangle isocèle en A :", "A est sur la médiatrice", "de la base.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Pour être à égale distance")
        self.montrer_ligne(lignes[0], Indicate(fig[3], scale_factor=1.8))
        self.au_mot("Dans un triangle isocèle")
        self.montrer_ligne(lignes[1], Indicate(fig[0], scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_deux()
        self.ecran_trois()
        self.ecran_isocele()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
