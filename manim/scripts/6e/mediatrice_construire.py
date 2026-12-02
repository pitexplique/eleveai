# mediatrice_construire.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, MÉDIATRICE M2 : CONSTRUIRE (micro mediatrice_construire),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-mediatrice-construire-short (compas trop serré).
# Décor et métier : Rayan, JARDINIER (l'allée entre deux arbres). Trois méthodes : règle + équerre, compas, pliage.
# Q1 A (même écartement = même distance), Q2 B (AB = 10 cm : 7 cm).
# Voix : manim/voix/6e-mediatrice-construire.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py mediatrice:construire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/mediatrice_construire.py MediatriceConstruire6e
# python -m manim render -qh --disable_caching manim/scripts/6e/mediatrice_construire.py MediatriceConstruire6e -o eleveai-maths-6e-mediatrice-construire --media_dir manim/scripts/6e/media-mediatrice-02
# Sortie : manim/sorties/6e/maths/mediatrice/02-construire/eleveai-maths-6e-mediatrice-construire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F403


def petits_arcs(a, b, r, w=0.32, couleur=ARC_C, sw=6):
    """Les 4 petits arcs de la construction (2 depuis a, 2 depuis b), autour des 2 croisements."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    d = np.linalg.norm(b - a) / 2
    th = np.arccos(min(d / r, 1.0))
    ang = np.arctan2(b[1] - a[1], b[0] - a[0])
    arcs = VGroup()
    for c, base in ((a, ang), (b, ang + PI)):
        for s in (1, -1):
            mil = base + s * th * (1 if c is a else -1)
            arcs.add(Arc(radius=r, start_angle=mil - w, angle=2 * w, arc_center=c, color=couleur, stroke_width=sw))
    return arcs


def feuille(c, w, h):
    return Rectangle(width=w, height=h, fill_color="#f8fafc", fill_opacity=0.12, stroke_color=GRAY_B,
                     stroke_width=3).move_to(c)


class MediatriceConstruire6e(PaysageMediatrice6e):
    nom_voix = "6e-mediatrice-construire"
    fichier_marques = "mediatrice_construire_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Construire une médiatrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Construire")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        q = self.bloc(["à l'équerre,", "au compas,", "ou par pliage."], 40)
        q.move_to(P(0, 0.35)).align_to(P(-6.2, 0), LEFT)
        eq = equerre(P(1.2, -0.4), RIGHT, 1.3)
        cp = compas(1.1, 1.3).shift(P(3.3, -0.4))
        fe = VGroup(feuille(P(5.4, 0.25), 1.3, 1.6), DashedLine(P(5.4, -0.55), P(5.4, 1.05), color=MED_C,
                                                               stroke_width=5))
        self.au_mot("équerre")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(eq, shift=UP * 0.2), run_time=0.4)
        self.au_mot("au compas")
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeIn(cp, shift=UP * 0.2), run_time=0.4)
        self.au_mot("par pliage")
        self.play(FadeIn(q[2], shift=UP * 0.2), FadeIn(fe, shift=UP * 0.2), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Rayan, jardinier ───────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ry = rayan(1.3).move_to(P(-5.3, -0.4))
        self.au_mot("Voici Rayan")
        nom = self.t("Rayan", 40, BLEU_CALCUL).next_to(ry, UP, buff=0.35)
        self.play(FadeIn(ry, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est jardinier")
        met = self.t("jardinier", 30, BLEU_CALCUL).next_to(ry, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b = P(-2.4, -0.2), P(4.6, -0.2)
        m = (a + b) / 2
        herbe = Rectangle(width=8.6, height=5.6, fill_color="#166534", fill_opacity=0.55, stroke_width=0).move_to(P(1.1, -0.4))
        self.au_mot("deux arbres")
        ar = VGroup(arbre(1.2).move_to(a, aligned_edge=DOWN), arbre(1.2).move_to(b, aligned_edge=DOWN))
        self.play(FadeIn(herbe), LaggedStart(*[GrowFromEdge(x, DOWN) for x in ar], lag_ratio=0.3), run_time=0.8)
        self.au_mot("A et B")
        pa, pb = point(a, "A", DL, 38), point(b, "B", DR, 38)
        self.play(FadeIn(pa), FadeIn(pb), run_time=0.3)
        self.au_mot("il trace une allée")
        allee = Rectangle(width=0.7, height=5.4, fill_color="#d6a76c", fill_opacity=0.9, stroke_width=0).move_to(P(m[0], -0.4))
        self.play(GrowFromCenter(allee), run_time=0.7)
        self.bring_to_front(pa, pb)
        self.au_mot("au milieu")
        sg = DashedLine(a, b, color=SEG_C, stroke_width=5)
        cod = codage_moities(a, b)
        self.play(Create(sg), Create(cod), FadeIn(croix(m, MIL_C)), run_time=0.5)
        self.au_mot("à angle droit")
        ad = angle_droit(m + RIGHT * 0.35, RIGHT, UP, 0.34)
        self.play(Create(ad), run_time=0.35)
        self.play(Indicate(ad, color=WHITE, scale_factor=1.5), run_time=0.45)
        self.attendre_voix()

    # ── 02 : la règle et l'équerre ──────────────────────────────────────────
    def ecran_equerre(self):
        self.ecran("02-equerre")
        u = 0.6
        a, b = P(-5.6, -0.3), P(-5.6 + 8 * u, -0.3)
        m = (a + b) / 2
        fab = VGroup(segment(a, b), point(a, "A", LEFT, 36), point(b, "B", RIGHT, 36))
        xl = 0.5
        self.au_mot("Première méthode")
        l0 = self.bloc(["Première méthode :", "la règle et l'équerre"], 36, JAUNE_TITRE)
        self.col(l0, 2.8, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), FadeIn(fab), run_time=0.45)
        self.au_mot("8 centimètres")
        l1 = self.ligne([("AB", WHITE), ("= 8 cm", SEG_C)], 40)
        self.col(l1, 1.7, xl)
        g8 = accolade(a, b, "8 cm", UP, 32, SEG_C, buff=0.3)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(g8), run_time=0.4)
        self.au_mot("Avec la règle")
        rg = regle(a, b, u, dy=-0.45)
        self.play(FadeIn(rg, shift=UP * 0.2), run_time=0.5)
        self.au_mot("on place le milieu M")
        mm = milieu_pt(a, b, "M", UL, 34)   # à gauche : l'équerre se pose à droite de M
        self.play(FadeIn(mm, scale=1.5), run_time=0.35)
        self.au_mot("4 centimètres de A")
        l2 = self.ligne([("AM", WHITE), ("= 4 cm", MIL_C)], 40)
        self.col(l2, 0.7, xl)
        g4 = accolade(a, m, "4 cm", DOWN, 30, MIL_C, buff=0.85)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(g4), run_time=0.4)
        self.au_mot("Avec l'équerre")
        eq = equerre(m, RIGHT, 2.2)
        self.play(FadeOut(rg), FadeOut(g8), FadeIn(eq, shift=DOWN * 0.3), run_time=0.6)
        self.au_mot("on trace la perpendiculaire")
        l3 = self.bloc(["On trace la", "perpendiculaire en M :"], 38, MED_C)
        self.col(l3, -0.55, xl)
        med = Line(m, m + UP * 2.9, stroke_color=MED_C, stroke_width=7)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(med), run_time=0.7)
        med2 = med_droite(a, b, 2.9)
        ad = angle_droit(m, LEFT, UP, 0.3)
        l4 = self.t("la médiatrice.", 38, MED_C)
        self.col(l4, -1.75, xl)
        self.play(FadeOut(eq), Create(med2), Create(ad), FadeIn(l4, shift=UP * 0.1), run_time=0.6)
        self.attendre_voix()

    # ── 03 : le compas ──────────────────────────────────────────────────────
    def ecran_compas(self):
        self.ecran("03-compas")
        a, b = P(-5.3, -0.4), P(-1.1, -0.4)
        r = 2.9
        fab = VGroup(segment(a, b), point(a, "A", DL, 36), point(b, "B", DR, 36))
        xl = 0.5
        self.au_mot("Deuxième méthode")
        l0 = self.t("Deuxième méthode : le compas", 36, JAUNE_TITRE)
        self.col(l0, 2.7, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), FadeIn(fab), run_time=0.45)
        self.au_mot("On l'écarte")
        l1 = self.bloc(["On l'écarte de plus de", "la moitié de AB."], 34, ARC_C)
        self.col(l1, 1.75, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("un arc depuis A")
        arc_a = arc_au_compas(self, a, r, -0.95, 0.95, run_time=1.0, h=0.9)
        self.au_mot("un arc depuis B")
        arc_b = arc_au_compas(self, b, r, PI + 0.95, PI - 0.95, run_time=1.0, h=0.9)
        self.au_mot("le même écartement")
        l2 = self.t("Le même écartement !", 34, ARC_C)
        self.col(l2, 0.7, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(VGroup(arc_a, arc_b), color=WHITE, scale_factor=1.02),
                  run_time=0.5)
        self.au_mot("Les arcs se coupent")
        h, bas = croisements(a, b, r)
        ph, pbas = Dot(h, radius=0.11, color=WHITE), Dot(bas, radius=0.11, color=WHITE)
        l3 = self.t("Les arcs se coupent en 2 points.", 32)
        self.col(l3, -0.2, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(ph, scale=2), FadeIn(pbas, scale=2), run_time=0.45)
        self.au_mot("On les relie")
        med = Line(h, bas, stroke_color=MED_C, stroke_width=7)
        l4 = self.t("On les relie : la médiatrice.", 32, MED_C)
        self.col(l4, -1.05, xl)
        self.play(Create(med), FadeIn(l4, shift=UP * 0.1), run_time=0.7)
        self.au_mot("Dans le jardin")
        l5 = self.t("Dans le jardin : une corde !", 30, VERT_OK)
        self.col(l5, -1.75, xl)
        ry = rayan(0.5).next_to(l5, DOWN, buff=0.12).align_to(l5, LEFT)
        self.play(FadeIn(ry, shift=UP * 0.2), FadeIn(l5, shift=UP * 0.1), run_time=0.45)
        self.attendre_voix()

    # ── 04 : le pliage ──────────────────────────────────────────────────────
    def ecran_pliage(self):
        self.ecran("04-pliage")
        c = P(-2.2, -0.1)
        w, hh = 6.4, 4.2
        xm = c[0]
        gch = VGroup(Rectangle(width=w / 2, height=hh, fill_color="#f8fafc", fill_opacity=0.18, stroke_color=GRAY_B,
                               stroke_width=3).move_to(c + LEFT * w / 4))
        drt = Rectangle(width=w / 2, height=hh, fill_color="#f8fafc", fill_opacity=0.18, stroke_color=GRAY_B,
                        stroke_width=3).move_to(c + RIGHT * w / 4)
        a, b = c + LEFT * 2.0, c + RIGHT * 2.0
        sa, sb = segment(a, c), segment(c, b)
        pa, pb = point(a, "A", DOWN, 38), point(b, "B", DOWN, 38)
        gch.add(sa, pa[0])
        self.add(drt, gch, sb, pb, pa[1])
        xl = 2.0
        self.au_mot("Troisième méthode")
        l0 = self.t("Troisième méthode : le pliage", 36, JAUNE_TITRE)
        self.col(l0, 2.7, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.35)
        self.au_mot("On plie la feuille")
        l1 = self.bloc(["On plie la feuille :", "A sur B."], 38)
        self.col(l1, 1.4, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeOut(pa[1]), run_time=0.3)
        plier(self, gch, xm, run_time=1.3)
        self.au_mot("A sur B")
        self.play(FadeIn(l1[1], shift=UP * 0.1), Indicate(pb[0], color=WHITE, scale_factor=2.0), run_time=0.5)
        plier(self, gch, xm, run_time=1.0)
        self.add(pa[1])
        self.au_mot("Le pli est la médiatrice")
        pli = DashedLine(P(xm, c[1] - hh / 2), P(xm, c[1] + hh / 2), color=MED_C, stroke_width=7, dash_length=0.18)
        ad = angle_droit(c, RIGHT, UP, 0.3)
        l2 = self.bloc(["Le pli est", "la médiatrice."], 44, MED_C)
        self.col(l2, -0.2, xl)
        self.play(Create(pli), FadeIn(l2, shift=UP * 0.1), run_time=0.6)
        self.play(Create(ad), Create(codage_moities(a, b)), run_time=0.4)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.3, 1.3), P(-2.3, 1.3)
        r = 2.0
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DL, 30), point(b, "B", DR, 30))
        arcs = petits_arcs(a, b, r, 0.3)
        h, bas = croisements(a, b, r)

        def h0(sc):
            sc.play(FadeIn(fab), run_time=0.35)

        def h1(sc):
            sc.play(Create(arcs[0]), Create(arcs[1]), run_time=0.4)
            sc.play(Create(arcs[2]), Create(arcs[3]), run_time=0.4)

        def apres(sc):
            ga = DashedLine(a, h, color=MIL_C, stroke_width=4)
            gb = DashedLine(b, h, color=MIL_C, stroke_width=4)
            sc.play(Create(ga), Create(gb), FadeIn(Dot(h, radius=0.09)), run_time=0.5)
            sc.play(Create(Line(h, bas, stroke_color=MED_C, stroke_width=6)), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Au compas, pourquoi garder", "le même écartement", "depuis A et depuis B ?"],
                             [self.choixn(["pour des points", "à égale distance", "de A et de B"], 26, 0.03),
                              self.choix2("pour que les arcs", "soient jolis", 26),
                              self.choix2("pour ne pas", "abîmer la feuille", 26)], 0,   # même taille, place pour ✓ (relecture HD 02/12)
                             ["L'écartement est une distance.", "Même écartement : même", "distance de A et de B.",
                              "Ces points sont", "sur la médiatrice."],
                             -0.85, mot_q="Au compas", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (écartement de 3 cm pour 8 cm) ────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        u = 0.55
        a, b = P(-5.9, -0.3), P(-5.9 + 8 * u, -0.3)
        fab = VGroup(segment(a, b), point(a, "A", DOWN, 34), point(b, "B", DOWN, 34))
        xl = 0.3
        self.au_mot("8 centimètres")
        l1 = self.ligne([("AB", WHITE), ("= 8 cm", SEG_C)], 38)
        self.col(l1, 2.0, xl)
        g8 = accolade(a, b, "8 cm", DOWN, 30, SEG_C, buff=1.75)   # sous les arcs (ils descendent à 1,6)
        self.play(FadeIn(fab), FadeIn(l1, shift=UP * 0.1), FadeIn(g8), run_time=0.45)
        self.au_mot("Avec un écartement")
        l2 = self.ligne([("Avec un écartement de", ARC_C), ("3 cm", FAUX_C)], 36)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.25)
        arc_au_compas(self, a, 3 * u, -1.25, 1.25, FAUX_C, run_time=0.35, h=0.9)
        arc_au_compas(self, b, 3 * u, PI + 1.25, PI - 1.25, FAUX_C, run_time=0.35, h=0.9)
        self.au_mot("moins que la moitié")
        l3 = self.t("moins que la moitié :", 36, FAUX_C)
        self.col(l3, 0.2, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.au_mot("ne se coupent pas")
        l4 = self.t("les arcs ne se coupent pas !", 36, FAUX_C)
        self.col(l4, -0.6, xl)
        trou = DoubleArrow(a + RIGHT * (3 * u + 0.05), b + LEFT * (3 * u + 0.05), color=FAUX_C, buff=0,
                           stroke_width=4, tip_length=0.15)
        self.play(FadeIn(l4, shift=UP * 0.1), GrowFromCenter(trou), run_time=0.45)
        self.au_mot("Il faut plus de 4")
        l5 = self.ligne([("Il faut plus de", VERT_OK), ("4 cm.", VERT_OK)], 40)
        self.col(l5, -1.6, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), FadeOut(trou), run_time=0.4)
        self.insister(l5[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        u = 0.3
        a, b = P(-5.3, 1.4), P(-5.3 + 10 * u, 1.4)
        r = 7 * u
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DL, 28), point(b, "B", DR, 28))
        e10 = etiquette_seg("10 cm", a, b, 26, SEG_C, cote=-1, buff=0.42).shift(RIGHT * 0.85)   # entre M et B (relecture HD 02/12 : à gauche, la médiatrice le traversait)

        def h0(sc):
            sc.play(FadeIn(fab), FadeIn(e10), run_time=0.35)

        def apres(sc):
            arcs = petits_arcs(a, b, r, 0.3)
            h, bas = croisements(a, b, r)
            sc.play(Create(arcs), run_time=0.6)
            sc.play(Create(Line(h, bas, stroke_color=MED_C, stroke_width=6)), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["AB mesure 10 cm.", "Quel écartement de compas", "convient pour tracer",
                              "sa médiatrice ?"],
                             [self.choix("3 cm"), self.choix("7 cm"), self.choix("4 cm")], 1,
                             ["Plus de la moitié :", "10 ÷ 2 = 5.", "Seul 7 cm", "dépasse 5."],
                             -0.9, couper={1: ("10 ÷ 2", "= 5.")}, mot_q="A B mesure", hooks={0: h0},
                             autres_r=apres)

    # ── 08 : le défi (arbres à 12 m) ────────────────────────────────────────
    def fig_defi(self):
        a, b = P(-5.7, -0.9), P(-1.3, -0.9)
        ar = VGroup(arbre(1.0).move_to(a, aligned_edge=DOWN), arbre(1.0).move_to(b, aligned_edge=DOWN))
        sg = DashedLine(a, b, color=SEG_C, stroke_width=5)
        pa, pb = point(a, "A", DL, 34), point(b, "B", DR, 34)
        g12 = accolade(a, b, "12 m", DOWN, 32, SEG_C, buff=0.35)
        return a, b, VGroup(ar, sg, pa, pb), g12

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, fig, g12 = self.fig_defi()
        xl = 0.4
        self.au_mot("Les arbres A et B")
        self.play(FadeIn(fig), run_time=0.45)
        self.au_mot("12 mètres")
        l1 = self.ligne([("AB", WHITE), ("= 12 m", SEG_C)], 40)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(g12), run_time=0.4)
        self.au_mot("Rayan trace")
        l2 = self.bloc(["Rayan trace la médiatrice", "avec l'équerre."], 34, MED_C)
        self.col(l2, 1.0, xl)
        eq = equerre(P(-3.9, -0.9), RIGHT, 1.3)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(P(-3.0, 1.0))
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(eq, shift=DOWN * 0.2), FadeIn(qm), run_time=0.5)
        self.au_mot("À combien de mètres")
        q = self.bloc(["À combien de mètres de A", "pose-t-il l'équerre ?"], 36, JAUNE_TITRE)
        self.col(q, -0.25, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-1.75)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, fig, g12 = self.fig_defi()
        m = (a + b) / 2
        self.add(fig, g12)
        xl = 0.4
        self.au_mot("L'équerre se pose")
        l1 = self.bloc(["L'équerre se pose", "au milieu de [AB] :"], 36, MIL_C)
        self.col(l1, 2.0, xl)
        eq = equerre(m, RIGHT, 1.3)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(eq, shift=DOWN * 0.2), FadeIn(croix(m, MIL_C)), run_time=0.5)
        self.au_mot("12 divisé par 2")
        l2 = self.ligne([("12 ÷ 2", BLEU_D), ("= 6 m", VERT_OK)], 48, buff=0.4)
        self.col(l2, 0.5, xl)
        self.play(FadeIn(l2[0], scale=1.2), run_time=0.3)
        self.au_mot("6 mètres")
        g6 = accolade(a, m, "6 m", UP, 30, VERT_OK, buff=0.15)
        med = Line(m, m + UP * 3.0, stroke_color=MED_C, stroke_width=6)
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(g6), Create(med), run_time=0.45)
        self.insister(l2[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b = P(-1.2, 0), P(1.2, 0)
        r = 1.6
        h, bas = croisements(a, b, r)
        fig = VGroup(segment(a, b, sw=7), croix(a), croix(b), petits_arcs(a, b, r, 0.3, sw=5),
                     Line(h, bas, stroke_color=MED_C, stroke_width=6), angle_droit(ORIGIN, RIGHT, UP, 0.24))
        lignes = self.finale_gauche(fig, textes=[
            ("La règle et l'équerre,", "au milieu."),
            ("Le compas : même écartement,", "plus grand que la moitié."),
            ("Ou le pliage :", "A sur B.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("La règle")
        self.montrer_ligne(lignes[0], Indicate(fig[5], scale_factor=1.6))
        self.au_mot("Le compas")
        self.montrer_ligne(lignes[1], Indicate(fig[3], scale_factor=1.1))
        self.au_mot("Ou le pliage")
        self.montrer_ligne(lignes[2], Indicate(fig[4], scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_equerre()
        self.ecran_compas()
        self.ecran_pliage()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
