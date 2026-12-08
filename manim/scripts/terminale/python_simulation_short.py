# python_simulation_short.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 5 : le SHORT 9:16 (4,5 × 8), ardoise, ceinture BLEUE.
# Le gardien de foot qui arrête 20 % des penalties : random() < 0.2 ; le segment [0 ; 1] et la zone [0 ; 0,2] ;
# QCM : 2 fois sur 10 (B) ; commentaire : random() > 0,2.
# Renvoie au paysage python_simulation.py (Sarah, contrôleuse qualité), publié avant lui.
# Voix : manim/voix/terminale-python-simulation-short.json ; marques : python_simulation_short_marques.json.
#
# Clé de voix → écran : 00-garde (le but, 20 %, le test) ; 01-code (segment, zone, if) ; 02-question / 02b-reponse ;
# 03-commentaire ; 04-abonne (fin du 26/11).
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/python_simulation_short.py PythonSimulationShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/python_simulation_short.py PythonSimulationShort -o eleveai-maths-terminale-python-simulation-short --media_dir manim/scripts/terminale/media-python-simulation-short

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from lycee_commun import _muet  # noqa: E402

# les points qui tombent : 10 tirs, 2 dans la zone [0 ; 0,2[ (2 sur 10, comme l'espérance 10 × 0,2)
TIRS = [0.07, 0.15, 0.33, 0.48, 0.56, 0.62, 0.71, 0.8, 0.88, 0.95]
assert sum(x < 0.2 for x in TIRS) == 2 and abs(10 * 0.2 - 2) < 1e-12
assert abs(10 * (1 - 0.2) - 8) < 1e-12          # le commentaire : random() > 0.2 → 8 fois sur 10 (l'arrêt RATÉ : but)


def cons(s, fs=30, color=ENCRE):
    return _muet(Text(s, font="Consolas", font_size=fs, color=color))


