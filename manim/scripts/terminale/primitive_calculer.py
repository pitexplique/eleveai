# primitive_calculer.py
# EleveAI — Maths Tle spé — « Primitives et intégrales », épisode 2 (16:9), ceinture VERTE.
# « Trouver une primitive » — Malik, grutier (Les maths des métiers).
# Micros du coach : primitive_reconnaitre, primitive_calculer (notion primitive_integrale).
# Style lycée « carnet d'ingénieur » : socle lycee_commun.py. Voix (validée par Frédéric le 06/12) :
# manim/voix/terminale-primitive-calculer.json.
# ⛔⛔ Les maths sont en VRAI LaTeX (`self.F` = MathTex, Frédéric 06/12) : une sous-partie par morceau dit,
#   montrée à son mot. L'audit de synchro ne lit pas MathTex : le calage se vérifie sur les images.
# ⛔ ln n'apparaît qu'à DEUX endroits (consigne du 06/12) : la primitive de 1/x, et x ln(x) − x.
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, la grue ;
#   · 01-situation : Malik ; v(t) = 0,6t − 0,06t², sommet 1,5 m/s à 5 s, retombe à 0 à 10 s ;
#   · 02-idee      : hauteur ⇄ vitesse : on dérive / une primitive ;
#   · 03-regle     : x² → 2x ; x³ → 3x² ; x² ← x³/3 ; la règle ;
#   · 04/04b       : une primitive de x³ : x⁴/4 (B) ;
#   · 05-lineaire  : terme à terme : 0,3t² − 0,02t³ ; on vérifie en dérivant ;
#   · 06-constante : + k, une infinité ; h(0) = 2 → k = 2 — ⭐ LE MARGOUILLAT COURT ICI, sur le « + k » ;
#   · 07/07b       : f(x) = 2x, F(1) = 5 : x² + 4 (A) ;
#   · 08-usuelles  : exp(x), exp(ax) ÷ a, 1/x → ln(x) sur ]0 ; +∞[ ;
#   · 09-ln        : F(x) = x ln(x) − x, F′(x) = ln(x) + 1 − 1 ;
#   · 10/10b       : une primitive de exp(2x) : exp(2x) ÷ 2 (C) ;
#   · 11-malik     : h(10) = 30 − 20 + 2 = 12 m ;
#   · 12-finale    : ce que tu as appris ; 13-suite : l'épisode 3 ; 14-abonne : la fin.
#
# Aperçu : bash scripts/ql-equadiff.sh primitive_calculer PrimitiveCalculerTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/primitive_calculer.py PrimitiveCalculerTerminale -o eleveai-maths-terminale-primitive-calculer --media_dir manim/scripts/terminale/media-primitive-calculer

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("STYLE_LYCEE", "clair")  # série rendue en carnet clair (06/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
v = lambda t: 0.6 * t - 0.06 * t * t           # noqa: E731  la vitesse de levage, en m par s
H = lambda t: 0.3 * t * t - 0.02 * t ** 3      # noqa: E731  une primitive de v
assert abs(v(5) - 1.5) < 1e-9 and abs(v(10)) < 1e-9 and v(0) == 0
assert all(abs((H(t + 1e-6) - H(t - 1e-6)) / 2e-6 - v(t)) < 1e-5 for t in (0.5, 2, 5, 9.5))
assert abs(0.3 * 100 - 30) < 1e-9 and abs(0.02 * 1000 - 20) < 1e-9 and abs(H(10) + 2 - 12) < 1e-9
assert 1 ** 2 + 4 == 5 and 2 * 1 + 3 == 5 and 1 ** 2 + 5 != 5      # question 07
M_PAR_U = 0.24                                 # la grue : 1 mètre = 0,24 unité


def grue(s=1.0):
    """La grue à tour, sans sa charge : sol, mât, flèche, contrepoids, cabine. Origine : le pied du mât."""
    tr = dict(color=ENCRE, stroke_width=3)
    sol = Line(P(-1.6, 0), P(3.2, 0), color=ENCRE, stroke_width=4)
    mat = VGroup(Line(P(-0.15, 0), P(-0.15, 3.6), **tr), Line(P(0.15, 0), P(0.15, 3.6), **tr))
    for k in range(9):
        a, b = (-0.15, 0.15) if k % 2 == 0 else (0.15, -0.15)
        mat.add(Line(P(a, 0.4 * k), P(b, 0.4 * (k + 1)), color=ENCRE, stroke_width=1.5))
    fleche = VGroup(Line(P(-1.1, 3.6), P(2.7, 3.6), **tr), Line(P(-1.1, 3.82), P(2.7, 3.82), **tr))
    for k in range(19):
        x = -1.1 + 0.2 * k
        fleche.add(Line(P(x, 3.6 if k % 2 == 0 else 3.82), P(x + 0.2, 3.82 if k % 2 == 0 else 3.6), color=ENCRE, stroke_width=1.5))
    sommet = VGroup(Line(P(0, 4.5), P(-1.1, 3.82), **tr), Line(P(0, 4.5), P(2.7, 3.82), **tr), Line(P(0, 3.82), P(0, 4.5), **tr))
    poids = Rectangle(width=0.5, height=0.42, fill_color=GRIS_L, fill_opacity=1, stroke_color=ENCRE, stroke_width=2).move_to(P(-0.85, 3.37))
    cabine = Rectangle(width=0.42, height=0.42, fill_color=ACCENT, fill_opacity=1, stroke_color=ENCRE, stroke_width=2).move_to(P(0.37, 3.37))
    return VGroup(sol, mat, fleche, sommet, poids, cabine).scale(s, about_point=ORIGIN)


