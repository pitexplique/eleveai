# integrale_regles.py
# EleveAI — Maths Tle spé — « Primitives et intégrales », épisode 4 (16:9), ceinture VERTE.
# « Les règles de calcul de l'intégrale » — Hugo, plombier-chauffagiste (Les maths des métiers).
# Micros du coach : integrale_proprietes, integrale_encadrer (notion primitive_integrale).
# Style lycée « carnet d'ingénieur » : socle lycee_commun.py. Voix (validée par Frédéric le 06/12) :
# manim/voix/terminale-integrale-regles.json.
# ⛔⛔ Les maths sont en VRAI LaTeX (`self.F` = MathTex) : une sous-partie par morceau dit, montrée à son mot.
#   L'audit de synchro ne lit pas MathTex : le calage se vérifie sur les images.
#
# Clé de voix → écran :
#   · 00-garde      : titre, question, la chaudière ;
#   · 01-situation  : Hugo ; le débit, le volume = l'intégrale du débit ; des règles ;
#   · 02-chasles    : 6 L + 9 L = 15 L, les aires bout à bout ; la relation de Chasles ;
#   · 03-lineaire   : 15 + 10 = 25 L ; 2 × 15 = 30 L ; somme et constante ;
#   · 04/04b        : 4 + 6 = 10 (B) ;
#   · 05-sens       : ∫ de b à a = −∫ de a à b ; ∫ de a à a = 0 ;
#   · 06-positivite : f ≥ 0 → ∫ ≥ 0 ; f ≤ g → ∫ f ≤ ∫ g ;
#   · 07/07b        : l'intégrale garde l'ordre (C) ;
#   · 08-encadrer   : 2 × 10 = 20 L, 5 × 10 = 50 L — ⭐ LE MARGOUILLAT COURT ICI, le long du grand rectangle ;
#   · 09-bac        : 1 ≤ exp(x²) ≤ e sur [0 ; 1] → 1 ≤ ∫ ≤ e ≈ 2,72 ;
#   · 10/10b        : sur [1 ; 4], 2 ≤ f ≤ 3 → entre 6 et 9 (A) ;
#   · 11-finale     : ce que tu as appris ; 12-suite : l'épisode 5 ; 13-abonne : la fin.
#
# Aperçu : bash scripts/ql-equadiff.sh integrale_regles IntegraleReglesTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/integrale_regles.py IntegraleReglesTerminale -o eleveai-maths-terminale-integrale-regles --media_dir manim/scripts/terminale/media-integrale-regles

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("STYLE_LYCEE", "clair")  # série rendue en carnet clair (06/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403


# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
def debit(t):
    """Le débit d'eau chaude (L par min) : 6 L de 0 à 2 min, 9 L de 2 à 5 min."""
    return 3 + 0.6 * np.sin(np.pi * t) if t <= 2 else 3 + 0.6 * np.sin(2 * np.pi * (t - 2) / 3)


def _integ(f, a, b, n=20000):
    xs = np.linspace(a, b, n + 1)
    ys = np.array([f(x) for x in xs])
    return float(((ys[:-1] + ys[1:]) / 2).sum() * (b - a) / n)


debit10 = lambda t: 3.5 + 1.2 * np.sin(0.9 * t) + 0.25 * np.sin(2.3 * t)        # noqa: E731  entre 2 et 5
assert abs(_integ(debit, 0, 2) - 6) < 1e-6 and abs(_integ(debit, 2, 5) - 9) < 1e-6
assert 6 + 9 == 15 and 15 + 10 == 25 and 2 * 15 == 30 and 4 + 6 == 10
assert all(2 < debit10(t) < 5 for t in np.linspace(0, 10, 2001)) and 2 * 10 == 20 and 5 * 10 == 50
assert 20 < _integ(debit10, 0, 10) < 50
assert all(1 <= np.exp(x * x) <= np.e + 1e-12 for x in np.linspace(0, 1, 101)) and abs(np.e - 2.72) < 0.005
assert 1 < _integ(lambda x: np.exp(x * x), 0, 1) < np.e
assert 2 * (4 - 1) == 6 and 3 * (4 - 1) == 9
f6 = lambda x: 1.2 + 0.5 * np.sin(1.3 * x)                 # noqa: E731  positivité : f sous g
g6 = lambda x: f6(x) + 0.9 + 0.3 * np.cos(x)               # noqa: E731
f7 = lambda x: 1 + 0.4 * np.sin(2 * x)                     # noqa: E731  question 07
g7 = lambda x: f7(x) + 0.8 + 0.3 * np.cos(2 * x)           # noqa: E731
assert all(0 < f6(x) < g6(x) for x in np.linspace(0, 6, 601)) and all(0 < f7(x) < g7(x) for x in np.linspace(0, 2.4, 241))