class PythonSimulationShort(PythonShort):
    fichier_marques = "python_simulation_short_marques.json"
    nom_voix = "terminale-python-simulation-short"
    ceinture = "bleue"
    titre_short = "Le penalty"
    identite = "Algorithmique et Python · épisode 5 · Maths Tle spé"

    def but(self):
        cadre = VGroup(Line(P(-1.6, 0), P(-1.6, 1.3), color=ENCRE, stroke_width=6),
                       Line(P(-1.6, 1.3), P(1.6, 1.3), color=ENCRE, stroke_width=6),
                       Line(P(1.6, 1.3), P(1.6, 0), color=ENCRE, stroke_width=6))
        filet = VGroup(*[Line(P(x, 0), P(x, 1.3), color=GRIS_L, stroke_width=1, stroke_opacity=0.5) for x in np.arange(-1.3, 1.5, 0.3)],
                       *[Line(P(-1.6, y), P(1.6, y), color=GRIS_L, stroke_width=1, stroke_opacity=0.5) for y in (0.33, 0.66, 0.99)])
        sol = Line(P(-2.0, 0), P(2.0, 0), color=VERT_L, stroke_width=3)
        g = personne(PEAUX[3], "#2b1a0e", ACCENT, s=0.42).move_to(P(0.15, 0.55))
        bras = VGroup(Line(P(-0.2, 0.75), P(-0.65, 1.05), color=ACCENT, stroke_width=8),
                      Line(P(0.5, 0.75), P(0.95, 1.05), color=ACCENT, stroke_width=8))
        ballon = Circle(radius=0.16, fill_color=ENCRE, fill_opacity=1, stroke_color=GRIS_L, stroke_width=2).move_to(P(-0.9, -0.35))
        return VGroup(filet, cadre, sol, bras, g, ballon)

    def construct(self):
        self.decor()
        tete = self.entete()

        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        b = self.but().move_to(P(0, 1.35))
        self.au_mot("gardien")
        self.play(FadeIn(b, shift=UP * 0.15), run_time=0.5)
        l1 = VGroup(self.tt("Il arrête", 32, ENCRE, True), self.tt("20 %", 36, ACCENT_FONCE, True)).arrange(RIGHT, buff=0.18)
        l2 = self.tt("des penalties.", 32, ENCRE, True)
        acc = VGroup(l1, l2).arrange(DOWN, buff=0.12).move_to(P(0, -0.35))
        self.montrer(("20 %", acc))
        paris = self.tt("Tu paries ?", 36, ACCENT_FONCE, True).move_to(P(0, -3.0))
        test = self.code(["random() < 0.2"], fs=34, larg=LS - 0.6).move_to(P(0, -1.75))
        self.montrer(("Tu paries", paris))
        self.au_mot("test Python")
        self.play(FadeIn(test), run_time=0.35)
        self.attendre_voix(marge=0.4)

        # ── 01 : le segment et la zone ─────────────────────────────────────
        self.nouvel_ecran_short("01-code")
        self.play(FadeOut(VGroup(b, acc, paris, test)), run_time=0.35)
        x0, x1, y = -1.8, 1.8, 1.4
        seg = VGroup(Line(P(x0, y), P(x1, y), color=ENCRE, stroke_width=5))
        for x, s in ((x0, "0"), (x1, "1")):
            tr = Line(P(x, y + 0.13), P(x, y - 0.13), color=ENCRE, stroke_width=4)
            seg.add(tr, self.sans_audit(Text(s, font_size=28, color=GRIS_L).next_to(tr, DOWN, buff=0.1)))
        dom = VGroup(Text("random()", font="Consolas", font_size=30, color=ENCRE), self.F(r"\in[0\,;\,1[", fs=32)).arrange(RIGHT, buff=0.15)
        dom.move_to(P(0, 2.05))     # 2,25 collait à « Ceinture bleue » (HD 07/12)
        self.cap(dom)
        self.au_mot("1.")
        self.play(Create(seg), FadeIn(dom, shift=DOWN * 0.1), run_time=0.5)
        xz = x0 + 0.2 * (x1 - x0)
        zone = Line(P(x0, y), P(xz, y), color=ACCENT, stroke_width=16)
        lz = Text("0,2", font_size=28, color=ACCENT_FONCE, weight=BOLD).next_to(P(xz, y), DOWN, buff=0.23)     # sous le segment : les tirs tombent dessus
        c = self.code(["if random() < 0.2:", "    # arrêté !"], fs=30, larg=LS - 0.6).move_to(P(0, -0.3))
        self.au_mot("0,2.")
        self.play(Create(zone), FadeIn(lz), FadeIn(c.cadre), FadeIn(c.l[0], shift=RIGHT * 0.1), run_time=0.45)
        vrai = self.tt("Vrai : le gardien l'arrête.", 28, VERT_L, True).move_to(P(0, -1.45))
        self.au_mot("Si c'est vrai")
        self.play(FadeIn(c.l[1], shift=RIGHT * 0.1), run_time=0.3)
        self.montrer(("le gardien", vrai))
        self.attendre_voix(marge=0.4)

        # ── 02 : la question ───────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        q = VGroup(cons("random() < 0.2", 30), self.tt("est vrai :", 30, ENCRE, True)).arrange(RIGHT, buff=0.18).move_to(P(0, -0.05))
        self.cap(q)
        cartes = self.cartes_short([[("8 fois", "8 fois"), ("10.", "sur 10")], [("2 fois", "2 fois"), ("10.", "sur 10")], "jamais"])
        cartes.move_to(P(0, 0)).align_to(P(0, -0.45), UP)
        self.play(FadeOut(VGroup(c, vrai)), FadeIn(q, shift=UP * 0.1), run_time=0.25)   # la question se lit avec la tête (« Ce test est vrai »)
        tq, pause, rebours = self.question_short("02-question", t0, cartes, 1, 0.6)

        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 1, pause, rebours)
        self.au_mot("zone")
        self.play(Indicate(zone, color=ACCENT, scale_factor=1.15), run_time=0.5)
        bas = VGroup(self.tt("La zone couvre", 30), self.tt("20 %", 32, ACCENT_FONCE, True)).arrange(RIGHT, buff=0.15).move_to(P(0, -3.3))
        self.montrer(("20 %", bas))
        pts = VGroup(*[Dot(P(x0 + v * (x1 - x0), y + 0.2), radius=0.08, color=ACCENT if v < 0.2 else ENCRE,
                           fill_opacity=1 if v < 0.2 else 0.6) for v in TIRS])
        fin = VGroup(self.sur_ligne(self.tt("2 arrêts", 30, VERT_L, True), self.tt("sur 10", 30, VERT_L, True), buff=0.18),
                     self.tt("en moyenne", 26, VERT_L)).arrange(DOWN, buff=0.16).move_to(P(0, -3.36))     # sous la carte C
        self.au_mot("2 penalties")
        self.play(LaggedStart(*[FadeIn(d, shift=DOWN * 0.7) for d in pts], lag_ratio=0.08), FadeOut(bas),
                  FadeIn(fin[0][0], shift=UP * 0.1), run_time=0.8)
        self.au_mot("10,")
        self.play(FadeIn(fin[0][1], shift=UP * 0.1), FadeIn(fin[1], shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.4)

        # ── 03 : le commentaire ────────────────────────────────────────────
        self.nouvel_ecran_short("03-commentaire")
        self.play(FadeOut(VGroup(q, cartes, tq, fin, ok)), run_time=0.3)
        toi = self.tt("Et toi ?", 36, ACCENT_FONCE, True).move_to(P(0, 0.35))
        self.montrer(("Et toi", toi))
        sup = self.code(["random() > 0.2"], fs=34, larg=LS - 0.6).move_to(P(0, -0.55))
        self.au_mot("0,2")
        self.play(FadeIn(sup), run_time=0.35)
        cb = VGroup(self.tt("Vrai combien de fois", 30), self.tt("sur 10 ?", 30)).arrange(DOWN, buff=0.14).move_to(P(0, -1.6))
        self.montrer(("10 ?", cb))
        sim = self.tt("Que simule-t-il ?", 30, ENCRE, True).move_to(P(0, -2.45))
        self.montrer(("Que simule", sim))
        appel = self.appel_commentaire(-3.25)
        self.attendre_voix(marge=0.6)

        # ── 04 : la fin ────────────────────────────────────────────────────
        self.fin_short("04-abonne", [toi, sup, cb, sim, appel, seg, zone, lz, dom, pts])
        del tete
