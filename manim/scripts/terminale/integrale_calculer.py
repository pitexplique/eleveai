# integrale_calculer.py
# EleveAI — Maths Tle spé — « Primitives et intégrales », épisode 3 (16:9), ceinture VERTE.
# « Calculer une intégrale, et une valeur moyenne » — Lina, technicienne en énergies renouvelables.
# Micros du coach : integrale_calculer, integrale_valeur_moyenne (notion primitive_integrale).
# Style lycée « carnet d'ingénieur » : socle lycee_commun.py. Voix (validée par Frédéric le 06/12) :
# manim/voix/terminale-integrale-calculer.json.
# ⛔⛔ Les maths sont en VRAI LaTeX (`self.F` = MathTex) : une sous-partie par morceau dit, montrée à son mot.
#   L'audit de synchro ne lit pas MathTex : le calage se vérifie sur les images.
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, le toit solaire ;
#   · 01-situation : Lina ; P(t) = 3t − 0,25t² sur 12 h, sommet 9 kW à 6 h ; l'énergie = l'aire ;
#   · 02-methode   : trois gestes : une primitive F, les crochets, F(b) − F(a) ;
#   · 03-exemple   : ∫ de 1 à 3 de 2x dx = [x²] = 9 − 1 = 8 ;
#   · 04/04b       : ∫ de 0 à 2 de 3x² dx = 8 (C) ;
#   · 05-lina      : [1,5t² − t³/12] de 0 à 12 = 216 − 144 = 72 kWh ;
#   · 06-piege     : [x² − 4x] de 1 à 3 = (9 − 12) − (1 − 4) = 0 — ⭐ LE MARGOUILLAT COURT ICI, sur « − (1 − 4) » ;
#   · 07/07b       : ∫ de 1 à 2 de 2x dx = 3 (A) ;
#   · 08-moyenne   : valeur moyenne : 72 ÷ 12 = 6 kW, le rectangle de même aire ;
#   · 09/09b       : intégrale 20 sur [0 ; 4] : moyenne 5 (B) ;
#   · 10-finale    : ce que tu as appris ; 11-suite : l'épisode 4 ; 12-abonne : la fin.
#
# Aperçu : bash scripts/ql-equadiff.sh integrale_calculer IntegraleCalculerTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/integrale_calculer.py IntegraleCalculerTerminale -o eleveai-maths-terminale-integrale-calculer --media_dir manim/scripts/terminale/media-integrale-calculer

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("STYLE_LYCEE", "clair")  # série rendue en carnet clair (06/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
p = lambda t: 3 * t - 0.25 * t * t             # noqa: E731  la puissance du toit, en kW
Fp = lambda t: 1.5 * t * t - t ** 3 / 12       # noqa: E731  une primitive de p
assert p(0) == 0 and p(12) == 0 and p(6) == 9
assert all(abs((Fp(t + 1e-6) - Fp(t - 1e-6)) / 2e-6 - p(t)) < 1e-5 for t in (1, 4, 6, 11))
assert 1.5 * 144 == 216 and 1728 / 12 == 144 and Fp(12) == 72 and Fp(0) == 0 and 72 / 12 == 6
assert 3 ** 2 - 1 ** 2 == 8 and 2 ** 3 - 0 == 8 and 3 * 2 ** 2 == 12            # exemple, question 04
assert (9 - 12) - (1 - 4) == 0 and 2 ** 2 - 1 ** 2 == 3 and 20 / 4 == 5         # piège, questions 07 et 09


def bornes(part):
    r"""Les glyphes d'une sous-partie `\int_a^b` ou `\Big]_a^b` (bornes d'un ou plusieurs glyphes)
    → (grand signe, borne du bas, borne du haut)."""
    signe = max(part, key=lambda g: g.height)
    reste = [g for g in part if g is not signe]
    ym = (min(g.get_center()[1] for g in reste) + max(g.get_center()[1] for g in reste)) / 2
    return signe, VGroup(*[g for g in reste if g.get_center()[1] < ym]), VGroup(*[g for g in reste if g.get_center()[1] >= ym])


