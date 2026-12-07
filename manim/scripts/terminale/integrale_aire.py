# integrale_aire.py
# EleveAI — Maths Tle spé — « Primitives et intégrales », épisode 1 (16:9), ceinture VERTE.
# « L'intégrale, une aire qui s'accumule » — Inès, technicienne de l'eau (Les maths des métiers).
# Micro du coach : integrale_aire (notion primitive_integrale). Centres : nature-ecologie, sciences.
# PREMIÈRE vidéo du style lycée « carnet d'ingénieur » : socle lycee_commun.py (06/12/2026).
# Voix : manim/voix/terminale-integrale-aire.json.
# ⛔⛔ Les maths sont en VRAI LaTeX (`self.F` = MathTex, Frédéric 06/12) : une sous-partie par morceau dit,
#   montrée à son mot. L'audit de synchro ne lit pas MathTex ; le calage a été validé AVANT (version Text,
#   dry run du 06/12 : 0 RETARD, 0 AUDIT-AVANCE) puis gardé mot pour mot, et se vérifie sur les images.
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, échelle (verte) ;
#   · 01-situation : Inès ; le débit monte jusqu'à 9 (à 3 h) puis retombe à 0 (à 6 h) ;
#   · 02-rectangle : débit constant 5 pendant 2 h : 5 × 2 = 10 m³, l'aire d'un rectangle ;
#   · 03/03b       : 4 m³/h de t = 1 à t = 6 → 20 m³ (C) ;
#   · 04-tranches  : f(t) = 6t − t² ; 6, 12, 24 tranches : 35 ; 35,75 ; 35,94 ;
#   · 05-integrale : l'aire sous la courbe, l'écriture ∫ de 0 à 6 de f(t) dt, les unités ;
#   · 06/06b       : l'aire sous une vitesse → une distance (B) ;
#   · 07-accumule  : A(x), la tranche f(x) × h, A′(x) = f(x) — ⭐ LE MARGOUILLAT COURT ICI, une seule fois ;
#   · 08-primitive : F(t) = 3t² − t³/3, F′(t) = 6t − t² ; le margouillat rentre ;
#   · 09/09b       : F(6) − F(0) (C) ;
#   · 10-calcul    : 108 − 72 = 36 ; le réservoir se remplit : 36 m³ ;
#   · 11-finale    : ce que tu as appris ; 12-suite : le simulateur, l'épisode 2 ; 13-abonne : la fin.
#
# Aperçu : bash scripts/ql-equadiff.sh integrale_aire IntegraleAireTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/integrale_aire.py IntegraleAireTerminale -o eleveai-maths-terminale-integrale-aire --media_dir manim/scripts/terminale/media-integrale-aire

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("STYLE_LYCEE", "clair")  # série rendue en carnet clair (06/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
f = lambda t: 6 * t - t * t                    # noqa: E731  le débit, en m³ par heure
Fp = lambda t: 3 * t * t - t ** 3 / 3          # noqa: E731  une primitive
assert f(3) == 9 and f(6) == 0 and f(0) == 0
assert 5 * 2 == 10 and 4 * (6 - 1) == 20 and 4 * 6 == 24


def _somme(n):
    """Rectangles de hauteur prise AU DÉBUT de chaque tranche."""
    h = 6 / n
    return sum(f(k * h) * h for k in range(n))


assert _somme(6) == 35 and abs(_somme(12) - 35.75) < 1e-9 and round(_somme(24), 2) == 35.94
assert 3 * 36 == 108 and 216 / 3 == 72 and Fp(6) == 36 and Fp(0) == 0
assert all(abs((Fp(t + 1e-6) - Fp(t - 1e-6)) / 2e-6 - f(t)) < 1e-5 for t in (0.5, 2, 3, 5.5))


