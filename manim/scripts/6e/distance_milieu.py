# distance_milieu.py
# EleveAI — Maths 6e — série « 6e fin », lot 1 DISTANCES, épisode 02 : LE MILIEU D'UN SEGMENT
# (micro distance_milieu), AVEC VOIX. Paysage 16:9, CEINTURE VERTE.
# Short jumeau : 6e-distance-milieu-short (Ti Margo sur la branche : à égale distance, mais pas au milieu).
# Décor et métier : Nora, URBANISTE (l'arrêt de bus entre deux quartiers).
# Écrans : garde (00), Nora (01), les deux conditions (02), la rue de 800 m → 400 m (03), construire :
# 9 cm → 4,5 cm (04), QUESTION 1 (05, réponse C : 6 cm), piège P hors du segment (06), QUESTION 2 (07,
# réponse A : 9 cm), défi (08 : 350 / 450 → déplacer de 50 m vers B), appris (09), fin du 26/11 (10).
# Voix : manim/voix/6e-distance-milieu.json (validée le 30/11, Julie, débit −6) ;
# marques : distance_milieu_marques.json (python manim/scripts/6e/aire_surface_marques.py distance:milieu).
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/distance_milieu.py DistanceMilieu6e
# python -m manim render -qh --disable_caching manim/scripts/6e/distance_milieu.py DistanceMilieu6e -o eleveai-maths-6e-distance-milieu --media_dir manim/scripts/6e/media-distance-02
# Sortie : manim/sorties/6e/maths/distance/02-milieu/eleveai-maths-6e-distance-milieu.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from distance_6e_commun import *  # noqa: E402,F403

RUE_C, RUE_B = "#475569", "#1e293b"


def maison(s=1.0, mur="#fde68a", toit="#b91c1c"):
    m = Square(0.7 * s, fill_color=mur, fill_opacity=1, stroke_color="#78350f", stroke_width=2)
    t = Triangle(fill_color=toit, fill_opacity=1, stroke_width=0).stretch_to_fit_width(0.9 * s) \
        .stretch_to_fit_height(0.45 * s).next_to(m, UP, buff=0)
    porte = Rectangle(width=0.18 * s, height=0.3 * s, fill_color="#78350f", fill_opacity=1, stroke_width=0) \
        .align_to(m, DOWN)
    return VGroup(m, t, porte)


def quartier(s=1.0):
    return VGroup(maison(s), maison(0.8 * s, "#bfdbfe", "#1e40af").shift(RIGHT * 0.75 * s + DOWN * 0.08 * s),
                  maison(0.7 * s, "#bbf7d0", "#166534").shift(LEFT * 0.7 * s + DOWN * 0.1 * s))


def arret(s=1.0):
    """L'arrêt de bus : le poteau gris, le panneau bleu « BUS »."""
    pot = Line(P(0, -0.7 * s), P(0, 0.35 * s), stroke_color="#94a3b8", stroke_width=6)
    pan = RoundedRectangle(width=0.7 * s, height=0.42 * s, corner_radius=0.08 * s, fill_color="#2563eb",
                           fill_opacity=1, stroke_color=WHITE, stroke_width=2).move_to(P(0, 0.5 * s))
    t = hors_audit(Text("BUS", font_size=int(20 * s), color=WHITE, weight=BOLD)).move_to(pan)
    return VGroup(pot, pan, t)


def rue(a, b, ep=0.32):
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    r = Rectangle(width=np.linalg.norm(b - a), height=ep, fill_color=RUE_C, fill_opacity=1, stroke_color=RUE_B,
                  stroke_width=2).move_to((a + b) / 2)
    tirets = DashedLine(a, b, dash_length=0.18, stroke_color=WHITE, stroke_width=3)
    return VGroup(r, tirets)


