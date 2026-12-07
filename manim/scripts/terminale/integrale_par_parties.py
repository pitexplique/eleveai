# integrale_par_parties.py
# EleveAI — Maths Tle spé — « Primitives et intégrales », épisode 5 (16:9), ceinture BLEUE.
# « L'intégration par parties » — Nadia, infirmière.
# Micros du coach : integrale_ipp_choisir, integrale_ipp_calculer, integrale_ipp_primitive (notion primitive_integrale).
# Style lycée « carnet d'ingénieur » : socle lycee_commun.py. Voix (validée par Frédéric le 06/12) :
# manim/voix/terminale-integrale-par-parties.json.
# ⛔⛔ Les maths sont en VRAI LaTeX (`self.F` = MathTex) : une sous-partie par morceau dit, montrée à son mot.
#   L'audit de synchro ne lit pas MathTex : le calage se vérifie sur les images.
#
# Clé de voix → écran :
#   · 00-garde     : titre, question, la seringue ;
#   · 01-situation : Nadia ; c(t) = t e^(−t) ; la dose = l'aire ; un produit : aucune primitive du tableau ;
#   · 02-idee      : (uv)′ = u′v + uv′ ; on intègre ; on isole ;
#   · 03-formule   : ∫ u v′ = [u v] − ∫ u′ v ;
#   · 04/04b       : la formule (B) ;
#   · 05-choisir   : ∫ de 0 à 1 de x e^x : u = x, u′ = 1, v′ = e^x, v = e^x — ⭐ LE MARGOUILLAT COURT ICI, vers « u′ = 1 » ;
#   · 06-calculer  : [x e^x] = e ; ∫ e^x = e − 1 ; résultat 1 ;
#   · 07/07b       : ln(x) = ln(x) × 1 : u = ln(x), v′ = 1 (A) ;
#   · 08-ln        : ∫ de 1 à e de ln(x) = e − (e − 1) = 1 ; la primitive x ln(x) − x ;
#   · 09/09b       : x sin(x) : u = x, v′ = sin(x) (C) ;
#   · 10-nadia     : ∫ de 0 à 2 de t e^(−t) = 1 − 3 e^(−2) ≈ 0,59 ;
#   · 11-finale    : ce que tu as appris ; 12-suite : l'épisode 6 ; 13-abonne : la fin.
#
# Aperçu : bash scripts/ql-equadiff.sh integrale_par_parties IntegraleParPartiesTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/integrale_par_parties.py IntegraleParPartiesTerminale -o eleveai-maths-terminale-integrale-par-parties --media_dir manim/scripts/terminale/media-integrale-par-parties

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("STYLE_LYCEE", "clair")  # série rendue en carnet clair (06/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
c = lambda t: t * np.exp(-t)                   # noqa: E731  la concentration du médicament


def _integ(f, a, b, n=20000):
    xs = np.linspace(a, b, n + 1)
    ys = np.array([f(x) for x in xs])
    return float(((ys[:-1] + ys[1:]) / 2).sum() * (b - a) / n)


E = float(np.e)
assert abs(_integ(lambda x: x * np.exp(x), 0, 1) - 1) < 1e-6                     # ∫ x e^x de 0 à 1 = 1
assert abs(1 * E - 0 - E) < 1e-12 and abs(_integ(np.exp, 0, 1) - (E - 1)) < 1e-6  # crochet = e ; ∫ e^x = e − 1
assert abs(_integ(np.log, 1, E) - 1) < 1e-6 and abs(E * np.log(E) - 1 * np.log(1) - E) < 1e-12   # ∫ ln de 1 à e = 1
assert all(abs(((x + 1e-6) * np.log(x + 1e-6) - (x + 1e-6) - (x - 1e-6) * np.log(x - 1e-6) + (x - 1e-6)) / 2e-6 - np.log(x)) < 1e-5
           for x in (0.5, 1, 2, 5))                                                # (x ln x − x)′ = ln x
assert abs(_integ(c, 0, 2) - (1 - 3 * np.exp(-2))) < 1e-6 and abs(1 - 3 * np.exp(-2) - 0.59) < 0.005