class IntegraleAireTerminale(LyceeBase):
    fichier_marques = "integrale_aire_marques.json"
    nom_voix = "terminale-integrale-aire"
    ceinture = "verte"
    titre = "L'intégrale, une aire qui s'accumule"
    identite = "Primitives et intégrales · épisode 1 · Maths Tle spé"
    metier = "Inès, technicienne de l'eau"

    # ── le repère du débit ─────────────────────────────────────────────────
    def repere_debit(self, bg=(-5.8, -2.35), hd=(1.2, 2.7), noms=True, ymax=10.5):
        g = Graphe((0, 6.7), (0, ymax), bg, hd)
        ax = g.axes(sw=3, color=ENCRE)
        grad = VGroup(*[g.graduation(x, str(x), fs=22, color=GRIS_L) for x in range(1, 7)])
        for y in (3, 6, 9):
            tr = Line(g.G(0, y) + LEFT * 0.08, g.G(0, y) + RIGHT * 0.08, stroke_width=2, color=GRIS_L)
            grad.add(tr, Text(str(y), font_size=22, color=GRIS_L).next_to(tr, LEFT, buff=0.08))
        deco = VGroup(ax, grad)
        if noms:
            deco.add(Text("temps t (en heures)", font_size=20, color=GRIS_L).next_to(g.G(6.7, 0), DOWN, buff=0.6).align_to(g.G(6.7, 0), RIGHT),
                     Text("débit (en m³ par heure)", font_size=20, color=GRIS_L).next_to(g.G(0, ymax), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT))
        return g, self.sans_audit(deco)

    def aire(self, g, a, b, fn=f, op=0.22, n=80):
        pts = [g.G(a, 0)] + [g.G(x, fn(x)) for x in np.linspace(a, b, n)] + [g.G(b, 0)]
        return Polygon(*pts, fill_color=ACCENT, fill_opacity=op, stroke_width=0)

    def rectangles(self, g, n):
        h = 6 / n
        r = VGroup()
        for k in range(n):
            v = max(f(k * h), 0.02)
            r.add(Polygon(g.G(k * h, 0), g.G(k * h + h, 0), g.G(k * h + h, v), g.G(k * h, v), fill_color=ACCENT,
                          fill_opacity=0.22, stroke_color=ACCENT_FONCE, stroke_width=1.5))
        return r

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        ines = personne(PEAUX[1], "#1f1307", ENCRE, longs=True, s=0.8)
        nom = VGroup(Text("Inès", font_size=36, color=ENCRE, weight=BOLD), self.t("technicienne de l'eau", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = VGroup(ines, nom).arrange(RIGHT, buff=0.3)
        self.col(bloc, 2.0)
        self.montrer(("Voici", bloc))
        g, deco = self.repere_debit()
        self.au_mot("elle met une pompe")
        self.play(Create(deco[0]), FadeIn(deco[1:]), run_time=0.9)
        monte, descend = g.courbe(f, 0, 3, ENCRE, 5), g.courbe(f, 3, 6, ENCRE, 5)
        self.au_mot("il monte")
        self.play(Create(monte), run_time=self.jusqua("9 mètres", mini=0.8))
        p9 = Dot(g.G(3, 9), radius=0.09, color=ACCENT)
        e9 = self.t("9 m³ par heure", 28, ACCENT_FONCE).next_to(p9, UP, buff=0.15)
        self.montrer(("9 mètres", VGroup(p9, e9), "pop"))
        t3 = DashedLine(g.G(3, 9), g.G(3, 0), color=ACCENT, stroke_width=3)
        self.montrer(("au bout de 3", t3, "trace"))
        self.au_mot("puis il redescend")
        self.play(Create(descend), run_time=self.jusqua("0 au bout", mini=0.8))
        p0 = Dot(g.G(6, 0), radius=0.09, color=ACCENT)
        self.montrer(("0 au bout", p0, "pop"))
        q = VGroup(Text("Combien d'eau", font_size=34, color=ACCENT_FONCE, weight=BOLD),
                   Text("le réservoir a-t-il reçue ?", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        self.col(q, 0.2)
        self.montrer(("combien d'eau", q))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_rectangle(self):
        self.nouvel_ecran("02-rectangle")
        g, deco = self.repere_debit()
        self.add(deco)
        tit = self.col(Text("Débit constant", font_size=36, color=ENCRE, weight=BOLD), 2.15)
        self.montrer(("Si le débit", tit))
        niveau = Line(g.G(0, 5), g.G(2, 5), color=ENCRE, stroke_width=5)
        l5 = self.t("5 m³ par heure", 28).next_to(niveau, UP, buff=0.12).align_to(niveau, LEFT).shift(RIGHT * 0.15)
        self.montrer(("5 mètres", VGroup(niveau, l5), "trace"))
        rect = Polygon(g.G(0, 0), g.G(2, 0), g.G(2, 5), g.G(0, 5), fill_color=ACCENT, fill_opacity=0.25, stroke_color=ACCENT_FONCE, stroke_width=2)
        l2 = self.t("2 heures", 28, ACCENT_FONCE).move_to(g.G(1, 0.9))
        self.montrer(("pendant", rect), ("2 heures", l2, "pop"))
        calc = self.col(self.F(r"5\times", "2", r"=10~\text{m}^3", fs=46), 1.1)
        self.montrer(("5 fois 2", calc[0]), ("2, soit", calc[1]), ("10 mètres", calc[2], "pop"))
        r1 = self.col(self.t("C'est l'aire d'un rectangle :", 30), -0.1)
        r2 = self.col(Text("débit × durée = volume", font_size=34, color=ENCRE, weight=BOLD), -0.75)
        self.montrer(("l'aire d'un rectangle", r1), ("débit fois durée", r2))
        self.play(Indicate(rect, color=ACCENT, scale_factor=1.05), run_time=0.6)
        self.attendre_voix(marge=0.8)

    # ── 04 ─────────────────────────────────────────────────────────────────
    def ecran_tranches(self):
        self.nouvel_ecran("04-tranches")
        g, deco = self.repere_debit()
        self.add(deco)
        c = g.courbe(f, 0, 6, ENCRE, 5)
        nomf = self.col(self.F("f(t)=", "6t", "-t^2", fs=38), 2.05)
        self.au_mot("Mais le débit")
        self.play(Create(c), run_time=1.2)
        self.montrer(("f de t égale", nomf[0]), ("6 t moins", nomf[1]), ("moins t au carré", nomf[2]))
        rects = None
        y = 1.15
        for n, mot_n, val, mot_v in ((6, "6 tranches", "35 m³", "35 mètres"), (12, "12 tranches", "35,75 m³", "35,75"),
                                     (24, "24 tranches", "35,94 m³", "35,94")):
            gn = self.t(f"{n} tranches", 32)
            fl = self.t("→", 32, GRIS_L)
            gv = Text(val, font_size=34, color=ACCENT_FONCE, weight=BOLD)
            ligne = VGroup(gn, fl, gv).arrange(RIGHT, buff=0.25)
            self.col(ligne, y)
            y -= 0.75
            nv = self.rectangles(g, n)
            self.au_mot(mot_n)
            if rects is None:
                self.play(FadeIn(gn, shift=RIGHT * 0.15), LaggedStart(*[GrowFromEdge(r, DOWN) for r in nv], lag_ratio=0.12), run_time=0.9)
            else:
                self.play(FadeIn(gn, shift=RIGHT * 0.15), FadeOut(rects), FadeIn(nv), run_time=0.6)
            rects = nv
            self.bring_to_front(c)
            self.montrer((mot_v, VGroup(fl, gv), "pop"))
        fin = VGroup(self.t("Plus les tranches sont fines,", 28), Text("plus l'escalier colle à la courbe.", font_size=28, color=ENCRE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        self.col(fin, -1.45)
        self.montrer(("Plus les tranches", fin))
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_integrale(self):
        self.nouvel_ecran("05-integrale")
        g, deco = self.repere_debit()
        c = g.courbe(f, 0, 6, ENCRE, 5)
        rects = self.rectangles(g, 24)
        self.add(deco, rects, c)
        a = self.aire(g, 0, 6)
        self.au_mot("l'aire sous la courbe")
        self.play(FadeOut(rects), FadeIn(a), run_time=0.8)
        self.bring_to_front(c)
        cond = self.col(self.t("f continue et positive", 28, GRIS_L), 2.15)
        self.montrer(("continue et positive", cond))
        ecr = self.col(self.F(r"\int_0^6", "f(t)", r"\,\mathrm{d}t", fs=46), 1.1)
        s, b0, b6 = integrale_parts(ecr[0])
        ft, dt = ecr[1], ecr[2]
        self.montrer(("l'intégrale de 0", s, "ecrit"), ("0 à 6", b0, "pop"), ("6 de f", b6, "pop"), ("f de t d t", ft), ("d t. Le", dt))
        n1 = self.col(VGroup(self.F(r"\int", fs=20), self.t(": S comme somme", 26)).arrange(RIGHT, buff=0.15), -0.45)
        n2 = self.col(VGroup(self.F("f(t)", fs=30), self.t(": hauteur d'une tranche", 26)).arrange(RIGHT, buff=0.15), -1.1)
        n3 = self.col(VGroup(self.F(r"\mathrm{d}t", fs=30), self.t(": sa largeur", 26)).arrange(RIGHT, buff=0.15), -1.6)
        self.au_mot("un S allongé")
        self.insister(s, 1.15)
        self.montrer(("S comme somme", n1), ("c'est la hauteur", n2), ("sa largeur", n3))
        u1 = Text("m³ par heure", font_size=28, color=ACCENT_FONCE, weight=BOLD)
        u2 = Text("× heures", font_size=28, color=ACCENT_FONCE, weight=BOLD)
        u3 = Text("= m³", font_size=28, color=ACCENT_FONCE, weight=BOLD)
        un = VGroup(VGroup(u1, u2).arrange(RIGHT, buff=0.18), u3).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to(P(0, -2.45)).align_to(P(XL, 0), LEFT)
        assert un.get_right()[0] < BORD_X, un.get_right()
        del un
        self.montrer(("des mètres cubes par heure", u1), ("fois des heures", u2), ("donnent", u3, "pop"))
        self.attendre_voix(marge=0.8)

    # ── 07 et 08 ───────────────────────────────────────────────────────────
    def ecran_accumule(self):
        self.nouvel_ecran("07-accumule")
        g, deco = self.repere_debit()
        c = g.courbe(f, 0, 6, ENCRE, 5)
        self.add(deco, c)
        x0, h = 3.4, 0.3
        tit = self.col(Text("L'aire qui s'accumule", font_size=34, color=ENCRE, weight=BOLD), 2.1)
        self.montrer(("Regardons", tit))
        a = self.aire(g, 0, 0.01)
        nomA = self.F("A(x)", fs=38, color=ACCENT_FONCE).move_to(g.G(2.0, 3.2))
        self.au_mot("A de x")
        self.add(a)
        self.bring_to_front(c)
        self.play(UpdateFromAlphaFunc(a, lambda m, al: m.become(self.aire(g, 0, max(0.01, x0 * al)))), FadeIn(nomA), run_time=self.jusqua("jusqu'à x", mini=0.8))
        self.bring_to_front(c)
        lx = self.sans_audit(self.F("x", fs=30).next_to(g.G(x0, 0), DOWN, buff=0.38).shift(LEFT * 0.08))
        self.montrer(("jusqu'à x", lx, "pop"))
        tranche = Polygon(g.G(x0, 0), g.G(x0 + h, 0), g.G(x0 + h, f(x0)), g.G(x0, f(x0)), fill_color=ACCENT, fill_opacity=0.75,
                          stroke_color=ACCENT_FONCE, stroke_width=2)
        lh = self.F("h", fs=30, color=ACCENT_FONCE).next_to(g.G(x0 + h / 2, 0), DOWN, buff=0.34).shift(RIGHT * 0.12)
        self.montrer(("petit pas h", lh, "pop"), ("une tranche très fine", tranche))
        acc = Line(g.G(x0 + h, 0) + RIGHT * 0.25, g.G(x0 + h, f(x0)) + RIGHT * 0.25, color=ACCENT_FONCE, stroke_width=3)
        lf = self.F("f(x)", fs=30, color=ACCENT_FONCE).next_to(acc, RIGHT, buff=0.1)
        self.montrer(("de hauteur f de x", VGroup(acc, lf)))
        gain = self.col(VGroup(self.t("l'aire gagne", 30), self.F(r"\approx f(x)\times h", fs=40, color=ACCENT_FONCE)).arrange(DOWN, aligned_edge=LEFT, buff=0.12), 0.95)
        self.montrer(("environ", gain))
        self.au_mot("fois h")
        self.margo_court(g.G(x0 + h / 2, f(x0)) + UP * 0.42 + LEFT * 0.1, run_time=1.3)   # ⭐ l'instant clé
        idee = self.col(VGroup(self.t("La vitesse de l'aire,", 30), self.t("c'est la hauteur de la courbe :", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.1), -0.35)
        self.montrer(("la vitesse à laquelle", idee))
        ap = self.col(self.F("A'(x)=f(x)", fs=46), -1.4)
        self.montrer(("A prime de x", ap, "pop"))
        cad = self.encadrer(ap, ACCENT)
        self.attendre_voix(marge=0.7)
        # 08 : même écran, la colonne de droite se renouvelle
        self.dire("08-primitive")
        self.play(FadeOut(tit), FadeOut(gain), FadeOut(idee), VGroup(ap, cad).animate.shift(UP * (2.0 + 1.4)), run_time=0.6)
        d1 = self.col(VGroup(VGroup(self.t("Une fonction dont", 28), self.t("la dérivée est f :", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.08),
                             Text("une primitive de f.", font_size=32, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.1), 0.7)
        self.montrer(("dont la dérivée", d1[0]), ("une primitive", d1[1], "pop"))
        Ft = self.col(self.F("F(t)=", "3t^2", "-", r"\frac{t^3}{3}", fs=42), -0.6)
        num, den = frac_parts(Ft[3])               # « t au cube », puis « sur 3 »
        self.montrer(("grand F de t", Ft[0]), ("3 t au carré", Ft[1]), ("moins t au cube", VGroup(Ft[2], num)), ("sur 3 convient", den))
        Fd = self.F("F'(t)=", "6t", "-t^2", fs=36, color=VERT_L)
        ok = self.coche(VERT_L, 0.2)
        self.col(VGroup(Fd, ok).arrange(RIGHT, buff=0.3), -1.55)
        self.montrer(("sa dérivée est bien", Fd[0]), ("6 t moins", Fd[1]), ("moins t au carré", Fd[2]))
        self.play(Create(ok), run_time=0.3)
        self.margo_rentre(run_time=1.0)
        self.attendre_voix(marge=0.8)

    # ── 10 ─────────────────────────────────────────────────────────────────
    def ecran_calcul(self):
        self.nouvel_ecran("10-calcul")
        tit = self.titre_ecran("Le volume exact", "Grand F de 6", fs=40)
        del tit
        x, y = -6.0, 1.9
        l1 = self.F("F(6)", "=", r"3\times", "36", "-", r"\frac{216}{3}", fs=40).move_to(P(0, y)).align_to(P(x, 0), LEFT)
        l2 = self.F("=", "108", "-72", "=36", fs=40).move_to(P(0, y - 1.05))
        l2.shift(RIGHT * (l1[1].get_left()[0] - l2[0].get_left()[0]))        # les « = » l'un sous l'autre
        l3 = self.F("F(0)", "=", "0", fs=40).move_to(P(0, y - 2.0)).align_to(P(x, 0), LEFT)
        num, den = frac_parts(l1[5])               # « 216 », puis « sur 3 »
        self.montrer(("6 égale", VGroup(l1[0], l1[1])), ("3 fois", l1[2]), ("36, moins", l1[3]), ("moins 216", VGroup(l1[4], num)), ("sur 3 : 108", den))
        self.montrer(("108", VGroup(l2[0], l2[1])), ("72, soit", l2[2]), ("soit 36", l2[3], "pop"))
        self.montrer(("grand F de 0", VGroup(l3[0], l3[1])), ("0. Le", l3[2]))
        cuve = RoundedRectangle(width=2.6, height=3.6, corner_radius=0.08, stroke_color=ENCRE, stroke_width=4, fill_color=WHITE, fill_opacity=1).move_to(P(3.4, -0.6))
        eau = Rectangle(width=2.5, height=0.02, fill_color=EAU, fill_opacity=0.55, stroke_width=0).align_to(cuve.get_bottom() + UP * 0.05, DOWN).set_x(cuve.get_x())
        self.au_mot("Le réservoir")
        self.play(FadeIn(cuve), run_time=0.4)
        self.add(eau)
        bas = cuve.get_bottom()[1] + 0.05
        self.play(UpdateFromAlphaFunc(eau, lambda m, al: m.become(
            Rectangle(width=2.5, height=0.02 + 3.2 * al, fill_color=EAU, fill_opacity=0.55, stroke_width=0).move_to(P(cuve.get_x(), bas + (0.02 + 3.2 * al) / 2)))),
            run_time=self.jusqua("exactement 36", mini=0.6))
        vol = Text("36 m³", font_size=44, color=ENCRE, weight=BOLD).move_to(cuve.get_center())
        self.montrer(("36 mètres", vol, "pop"))
        # le récapitulatif reprend des nombres DÉJÀ dits : pas d'audit
        vol_m = self.F("=", r"F(6)-F(0)=36~\text{m}^3", fs=38, color=ACCENT_FONCE)
        res = self.sur_ligne(self.sans_audit(Text("Volume", font_size=36, color=ACCENT_FONCE, weight=BOLD)), (vol_m, vol_m[1][0]))
        res.move_to(P(0, -1.75)).align_to(P(x, 0), LEFT)
        self.play(FadeIn(res, shift=UP * 0.1), run_time=0.4)
        lim = self.t("C'est la limite de nos escaliers.", 30, GRIS_L).move_to(P(0, -2.6)).align_to(P(x, 0), LEFT)
        self.montrer(("la limite", lim))
        self.attendre_voix(marge=0.9)

    # ── 12 ─────────────────────────────────────────────────────────────────
    def ecran_suite(self):
        self.nouvel_ecran("12-suite")
        a = self.t("Pour le sentir toi-même :", 34).move_to(P(0, 2.3))
        b = Text("le simulateur « L'intégrale dans ta main »", font_size=42, color=ENCRE, weight=BOLD).move_to(P(0, 1.4))
        c = Text("sur eleveai.fr", font_size=38, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, 0.55))
        self.montrer(("Pour le sentir", a), ("essaie le simulateur", b), ("sur éleveai", c, "pop"))
        d = VGroup(Text("Épisode 2", font_size=34, color=GRIS_L, weight=BOLD), Text("Comment trouver une primitive", font_size=44, color=ENCRE, weight=BOLD)).arrange(DOWN, buff=0.18).move_to(P(0, -1.5))
        self.montrer(*self.morceaux(d[0], [("Dans l'épisode", "Épisode"), ("2 : comment", "2")], color=GRIS_L, weight=BOLD), ("comment trouver", d[1]))
        self.attendre_voix(marge=0.8)

    # ── les figures des questions ──────────────────────────────────────────
    def fig_q1(self):
        g, deco = self.repere_debit(bg=(-5.8, -0.2), hd=(1.0, 2.9), noms=False, ymax=7)
        deco[1].remove(*deco[1][-2:])          # la graduation 9 est hors du repère
        rect = Polygon(g.G(1, 0), g.G(6, 0), g.G(6, 4), g.G(1, 4), fill_color=ACCENT, fill_opacity=0.25, stroke_color=ACCENT_FONCE, stroke_width=2)
        self.play(FadeIn(deco), FadeIn(rect), run_time=0.4)
        return g.G(0, 0)[1] - 0.45

    def fig_q2(self):
        g = Graphe((0, 6.7), (0, 10), (-5.8, -0.2), (1.0, 2.9))
        v = lambda t: 2 + 6 * (1 - np.exp(-0.8 * t))  # noqa: E731
        ax = self.sans_audit(g.axes(sw=3, color=ENCRE))
        noms = self.sans_audit(VGroup(Text("vitesse", font_size=22, color=GRIS_L).next_to(g.G(0, 10), RIGHT, buff=0.15),
                                      Text("temps", font_size=22, color=GRIS_L).next_to(g.G(6.7, 0), DOWN, buff=0.12)))
        c = g.courbe(v, 0, 6, ENCRE, 5)
        a = self.aire(g, 0, 6, fn=v)
        self.play(FadeIn(ax), FadeIn(noms), FadeIn(a), Create(c), run_time=0.5)
        return g.G(0, 0)[1] - 0.4

    def fig_q3(self):
        g, deco = self.repere_debit(bg=(-5.8, -0.2), hd=(1.0, 2.9), noms=False)
        c = g.courbe(f, 0, 6, ENCRE, 5)
        a = self.aire(g, 0, 6)
        self.play(FadeIn(deco), FadeIn(a), Create(c), run_time=0.6)
        return g.G(0, 0)[1] - 0.45

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Combien d'eau une pompe envoie-t-elle", "en 6 heures ?"]
        self.ecran_garde("l'intégrale, une aire", ["Combien d'eau", "en 6 heures"])
        self.ecran_situation()
        self.ecran_rectangle()
        yr = -1.2                                   # les réponses, sous la figure (bas à −0,65)
        r1 = self.t("De 1 à 6 : 5 heures", 34).move_to(P(0, yr)).align_to(P(GAUCHE, 0), LEFT)
        r2 = self.F(r"4\times", "5", r"=20~\text{m}^3", fs=38, color=VERT_L).move_to(P(0, yr - 0.75)).align_to(P(GAUCHE, 0), LEFT)
        r3a, r3b = self.t("Le piège : multiplier par", 30, ROUGE_L), self.t("6", 30, ROUGE_L)
        self.sur_ligne(r3a, r3b, buff=0.14)
        VGroup(r3a, r3b).move_to(P(0, yr - 1.45)).align_to(P(GAUCHE, 0), LEFT)
        self.ecran_question(
            "03", [gras("Débit : 4 m³ par heure,"), gras("de t = 1"), gras("à t = 6. Quel volume ?")],
            ["24 m³", "4 m³", "20 m³"], 2, ["4 mètres cubes", "1 à t", "6. Quel"],
            self.morceaux(r1, [("1 à 6,", "De 1"), ("6, il", "à 6 :"), ("5 heures", "5 heures")])
            + self.fixes([("4 fois", r2[0]), ("5 font", r2[1]), ("20 mètres", r2[2], "pop")])
            + self.fixes([("Le piège", r3a), ("6.", r3b)]),
            figure=self.fig_q1, croix=[("Le piège", 0)])
        self.ecran_tranches()
        self.ecran_integrale()
        self.ecran_question(
            "06", [gras("Une vitesse (en m par s)"), gras("en fonction du temps (en s)."), gras("L'aire sous la courbe est…")],
            [self.t(s, 24) for s in ("une accélération", "une distance", "une vitesse")], 1, ["une vitesse", "en fonction du temps", "L'aire sous"],
            [("Des mètres par seconde", self.t("m par s  ×  s  =  m", 36)),
             ("L'aire sous la vitesse", Text("Aire sous la vitesse = distance parcourue", font_size=30, color=VERT_L, weight=BOLD))],
            figure=self.fig_q2)
        self.ecran_accumule()
        self.ecran_question(
            "09", [gras("Le volume exact reçu"), gras("en 6 heures vaut…")],
            # les cartes : « F(0) » se pose quand la voix dit « grand F de 0 » (un seul groupe de mots)
            [self.dits(["grand F de 0", "moins grand F de 6"], self.F("F(0)", "-F(6)", fs=34)),
             self.dits(["grand F de 6", "plus grand F de 0"], self.F("F(6)", "+F(0)", fs=34)),
             self.dits(["grand F de 6", "moins grand F de 0"], self.F("F(6)", "-F(0)", fs=34))],
            2, ["Le volume exact", "6 heures"],
            [("la valeur à l'arrivée", Text("L'arrivée moins le départ.", font_size=36, color=VERT_L, weight=BOLD))],
            figure=self.fig_q3)
        self.ecran_calcul()
        self.ecran_appris([
            ("L'intégrale d'une", "L'intégrale d'une fonction continue et positive :\nl'aire sous sa courbe."),
            ("On l'approche", "On l'approche par des tranches\nde plus en plus fines."),
            ("Et l'aire qui", "L'aire qui s'accumule a pour dérivée la fonction :\nune primitive donne la valeur exacte.")], cle="11-finale")
        self.ecran_suite()
        self.ecran_fin_lycee("13-abonne")