def charge(metres, s=1.0, x=1.9):
    """Le câble et la charge, dont le BAS est à `metres` du sol (repère de `grue`)."""
    y = metres * M_PAR_U
    cable = Line(P(x, 3.6), P(x, y + 0.42), color=ENCRE, stroke_width=2)
    caisse = Square(side_length=0.42, fill_color=ACCENT, fill_opacity=0.9, stroke_color=ACCENT_FONCE, stroke_width=2).move_to(P(x, y + 0.21))
    return VGroup(cable, caisse).scale(s, about_point=ORIGIN)


class PrimitiveCalculerTerminale(LyceeBase):
    fichier_marques = "primitive_calculer_marques.json"
    nom_voix = "terminale-primitive-calculer"
    ceinture = "verte"
    titre = "Trouver une primitive"
    identite = "Primitives et intégrales · épisode 2 · Maths Tle spé"
    metier = "Malik, grutier"

    def gauche(self, mob, y, x=GAUCHE):
        return mob.move_to(P(0, y)).align_to(P(x, 0), LEFT)

    def fleche(self, a, b, color=GRIS_L, sw=3):
        return Arrow(a, b, buff=0, stroke_width=sw, color=color, tip_length=0.18, max_tip_length_to_length_ratio=0.3)

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        g = VGroup(grue(0.6), charge(5, 0.6)).shift(P(-4.6, -1.3))
        self.play(FadeIn(g, shift=UP * 0.1), run_time=0.5)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def repere_vitesse(self):
        g = Graphe((0, 10.9), (0, 1.8), (-5.8, -2.35), (1.2, 2.7))
        ax = g.axes(sw=3, color=ENCRE)
        grad = VGroup(*[g.graduation(x, str(x), fs=22, color=GRIS_L) for x in (5, 10)])
        for y, lab in ((0.5, "0,5"), (1, "1"), (1.5, "1,5")):
            tr = Line(g.G(0, y) + LEFT * 0.08, g.G(0, y) + RIGHT * 0.08, stroke_width=2, color=GRIS_L)
            grad.add(tr, Text(lab, font_size=22, color=GRIS_L).next_to(tr, LEFT, buff=0.08))
        noms = VGroup(Text("temps t (en secondes)", font_size=20, color=GRIS_L).next_to(g.G(10.9, 0), DOWN, buff=0.6).align_to(g.G(10.9, 0), RIGHT),
                      Text("vitesse (en m par s)", font_size=20, color=GRIS_L).next_to(g.G(0, 1.8), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT))
        return g, self.sans_audit(VGroup(ax, grad, noms))

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        malik = personne(PEAUX[0], "#1f1307", ACCENT, s=0.8)
        nom = VGroup(Text("Malik", font_size=36, color=ENCRE, weight=BOLD), self.t("grutier", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = self.col(VGroup(malik, nom).arrange(RIGHT, buff=0.3), 2.0)
        self.montrer(("Voici", bloc))
        g, deco = self.repere_vitesse()
        duree = self.col(self.t("Levage : 10 secondes", 30), 0.75)
        self.au_mot("Sa grue")
        self.play(Create(deco[0]), FadeIn(deco[1:]), run_time=0.9)
        self.montrer(*self.morceaux(duree, [("pendant", "Levage :"), ("10 secondes", "10 secondes")]))
        vt = self.col(self.F("v(t)=", r"0{,}6\,t", r"-0{,}06\,t^2", fs=38), -0.05)
        self.montrer(("v de t égale", vt[0]), ("0,6 t moins", vt[1]), ("moins 0,06", vt[2]))
        monte, descend = g.courbe(v, 0, 5, ENCRE, 5), g.courbe(v, 5, 10, ENCRE, 5)
        self.au_mot("Elle monte")
        self.play(Create(monte), run_time=self.jusqua("1,5 mètre", mini=0.6))
        ps = Dot(g.G(5, 1.5), radius=0.09, color=ACCENT)
        es = self.t("1,5 m par s", 28, ACCENT_FONCE).next_to(ps, UP, buff=0.15)
        self.montrer(("1,5 mètre", VGroup(ps, es), "pop"))
        t5 = DashedLine(g.G(5, 1.5), g.G(5, 0), color=ACCENT, stroke_width=3)
        self.montrer(("au bout de 5", t5, "trace"))
        self.au_mot("puis retombe")
        self.play(Create(descend), run_time=self.jusqua("0. Malik", mini=0.5))
        self.montrer(("0. Malik", Dot(g.G(10, 0), radius=0.09, color=ACCENT), "pop"))
        q = VGroup(Text("Quelle est la hauteur", font_size=34, color=ACCENT_FONCE, weight=BOLD),
                   Text("de la charge ?", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        self.col(q, -1.3)
        self.montrer(("Malik veut", q))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def boite(self, nom, maths, x, y=0.45):
        cadre = RoundedRectangle(width=3.3, height=1.7, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3, fill_color=FOND_CARTE_L, fill_opacity=1)
        corps = VGroup(Text(nom, font_size=30, color=GRIS_L, weight=BOLD), self.F(maths, fs=46)).arrange(DOWN, buff=0.22)
        return VGroup(cadre, corps).move_to(P(x, y))

    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        self.titre_ecran("De la vitesse à la hauteur", "La vitesse")
        bh, bv = self.boite("la hauteur", "h(t)", -3.3), self.boite("la vitesse", "v(t)", 3.3)
        haut = CurvedArrow(bh.get_top() + RIGHT * 0.9, bv.get_top() + LEFT * 0.9, angle=-1.0, color=ENCRE, stroke_width=4, tip_length=0.22)
        lh = Text("on dérive", font_size=30, color=ENCRE).next_to(haut, UP, buff=0.1)
        bas = CurvedArrow(bv.get_bottom() + LEFT * 0.9, bh.get_bottom() + RIGHT * 0.9, angle=-1.0, color=ACCENT, stroke_width=5, tip_length=0.22)
        lb = Text("une primitive", font_size=32, color=ACCENT_FONCE, weight=BOLD).next_to(bas, DOWN, buff=0.1)
        self.play(FadeIn(bv, shift=UP * 0.1), run_time=0.2)
        self.montrer(("dérivée de la hauteur", VGroup(haut, lh), "trace"), ("hauteur. Donc", bh))
        self.au_mot("Donc la hauteur")
        self.play(Indicate(bh, color=ACCENT, scale_factor=1.06), run_time=0.6)
        self.montrer(("une primitive de v", VGroup(bas, lb), "trace"))
        fin = Text("Trouver une primitive, c'est dériver à l'envers.", font_size=36, color=ENCRE, weight=BOLD).move_to(P(0, -2.6))
        self.montrer(("Trouver une primitive", fin))
        self.attendre_voix(marge=0.8)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_regle(self):
        self.nouvel_ecran("03-regle")
        self.titre_ecran("Lire le tableau à l'envers", "Lisons le tableau")
        xf, xd = -4.9, -1.5
        tf = Text("fonction", font_size=30, color=GRIS_L, weight=BOLD).move_to(P(xf, 1.85))
        td = Text("dérivée", font_size=30, color=GRIS_L, weight=BOLD).move_to(P(xd, 1.85))
        fd = self.fleche(P(xf + 1.0, 1.85), P(xd - 0.9, 1.85))
        fp = self.fleche(P(xd - 0.9, 1.5), P(xf + 1.0, 1.5), ACCENT, 5)
        self.play(FadeIn(tf), FadeIn(td), GrowArrow(fd), run_time=0.5)
        self.montrer(("de droite à gauche", fp, "trace"))

        def rang(gauche, droite, y, fs=46):
            a, b = gauche.move_to(P(xf, y)), droite.move_to(P(xd, y))
            return a, b, self.fleche(P(xf + 1.0, y), P(xd - 0.9, y))

        a1, b1, f1 = rang(self.F("x^2", fs=46), self.F("2x", fs=46), 0.75)
        self.montrer(("x au carré est 2", a1), ("2 x : donc", VGroup(f1, b1)))
        r1 = self.fleche(P(xd - 0.9, 0.5), P(xf + 1.0, 0.5), ACCENT, 5)
        self.montrer(("une primitive de 2 x", r1, "trace"))
        self.au_mot("x au carré. La")
        self.insister(a1, 1.25)
        a2, b2, f2 = rang(self.F("x^3", fs=46), self.F("3x^2", fs=46), -0.3)
        self.montrer(("x au cube est", a2), ("3 x au carré", VGroup(f2, b2)))
        a3, b3, _ = rang(self.F(r"\frac{x^3}{3}", fs=46, color=ACCENT_FONCE), self.F("x^2", fs=46, color=ACCENT_FONCE), -1.65)
        r3 = self.fleche(P(xd - 0.9, -1.65), P(xf + 1.0, -1.65), ACCENT, 5)
        num, den = frac_parts(a3[0])
        self.montrer(("x au carré est x au cube", VGroup(b3, r3)), ("x au cube sur", num), ("sur 3", den))
        # la règle, dans un cadre à droite
        cadre = RoundedRectangle(width=5.7, height=4.3, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3, fill_color=FOND_CARTE_L, fill_opacity=1).move_to(P(3.5, -0.45))
        tr = Text("La règle", font_size=34, color=ACCENT_FONCE, weight=BOLD).move_to(P(3.5, 1.2))
        regle = self.F(r"x^n\ \longmapsto", r"\frac{x^{n+1}}{n+1}", fs=46).move_to(P(3.5, 0.1))
        rn, rd = frac_parts(regle[1])
        e1 = self.t("l'exposant augmente de 1", 26).move_to(P(3.5, -1.3))
        e2 = self.t("on divise par le nouvel exposant", 26).move_to(P(3.5, -1.9))
        self.au_mot("La règle")
        self.play(FadeIn(cadre), FadeIn(tr), FadeIn(regle[0]), run_time=0.4)
        self.montrer(("on augmente", rn))
        self.montrer(*self.morceaux(e1, [("l'exposant de 1", "l'exposant augmente de"), ("1, et", "1")]))
        self.montrer(("on divise", VGroup(rd, e2)))
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_lineaire(self):
        self.nouvel_ecran("05-lineaire")
        self.titre_ecran("Terme à terme", "Pour Malik")
        vr = self.F("v(t)=", r"0{,}6\,t", "-", r"0{,}06\,t^2", fs=52).move_to(P(-1.2, 1.45))
        Hr = self.F("H(t)=", r"0{,}3\,t^2", "-", r"0{,}02\,t^3", fs=52).move_to(P(-1.2, -0.45))
        Hr.shift(RIGHT * (vr[1].get_left()[0] - Hr[1].get_left()[0]))     # les termes l'un sous l'autre
        fl = [self.fleche(vr[k].get_bottom() + DOWN * 0.15, Hr[k].get_top() + UP * 0.15, ACCENT, 5) for k in (1, 3)]
        lp = Text("primitive", font_size=26, color=ACCENT_FONCE, weight=BOLD).next_to(fl[1], RIGHT, buff=0.2)
        self.montrer(("on primitive", vr[0]), ("0,6 t donne", vr[1]))
        self.play(GrowArrow(fl[0]), run_time=0.3)
        self.montrer(("0,3 t au carré", Hr[1], "pop"), ("0,06 t au carré donne", VGroup(vr[2], vr[3])))
        self.play(GrowArrow(fl[1]), FadeIn(lp), run_time=0.3)
        self.montrer(("0,02 t au cube", Hr[3], "pop"), ("Une primitive de v", Hr[0]))
        self.au_mot("0,3 t au carré", 2)
        self.insister(Hr[1], 1.15)
        self.montrer(("moins 0,02", Hr[2]))
        self.insister(Hr[3], 1.15)
        cad = self.encadrer(VGroup(Hr), ACCENT)
        del cad
        verif = self.t("On vérifie toujours en dérivant :", 30, GRIS_L).move_to(P(0, -1.75)).align_to(vr, LEFT)
        Hd = self.F("H'(t)=", r"0{,}6\,t", r"-0{,}06\,t^2", fs=44, color=VERT_L).move_to(P(0, -2.6)).align_to(vr, LEFT)
        ok = self.coche(VERT_L, 0.2).next_to(Hd, RIGHT, buff=0.35)
        self.montrer(("On vérifie", verif), ("on retrouve bien", Hd[0]), (("0,6 t", 2), Hd[1]), ("moins 0,06", Hd[2]))
        self.play(Create(ok), run_time=0.3)
        self.attendre_voix(marge=0.8)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def repere_hauteur(self, bg=(-5.8, -2.35), hd=(1.2, 2.7)):
        g = Graphe((0, 10.9), (0, 14.5), bg, hd)
        ax = g.axes(sw=3, color=ENCRE)
        grad = VGroup(*[g.graduation(x, str(x), fs=22, color=GRIS_L) for x in (5, 10)])
        for y in (5, 10):
            tr = Line(g.G(0, y) + LEFT * 0.08, g.G(0, y) + RIGHT * 0.08, stroke_width=2, color=GRIS_L)
            grad.add(tr, Text(str(y), font_size=22, color=GRIS_L).next_to(tr, LEFT, buff=0.08))
        noms = VGroup(Text("temps t (en secondes)", font_size=20, color=GRIS_L).next_to(g.G(10.9, 0), DOWN, buff=0.6).align_to(g.G(10.9, 0), RIGHT),
                      Text("hauteur (en m)", font_size=20, color=GRIS_L).next_to(g.G(0, 14.5), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT))
        return g, self.sans_audit(VGroup(ax, grad, noms))

    def ecran_constante(self):
        self.nouvel_ecran("06-constante")
        g, deco = self.repere_hauteur()
        self.add(deco)
        tit = self.col(Text("Attention à la constante", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        c0 = g.courbe(H, 0, 10, ENCRE, 5)
        self.au_mot("Mais attention")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), Create(c0), run_time=0.8)
        kd = self.col(self.F("(k)'", "=0", fs=42), 1.35)
        self.montrer(("la dérivée d'une constante", kd[0]), ("0. Si", kd[1], "pop"))
        hk = self.col(self.F("H(t)", "+\\,k", fs=50), 0.35)
        hk[1].set_color(ACCENT_FONCE)
        self.montrer(("Si on ajoute", hk[0]), ("un nombre k", hk[1], "pop"))
        self.au_mot("on obtient encore")
        self.margo_court(hk[1].get_center() + UP * 0.5 + RIGHT * 1.05, run_time=1.1)      # ⭐ l'instant clé
        famille = VGroup(*[g.courbe(lambda t, k=k: H(t) + k, 0, 10, EAU, 3) for k in (1, 2, 3)])
        inf = self.col(self.t("Une infinité de primitives.", 30), -0.7)
        self.au_mot("une infinité")
        self.play(LaggedStart(*[Create(c) for c in famille], lag_ratio=0.25), FadeIn(inf, shift=RIGHT * 0.15), run_time=0.9)
        ecart = DoubleArrow(g.G(7, H(7) + 1), g.G(7, H(7) + 3), buff=0, color=ACCENT_FONCE, stroke_width=4, tip_length=0.12, max_tip_length_to_length_ratio=0.4)
        dif = self.col(VGroup(self.t("Deux primitives diffèrent", 30), Text("d'une constante.", font_size=30, color=ENCRE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.1), -1.45)
        self.montrer(("deux primitives diffèrent", VGroup(ecart, dif)))
        self.margo_rentre(run_time=0.8)
        self.au_mot("Pour choisir")
        self.play(FadeOut(tit), FadeOut(kd), FadeOut(inf), FadeOut(dif), FadeOut(ecart), run_time=0.4)
        dep = self.col(Text("Une information de départ", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.montrer(("il faut une information", dep))
        p2 = Dot(g.G(0, 2), radius=0.1, color=ACCENT)
        e2 = self.t("2 m", 24, ACCENT_FONCE).next_to(p2, LEFT, buff=0.12)
        self.montrer(("2 mètres", VGroup(p2, e2), "pop"))
        h0 = self.col(self.F("h(0)", "=2", fs=46), 1.3)
        self.montrer(("h de 0", h0[0]), ("2. Donc", h0[1]))
        K = self.F("k", "=2", fs=52, color=VERT_L).move_to(P(4.0, -1.0))
        self.montrer(("Donc k", K[0]), (("égale 2", 2), K[1]))
        self.play(famille[1].animate.set_stroke(ACCENT, width=6), famille[0].animate.set_stroke(opacity=0.3),
                  famille[2].animate.set_stroke(opacity=0.3), c0.animate.set_stroke(opacity=0.3), run_time=0.4)
        self.bring_to_front(p2)
        self.encadrer(K, VERT_L)
        self.attendre_voix(marge=0.8)

    # ── 08 ─────────────────────────────────────────────────────────────────
    def ecran_usuelles(self):
        self.nouvel_ecran("08-usuelles")
        self.titre_ecran("Trois primitives à connaître", "Trois primitives")
        xg, xd, xm = -3.3, 2.1, -0.6
        cadre = Rectangle(width=10.0, height=4.9, stroke_color=ENCRE, stroke_width=3, fill_color=FOND_CARTE_L, fill_opacity=1).move_to(P(xm, -0.5))
        ys = (1.4, 0.45, -1.2)                    # les traits horizontaux
        traits = VGroup(Line(P(xm, 1.95), P(xm, -2.95), color=ENCRE, stroke_width=2),
                        *[Line(P(xm - 5, y), P(xm + 5, y), color=ENCRE, stroke_width=3 if k == 0 else 1.5) for k, y in enumerate(ys)])
        tf = Text("fonction", font_size=30, color=GRIS_L, weight=BOLD).move_to(P(xg, 1.68))
        tp = Text("une primitive", font_size=30, color=ACCENT_FONCE, weight=BOLD).move_to(P(xd, 1.68))
        self.play(FadeIn(cadre), FadeIn(traits), FadeIn(tf), FadeIn(tp), run_time=0.5)
        e1, p1 = self.F(r"\mathrm{e}^{x}", fs=46).move_to(P(xg, 0.92)), self.F(r"\mathrm{e}^{x}", fs=46, color=ACCENT_FONCE).move_to(P(xd, 0.92))
        self.montrer(("exponentielle de x est", e1), (("exponentielle de x", 2), p1, "pop"))
        e2 = self.F(r"\mathrm{e}^{ax}", fs=46).move_to(P(xg, -0.38))
        p2 = self.F(r"\frac{\mathrm{e}^{ax}}{a}", fs=40, color=ACCENT_FONCE).move_to(P(xd, -0.38))
        n2, d2 = frac_parts(p2[0])
        self.montrer(("exponentielle de a x", e2), (("exponentielle de a x", 2), n2, "pop"), ("divisée par a", d2))
        e3 = [self.F(r"\frac{1}{x}", fs=46).move_to(P(xg - 1.5, -2.05)), self.F(r"\text{sur }\left]0\,;+\infty\right[", fs=34).move_to(P(xg + 0.6, -2.05))]
        n3, d3 = frac_parts(e3[0][0])
        p3 = self.F(r"\ln(x)", fs=50, color=ACCENT_FONCE).move_to(P(xd, -2.05))
        self.montrer(("sur l'intervalle", e3[1]), ("1 sur x", n3), ("sur x est", d3), ("l n de x", p3, "pop"))
        self.attendre_voix(marge=0.8)

    # ── 09 ─────────────────────────────────────────────────────────────────
    def ecran_ln(self):
        self.nouvel_ecran("09-ln")
        self.titre_ecran("Une primitive du logarithme ?", "Et une primitive")
        x = -5.2
        devine = self.gauche(self.t("On ne la devine pas… mais on peut la vérifier.", 30, GRIS_L), 2.0, x)
        self.montrer(("On ne la devine", devine))
        l1 = self.gauche(self.F("F(x)=", r"x\ln(x)", "-x", fs=50), 1.05, x)
        self.montrer(("grand F de x", l1[0]), ("x l n de x, moins", l1[1]), ("moins x. On", l1[2]))
        derive = self.gauche(self.t("On dérive :", 30, GRIS_L), 0.05, x)
        l2 = self.gauche(self.F("F'(x)=", r"\ln(x)", "+1", "-1", r"=\ln(x)", fs=50), -0.8, x)
        l2[4].set_color(VERT_L)
        self.montrer(("On dérive", derive), ("l n de x, plus", VGroup(l2[0], l2[1])), ("plus 1", l2[2]), ("moins 1", l2[3]))
        barres = VGroup(*[Line(m.get_corner(DL) + LEFT * 0.05, m.get_corner(UR) + RIGHT * 0.05, color=ROUGE_L, stroke_width=4) for m in (l2[2], l2[3])])
        self.montrer(("Il reste", barres, "trace"), ("l n de x. Donc", l2[4], "pop"))
        A, T, B = self.F(r"x\ln(x)-x", fs=44, color=ACCENT_FONCE), Text("est une primitive de", font_size=34, color=ENCRE), self.F(r"\ln(x)", fs=44, color=ACCENT_FONCE)
        concl = self.sur_ligne(A, T, B, buff=0.3).move_to(P(0, -2.45)).align_to(P(x, 0), LEFT)
        del concl
        self.montrer(("Donc x l n", A), ("est une primitive", T), (("l n de x", 6), B))
        self.encadrer(VGroup(A, T, B), ACCENT)
        self.attendre_voix(marge=0.8)

    # ── 11 ─────────────────────────────────────────────────────────────────
    def ecran_malik(self):
        self.nouvel_ecran("11-malik")
        self.titre_ecran("La hauteur de la charge", "Retour à la grue", fs=40)
        s, o = 0.9, P(2.9, -2.75)
        gr = grue(s).shift(o)
        camion = VGroup(Rectangle(width=1.5, height=0.3, fill_color=GRIS_L, fill_opacity=1, stroke_color=ENCRE, stroke_width=2).move_to(P(2.05, 2 * M_PAR_U - 0.15)),
                        *[Circle(radius=0.14, fill_color=ENCRE, fill_opacity=1, stroke_width=0).move_to(P(xr, 0.14)) for xr in (1.55, 2.55)]).scale(s, about_point=ORIGIN).shift(o)
        ch = charge(2, s).shift(o)
        xr = 3.05                                   # la règle des hauteurs, à droite de la charge
        regle = Line(P(xr, 0), P(xr, 12 * M_PAR_U + 0.3), color=GRIS_L, stroke_width=2).scale(s, about_point=ORIGIN).shift(o)

        def repere(m, texte):
            tr = Line(P(xr - 0.1, m * M_PAR_U), P(xr + 0.1, m * M_PAR_U), color=ACCENT_FONCE, stroke_width=3).scale(s, about_point=ORIGIN).shift(o)
            return VGroup(tr, Text(texte, font_size=24, color=ACCENT_FONCE, weight=BOLD).next_to(tr, RIGHT, buff=0.1))

        self.play(FadeIn(gr), FadeIn(camion), FadeIn(ch), FadeIn(regle), run_time=0.5)
        x = -6.0
        l1 = self.gauche(self.F("h(t)=", r"0{,}3\,t^2", r"-0{,}02\,t^3", "+2", fs=38), 1.5, x)
        self.montrer(("h de t", l1[0]), ("0,3 t au carré", l1[1]), ("moins 0,02", l1[2]), ("plus 2. Au", l1[3]))
        self.montrer(("2. Au", self.sans_audit(repere(2, "2 m")), "pop"))
        l2 = self.gauche(self.F("h(10)=", "30", "-20", "+2", r"=12~\text{m}", fs=38), 0.3, x)
        l2[4].set_color(VERT_L)
        self.au_mot("Au bout de 10")
        self.play(FadeIn(l2[0], shift=RIGHT * 0.15), UpdateFromAlphaFunc(ch, lambda m, al: m.become(charge(2 + 10 * al, s).shift(o))),
                  run_time=self.jusqua("30 moins", mini=0.6))
        self.montrer(("30 moins", l2[1]), ("20 plus", l2[2]), ("2. La", l2[3]))
        fin = self.gauche(Text("La charge est à 12 mètres du sol.", font_size=34, color=ACCENT_FONCE, weight=BOLD), -1.1, x)
        self.montrer(*self.morceaux(fin, [("La charge", "La charge est à"), ("12 mètres", "12 mètres du sol.")], weight=BOLD))
        self.play(FadeIn(l2[4], scale=1.3), FadeIn(self.sans_audit(repere(12, "12 m"))), run_time=0.35)
        self.encadrer(l2[4], VERT_L)
        self.attendre_voix(marge=0.9)

    # ── 13 ─────────────────────────────────────────────────────────────────
    def ecran_suite(self):
        self.nouvel_ecran("13-suite")
        d = VGroup(Text("Épisode 3", font_size=36, color=GRIS_L, weight=BOLD), Text("Calculer une intégrale", font_size=48, color=ENCRE, weight=BOLD),
                   Text("et une valeur moyenne", font_size=42, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, buff=0.3).move_to(P(0, 0.3))
        self.montrer(*self.morceaux(d[0], [("Dans l'épisode", "Épisode"), ("3 : calculer", "3")], color=GRIS_L, weight=BOLD),
                     ("calculer une intégrale", d[1]), ("et une valeur", d[2]))
        self.attendre_voix(marge=0.8)

    # ── les figures des questions ──────────────────────────────────────────
    def rappel(self, *parts, fs=46):
        """Un rappel déjà vu, dans un cadre en haut à gauche ; renvoie le bas du cadre."""
        m = self.F(*parts, fs=fs)
        tit = Text("Rappel", font_size=26, color=GRIS_L, weight=BOLD)
        corps = VGroup(tit, m).arrange(DOWN, buff=0.25)
        cadre = RoundedRectangle(width=max(4.6, corps.width + 0.8), height=corps.height + 0.6, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        g = VGroup(cadre, corps).move_to(P(0, 2.9 - cadre.height / 2)).align_to(P(GAUCHE + 0.6, 0), LEFT)
        self.play(FadeIn(g), run_time=0.4)
        return cadre.get_bottom()[1]

    def fig_q2(self):
        g = Graphe((-0.7, 2.7), (0, 10.5), (-5.6, -0.3), (0.4, 2.9))
        ax = g.axes(sw=3, color=ENCRE)
        pt = Dot(g.G(1, 5), radius=0.1, color=ACCENT)
        pointilles = VGroup(DashedLine(g.G(1, 5), g.G(1, 0), color=ACCENT, stroke_width=2), DashedLine(g.G(1, 5), g.G(0, 5), color=ACCENT, stroke_width=2))
        nb = VGroup(Text("1", font_size=24, color=ACCENT_FONCE, weight=BOLD).next_to(g.G(1, 0), DOWN, buff=0.1),
                    Text("5", font_size=24, color=ACCENT_FONCE, weight=BOLD).next_to(g.G(0, 5), LEFT, buff=0.1))
        self._g2, self._pt2 = g, pt
        self.play(FadeIn(self.sans_audit(VGroup(ax, pointilles, nb))), FadeIn(pt), run_time=0.5)
        return g.G(0, 0)[1] - 0.45

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        rouge = lambda s: Text(s, font_size=30, color=ROUGE_L)                   # noqa: E731
        self.question_garde = ["Comment remonter d'une vitesse", "à une hauteur ?"]
        self.ecran_garde("trouver une primitive", ["Comment remonter", "à une hauteur"], figure=self.fig_garde)
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_regle()

        # 04 : une primitive de x au cube
        fb = self.F(r"\frac{x^4}{4}", fs=27)
        r1 = self.gauche(self.t("L'exposant passe de 3 à 4,", 32), -0.35)
        r2 = self.gauche(self.t("et on divise par 4.", 32), -0.95)
        r3 = self.gauche(rouge("A : c'est la dérivée."), -1.8)
        r4 = self.gauche(rouge("C : il manque la division."), -2.4)
        self.ecran_question(
            "04", [gras("Une primitive de"), self.F("x^3", fs=50)], [self.F("3x^2", fs=34), self.dits(["x puissance 4", "sur 4"], frac_parts(fb[0])), self.F("x^4", fs=34)],
            1, ["Une primitive", "x au cube"],
            self.morceaux(r1, [("L'exposant passe", "L'exposant passe de"), ("3 à 4", "3"), ("4, et", "à 4,")])
            + self.morceaux(r2, [("on divise", "et on divise par"), ("4. La", "4.")], color=VERT_L)
            + self.fixes([("La réponse A", r3), ("La réponse C", r4)]),
            figure=lambda: self.rappel("x^2", r"\ \longmapsto\ ", r"\frac{x^3}{3}"), croix=[("La réponse A", 0), ("La réponse C", 2)])
        self.ecran_lineaire()
        self.ecran_constante()

        # 07 : la primitive qui vaut 5 en 1
        ya = -1.3
        s1 = self.gauche(self.F("F(x)=", "x^2", "+k", fs=38), ya)
        s2 = self.gauche(self.F("F(1)=", "1", "+k", "=5", r"\quad\text{donc}\quad", "k=", "4", fs=38), ya - 0.75)
        VGroup(s2[5], s2[6]).set_color(VERT_L)
        s3t = rouge("Pour C, la dérivée vaut")
        s3m = self.F("2", r"\neq 2x", fs=36, color=ROUGE_L)
        self.sur_ligne(s3t, s3m)
        VGroup(s3t, s3m).move_to(P(0, ya - 1.5)).align_to(P(GAUCHE, 0), LEFT)

        def courbes():
            g = self._g2
            bonne = g.courbe(lambda x: x * x + 4, -0.6, 2.4, VERT_L, 5, n=60)
            leurre = DashedVMobject(g.droite(2, 1, 5, -0.6, 2.6, ROUGE_L, 4), num_dashes=22)
            return bonne, leurre

        self._g2 = Graphe((-0.7, 2.7), (0, 10.5), (-5.6, -0.3), (0.4, 2.9))      # le même que fig_q2
        bonne, leurre = courbes()
        f1t, f1m = gras("Primitive telle que", 28), self.F("F(1)", r"=5\ ?", fs=38)
        self.sur_ligne(f1t, f1m)
        ligne_f1 = self.dits(["Quelle est", "grand F de 1", "5 ?"], [f1t, f1m[0], f1m[1]])
        self.ecran_question(
            "07", [self.dits(["f de x", "2 x. Quelle"], self.F("f(x)=", "2x", fs=46)), ligne_f1],
            [self.dits(["x au carré", "plus 4"], self.F("x^2", "+4", fs=34)), self.dits(["x au carré", "plus 5"], self.F("x^2", "+5", fs=34)),
             self.dits(["2 x", "plus 3"], self.F("2x", "+3", fs=34))],
            0, [None, None],
            self.fixes([("Les primitives sont", s1[0]), ("x au carré plus k", s1[1]), ("plus k. En", s1[2]),
                        ("En 1", s2[0]), ("1 plus k égale", s2[1]), ("k égale 5", s2[2]), ("5 : k", s2[3]),
                        ("k égale 4", VGroup(s2[4], s2[5], bonne)), ("4. La", s2[6], "pop"),
                        ("La réponse C", s3t), ("vaut bien 5", leurre, "trace"), ("2, pas", s3m[0]), ("pas 2 x", s3m[1])]),
            figure=self.fig_q2, croix=[("La réponse C", 2)])
        self.ecran_usuelles()
        self.ecran_ln()

        # 10 : une primitive de exp(2x)
        fc = self.F(r"\frac{\mathrm{e}^{2x}}{2}", fs=27)
        d1 = self.gauche(self.F(r"\left(\mathrm{e}^{2x}\right)'=", "2", r"\,\mathrm{e}^{2x}", fs=44), 0.3)
        d1[1].set_color(ACCENT_FONCE)
        d2t = self.t("Pour compenser :", 32)
        d2m = self.F(r"\frac{\mathrm{e}^{2x}}{2}", fs=46, color=VERT_L)
        VGroup(d2t, d2m).arrange(RIGHT, buff=0.35).move_to(P(0, -1.2)).align_to(P(GAUCHE, 0), LEFT)
        self.ecran_question(
            "10", [gras("Une primitive de"), self.F(r"\mathrm{e}^{2x}", fs=50)],
            [self.dits(["2 exponentielle", "exponentielle"], self.F("2", r"\,\mathrm{e}^{2x}", fs=34)), self.F(r"\mathrm{e}^{2x}", fs=34),
             self.dits(["exponentielle", "divisée par 2"], frac_parts(fc[0]))],
            2, ["Une primitive", "exponentielle de 2 x est"],
            self.fixes([("Quand on dérive", d1[0]), ("un 2 sort", VGroup(d1[1], d1[2]), "pop"), ("Pour le compenser", d2t), ("divise par 2", d2m, "pop")]),
            figure=lambda: self.rappel(r"\mathrm{e}^{x}", r"\ \longmapsto\ ", r"\mathrm{e}^{x}"))
        self.ecran_malik()
        self.ecran_appris([
            ("Trouver une primitive", "Trouver une primitive,\nc'est dériver à l'envers."),
            ("On vérifie", "On vérifie toujours en dérivant."),
            ("Et les primitives", "Les primitives diffèrent d'une constante :\nune condition de départ fixe la bonne.")], cle="12-finale")
        self.ecran_suite()
        self.ecran_fin_lycee("14-abonne")
