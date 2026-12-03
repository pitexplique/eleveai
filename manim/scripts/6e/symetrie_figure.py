# symetrie_figure.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, SYMÉTRIE S4 : LE SYMÉTRIQUE D'UNE FIGURE (micro sym_figure),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-symetrie-figure-short (le fanion recopié à l'œil).
# Décor et métier : Lison, PEINTRE EN DÉCOR (un triangle peint à gauche d'une porte, son image à droite ;
# l'axe d passe au milieu de la porte).
# Q1 C (les 3 sommets, puis on relie), Q2 A (l'image du centre et le même rayon, 3 cm).
# Piège : on relie dans le MÊME ORDRE (sur un quadrilatère : mélanger les lettres donne une figure croisée).
# Voix : manim/voix/6e-symetrie-figure.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:figure
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/symetrie_figure.py SymetrieFigure6e
# HD (par la file) : bash <notes>/symetrie-paysage-hd.sh figure SymetrieFigure6e 04
# Sortie : manim/sorties/6e/maths/symetrie/04-figure/eleveai-maths-6e-symetrie-figure.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F403

CM = 0.4   # 1 cm sur le dessin = 0,4 unité (le cercle de 3 cm)


def coller_ponct(lg, i):
    """La ponctuation lg[i] collée au morceau d'avant (une virgule descend sous la ligne de base), la suite
    de la ligne suit (aperçu du 03/12 : « A' ˏ B' » flottait)."""
    p, c = lg[i - 1], lg[i]
    dx = p.get_right()[0] + 0.03 - c.get_left()[0]
    for m in lg[i:]:
        m.shift(RIGHT * dx)
    # (HD du 03/12) La ligne centre chaque morceau en hauteur : la virgule et le point flottaient à mi-hauteur
    # (« A'ʻ B' », « B· »). On les pose sur la LIGNE DE BASE du morceau d'avant (A', B', B : sans jambage).
    base = p.get_bottom()[1]
    if c.original_text == ",":
        c.shift(UP * (base + c.height * 0.45 - c.get_top()[1]))
    else:
        c.shift(UP * (base - c.get_bottom()[1]))
    if i + 1 < len(lg):
        dx2 = c.get_right()[0] + 0.22 - lg[i + 1].get_left()[0]
        for m in lg[i + 1:]:
            m.shift(RIGHT * dx2)
    return lg


def perp_img(a, xa, sw=4):
    """La perpendiculaire de construction de a à son image (axe vertical x = xa)."""
    return perp_pointillee(a, refl_x(a, xa), sw=sw)


def codes(a, xa, n):
    """Les deux distances égales (n traits) de a à l'axe et de l'axe à son image."""
    h = P(xa, a[1])
    return VGroup(codage_seg(a, h, n, EGAL_C), codage_seg(h, refl_x(a, xa), n, EGAL_C))


