# symetrie_point.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, SYMÉTRIE S3 : LE SYMÉTRIQUE D'UN POINT (micro sym_point),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-symetrie-point-short (les trous dans la feuille pliée).
# Décor et métier : Timéo, FERRONNIER (le portail symétrique, les rosaces de part et d'autre de l'axe d).
# Q1 A (perpendiculaire + même distance), Q2 C (un point de l'axe : M' = M). Piège : A' à 3 cm mais en biais.
# Voix : manim/voix/6e-symetrie-point.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:point
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/symetrie_point.py SymetriePoint6e
# HD (par la file) : bash <notes>/symetrie-paysage-hd.sh point SymetriePoint6e 03
# Sortie : manim/sorties/6e/maths/symetrie/03-point/eleveai-maths-6e-symetrie-point.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F403

CM = 0.6   # 1 cm sur le plan = 0,6 unité


def rosace_pt(p, nom, sens=UP, fs=36, couleur=FIG_C):
    """Une rosace (le point) et sa lettre."""
    p = np.array(p, dtype=float)
    r = rosace(p, 0.3, couleur)
    t = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD)).next_to(r, sens, buff=0.1)
    return VGroup(r, t)


class SymetriePoint6e(PaysageSymetrie6e):
    nom_voix = "6e-symetrie-point"
    fichier_marques = "symetrie_point_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Construire le symétrique d'un point", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Construire")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        xa = 3.6
        ax = axe_v(xa, -1.3, 1.9, nom="d")
        a = P(xa - 1.5, 0.35)
        pa = point(a, "A", UP, 34, FIG_C)
        q = self.bloc(["Sur la perpendiculaire", "à l'axe,", "et à la même distance."], 36)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        q[2].set_color(EGAL_C)
        self.play(FadeIn(ax), FadeIn(pa), run_time=0.35)
        self.au_mot("Sur la perpendiculaire")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(q[1], shift=UP * 0.2), run_time=0.35)
        perp = perp_pointillee(a, refl_x(a, xa))
        ad = angle_droit(P(xa, a[1]), LEFT, UP, 0.22)
        self.play(Create(perp), Create(ad), run_time=0.4)
        self.au_mot("et à la même distance")
        cod = VGroup(codage_seg(a, P(xa, a[1]), 2, EGAL_C), codage_seg(P(xa, a[1]), refl_x(a, xa), 2, EGAL_C))
        pa2 = point(refl_x(a, xa), "A'", UP, 34, IMG_C)
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(cod), FadeIn(pa2, scale=1.5), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Timéo, ferronnier ──────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ti = timeo(1.3).move_to(P(-5.3, -0.4))
        self.au_mot("Voici Timéo")
        nom = self.t("Timéo", 40, BLEU_CALCUL).next_to(ti, UP, buff=0.35)
        self.play(FadeIn(ti, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est ferronnier")
        met = self.t("ferronnier", 30, BLEU_CALCUL).next_to(ti, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        xa, yb = 1.4, -2.4
        pt = portail(xa, yb, 3.0, 3.6)
        self.au_mot("il forge des portails")
        self.play(Create(pt), run_time=1.0)
        self.au_mot("Son portail est symétrique")
        ros = VGroup(*[rosace(P(xa + k * dx, yb + y), 0.3) for k in (-1, 1) for dx, y in ((1.2, 2.6), (2.2, 1.0))])
        self.play(LaggedStart(*[FadeIn(r, scale=0.6) for r in ros], lag_ratio=0.2), run_time=0.7)
        self.au_mot("la droite d")
        ax = axe_v(xa, yb - 0.4, yb + 4.4, nom="d")
        self.play(Create(ax), run_time=0.5)
        self.au_mot("une rosace A")
        a = P(xa - 3 * CM, yb + 3.4)
        ra = rosace_pt(a, "A", LEFT, 36)
        self.play(FadeIn(ra, scale=1.4), run_time=0.4)
        self.au_mot("3 centimètres")
        acc = accolade(a, P(xa, a[1]), "3 cm", UP, 32, EGAL_C, buff=0.38)
        self.play(FadeIn(acc, shift=DOWN * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 02 : la perpendiculaire ─────────────────────────────────────────────
    def fig_plan(self, xa=-3.0, ya=0.6):
        a = P(xa - 3 * CM, ya)
        ax = axe_v(xa, -3.1, 3.0, nom="d")
        pa = point(a, "A", UP, 40, FIG_C)
        return xa, a, ax, pa

    def ecran_perpendiculaire(self):
        self.ecran("02-perpendiculaire")
        xa, a, ax, pa = self.fig_plan()
        h = P(xa, a[1])
        self.add(ax, pa)
        xl = 0.6
        self.au_mot("Pour placer le symétrique A prime")
        l1 = self.bloc(["Pour placer", "le symétrique A' :"], 38, IMG_C)
        self.col(l1, 2.4, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("à l'équerre")
        eq = equerre(h, UP, 2.0)
        l2 = self.t("à l'équerre,", 38, WHITE)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(eq, shift=RIGHT * 0.3), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.au_mot("la perpendiculaire à l'axe d")
        perp = perp_pointillee(a + LEFT * 0.6, h + RIGHT * 3.4, sw=5)
        l3 = self.bloc(["la perpendiculaire", "à l'axe d", "qui passe par A."], 38, PERP_C)
        self.col(l3, -0.55, xl)
        self.play(Create(perp), FadeIn(l3[0], shift=UP * 0.1), FadeIn(l3[1], shift=UP * 0.1), run_time=0.6)
        self.au_mot("qui passe par A")
        ad = angle_droit(h, LEFT, UP, 0.26)
        self.play(FadeIn(l3[2], shift=UP * 0.1), Indicate(pa, scale_factor=1.4), FadeOut(eq), Create(ad), run_time=0.5)
        self.attendre_voix()

    # ── 03 : la même distance ───────────────────────────────────────────────
    def ecran_distance(self):
        self.ecran("03-distance")
        xa, a, ax, pa = self.fig_plan()
        h = P(xa, a[1])
        a2 = refl_x(a, xa)
        perp = perp_pointillee(a + LEFT * 0.6, h + RIGHT * 3.4, sw=5)
        ad = angle_droit(h, LEFT, UP, 0.26)
        self.add(ax, perp, ad, pa)
        xl = 0.6
        self.au_mot("on reporte la distance")
        l1 = self.bloc(["On reporte la distance", "de l'autre côté."], 38, WHITE)
        self.col(l1, 2.4, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        arc = arc_au_compas(self, h, 3 * CM, -0.45, 0.45, ARC_C, run_time=0.6, h=1.0)
        self.au_mot("A est à 3 centimètres")
        g1 = accolade(a, h, "3 cm", DOWN, 32, EGAL_C, buff=0.25)
        l2 = self.ligne([("A est à", FIG_C), ("3 cm", EGAL_C), ("de l'axe :", WHITE)], 38, buff=0.2)
        self.col(l2, 1.05, xl)
        self.play(FadeIn(g1), FadeIn(l2, shift=UP * 0.1), run_time=0.45)
        self.au_mot("A prime aussi")
        pa2 = point(a2, "A'", UP, 40, IMG_C)
        g2 = accolade(h, a2, "3 cm", DOWN, 32, EGAL_C, buff=0.25)
        hors_audit(g2)   # la même mesure, redite par « A prime aussi »
        l3 = self.t("A' aussi.", 40, IMG_C)
        self.col(l3, 0.25, xl)
        self.play(FadeIn(pa2, scale=1.5), FadeIn(g2), FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        self.au_mot("L'axe d est la médiatrice")
        sg = segment(a, a2, SEG_C, 6)
        cod = VGroup(codage_seg(a, h, 2, EGAL_C), codage_seg(h, a2, 2, EGAL_C))
        l4 = self.bloc(["L'axe d est la médiatrice", "du segment [AA']."], 38, AXE_C)
        self.col(l4, -1.2, xl)
        self.play(FadeOut(arc), Create(sg), Create(cod), FadeIn(l4, shift=UP * 0.1), run_time=0.55)
        self.bring_to_front(pa, pa2)
        self.play(Indicate(ax[0], color=AXE_C, scale_factor=1.04), run_time=0.5)
        self.attendre_voix()

    # ── 04 : un point sur l'axe ─────────────────────────────────────────────
    def ecran_sur_axe(self):
        self.ecran("04-sur-axe")
        xa = -3.0
        ax = axe_v(xa, -3.1, 3.0, nom="d")
        self.add(ax)
        xl = 0.6
        self.au_mot("Et si le point est sur l'axe")
        p = P(xa, 0.4)
        cp = VGroup(croix(p, FIG_C, 0.18, 6), Circle(radius=0.32, stroke_color=FIG_C, stroke_width=5).move_to(p))
        l1 = self.bloc(["Et si le point", "est sur l'axe ?"], 42, FIG_C)
        self.col(l1, 1.9, xl)
        self.play(FadeIn(cp, scale=1.5), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("Son symétrique")
        cp2 = Circle(radius=0.48, stroke_color=IMG_C, stroke_width=6).move_to(p)
        l2 = self.bloc(["Son symétrique,", "c'est lui-même."], 42, IMG_C)
        self.col(l2, 0.0, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("c'est lui-même")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(cp2), run_time=0.45)
        self.play(Indicate(VGroup(cp, cp2), color=VERT_OK, scale_factor=1.3), run_time=0.6)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        xa = -3.4
        ax = axe_v(xa, 0.5, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        a = P(xa - 1.6, 1.6)
        pa = point(a, "A", UP, 32, FIG_C)
        qm = hors_audit(Text("?", font_size=50, color=JAUNE_TITRE, weight=BOLD)).move_to(refl_x(a, xa) + UP * 0.35)

        def h0(sc):
            sc.play(FadeIn(ax), FadeIn(pa), FadeIn(qm), run_time=0.35)

        def apres(sc):
            sc.play(FadeOut(qm), run_time=0.15)
            construire_image(sc, a, xa, "A", 32, rt=0.35, sens_img=UP)

        self.question_cercle("05-question", "05b-reponse",
                             ["Comment placer le symétrique A'", "du point A", "par rapport à la droite d ?"],
                             [self.choixn(["sur la perpendiculaire", "à d par A, à la même", "distance de d"], 28),
                              self.choixn(["n'importe où", "de l'autre côté de d"], 28),
                              self.choixn(["sur la droite d"], 28)], 0,
                             ["Deux conditions :", "sur la perpendiculaire à l'axe,", "et à la même distance de l'axe."],
                             0.05, mot_q="Comment placer", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (en biais) ────────────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        xa, a, ax, pa = self.fig_plan(-3.2, -0.6)
        ax = axe_v(xa, -3.1, 2.45, nom="d", haut=False)   # sous le titre, « d » en bas (aperçu du 03/12)
        self.add(ax, pa)
        faux = P(xa + 3 * CM, a[1] + 1.9)      # à 3 cm de l'axe, mais bien plus haut : en biais
        xl = 0.4
        self.au_mot("A prime est bien à 3 centimètres")
        pf = point(faux, "A'", RIGHT, 40, FAUX_S)   # à droite : en haut, A' touchait l'accolade « 3 cm » (HD du 03/12)
        gf = accolade(P(xa, faux[1]), faux, "3 cm", UP, 30, EGAL_C, buff=0.5)
        hf = DashedLine(P(xa, faux[1]), faux, color=EGAL_C, stroke_width=3, dash_length=0.08)
        l1 = self.bloc(["Ici, A' est bien", "à 3 cm de l'axe,"], 38, WHITE)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(pf, scale=1.4), Create(hf), FadeIn(gf), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("mais en biais")
        sg = segment(a, faux, FAUX_S, 6)
        l2 = self.t("mais en biais.", 40, FAUX_S)
        self.col(l2, 0.85, xl)
        self.play(Create(sg), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.au_mot("n'est pas perpendiculaire")
        l3 = self.bloc(["[AA'] n'est pas", "perpendiculaire à l'axe :"], 38, WHITE)
        self.col(l3, -0.4, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.au_mot("la construction est fausse")
        l4 = self.t("la construction est fausse !", 38, ROUGE_ERREUR)
        self.col(l4, -1.55, xl)
        x = croix_rouge(faux + DOWN * 0.95 + LEFT * 0.4, 0.4, 9)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(x), run_time=0.45)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        xa = -3.6
        ax = axe_v(xa, 0.5, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        m = P(xa, 1.4)
        pm = point(m, "M", LEFT, 34, FIG_C, buff=0.45)   # loin du cercle de la réponse (HD du 03/12)
        qm = hors_audit(Text("M' ?", font_size=40, color=JAUNE_TITRE, weight=BOLD)).move_to(m + RIGHT * 1.6)

        def h0(sc):
            sc.play(FadeIn(ax), FadeIn(pm), run_time=0.35)

        def h1(sc):
            sc.play(FadeIn(qm), run_time=0.3)

        def apres(sc):
            r = Circle(radius=0.36, stroke_color=IMG_C, stroke_width=5).move_to(m)
            t = hors_audit(Text("M' = M", font_size=40, color=IMG_C, weight=BOLD)).move_to(m + RIGHT * 1.65)
            sc.play(FadeOut(qm), Create(r), FadeIn(t), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["Le point M est exactement", "sur l'axe d.", "Où est son symétrique M' ?"],
                             [self.choixn(["à 1 cm de M"], 28), self.choixn(["de l'autre côté,", "très loin"], 28),
                              self.choixn(["au même endroit", "que M"], 28)], 2,
                             ["Un point de l'axe ne bouge pas :", "M' est confondu avec M."],
                             0.05, mot_q="Le point M", hooks={0: h0, 2: h1}, autres_r=apres)

    # ── 08 : le défi (B à 4 cm) ─────────────────────────────────────────────
    def fig_defi(self):
        xa, yb = -2.2, -2.5
        pt = portail(xa, yb, 3.4, 3.4).set_opacity(0.35)
        ax = axe_v(xa, yb - 0.3, yb + 4.6, nom="d")
        b = P(xa - 4 * CM, yb + 2.4)
        return xa, b, VGroup(pt, ax)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        xa, b, fond = self.fig_defi()
        self.add(fond)
        xl = 1.9
        self.au_mot("Timéo place une rosace B")
        rb = rosace_pt(b, "B", UP, 38)
        l1 = self.bloc(["Timéo place", "une rosace B"], 38, FIG_C)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(rb, scale=1.4), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("4 centimètres")
        g = accolade(b, P(xa, b[1]), "4 cm", DOWN, 32, EGAL_C, buff=0.4)
        l2 = self.t("à 4 cm de l'axe,", 38, EGAL_C)
        self.col(l2, 0.95, xl)
        self.play(FadeIn(g), FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("puis son symétrique B prime")
        b2 = refl_x(b, xa)
        qm = hors_audit(Text("B' ?", font_size=40, color=IMG_C, weight=BOLD)).move_to(b2)
        l3 = self.t("puis son symétrique B'.", 38, IMG_C)
        self.col(l3, 0.25, xl)
        self.play(FadeIn(qm), FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.au_mot("Quelle distance")
        q = self.bloc(["Quelle distance", "sépare B et B' ?"], 42, JAUNE_TITRE)
        self.col(q, -0.75, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.95)   # sous le portail : à -2,05 « Mets » était posé sur le montant droit (HD du 03/12)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        xa, b, fond = self.fig_defi()
        b2 = refl_x(b, xa)
        self.add(fond, rosace_pt(b, "B", UP, 38), accolade(b, P(xa, b[1]), "4 cm", DOWN, 32, EGAL_C, buff=0.4))
        xl = 1.9
        self.au_mot("B prime est aussi à 4 centimètres")
        rb2 = rosace_pt(b2, "B'", UP, 38, IMG_C)
        g2 = accolade(P(xa, b[1]), b2, "4 cm", DOWN, 32, EGAL_C, buff=0.4)
        l1 = self.bloc(["B' est aussi", "à 4 cm de l'axe,"], 38, IMG_C)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(rb2, scale=1.4), FadeIn(g2), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("de l'autre côté")
        l2 = self.t("de l'autre côté.", 38, WHITE)
        self.col(l2, 0.95, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 plus 4")
        l3 = self.ligne([("4 + 4", BLEU_D), ("= 8 cm", VERT_OK)], 48, buff=0.3)
        self.col(l3, -0.3, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("8 centimètres")
        g8 = accolade(b, b2, "8 cm", UP, 36, VERT_OK, buff=0.85)   # au-dessus des lettres B et B' (HD du 03/12)
        lab = [m for m in g8.get_family() if isinstance(m, Text)][0]
        g8 = VGroup(BackgroundRectangle(lab, color=BLACK, fill_opacity=1, buff=0.08), g8)   # l'axe ne coupe plus « 8 cm »
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(g8), run_time=0.4)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, a2, h = P(-1.3, 0.4), P(1.3, 0.4), P(0, 0.4)
        ax = Line(P(0, -1.4), P(0, 1.6), stroke_color=AXE_C, stroke_width=6)
        fig = VGroup(ax, perp_pointillee(a, a2), angle_droit(h, LEFT, UP, 0.2),
                     VGroup(codage_seg(a, h, 2, EGAL_C), codage_seg(h, a2, 2, EGAL_C)),
                     point(a, "A", UP, 30, FIG_C), point(a2, "A'", UP, 30, IMG_C),
                     VGroup(croix(P(0, -0.9), FIG_C), Circle(radius=0.26, stroke_color=IMG_C, stroke_width=4).move_to(P(0, -0.9))))
        lignes = self.finale_gauche(fig, textes=[
            ("Le symétrique d'un point", "est sur la perpendiculaire à l'axe,"),
            ("à la même distance,", "de l'autre côté."),
            ("Un point de l'axe est", "son propre symétrique.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Le symétrique d'un point")
        self.montrer_ligne(lignes[0], Indicate(fig[2], scale_factor=1.6))
        self.au_mot("à la même distance")
        self.montrer_ligne(lignes[1], Indicate(fig[3], scale_factor=1.5))
        self.au_mot("Un point de l'axe")
        self.montrer_ligne(lignes[2], Indicate(fig[6], color=VERT_OK, scale_factor=1.4))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_perpendiculaire()
        self.ecran_distance()
        self.ecran_sur_axe()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