def toit_solaire(s=1.0):
    """Le gymnase, son toit en pente couvert de panneaux, et le soleil. Origine : le coin bas gauche du mur."""
    mur = Polygon(P(0, 0), P(3.4, 0), P(3.4, 1.1), P(0, 1.9), fill_color=FOND_CARTE_L, fill_opacity=1, stroke_color=ENCRE, stroke_width=3)
    porte = Rectangle(width=0.5, height=0.75, stroke_color=ENCRE, stroke_width=2).move_to(P(2.6, 0.375))
    sol = Line(P(-0.5, 0), P(3.9, 0), color=ENCRE, stroke_width=4)
    panneaux = VGroup()
    for k in range(5):
        x0, x1 = 0.15 + 0.64 * k, 0.15 + 0.64 * k + 0.56
        y = lambda x: 1.9 - 0.8 * x / 3.4      # noqa: E731
        panneaux.add(Polygon(P(x0, y(x0) + 0.06), P(x1, y(x1) + 0.06), P(x1, y(x1) + 0.3), P(x0, y(x0) + 0.3),
                             fill_color=EAU, fill_opacity=0.85, stroke_color=ENCRE, stroke_width=2))
    soleil = VGroup(Circle(radius=0.32, fill_color=ACCENT, fill_opacity=1, stroke_width=0).move_to(P(3.6, 2.9)),
                    *[Line(P(3.6, 2.9) + 0.45 * np.array([np.cos(a), np.sin(a), 0]), P(3.6, 2.9) + 0.65 * np.array([np.cos(a), np.sin(a), 0]),
                           color=ACCENT, stroke_width=4) for a in np.linspace(0, 2 * np.pi, 8, endpoint=False)])
    return VGroup(sol, mur, porte, panneaux, soleil).scale(s, about_point=ORIGIN)