class SymetrieFigure6e(PaysageSymetrie6e):
    nom_voix = "6e-symetrie-figure"
    fichier_marques = "symetrie_figure_marques.json"
    ceinture = "verte"

    # le triangle de l'écran « sommets / relier » : axe x = XA, sommets à gauche
    XA = -2.75   # décalé de 0,25 à gauche : A' ne touche plus la colonne (aperçu du 03/12)
    TRI = (P(-5.85, 1.7), P(-3.65, 0.9), P(-5.15, -1.5))
    NOMS = ("A", "B", "C")
    SENS = (UP, UP, DOWN)

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Construire le symétrique d'une figure", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Construire")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        xa = 3.4
        ax = axe_v(xa, -1.4, 1.9, nom="d")
        pts = (P(xa - 2.3, 1.2), P(xa - 0.6, 0.6), P(xa - 1.7, -1.0))
        tri = poly(pts, FIG_C, 0.35, 5)
        self.play(FadeIn(ax), Create(tri), run_time=0.45)
        q = self.t("Point par point.", 40, IMG_C)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("Point par point")
        self.play(FadeIn(q, shift=UP * 0.2), *[Create(perp_img(p, xa, 3)) for p in pts], run_time=0.4)
        im = [Dot(refl_x(p, xa), radius=0.09, color=IMG_C) for p in pts]
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in im], lag_ratio=0.3), run_time=0.5)
        self.play(Create(poly([refl_x(p, xa) for p in pts], IMG_C, 0.35, 5)), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Lison, peintre en décor ────────────────────────────────────────
    def mur_porte(self, xa=1.6, yb=-2.6):
        """Le mur (bande claire), la porte centrée sur l'axe."""
        murf = Rectangle(width=8.6, height=5.2, fill_color="#334155", fill_opacity=0.55, stroke_width=0) \
            .move_to(P(xa, yb + 2.6))
        sol = Line(P(xa - 4.3, yb), P(xa + 4.3, yb), stroke_color=GRAY_B, stroke_width=4)
        pt = porte(xa, yb, 1.4, 2.9)
        return VGroup(murf, sol, pt)

    def ecran_situation(self):
        self.ecran("01-situation")
        li = lison(1.25).move_to(P(-4.9, -0.5))
        self.au_mot("Voici Lison")
        nom = self.t("Lison", 40, BLEU_CALCUL).next_to(li, UP, buff=0.35)
        self.play(FadeIn(li, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est peintre en décor")
        met = self.t("peintre en décor", 30, BLEU_CALCUL).next_to(li, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        xa, yb = 1.6, -2.6
        dec = self.mur_porte(xa, yb)
        self.play(FadeIn(dec), run_time=0.5)
        pts = (P(xa - 3.6, yb + 4.3), P(xa - 1.3, yb + 3.4), P(xa - 2.9, yb + 1.3))
        self.au_mot("un triangle A B C")
        tri = poly(pts, FIG_C, 0.55, 6)
        lets = VGroup(*[hors_audit(Text(n, font_size=34, color=FIG_C, weight=BOLD)).next_to(p, s, buff=0.12)
                        for p, n, s in zip(pts, self.NOMS, (UL, RIGHT, DOWN))])
        self.play(Create(tri), FadeIn(lets), run_time=0.7)
        self.au_mot("Elle veut le même")
        ghost = poly([refl_x(p, xa) for p in pts], IMG_C, 0.0, 4)
        ghost = DashedVMobject(ghost, num_dashes=40)
        qm = hors_audit(Text("?", font_size=60, color=IMG_C, weight=BOLD)).move_to(
            np.mean([refl_x(p, xa) for p in pts], axis=0))
        self.play(Create(ghost), FadeIn(qm, scale=1.5), run_time=0.6)
        self.au_mot("L'axe d")
        ax = axe_v(xa, yb - 0.3, yb + 5.0, nom="d")
        self.play(Create(ax), run_time=0.5)
        self.play(Indicate(ax[0], color=AXE_C, scale_factor=1.03), run_time=0.5)
        self.attendre_voix()

    # ── 02 : les sommets ────────────────────────────────────────────────────
    def fig_tri(self):
        xa = self.XA
        ax = axe_v(xa, -3.1, 3.0, nom="d")
        tri = poly(self.TRI, FIG_C, 0.3, 5)
        pts = VGroup(*[point(p, n, s, 36, FIG_C, buff=0.14) for p, n, s in zip(self.TRI, self.NOMS, self.SENS)])
        return xa, ax, tri, pts

    def images_tri(self):
        xa = self.XA
        return [point(refl_x(p, xa), n + "'", s, 36, IMG_C, buff=0.14)
                for p, n, s in zip(self.TRI, self.NOMS, self.SENS)]

    def ecran_sommets(self):
        self.ecran("02-sommets")
        xa, ax, tri, pts = self.fig_tri()
        self.add(ax, tri, pts)
        xl = 1.0
        self.au_mot("Un triangle, c'est 3 sommets")
        l1 = self.ligne([("Un triangle :", WHITE), ("3 sommets.", FIG_C)], 40)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), LaggedStart(*[Indicate(p, scale_factor=1.6) for p in pts],
                                                         lag_ratio=0.3), run_time=0.8)
        self.au_mot("On construit le symétrique de chaque sommet")
        l2 = self.bloc(["On construit le symétrique", "de chaque sommet :"], 38, WHITE)
        self.col(l2, 1.25, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        ims = self.images_tri()
        perps = [perp_img(p, xa) for p in self.TRI]
        l3 = coller_ponct(self.ligne([("A'", IMG_C), (",", WHITE), ("B'", IMG_C), ("et", WHITE), ("C'", IMG_C)], 42,
                                     buff=0.22), 1)
        self.col(l3, 0.1, xl)
        for i, mot in enumerate(("A prime", "B prime", "C prime")):
            self.au_mot(mot)
            morc = [l3[0], VGroup(l3[1], l3[2]), VGroup(l3[3], l3[4])][i]
            self.play(Create(perps[i]), FadeIn(ims[i], scale=1.5), FadeIn(morc, shift=UP * 0.1), run_time=0.45)
        self.au_mot("Sur la perpendiculaire")
        l4 = self.bloc(["Sur la perpendiculaire", "à l'axe,"], 38, PERP_C)
        self.col(l4, -1.15, xl)
        ads = VGroup(*[angle_droit(P(xa, p[1]), LEFT, UP if p[1] < 1.5 else DOWN, 0.2) for p in self.TRI])
        self.play(FadeIn(l4, shift=UP * 0.1), Create(ads), run_time=0.45)
        self.au_mot("à la même distance")
        l5 = self.t("à la même distance.", 38, EGAL_C)
        self.col(l5, -2.15, xl)
        cod = VGroup(*[codes(p, xa, n) for p, n in zip(self.TRI, (1, 2, 3))])
        self.play(FadeIn(l5, shift=UP * 0.1), Create(cod), run_time=0.5)
        self.attendre_voix()

    # ── 03 : relier les images ──────────────────────────────────────────────
    def ecran_relier(self):
        self.ecran("03-relier")
        xa, ax, tri, pts = self.fig_tri()
        ims = self.images_tri()
        perps = VGroup(*[perp_img(p, xa, 3) for p in self.TRI]).set_opacity(0.45)
        self.add(ax, perps, tri, pts, *ims)
        q = [refl_x(p, xa) for p in self.TRI]
        xl = 1.0
        self.au_mot("Puis on relie les images")
        l1 = self.t("Puis on relie les images :", 38, WHITE)
        self.col(l1, 2.4, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        segs, ys = [], (1.35, 0.45, -0.45)
        for i, (mot, txt) in enumerate((("A prime B prime", "[A'B']"), ("B prime C prime", "[B'C']"),
                                         ("C prime A prime", "[C'A']"))):
            self.au_mot(mot)
            s = segment(q[i], q[(i + 1) % 3], IMG_C, 6)
            lt = self.t(txt, 40, IMG_C)
            self.col(lt, ys[i], xl + 0.5)
            self.play(Create(s), FadeIn(lt, shift=UP * 0.1), run_time=0.45)
            segs.append(s)
        self.bring_to_front(*ims)
        self.au_mot("Voilà le triangle symétrique")
        fill = poly(q, IMG_C, 0.3, 0)
        l2 = self.bloc(["Voilà le triangle", "symétrique !"], 42, VERT_OK)
        self.col(l2, -1.75, xl)
        self.play(FadeIn(fill), FadeIn(l2, shift=UP * 0.1), run_time=0.45)
        self.play(Indicate(VGroup(fill, *segs), color=IMG_C, scale_factor=1.06), run_time=0.6)
        self.attendre_voix()

    # ── 04 : un cercle ──────────────────────────────────────────────────────
    def ecran_cercle(self):
        self.ecran("04-cercle")
        xa = -2.5
        ax = axe_v(xa, -3.1, 3.0, nom="d")
        o = P(-4.6, 0.3)
        r = 1.3
        c = Circle(radius=r, stroke_color=FIG_C, stroke_width=6, fill_color=FIG_C, fill_opacity=0.15).move_to(o)
        po = point(o, "O", DOWN, 36, FIG_C, buff=0.14)
        ray = Line(o, o + UP * r, stroke_color=FIG_C, stroke_width=4)
        self.add(ax, c, ray, po)
        xl = 1.0
        self.au_mot("Pour un cercle")
        l1 = self.t("Pour un cercle :", 42, FIG_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(c, scale_factor=1.05), run_time=0.45)
        self.au_mot("il suffit du symétrique du centre")
        l2 = self.bloc(["le symétrique", "du centre O,"], 40, IMG_C)
        self.col(l2, 0.85, xl)
        o2 = refl_x(o, xa)
        pr = perp_img(o, xa)
        po2 = point(o2, "O'", DOWN, 36, IMG_C, buff=0.14)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(pr), FadeIn(po2, scale=1.5), Create(codes(o, xa, 1)),
                  run_time=0.55)
        self.au_mot("On garde le même rayon")
        l3 = self.t("et le même rayon.", 40, EGAL_C)
        self.col(l3, -0.45, xl)
        ray2 = Line(o2, o2 + UP * r, stroke_color=IMG_C, stroke_width=4)
        c2 = Circle(radius=r, stroke_color=IMG_C, stroke_width=6, fill_color=IMG_C, fill_opacity=0.15).move_to(o2)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(ray2), run_time=0.35)
        self.play(Create(c2), run_time=0.7)
        self.play(Indicate(VGroup(ray, ray2), color=EGAL_C, scale_factor=1.15), run_time=0.5)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        xa = -3.4
        ax = axe_v(xa, 0.2, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        pts = (P(xa - 2.3, 2.5), P(xa - 0.6, 1.9), P(xa - 1.8, 0.3))
        tri = poly(pts, FIG_C, 0.35, 5)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(
            np.mean([refl_x(p, xa) for p in pts], axis=0))

        def h0(sc):
            sc.play(FadeIn(ax), Create(tri), FadeIn(qm), run_time=0.4)

        def apres(sc):
            q = [refl_x(p, xa) for p in pts]
            sc.play(FadeOut(qm), *[Create(perp_img(p, xa, 3)) for p in pts], run_time=0.35)
            sc.play(*[FadeIn(Dot(p, radius=0.09, color=IMG_C), scale=2) for p in q], run_time=0.3)
            sc.play(Create(poly(q, IMG_C, 0.35, 5)), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["Pour construire le symétrique", "d'un triangle,", "que construit-on ?"],
                             [self.choixn(["seulement", "le symétrique", "d'un sommet"], 27),
                              self.choixn(["le symétrique", "du milieu", "d'un côté"], 27),
                              self.choixn(["le symétrique des", "3 sommets, puis", "on les relie"], 27)], 2,
                             ["Chaque sommet a son image.", "On relie les images", "dans le même ordre."],
                             0.05, mot_q="Pour construire", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (le même ordre) ───────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        xa = -3.0
        ax = axe_v(xa, -3.1, 2.4, nom="d")
        quad = (P(-6.0, 1.5), P(-3.8, 1.1), P(-4.0, -1.6), P(-5.6, -2.0))
        noms, sens = ("A", "B", "C", "D"), (UP, UP, DOWN, DOWN)
        fig = poly(quad, FIG_C, 0.3, 5)
        pts = VGroup(*[point(p, n, s, 34, FIG_C, buff=0.12) for p, n, s in zip(quad, noms, sens)])
        q = [refl_x(p, xa) for p in quad]
        ims = VGroup(*[point(p, n + "'", s, 34, IMG_C, buff=0.12) for p, n, s in zip(q, noms, sens)])
        self.add(ax, fig, pts, ims)
        xl = 0.9
        self.au_mot("On relie A prime à B prime")
        s1 = segment(q[0], q[1], IMG_C, 7)
        l1 = coller_ponct(self.ligne([("On relie", WHITE), ("A'", IMG_C), ("à", WHITE), ("B'", IMG_C), (",", WHITE)], 38), 4)
        self.col(l1, 2.0, xl)
        self.play(Create(s1), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("parce que A est relié à B")
        sab = segment(quad[0], quad[1], VERT_OK, 8)
        l2 = coller_ponct(self.ligne([("parce que", WHITE), ("A", FIG_C), ("est relié à", WHITE), ("B", FIG_C), (".", WHITE)],
                                     38), 4)
        self.col(l2, 1.2, xl)
        self.play(Create(sab), FadeIn(l2, shift=UP * 0.1), run_time=0.45)
        self.bring_to_front(pts, ims)
        self.au_mot("Si on mélange les lettres")
        l3 = self.bloc(["Si on mélange les lettres", "(A', C', B', D'),"], 38, FAUX_S)
        self.col(l3, 0.0, xl)
        faux = Polygon(q[0], q[2], q[1], q[3], fill_opacity=0, stroke_color=FAUX_S, stroke_width=6)
        self.play(FadeOut(s1), FadeIn(l3, shift=UP * 0.1), Create(faux), run_time=0.8)
        self.bring_to_front(ims)
        self.au_mot("la figure n'est plus la bonne")
        l4 = self.bloc(["la figure n'est plus", "la bonne !"], 40, ROUGE_ERREUR)
        self.col(l4, -1.45, xl)
        x = croix_rouge(P(xa + 1.6, -2.75), 0.32, 9)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(x), run_time=0.45)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        xa = -3.5
        ax = axe_v(xa, 0.25, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        r = 3 * CM
        o = P(xa - 1.9, 1.35)
        c = Circle(radius=r, stroke_color=FIG_C, stroke_width=5, fill_color=FIG_C, fill_opacity=0.15).move_to(o)
        po = Dot(o, radius=0.07, color=FIG_C)
        ray = Line(o, o + RIGHT * r * 0.6 + DOWN * r * 0.8, stroke_color=FIG_C, stroke_width=4)
        lr = hors_audit(Text("3 cm", font_size=26, color=EGAL_C, weight=BOLD)).move_to(o + LEFT * 0.5 + DOWN * 0.38)
        # dans le cercle, à gauche du rayon : la réponse s'écrit dessous (aperçu du 03/12)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(refl_x(o, xa))

        def h0(sc):
            sc.play(FadeIn(ax), Create(c), FadeIn(po), run_time=0.4)

        def h1(sc):
            sc.play(Create(ray), FadeIn(lr), FadeIn(qm), run_time=0.35)

        def apres(sc):
            o2 = refl_x(o, xa)
            sc.play(FadeOut(qm), Create(perp_img(o, xa, 3)), FadeIn(Dot(o2, radius=0.07, color=IMG_C), scale=2),
                    run_time=0.4)
            c2 = Circle(radius=r, stroke_color=IMG_C, stroke_width=5, fill_color=IMG_C, fill_opacity=0.15).move_to(o2)
            l2 = hors_audit(Text("3 cm", font_size=26, color=EGAL_C, weight=BOLD)).move_to(o2 + RIGHT * 0.5 + DOWN * 0.38)
            sc.play(Create(c2), FadeIn(l2), run_time=0.6)

        self.question_cercle("07-question", "07b-reponse",
                             ["On veut le symétrique", "d'un cercle de rayon 3 cm.", "Que faut-il construire ?"],
                             [self.choixn(["l'image du centre, et un", "cercle de rayon 3 cm"], 27),
                              self.choixn(["un cercle", "de rayon 6 cm"], 27),
                              self.choixn(["un cercle", "de même centre"], 27)], 0,
                             ["Le centre a son image,", "le rayon ne change pas : 3 cm."],
                             -0.2, mot_q="On veut le symétrique", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 08 : le défi (triangle + carré) ─────────────────────────────────────
    def fig_defi(self):
        xa, yb = -2.0, -2.6
        dec = self.mur_porte(xa, yb).set_opacity(0.45)
        ax = axe_v(xa, yb - 0.3, yb + 5.0, nom="d")
        tri = (P(xa - 3.6, yb + 4.4), P(xa - 1.5, yb + 3.9), P(xa - 3.1, yb + 2.7))
        car = (P(xa - 3.4, yb + 2.1), P(xa - 1.7, yb + 2.1), P(xa - 1.7, yb + 0.4), P(xa - 3.4, yb + 0.4))
        return xa, VGroup(dec, ax), tri, car

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        xa, fond, tri, car = self.fig_defi()
        self.add(fond)
        xl = 1.9
        self.au_mot("Lison peint un triangle et un carré")
        pt, pc = poly(tri, FIG_C, 0.55, 5), poly(car, FIG_C, 0.55, 5)
        l1 = self.bloc(["Lison peint", "un triangle et un carré."], 38, FIG_C)
        self.col(l1, 2.0, xl)
        self.play(Create(pt), Create(pc), FadeIn(l1, shift=UP * 0.1), run_time=0.7)
        self.au_mot("Combien de points images")
        qm = hors_audit(Text("?", font_size=70, color=IMG_C, weight=BOLD)).move_to(P(2 * xa - (xa - 2.5), 0.0))
        q = self.bloc(["Combien de points images", "doit-elle construire,", "au minimum ?"], 40, JAUNE_TITRE)
        self.col(q, 0.25, xl)
        self.play(FadeIn(qm, scale=1.4), FadeIn(q, shift=UP * 0.1), run_time=0.45)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        xa, fond, tri, car = self.fig_defi()
        self.add(fond, poly(tri, FIG_C, 0.55, 5), poly(car, FIG_C, 0.55, 5))
        xl = 1.9
        self.au_mot("Un point image par sommet")
        l1 = self.t("Un point image par sommet :", 38, WHITE)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("3 pour le triangle")
        qt = [refl_x(p, xa) for p in tri]
        dt = VGroup(*[Dot(p, radius=0.11, color=IMG_C) for p in qt])
        l2 = self.ligne([("3", IMG_C), ("pour le triangle,", WHITE)], 38)
        self.col(l2, 1.15, xl)
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in dt], lag_ratio=0.25), FadeIn(l2, shift=UP * 0.1),
                  run_time=0.6)
        self.play(Create(poly(qt, IMG_C, 0.35, 4)), run_time=0.35)
        self.bring_to_front(dt)
        self.au_mot("4 pour le carré")
        qc = [refl_x(p, xa) for p in car]
        dc = VGroup(*[Dot(p, radius=0.11, color=IMG_C) for p in qc])
        l3 = self.ligne([("4", IMG_C), ("pour le carré.", WHITE)], 38)
        self.col(l3, 0.35, xl)
        self.play(LaggedStart(*[FadeIn(d, scale=2) for d in dc], lag_ratio=0.2), FadeIn(l3, shift=UP * 0.1),
                  run_time=0.6)
        self.play(Create(poly(qc, IMG_C, 0.35, 4)), run_time=0.35)
        self.bring_to_front(dc)
        self.au_mot("3 plus 4")
        l4 = self.ligne([("3 + 4", BLEU_D), ("= 7 points", VERT_OK)], 40, buff=0.25)
        self.col(l4, -0.75, xl - 0.1)   # pas collé au carré image (aperçu du 03/12)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("7 points")
        self.play(FadeIn(l4[1], shift=UP * 0.1), Indicate(VGroup(dt, dc), color=VERT_OK, scale_factor=1.3),
                  run_time=0.5)
        self.insister(l4[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        pts = (P(-1.6, 1.4), P(-0.5, 0.9), P(-1.2, 0.0))
        q = [refl_x(p, 0) for p in pts]
        o, r = P(-1.0, -1.2), 0.45
        fig = VGroup(Line(P(0, -1.9), P(0, 1.9), stroke_color=AXE_C, stroke_width=6),
                     VGroup(*[perp_img(p, 0, 3) for p in pts]),
                     poly(pts, FIG_C, 0.35, 4), poly(q, IMG_C, 0.35, 4),
                     Circle(radius=r, stroke_color=FIG_C, stroke_width=4).move_to(o),
                     Circle(radius=r, stroke_color=IMG_C, stroke_width=4).move_to(refl_x(o, 0)))
        lignes = self.finale_gauche(fig, textes=[
            ("Pour le symétrique d'une figure,", "on construit l'image de chaque sommet,"),
            ("puis on relie les images", "dans le même ordre."),
            ("Pour un cercle : l'image du centre,", "et le même rayon.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Pour le symétrique d'une figure")
        self.montrer_ligne(lignes[0], Indicate(fig[1], scale_factor=1.2))
        self.au_mot("puis on relie les images")
        self.montrer_ligne(lignes[1], Indicate(fig[3], scale_factor=1.2))
        self.au_mot("Pour un cercle")
        self.montrer_ligne(lignes[2], Indicate(VGroup(fig[4], fig[5]), color=VERT_OK, scale_factor=1.2))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_sommets()
        self.ecran_relier()
        self.ecran_cercle()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
