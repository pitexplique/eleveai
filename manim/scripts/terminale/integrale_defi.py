# integrale_defi.py
# EleveAI — Maths Tle spé — « Primitives et intégrales », épisode 6 (16:9), ceinture BLEUE.
# « Toute la notion, sur un exercice de bac » — Léa, charpentière.
# Micro du coach : integrale_defi (notion primitive_integrale).
# Style lycée « carnet d'ingénieur » : socle lycee_commun.py. Voix (validée par Frédéric le 06/12) :
# manim/voix/terminale-integrale-defi.json.
# ⛔⛔ Les maths sont en VRAI LaTeX (`self.F` = MathTex) : une sous-partie par morceau dit, montrée à son mot.
#   L'audit de synchro ne lit pas MathTex : le calage se vérifie sur les images.
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, le panneau ;
#   · 01-situation : Léa ; panneau large de 2 m, f(x) = (2 − x) e^x, f(0) = 2, f(2) = 0 ; l'aire ;
#   · 02/02b       : pourquoi une aire ? f continue et positive (C) ;
#   · 03-primitive : F(x) = (3 − x) e^x ; on dérive F, on compare à f ;
#   · 04/04b       : F′(x) = −e^x + (3 − x) e^x = (2 − x) e^x (A) ;
#   · 05-origine   : par parties, u = 2 − x, v′ = e^x ;
#   · 06-aire      : F(2) − F(0) = e² − 3 ≈ 4,39 m² ;
#   · 07/07b       : valeur moyenne (e² − 3) ÷ 2 ≈ 2,19 m (C) ;
#   · 08-encadrer  : maximum e en 1 ; rectangle 2 × e ; aire ≤ 2e ≈ 5,44 m² ;
#   · 09-controle  : 4,39 ≤ 5,44 — ⭐ LE MARGOUILLAT COURT ICI, vers cette ligne ;
#   · 10-carte     : la carte de la notion, six cases (une par épisode) ;
#   · 11-finale    : ce que tu as appris ; 12-suite : le simulateur et les exercices ; 13-abonne : la fin.
#
# Aperçu : bash scripts/ql-equadiff.sh integrale_defi IntegraleDefiTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/integrale_defi.py IntegraleDefiTerminale -o eleveai-maths-terminale-integrale-defi --media_dir manim/scripts/terminale/media-integrale-defi

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("STYLE_LYCEE", "clair")  # série rendue en carnet clair (06/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
E = float(np.e)
f = lambda x: (2 - x) * float(np.exp(x))       # noqa: E731  le bord du panneau, en mètres
Fp = lambda x: (3 - x) * float(np.exp(x))      # noqa: E731  la primitive de l'énoncé
assert f(0) == 2 and f(2) == 0 and all(f(x) >= 0 for x in np.linspace(0, 2, 201))
assert all(abs((Fp(x + 1e-6) - Fp(x - 1e-6)) / 2e-6 - f(x)) < 1e-4 for x in (0, 0.5, 1, 1.7, 2))      # F′ = f
assert abs(Fp(2) - E ** 2) < 1e-12 and Fp(0) == 3 and abs(E ** 2 - 3 - 4.39) < 0.005                   # aire ≈ 4,39
assert abs((E ** 2 - 3) / 2 - 2.19) < 0.005                                                           # moyenne ≈ 2,19
assert abs(f(1) - E) < 1e-12 and all(f(x) <= E + 1e-12 for x in np.linspace(0, 2, 2001)) and abs(2 * E - 5.44) < 0.005
assert E ** 2 - 3 <= 2 * E

BOIS = "#d8a25e"


def bornes(part):
    r"""Les glyphes d'une sous-partie `\int_a^b` ou `\Big]_a^b` → (grand signe, borne du bas, borne du haut)."""
    signe = max(part, key=lambda g: g.height)
    reste = [g for g in part if g is not signe]
    ym = (min(g.get_center()[1] for g in reste) + max(g.get_center()[1] for g in reste)) / 2
    return signe, VGroup(*[g for g in reste if g.get_center()[1] < ym]), VGroup(*[g for g in reste if g.get_center()[1] >= ym])