class IntegraleCalculerTerminale(LyceeBase):
    fichier_marques = "integrale_calculer_marques.json"
    nom_voix = "terminale-integrale-calculer"
    ceinture = "verte"
    titre = "Calculer une intégrale"
    identite = "Primitives et intégrales · épisode 3 · Maths Tle spé"
    metier = "Lina, technicienne en énergies renouvelables"

    def gauche(self, mob, y, x=GAUCHE):
        return mob.move_to(P(0, y)).align_to(P(x, 0), LEFT)

    def aire(self, g, a, b, fn=p, color=ACCENT, op=0.22, n=80):
        pts = [g.G(a, 0)] + [g.G(x, fn(x)) for x in np.linspace(a, b, n)] + [g.G(b, 0)]
        return Polygon(*pts, fill_color=color, fill_opacity=op, stroke_width=0)

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        g = toit_solaire(0.7).shift(P(-6.1, -1.3))
        self.play(FadeIn(g, shift=UP * 0.1), run_time=0.5)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def repere_puissance(self, bg=(-5.8, -2.35), hd=(1.2, 2.7), fs=22, noms=True):
        g = Graphe((0, 13.2), (0, 10.6), bg, hd)
        ax = g.axes(sw=3, color=ENCRE)
        grad = VGroup(*[g.graduation(x, str(x), fs=fs, color=GRIS_L) for x in (6, 12)])
        for y in (3, 6, 9):
            tr = Line(g.G(0, y) + LEFT * 0.08, g.G(0, y) + RIGHT * 0.08, stroke_width=2, color=GRIS_L)
            grad.add(tr, Text(str(y), font_size=fs, color=GRIS_L).next_to(tr, LEFT, buff=0.08))
        deco = VGroup(ax, grad)
        if noms:
            deco.add(Text("temps t (en heures)", font_size=20, color=GRIS_L).next_to(g.G(13.2, 0), DOWN, buff=0.6).align_to(g.G(13.2, 0), RIGHT),
                     Text("puissance (en kW)", font_size=20, color=GRIS_L).next_to(g.G(0, 10.6), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT))
        return g, self.sans_audit(deco)

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        lina = personne(PEAUX[2 % len(PEAUX)], "#3b2412", ACCENT, longs=True, s=0.8)
        nom = VGroup(Text("Lina", font_size=36, color=ENCRE, weight=BOLD), self.t("énergies renouvelables", 26, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = self.col(VGroup(lina, nom).arrange(RIGHT, buff=0.3), 1.85)
        self.montrer(("Voici", bloc))
        g, deco = self.repere_puissance()
        self.au_mot("Elle suit")
        self.play(Create(deco[0]), FadeIn(deco[1:]), run_time=0.9)
        duree = self.col(self.t("Journée : 12 heures", 30), 0.6)
        self.montrer(*self.morceaux(duree, [("Du lever", "Journée :"), ("12 heures", "12 heures")]))
        pt = self.col(self.F("P(t)=", r"3\,t", r"-0{,}25\,t^2", fs=38), -0.2)
        self.montrer(("P de t égale", pt[0]), ("3 t moins", pt[1]), ("0,25 t au carré", pt[2]))
        c = g.courbe(p, 0, 12, ENCRE, 5)
        self.au_mot("en kilowatts")
        self.play(Create(c), run_time=self.jusqua("9 kilowatts", mini=0.6))
        ps = Dot(g.G(6, 9), radius=0.09, color=ACCENT)
        es = self.t("9 kW", 28, ACCENT_FONCE).next_to(ps, UP, buff=0.15)
        self.montrer(("9 kilowatts", VGroup(ps, es), "pop"))
        t6 = DashedLine(g.G(6, 9), g.G(6, 0), color=ACCENT, stroke_width=3)
        self.montrer(("au bout de 6", t6, "trace"))
        a = self.aire(g, 0, 12)
        q = VGroup(Text("Énergie de la journée", font_size=32, color=ACCENT_FONCE, weight=BOLD),
                   Text("= aire sous la courbe", font_size=32, color=ACCENT_FONCE, weight=BOLD),
                   self.t("(en kilowattheures, kWh)", 26, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        q.move_to(P(0, -1.35)).align_to(P(XL, 0), LEFT)
        self.montrer(("L'énergie de la journée", q[0]))
        self.au_mot("c'est l'aire")
        self.play(FadeIn(a), FadeIn(q[1], shift=RIGHT * 0.15), run_time=0.5)
        self.bring_to_front(c, ps)
        self.montrer(("en kilowattheures", q[2]))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_methode(self):
        self.nouvel_ecran("02-methode")
        self.titre_ecran("Calculer une intégrale : trois gestes", "Pour calculer")
        big = self.F(r"\int_a^b f(x)\,\mathrm{d}x", r"=\Big[F(x)\Big]_a^b", "=F(b)", "-F(a)", fs=50)
        if big.width > 10.6:
            big.scale_to_fit_width(10.6)
        big.move_to(P(-0.4, 1.45))
        self.montrer(("trois gestes", big[0]))

        def geste(k, mobs, y):
            pa = self.pastille_num(k, ACCENT_FONCE)
            self.sur_ligne(*mobs, buff=0.25)
            corps = VGroup(*mobs)
            corps.next_to(pa, RIGHT, buff=0.3)
            VGroup(pa, corps).move_to(P(0, y)).align_to(P(-5.2, 0), LEFT)
            return pa

        t1, f1 = self.t("on trouve une primitive", 34), self.F("F", fs=40, color=ACCENT_FONCE)
        p1 = geste(1, [t1, f1], 0.1)
        self.montrer(("Un :", p1, "pop"), ("on trouve", t1), ("grand F. Deux", f1, "pop"))
        t2 = self.t("on l'écrit entre crochets, avec les bornes", 34)
        p2 = geste(2, [t2], -0.75)
        self.montrer(("Deux :", p2, "pop"), ("on l'écrit", t2), ("avec les bornes", big[1]))
        t3 = self.t("on calcule", 34)
        p3 = geste(3, [t3], -1.6)
        self.montrer(("Trois :", p3, "pop"), ("on calcule", t3), ("grand F de b", big[2]), ("grand F de a", big[3]))
        fin = Text("L'arrivée moins le départ.", font_size=38, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, -2.65))
        self.montrer(("L'arrivée", fin))
        self.encadrer(VGroup(big[2], big[3]), ACCENT)
        self.attendre_voix(marge=0.8)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_exemple(self):
        self.nouvel_ecran("03-exemple")
        self.titre_ecran("Un exemple", "Un exemple")
        x = -6.0
        g = Graphe((0, 3.7), (0, 7.4), (2.5, -2.5), (6.2, 1.9))
        deco = self.sans_audit(VGroup(g.axes(sw=3, color=ENCRE), g.graduation(1, "1", fs=22, color=GRIS_L), g.graduation(3, "3", fs=22, color=GRIS_L)))
        d = g.droite(2, 0, 0, 0, 3.5, ENCRE, 5)
        nomd = self.F("y=2x", fs=28).next_to(g.G(3.5, 7), LEFT, buff=0.25)
        a = self.aire(g, 1, 3, fn=lambda u: 2 * u, n=2)
        self.play(Create(deco[0]), run_time=0.4)
        l1 = self.gauche(self.F(r"\int_1^3", "2x", r"\,\mathrm{d}x", fs=50), 1.55, x)
        s, b1, b3 = bornes(l1[0])
        self.montrer(("l'intégrale de 1", s, "ecrit"), ("1 à 3", VGroup(b1, deco[1]), "pop"), ("3 de 2", VGroup(b3, deco[2]), "pop"),
                     ("2 x d x", VGroup(l1[1], d, nomd)), ("d x. Une", l1[2]))
        self.play(FadeIn(a), run_time=0.3)
        self.bring_to_front(d)
        t2, m2 = self.t("Une primitive :", 34), self.F("x^2", fs=46, color=ACCENT_FONCE)
        self.sur_ligne(t2, m2, buff=0.3)
        self.gauche(VGroup(t2, m2), 0.25, x)
        self.montrer(("Une primitive de 2 x", t2), ("x au carré. Entre", m2, "pop"))
        l3 = self.gauche(self.F(r"\Big[x^2\Big]_1^3", "=3^2", "-1^2", fs=50), -0.95, x)
        self.montrer(("Entre crochets", l3[0]), ("3 au carré", l3[1]), ("1 au carré", l3[2]))
        l4 = self.F("=9", "-1", r"\ \ =8", fs=50)
        l4.move_to(P(0, -2.2)).shift(RIGHT * (l3[1].get_left()[0] - l4[0].get_left()[0]))
        l4[2].set_color(VERT_L)
        self.montrer(("9 moins", l4[0]), ("1. L'intégrale", l4[1]), ("vaut 8", l4[2], "pop"))
        self.encadrer(l4[2], VERT_L)
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_lina(self):
        self.nouvel_ecran("05-lina")
        self.titre_ecran("L'énergie du toit", "Revenons", fs=40)
        x = -6.0
        g, deco = self.repere_puissance((2.7, -0.75), (6.3, 1.95), fs=20, noms=False)
        c, a = g.courbe(p, 0, 12, ENCRE, 4), self.aire(g, 0, 12)
        self.play(FadeIn(deco), FadeIn(a), Create(c), run_time=0.6)
        l0 = self.gauche(self.F("P(t)=", r"3\,t", r"-0{,}25\,t^2", fs=40), 1.75, x)
        self.montrer(("Une primitive de 3 t", VGroup(l0[0], l0[1])), ("0,25 t au carré", l0[2]))
        l1 = self.gauche(self.F("F(t)=", r"1{,}5\,t^2", "-", r"\frac{t^3}{12}", fs=40, color=ACCENT_FONCE), 0.65, x)
        n1, d1 = frac_parts(l1[3])
        self.montrer(("1,5 t au carré", VGroup(l1[0], l1[1])), ("t au cube", VGroup(l1[2], n1)), ("sur 12. En", d1))
        l2 = self.gauche(self.F("F(12)=", r"1{,}5\times", "144", "-", r"\frac{1728}{12}", fs=40), -0.55, x)
        n2, d2 = frac_parts(l2[4])
        self.montrer(("En 12", l2[0]), ("1,5 fois", l2[1]), ("144, moins", l2[2]), ("1728 sur", VGroup(l2[3], n2)), ("sur 12. Soit", d2))
        l3 = self.F("=216", "-144", r"\ \ =72", fs=40)
        l3.move_to(P(0, -1.8)).shift(RIGHT * (l2[0].get_right()[0] - 0.42 - l3[0].get_left()[0]))
        l3[2].set_color(VERT_L)
        self.montrer(("Soit 216", l3[0]), ("144 : 72", l3[1]), ("72. En", l3[2], "pop"))
        l4 = self.F("F(0)=", "0", fs=40).next_to(l3, RIGHT, buff=0.9)
        self.montrer(("En 0", l4[0]), ("on trouve 0", l4[1]))
        fin = self.gauche(Text("Le toit a produit 72 kilowattheures.", font_size=34, color=ACCENT_FONCE, weight=BOLD), -2.7, x)
        self.montrer(*self.morceaux(fin, [("Le toit a produit", "Le toit a produit"), ("72 kilowattheures", "72 kilowattheures.")], weight=BOLD))
        e = Text("72 kWh", font_size=26, color=ACCENT_FONCE, weight=BOLD).move_to(g.G(6, 3.4))
        self.play(FadeIn(self.sans_audit(e), scale=1.3), run_time=0.3)
        self.encadrer(l3[2], VERT_L)
        self.attendre_voix(marge=0.9)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def ecran_piege(self):
        self.nouvel_ecran("06-piege")
        self.titre_ecran("Le piège : la borne du bas", "Le piège")
        x = -6.0
        f = lambda u: 2 * u - 4                    # noqa: E731
        g = Graphe((0, 3.7), (-3.2, 3.2), (2.9, -2.3), (6.3, 1.7))
        deco = self.sans_audit(VGroup(g.axes(sw=3, color=ENCRE), *[g.graduation(k, str(k), fs=22, color=GRIS_L, bas=(k != 1)) for k in (1, 3)]))
        d = g.droite(2, 2, 0, 0.5, 3.5, ENCRE, 5)
        dessous = Polygon(g.G(1, 0), g.G(2, 0), g.G(1, -2), fill_color=EAU, fill_opacity=0.35, stroke_width=0)
        dessus = Polygon(g.G(2, 0), g.G(3, 0), g.G(3, 2), fill_color=ACCENT, fill_opacity=0.35, stroke_width=0)
        l1 = self.gauche(self.F(r"\int_1^3", "(2x-4)", r"\,\mathrm{d}x", fs=46), 1.85, x)
        s, b1, b3 = bornes(l1[0])
        self.au_mot("Calculons")
        self.play(Create(deco[0]), FadeIn(deco[1:]), run_time=0.4)
        self.montrer(("l'intégrale de 1", s, "ecrit"), ("1 à 3", b1, "pop"), ("3 de 2", b3, "pop"), ("2 x moins 4", VGroup(l1[1], l1[2], d)))
        l2 = self.gauche(self.F(r"=\Big[", "x^2", "-4x", r"\Big]_1^3", fs=46), 0.5, x)
        self.montrer(("Une primitive", VGroup(l2[0], l2[3])), ("x au carré moins", l2[1]), ("4 x. En", l2[2]))
        l3 = self.gauche(self.F("=(9", "-12)", "-", "(1", "-4)", fs=46), -0.65, x)
        VGroup(l3[2], l3[3][0], l3[4][-1]).set_color(ACCENT_FONCE)
        self.montrer(("9 moins 12", l3[0]), ("12. En", l3[1]), ("1 moins 4", l3[3]), ("4. On", l3[4]))
        par = VGroup(l3[2], l3[3], l3[4])
        self.au_mot("On soustrait toute")
        self.play(FadeIn(l3[2], scale=1.6), run_time=0.3)
        self.margo_court(par.get_right() + UP * 0.75 + RIGHT * 0.75, run_time=1.0)      # ⭐ l'instant clé
        l4 = self.gauche(self.F("=-3", "-", "(-3)", r"\ \ =0", fs=46), -1.65, x)
        VGroup(l4[1]).set_color(ACCENT_FONCE)
        l4[3].set_color(VERT_L)
        self.montrer(("moins 3, moins", l4[0]), (("moins 3", 2), VGroup(l4[1], l4[2])))
        self.montrer(("Résultat", l4[3], "pop"))
        self.encadrer(l4[3], VERT_L)
        n1 = self.gauche(self.t("Sous l'axe, l'aire compte en négatif.", 30), -2.65, x)
        self.au_mot("Sous l'axe")
        self.play(FadeIn(n1, shift=RIGHT * 0.15), FadeIn(dessous), run_time=0.4)
        self.margo_rentre(run_time=0.8)
        self.au_mot("elle compense")
        self.play(FadeIn(dessus), run_time=0.4)
        self.bring_to_front(d)
        self.play(Indicate(dessous, color=EAU, scale_factor=1.08), Indicate(dessus, color=ACCENT, scale_factor=1.08), run_time=0.7)
        self.attendre_voix(marge=0.8)

    # ── 08 ─────────────────────────────────────────────────────────────────
    def ecran_moyenne(self):
        self.nouvel_ecran("08-moyenne")
        g, deco = self.repere_puissance()
        c, a = g.courbe(p, 0, 12, ENCRE, 5), self.aire(g, 0, 12)
        self.add(deco, a, c)
        tit = self.col(Text("La valeur moyenne", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.au_mot("Dernière idée")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), run_time=0.4)
        num, den = self.F(r"\int_a^b f(x)\,\mathrm{d}x", fs=32), self.F("b-a", fs=32)
        barre = Line(LEFT, RIGHT, color=ENCRE, stroke_width=3).scale_to_fit_width(num.width + 0.2)
        fr = VGroup(num, barre, den).arrange(DOWN, buff=0.14)
        m = self.F("m=", fs=32)
        m.next_to(barre, LEFT, buff=0.2)
        self.col(VGroup(m, fr), 0.9)
        self.montrer(("On divise l'intégrale", VGroup(m, num)), ("par la longueur", barre, "trace"), ("b moins a", den))
        ml = self.F("m=", r"\frac{72}{12}", r"=6~\text{kW}", fs=40)
        ml[2].set_color(VERT_L)
        self.col(ml, -1.15)
        n72, d12 = frac_parts(ml[1])
        self.montrer(("72 divisé", VGroup(ml[0], n72)), ("par 12", d12), ("soit 6", ml[2], "pop"))
        rect = Polygon(g.G(0, 0), g.G(12, 0), g.G(12, 6), g.G(0, 6), fill_color=EAU, fill_opacity=0.25, stroke_color=EAU, stroke_width=4)
        self.au_mot("C'est la hauteur")
        self.play(Create(rect), run_time=0.8)
        self.bring_to_front(c)
        self.au_mot("la même aire")
        self.play(Indicate(a, color=ACCENT, scale_factor=1.04), Indicate(rect, color=EAU, scale_factor=1.04), run_time=0.8)
        f1 = self.t("Comme 6 kW sans arrêt", 26)
        f2 = self.t("pendant 12 heures.", 26)
        VGroup(f1, f2).arrange(DOWN, aligned_edge=LEFT, buff=0.1).move_to(P(0, -2.35)).align_to(P(XL, 0), LEFT)
        self.montrer(*self.morceaux(f1, [("Comme si", "Comme"), (("6 kilowatts", 2), "6 kW sans arrêt")]),
                     *self.morceaux(f2, [("pendant", "pendant"), (("12 heures", 1), "12 heures.")]))
        self.attendre_voix(marge=0.9)

    # ── 11 ─────────────────────────────────────────────────────────────────
    def ecran_suite(self):
        self.nouvel_ecran("11-suite")
        d = VGroup(Text("Épisode 4", font_size=36, color=GRIS_L, weight=BOLD), Text("Linéarité, relation de Chasles", font_size=46, color=ENCRE, weight=BOLD),
                   Text("et positivité", font_size=42, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, buff=0.3).move_to(P(0, 0.3))
        self.montrer(*self.morceaux(d[0], [("Dans l'épisode", "Épisode"), ("4 : linéarité", "4")], color=GRIS_L, weight=BOLD),
                     *self.morceaux(d[1], [("linéarité", "Linéarité,"), ("relation de Chasles", "relation de Chasles")], weight=BOLD),
                     ("et positivité", d[2]))
        self.attendre_voix(marge=0.8)

    # ── les figures des questions ──────────────────────────────────────────
    def rappel(self, *parts, fs=34):
        """Un rappel déjà vu, dans un cadre en haut à gauche ; renvoie le bas du cadre."""
        m = self.F(*parts, fs=fs)
        tit = Text("Rappel", font_size=26, color=GRIS_L, weight=BOLD)
        m.scale_to_fit_width(min(m.width, 6.9))
        corps = VGroup(tit, m).arrange(DOWN, buff=0.2)
        cadre = RoundedRectangle(width=max(4.6, corps.width + 0.6), height=corps.height + 0.5, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        g = VGroup(cadre, corps).move_to(P(0, 2.9 - cadre.height / 2)).align_to(P(GAUCHE + 0.3, 0), LEFT)
        self.play(FadeIn(g), run_time=0.4)
        return cadre.get_bottom()[1]

    def q_integrale(self, a, b, corps, extraits):
        """La ligne de question « ∫ de a à b de … dx », dite en cinq fois."""
        m = self.F(rf"\int_{a}^{b}", corps, r"\,\mathrm{d}x", fs=50)
        s, ba, bb = bornes(m[0])
        return self.dits(extraits, [s, ba, bb, m[1], m[2]])

    def construct(self):
        rouge = lambda s: Text(s, font_size=30, color=ROUGE_L)                   # noqa: E731
        gras = lambda s, fs=30: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        rap = lambda: self.rappel(r"\int_a^b f(x)\,\mathrm{d}x=\Big[F(x)\Big]_a^b=F(b)-F(a)")  # noqa: E731
        self.question_garde = ["Combien d'énergie un toit solaire", "produit-il en une journée ?"]
        self.ecran_garde("calculer une intégrale", ["Combien d'énergie", "produit-il"], figure=self.fig_garde)
        self.ecran_situation()
        self.ecran_methode()
        self.ecran_exemple()

        # 04 : l'intégrale de 0 à 2 de 3x²
        a1t, a1m = self.t("Une primitive :", 32), self.F("x^3", fs=42, color=ACCENT_FONCE)
        self.sur_ligne(a1t, a1m, buff=0.3)
        self.gauche(VGroup(a1t, a1m), -0.45)
        a2 = self.gauche(self.F(r"\Big[x^3\Big]_0^2", "=2^3", "-0", "=8", fs=44), -1.55)
        a2[3].set_color(VERT_L)
        a3 = self.gauche(rouge("A : aucune primitive n'a été cherchée."), -2.65)
        self.ecran_question(
            "04", [self.q_integrale(0, 2, "3x^2", ["L'intégrale de 0", "0 à 2", "2 de 3", "3 x au carré", "d x vaut"])],
            [self.F("12", fs=36), self.F("6", fs=36), self.F("8", fs=36)], 2, [None],
            self.fixes([("Une primitive", a1t), ("x au cube. 2", a1m, "pop"), ("2 au cube", VGroup(a2[0], a2[1])), ("moins 0", a2[2]),
                        ("cela fait 8", a2[3], "pop"), ("La réponse A", a3)]),
            figure=rap, croix=[("La réponse A", 0)])
        self.ecran_lina()
        self.ecran_piege()

        # 07 : l'intégrale de 1 à 2 de 2x
        b1 = self.gauche(self.F(r"\Big[x^2\Big]_1^2", "=4", "-1", "=3", fs=44), -0.6)
        b1[3].set_color(VERT_L)
        b2 = self.gauche(rouge("B : la borne du bas est oubliée."), -1.7)
        b3 = self.gauche(rouge("C : on ajoute au lieu de soustraire."), -2.35)
        self.ecran_question(
            "07", [self.q_integrale(1, 2, "2x", ["L'intégrale de 1", "1 à 2", "2 de 2", "2 x d x", "d x vaut"])],
            [self.F("3", fs=36), self.F("4", fs=36), self.F("5", fs=36)], 0, [None],
            self.fixes([("Le crochet", b1[0]), ("4 moins", b1[1]), ("1, donc", b1[2]), ("donc 3", b1[3], "pop"),
                        ("La réponse B", b2), ("La réponse C", b3)]),
            figure=rap, croix=[("La réponse B", 1), ("La réponse C", 2)])
        self.ecran_moyenne()

        # 09 : la valeur moyenne
        q1, q2, q3, q4 = gras("Sur", 32), self.F(r"[0\,;", "4]", fs=36), gras("l'intégrale de f vaut", 32), self.F("20", fs=36)
        self.sur_ligne(q1, (q2, q2[0][1]), buff=0.2)
        self.sur_ligne(q3, q4, buff=0.2)
        ligne1 = self.dits(["Sur l'intervalle", "de 0", "0 à 4"], [q1, q2[0], q2[1]])
        ligne1b = self.dits(["l'intégrale de f", "vaut 20"], [q3, q4])
        c1 = self.gauche(self.t("On divise par la longueur de l'intervalle :", 30), -0.5)
        c2 = self.gauche(self.F(r"\frac{20}{4}", "=5", fs=46), -1.5)
        c2[1].set_color(VERT_L)
        n20, d4 = frac_parts(c2[0])
        c3 = self.gauche(rouge("A : on multiplie au lieu de diviser."), -2.6)
        self.ecran_question(
            "09", [ligne1, ligne1b, gras("Valeur moyenne de f ?", 32)], [self.F("80", fs=36), self.F("5", fs=36), self.F("20", fs=36)], 1, [None, None, "La valeur moyenne"],
            self.fixes([("On divise", c1), ("20 divisé", n20), ("par 4", d4), ("cela fait 5", c2[1], "pop"), ("La réponse A", c3)]),
            figure=lambda: self.rappel(r"m=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x"), croix=[("La réponse A", 0)])
        self.ecran_appris([
            ("Une intégrale se calcule", "Une intégrale se calcule avec une primitive :\nl'arrivée moins le départ."),
            ("Attention", "Attention à la parenthèse de la borne du bas."),
            ("Et la valeur moyenne", "La valeur moyenne : l'intégrale divisée\npar la longueur de l'intervalle.")], cle="10-finale")
        self.ecran_suite()
        self.ecran_fin_lycee("12-abonne")