def bornes(part):
    r"""Les glyphes d'une sous-partie `\int_a^b` → (grand signe, borne du bas, borne du haut)."""
    signe = max(part, key=lambda g: g.height)
    reste = [g for g in part if g is not signe]
    ym = (min(g.get_center()[1] for g in reste) + max(g.get_center()[1] for g in reste)) / 2
    return signe, VGroup(*[g for g in reste if g.get_center()[1] < ym]), VGroup(*[g for g in reste if g.get_center()[1] >= ym])


def chaudiere(s=1.0):
    """La chaudière murale, son tuyau et le robinet qui coule. Origine : le bas gauche de la chaudière."""
    corps = RoundedRectangle(width=1.5, height=2.1, corner_radius=0.12, fill_color=FOND_CARTE_L, fill_opacity=1, stroke_color=ENCRE, stroke_width=3).move_to(P(0.75, 1.75))
    cadran = Circle(radius=0.3, stroke_color=ENCRE, stroke_width=3).move_to(P(0.75, 2.2))
    aiguille = Line(P(0.75, 2.2), P(0.93, 2.36), color=ACCENT, stroke_width=4)
    flamme = Polygon(P(0.55, 1.0), P(0.75, 1.5), P(0.95, 1.0), fill_color=ACCENT, fill_opacity=1, stroke_width=0)
    tuyau = VGroup(Line(P(1.1, 0.7), P(1.1, 0.25), color=ENCRE, stroke_width=6), Line(P(1.1, 0.25), P(2.7, 0.25), color=ENCRE, stroke_width=6),
                   Line(P(2.7, 0.25), P(2.7, 0.0), color=ENCRE, stroke_width=6), Line(P(2.45, 0.42), P(2.95, 0.42), color=ACCENT, stroke_width=6))
    gouttes = VGroup(*[Circle(radius=0.06, fill_color=EAU, fill_opacity=1, stroke_width=0).move_to(P(2.7, -0.2 - 0.25 * k)) for k in range(3)])
    return VGroup(corps, cadran, aiguille, flamme, tuyau, gouttes).scale(s, about_point=ORIGIN)


def cuve(litres, color, etiquette):
    """Une cuve graduée remplie de `litres` (30 L = pleine), son nom dessous."""
    larg, haut = 0.95, 1.2
    eau = Rectangle(width=larg, height=haut * litres / 30, fill_color=color, fill_opacity=0.6, stroke_width=0).move_to(P(0, haut * litres / 60))
    bord = VGroup(Line(P(-larg / 2, haut), P(-larg / 2, 0), color=ENCRE, stroke_width=3), Line(P(-larg / 2, 0), P(larg / 2, 0), color=ENCRE, stroke_width=3),
                  Line(P(larg / 2, 0), P(larg / 2, haut), color=ENCRE, stroke_width=3))
    nom = Text(etiquette, font_size=20, color=GRIS_L).next_to(bord, DOWN, buff=0.1)
    return VGroup(bord, nom), eau