def bornes(part):
    r"""Les glyphes d'une sous-partie `\int_a^b` ou `\Big]_a^b` → (grand signe, borne du bas, borne du haut)."""
    signe = max(part, key=lambda g: g.height)
    reste = [g for g in part if g is not signe]
    ym = (min(g.get_center()[1] for g in reste) + max(g.get_center()[1] for g in reste)) / 2
    return signe, VGroup(*[g for g in reste if g.get_center()[1] < ym]), VGroup(*[g for g in reste if g.get_center()[1] >= ym])


def seringue(s=1.0):
    """La seringue, à l'horizontale, l'aiguille vers la droite, une goutte au bout. Origine : le bout du piston."""
    tige = Line(P(0.1, 0), P(1.3, 0), color=ENCRE, stroke_width=5)
    pouce = Line(P(0.1, -0.35), P(0.1, 0.35), color=ENCRE, stroke_width=7)
    corps = Rectangle(width=2.4, height=0.7, fill_color=FOND_CARTE_L, fill_opacity=1, stroke_color=ENCRE, stroke_width=3).move_to(P(2.2, 0))
    ailes = Line(P(1.0, -0.6), P(1.0, 0.6), color=ENCRE, stroke_width=6)
    liquide = Rectangle(width=1.5, height=0.7, fill_color=EAU, fill_opacity=0.55, stroke_width=0).move_to(P(2.65, 0))
    joint = Line(P(1.9, -0.35), P(1.9, 0.35), color=ENCRE, stroke_width=6)
    traits = VGroup(*[Line(P(2.2 + 0.3 * k, 0.35), P(2.2 + 0.3 * k, 0.15), color=ENCRE, stroke_width=2) for k in range(4)])
    embout = Polygon(P(3.4, 0.18), P(3.75, 0.07), P(3.75, -0.07), P(3.4, -0.18), fill_color=FOND_CARTE_L, fill_opacity=1, stroke_color=ENCRE, stroke_width=3)
    aiguille = Line(P(3.75, 0), P(4.9, 0), color=GRIS_L, stroke_width=3)
    goutte = Circle(radius=0.08, fill_color=EAU, fill_opacity=1, stroke_width=0).move_to(P(5.1, -0.05))
    return VGroup(tige, pouce, liquide, corps, joint, traits, ailes, embout, aiguille, goutte).scale(s, about_point=ORIGIN)