class IntegraleDefiTerminale(LyceeBase):
    fichier_marques = "integrale_defi_marques.json"
    nom_voix = "terminale-integrale-defi"
    ceinture = "bleue"
    titre = "Toute la notion, sur un exercice de bac"
    identite = "Primitives et intégrales · épisode 6 · Maths Tle spé"
    metier = "Léa, charpentière"

    def gauche(self, mob, y, x=GAUCHE):
        return mob.move_to(P(0, y)).align_to(P(x, 0), LEFT)

    # ── le panneau ─────────────────────────────────────────────────────────
    def panneau(self, g, op=0.75, n=80):
        pts = [g.G(0, 0)] + [g.G(x, f(x)) for x in np.linspace(0, 2, n)]
        return Polygon(*pts, fill_color=BOIS, fill_opacity=op, stroke_width=0)

    def repere_panneau(self, bg=(-5.4, -2.1), hd=(-1.3, 2.7)):
        """Le repère (à la même échelle sur les deux axes), le bois, le bord du panneau."""
        g = Graphe((0, 2.6), (0, 3.2), bg, hd)
        return g, g.axes(sw=3, color=ENCRE), self.panneau(g), g.courbe(f, 0, 2, ENCRE, 5)

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        g = Graphe((0, 2.1), (0, 2.9), (-5.6, -1.45), (-3.6, 1.3))
        bois = self.panneau(g, 0.85)
        large = lambda y: max(x for x in np.linspace(0, 2, 201) if f(x) >= y) - 0.06    # noqa: E731
        veines = VGroup(*[Line(g.G(0.06, y), g.G(large(y), y), color=ACCENT_FONCE, stroke_width=1.5, stroke_opacity=0.5) for y in (0.5, 1.0, 1.5, 2.2)])
        bord = VGroup(g.courbe(f, 0, 2, ENCRE, 4), Line(g.G(0, 0), g.G(0, 2), color=ENCRE, stroke_width=4), Line(g.G(0, 0), g.G(2, 0), color=ENCRE, stroke_width=4))
        sol = Line(g.G(-0.35, 0), g.G(2.1, 0) + RIGHT * 0.35, color=ENCRE, stroke_width=4)
        self.play(FadeIn(VGroup(bois, veines, bord, sol), shift=UP * 0.1), run_time=0.5)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        lea = personne(PEAUX[3 % len(PEAUX)], "#7a4a1e", VERT_L, longs=True, s=0.8)
        nom = VGroup(Text("Léa", font_size=36, color=ENCRE, weight=BOLD), self.t("charpentière", 26, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = self.col(VGroup(lea, nom).arrange(RIGHT, buff=0.3), 1.85)
        self.montrer(("Voici", bloc))
        g, ax, bois, bord = self.repere_panneau()
        self.au_mot("Elle découpe")
        self.play(Create(ax), run_time=0.6)
        fl = DoubleArrow(g.G(0, 0) + DOWN * 0.4, g.G(2, 0) + DOWN * 0.4, color=ACCENT_FONCE, stroke_width=4, buff=0, tip_length=0.18)
        l2 = Text("2 m", font_size=26, color=ACCENT_FONCE, weight=BOLD).next_to(fl, DOWN, buff=0.08)
        self.montrer(("2 mètres", VGroup(fl, l2)))
        self.au_mot("Son bord supérieur")
        self.play(Create(bord), run_time=self.jusqua("f de x égale", mini=0.6))
        fx = self.col(self.F("f(x)=", "(2-x)", r"\,\mathrm{e}^x", fs=40), 0.7)
        self.montrer(("f de x égale", fx[0]), ("2 moins x", fx[1]), ("fois exponentielle", fx[2]))
        p0 = Dot(g.G(0, 2), radius=0.09, color=ACCENT)
        h2 = Text("2 m", font_size=26, color=ACCENT_FONCE, weight=BOLD).next_to(p0, LEFT, buff=0.15)
        p2 = Dot(g.G(2, 0), radius=0.09, color=ACCENT)
        self.montrer((("2 mètres", 2), VGroup(p0, h2), "pop"), ("redescend jusqu'au sol", p2, "pop"))
        q = VGroup(Text("L'aire du panneau ?", font_size=32, color=ACCENT_FONCE, weight=BOLD), self.t("(en mètres carrés)", 26, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        q.move_to(P(0, -0.6)).align_to(P(XL, 0), LEFT)
        self.au_mot("Léa veut l'aire")
        self.play(FadeIn(bois), FadeIn(q[0], shift=RIGHT * 0.15), run_time=0.5)
        self.bring_to_front(bord, p0, p2)
        self.montrer(("en mètres carrés", q[1]))
        self.attendre_voix(marge=0.8)

    # ── les figures des questions ──────────────────────────────────────────
    def boite(self, m, haut):
        cadre = RoundedRectangle(width=max(4.6, m.width + 0.6), height=m.height + 0.45, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        g = VGroup(cadre, m).move_to(P(0, haut - cadre.height / 2)).align_to(P(GAUCHE + 0.3, 0), LEFT)
        m.move_to(cadre)
        return g

    def enonce(self, extrait, texte, contenu, fs=34):
        """L'étiquette de la question du bac (dite), puis l'énoncé ou le rappel dans un cadre ; renvoie le bas du cadre."""
        tag = self.gauche(Text(texte, font_size=28, color=ACCENT_FONCE, weight=BOLD), 2.72, GAUCHE + 0.3)
        self.montrer((extrait, tag))
        m = self.F(contenu, fs=fs)
        m.scale_to_fit_width(min(m.width, 6.9))
        b = self.boite(m, 2.35)
        self.play(FadeIn(b), run_time=0.4)
        return b[0].get_bottom()[1]

    def rappel(self, *parts, fs=34):
        m = self.F(*parts, fs=fs)
        tit = Text("Rappel", font_size=26, color=GRIS_L, weight=BOLD)
        m.scale_to_fit_width(min(m.width, 6.9))
        corps = VGroup(tit, m).arrange(DOWN, buff=0.2)
        cadre = RoundedRectangle(width=max(4.6, corps.width + 0.6), height=corps.height + 0.5, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        g = VGroup(cadre, corps).move_to(P(0, 2.9 - cadre.height / 2)).align_to(P(GAUCHE + 0.3, 0), LEFT)
        self.play(FadeIn(g), run_time=0.4)
        return cadre.get_bottom()[1]

    def fig_q2(self):
        bas = self.enonce("Première question", "Première question du bac", r"f(x)=(2-x)\,\mathrm{e}^x\quad\text{sur }[0\,;2]")
        g, ax, bois, bord = self.repere_panneau((-0.5, -2.7), (1.7, 0.0))
        grad = self.sans_audit(g.graduation(2, "2", fs=22, color=GRIS_L))
        self.play(FadeIn(VGroup(ax, bois, bord, grad)), run_time=0.4)
        return bas

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_primitive(self):
        self.nouvel_ecran("03-primitive")
        self.titre_ecran("Deuxième question : une primitive", "Deuxième question")
        x = -5.8
        l1 = self.gauche(self.F("F(x)=", "(3-x)", r"\,\mathrm{e}^x", fs=50), 1.55, x)
        self.montrer(("grand F de x égale", l1[0]), ("3 moins x", l1[1]), ("fois exponentielle", l1[2]))
        a, b, c, d = self.t("À montrer :", 34), self.F("F", fs=40), self.t("est une primitive de", 34), self.F("f.", fs=40)
        self.sur_ligne(a, b, c, (d, d[0][1]), buff=0.2)
        self.gauche(VGroup(a, b, c, d), 0.45, x)
        self.montrer(("et demande", VGroup(a, b, c, d)))
        r1, r2 = Text("Le réflexe : on dérive", font_size=36, color=ACCENT_FONCE, weight=BOLD), self.F("F,", fs=42, color=ACCENT_FONCE)
        r3, r4 = Text("et on compare à", font_size=36, color=ACCENT_FONCE, weight=BOLD), self.F("f.", fs=42, color=ACCENT_FONCE)
        self.sur_ligne(r1, r2, r3, (r4, r4[0][1]), buff=0.2)
        self.gauche(VGroup(r1, r2, r3, r4), -0.7, x)
        self.montrer(("Le réflexe", VGroup(r1, r2)), ("et on compare", VGroup(r3, r4)))
        l4 = self.gauche(self.F("(uv)'", "=u'v", "+uv'", fs=48), -2.0, x)
        uv = self.F(r"u(x)=3-x\qquad v(x)=\mathrm{e}^x", fs=34, color=GRIS_L).move_to(P(3.0, -2.0))
        self.au_mot("C'est un produit")
        self.play(FadeIn(l4[0], shift=RIGHT * 0.15), FadeIn(uv), run_time=0.4)
        self.play(Indicate(VGroup(l1[1], l1[2]), color=ACCENT_FONCE, scale_factor=1.1), run_time=0.5)
        self.montrer(("u prime v, plus", l4[1]), ("u v prime", l4[2]))
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_origine(self):
        self.nouvel_ecran("05-origine")
        self.titre_ecran("D'où vient cette primitive ?", "D'où vient")
        x = -5.8
        l1 = self.gauche(self.F(r"\int (2-x)\,\mathrm{e}^x\,\mathrm{d}x", fs=48), 1.45, x)
        pp = Text("par parties", font_size=32, color=ACCENT_FONCE, weight=BOLD).next_to(l1, RIGHT, buff=0.7)
        self.au_mot("D'une intégration par parties")
        self.play(FadeIn(l1, shift=RIGHT * 0.15), run_time=0.35)
        self.play(FadeIn(pp, scale=1.2), run_time=0.3)
        u = self.gauche(self.F("u(x)=2-x", r"\quad\longrightarrow\quad u'(x)=-1", fs=40), 0.15, x)
        v = self.gauche(self.F(r"v'(x)=\mathrm{e}^x", r"\quad\longrightarrow\quad v(x)=\mathrm{e}^x", fs=40), -0.7, x)
        VGroup(u[1], v[1]).set_color(GRIS_L)
        self.montrer(("u égale 2 moins x", u[0]), ("v prime égale", v[0]))
        self.play(FadeIn(u[1]), FadeIn(v[1]), run_time=0.4)
        res = self.gauche(self.F(r"F(x)=(2-x)\,\mathrm{e}^x+\mathrm{e}^x", r"=(3-x)\,\mathrm{e}^x", fs=40), -1.6, x)
        res[1].set_color(VERT_L)
        self.play(FadeIn(res[0], shift=RIGHT * 0.15), run_time=0.4)
        self.play(FadeIn(res[1], shift=RIGHT * 0.15), run_time=0.4)
        fin = self.gauche(Text("Au bac, on te la donne souvent : à toi de la vérifier.", font_size=32, color=ACCENT_FONCE, weight=BOLD), -2.7, x)
        self.montrer(*self.morceaux(fin, [("Au bac", "Au bac, on te la donne souvent :"), ("à toi de la vérifier", "à toi de la vérifier.")], weight=BOLD))
        self.attendre_voix(marge=0.8)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def ecran_aire(self):
        self.nouvel_ecran("06-aire")
        self.titre_ecran("Troisième question : l'aire", "Troisième question")
        x = -6.0
        g, ax, bois, bord = self.repere_panneau((3.3, -2.2), (6.3, 1.5))
        grad = self.sans_audit(g.graduation(2, "2", fs=22, color=GRIS_L))
        self.play(FadeIn(VGroup(ax, bois, bord, grad)), run_time=0.4)
        l1 = self.gauche(self.F(r"\int_0^2 f(x)\,\mathrm{d}x", "=F(2)", "-F(0)", fs=44), 1.7, x)
        self.montrer(("l'aire", l1[0]), ("grand F de 2 moins", l1[1]), ("grand F de 0. Grand", l1[2]))
        l2 = self.gauche(self.F("F(2)=", r"(3-2)\,\mathrm{e}^2", r"=\mathrm{e}^2", fs=42), 0.3, x)
        l2[2].set_color(ACCENT_FONCE)
        self.montrer(("Grand F de 2 vaut", VGroup(l2[0], l2[1])), ("e au carré. Grand", l2[2], "pop"))
        l3 = self.gauche(self.F("F(0)=", r"(3-0)\,\mathrm{e}^0", "=3", fs=42), -0.6, x)
        l3[2].set_color(ACCENT_FONCE)
        self.montrer(("Grand F de 0 vaut", VGroup(l3[0], l3[1])), ("vaut 3", l3[2], "pop"))
        l4 = self.gauche(self.F(r"\text{Aire}=", r"\ \ \mathrm{e}^2", "-3", r"\ \approx 4{,}39~\text{m}^2", fs=46), -1.75, x)
        l4[3].set_color(VERT_L)
        self.montrer(("L'aire vaut donc", l4[0]), ("e au carré moins 3", l4[1]), ("moins 3, soit", l4[2]), ("environ 4,39", l4[3], "pop"))
        self.encadrer(VGroup(l4[1], l4[2], l4[3]), VERT_L)
        self.attendre_voix(marge=0.9)

    # ── 08 et 09 ───────────────────────────────────────────────────────────
    def decor_rectangle(self):
        g, ax, bois, bord = self.repere_panneau()
        sommet = Dot(g.G(1, E), radius=0.09, color=ACCENT)
        v1 = self.sans_audit(VGroup(DashedLine(g.G(1, E), g.G(1, 0), color=ACCENT_FONCE, stroke_width=3), g.graduation(1, "1", fs=24, color=ACCENT_FONCE)))
        he = VGroup(DashedLine(g.G(0, E), g.G(1, E), color=ACCENT_FONCE, stroke_width=3), self.F(r"\mathrm{e}", fs=34, color=ACCENT_FONCE).next_to(g.G(0, E), LEFT, buff=0.15))
        rect = Polygon(g.G(0, 0), g.G(2, 0), g.G(2, E), g.G(0, E), fill_color=EAU, fill_opacity=0.15, stroke_color=EAU, stroke_width=4)
        g2 = self.sans_audit(g.graduation(2, "2", fs=24, color=EAU))
        return g, ax, bois, bord, sommet, v1, he, rect, g2

    def ecran_encadrer(self):
        self.nouvel_ecran("08-encadrer")
        g, ax, bois, bord, sommet, v1, he, rect, g2 = self.decor_rectangle()
        self.add(ax, bois, bord)
        tit = self.col(Text("Contrôler", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.au_mot("Dernier réflexe")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), run_time=0.4)
        l1 = self.col(self.F(r"\text{Maximum : }", "f(1)", r"=\mathrm{e}", fs=38), 1.15)
        self.montrer(("atteint son maximum", l1[0]))
        self.au_mot("en 1")
        self.play(FadeIn(l1[1], shift=RIGHT * 0.15), FadeIn(sommet, scale=1.3), Create(v1[0]), FadeIn(v1[1]), run_time=0.4)
        self.au_mot("vaut e")
        self.play(FadeIn(l1[2], scale=1.3), Create(he[0]), FadeIn(he[1]), run_time=0.4)
        l2 = self.col(self.F(r"\text{Rectangle : }", r"2~\text{m}", r"\times\mathrm{e}", fs=38), 0.25)
        self.au_mot("dans un rectangle")
        self.play(Create(rect), FadeIn(l2[0], shift=RIGHT * 0.15), run_time=0.6)
        self.bring_to_front(bord, sommet)
        self.montrer(("2 mètres sur", VGroup(l2[1], g2)), ("sur e", l2[2]))
        l3 = self.col(self.F(r"\text{Aire}\leqslant", r"2\,\mathrm{e}", fs=44), -0.75)
        self.montrer(("son aire ne dépasse pas", l3[0]), ("2 e, environ", l3[1]))
        l4 = self.col(self.F(r"2\,\mathrm{e}\approx 5{,}44~\text{m}^2", fs=40, color=ACCENT_FONCE), -1.65)
        self.montrer(("environ 5,44", l4, "pop"))
        self.attendre_voix(marge=0.9)

    def ecran_controle(self):
        self.nouvel_ecran("09-controle")
        g, ax, bois, bord, sommet, v1, he, rect, g2 = self.decor_rectangle()
        self.add(ax, bois, rect, bord, sommet, v1, he, g2)
        self.add(self.col(Text("Contrôler", font_size=32, color=ENCRE, weight=BOLD), 2.05))
        l = self.col(self.F("4{,}39", r"\ \leqslant\ ", "5{,}44", fs=52), 0.2)
        l[1].set_color(VERT_L)
        ea = self.sans_audit(Text("aire", font_size=22, color=GRIS_L).next_to(l[0], DOWN, buff=0.12))
        er = self.sans_audit(Text("rectangle", font_size=22, color=GRIS_L).next_to(l[2], DOWN, buff=0.12))
        self.montrer(("Et 4,39", VGroup(l[0], ea)), ("plus petit", l[1], "pop"), ("5,44", VGroup(l[2], er)))
        ok = self.coche(VERT_L, 0.26).next_to(l[1], UP, buff=0.2)
        self.play(Create(ok), run_time=0.25)
        self.margo_court(l.get_top() + UP * 0.75 + RIGHT * 1.3, run_time=0.6)            # ⭐ l'instant clé
        n = VGroup(self.t("Un résultat qui sort", 28), self.t("du rectangle :", 28),
                   Text("une erreur de calcul", font_size=28, color=ACCENT_FONCE, weight=BOLD),
                   Text("à chercher.", font_size=28, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        n.move_to(P(0, -1.75)).align_to(P(XL, 0), LEFT)
        self.montrer(("du rectangle", VGroup(n[0], n[1])), ("c'est une erreur", VGroup(n[2], n[3])))
        self.margo_rentre(run_time=0.8)
        self.attendre_voix(marge=0.9)

    # ── 10 ─────────────────────────────────────────────────────────────────
    def case(self, k, titre, contenu, cx, cy):
        cadre = RoundedRectangle(width=4.0, height=2.0, corner_radius=0.12, stroke_color=ENCRE, stroke_width=3, fill_color=FOND_CARTE_L, fill_opacity=1).move_to(P(cx, cy))
        pa = self.pastille_num(k, ACCENT_FONCE).scale(0.85).move_to(cadre.get_corner(UL) + RIGHT * 0.36 + DOWN * 0.36)
        t = Text(titre, font_size=24, color=ENCRE, weight=BOLD)
        t.scale_to_fit_width(min(t.width, 3.0)).move_to(P(cx + 0.3, cy + 0.62))
        contenu.scale_to_fit_width(min(contenu.width, 3.6))
        if contenu.height > 1.05:
            contenu.scale_to_fit_height(1.05)
        contenu.move_to(P(cx, cy - 0.3))
        return VGroup(cadre, pa, t, contenu)

    def ecran_carte(self):
        self.nouvel_ecran("10-carte")
        self.titre_ecran("Toute la notion", "Voilà")
        xs, ys = (-4.25, 0, 4.25), (1.0, -1.3)
        deux = lambda a, b: VGroup(self.t(a, 24), self.t(b, 24)).arrange(DOWN, buff=0.12)   # noqa: E731
        c1 = self.case(1, "Une aire", self.F(r"\int_a^b f(x)\,\mathrm{d}x\quad (f\geqslant 0)", fs=30), xs[0], ys[0])
        c2 = self.case(2, "Les primitives", VGroup(self.F("F'=f", fs=34), self.t("le tableau", 24)).arrange(RIGHT, buff=0.4), xs[1], ys[0])
        c3 = self.case(3, "Le calcul", self.F(r"\Big[F(x)\Big]_a^b=F(b)-F(a)", fs=30), xs[2], ys[0])
        c4 = self.case(4, "Les règles", deux("Chasles, linéarité,", "positivité"), xs[0], ys[1])
        c5 = self.case(5, "Par parties", self.F(r"\int_a^b u\,v'=\Big[u\,v\Big]_a^b-\int_a^b u'\,v", fs=28), xs[1], ys[1])
        c6 = self.case(6, "Le contrôle", deux("un encadrement,", "la valeur moyenne"), xs[2], ys[1])
        self.montrer(("L'intégrale d'une fonction positive", c1), ("On la calcule", c3), ("On trouve la primitive", c2), ("ou par parties", c5),
                     ("Les règles", c4), ("Et on contrôle", c6))
        self.attendre_voix(marge=0.9)

    # ── 12 ─────────────────────────────────────────────────────────────────
    def ecran_suite(self):
        self.nouvel_ecran("12-suite")
        d = VGroup(Text("Pour t'entraîner", font_size=36, color=GRIS_L, weight=BOLD), Text("le simulateur", font_size=40, color=ENCRE),
                   Text("« L'intégrale dans ta main »", font_size=46, color=ACCENT_FONCE, weight=BOLD),
                   Text("et les exercices de la notion", font_size=40, color=ENCRE),
                   Text("sur eleveai.fr", font_size=44, color=ENCRE, weight=BOLD)).arrange(DOWN, buff=0.32).move_to(P(0, 0.1))
        self.montrer(("Pour t'entraîner", d[0]), ("le simulateur", d[1]), ("l'intégrale dans ta main", d[2], "pop"), ("et les exercices", d[3]), ("sur éleveai", d[4]))
        self.attendre_voix(marge=0.8)

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Quelle surface de bois", "faut-il pour ce panneau ?"]
        self.ecran_garde("toute la notion", ["Quelle surface", "faut-il"], figure=self.fig_garde)
        self.ecran_situation()

        # 02 : pourquoi une aire ?
        q1t, q1m = gras("Pourquoi"), self.F(r"\textstyle\int_0^2", r"f(x)\,\mathrm{d}x", fs=36)
        self.sur_ligne(q1t, (q1m, q1m[1][2]), buff=0.25)
        s, b0, b2 = bornes(q1m[0])
        x = GAUCHE + 0.3
        b1 = self.gauche(self.F(r"\text{Sur }[0\,;2] :", r"\quad 2-x\geqslant 0", fs=36), 0.55, x)
        bb = self.gauche(self.F(r"\mathrm{e}^x>0", fs=38), -0.35, x)
        b3 = self.gauche(self.F(r"\text{donc }f(x)\geqslant 0", fs=42, color=VERT_L), -1.35, x)
        self.ecran_question(
            "02", [self.dits(["Pourquoi", "l'intégrale de f", "entre 0", "et 2"], [q1t, VGroup(s, q1m[1]), b0, b2]), gras("est-elle une aire ?")],
            [self.F(r"f\text{ est croissante}", fs=26), self.F(r"f\text{ est dérivable}", fs=26),
             self.F(r"\begin{array}{l}f\text{ est continue}\\ \text{et positive}\end{array}", fs=25)],
            2, [None, "est-elle une aire"],
            self.fixes([("Entre 0 et 2", b1[0]), ("2 moins x est positif", b1[1]), ("une exponentielle", bb), ("Leur produit", b3, "pop")]),
            figure=self.fig_q2)
        self.ecran_primitive()

        # 04 : la dérivée de F
        q4 = self.F("(3-x)", r"\,\mathrm{e}^x", r"\ \text{ est…}", fs=40)
        cA, cC = self.F("(2-x)", r"\,\mathrm{e}^x", fs=36), self.F("(3-x)", r"\,\mathrm{e}^x", fs=36)
        d1 = self.gauche(self.F("F'(x)=", r"-\mathrm{e}^x", "+(3-x)", r"\,\mathrm{e}^x", fs=44), -0.35, x)
        d2 = self.F("=", "(2-x)", r"\,\mathrm{e}^x", r"\ \ =f(x)", fs=44)
        d2.move_to(P(0, -1.4)).shift(RIGHT * (d1[0].get_right()[0] - 0.42 - d2[0].get_left()[0]))
        d2[3].set_color(VERT_L)
        self.ecran_question(
            "04", [gras("La dérivée de"), self.dits(["3 moins x", "fois exponentielle", "est :"], [q4[0], q4[1], q4[2]])],
            [self.dits(["2 moins x", "fois exponentielle"], [cA[0], cA[1]]), self.F(r"-\mathrm{e}^x", fs=36), self.dits(["3 moins x", "fois exponentielle"], [cC[0], cC[1]])],
            0, ["La dérivée de", None],
            self.fixes([("On obtient", d1[0]), ("moins exponentielle", d1[1]), ("plus 3 moins x", d1[2]), ("fois exponentielle", d1[3]),
                        ("On factorise", d2[0]), ("2 moins x", d2[1]), (("fois exponentielle", 2), d2[2]), ("C'est bien f", d2[3], "pop")]),
            figure=lambda: self.rappel(r"\begin{array}{c}(uv)'=u'v+uv'\\[5pt] u(x)=3-x,\quad v(x)=\mathrm{e}^x\end{array}", fs=32))
        self.ecran_origine()
        self.ecran_aire()

        # 07 : la valeur moyenne
        m1t, m1m = gras("La valeur moyenne de"), self.F("f", fs=38)
        self.sur_ligne(m1t, (m1m, m1m[0][0]), buff=0.18)
        m1m.shift(DOWN * 0.08)
        m2a, m2b, m2c, m2d, m2e = gras("entre"), self.F("0", fs=38), gras("et"), self.F("2", fs=38), gras("est…")
        self.sur_ligne(m2a, m2b, m2c, m2d, m2e, buff=0.18)
        cC7 = self.F(r"\frac{\mathrm{e}^2-3}{2}", fs=27)
        n7, d7 = frac_parts(cC7[0])
        e1 = self.gauche(self.t("On divise par la longueur de l'intervalle : 2", 30), -0.65, x)
        e2 = self.gauche(self.F(r"m=\frac{\mathrm{e}^2-3}{2}", r"\approx 2{,}19~\text{m}", fs=42), -1.7, x)
        e2[1].set_color(VERT_L)
        e3 = self.gauche(self.t("C'est la hauteur moyenne du panneau.", 30), -2.75, x)
        self.ecran_question(
            "07", [VGroup(m1t, m1m), self.dits(["entre 0", "et 2", "est :"], [VGroup(m2a, m2b), VGroup(m2c, m2d), m2e])],
            [self.F(r"\mathrm{e}^2-3", fs=36), self.F(r"2\,(\mathrm{e}^2-3)", fs=36), self.dits(["e au carré moins 3", "divisé par 2"], [n7, d7])],
            2, ["La valeur moyenne", None],
            self.morceaux(e1, [("On divise", "On divise par la longueur de l'intervalle :"), ("2. La hauteur", "2")])
            + self.fixes([("La hauteur moyenne", VGroup(e2[0], e3)), ("environ 2,19", e2[1], "pop")]),
            figure=lambda: self.enonce("Quatrième question", "Quatrième question", r"\begin{array}{l}\displaystyle m=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x\\[8pt] \displaystyle\int_0^2 f(x)\,\mathrm{d}x=\mathrm{e}^2-3\end{array}", fs=26))
        self.ecran_encadrer()
        self.ecran_controle()
        self.ecran_carte()
        self.ecran_appris([
            ("Au bac", "Au bac, on justifie que la fonction\nest positive."),
            ("On vérifie", "On vérifie une primitive en la dérivant."),
            ("Et on contrôle", "On contrôle son résultat\navec un encadrement.")], cle="11-finale")
        self.ecran_suite()
        self.ecran_fin_lycee("13-abonne")
