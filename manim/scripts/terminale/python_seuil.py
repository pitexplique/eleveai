# python_seuil.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 4 (16:9), ceinture BLEUE.
# « Déterminer un seuil » — Karim, plombier-chauffagiste (Les maths des métiers ; métier MANUEL).
# Micro du coach : python_seuil (notion algorithmique_python). L'épisode phare du bac : le programme
# numéroté (Code(..., numeros=True)), les pointillés à compléter (lignes 4, 5, 6) qui se REMPLISSENT au mot.
# Charte lycée (manim/CHARTE-LYCEE.md), fond ARDOISE. Socle : python_commun.py.
# Voix : manim/voix/terminale-python-seuil.json (validée par Frédéric).
#
# Clé de voix → écran :
#   · 00-garde : titre, question, échelle (bleue) ;
#   · 01-situation : Karim, la maison, le thermostat, 20 °C → seuil 17 °C ;
#   · 02-suite : u_0 = 20, u_{n+1} = 0,95 u_n + 0,5 ; 19,5 ; 19,025 ; limite 10 (le graphique) ;
#   · 03-programme : marche() numéroté, lignes 4, 5, 6 en pointillés ;
#   · 04/04b : la condition du while (A : u ≥ 17) → la ligne 4 se remplit « while u >= 17: » ;
#   · 05-completer : lignes 5 et 6 se remplissent ;
#   · 06-suivi : tableau de suivi 20 … 17,35 puis 16,98 < 17, renvoie 7 ;
#   · 07-piege : 7 dizaines de minutes = 70 minutes — ⭐ LE MARGOUILLAT COURT ICI, une seule fois ;
#   · 08/08b : que répondre ? (B : 70 minutes) ;
#   · 09-metier, 10-bac, 11-defi / 11b-correction (tennis : while p < 0.6, seuil renvoie 4),
#     12-finale, 13-suite, 14-abonne.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run manim/scripts/terminale/python_seuil.py PythonSeuilTerminale
# Aperçu : bash scripts/ql-equadiff.sh python_seuil PythonSeuilTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/python_seuil.py PythonSeuilTerminale -o eleveai-maths-terminale-python-seuil --media_dir manim/scripts/terminale/media-python-seuil

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402
from decimal import ROUND_HALF_UP, Decimal  # noqa: E402


# ── les valeurs, vérifiées en Python pur ───────────────────────────────────
def marche():
    n = 0
    u = 20
    while u >= 17:
        u = 0.95 * u + 0.5
        n = n + 1
    return n


def suite_u(n):
    u = 20
    for _ in range(n):
        u = 0.95 * u + 0.5
    return u


def seuil():
    n = 1
    p = 0.5
    while p < 0.6:
        n = n + 1
        p = 0.8 * p + 0.15
    return n


def suite_p(n):
    p = 0.5
    for _ in range(n - 1):
        p = 0.8 * p + 0.15
    return p


U_AFF = ["20", "19,5", "19,03", "18,57", "18,15", "17,74", "17,35", "16,98"]
assert marche() == 7 and seuil() == 4
assert abs(suite_u(1) - 19.5) < 1e-9 and abs(suite_u(2) - 19.025) < 1e-9
_arr = lambda x: str(Decimal(str(round(x, 9))).quantize(Decimal("0.01"), ROUND_HALF_UP)).rstrip("0").rstrip(".")  # noqa: E731
assert [_arr(suite_u(k)).replace(".", ",") for k in range(8)] == U_AFF      # 19,025 → 19,03 (arrondi au plus proche)
assert all(suite_u(k) >= 17 for k in range(7)) and suite_u(7) < 17
assert abs(suite_u(400) - 10) < 1e-6                        # la limite : 0,5 / (1 − 0,95) = 10
assert [round(suite_p(k), 3) for k in (1, 2, 3, 4)] == [0.5, 0.55, 0.59, 0.622]
assert suite_p(3) < 0.6 <= suite_p(4)
assert 7 * 10 == 70

MARCHE = ["def marche():", "    n = 0", "    u = 20", "    while ..........:", "        u = ..........",
          "        n = ..........", "    return n"]
MARCHE_FIN = {3: ("    while u >= 17:", "u >= 17"), 4: ("        u = 0.95*u + 0.5", "0.95*u + 0.5"),
              5: ("        n = n + 1", "n + 1")}
SEUIL = ["def seuil():", "    n = 1", "    p = 0.5", "    while ..........:", "        n = n + 1",
         "        p = 0.8*p + 0.15", "    return n"]


