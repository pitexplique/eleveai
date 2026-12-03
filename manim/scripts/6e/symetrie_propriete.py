# symetrie_propriete.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, SYMÉTRIE S5 : LES PROPRIÉTÉS DE LA SYMÉTRIE AXIALE
# (micro sym_propriete), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-symetrie-propriete-short
# (le carré « plus grand parce que plus loin »).
# Décor et métier : Oscar, ARCHITECTE (une façade symétrique : une fenêtre à gauche de l'axe, son image à droite).
# Q1 B (7 cm), Q2 C (40°). Piège : retournée, ni agrandie ni rétrécie.
# Voix : manim/voix/6e-symetrie-propriete.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:propriete
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/symetrie_propriete.py SymetriePropriete6e
# HD (par la file) : bash <notes>/symetrie-paysage-hd.sh propriete SymetriePropriete6e 05
# Sortie : manim/sorties/6e/maths/symetrie/05-propriete/eleveai-maths-6e-symetrie-propriete.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F403
from bissectrice_6e_commun import pp  # noqa: E402

FW, FH = 1.6, 2.0   # la fenêtre : 120 cm × 150 cm (1 cm = 1/75 d'unité)


def fenetre_p(c, img=False, w=FW, h=FH):
    """Une fenêtre de la façade, avec sa POIGNÉE (côté axe pour la gauche, donc côté axe aussi pour l'image) :
    la poignée montre que l'image est RETOURNÉE. Couleur du cadre : bleu (gauche) ou orange (image)."""
    c = np.array(c, dtype=float)
    col = IMG_C if img else FIG_C
    f = fenetre(c, w, h, couleur=col)
    s = -1 if img else 1
    pg = RoundedRectangle(width=0.1, height=0.38, corner_radius=0.04, fill_color="#fde047", fill_opacity=1,
                          stroke_width=0).move_to(c + RIGHT * s * (w / 2 - 0.2) + DOWN * 0.05)
    return VGroup(f, pg)


def facade(xa, yb, l=7.6, h=5.2):
    """La façade : un mur beige pâle, un toit, une porte sur l'axe."""
    m = Rectangle(width=l, height=h, fill_color="#475569", fill_opacity=0.45, stroke_color=GRAY_B, stroke_width=3) \
        .move_to(P(xa, yb + h / 2))
    toit = Polygon(P(xa - l / 2 - 0.2, yb + h), P(xa + l / 2 + 0.2, yb + h), P(xa, yb + h + 0.9),
                   fill_color="#7f1d1d", fill_opacity=0.7, stroke_color=GRAY_B, stroke_width=3)
    return VGroup(m, toit)


def angle_v(o, d1, d2, r=0.55, couleur=FIG_C, sw=6, lg=2.0):
    """Un angle de sommet o, côtés selon les directions d1, d2 (degrés) ; renvoie (côtés, arc)."""
    o = np.array(o, dtype=float)
    a = Line(o, pp(o, d1, lg), stroke_color=couleur, stroke_width=sw)
    b = Line(o, pp(o, d2, lg), stroke_color=couleur, stroke_width=sw)
    lo, hi = min(d1, d2), max(d1, d2)
    arc = Arc(radius=r, start_angle=np.radians(lo), angle=np.radians(hi - lo), arc_center=o, stroke_color=JAUNE_TITRE,
              stroke_width=5)
    return VGroup(a, b), arc