def regle(a, n, u, fs=20):
    """Une règle graduée de 0 à n cm sous le point a (u = unités Manim par cm) ; chiffres hors audit."""
    a = np.array(a, dtype=float)
    corps = Rectangle(width=n * u + 0.4, height=0.55, fill_color="#fef9c3", fill_opacity=1, stroke_color="#a16207",
                      stroke_width=2).move_to(a + P(n * u / 2, -0.4))
    g = VGroup(corps)
    for k in range(n * 2 + 1):
        x = a[0] + k * u / 2
        h = 0.22 if k % 2 == 0 else 0.12
        g.add(Line(P(x, a[1] - 0.13), P(x, a[1] - 0.13 - h), stroke_color="#422006", stroke_width=2))
        if k % 2 == 0:
            g.add(hors_audit(Text(str(k // 2), font_size=fs, color="#422006")).move_to(P(x, a[1] - 0.52)))
    return g


class DistanceMilieu6e(PaysageDistance6e):
    nom_voix = "6e-distance-milieu"
    fichier_marques = "distance_milieu_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le milieu d'un segment", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Le milieu")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        q = self.bloc(["Sur le segment,", "et à la même distance", "des deux bouts."], 38)
        q.move_to(P(0, 0.45)).align_to(P(-6.2, 0), LEFT)
        a, b = P(1.2, 0.3), P(5.6, 0.3)
        m = (a + b) / 2
        s = segment(a, b)
        pa, pb, pm = point(a, "A"), point(b, "B"), point(m, "M", couleur=JAUNE_TITRE)
        self.au_mot("Sur le segment")
        self.play(FadeIn(q[0], shift=UP * 0.2), Create(s), FadeIn(pa), FadeIn(pb), run_time=0.5)
        self.play(FadeIn(pm, scale=1.4), run_time=0.3)
        self.au_mot("et à la même")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.35)
        self.au_mot("des deux bouts")
        cod = VGroup(codage_seg(a, m), codage_seg(m, b))
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(cod), run_time=0.45)
        self.attendre_voix(marge=0.6)

    # ── 01 : Nora, urbaniste ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        no = nora(1.0).move_to(P(-5.3, 0.1))
        self.au_mot("Voici Nora")
        nom = self.t("Nora", 40, BLEU_CALCUL).next_to(no, UP, buff=0.25)
        self.play(FadeIn(no, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est urbaniste")
        met = self.t("urbaniste", 28, BLEU_CALCUL).next_to(no, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b = P(-2.4, -0.4), P(5.4, -0.4)
        m = (a + b) / 2
        r = rue(a, b)
        qa, qb = quartier(1.2).next_to(a, UP, buff=0.25), quartier(1.2).next_to(b, UP, buff=0.25)
        bus = arret(1.3).move_to(m + UP * 0.95)
        self.au_mot("Elle place")
        self.play(FadeIn(r), run_time=0.4)
        self.play(FadeIn(bus, shift=DOWN * 0.3), run_time=0.4)
        self.au_mot("entre deux quartiers")
        self.play(FadeIn(qa, shift=UP * 0.2), FadeIn(qb, shift=UP * 0.2), run_time=0.45)
        la = hors_audit(Text("A", font_size=44, color=WHITE, weight=BOLD)).next_to(a, DOWN, buff=0.35)
        lb = hors_audit(Text("B", font_size=44, color=WHITE, weight=BOLD)).next_to(b, DOWN, buff=0.35)
        self.au_mot("A et B")
        self.play(FadeIn(la, scale=1.4), FadeIn(lb, scale=1.4), run_time=0.35)
        self.au_mot("pour que personne")
        fa = Arrow(a + DOWN * 0.75, m + DOWN * 0.75, buff=0.05, color=JAUNE_TITRE, stroke_width=7)
        fb = Arrow(b + DOWN * 0.75, m + DOWN * 0.75, buff=0.05, color=JAUNE_TITRE, stroke_width=7)
        self.play(GrowArrow(fa), GrowArrow(fb), run_time=0.6)
        cod = VGroup(codage_seg(a + DOWN * 0.75, m + DOWN * 0.75, couleur=JAUNE_TITRE),
                     codage_seg(m + DOWN * 0.75, b + DOWN * 0.75, couleur=JAUNE_TITRE))
        self.au_mot("plus que l'autre")
        self.play(Create(cod), Indicate(bus, scale_factor=1.2), run_time=0.45)
        self.attendre_voix()

    # ── 02 : les deux conditions ────────────────────────────────────────────
    A2, B2 = P(-5.8, -0.4), P(-1.2, -0.4)

    def ecran_definition(self):
        self.ecran("02-definition")
        a, b = self.A2, self.B2
        m = (a + b) / 2
        s = segment(a, b)
        pa, pb = point(a, "A"), point(b, "B")
        self.add(s, pa, pb)
        xl = 0.3
        self.au_mot("Le milieu M")
        l1 = self.ligne([("Le milieu M", JAUNE_TITRE), ("de [AB]", SEGMENT_C)], 42)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("remplit deux")
        l2 = self.t("remplit deux conditions :", 36)
        self.col(l2, 1.8, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Un :")
        l3 = self.ligne([("Un :", ORANGE_RETENUE), ("M est sur [AB].", WHITE)], 38)
        self.col(l3, 0.75, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.25)
        pm = point(m, "M", couleur=JAUNE_TITRE)
        self.au_mot("M est sur")
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(pm, scale=1.4), run_time=0.4)
        self.play(Indicate(s, color=SEGMENT_C, scale_factor=1.05), run_time=0.45)
        self.au_mot("Deux :")
        l4 = self.ligne([("Deux :", ORANGE_RETENUE), ("MA = MB.", LONGUEUR_C)], 38)
        self.col(l4, -0.3, xl)
        self.play(FadeIn(l4[0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("M A égale")
        cod = VGroup(codage_seg(a, m), codage_seg(m, b))
        acc = VGroup(hors_audit(accolade(a, m, "MA", UP, fs=30, buff=0.35)),
                     hors_audit(accolade(m, b, "MB", UP, fs=30, buff=0.35)))
        self.play(FadeIn(l4[1], shift=UP * 0.1), Create(cod), FadeIn(acc), run_time=0.5)
        self.insister(l4[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 03 : la rue de 800 m ────────────────────────────────────────────────
    def ecran_calcul(self):
        self.ecran("03-calcul")
        a, b = P(-6.0, -0.6), P(-0.8, -0.6)
        m = (a + b) / 2
        r = rue(a, b)
        la = hors_audit(Text("A", font_size=40, color=WHITE, weight=BOLD)).next_to(a, DOWN, buff=0.3)
        lb = hors_audit(Text("B", font_size=40, color=WHITE, weight=BOLD)).next_to(b, DOWN, buff=0.3)
        xl = 0.3
        self.au_mot("La rue")
        self.play(FadeIn(r), FadeIn(la), FadeIn(lb), run_time=0.4)
        self.au_mot("800 mètres. Le")
        l1 = self.t("AB = 800 m", 42)
        self.col(l1, 2.6, xl)
        acc = accolade(a, b, "800 m", DOWN, fs=30, buff=0.75)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(acc), run_time=0.4)
        self.au_mot("Le milieu est")
        l2 = self.t("Le milieu : à la moitié.", 36, JAUNE_TITRE)
        self.col(l2, 1.75, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("800 divisé")
        l3 = self.ligne([("800 ÷ 2", BLEU_D), ("= 400 m", VERT_OK)], 46, buff=0.3)
        self.col(l3, 0.75, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("400 mètres. M")
        bus = arret(1.1).move_to(m + UP * 0.85)
        self.play(FadeIn(l3[1], shift=UP * 0.1), FadeIn(bus, shift=DOWN * 0.3), run_time=0.4)
        self.au_mot("M A égale M B")
        l4 = self.t("MA = MB", 42, LONGUEUR_C)
        self.col(l4, -0.4, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.3)
        self.au_mot("égale 400 mètres.")
        l4b = self.t("= 400 m", 42, LONGUEUR_C).next_to(l4, RIGHT, buff=0.25)
        aligner_base(VGroup(l4, l4b))
        a1 = accolade(a, m, "400 m", UP, fs=28, buff=1.9)
        a2 = accolade(m, b, "400 m", UP, fs=28, buff=1.9)
        self.play(FadeIn(l4b, shift=UP * 0.1), FadeIn(a1), FadeIn(a2), run_time=0.45)
        self.insister(VGroup(l4, l4b), 1.12, 0.25)
        self.attendre_voix()

    # ── 04 : construire sur la feuille (9 cm → 4,5 cm) ──────────────────────
    def ecran_construire(self):
        self.ecran("04-construire")
        u = 0.55
        a = P(-6.1, 0.9)
        b = a + P(9 * u, 0)
        m = (a + b) / 2
        xl = 0.3
        self.au_mot("Sur ta feuille")
        l0 = self.t("Sur ta feuille :", 36, GRAY_B)
        self.col(l0, 2.7, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.3)
        s = segment(a, b)
        pa, pb = point(a, "A", UP), point(b, "B", UP)
        rg = regle(a, 9, u)
        self.au_mot("mesure le segment")
        l1 = self.t("→ mesure le segment,", 34)
        self.col(l1, 2.0, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(s), FadeIn(pa), FadeIn(pb), run_time=0.45)
        self.play(FadeIn(rg, shift=UP * 0.2), run_time=0.4)
        self.au_mot("divise par 2")
        l2 = self.t("→ divise par 2,", 34)
        self.col(l2, 1.4, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("et place le point")
        l3 = self.t("→ place le point.", 34)
        self.col(l3, 0.8, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("9 centimètres")
        l4 = self.t("AB = 9 cm ?", 42)
        self.col(l4, -0.3, xl)
        a9 = accolade(a, b, "9 cm", UP, fs=30, buff=0.75)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(a9), run_time=0.4)
        self.au_mot("Le milieu est à")
        l5 = self.t("Le milieu est à", 36, JAUNE_TITRE)
        self.col(l5, -1.15, xl)
        self.play(FadeIn(l5, shift=UP * 0.1), run_time=0.3)
        self.au_mot("4,5 centimètres de A")
        l6 = self.t("4,5 cm de A.", 46, VERT_OK)
        self.col(l6, -1.95, xl)
        pm = point(m, "M", UP, couleur=JAUNE_TITRE)
        fl = Arrow(m + DOWN * 2.1, m + DOWN * 1.25, buff=0, color=JAUNE_TITRE, stroke_width=7)
        a45 = accolade(a + DOWN * 1.15, m + DOWN * 1.15, "4,5 cm", DOWN, fs=28, buff=0.05)
        self.play(FadeIn(l6, shift=UP * 0.1), FadeIn(pm, scale=1.4), GrowArrow(fl), FadeIn(a45), run_time=0.5)
        self.insister(l6, 1.12, 0.25)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.6, 1.4), P(-1.6, 1.4)
        m = (a + b) / 2
        fig = VGroup(segment(a, b), point(a, "A", fs=34), point(b, "B", fs=34),
                     point(m, "M", fs=34, couleur=JAUNE_TITRE), codage_seg(a, m), codage_seg(m, b),
                     hors_audit(accolade(a, b, "12 cm", UP, fs=30, buff=0.25)))

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        self.question_gauche("05-question", "05b-reponse",
                             ["M est le milieu de [AB],", "et AB = 12 cm.", "Combien mesure AM ?"],
                             [self.choix("24 cm"), self.choix("12 cm"), self.choix("6 cm")], 2,
                             ["Le milieu coupe le segment", "en deux moitiés :", "12 ÷ 2 = 6 cm."],
                             0.15, couper={2: ("12 ÷ 2", "= 6 cm.")}, mot_q="M est le milieu",
                             autres_q=autres_q)

    # ── 06 : le piège (P au-dessus du segment) ──────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        a, b = P(-5.9, -1.3), P(-1.7, -1.3)
        m = (a + b) / 2
        p = m + P(0, 2.2)
        s = segment(a, b)
        pa, pb = point(a, "A"), point(b, "B")
        self.play(Create(s), FadeIn(pa), FadeIn(pb), run_time=0.45)
        xl = 0.3
        pp = point(p, "P", UP, couleur=ORANGE_RETENUE)
        da = DashedLine(p, a, stroke_color=ORANGE_RETENUE, stroke_width=5)
        db = DashedLine(p, b, stroke_color=ORANGE_RETENUE, stroke_width=5)
        self.au_mot("Ici, P A")
        self.play(FadeIn(pp, scale=1.4), Create(da), Create(db), run_time=0.45)
        self.au_mot("5 centimètres")
        l1 = self.t("PA = PB = 5 cm", 42, ORANGE_RETENUE)
        self.col(l1, 2.3, xl)
        c5 = VGroup(*[Text("5 cm", font_size=28, color=ORANGE_RETENUE, weight=BOLD)
                      .move_to((p + q) / 2 + (LEFT if q is a else RIGHT) * 0.6) for q in (a, b)])
        cod = VGroup(codage_seg(p, a, couleur=ORANGE_RETENUE), codage_seg(p, b, couleur=ORANGE_RETENUE))
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(c5), Create(cod), run_time=0.45)
        self.au_mot("Mais P est")
        l2 = self.bloc(["Mais P est au-dessus", "du segment :"], 36)
        self.col(l2, 1.3, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(pp, scale_factor=1.4), run_time=0.45)
        self.au_mot("ce n'est pas le milieu")
        l3 = self.t("ce n'est pas le milieu !", 38, ROUGE_ERREUR)
        self.col(l3, 0.25, xl)
        x = Cross(pp[0], stroke_color=ROUGE_ERREUR, stroke_width=8).scale(2.2)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(x), run_time=0.4)
        self.au_mot("Le milieu doit")
        l4 = self.bloc(["Le milieu doit être", "sur le segment."], 38, VERT_OK)
        self.col(l4, -1.1, xl)
        pm = point(m, "M", couleur=VERT_OK)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(pm, scale=1.4), Indicate(s, color=VERT_OK, scale_factor=1.05),
                  run_time=0.5)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.6, 1.3), P(-1.6, 1.3)
        m = (a + b) / 2
        acc = hors_audit(accolade(a, m, "4,5 cm", UP, fs=28, buff=0.25))
        acc2 = hors_audit(accolade(a, b, "?", DOWN, fs=34, couleur=JAUNE_TITRE, buff=0.75))
        fig = VGroup(segment(a, b), point(a, "A", fs=34), point(b, "B", fs=34),
                     point(m, "M", fs=34, couleur=JAUNE_TITRE), codage_seg(a, m), codage_seg(m, b), acc, acc2)

        def autres_q(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        self.question_gauche("07-question", "07b-reponse",
                             ["M est le milieu de [AB],", "et AM = 4,5 cm.", "Combien mesure AB ?"],
                             [self.choix("9 cm"), self.choix("4,5 cm"), self.choix("2,25 cm")], 0,
                             ["AB, c'est deux fois AM :", "4,5 + 4,5 = 9 cm."],
                             0.0, couper={1: ("4,5 + 4,5", "= 9 cm.")}, mot_q="M est le milieu",
                             autres_q=autres_q)

    # ── 08 : le défi (l'arrêt est-il au milieu ?) ───────────────────────────
    A8, B8 = P(-6.1, 0.2), P(-0.5, 0.2)

    def x8(self, d):
        return self.A8 + (self.B8 - self.A8) * d / 800

    def figure_defi(self):
        a, b = self.A8, self.B8
        r = rue(a, b)
        la = hors_audit(Text("A", font_size=40, color=WHITE, weight=BOLD)).next_to(a, DOWN, buff=0.3)
        lb = hors_audit(Text("B", font_size=40, color=WHITE, weight=BOLD)).next_to(b, DOWN, buff=0.3)
        return r, la, lb

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        r, la, lb = self.figure_defi()
        self.play(FadeIn(r), FadeIn(la), FadeIn(lb), run_time=0.4)
        xl = 0.4
        bus = arret(1.1).move_to(self.x8(350) + UP * 0.85)
        self.au_mot("l'arrêt est")
        l1 = self.t("L'arrêt est à", 36)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(bus, shift=DOWN * 0.3), run_time=0.4)
        self.au_mot("350 mètres")
        l2 = self.t("350 m de A", 40, BLEU_D)
        self.col(l2, 1.45, xl)
        a1 = accolade(self.A8, self.x8(350), "350 m", DOWN, fs=28, buff=0.75)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(a1), run_time=0.4)
        self.au_mot("450 mètres")
        l3 = self.t("et à 450 m de B.", 40, BLEU_D)
        self.col(l3, 0.75, xl)
        a2 = accolade(self.x8(350), self.B8, "450 m", DOWN, fs=28, buff=0.75)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(a2), run_time=0.4)
        self.au_mot("Est-ce le milieu")
        q1 = self.t("Est-ce le milieu ?", 40, JAUNE_TITRE)
        self.col(q1, -0.15, xl)
        self.play(FadeIn(q1, shift=UP * 0.1), Wiggle(bus), run_time=0.5)
        self.au_mot("Sinon")
        q2 = self.bloc(["Sinon, de combien de mètres", "faut-il le déplacer ?"], 34, JAUNE_TITRE)
        self.col(q2, -1.1, xl)
        self.play(FadeIn(q2, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.25)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        r, la, lb = self.figure_defi()
        bus = arret(1.1).move_to(self.x8(350) + UP * 0.85)
        a1 = hors_audit(accolade(self.A8, self.x8(350), "350 m", DOWN, fs=28, buff=0.75))
        a2 = hors_audit(accolade(self.x8(350), self.B8, "450 m", DOWN, fs=28, buff=0.75))
        self.add(r, la, lb, bus, a1, a2)
        xl = 0.4
        self.au_mot("A B égale 350")
        l1 = self.ligne([("AB = 350 + 450", BLEU_D), ("= 800 m", WHITE)], 40, buff=0.25)
        self.col(l1, 2.25, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("800 mètres")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Le milieu est à 400")
        l2 = self.t("Le milieu : à 400 m de A.", 36, VERT_OK)
        self.col(l2, 1.45, xl)
        pm = point(self.x8(400), "M", UP, fs=34, couleur=VERT_OK, buff=0.12).shift(UP * 0.0)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(pm[0], scale=1.4), run_time=0.4)
        self.au_mot("L'arrêt est à 350")
        l3 = self.t("L'arrêt est à 350 m :", 36)
        self.col(l3, 0.65, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(bus, scale_factor=1.2), run_time=0.4)
        self.au_mot("ce n'est pas le milieu")
        l4 = self.t("ce n'est pas le milieu.", 36, ROUGE_ERREUR)
        self.col(l4, -0.05, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Il faut le déplacer")
        l5 = self.bloc(["Il faut le déplacer", "de 50 m vers B."], 38, JAUNE_TITRE)
        self.col(l5, -1.4, xl)
        self.play(FadeIn(l5[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("50 mètres")
        self.play(FadeIn(l5[1], shift=UP * 0.1), run_time=0.25)
        self.play(FadeOut(a1), FadeOut(a2), bus.animate.move_to(self.x8(400) + UP * 0.85), run_time=0.8)
        a3 = hors_audit(accolade(self.A8, self.x8(400), "400 m", DOWN, fs=28, couleur=VERT_OK, buff=0.75))
        a4 = hors_audit(accolade(self.x8(400), self.B8, "400 m", DOWN, fs=28, couleur=VERT_OK, buff=0.75))
        self.play(FadeIn(a3), FadeIn(a4), run_time=0.35)
        self.insister(l5, 1.08, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b = P(-1.5, 0), P(1.5, 0)
        f1 = VGroup(segment(a, b), croix(a), croix(b), croix(P(0, 0), JAUNE_TITRE), codage_seg(a, P(0, 0)),
                    codage_seg(P(0, 0), b))
        f2 = VGroup(segment(a, b), croix(a), croix(b), croix(P(0, 1.2), ORANGE_RETENUE),
                    DashedLine(P(0, 1.2), a, stroke_color=ORANGE_RETENUE, stroke_width=4),
                    DashedLine(P(0, 1.2), b, stroke_color=ORANGE_RETENUE, stroke_width=4))
        fig = VGroup(f1, f2).arrange(DOWN, buff=0.9)
        lignes = self.finale_gauche(fig, textes=[
            ("Le milieu M de [AB] est sur le segment,", "et MA = MB."),
            ("Pour le trouver :", "on divise la longueur par 2."),
            ("Deux distances égales ne suffisent pas :", "il faut aussi être sur le segment.")],
            fs=32, xl=-2.4)
        self.add(fig)
        self.au_mot("Le milieu M")
        self.montrer_ligne(lignes[0], Indicate(f1, scale_factor=1.05))
        self.au_mot("Pour le trouver")
        self.montrer_ligne(lignes[1])
        self.au_mot("Deux distances")
        self.montrer_ligne(lignes[2], Indicate(f2, scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_definition()
        self.ecran_calcul()
        self.ecran_construire()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.page_abonnement("10-abonne")