class PythonSeuilTerminale(PythonBase):
    fichier_marques = "python_seuil_marques.json"
    nom_voix = "terminale-python-seuil"
    ceinture = "bleue"
    titre = "Déterminer un seuil"
    identite = "Algorithmique et Python · épisode 4 · Maths Tle spé"
    metier = "Karim, plombier-chauffagiste"

    # ── outils de l'épisode ────────────────────────────────────────────────
    def montrer(self, *items):
        """Comme `montrer`, plus : un mobjet porteur de `_remplir` (une fonction) remplit des pointillés au mot."""
        for it in items:
            r = getattr(it[1], "_remplir", None)
            if r is None:
                super().montrer(it)
                continue
            ext = it[0]
            if isinstance(ext, tuple):
                self.au_mot(*ext)
            elif ext:
                self.au_mot(ext)
            r()

    def remplissage(self, f):
        m = VMobject()
        m._fixe = True
        m._remplir = f
        return m

    def code_marche(self, fs, remplies=()):
        """Le programme du bac, numéroté ; `remplies` : les lignes déjà complétées. Le cadre est à la largeur
        du programme COMPLET (la ligne 5 complétée est plus longue que ses pointillés)."""
        ref = Code([MARCHE_FIN.get(k, (s,))[0] for k, s in enumerate(MARCHE)], fs=fs, numeros=True)
        c = Code(MARCHE, fs=fs, numeros=True)
        c.cadre.stretch_to_fit_width(ref.cadre.width, about_edge=LEFT)
        for k in remplies:
            src, acc = MARCHE_FIN[k]
            neuve = c.ligne_neuve(k, src, acc)
            c.l.submobjects[k] = neuve
            c.src[k] = src
        return c

    def thermometre(self, x, y_bas, h=3.4, t_haut=20.0, tmin=8.0, tmax=22.0):
        """Un thermomètre (bulbe en bas, à y_bas). `g.Y(T)` : la hauteur de la graduation T ;
        `g.colonne` : le liquide."""
        tube = RoundedRectangle(width=0.42, height=h, corner_radius=0.21, stroke_color=ENCRE, stroke_width=3,
                                fill_color=CODE_FOND, fill_opacity=1)
        tube.move_to(P(x, y_bas + 0.3 + h / 2))
        bulbe = Circle(radius=0.36, stroke_color=ENCRE, stroke_width=3, fill_color=ROUGE_L, fill_opacity=1).move_to(P(x, y_bas + 0.3))
        y0 = y_bas + 0.55
        Y = lambda T: y0 + (T - tmin) / (tmax - tmin) * (h - 0.55)  # noqa: E731
        colonne = Rectangle(width=0.2, height=Y(t_haut) - (y_bas + 0.3), fill_color=ROUGE_L, fill_opacity=1,
                            stroke_width=0).align_to(P(0, y_bas + 0.3), DOWN).set_x(x)
        g = VGroup(tube, colonne, bulbe)
        g.Y, g.colonne, g.x, g.bas = Y, colonne, x, y_bas + 0.3
        return g

    def niveau(self, th, T):
        return th.colonne.animate.stretch_to_fit_height(th.Y(T) - th.bas, about_edge=DOWN)

    def karim(self, x, y):
        p = personne(PEAUX[1], "#1f1307", "#c2410c", s=0.85)
        nom = VGroup(Text("Karim", font_size=36, color=ENCRE, weight=BOLD),
                     self.t("plombier-chauffagiste", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        return VGroup(p, nom).arrange(RIGHT, buff=0.3).move_to(P(x, y))

    def apres(self, texte, f, base, buff=0.18):
        """Un texte puis une formule, sur la même ligne de base ; `base(f)` : la ligne de base de la formule."""
        f.next_to(texte, RIGHT, buff=buff)
        f.shift(UP * (texte[0].get_bottom()[1] - base(f)))
        return VGroup(texte, f)

    @staticmethod
    def base_chiffre(k):
        return lambda f: f[0][k].get_bottom()[1]

    @staticmethod
    def base_p(f):
        """La ligne de base d'une formule qui commence par p (lettre à jambage) : le bas de sa panse."""
        p = f[0][0]
        return p.get_top()[1] - 0.69 * p.height

    def fig_code(self, fs=28, remplies=(), cle=None):
        c = self.code_marche(fs, remplies)
        c.align_to(P(0, 2.6), UP).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(c), run_time=0.4)
        if cle:
            setattr(self, cle, c)
        return c.get_bottom()[1]

    # ── 00 ─────────────────────────────────────────────────────────────────
    def figure_garde(self):
        th = self.thermometre(-4.6, -1.35, h=2.7)     # au-dessus de l'échelle des ceintures
        self.play(FadeIn(th), run_time=0.5)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        self.montrer(("Voici Karim", self.karim(-4.0, 1.75)))
        # la pièce : un mur, un radiateur, le boîtier du thermostat
        maison = VGroup(Polygon(P(-2.6, -2.4), P(1.4, -2.4), P(1.4, 0.4), P(-0.6, 1.6), P(-2.6, 0.4),
                                stroke_color=ENCRE, stroke_width=4))
        rad = VGroup(*[RoundedRectangle(width=0.26, height=1.1, corner_radius=0.1, stroke_color=ENCRE, stroke_width=2.5,
                                        fill_color=CODE_FOND, fill_opacity=1).move_to(P(-1.9 + 0.32 * k, -1.65)) for k in range(4)])
        chaleur = VGroup(*[CubicBezier(P(x, -0.95), P(x + 0.15, -0.7), P(x - 0.15, -0.5), P(x, -0.25))
                           .set_stroke(ACCENT, width=3) for x in (-1.75, -1.35, -0.95)])
        boitier = VGroup(RoundedRectangle(width=0.7, height=0.9, corner_radius=0.08, stroke_color=ENCRE, stroke_width=3,
                                          fill_color=CODE_FOND, fill_opacity=1),
                         Circle(radius=0.2, stroke_color=EAU, stroke_width=3)).move_to(P(0.6, -0.4))
        boitier[1].move_to(boitier[0])
        VGroup(maison, rad, chaleur, boitier).shift(RIGHT * 0.55)    # la question, à gauche, ne touche pas le mur
        self.montrer(("un thermostat", VGroup(maison, rad, chaleur, boitier)))
        self.au_mot("Quand le chauffage s'arrête")
        self.play(FadeOut(chaleur), rad.animate.set_stroke(GRIS_L), run_time=0.5)
        th = self.thermometre(3.4, -2.6, h=4.0)
        l20 = Text("20 °C", font_size=34, color=ENCRE, weight=BOLD).next_to(P(3.7, th.Y(20)), RIGHT, buff=0.2)
        self.montrer(("20 degrés", VGroup(th, l20)))
        fl = Arrow(P(2.6, th.Y(20)), P(2.6, th.Y(17.6)), buff=0, color=EAU, stroke_width=5)
        self.au_mot("elle refroidit")
        self.play(self.niveau(th, 18.3), GrowArrow(fl), l20.animate.set_color(GRIS_L), run_time=1.2)
        ligne17 = DashedLine(P(2.9, th.Y(17)), P(3.9, th.Y(17)), color=ACCENT, stroke_width=4, dash_length=0.1)
        l17 = VGroup(Text("17 °C", font_size=34, color=ACCENT_FONCE, weight=BOLD),
                     self.t("on rallume", 28, ACCENT_FONCE)).arrange(DOWN, aligned_edge=LEFT, buff=0.06)
        l17.next_to(P(3.95, th.Y(17)), RIGHT, buff=0.2)
        l17.shift(UP * (th.Y(17) - l17[0].get_y()))            # « 17 °C » face à sa ligne, loin de « 20 °C »
        self.au_mot("17 degrés")
        self.play(Create(ligne17), FadeIn(l17, shift=RIGHT * 0.15), run_time=0.45)
        q = VGroup(*[Text(s, font_size=34, color=ACCENT_FONCE, weight=BOLD) for s in ("Au bout de", "combien", "de temps ?")])
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.1)          # en trois lignes : « combien » touchait le mur
        q.move_to(P(0, 0.1)).align_to(P(-6.2, 0), LEFT)
        self.montrer(("au bout de combien", q))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_suite_u(self):
        self.nouvel_ecran("02-suite")
        self.tit("La température, une suite", "On mesure")
        x = -6.2
        m1 = self.t("Une mesure toutes les dix minutes.", 32).move_to(P(0, 1.95)).align_to(P(x, 0), LEFT)
        self.montrer(("toutes les dix", m1))
        f0 = self.F("u_0=20", fs=38).move_to(P(0, 1.1)).align_to(P(x, 0), LEFT)
        self.montrer(("u indice 0", f0))
        f1 = self.F("u_{n+1}=", r"0{,}95\,u_n", r"+0{,}5", fs=38).move_to(P(0, 0.25)).align_to(P(x, 0), LEFT)
        self.montrer(("u indice n plus 1", f1[0]), ("0,95 fois", f1[1]), ("plus 0,5", f1[2]))
        self.encadrer(VGroup(f0, f1), ACCENT)
        d1 = self.sur_ligne(self.F("u_n", fs=30), self.t(": la température après", 30))
        d2 = self.t("n dizaines de minutes", 30)
        dd = VGroup(d1, d2).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to(P(0, -0.95)).align_to(P(x, 0), LEFT)
        self.montrer(("u indice n est", dd))
        # le graphique
        g = Graphe((0, 42), (8, 21), (1.5, -2.75), (6.2, 1.8))   # à 1,0 le « 20 » frôlait « minutes. »
        ax = g.axes(sw=3, color=ENCRE)
        n_lab = _muet(Text("n", font="Consolas", font_size=28, color=GRIS_L).next_to(g.G(42, 8), DOWN, buff=0.12))
        grads = VGroup()
        for T in (10, 15, 20):
            grads.add(Line(g.G(0, T) + LEFT * 0.08, g.G(0, T) + RIGHT * 0.08, color=GRIS_L, stroke_width=2),
                      Text(str(T), font_size=24, color=GRIS_L).next_to(g.G(0, T), LEFT, buff=0.12))
        _muet(grads)
        pts = VGroup(*[Dot(g.G(k, suite_u(k)), radius=0.05, color=ENCRE) for k in range(0, 41, 2)])
        self.au_mot("Elle baisse")
        self.play(FadeIn(ax), FadeIn(grads), FadeIn(n_lab), LaggedStart(*[FadeIn(p, scale=0.5) for p in pts], lag_ratio=0.15),
                  run_time=0.8)
        v = VGroup(Text("20", font_size=34, color=ENCRE), Text("→", font_size=34, color=GRIS_L), Text("19,5", font_size=34, color=ENCRE))
        v2 = VGroup(Text("→", font_size=34, color=GRIS_L), Text("19,025", font_size=34, color=ENCRE))
        v3 = VGroup(Text("→ …  →", font_size=34, color=GRIS_L), Text("10", font_size=34, color=ACCENT_FONCE, weight=BOLD))
        for grp in (v, v2, v3):
            grp.arrange(RIGHT, buff=0.18)
        VGroup(v, v2, v3).arrange(RIGHT, buff=0.18).move_to(P(0, -2.25)).align_to(P(x, 0), LEFT)
        self.montrer(("19,5, puis", v), ("19,025, et", v2))
        dehors = DashedLine(g.G(0, 10), g.G(41, 10), color=ACCENT, stroke_width=4, dash_length=0.12)
        lab = self.t("dehors", 28, ACCENT_FONCE).next_to(g.G(41, 10), DOWN, buff=0.1).align_to(g.G(41, 10), RIGHT)
        self.au_mot("10, la température")
        self.play(FadeIn(v3, shift=RIGHT * 0.15), Create(dehors), run_time=0.45)
        self.montrer(("dehors", lab))
        self.attendre_voix(marge=0.8)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_programme(self):
        self.nouvel_ecran("03-programme")
        self.tit("Le programme, comme au bac", "Voici le programme")
        c = self.code_marche(36).move_to(P(-2.6, -0.4))
        self.poser_code(c)
        self.taper(c, [("Ligne 1", 0), ("Ligne 2", 1), ("Ligne 3", 2)])
        self.taper(c, [("Les lignes 4", [3, 4, 5])])
        acc = Brace(VGroup(*c.l[3:6]), RIGHT, color=ACCENT)
        acc.set_x(c.cadre.get_right()[0] + 0.2 + acc.width / 2)
        note = VGroup(self.t("À compléter :", 32, ACCENT_FONCE), Text("lignes 4, 5 et 6", font_size=32, color=ACCENT_FONCE, weight=BOLD))
        note.arrange(DOWN, aligned_edge=LEFT, buff=0.1).next_to(acc, RIGHT, buff=0.25)
        self.au_mot("6 sont en pointillés")
        self.play(GrowFromCenter(acc), FadeIn(note, shift=RIGHT * 0.15), run_time=0.45)
        self.taper(c, [("Ligne 7", 6)])
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_completer(self):
        self.nouvel_ecran("05-completer")
        self.tit("Le corps de la boucle", "Ligne 5")
        c = self.code_marche(32, remplies=(3,))
        c.move_to(P(0, -0.2)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(c), run_time=0.3)
        b = self.surligner(c, 4)
        self.au_mot("0,95 étoile")
        self.remplir(c, 4, *MARCHE_FIN[4])
        x = 1.3
        e1 = self.t("la température suivante :", 30).move_to(P(0, 1.2)).align_to(P(x, 0), LEFT)
        f1 = self.F(r"u_{n+1}=0{,}95\,u_n+0{,}5", fs=32, color=ACCENT_FONCE).next_to(e1, DOWN, buff=0.2).align_to(e1, LEFT)
        self.montrer(("on calcule", VGroup(e1, f1)))
        self.au_mot("Ligne 6")
        b = self.surligner(c, 5, b)
        self.au_mot("n égale n plus 1")
        self.remplir(c, 5, *MARCHE_FIN[5])
        e2 = VGroup(self.t("une dizaine de minutes", 30), self.t("de plus", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        e2.move_to(P(0, -0.6)).align_to(P(x, 0), LEFT)
        self.montrer(("on compte une dizaine", e2))
        fin = Text("Le programme est complet.", font_size=34, color=VERT_L, weight=BOLD).next_to(c, DOWN, buff=0.3).align_to(c, LEFT)
        self.au_mot("Le programme est complet")
        self.play(FadeOut(b), FadeIn(fin, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix(marge=0.8)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def ecran_suivi(self):
        self.nouvel_ecran("06-suivi")
        self.tit("Le tableau de suivi", "Lançons marche")
        c = self.code_marche(26, remplies=(3, 4, 5))
        c.align_to(P(0, 2.55), UP).align_to(P(-6.2, 0), LEFT)
        appel = Text("marche()", font="Consolas", font_size=32, color=ENCRE).next_to(c, DOWN, buff=0.3).align_to(c, LEFT)
        sortie = self.console("7").next_to(appel, RIGHT, buff=0.4)
        self.play(FadeIn(c), FadeIn(appel), run_time=0.4)
        tab = self.tableau(["n", "u"], 8, larg_col=1.6, haut=0.5).move_to(P(3.3, -0.55))
        self.au_mot("Les températures")
        b = self.surligner(c, 3)
        self.play(FadeIn(tab), run_time=0.3)
        exts = ["20, 19,5", "19,5, 19,03", "19,03, 18,57", "18,57, 18,15", "18,15, 17,74", "17,74, 17,35", "17,35. Toujours"]
        for r, (ext, val) in enumerate(zip(exts, U_AFF), start=1):
            nn = self.valeur(tab, r, 0, str(r - 1), GRIS_L, audit=False)
            uu = self.valeur(tab, r, 1, val)
            self.au_mot(ext)
            self.play(FadeIn(nn), FadeIn(uu, scale=1.2), run_time=0.25)
        n1 = VGroup(Text("17 ou plus", font_size=30, color=ENCRE, weight=BOLD), self.t(": on continue", 30)).arrange(RIGHT, buff=0.15)
        n1.next_to(VGroup(appel, sortie), DOWN, buff=0.25).align_to(c, LEFT)
        self.montrer(("17 ou plus", n1))
        nn = self.valeur(tab, 8, 0, "7", GRIS_L, audit=False)
        uu = self.valeur(tab, 8, 1, U_AFF[7], ROUGE_L)
        self.au_mot("16,98 : sous")
        self.play(FadeIn(nn), FadeIn(uu, scale=1.3), run_time=0.3)
        n2 = VGroup(Text("16,98 < 17", font_size=30, color=ROUGE_L, weight=BOLD), self.t(": la boucle s'arrête", 30)).arrange(RIGHT, buff=0.15)
        n2.next_to(n1, DOWN, buff=0.15).align_to(c, LEFT)
        self.montrer(("17 ! La boucle", n2))
        b = self.surligner(c, 6, b, color=VERT_L)
        cad = Rectangle(width=tab.width - 0.08, height=0.44, color=VERT_L, stroke_width=3).move_to((tab.get_x(), uu.get_y(), 0))
        self.au_mot("7.")
        self.play(FadeIn(sortie, scale=1.3), Create(cad), run_time=0.35)
        self.attendre_voix(marge=0.8)

    # ── 07 : le piège ──────────────────────────────────────────────────────
    def ecran_piege(self):
        self.nouvel_ecran("07-piege")
        self.tit("Le piège : quelle unité ?", "Voilà le piège")
        appel = Text("marche()", font="Consolas", font_size=32, color=ENCRE).move_to(P(0, 1.75)).align_to(P(-6.0, 0), LEFT)
        self.play(FadeIn(appel), run_time=0.3)
        sortie = self.console("7").next_to(appel, RIGHT, buff=0.4)
        self.montrer(("7, mais", sortie, "pop"))
        quoi = Text("7 quoi ?", font_size=44, color=ACCENT_FONCE, weight=BOLD).next_to(sortie, RIGHT, buff=0.6)
        self.montrer(("7 quoi", quoi, "pop"))
        n_c = VGroup(Text("n", font="Consolas", font_size=34, color=EAU, weight=BOLD),
                     self.t("compte des dizaines de minutes.", 34)).arrange(RIGHT, buff=0.2)
        n_c.move_to(P(0, 0.75)).align_to(P(-6.0, 0), LEFT)
        self.montrer(("n compte", n_c))
        blocs = VGroup(*[RoundedRectangle(width=0.78, height=0.55, corner_radius=0.06, stroke_color=EAU, stroke_width=2.5,
                                          fill_color=EAU, fill_opacity=0.25) for _ in range(7)]).arrange(RIGHT, buff=0.08)
        blocs.move_to(P(0, -0.6)).align_to(P(-6.0, 0), LEFT)
        lb = Text("7 dizaines de minutes", font_size=30, color=ENCRE).next_to(blocs, UP, buff=0.12).align_to(blocs, LEFT)
        self.au_mot("7 dizaines")
        self.play(LaggedStart(*[FadeIn(bl, shift=RIGHT * 0.1) for bl in blocs], lag_ratio=0.2), FadeIn(lb), run_time=0.7)
        acc = Brace(blocs, DOWN, color=VERT_L, buff=0.1)
        r70 = Text("70 minutes", font_size=40, color=VERT_L, weight=BOLD).next_to(acc, DOWN, buff=0.12)
        self.au_mot("70 minutes")
        self.play(GrowFromCenter(acc), FadeIn(r70, scale=1.3), run_time=0.4)
        faux = Text("7 minutes", font_size=40, color=ROUGE_L, weight=BOLD).move_to(P(3.6, r70.get_y()))
        barre = Line(faux.get_left() + LEFT * 0.1, faux.get_right() + RIGHT * 0.1, color=ROUGE_L, stroke_width=5)
        self.au_mot("7 minutes.")
        self.play(FadeIn(faux, scale=1.2), run_time=0.3)
        self.play(Create(barre), run_time=0.3)
        self.margo_court(faux.get_top() + UP * 0.45 + RIGHT * 0.3, run_time=1.0)   # ⭐ l'instant clé
        bac = Text("Au bac : relis toujours ce que compte n.", font_size=34, color=ACCENT_FONCE, weight=BOLD).move_to(P(-0.4, -2.65))
        self.montrer(("relis toujours", bac))
        self.margo_rentre(run_time=0.9)
        self.attendre_voix(marge=0.8)

    # ── 09 et 10 ───────────────────────────────────────────────────────────
    def ecran_metier(self):
        self.nouvel_ecran("09-metier")
        self.tit("La réponse de Karim", "Karim a sa réponse")
        k = self.karim(-3.9, 1.2)
        self.play(FadeIn(k), run_time=0.3)
        th = self.thermometre(4.2, -2.6, h=4.0)
        th.colonne.stretch_to_fit_height(th.Y(17) - th.bas, about_edge=DOWN)
        l17 = DashedLine(P(3.7, th.Y(17)), P(4.7, th.Y(17)), color=ACCENT, stroke_width=4, dash_length=0.1)
        self.play(FadeIn(th), Create(l17), run_time=0.4)
        a1 = self.t("Le chauffage se rallume", 36).move_to(P(0, -0.3)).align_to(P(-6.0, 0), LEFT)
        a2 = VGroup(Text("70 minutes", font_size=40, color=ACCENT_FONCE, weight=BOLD), self.t("après s'être arrêté.", 36)).arrange(RIGHT, buff=0.2)
        a2.next_to(a1, DOWN, buff=0.2).align_to(a1, LEFT)
        self.montrer(("le chauffage se rallume", a1), ("70 minutes après", a2, "pop"))
        a3 = self.t("Il règle son thermostat en connaissance de cause.", 30, GRIS_L).next_to(a2, DOWN, buff=0.45).align_to(a1, LEFT)
        self.montrer(("Il peut régler", a3))
        self.attendre_voix(marge=0.8)

    def ecran_bac(self):
        self.nouvel_ecran("10-bac")
        self.tit("Au bac : un seuil", "Au bac")
        x = -6.0
        lignes = []
        for k, (ext, morceaux) in enumerate((
                ("la condition du while", ["La condition du while :", "le contraire du seuil cherché."]),
                ("Dans la boucle", ["Dans la boucle : le terme suivant,"]),
                ("on interprète", ["On interprète la valeur renvoyée,", "avec la bonne unité."])), start=1):
            txt = VGroup(*[self.t(s, 34) for s in morceaux]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
            ligne = VGroup(self.pastille_num(k, ACCENT), txt).arrange(RIGHT, buff=0.3, aligned_edge=UP)
            lignes.append((ext, ligne))
        lignes.insert(2, ("1 au compteur", VGroup(self.t("puis le compteur", 34), Text("+ 1", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.2)))
        y = 1.9
        for i, (ext, m) in enumerate(lignes):
            m.move_to(P(0, y - m.height / 2)).align_to(P(x + (0.78 if i == 2 else 0), 0), LEFT)
            y -= m.height + (0.16 if i == 1 else 0.45)
        self.montrer(*lignes)
        self.attendre_voix(marge=0.8)

    # ── 11 : le défi ───────────────────────────────────────────────────────
    def code_seuil(self, fs=28):
        ref = Code([s if k != 3 else "    while p < 0.6:" for k, s in enumerate(SEUIL)], fs=fs, numeros=True)
        c = Code(SEUIL, fs=fs, numeros=True)
        c.cadre.stretch_to_fit_width(max(ref.cadre.width, c.cadre.width), about_edge=LEFT)
        return c

    def defi(self):
        cd = self.code_seuil(26)             # en 28, la 2e étape touchait « Mets pause, et cherche ! »
        cd.align_to(P(0, 2.45), UP).align_to(P(-6.2, 0), LEFT)
        cd._fixe = True
        x = 0.15
        L1 = self.t("Le premier service d'une joueuse :", 30)
        fp = self.F("p_n", fs=30)
        L2t = self.t(": la probabilité qu'il passe", 30).next_to(fp, RIGHT, buff=0.15)
        L2t.shift(UP * (self.base_p(fp) - L2t[0].get_bottom()[1]))
        L2 = VGroup(fp, L2t)
        L3 = self.t("au match numéro n.", 30)
        L4 = self.F(r"p_1=0{,}5", fs=32)
        L5 = self.F("p_{n+1}=", r"0{,}8\,p_n", r"+0{,}15", fs=32)
        L6 = self.apres(self.t("Le premier match où", 30), self.F(r"p_n\geqslant 0{,}6", fs=32, color=ACCENT_FONCE), self.base_chiffre(3))
        d1 = VGroup(self.pastille_num(1, ACCENT), self.t("Complète la condition du while.", 28)).arrange(RIGHT, buff=0.2)
        d2 = VGroup(self.pastille_num(2, ACCENT), self.t("Que renvoie seuil() ?", 28)).arrange(RIGHT, buff=0.2)
        y = 2.25
        for m, gap in ((L1, 0.2), (L2, 0.08), (L3, 0.25), (L4, 0.2), (L5, 0.3), (L6, 0)):
            m.move_to(P(0, y - m.height / 2)).align_to(P(x, 0), LEFT)
            y -= m.height + gap
            m._fixe = True
        # les deux étapes sous le programme, à gauche : à droite, la 2e touchait « Mets pause, et cherche ! »
        d1.move_to(P(0, cd.get_bottom()[1] - 0.2 - d1.height / 2)).align_to(P(-6.2, 0), LEFT)
        d2.move_to(P(0, d1.get_bottom()[1] - 0.1 - d2.height / 2)).align_to(P(-6.2, 0), LEFT)
        d1._fixe = d2._fixe = True
        for m in (L5[0], L5[1], L5[2]):
            m._fixe = True
        self.ecran_defi("11", [
            ("Une joueuse de tennis", L1), ("p indice n est", L2), ("au match numéro", L3),
            ("p indice 1 égale", L4), ("p indice n plus 1", L5[0]), ("0,8 p indice n", L5[1]), ("plus 0,15. def", L5[2]),
            ([("def seuil", 0), ("n égale 1", 1), ("p égale 0,5", 2), ("Tant que pointillés", 3), ("n égale n plus 1", 4),
              ("0,8 étoile p", 5), ("return n", 6)], cd),
            ("On cherche le premier", L6), ("Première étape", d1), ("Deuxième étape", d2)])

    def correction(self):
        c = self.code_seuil(26)
        c.align_to(P(0, 2.45), UP).align_to(P(-6.2, 0), LEFT)
        c._fixe = True
        x = 0.5
        c1 = self.apres(self.t("On cherche", 30), self.F(r"p\geqslant 0{,}6", fs=32), self.base_chiffre(2))
        c2 = self.apres(self.t("donc on tourne tant que", 30), self.F(r"p<0{,}6", fs=32, color=ACCENT_FONCE), self.base_chiffre(2))
        c1.move_to(P(0, 2.05)).align_to(P(x, 0), LEFT)
        c2.move_to(P(0, 1.4)).align_to(P(x, 0), LEFT)
        tab = self.tableau(["n", "p"], 4, larg_col=1.5, haut=0.5).move_to(P(3.0, -0.45))
        rang = []
        for r, (ext, val) in enumerate((("0,5, puis", "0,5"), ("0,55", "0,55"), ("0,59", "0,59"), ("0,622", "0,622")), start=1):
            g = VGroup(self.valeur(tab, r, 0, str(r), GRIS_L, audit=False),
                       self.valeur(tab, r, 1, val, VERT_L if r == 4 else ENCRE))
            rang.append((ext, g))
        appel = VGroup(Text("seuil()", font="Consolas", font_size=32, color=ENCRE))
        appel.next_to(c, DOWN, buff=0.4).align_to(c, LEFT)
        sortie = self.console("4").next_to(appel, RIGHT, buff=0.4)
        concl = VGroup(self.t("À partir du match n° 4 :", 32), Text("au moins 6 fois sur 10.", font_size=32, color=VERT_L, weight=BOLD))
        concl.arrange(RIGHT, buff=0.2).move_to(P(0, -2.65)).align_to(P(-6.0, 0), LEFT)
        for m in (c1, c2, tab, appel, sortie, concl):
            m._fixe = True
        for _, g in rang:
            g._fixe = True
        fill = self.remplissage(lambda: self.remplir(c, 3, "    while p < 0.6:", accent="p < 0.6"))
        self.ecran_correction("11", [(None, c), ("On cherche p", c1), ("donc on tourne", c2),
                                     ("inférieur à 0,6", fill), ("Les valeurs", tab), *rang,
                                     ("seuil renvoie", appel), ("4 : à partir", sortie), ("10.", concl)])

    # ── la vidéo ───────────────────────────────────────────────────────────
    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Quand le chauffage", "se remet-il en marche ?"]
        self.ecran_garde("Déterminer un seuil", ["Quand le chauffage", "se remet-il"], figure=self.figure_garde)
        self.ecran_situation()
        self.ecran_suite_u()
        self.ecran_programme()
        # 04 : la condition du while ; la ligne 4 se remplit à la réponse
        bas = 2.6 - self.code_marche(28).height
        r1 = self.t("Le while : le contraire de ce qu'on cherche.", 28)
        r1.move_to(P(0, bas - 0.35 - r1.height / 2)).align_to(P(GAUCHE, 0), LEFT)
        r2a = self.sur_ligne(self.t("On cherche", 28), self.F("u<17", fs=28))
        r2b = self.sur_ligne(self.t("donc on tourne tant que", 28), self.F(r"u\geqslant 17", fs=28, color=ACCENT_FONCE))
        r2a.move_to(P(0, r1.get_bottom()[1] - 0.18 - r2a.height / 2)).align_to(P(GAUCHE, 0), LEFT)
        r2b.move_to(P(0, r2a.get_bottom()[1] - 0.18 - r2b.height / 2)).align_to(P(GAUCHE, 0), LEFT)
        fill4 = self.remplissage(lambda: self.remplir(self._c04, 3, *MARCHE_FIN[3]))
        self.ecran_question("04", [gras("Ligne 4 : la condition"), gras("du while est…")],
                            [self.F(r"u\geqslant 17", fs=34), self.F("u<17", fs=34), self.F("u=17", fs=34)], 0,
                            ["4, la condition", "du while"],
                            self.fixes([("c'est le contraire", r1), ("17, donc", r2a), ("tant que u est", r2b), ("égal à 17.", fill4)]),
                            figure=lambda: self.fig_code(28, cle="_c04"))
        self.ecran_completer()
        self.ecran_suivi()
        self.ecran_piege()
        # 08 : que répondre ?
        s0 = self.t("Des dizaines de minutes :", 30)
        s1 = self.sur_ligne(self.F(r"7\times 10=70", fs=30), self.t("minutes.", 30))
        s2 = VGroup(self.t("Le premier instant sous", 30), Text("17 °C.", font_size=30, color=VERT_L, weight=BOLD)).arrange(RIGHT, buff=0.15)
        self.ecran_question("08", [Text("marche() renvoie 7.", font="Consolas", font_size=32, color=ENCRE, weight=BOLD),
                                   gras("Que faut-il répondre ?")],
                            ["7 °C", [("70 minutes", "70 minutes")], "7 minutes"], 1,   # « 70 » écrit quand il est dit
                            ["7. Que", "Que faut-il"],
                            [("des dizaines de minutes", s0), ("70 minutes.", s1), ("17 degrés", s2)],
                            figure=lambda: self.fig_code(28, remplies=(3, 4, 5)))
        self.ecran_metier()
        self.ecran_bac()
        self.defi()
        self.correction()
        self.ecran_appris([
            ("Pour un seuil", "Pour un seuil : une boucle while\net un compteur."),
            ("La condition du while", "La condition du while est le contraire\nde ce qu'on cherche."),
            ("1. Et on", "À chaque tour : le terme suivant,\npuis le compteur + 1."),
            ("interprète le résultat","On interprète le résultat dans le contexte,\navec la bonne unité.")], cle="12-finale")
        self.ecran_suite("13-suite", ["l'épisode suivant", "simuler le hasard"],
                         [self.sans_audit(Text("Épisode 5", font_size=34, color=GRIS_L, weight=BOLD)),
                          Text("Simuler le hasard avec Python", font_size=44, color=ENCRE, weight=BOLD)])
        self.ecran_fin_lycee("14-abonne")