class IntegraleParPartiesTerminale(LyceeBase):
    fichier_marques = "integrale_par_parties_marques.json"
    nom_voix = "terminale-integrale-par-parties"
    ceinture = "bleue"
    titre = "L'intégration par parties"
    identite = "Primitives et intégrales · épisode 5 · Maths Tle spé"
    metier = "Nadia, infirmière"

    def gauche(self, mob, y, x=GAUCHE):
        return mob.move_to(P(0, y)).align_to(P(x, 0), LEFT)

    def aire(self, g, a, b, fn=c, color=ACCENT, op=0.25, n=80):
        pts = [g.G(a, 0)] + [g.G(x, fn(x)) for x in np.linspace(a, b, n)] + [g.G(b, 0)]
        return Polygon(*pts, fill_color=color, fill_opacity=op, stroke_width=0)

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        g = seringue(0.85).rotate(20 * DEGREES, about_point=ORIGIN).shift(P(-6.0, -1.0))
        self.play(FadeIn(g, shift=UP * 0.1), run_time=0.5)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def repere_concentration(self, bg=(-5.8, -2.3), hd=(1.2, 2.7)):
        g = Graphe((0, 6.6), (0, 0.46), bg, hd)
        ax = g.axes(sw=3, color=ENCRE)
        noms = VGroup(Text("temps t (en heures)", font_size=20, color=GRIS_L).next_to(g.G(6.6, 0), DOWN, buff=0.6).align_to(g.G(6.6, 0), RIGHT),
                      Text("concentration", font_size=20, color=GRIS_L).next_to(g.G(0, 0.46), UP, buff=0.1).align_to(g.G(0, 0) + LEFT * 0.3, LEFT))
        grad = VGroup(*[g.graduation(x, str(x), fs=22, color=GRIS_L) for x in (2, 4, 6)])
        return g, ax, self.sans_audit(noms), self.sans_audit(grad)

    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        nadia = personne(PEAUX[0], "#1f1307", EAU, longs=True, s=0.8)
        nom = VGroup(Text("Nadia", font_size=36, color=ENCRE, weight=BOLD), self.t("infirmière", 26, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = self.col(VGroup(nadia, nom).arrange(RIGHT, buff=0.3), 1.85)
        self.montrer(("Voici", bloc))
        g, ax, noms, grad = self.repere_concentration()
        self.au_mot("Après une injection")
        self.play(Create(ax), FadeIn(noms), FadeIn(grad), run_time=0.7)
        courbe = g.courbe(c, 0, 6.3, ENCRE, 5)
        self.au_mot("monte")
        self.play(Create(courbe), run_time=self.jusqua("Elle suit", mini=0.6))
        ct = self.col(self.F("c(t)=", "t", r"\,\mathrm{e}^{-t}", fs=40), 0.5)
        self.montrer(("c de t égale", ct[0]), ("t fois", ct[1]), ("exponentielle de moins t", ct[2]))
        a = self.aire(g, 0, 6.3)
        q = VGroup(Text("Dose reçue", font_size=32, color=ACCENT_FONCE, weight=BOLD),
                   Text("= aire sous la courbe", font_size=32, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        q.move_to(P(0, -0.6)).align_to(P(XL, 0), LEFT)
        self.au_mot("L'aire sous cette courbe")
        self.play(FadeIn(a), FadeIn(q[1], shift=RIGHT * 0.15), run_time=0.5)
        self.bring_to_front(courbe)
        self.montrer(("mesure la dose", q[0]))
        r = VGroup(self.t("Mais c'est un produit :", 28), self.t("aucune primitive", 28), self.t("du tableau ne convient.", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        r.move_to(P(0, -2.0)).align_to(P(XL, 0), LEFT)
        self.montrer(("Mais c'est un produit", r[0]))
        self.play(Indicate(VGroup(ct[1], ct[2]), color=ACCENT_FONCE, scale_factor=1.15), run_time=0.6)
        self.montrer(("aucune primitive", r[1]), ("du tableau", r[2]))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_idee(self):
        self.nouvel_ecran("02-idee")
        self.titre_ecran("L'idée : la dérivée d'un produit", "L'idée")
        l1 = self.F("(uv)'", "=u'v", "+uv'", fs=54).move_to(P(0, 1.7))
        self.montrer(("la dérivée de u v", l1[0]), ("u prime v, plus", l1[1]), ("u v prime", l1[2]))
        l2 = self.F(r"\Big[u(x)\,v(x)\Big]_a^b", r"=\int_a^b u'(x)\,v(x)\,\mathrm{d}x", r"\;{}+\int_a^b u(x)\,v'(x)\,\mathrm{d}x", fs=40)
        l2.scale_to_fit_width(min(l2.width, 11.4)).move_to(P(0, -0.25))
        fl = Arrow(l1.get_bottom() + DOWN * 0.08, P(0, l2.get_top()[1] + 0.08), color=ACCENT_FONCE, stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.3)
        self.au_mot("On intègre")
        self.play(GrowArrow(fl), run_time=0.3)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        l3 = self.F(r"\int_a^b u(x)\,v'(x)\,\mathrm{d}x", r"=\Big[u(x)\,v(x)\Big]_a^b", r"\;{}-\int_a^b u'(x)\,v(x)\,\mathrm{d}x", fs=40)
        l3.scale_to_fit_width(min(l3.width, 11.4)).move_to(P(0, -2.0))
        l3[0].set_color(ACCENT_FONCE)
        self.au_mot("on isole")
        self.play(Indicate(l2[2], color=ACCENT_FONCE, scale_factor=1.08), run_time=0.5)
        self.play(FadeIn(l3[0], shift=RIGHT * 0.15), run_time=0.35)
        self.play(FadeIn(l3[1], shift=RIGHT * 0.15), FadeIn(l3[2], shift=RIGHT * 0.15), run_time=0.4)
        self.attendre_voix(marge=0.8)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def formule_ipp(self, fs=50):
        return self.F(r"\int_a^b u(x)\,v'(x)\,\mathrm{d}x", r"=\Big[u(x)\,v(x)\Big]_a^b", "-", r"\int_a^b u'(x)\,v(x)\,\mathrm{d}x", fs=fs)

    def ecran_formule(self):
        self.nouvel_ecran("03-formule")
        self.titre_ecran("L'intégration par parties", "Voici la formule")
        f = self.formule_ipp()
        f.scale_to_fit_width(min(f.width, 11.6)).move_to(P(0, 1.1))
        f[2].set_color(ACCENT_FONCE)
        self.montrer(("L'intégrale de u v prime", f[0]), ("au crochet", f[1]), ("moins l'intégrale", f[2], "pop"), ("de u prime v", f[3]))
        self.encadrer(f, ACCENT)
        fleche = CurvedArrow(f[0].get_bottom() + DOWN * 0.3, f[3].get_bottom() + DOWN * 0.3, color=ACCENT_FONCE, stroke_width=5, angle=0.6)
        t1 = Text("On échange une intégrale contre une autre,", font_size=34, color=ENCRE).move_to(P(0, -1.75))
        t2 = Text("en espérant qu'elle soit plus simple.", font_size=34, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, -2.45))
        m1 = self.morceaux(t1, [("On échange", "On échange une intégrale"), ("contre une autre", "contre une autre,")])
        self.montrer(m1[0])
        self.au_mot("contre une autre")
        self.play(Create(fleche), FadeIn(m1[1][1], shift=RIGHT * 0.15), run_time=0.5)
        self.montrer(("en espérant", t2))
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def tableau_uv(self, u, du, dv, v, x0, y0, dx=6.7, dy=1.45, fs=44):
        """Les quatre cases : u et v′ à gauche, u′ et v à droite, deux flèches. Renvoie (u, u′, v′, v, flèche du haut, flèche du bas)."""
        mu, mdu = self.F("u(x)=", u, fs=fs), self.F("u'(x)=", du, fs=fs)
        mdv, mv = self.F("v'(x)=", dv, fs=fs), self.F("v(x)=", v, fs=fs)
        self.gauche(mu, y0, x0)
        self.gauche(mdv, y0 - dy, x0)
        self.gauche(mdu, y0, x0 + dx)
        self.gauche(mv, y0 - dy, x0 + dx)
        f1 = Arrow(P(x0 + 3.0, y0), P(x0 + dx - 0.25, y0), color=ACCENT_FONCE, stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.1)
        f2 = Arrow(P(x0 + 3.0, y0 - dy), P(x0 + dx - 0.25, y0 - dy), color=ACCENT_FONCE, stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.1)
        return mu, mdu, mdv, mv, f1, f2

    def ecran_choisir(self):
        self.nouvel_ecran("05-choisir")
        self.titre_ecran("Tout se joue dans le choix", "Tout se joue")
        x = -5.6
        l1 = self.gauche(self.F(r"\int_0^1", "x", r"\,\mathrm{e}^x", r"\,\mathrm{d}x", fs=50), 1.5, x)
        s, b0, b1 = bornes(l1[0])
        l1[1].set_color(ACCENT_FONCE)
        self.montrer(("l'intégrale de 0", s, "ecrit"), ("0 à 1", b0, "pop"), ("1 de x", b1, "pop"), ("x exponentielle", VGroup(l1[1], l1[2], l1[3])))
        mu, mdu, mdv, mv, f1, f2 = self.tableau_uv("x", "1", r"\mathrm{e}^x", r"\mathrm{e}^x", x, -0.2)
        mu[1].set_color(ACCENT_FONCE)
        mdu[1].set_color(VERT_L)
        e1 = Text("sa dérivée est toute simple", font_size=24, color=ACCENT_FONCE).next_to(f1, UP, buff=0.12)
        e2 = Text("on sait la primitiver", font_size=24, color=ACCENT_FONCE).next_to(f2, UP, buff=0.12)
        if e1.width > f1.width - 0.45:               # l'étiquette s'arrête avant la pointe : elle ne touche pas le cadre de u′
            k = (f1.width - 0.45) / e1.width
            e1.scale(k)
            e2.scale(k)
        for e, f in ((e1, f1), (e2, f2)):
            e.next_to(f, UP, buff=0.12).align_to(f, LEFT)
        self.montrer(("on pose u égale x", mu))
        self.au_mot("parce que sa dérivée")
        self.play(GrowArrow(f1), FadeIn(e1), run_time=0.4)
        self.margo_court(mdu.get_right() + RIGHT * 1.05 + UP * 0.1, run_time=0.9)       # ⭐ l'instant clé
        self.montrer(("u prime égale 1", mdu, "pop"))
        self.encadrer(mdu, VERT_L)
        self.montrer(("Et v prime égale", mdv))
        self.au_mot("parce qu'on sait")
        self.play(GrowArrow(f2), FadeIn(e2), run_time=0.4)
        self.montrer(("v égale exponentielle", mv))
        self.margo_rentre(run_time=0.8)
        self.attendre_voix(marge=0.8)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def ecran_calculer(self):
        self.nouvel_ecran("06-calculer")
        self.titre_ecran("On applique la formule", "On applique")
        x = -6.0
        fe = lambda u: u * float(np.exp(u))        # noqa: E731
        g = Graphe((0, 1.3), (0, 3.3), (3.6, -1.2), (6.2, 1.9))
        deco = self.sans_audit(VGroup(g.axes(sw=3, color=ENCRE), g.graduation(1, "1", fs=22, color=GRIS_L)))
        courbe = g.courbe(fe, 0, 1.05, ENCRE, 5)
        a = self.aire(g, 0, 1, fn=fe)
        nomc = self.F(r"y=x\,\mathrm{e}^x", fs=26).next_to(g.G(1.05, fe(1.05)), LEFT, buff=0.2)
        l1 = self.F(r"\int_0^1 x\,\mathrm{e}^x\,\mathrm{d}x", r"=\Big[x\,\mathrm{e}^x\Big]_0^1", r"{}-\int_0^1 1\times\mathrm{e}^x\,\mathrm{d}x", fs=38)
        l1.scale_to_fit_width(min(l1.width, 8.9))
        self.gauche(l1, 1.9, x)
        self.play(FadeIn(l1[0], shift=RIGHT * 0.15), FadeIn(deco), Create(courbe), FadeIn(nomc), FadeIn(a), run_time=0.5)
        self.bring_to_front(courbe)
        l2 = self.gauche(self.F(r"\Big[x\,\mathrm{e}^x\Big]_0^1", r"=1\times\mathrm{e}^1-0\times\mathrm{e}^0", r"=\mathrm{e}", fs=38), 0.5, x)
        l2[2].set_color(ACCENT_FONCE)
        self.au_mot("Le crochet")
        self.play(FadeIn(l1[1], shift=RIGHT * 0.15), FadeIn(l2[0], shift=RIGHT * 0.15), run_time=0.4)
        self.montrer(("entre 0 et 1", l2[1]), ("vaut e", l2[2], "pop"))
        l3 = self.gauche(self.F(r"\int_0^1 \mathrm{e}^x\,\mathrm{d}x", r"=\Big[\mathrm{e}^x\Big]_0^1", r"=\mathrm{e}-1", fs=38), -0.95, x)
        l3[2].set_color(ACCENT_FONCE)
        self.au_mot("La nouvelle intégrale")
        self.play(FadeIn(l1[2], shift=RIGHT * 0.15), run_time=0.35)
        self.montrer(("celle de exponentielle", l3[0]), (("entre 0 et 1", 2), l3[1]), ("vaut e moins 1", l3[2], "pop"))
        t4, m4 = self.t("Résultat :", 34), self.F(r"\mathrm{e}", r"-(\mathrm{e}-1)", r"\ \ =1", fs=46)
        self.sur_ligne(t4, (m4, m4[0][0]), buff=0.3)
        self.gauche(VGroup(t4, m4), -2.35, x)
        m4[2].set_color(VERT_L)
        self.montrer(("Résultat", t4), ("e, moins", m4[0]), ("moins, e moins 1", m4[1]), ("exactement 1", m4[2], "pop"))
        self.encadrer(m4[2], VERT_L)
        self.attendre_voix(marge=0.9)

    # ── 08 ─────────────────────────────────────────────────────────────────
    def ecran_ln(self):
        self.nouvel_ecran("08-ln")
        x = -6.0
        carte = VGroup(self.F(r"u(x)=\ln(x)", fs=28), self.F(r"u'(x)=\frac{1}{x}", fs=28), self.F("v'(x)=1", fs=28), self.F("v(x)=x", fs=28))
        carte.arrange(DOWN, aligned_edge=LEFT, buff=0.22)
        cadre = RoundedRectangle(width=carte.width + 0.6, height=carte.height + 0.5, corner_radius=0.1, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        bloc = VGroup(cadre, carte).move_to(P(4.9, 0.55))
        self.add(bloc)                               # le choix de la question précédente, déjà dit
        self.titre_ecran("Intégrer le logarithme", "Calculons")
        l1 = self.gauche(self.F(r"\int_1^{\mathrm{e}}", r"\ln(x)\,\mathrm{d}x", fs=34), 1.875, x)
        s, b1, be = bornes(l1[0])
        self.montrer(("l'intégrale de 1", s, "ecrit"), ("1 à e", b1, "pop"), ("e de l n", VGroup(be, l1[1])))
        l2 = self.gauche(self.F(r"\Big[x\ln(x)\Big]_1^{\mathrm{e}}", r"=\mathrm{e}\times 1-1\times 0", r"=\mathrm{e}", fs=34), 0.55, x)
        l2[2].set_color(ACCENT_FONCE)
        self.montrer(("Le crochet", l2[0]), ("entre 1 et e", l2[1]), ("vaut e. La", l2[2], "pop"))
        l3 = self.gauche(self.F(r"\int_1^{\mathrm{e}}", r"\frac{1}{x}\times x\,\mathrm{d}x", r"=\int_1^{\mathrm{e}} 1\,\mathrm{d}x", r"=\mathrm{e}-1", fs=34), -0.78, x)
        if l3.width > 9.2:
            l3.scale_to_fit_width(9.2).align_to(P(x, 0), LEFT)
        l3[3].set_color(ACCENT_FONCE)
        self.montrer(("La nouvelle intégrale", l3[0]), ("1 sur x fois x", l3[1]), ("c'est-à-dire de 1", l3[2]), ("elle vaut e moins 1", l3[3], "pop"))
        t4, m4 = self.t("Résultat :", 32), self.F(r"\mathrm{e}-(\mathrm{e}-1)", r"\ \ =1", fs=42)
        self.sur_ligne(t4, (m4, m4[0][0]), buff=0.3)
        self.gauche(VGroup(t4, m4), -1.95, x)
        m4[1].set_color(VERT_L)
        self.montrer(("Résultat", VGroup(t4, m4[0])))
        self.wait(0.2)                               # pas de marque sur ce « 1 » : il suit « Résultat » d'une demi-seconde
        self.play(FadeIn(m4[1], scale=1.3), run_time=0.3)
        self.encadrer(m4[1], VERT_L)
        t5, m5 = self.t("Une primitive de", 30), self.F(r"\ln(x)\,:", r"\quad x\ln(x)", "-x", fs=38)
        self.sur_ligne(t5, m5, buff=0.2)
        self.gauche(VGroup(t5, m5), -2.8, x)
        VGroup(m5[1], m5[2]).set_color(ACCENT_FONCE)
        self.montrer(("Et sans les bornes", VGroup(t5, m5[0])), ("x l n de x, moins", m5[1]), ("moins x", m5[2]))
        self.attendre_voix(marge=0.9)

    # ── 10 ─────────────────────────────────────────────────────────────────
    def ecran_nadia(self):
        self.nouvel_ecran("10-nadia")
        g, ax, noms, grad = self.repere_concentration()
        courbe = g.courbe(c, 0, 6.3, ENCRE, 5)
        self.add(ax, noms, grad, courbe)
        tit = self.col(Text("La dose de Nadia", font_size=32, color=ENCRE, weight=BOLD), 2.05)
        self.au_mot("Retour")
        self.play(FadeIn(tit, shift=RIGHT * 0.15), run_time=0.4)
        l1 = self.col(self.F(r"\int_0^2", r"t\,\mathrm{e}^{-t}\,\mathrm{d}t", fs=42), 0.9)
        s, b0, b2 = bornes(l1[0])
        a = self.aire(g, 0, 2, op=0.35)
        trait = DashedLine(g.G(2, 0), g.G(2, c(2)), color=ACCENT_FONCE, stroke_width=3)
        self.montrer(("Même méthode", s, "ecrit"), ("t fois exponentielle", l1[1]), ("entre 0", b0, "pop"))
        self.au_mot("2 heures")
        self.play(FadeIn(b2, scale=1.3), FadeIn(a), Create(trait), run_time=0.4)
        self.bring_to_front(courbe)
        pose = self.col(self.F(r"u(t)=t,\quad v'(t)=\mathrm{e}^{-t}", fs=28, color=GRIS_L), -0.35)
        self.play(FadeIn(pose), run_time=0.3)
        l2 = self.col(self.F("=1", r"-3\,\mathrm{e}^{-2}", fs=44), -1.1)
        self.montrer(("On trouve 1", l2[0]), ("3 exponentielle de moins 2", l2[1]))
        l3 = self.col(self.F(r"\approx 0{,}59", fs=46, color=VERT_L), -2.05)
        self.montrer(("environ 0,59", l3, "pop"))
        self.encadrer(l3, VERT_L)
        self.attendre_voix(marge=0.9)

    # ── 12 ─────────────────────────────────────────────────────────────────
    def ecran_suite(self):
        self.nouvel_ecran("12-suite")
        d = VGroup(Text("Épisode 6", font_size=36, color=GRIS_L, weight=BOLD), Text("Toute la notion,", font_size=48, color=ENCRE, weight=BOLD),
                   Text("sur un exercice de bac", font_size=44, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, buff=0.3).move_to(P(0, 0.3))
        self.montrer(*self.morceaux(d[0], [("Dans l'épisode", "Épisode"), ("6 : toute", "6")], color=GRIS_L, weight=BOLD),
                     ("toute la notion", d[1]), ("sur un exercice", d[2]))
        self.attendre_voix(marge=0.8)

    # ── les figures des questions ──────────────────────────────────────────
    def rappel(self, *parts, fs=30):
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

    def carte_uv(self, u, dv, fs=30):
        """Le corps d'une carte « u = …, v′ = … », dit en deux fois."""
        m = self.F("u=" + u, r",\;v'=" + dv, fs=fs)
        return self.dits(["u égale", "v prime égale"], [m[0], m[1]])

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        ipp = r"\int_a^b u\,v'=\Big[u\,v\Big]_a^b-\int_a^b u'\,v"
        self.question_garde = ["Comment intégrer", "un produit ?"]
        self.ecran_garde("l'intégration par parties", ["Comment intégrer", "un produit"], figure=self.fig_garde)
        self.ecran_situation()
        self.ecran_idee()
        self.ecran_formule()

        # 04 : la formule
        qa = self.F(r"\textstyle\int_a^b u\,v'", r"\ =\ \dots", fs=40)
        cA = self.F(r"\textstyle [u\,v]_a^b", r"\textstyle{}+\int_a^b u'\,v", fs=33)
        cB = self.F(r"\textstyle [u\,v]_a^b", r"\textstyle{}-\int_a^b u'\,v", fs=33)
        cC = self.F(r"\textstyle [u'\,v']_a^b", fs=33)
        f4 = self.formule_ipp(fs=40)
        f4.scale_to_fit_width(min(f4.width, 7.9))
        self.gauche(f4, -0.1)
        f4[2].set_color(ACCENT_FONCE)
        n4 = self.gauche(Text("Un crochet, un moins, une nouvelle intégrale.", font_size=27, color=VERT_L, weight=BOLD), -1.45)
        n4 = [m for _, m in self.morceaux(n4, [("Un crochet", "Un crochet,"), ("un moins", "un moins,"), ("la nouvelle intégrale", "une nouvelle intégrale.")],
                                          color=VERT_L, weight=BOLD)]
        self.ecran_question(
            "04", [gras("Dans la formule,"), self.dits(["l'intégrale de u v prime", "est égale"], [qa[0], qa[1]])],
            [self.dits(["le crochet", "plus l'intégrale"], [cA[0], cA[1]]), self.dits(["le crochet", "moins l'intégrale"], [cB[0], cB[1]]), cC],
            1, ["Dans la formule", None],
            self.fixes([("Un crochet", VGroup(f4[0], f4[1], n4[0])), ("un moins", VGroup(f4[2], n4[1]), "pop"), ("la nouvelle intégrale", VGroup(f4[3], n4[2]))]),
            figure=lambda: self.rappel(r"(uv)'=u'v+uv'", fs=36))
        self.ecran_choisir()
        self.ecran_calculer()

        # 07 : ln(x) = ln(x) × 1
        q1t, q1m = gras("Pour intégrer"), self.F(r"\ln(x),", fs=38)
        self.sur_ligne(q1t, (q1m, q1m[0][0]), buff=0.2)
        q2t, q2m = gras("on l'écrit"), self.F(r"\ln(x)", r"\times 1.", fs=38)
        self.sur_ligne(q2t, (q2m, q2m[0][0]), buff=0.2)
        a1t, a1m = self.t("Pas de primitive connue de", 30), self.F(r"\ln(x)\,:", fs=36)
        self.sur_ligne(a1t, (a1m, a1m[0][0]), buff=0.2)
        self.gauche(VGroup(a1t, a1m), 0.1)
        a2t, a2m = Text("il ne peut pas être", font_size=30, color=ROUGE_L), self.F("v'.", fs=36, color=ROUGE_L)
        self.sur_ligne(a2t, a2m, buff=0.2)
        self.gauche(VGroup(a2t, a2m), -0.6)
        a3t, a3m = self.t("Sa dérivée est simple :", 30), self.F("u'(x)=", r"\frac{1}{x}", fs=40, color=VERT_L)
        self.sur_ligne(a3t, (a3m, a3m[0][0]), buff=0.25)
        self.gauche(VGroup(a3t, a3m), -1.7)
        self.ecran_question(
            "07", [self.dits(["Pour intégrer", "l n de x"], [q1t, q1m]), self.dits(["on l'écrit", "l n de x fois", "fois 1"], [q2t, q2m[0], q2m[1]]),
                   gras("Que pose-t-on ?")],
            [self.carte_uv(r"\ln(x)", "1"), self.carte_uv("1", r"\ln(x)"), self.carte_uv("x", r"\ln(x)")], 0, [None, None, "Que pose-t-on"],
            self.fixes([("On ne connaît pas", VGroup(a1t, a1m)), ("il ne peut pas", VGroup(a2t, a2m)), ("En revanche", a3t), ("1 sur x", a3m, "pop")]),
            figure=lambda: self.rappel(ipp), croix=[("il ne peut pas", 1), ("il ne peut pas", 2)])
        self.ecran_ln()

        # 09 : x sin(x)
        r1t, r1m = gras("Pour intégrer"), self.F(r"x\sin(x),", fs=38)
        self.sur_ligne(r1t, r1m, buff=0.2)
        c1 = self.gauche(self.t("Comme avec l'exponentielle :", 32), 0.35)
        c2 = self.gauche(self.F("u(x)=x", r"\quad\longrightarrow\quad u'(x)=1", fs=36), -0.6)
        c3 = self.gauche(self.F(r"v'(x)=\sin(x)", r"\quad\longrightarrow\quad v(x)=-\cos(x)", fs=36), -1.6)
        k9 = (XL - 0.45 - GAUCHE) / c3.width          # la réponse reste à gauche des cartes : même échelle pour les deux lignes
        for m9 in (c2, c3):
            m9.scale(k9, about_point=m9.get_left())
        c2[1].set_color(VERT_L)
        c3[1].set_color(VERT_L)
        self.ecran_question(
            "09", [self.dits(["Pour intégrer", "x sinus de x"], [r1t, r1m]), gras("que pose-t-on ?")],
            [self.carte_uv(r"\sin(x)", "x"), self.carte_uv(r"x\sin(x)", "1"), self.carte_uv("x", r"\sin(x)")], 2, [None, "que pose-t-on"],
            self.fixes([("Comme avec", c1), ("on dérive le x", c2[0]), ("qui devient 1", c2[1]), ("et on primitive", c3[0]), ("le sinus", c3[1])]),
            figure=lambda: self.rappel(r"\int_0^1 x\,\mathrm{e}^x\,\mathrm{d}x\ :\quad u(x)=x,\quad v'(x)=\mathrm{e}^x"))
        self.ecran_nadia()
        p2t, p2m, p2f = self.t("On choisit", 36), self.F("u", fs=40, color=ACCENT_FONCE), self.t("pour que sa dérivée simplifie.", 36)
        self.sur_ligne(p2t, p2m, (p2f, p2f[1]), buff=0.18)
        p3m, p3t, p3u = self.F(r"\ln(x)", fs=40, color=ACCENT_FONCE), self.t("se met toujours dans", 36), self.F("u.", fs=40, color=ACCENT_FONCE)
        self.sur_ligne((p3m, p3m[0][0]), p3t, p3u, buff=0.18)
        self.ecran_appris([
            ("Par parties", "Par parties : un crochet,\nmoins une nouvelle intégrale."),
            ("On choisit", VGroup(p2t, p2m, p2f)),
            ("Et l n de x", VGroup(p3m, p3t, p3u))], cle="11-finale")
        self.ecran_suite()
        self.ecran_fin_lycee("13-abonne")