class IntegraleReglesTerminale(LyceeBase):
    fichier_marques = "integrale_regles_marques.json"
    nom_voix = "terminale-integrale-regles"
    ceinture = "verte"
    titre = "Les règles de calcul de l'intégrale"
    identite = "Primitives et intégrales · épisode 4 · Maths Tle spé"
    metier = "Hugo, plombier-chauffagiste"

    def gauche(self, mob, y, x=GAUCHE):
        return mob.move_to(P(0, y)).align_to(P(x, 0), LEFT)

    def aire(self, g, a, b, fn, color=ACCENT, op=0.25, n=80, bas=None):
        haut = [g.G(x, fn(x)) for x in np.linspace(a, b, n)]
        sol = [g.G(b, 0), g.G(a, 0)] if bas is None else [g.G(x, bas(x)) for x in np.linspace(b, a, n)]
        return Polygon(*haut, *sol, fill_color=color, fill_opacity=op, stroke_width=0)

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        g = chaudiere(0.8).shift(P(-6.3, -1.15))
        self.play(FadeIn(g, shift=UP * 0.1), run_time=0.5)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def repere_debit(self, bg=(-5.8, -2.55), hd=(1.2, 2.7), buff_t=0.42):
        g = Graphe((0, 5.9), (0, 4.6), bg, hd)
        ax = g.axes(sw=3, color=ENCRE)
        noms = VGroup(Text("temps (en min)", font_size=20, color=GRIS_L).next_to(g.G(5.9, 0), DOWN, buff=buff_t).align_to(g.G(5.9, 0), RIGHT),
                      Text("débit (en L par min)", font_size=20, color=GRIS_L).next_to(g.G(0, 4.6), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT))
        return g, ax, self.sans_audit(noms)

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        hugo = personne(PEAUX[1 % len(PEAUX)], "#5b3a1a", ENCRE, s=0.8)
        nom = VGroup(Text("Hugo", font_size=36, color=ENCRE, weight=BOLD), self.t("plombier-chauffagiste", 26, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = self.col(VGroup(hugo, nom).arrange(RIGHT, buff=0.3), 1.85)
        self.montrer(("Voici", bloc))
        g, ax, noms = self.repere_debit()
        self.au_mot("Il règle")
        self.play(Create(ax), run_time=0.7)
        c = g.courbe(debit, 0, 5.5, ENCRE, 5)
        self.au_mot("il mesure le débit")
        self.play(Create(c), FadeIn(noms[0]), run_time=self.jusqua("en litres par minute", mini=0.6))
        self.montrer(("en litres par minute", noms[1]))
        q = VGroup(Text("Volume d'eau", font_size=32, color=ACCENT_FONCE, weight=BOLD),
                   Text("= intégrale du débit", font_size=32, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(q, 0.4)
        a = self.aire(g, 0, 5.5, debit)
        self.montrer(("Le volume d'eau", q[0]))
        self.au_mot("c'est l'intégrale")
        self.play(FadeIn(a), FadeIn(q[1], shift=RIGHT * 0.15), run_time=0.5)
        self.bring_to_front(c)
        r = VGroup(self.t("Il lui faut des règles :", 28), self.t("• pour calculer vite", 28), self.t("• pour encadrer", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        r.move_to(P(0, -1.2)).align_to(P(XL, 0), LEFT)
        self.montrer(("il lui faut des règles", r[0]), ("pour calculer vite", r[1]), ("pour encadrer", r[2]))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_chasles(self):
        self.nouvel_ecran("02-chasles")
        g, ax, noms = self.repere_debit((-5.8, -0.25), (1.2, 2.8), buff_t=0.62)
        c = g.courbe(debit, 0, 5.5, ENCRE, 5)
        self.add(ax, noms, c)
        tit = self.col(Text("La relation de Chasles", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.au_mot("Première règle")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), run_time=0.4)
        gr = {x: self.sans_audit(g.graduation(x, str(x), fs=22, color=GRIS_L)) for x in (2, 5)}
        a1, a2 = self.aire(g, 0, 2, debit, ACCENT, 0.3), self.aire(g, 2, 5, debit, EAU, 0.3)
        e1 = Text("6 L", font_size=30, color=ACCENT_FONCE, weight=BOLD).move_to(g.G(1, 1.4))
        e2 = Text("9 L", font_size=30, color=ENCRE, weight=BOLD).move_to(g.G(3.5, 1.4))
        self.au_mot("De 0 à 2")
        self.play(FadeIn(a1), FadeIn(gr[2]), run_time=0.4)
        self.montrer(("6 litres", e1, "pop"))
        self.au_mot("De 2 à 5")
        self.play(FadeIn(a2), FadeIn(gr[5]), run_time=0.4)
        self.bring_to_front(c)
        self.montrer(("9 litres", e2, "pop"))
        t5 = self.col(self.t("De 0 à 5 min :", 28), 1.2)
        self.montrer(*self.morceaux(t5, [("Donc de 0", "De 0 à"), (("5 minutes", 2), "5 min :")]))
        l = self.col(self.F("6", "+9", r"=15~\text{L}", fs=44), 0.45)
        l[2].set_color(VERT_L)
        self.montrer(("6 plus", l[0]), ("9, soit", l[1]), ("15 litres", l[2], "pop"))
        bout = self.col(Text("Les aires se mettent bout à bout.", font_size=26, color=ACCENT_FONCE, weight=BOLD), -0.45)
        self.montrer(("Les aires", bout))
        f = self.F(r"\int_a^c f(x)\,\mathrm{d}x", r"=\int_a^b f(x)\,\mathrm{d}x", r"+\int_b^c f(x)\,\mathrm{d}x", fs=36).move_to(P(-0.3, -2.2))
        self.montrer(("l'intégrale de a à c", f[0]), ("l'intégrale de a à b", f[1]), ("l'intégrale de b à c", f[2]))
        self.encadrer(f, ACCENT)
        self.attendre_voix(marge=0.8)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_lineaire(self):
        self.nouvel_ecran("03-lineaire")
        self.titre_ecran("Deuxième règle : la linéarité", "Deuxième règle")
        (c1, eau1), (c2, eau2) = cuve(15, ACCENT, "le premier"), cuve(10, EAU, "le second")
        VGroup(c1, eau1).shift(P(-5.3, 1.05))
        VGroup(c2, eau2).shift(P(-3.9, 1.05))
        e1 = Text("15 L", font_size=24, color=ENCRE, weight=BOLD).move_to(eau1).shift(UP * 0.55)
        e2 = Text("10 L", font_size=24, color=ENCRE, weight=BOLD).move_to(eau2).shift(UP * 0.5)
        self.play(FadeIn(c1), FadeIn(eau1), run_time=0.3)
        self.montrer(("un second robinet", c2), ("10 litres", VGroup(eau2, e2), "pop"))
        dur = self.t("pendant 5 minutes", 26, GRIS_L).move_to(P(-4.6, 0.38))
        self.montrer(*self.morceaux(dur, [("pendant les mêmes", "pendant"), ("5 minutes", "5 minutes")], color=GRIS_L))
        la = self.F("15", "+10", r"=25~\text{L}", fs=46).move_to(P(-0.6, 1.6))
        la[2].set_color(VERT_L)
        self.montrer(("15 plus", VGroup(la[0], e1)), ("10, soit", la[1]), ("25 litres", la[2], "pop"))
        fa = self.F(r"\int_a^b \big(f(x)+g(x)\big)\,\mathrm{d}x", r"=\int_a^b f(x)\,\mathrm{d}x+\int_a^b g(x)\,\mathrm{d}x", fs=34)
        fa.scale_to_fit_width(min(fa.width, 8.4)).move_to(P(1.4, 0.3))
        self.montrer(("L'intégrale d'une somme", fa[0]), ("la somme des intégrales", fa[1]))
        sep = Line(P(-6.0, -0.75), P(6.0, -0.75), color=GRIS_L, stroke_width=1.5)
        lb = self.gauche(self.F(r"2\times", r"15~\text{L}", r"=30~\text{L}", fs=42), -1.6, -5.6)
        lb[2].set_color(VERT_L)
        self.au_mot("Et si")
        self.play(Create(sep), run_time=0.3)
        self.montrer(("débite 2 fois", VGroup(lb[0], lb[1])), ("30 litres", lb[2], "pop"))
        fb = self.F(r"\int_a^b k\,f(x)\,\mathrm{d}x", r"=k\int_a^b f(x)\,\mathrm{d}x", fs=40)
        fb.scale_to_fit_width(min(fb.width, 6.0)).move_to(P(2.9, -1.85))
        note = self.gauche(Text("On sort la constante.", font_size=30, color=ACCENT_FONCE, weight=BOLD), -2.6, -5.6)
        self.au_mot("On peut sortir")
        self.play(FadeIn(fb[0], shift=RIGHT * 0.15), FadeIn(note), run_time=0.4)
        self.play(FadeIn(fb[1], shift=RIGHT * 0.15), run_time=0.4)
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_sens(self):
        self.nouvel_ecran("05-sens")
        self.titre_ecran("Attention au sens des bornes", "Attention")
        x = -5.4
        t1 = self.gauche(self.t("On échange les bornes : le signe change.", 32), 2.0, x)
        self.montrer(*self.morceaux(t1, [("Si on les échange", "On échange les bornes :"), ("change de signe", "le signe change.")]))
        l1 = self.gauche(self.F(r"\int_b^a f(x)\,\mathrm{d}x", "=-", r"\int_a^b f(x)\,\mathrm{d}x", fs=50), 0.7, x)
        l1[1].set_color(ACCENT_FONCE)
        self.montrer(("l'intégrale de b à a", l1[0]), ("est l'opposé", l1[1], "pop"), ("l'intégrale de a à b", l1[2]))
        self.insister(l1[1], 1.3)
        l2 = self.gauche(self.F(r"\int_a^a f(x)\,\mathrm{d}x", r"\ =0", fs=50), -1.55, x)
        l2[1].set_color(VERT_L)
        t2 = self.t("aucune largeur", 30, GRIS_L).next_to(l2, RIGHT, buff=0.9)
        self.montrer(("de a à a", l2[0]), ("aucune largeur", t2), ("vaut 0", l2[1], "pop"))
        self.encadrer(l2[1], VERT_L)
        self.attendre_voix(marge=0.8)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def ecran_positivite(self):
        self.nouvel_ecran("06-positivite")
        g = Graphe((0, 6.2), (0, 3.4), (-5.8, -0.7), (1.2, 2.6))
        ax = g.axes(sw=3, color=ENCRE)
        lettres = self.sans_audit(VGroup(*[VGroup(DashedLine(g.G(x, 0), g.G(x, g6(x)), color=GRIS_L, stroke_width=2),
                                                  self.F(n, fs=28, color=GRIS_L).next_to(g.G(x, 0), DOWN, buff=0.12)) for x, n in ((1, "a"), (5, "b"))]))
        cf = g.courbe(f6, 0.3, 5.8, ENCRE, 5)
        nf = self.F("f", fs=30).next_to(g.G(5.8, f6(5.8)), RIGHT, buff=0.1)
        tit = self.col(Text("Positivité et ordre", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.au_mot("Troisième règle")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), Create(ax), run_time=0.5)
        l1 = self.col(self.F(r"f\geqslant 0", r"\ \text{ sur }[a\,;b]", r"\quad (a\leqslant b)", fs=34), 1.25)
        self.au_mot("Si une fonction")
        self.play(Create(cf), FadeIn(nf), FadeIn(l1[0], shift=RIGHT * 0.15), run_time=0.6)
        self.montrer(("entre a et b", VGroup(l1[1], lettres)), ("a plus petit que b", l1[2]))
        af = self.aire(g, 1, 5, f6, ACCENT, 0.3)
        l2 = self.col(self.F(r"\int_a^b f(x)\,\mathrm{d}x", r"\geqslant 0", fs=40), 0.15)
        l2[1].set_color(VERT_L)
        self.au_mot("son intégrale")
        self.play(FadeIn(af), FadeIn(l2[0], shift=RIGHT * 0.15), run_time=0.4)
        self.bring_to_front(cf)
        self.montrer(("intégrale est positive", l2[1], "pop"))
        ordre = Text("L'intégrale garde l'ordre.", font_size=32, color=ACCENT_FONCE, weight=BOLD)
        self.col(ordre, -1.2)
        self.montrer(("l'intégrale garde l'ordre", ordre))
        cg = g.courbe(g6, 0.3, 5.8, EAU, 5)
        ng = self.F("g", fs=30, color=EAU).next_to(g.G(5.8, g6(5.8)), RIGHT, buff=0.1)
        ag = self.aire(g, 1, 5, g6, EAU, 0.2, bas=f6)
        l3 = self.F(r"f\leqslant g\ \text{ sur }[a\,;b]", r"\quad\Longrightarrow\quad", r"\int_a^b f(x)\,\mathrm{d}x", r"\leqslant", r"\int_a^b g(x)\,\mathrm{d}x", fs=40)
        l3.scale_to_fit_width(min(l3.width, 11.6)).move_to(P(0, -2.4))
        self.au_mot("si f est plus petite")
        self.play(Create(cg), FadeIn(ng), FadeIn(l3[0], shift=RIGHT * 0.15), run_time=0.6)
        self.au_mot("l'intégrale de f est")
        self.play(FadeIn(l3[1]), FadeIn(l3[2], shift=RIGHT * 0.15), run_time=0.3)
        self.montrer(("plus petite que celle", l3[3], "pop"))
        self.au_mot("celle de g")
        self.play(FadeIn(ag), FadeIn(l3[4], shift=RIGHT * 0.15), run_time=0.4)
        self.bring_to_front(cf, cg)
        self.attendre_voix(marge=0.8)

    # ── 08 ─────────────────────────────────────────────────────────────────
    def ecran_encadrer(self):
        self.nouvel_ecran("08-encadrer")
        g = Graphe((0, 11.2), (0, 6.2), (-5.8, -0.85), (1.2, 2.6))
        ax = g.axes(sw=3, color=ENCRE)
        noms = self.sans_audit(VGroup(Text("temps (en min)", font_size=20, color=GRIS_L).next_to(g.G(11.2, 0), DOWN, buff=0.62).align_to(g.G(11.2, 0), RIGHT),
                                      Text("débit (en L par min)", font_size=20, color=GRIS_L).next_to(g.G(0, 6.2), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT)))
        c = g.courbe(debit10, 0, 10, ENCRE, 5)
        tit = self.col(Text("Encadrer", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.au_mot("Dernière règle")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), Create(ax), FadeIn(noms), run_time=0.5)
        g10 = self.sans_audit(VGroup(g.graduation(10, "10", fs=22, color=GRIS_L), DashedLine(g.G(10, 0), g.G(10, 5), color=GRIS_L, stroke_width=2)))
        self.au_mot("Pendant 10")
        self.play(FadeIn(g10), Create(c), run_time=self.jusqua("reste entre 2", mini=0.6))

        def niveau(y, color):
            tr = DashedLine(g.G(0, y), g.G(10, y), color=color, stroke_width=3)
            return self.sans_audit(VGroup(tr, Text(str(y), font_size=22, color=color, weight=BOLD).next_to(g.G(0, y), LEFT, buff=0.1)))

        n2, n5 = niveau(2, EAU), niveau(5, ACCENT_FONCE)
        l0 = self.col(self.F(r"2\leqslant", "d(t)", r"\leqslant 5", fs=38), 1.3)
        self.montrer(("reste entre 2", VGroup(l0[0], l0[1], n2)), ("5 litres", VGroup(l0[2], n5)))
        petit = Polygon(g.G(0, 0), g.G(10, 0), g.G(10, 2), g.G(0, 2), fill_color=EAU, fill_opacity=0.3, stroke_color=EAU, stroke_width=3)
        grand = Polygon(g.G(0, 0), g.G(10, 0), g.G(10, 5), g.G(0, 5), fill_color=ACCENT, fill_opacity=0.12, stroke_color=ACCENT, stroke_width=4)
        tp, mp = self.t("Le petit :", 28), self.F(r"2\times 10", r"=20~\text{L}", fs=38)
        self.sur_ligne(tp, mp, buff=0.25)
        self.col(VGroup(tp, mp), 0.5)
        tg, mg = self.t("Le grand :", 28), self.F(r"5\times 10", r"=50~\text{L}", fs=38)
        self.sur_ligne(tg, mg, buff=0.25)
        self.col(VGroup(tg, mg), -0.25)
        self.au_mot("Le petit")
        self.play(FadeIn(petit), FadeIn(tp, shift=RIGHT * 0.15), run_time=0.4)
        self.bring_to_front(c)
        self.montrer(("2 fois", mp[0]), ("20 litres", mp[1], "pop"))
        self.au_mot("Le grand")
        self.play(Create(grand), FadeIn(tg, shift=RIGHT * 0.15), run_time=0.4)
        self.bring_to_front(c)
        self.montrer(("5 fois", mg[0]), ("50 litres", mg[1], "pop"))
        self.au_mot("Sans aucune formule")
        self.margo_court(g.G(8.2, 5) + UP * 0.42, run_time=1.0)                     # ⭐ l'instant clé
        concl = self.col(self.F(r"20\leqslant", "V", r"\leqslant 50", fs=46, color=VERT_L), -1.15)
        self.montrer(("le volume est compris", concl[1]), ("entre 20", VGroup(concl[0], concl[2])))
        self.encadrer(concl, VERT_L)
        regle = self.F(r"\text{Si } m\leqslant f\leqslant M :", r"\quad m(b-a)\leqslant\int_a^b f(x)\,\mathrm{d}x\leqslant M(b-a)", fs=34)
        regle.scale_to_fit_width(min(regle.width, 11.6)).move_to(P(0, -2.5))
        self.play(FadeIn(regle, shift=UP * 0.1), run_time=0.4)
        self.margo_rentre(run_time=0.8)
        self.attendre_voix(marge=0.9)

    # ── 09 ─────────────────────────────────────────────────────────────────
    def ecran_bac(self):
        self.nouvel_ecran("09-bac")
        self.titre_ecran("Au bac : encadrer sans calculer", "Au bac")
        x = -6.0
        g = Graphe((0, 1.35), (0, 3.3), (2.9, -2.4), (6.2, 1.9))
        e = lambda u: float(np.exp(u * u))          # noqa: E731
        deco = self.sans_audit(VGroup(g.axes(sw=3, color=ENCRE), g.graduation(1, "1", fs=22, color=GRIS_L)))
        c = g.courbe(e, 0, 1.05, ENCRE, 5)
        self.play(Create(deco[0]), FadeIn(deco[1]), Create(c), run_time=0.6)
        l1 = self.gauche(self.F(r"\text{Sur }[0\,;1] :", r"\quad 1\leqslant", r"\mathrm{e}^{x^2}", r"\leqslant \mathrm{e}", fs=44), 1.7, x)
        bas = Polygon(g.G(0, 0), g.G(1, 0), g.G(1, 1), g.G(0, 1), fill_color=EAU, fill_opacity=0.3, stroke_color=EAU, stroke_width=3)
        haut = Polygon(g.G(0, 0), g.G(1, 0), g.G(1, np.e), g.G(0, np.e), fill_color=ACCENT, fill_opacity=0.12, stroke_color=ACCENT, stroke_width=4)
        ne = self.F(r"\mathrm{e}", fs=28, color=ACCENT_FONCE).next_to(g.G(0, np.e), LEFT, buff=0.1)
        n1 = self.F("1", fs=28, color=EAU).next_to(g.G(0, 1), LEFT, buff=0.1)
        self.montrer(("0 et 1", l1[0]), ("exponentielle de x au carré reste", l1[2]), ("reste entre 1", VGroup(l1[1], bas, n1)), ("e. L'intervalle", VGroup(l1[3], haut, ne)))
        self.bring_to_front(c)
        l2 = self.gauche(self.t("Longueur de l'intervalle : 1", 32), 0.8, x)
        self.montrer(*self.morceaux(l2, [("L'intervalle a pour", "Longueur de l'intervalle :"), ("longueur 1", "1")]))
        l3 = self.gauche(self.F(r"1\leqslant", r"\int_0^1", r"\mathrm{e}^{x^2}\,\mathrm{d}x", r"\leqslant \mathrm{e}", fs=46), -0.75, x)
        s, b0, b1 = bornes(l3[1])
        self.montrer(("l'intégrale de 0", s, "ecrit"), ("0 à 1", b0, "pop"), ("1 de exponentielle", b1, "pop"),
                     (("exponentielle de x au carré", 2), l3[2]), ("est comprise", l3[0]), ("e, environ", l3[3]))
        ap = self.F(r"\mathrm{e}\approx 2{,}72", fs=40, color=ACCENT_FONCE)
        self.gauche(ap, -2.45, x)
        self.montrer(("environ 2,72", ap, "pop"))
        self.encadrer(l3, VERT_L)
        self.attendre_voix(marge=0.9)

    # ── 12 ─────────────────────────────────────────────────────────────────
    def ecran_suite(self):
        self.nouvel_ecran("12-suite")
        d = VGroup(Text("Épisode 5", font_size=36, color=GRIS_L, weight=BOLD), Text("L'intégration par parties", font_size=48, color=ENCRE, weight=BOLD)).arrange(DOWN, buff=0.3).move_to(P(0, 0.3))
        self.montrer(*self.morceaux(d[0], [("Dans l'épisode", "Épisode"), ("5 : l'intégration", "5")], color=GRIS_L, weight=BOLD),
                     ("l'intégration par parties", d[1]))
        self.attendre_voix(marge=0.8)

    # ── les figures des questions ──────────────────────────────────────────
    def rappel(self, *parts, fs=28):
        """Un rappel déjà vu, dans un cadre en haut à gauche ; renvoie le bas du cadre."""
        m = self.F(*parts, fs=fs)
        tit = Text("Rappel", font_size=26, color=GRIS_L, weight=BOLD)
        corps = VGroup(tit, m).arrange(DOWN, buff=0.2)
        if corps.width > 7.0:
            m.scale_to_fit_width(7.0)
            corps.arrange(DOWN, buff=0.2)
        cadre = RoundedRectangle(width=max(4.6, corps.width + 0.6), height=corps.height + 0.5, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        g = VGroup(cadre, corps).move_to(P(0, 2.9 - cadre.height / 2)).align_to(P(GAUCHE + 0.3, 0), LEFT)
        self.play(FadeIn(g), run_time=0.4)
        return cadre.get_bottom()[1]

    def graphe7(self):
        return Graphe((-0.3, 2.7), (0, 3.4), (-5.6, -0.3), (0.4, 2.9))

    def fig_q7(self):
        g = self.graphe7()
        deco = self.sans_audit(VGroup(g.axes(sw=3, color=ENCRE), g.graduation(2, "2", fs=22, color=GRIS_L),
                                      DashedLine(g.G(2, 0), g.G(2, g7(2)), color=GRIS_L, stroke_width=2)))
        cf, cg = g.courbe(f7, 0, 2.4, ENCRE, 5), g.courbe(g7, 0, 2.4, EAU, 5)
        nf = self.F("f", fs=30).next_to(g.G(2.4, f7(2.4)), RIGHT, buff=0.1)
        ng = self.F("g", fs=30, color=EAU).next_to(g.G(2.4, g7(2.4)), RIGHT, buff=0.1)
        self.play(FadeIn(deco), Create(cf), Create(cg), FadeIn(nf), FadeIn(ng), run_time=0.6)
        return g.G(0, 0)[1] - 0.45

    def q_int(self, a, b, droite, fs=30):
        m = self.F(rf"\int_{a}^{b}", r"f(x)\,\mathrm{d}x", droite, fs=fs)
        s, ba, bb = bornes(m[0])
        return m, [VGroup(s, m[1]), ba, bb, m[2]]

    def construct(self):
        rouge = lambda s: Text(s, font_size=30, color=ROUGE_L)                   # noqa: E731
        gras = lambda s, fs=30: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Peut-on encadrer une intégrale", "sans la calculer ?"]
        self.ecran_garde("les règles de calcul", ["Peut-on encadrer", "sans la calculer"], figure=self.fig_garde)
        self.ecran_situation()
        self.ecran_chasles()
        self.ecran_lineaire()

        # 04 : Chasles, 4 + 6
        m3, p3 = self.q_int(0, 7, r"=\ ?", fs=44)
        l3 = self.dits(["Combien vaut", "de 0 à 7", "à 7 ?"], [p3[0], p3[1], VGroup(p3[2], p3[3])])

        def fig_q4():
            """Le rappel, puis les deux intégrales données, dites une à une (à gauche : la colonne de droite est étroite)."""
            bas = self.rappel(r"\int_a^c f(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x+\int_b^c f(x)\,\mathrm{d}x")
            (m1, p1), (m2, p2) = self.q_int(0, 3, "=4", fs=34), self.q_int(3, 7, "=6", fs=34)
            VGroup(m1, m2).arrange(RIGHT, buff=0.7).move_to(P(0, bas - 0.75)).align_to(P(GAUCHE + 0.3, 0), LEFT)
            ext = ["L'intégrale de f", "0 à 3", "3 vaut", "vaut 4", "f de 3", "3 à 7", "7 vaut", "vaut 6"]
            self.montrer(*[(e, m) for e, m in zip(ext, p1 + p2)])
            return min(m1.get_bottom()[1], m2.get_bottom()[1])

        a1 = self.gauche(self.t("Relation de Chasles : on ajoute.", 32), -1.25)
        a2 = self.gauche(self.F("4", "+6", "=10", fs=50), -2.2)
        a2[2].set_color(VERT_L)
        self.ecran_question(
            "04", [l3], [self.F("2", fs=36), self.F("10", fs=36), self.F("24", fs=36)], 1, [None],
            self.fixes([("Par la relation", a1), ("4 plus", a2[0]), ("6, cela", a2[1]), ("cela fait 10", a2[2], "pop")]),
            figure=fig_q4)
        self.ecran_sens()
        self.ecran_positivite()

        # 07 : l'intégrale garde l'ordre
        q1, q2, q3 = gras("Sur", 36),self.F(r"[0\,;", "2]", fs=40), self.F("f(x)", r"\leqslant g(x)", fs=40)
        self.sur_ligne(q1, (q2, q2[0][1]), q3, buff=0.22)
        q3.shift(RIGHT * 0.2)
        ligne1 = self.dits(["Sur l'intervalle", "de 0", "0 à 2", "f de x", "inférieur ou égal"], [q1, q2[0], q2[1], q3[0], q3[1]])
        g = self.graphe7()
        af = self.aire(g, 0, 2, f7, ACCENT, 0.35)
        ag = self.aire(g, 0, 2, g7, EAU, 0.2, bas=f7)
        self.ecran_question(
            "07", [ligne1, gras("Que peut-on dire ?")],
            [self.F(r"\textstyle\int_0^2 f\ \geqslant\ \int_0^2 g", fs=34), self.t("on ne peut rien dire", 28), self.F(r"\textstyle\int_0^2 f\ \leqslant\ \int_0^2 g", fs=34)],
            2, [None, "Que peut-on dire"],
            [("L'intégrale garde", Text("L'intégrale garde l'ordre.", font_size=32, color=VERT_L, weight=BOLD)),
             ("la courbe du dessous", self.t("La courbe du dessous donne l'aire la plus petite.", 28))]
            + self.fixes([("l'aire la plus petite", VGroup(ag, af))]),
            figure=self.fig_q7)
        self.ecran_encadrer()
        self.ecran_bac()

        # 10 : encadrer sur [1 ; 4]
        r1, r2, r3 = gras("Sur", 36),self.F(r"[1\,;", "4]", fs=40), self.F(r"2\leqslant", "f(x)", r"\leqslant 3", fs=40)
        self.sur_ligne(r1, (r2, r2[0][1]), r3, buff=0.22)
        r3.shift(RIGHT * 0.2)
        ligne1 = self.dits(["Sur l'intervalle", "de 1", "1 à 4", "f de x", "reste entre 2", "et 3. L'intégrale"], [r1, r2[0], r2[1], r3[1], r3[0], r3[2]])
        m4, p4 = self.q_int(1, 4, r"\ \text{est…}", fs=40)
        ligne2 = self.dits(["L'intégrale de f de 1", "f de 1", "4 est"], [p4[0], p4[1], VGroup(p4[2], p4[3])])
        c1 = self.gauche(self.t("Longueur de l'intervalle : 3", 32), 0.2)
        c2 = self.gauche(self.F(r"2\times 3", r"\leqslant\int_1^4 f(x)\,\mathrm{d}x\leqslant", r"3\times 3", fs=40), -0.9)
        c3 = self.gauche(rouge("B : la longueur est oubliée."), -2.0)
        c4 = self.gauche(rouge("C : la longueur n'est pas la borne du haut."), -2.6)
        self.ecran_question(
            "10", [ligne1, ligne2], [[("6 et", "entre 6"), ("9. B", "et 9")], [("2 et", "entre 2"), ("3. C", "et 3")], [("8 et", "entre 8"), ("12. Mets", "et 12")]], 0, [None, None],
            self.morceaux(c1, [("L'intervalle a pour", "Longueur de l'intervalle :"), ("3. On", "3")])
            + self.fixes([("On multiplie", c2[1]), ("2 fois 3", c2[0]), ("3 fois 3", c2[2]), ("La réponse B", c3), ("La réponse C", c4)]),
            figure=lambda: self.rappel(r"m(b-a)\leqslant\int_a^b f(x)\,\mathrm{d}x\leqslant M(b-a)"), croix=[("La réponse B", 1), ("La réponse C", 2)])
        self.ecran_appris([
            ("Chasles", "Chasles : les aires se mettent bout à bout."),
            ("Linéarité", "Linéarité : on sépare les sommes\net on sort les constantes."),
            ("Et pour encadrer", "Pour encadrer une intégrale, on coince\nla courbe entre deux rectangles.")], cle="11-finale")
        self.ecran_suite()
        self.ecran_fin_lycee("13-abonne")