class SymetriePropriete6e(PaysageSymetrie6e):
    nom_voix = "6e-symetrie-propriete"
    fichier_marques = "symetrie_propriete_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Les propriétés de la symétrie axiale", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Les propriétés")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        xa = 3.6
        ax = axe_v(xa, -1.4, 1.9, nom="d")
        f1 = fenetre_p(P(xa - 1.25, 0.25), w=1.3, h=1.6)
        f2 = fenetre_p(P(xa + 1.25, 0.25), True, w=1.3, h=1.6)
        self.play(FadeIn(ax), FadeIn(f1), run_time=0.4)
        self.play(FadeIn(f2, shift=RIGHT * 0.3), run_time=0.4)
        q = self.bloc(["Elle conserve :", "les longueurs,", "les angles,", "et les aires."], 36)
        q.move_to(P(0, 0.1)).align_to(P(-6.2, 0), LEFT)
        for m in q[1:]:
            m.set_color(EGAL_C)
        self.au_mot("Elle conserve")
        self.play(FadeIn(q[0], shift=UP * 0.2), run_time=0.3)
        for i, mot in ((1, "les longueurs"), (2, "les angles"), (3, "les aires")):
            self.au_mot(mot)
            self.play(FadeIn(q[i], shift=UP * 0.2), run_time=0.3)
        self.attendre_voix(marge=0.6)

    # ── 01 : Oscar, architecte ──────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        osc = oscar(1.3).move_to(P(-5.3, -0.4))
        self.au_mot("Voici Oscar")
        nom = self.t("Oscar", 40, BLEU_CALCUL).next_to(osc, UP, buff=0.35)
        self.play(FadeIn(osc, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est architecte")
        met = self.t("architecte", 30, BLEU_CALCUL).next_to(osc, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        xa, yb = 1.5, -2.7
        fa = facade(xa, yb, 7.0, 4.6)
        self.au_mot("une façade symétrique")
        self.play(FadeIn(fa), run_time=0.6)
        self.au_mot("une fenêtre à gauche de l'axe")
        f1 = fenetre_p(P(xa - 1.8, yb + 2.5))
        ax = axe_v(xa, yb - 0.3, yb + 5.75, nom="d")
        self.play(Create(ax), FadeIn(f1, scale=0.8), run_time=0.6)
        self.au_mot("et son image à droite")
        f2 = fenetre_p(P(xa + 1.8, yb + 2.5), True)
        self.play(TransformFromCopy(f1, f2), run_time=0.8)
        self.attendre_voix()

    # ── 02 : les longueurs ──────────────────────────────────────────────────
    XA, YF = -2.6, 0.2

    def fig_facade(self, poignee=True):
        xa, y = self.XA, self.YF
        ax = axe_v(xa, -3.0, 3.0, nom="d")
        f1 = fenetre_p(P(xa - 1.7, y))
        f2 = fenetre_p(P(xa + 1.7, y), True)
        return xa, ax, f1, f2

    def ecran_longueurs(self):
        self.ecran("02-longueurs")
        xa, ax, f1, f2 = self.fig_facade()
        self.add(ax, f1, f2)
        y = self.YF
        xl = 1.2
        self.au_mot("La fenêtre de gauche")
        g1 = accolade(P(xa - 1.7 - FW / 2, y + FH / 2), P(xa - 1.7 + FW / 2, y + FH / 2), "120 cm", UP, 30, EGAL_C,
                      buff=0.3)
        l1 = self.bloc(["La fenêtre de gauche :", "120 cm de large."], 38, FIG_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Indicate(f1[0][0], color=FIG_C, scale_factor=1.05), run_time=0.45)
        self.au_mot("120 centimètres")
        self.play(FadeIn(g1), run_time=0.35)
        self.au_mot("de large")
        hors_audit(l1[1])   # calée sur « de large » (sinon la synchro attend le 2e « 120 »)
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("Son image aussi")
        g2 = accolade(P(xa + 1.7 - FW / 2, y + FH / 2), P(xa + 1.7 + FW / 2, y + FH / 2), "120 cm", UP, 30, EGAL_C,
                      buff=0.3)
        hors_audit(g2)   # la même mesure, redite par « 120 centimètres »
        l2 = self.ligne([("Son image aussi :", IMG_C), ("120 cm.", EGAL_C)], 38)
        self.col(l2, 0.95, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Indicate(f2[0][0], color=IMG_C, scale_factor=1.05), run_time=0.4)
        self.au_mot("120 centimètres", 2)
        self.play(FadeIn(g2), FadeIn(l2[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("La symétrie conserve les longueurs")
        l3 = self.bloc(["La symétrie conserve", "les longueurs."], 42, VERT_OK)
        self.col(l3, -0.6, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.insister(l3[1], 1.12, 0.25)
        self.attendre_voix()

    # ── 03 : les angles et les aires ────────────────────────────────────────
    def coins(self, c, couleur=DROIT_C, t=0.24):
        c = np.array(c, dtype=float)
        g = VGroup()
        for sx in (-1, 1):
            for sy in (-1, 1):
                k = c + RIGHT * sx * FW / 2 + UP * sy * FH / 2
                g.add(angle_droit(k, LEFT * sx, DOWN * sy, t, couleur))
        return g

    def ecran_angles_aires(self):
        self.ecran("03-angles-aires")
        xa, ax, f1, f2 = self.fig_facade()
        self.add(ax, f1, f2)
        y = self.YF
        xl = 1.2
        self.au_mot("Les angles droits de la fenêtre")
        c1 = self.coins(P(xa - 1.7, y))
        l1 = self.bloc(["Les angles droits", "restent droits :"], 38, WHITE)
        self.col(l1, 2.5, xl)
        self.play(Create(c1), FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("restent droits")
        c2 = self.coins(P(xa + 1.7, y))
        self.play(TransformFromCopy(c1, c2), FadeIn(l1[1], shift=UP * 0.1), run_time=0.5)
        self.au_mot("la symétrie conserve les angles")
        l2 = self.t("elle conserve les angles.", 38, VERT_OK)
        self.col(l2, 1.4, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("La vitre a la même aire")
        l3 = self.bloc(["La vitre a la même aire", "des deux côtés."], 38, WHITE, buff=0.24)   # 1re ligne sans jambage : interligne régulier
        self.col(l3, 0.25, xl)
        v1, v2 = f1[0][0].copy(), f2[0][0].copy()
        for v in (v1, v2):
            v.set_fill("#38bdf8", 0.9).set_stroke(width=0)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(v1), FadeIn(v2), run_time=0.5)
        self.play(FadeOut(v1), FadeOut(v2), run_time=0.4)
        self.au_mot("L'image est la même figure")
        l4 = self.bloc(["L'image est la même figure,", "juste retournée."], 38, IMG_C)
        self.col(l4, -1.2, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("juste retournée")
        self.play(FadeIn(l4[1], shift=UP * 0.1), Indicate(f1[1], scale_factor=1.8), Indicate(f2[1], scale_factor=1.8),
                  run_time=0.6)
        self.attendre_voix()

    # ── 04 : l'alignement ───────────────────────────────────────────────────
    def ecran_alignement(self):
        self.ecran("04-alignement")
        xa = -2.6
        ax = axe_v(xa, -3.0, 3.0, nom="d")
        self.add(ax)
        pts = (P(-5.2, 1.9), P(-4.45, 0.4), P(-3.7, -1.1))   # plus près de l'axe : A' loin du texte (aperçu 03/12)
        noms = ("A", "B", "C")
        xl = 1.4
        self.au_mot("Trois points alignés")
        ps = VGroup(*[point(p, n, LEFT, 36, FIG_C, buff=0.16) for p, n in zip(pts, noms)])
        l1 = self.t("Trois points alignés", 40, FIG_C)
        self.col(l1, 2.2, xl)
        self.play(LaggedStart(*[FadeIn(p, scale=1.5) for p in ps], lag_ratio=0.25), FadeIn(l1, shift=UP * 0.1),
                  run_time=0.6)
        d1 = Line(pts[0] + (pts[0] - pts[2]) * 0.25, pts[2] + (pts[2] - pts[0]) * 0.25, stroke_color=FIG_C,
                  stroke_width=4)
        self.play(Create(d1), run_time=0.4)
        self.bring_to_front(ps)
        self.au_mot("ont des images alignées")
        q = [refl_x(p, xa) for p in pts]
        ims = VGroup(*[point(p, n + "'", RIGHT, 36, IMG_C, buff=0.16) for p, n in zip(q, noms)])
        perps = VGroup(*[perp_img(p, xa) for p in pts])
        l2 = self.t("ont des images alignées.", 40, IMG_C)
        self.col(l2, 1.4, xl)
        self.play(Create(perps), LaggedStart(*[FadeIn(p, scale=1.5) for p in ims], lag_ratio=0.25),
                  FadeIn(l2, shift=UP * 0.1), run_time=0.7)
        self.au_mot("L'image d'une droite")
        d2 = Line(q[0] + (q[0] - q[2]) * 0.25, q[2] + (q[2] - q[0]) * 0.25, stroke_color=IMG_C, stroke_width=4)
        l3 = self.bloc(["L'image d'une droite", "est une droite."], 42, VERT_OK)
        self.col(l3, -0.3, xl)
        self.play(Create(d2), FadeIn(l3, shift=UP * 0.1), run_time=0.6)
        self.bring_to_front(ims)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        xa = -3.4
        ax = axe_v(xa, 0.2, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        a, b = P(xa - 2.4, 2.6), P(xa - 0.9, 0.5)
        sg = segment(a, b, FIG_C, 7)
        lg = hors_audit(Text("7 cm", font_size=30, color=EGAL_C, weight=BOLD)).move_to(
            (a + b) / 2 + LEFT * 0.62 + DOWN * 0.3)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(
            refl_x((a + b) / 2, xa) + RIGHT * 0.1)

        def h0(sc):
            sc.play(FadeIn(ax), Create(sg), FadeIn(lg), FadeIn(qm), run_time=0.4)

        def apres(sc):
            a2, b2 = refl_x(a, xa), refl_x(b, xa)
            l2 = hors_audit(Text("7 cm", font_size=30, color=EGAL_C, weight=BOLD)).move_to(
                (a2 + b2) / 2 + RIGHT * 0.62 + DOWN * 0.3)
            sc.play(FadeOut(qm), Create(segment(a2, b2, IMG_C, 7)), FadeIn(l2), run_time=0.5)

        self.question_cercle("05-question", "05b-reponse",
                             ["Un segment mesure 7 cm.", "Combien mesure son image", "par la symétrie ?"],
                             [self.choixn(["14 cm"], 30), self.choixn(["7 cm"], 30), self.choixn(["3,5 cm"], 30)], 1,
                             ["La symétrie conserve", "les longueurs : 7 cm."],
                             0.05, mot_q="Un segment mesure", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (ni agrandie, ni rétrécie) ────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        xa = -3.4
        ax = axe_v(xa, -3.1, 2.3, nom="d")
        # un drapeau (figure non symétrique) : mât et toile
        fl = VGroup(Line(P(-5.6, -2.0), P(-5.6, 1.4), stroke_color=FIG_C, stroke_width=7),
                    Polygon(P(-5.6, 1.4), P(-4.1, 0.95), P(-5.6, 0.5), fill_color=FIG_C, fill_opacity=0.6,
                            stroke_color=FIG_C, stroke_width=4))
        self.add(ax, fl)
        im = image_mob(fl, P(xa, 0), 90, IMG_C)
        im[1].set_fill(IMG_C, 0.6)
        xl = 0.7
        self.au_mot("L'image est retournée")
        l1 = self.bloc(["L'image est retournée,", "comme dans un miroir."], 38, IMG_C)
        self.col(l1, 2.0, xl)
        self.play(TransformFromCopy(fl, im), FadeIn(l1, shift=UP * 0.1), run_time=0.8)
        self.au_mot("Mais elle n'est ni agrandie")
        l2 = self.t("Mais elle n'est ni agrandie,", 38, WHITE)
        self.col(l2, 0.7, xl)
        c_im = P(xa + 1.5, -0.3)
        # agrandie, mais sous le titre et loin de « d » (aperçu du 03/12 : elle montait dans « piège »)
        gr = im.copy().set_color(FAUX_S).set_fill(opacity=0).scale(1.3, about_point=P(xa + 2.2, -2.0)).shift(RIGHT * 0.6)
        x1 = croix_rouge(gr.get_center() + RIGHT * 0.2, 0.35, 9)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(gr), run_time=0.45)
        self.play(Create(x1), run_time=0.3)
        self.au_mot("ni rétrécie")
        self.play(FadeOut(gr), FadeOut(x1), run_time=0.25)
        l3 = self.t("ni rétrécie.", 38, WHITE)
        self.col(l3, -0.15, xl)
        pt = im.copy().set_color(FAUX_S).set_fill(opacity=0).scale(0.55, about_point=P(xa + 2.2, -2.0))
        x2 = croix_rouge(pt.get_center() + RIGHT * 0.1, 0.3, 9)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(pt), Create(x2), run_time=0.45)
        self.play(FadeOut(pt), FadeOut(x2), run_time=0.3)
        l4 = self.bloc(["Même taille :", "seulement retournée !"], 38, VERT_OK)
        hors_audit(l4)
        self.col(l4, -1.45, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), Indicate(im, color=IMG_C, scale_factor=1.06), run_time=0.5)
        del c_im
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        xa = -3.4
        ax = axe_v(xa, 0.2, 3.2, nom="d")   # s'arrête au-dessus du texte de réponse (aperçu du 03/12)
        o = P(xa - 2.6, 0.5)
        cot, arc = angle_v(o, 0, 40, 0.6, FIG_C, 6, 2.1)
        lab = hors_audit(Text("40°", font_size=30, color=JAUNE_TITRE, weight=BOLD)).move_to(pp(o, 18, 1.22))   # loin du côté (aperçu 03/12)
        o2 = refl_x(o, xa)
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(o2 + P(-0.9, 0.55))

        def h0(sc):
            sc.play(FadeIn(ax), Create(cot), run_time=0.4)
            sc.play(Create(arc), FadeIn(lab), FadeIn(qm), run_time=0.35)

        def apres(sc):
            c2, a2 = angle_v(o2, 180, 140, 0.6, IMG_C, 6, 2.1)
            l2 = hors_audit(Text("40°", font_size=30, color=JAUNE_TITRE, weight=BOLD)).move_to(pp(o2, 162, 1.22))
            sc.play(FadeOut(qm), TransformFromCopy(cot, c2), run_time=0.6)
            sc.play(Create(a2), FadeIn(l2), run_time=0.35)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un angle mesure 40°.", "Combien mesure son image", "par la symétrie axiale ?"],
                             [self.choixn(["80°"], 30), self.choixn(["140°"], 30), self.choixn(["40°"], 30)], 2,
                             ["La symétrie conserve", "les angles : 40°."],
                             0.05, mot_q="Un angle mesure", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (périmètre de la fenêtre de droite) ────────────────────
    def fig_defi(self):
        xa, y = -2.0, -0.3
        ax = axe_v(xa, -3.0, 2.6, nom="d")
        f1 = fenetre_p(P(xa - 1.5, y))
        f2 = fenetre_p(P(xa + 1.5, y), True)
        return xa, y, ax, f1, f2

    def cotes(self, c):
        c = np.array(c, dtype=float)
        g1 = accolade(c + P(-FW / 2, FH / 2), c + P(FW / 2, FH / 2), "120 cm", UP, 28, EGAL_C, buff=0.28)
        g2 = accolade(c + P(-FW / 2, -FH / 2), c + P(-FW / 2, FH / 2), "150 cm", LEFT, 28, EGAL_C, buff=0.28)
        return g1, g2

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        xa, y, ax, f1, f2 = self.fig_defi()
        self.add(ax, f1)
        xl = 1.6
        self.au_mot("La fenêtre de gauche est un rectangle")
        g1, g2 = self.cotes(P(xa - 1.5, y))
        l1 = self.bloc(["La fenêtre de gauche :", "un rectangle de"], 38, FIG_C)
        self.col(l1, 2.2, xl)
        l1c = self.ligne([("120 cm", FIG_C), ("sur 150 cm.", FIG_C)], 38)
        self.col(l1c, 1.27, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("120 centimètres sur 150")
        self.play(FadeIn(g1), FadeIn(l1c[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("150 centimètres")
        self.play(FadeIn(g2), FadeIn(l1c[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("Quel est le périmètre")
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(f2.get_center() + RIGHT * 0.25)   # pas collé à la poignée
        q = self.bloc(["Quel est le périmètre", "de la fenêtre de droite ?"], 40, JAUNE_TITRE)
        self.col(q, -0.05, xl)
        self.play(FadeIn(f2), FadeIn(qm, scale=1.4), FadeIn(q, shift=UP * 0.1), run_time=0.45)
        self.pause_defi(y=-2.05)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        xa, y, ax, f1, f2 = self.fig_defi()
        g1, g2 = self.cotes(P(xa - 1.5, y))
        self.add(ax, f1, f2, g1, g2)
        xl = 1.6
        self.au_mot("La fenêtre de droite a les mêmes longueurs")
        c2 = P(xa + 1.5, y)
        h1 = accolade(c2 + P(-FW / 2, FH / 2), c2 + P(FW / 2, FH / 2), "120 cm", UP, 28, EGAL_C, buff=0.28)
        h2 = accolade(c2 + P(FW / 2, FH / 2), c2 + P(FW / 2, -FH / 2), "150 cm", RIGHT, 28, EGAL_C, buff=0.28)
        hors_audit(h1)
        hors_audit(h2)
        l1 = self.bloc(["La fenêtre de droite a", "les mêmes longueurs."], 38, IMG_C)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(h1), FadeIn(h2), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("120 plus 150")
        l2 = self.ligne([("120 + 150", BLEU_D), ("= 270", WHITE)], 38, buff=0.22)
        self.col(l2, -1.0, 2.1)   # sous « 150 cm » (aperçu 03/12 : ils se touchaient)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("2 fois 270")
        l3 = self.ligne([("2 × 270", BLEU_D), ("= 540 cm", VERT_OK)], 40, buff=0.22)
        self.col(l3, -1.85, -0.2)   # loin de Ti Margo (aperçus du 03/12)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("540 centimètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(f2[0][0], color=VERT_OK, scale_factor=1.05), run_time=0.45)
        self.insister(l3[1], 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        f1 = fenetre_p(P(-1.0, 0.3), w=1.1, h=1.4)
        f2 = fenetre_p(P(1.0, 0.3), True, w=1.1, h=1.4)
        g = VGroup(codage_seg(P(-1.55, 1.0), P(-0.45, 1.0), 2, EGAL_C), codage_seg(P(0.45, 1.0), P(1.55, 1.0), 2, EGAL_C))
        fig = VGroup(Line(P(0, -1.7), P(0, 1.9), stroke_color=AXE_C, stroke_width=6), f1, f2, g)
        lignes = self.finale_gauche(fig, textes=[
            ("La symétrie axiale conserve", "les longueurs, les angles,"),
            ("les aires et l'alignement.",),
            ("L'image est la même figure,", "retournée.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("La symétrie axiale conserve")
        self.montrer_ligne(lignes[0], Indicate(fig[3], scale_factor=1.2))
        self.au_mot("les aires")
        self.montrer_ligne(lignes[1], Indicate(VGroup(f1[0][0], f2[0][0]), scale_factor=1.1))
        self.au_mot("L'image est la même figure")
        self.montrer_ligne(lignes[2], Indicate(VGroup(f1[1], f2[1]), color=VERT_OK, scale_factor=1.6))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_longueurs()
        self.ecran_angles_aires()
        self.ecran_alignement()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")


def perp_img(a, xa, sw=4):
    return perp_pointillee(a, refl_x(a, xa), sw=sw)
