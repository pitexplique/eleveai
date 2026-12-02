# mediatrice_propriete.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, MÉDIATRICE M3 : LA PROPRIÉTÉ (micro mediatrice_propriete),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-mediatrice-propriete-short (les deux ballons).
# Décor et métier : Alice, INGÉNIEURE TÉLÉCOMS (antennes Saint-Leu / L'Étang-Salé, la frontière des zones :
# seule mention Réunion du lot 2, reprise de la banque). Propriété dans les DEUX sens.
# Q1 C (PB = PA = 5 cm), Q2 A (NA = NB : sur la médiatrice).
# Voix : manim/voix/6e-mediatrice-propriete.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py mediatrice:propriete
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/mediatrice_propriete.py MediatricePropriete6e
# python -m manim render -qh --disable_caching manim/scripts/6e/mediatrice_propriete.py MediatricePropriete6e -o eleveai-maths-6e-mediatrice-propriete --media_dir manim/scripts/6e/media-mediatrice-03
# Sortie : manim/sorties/6e/maths/mediatrice/03-propriete/eleveai-maths-6e-mediatrice-propriete.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F403

ZONE_A, ZONE_B = "#0ea5e9", "#f97316"


def pointille(p, q, couleur=MIL_C, sw=5):
    return DashedLine(np.array(p, dtype=float), np.array(q, dtype=float), color=couleur, stroke_width=sw,
                      dash_length=0.14)


class MediatricePropriete6e(PaysageMediatrice6e):
    nom_voix = "6e-mediatrice-propriete"
    fichier_marques = "mediatrice_propriete_marques.json"
    ceinture = "verte"

    def fig(self, a, b, demi, fs=36, haut=None):
        """[AB], ses points, sa médiatrice (de bas à haut : `haut` au-dessus du segment)."""
        a, b = np.array(a, dtype=float), np.array(b, dtype=float)
        m = (a + b) / 2
        haut = demi if haut is None else haut
        med = Line(m + DOWN * (2 * demi - haut), m + UP * haut, stroke_color=MED_C, stroke_width=7)
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DOWN, fs), point(b, "B", DOWN, fs))
        return m, fab, med, angle_droit(m, RIGHT, UP, 0.28)

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("La propriété de la médiatrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("La propriété")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        m, fab, med, ad = self.fig(P(1.4, -0.9), P(4.6, -0.9), 1.7, 32, haut=2.1)
        p = m + UP * 1.7
        self.play(FadeIn(fab), Create(med), run_time=0.5)
        q = self.bloc(["Elle se lit", "dans les deux sens."], 40)
        q.move_to(P(0, 0.35)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("Elle se lit")
        pa, pb = pointille(p, P(1.4, -0.9)), pointille(p, P(4.6, -0.9))
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(croix(p)), Create(pa), Create(pb), run_time=0.5)
        self.au_mot("dans les deux sens")
        fl = hors_audit(Text("⇄", font_size=80, color=JAUNE_TITRE, weight=BOLD)).next_to(q, DOWN, buff=0.25) \
            .align_to(q, LEFT)
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeIn(fl, scale=1.4), Create(codage_seg(p, P(1.4, -0.9))),
                  Create(codage_seg(p, P(4.6, -0.9))), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Alice, ingénieure télécoms ─────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        al = alice(1.3).move_to(P(-5.4, -0.4))
        self.au_mot("Voici Alice")
        nom = self.t("Alice", 40, BLEU_CALCUL).next_to(al, UP, buff=0.35)
        self.play(FadeIn(al, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("ingénieure télécoms")
        met = self.bloc(["ingénieure", "télécoms"], 28, BLEU_CALCUL).next_to(al, DOWN, buff=0.15)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b = P(-2.0, -1.2), P(4.0, -1.2)
        m = (a + b) / 2
        self.au_mot("Une antenne")
        an_a = antenne(1.1).move_to(a, aligned_edge=DOWN)
        la = hors_audit(self.t("Saint-Leu", 32, ZONE_A)).next_to(an_a, DOWN, buff=0.15)
        self.play(GrowFromEdge(an_a, DOWN), run_time=0.5)
        self.au_mot("Saint-Leu")
        self.play(FadeIn(la, shift=UP * 0.1), run_time=0.3)
        self.au_mot("une autre")
        an_b = antenne(1.1).move_to(b, aligned_edge=DOWN)
        lb = hors_audit(self.t("L'Étang-Salé", 32, ZONE_B)).next_to(an_b, DOWN, buff=0.15)
        self.play(GrowFromEdge(an_b, DOWN), run_time=0.5)
        self.au_mot("Étang-Salé")
        self.play(FadeIn(lb, shift=UP * 0.1), run_time=0.3)
        self.au_mot("la frontière")
        za = Rectangle(width=m[0] + 3.0, height=5.6, fill_color=ZONE_A, fill_opacity=0.18, stroke_width=0) \
            .move_to(P((m[0] - 3.0) / 2, -0.3))
        zb = Rectangle(width=5.5 - m[0], height=5.6, fill_color=ZONE_B, fill_opacity=0.18, stroke_width=0) \
            .move_to(P((m[0] + 5.5) / 2, -0.3))
        front = DashedLine(P(m[0], -3.1), P(m[0], 2.5), color=MED_C, stroke_width=8, dash_length=0.2)
        self.play(Create(front), run_time=0.7)
        self.au_mot("leurs deux zones")
        self.play(FadeIn(za), FadeIn(zb), run_time=0.6)
        self.bring_to_front(front)
        self.attendre_voix()

    # ── 02 : premier sens ───────────────────────────────────────────────────
    def ecran_sens1(self):
        self.ecran("02-sens1")
        a, b = P(-5.6, -1.6), P(-1.6, -1.6)
        m, fab, med, ad = self.fig(a, b, 2.4, 36, haut=4.6)
        p = m + UP * 3.4
        self.add(fab, med, ad)
        xl = 0.1
        self.au_mot("Premier sens")
        l0 = self.t("Premier sens", 40, JAUNE_TITRE)
        self.col(l0, 2.8, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Si un point est sur la médiatrice")
        l1 = self.bloc(["Si un point est sur la médiatrice,", "alors il est à la même distance", "de A et de B."], 32)
        self.col(l1, 1.6, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("alors il est à la même distance")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("P est sur la médiatrice")
        pp = point(p, "P", RIGHT, 38)
        self.play(FadeIn(pp, scale=1.5), run_time=0.35)
        self.au_mot("7 kilomètres")
        l2 = self.ligne([("PA", WHITE), ("= 7 km", MIL_C)], 42)
        self.col(l2, -0.35, xl)
        sa = pointille(p, a)
        e1 = etiquette_seg("7 km", p, a, 30, MIL_C, cote=-1, buff=0.72)   # (relecture HD 02/12 : sur le pointillé)
        self.play(Create(sa), FadeIn(l2, shift=UP * 0.1), FadeIn(e1), run_time=0.5)
        self.au_mot("Alors P B")
        l3 = self.ligne([("Alors PB", WHITE), ("= 7 km", MIL_C), ("aussi.", WHITE)], 42)
        self.col(l3, -1.35, xl)
        sb = pointille(p, b)
        e2 = etiquette_seg("7 km", p, b, 30, MIL_C, cote=1, buff=0.72)
        self.play(Create(sb), FadeIn(l3, shift=UP * 0.1), FadeIn(e2), run_time=0.5)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 03 : deuxième sens ──────────────────────────────────────────────────
    def ecran_sens2(self):
        self.ecran("03-sens2")
        a, b = P(-5.6, 1.4), P(-1.6, 1.4)
        m, fab, med, ad = self.fig(a, b, 2.6, 36, haut=1.6)
        p = m + DOWN * 3.0
        self.add(fab)
        xl = 0.1
        self.au_mot("Deuxième sens")
        l0 = self.t("Deuxième sens", 40, JAUNE_TITRE)
        self.col(l0, 2.8, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Si un point est à la même distance")
        l1 = self.bloc(["Si un point est à la même distance", "de A et de B, alors il est", "sur la médiatrice."], 32)
        self.col(l1, 1.6, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.35)
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.35)
        self.au_mot("sur la médiatrice")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("M A égale M B")
        pm = point(p, "M", RIGHT, 38)
        sa, sb = pointille(p, a), pointille(p, b)
        l2 = self.t("MA = MB ?", 42, MIL_C)
        self.col(l2, -0.3, xl)
        self.play(FadeIn(pm, scale=1.5), Create(sa), Create(sb), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.play(Create(codage_seg(p, a)), Create(codage_seg(p, b)), run_time=0.3)
        self.au_mot("Alors M est sur la médiatrice")
        l3 = self.t("Alors M est sur la médiatrice.", 32, MED_C)
        self.col(l3, -1.2, xl)
        self.play(Create(med), Create(ad), FadeIn(l3, shift=UP * 0.1), run_time=0.7)
        self.play(Indicate(pm[0], color=MED_C, scale_factor=2), run_time=0.4)
        self.au_mot("C'est ce sens")
        l4 = self.t("C'est ce sens qui sert à prouver !", 32, JAUNE_TITRE)
        self.col(l4, -2.15, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 04 : des distances différentes ──────────────────────────────────────
    def ecran_cote(self):
        self.ecran("04-cote")
        a, b = P(-5.8, -1.4), P(-0.8, -1.4)
        m = (a + b) / 2
        za = Rectangle(width=m[0] + 6.5, height=6.2, fill_color=ZONE_A, fill_opacity=0.16, stroke_width=0) \
            .move_to(P((m[0] - 6.5) / 2, 0))
        zb = Rectangle(width=0.4 - m[0], height=6.2, fill_color=ZONE_B, fill_opacity=0.16, stroke_width=0) \
            .move_to(P((m[0] + 0.4) / 2, 0))
        an = VGroup(antenne(0.8).move_to(a, aligned_edge=DOWN), antenne(0.8).move_to(b, aligned_edge=DOWN))
        med = DashedLine(P(m[0], -3.2), P(m[0], 3.2), color=MED_C, stroke_width=7, dash_length=0.2)
        pa, pb = point(a, "A", DL, 34), point(b, "B", DR, 34)
        self.add(za, zb, an, med, pa, pb)
        q = P(-4.6, 1.3)
        xl = 0.9
        self.au_mot("les deux distances sont différentes")
        sa, sb = pointille(q, a, ZONE_A, 6), pointille(q, b, ZONE_B, 6)
        l1 = self.bloc(["Les deux distances", "sont différentes ?"], 38)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(croix(q, WHITE, 0.16, 6), scale=1.5), Create(sa), Create(sb), FadeIn(l1, shift=UP * 0.1),
                  run_time=0.6)
        self.au_mot("n'est pas sur la médiatrice")
        l2 = self.bloc(["Le point n'est pas", "sur la médiatrice."], 38, FAUX_C)
        self.col(l2, 0.5, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("du côté de l'antenne")
        l3 = self.bloc(["Il est du côté de", "l'antenne la plus proche."], 38, ZONE_A)
        self.col(l3, -1.1, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(sa, color=ZONE_A, scale_factor=1.05),
                  za.animate.set_opacity(0.32), run_time=0.6)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.4, -0.15), P(-2.4, -0.15)
        m, fab, med, ad = self.fig(a, b, 1.7, 28, haut=3.1)
        p = m + UP * 2.4
        pp = point(p, "P", RIGHT, 30)
        sa, sb = pointille(p, a), pointille(p, b, JAUNE_TITRE)
        e5 = etiquette_seg("5 cm", p, a, 26, MIL_C, cote=-1, buff=0.62)   # (relecture HD 02/12 : sur le pointillé)
        qm = etiquette_seg("?", p, b, 32, JAUNE_TITRE, cote=1, buff=0.25)

        def h0(sc):
            sc.play(FadeIn(fab), Create(med), Create(ad), FadeIn(pp), run_time=0.45)

        def h1(sc):
            sc.play(Create(sa), FadeIn(e5), run_time=0.35)

        def h2(sc):
            sc.play(Create(sb), FadeIn(qm), run_time=0.35)

        def apres(sc):
            e = etiquette_seg("5 cm", p, b, 26, MIL_C, cote=1, buff=0.62)
            sc.play(FadeOut(qm), FadeIn(e), sb.animate.set_color(MIL_C), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["P est sur la médiatrice", "de [AB]. PA = 5 cm.", "Combien mesure PB ?"],
                             [self.choix("10 cm"), self.choix("2,5 cm"), self.choix("5 cm")], 2,
                             ["Sur la médiatrice : à égale", "distance de A et de B.", "PB = PA = 5 cm."],
                             -1.05, couper={2: ("PB = PA", "= 5 cm.")}, mot_q="P est", hooks={0: h0, 1: h1, 2: h2},
                             autres_r=apres)

    # ── 06 : le piège (pas forcément le milieu) ─────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        a, b = P(-5.6, -2.3), P(-2.0, -2.3)
        m, fab, med, ad = self.fig(a, b, 2.9, 34, haut=4.9)
        self.add(fab, med, ad)
        xl = 0.3
        self.au_mot("Un point de la médiatrice")
        y = ValueTracker(0.0)
        p = always_redraw(lambda: croix(m + UP * y.get_value(), WHITE, 0.15, 6))
        lab = always_redraw(lambda: hors_audit(Text("P", font_size=36, color=WHITE, weight=BOLD))
                            .move_to(m + UP * y.get_value() + RIGHT * 0.36 + UP * 0.36))
        l1 = self.bloc(["Un point de la médiatrice", "n'est pas forcément le milieu."], 34)
        self.col(l1, 1.9, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), FadeIn(p), FadeIn(lab), run_time=0.4)
        self.au_mot("pas forcément le milieu")
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(croix(m, MIL_C)), run_time=0.35)
        self.au_mot("Il peut être")
        l2 = self.t("Il peut être tout en haut !", 36, MED_C)
        self.col(l2, 0.55, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), y.animate.set_value(4.3), run_time=1.2)
        p.clear_updaters()
        lab.clear_updaters()
        q = m + UP * 4.3
        self.au_mot("Ce qui compte")
        sa, sb = pointille(q, a), pointille(q, b)
        l3 = self.t("Ce qui compte : PA = PB.", 38, MIL_C)
        self.col(l3, -0.6, xl)
        self.play(Create(sa), Create(sb), FadeIn(l3, shift=UP * 0.1), run_time=0.6)
        self.play(Create(codage_seg(q, a)), Create(codage_seg(q, b)), run_time=0.3)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        a, b = P(-5.3, -0.1), P(-2.5, -0.1)
        m = (a + b) / 2
        n = m + UP * 2.6
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DOWN, 28), point(b, "B", DOWN, 28))
        pn = point(n, "N", RIGHT, 30)
        sa, sb = pointille(n, a), pointille(n, b)
        e1 = etiquette_seg("6 cm", n, a, 24, MIL_C, cote=-1, buff=0.58)   # (relecture HD 02/12 : sur le pointillé)
        e2 = etiquette_seg("6 cm", n, b, 24, MIL_C, cote=1, buff=0.58)

        def h0(sc):
            sc.play(FadeIn(fab), FadeIn(pn), Create(sa), FadeIn(e1), run_time=0.45)

        def h1(sc):
            sc.play(Create(sb), FadeIn(e2), run_time=0.35)

        def apres(sc):
            med = Line(m + DOWN * 0.5, m + UP * 3.1, stroke_color=MED_C, stroke_width=6)
            sc.play(Create(med), Create(angle_droit(m, RIGHT, UP, 0.26)), run_time=0.5)
            sc.play(Indicate(pn[0], color=MED_C, scale_factor=2), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["NA = 6 cm", "et NB = 6 cm.", "Que peut-on dire", "du point N ?"],
                             [self.choixn(["il est sur la", "médiatrice", "de [AB]"], 26, 0.03), self.choix2("c'est le milieu", "de [AB]", 26),
                              self.choix2("on ne peut", "rien dire", 26)], 0,
                             ["N est à égale distance", "de A et de B : il est", "sur la médiatrice.",
                              "Pas forcément au milieu !"],
                             -1.2, mot_q="N A", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 08 : le défi (périmètre du triangle ABK) ────────────────────────────
    def fig_defi(self):
        u = 0.95
        a, b = P(-5.4, -1.5), P(-5.4 + 3 * u, -1.5)
        m = (a + b) / 2
        k = m + UP * np.sqrt(16 - 2.25) * u
        fab = VGroup(segment(a, b, sw=7), point(a, "A", DL, 34), point(b, "B", DR, 34))
        med = Line(m + DOWN * 1.2, k + UP * 0.6, stroke_color=MED_C, stroke_width=6)
        pk = point(k, "K", LEFT, 36)
        return a, b, k, VGroup(med, angle_droit(m, RIGHT, UP, 0.26), fab, pk)

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        a, b, k, fig = self.fig_defi()
        xl = 0.4
        self.au_mot("K est sur la médiatrice")
        l1 = self.t("K est sur la médiatrice de [AB].", 34, MED_C)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(fig), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("4 centimètres")
        l2 = self.ligne([("KA", WHITE), ("= 4 cm", MIL_C)], 42)
        self.col(l2, 1.15, xl)
        sa = segment(k, a, MIL_C, 6)
        e4 = etiquette_seg("4 cm", k, a, 28, MIL_C, cote=-1, buff=0.6)   # (relecture HD 02/12 : sur le segment)
        self.play(Create(sa), FadeIn(l2, shift=UP * 0.1), FadeIn(e4), run_time=0.45)
        self.au_mot("3 centimètres")
        l3 = self.ligne([("AB", WHITE), ("= 3 cm", SEG_C)], 42)
        self.col(l3, 0.2, xl)
        # « 3 cm » entre M et B : la médiatrice (en M) ne le traverse plus (relecture HD du 02/12)
        e3 = etiquette_seg("3 cm", a, b, 28, SEG_C, cote=-1, buff=0.45).shift(RIGHT * 0.72)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(e3), run_time=0.4)
        self.au_mot("Quel est le périmètre")
        q = self.bloc(["Quel est le périmètre", "du triangle ABK ?"], 38, JAUNE_TITRE)
        self.col(q, -0.95, xl)
        sb = DashedLine(k, b, color=JAUNE_TITRE, stroke_width=5)
        self.play(FadeIn(q, shift=UP * 0.1), Create(sb), run_time=0.45)
        self.pause_defi(y=-2.15)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        a, b, k, fig = self.fig_defi()
        self.add(fig, segment(k, a, MIL_C, 6), etiquette_seg("4 cm", k, a, 28, MIL_C, cote=-1, buff=0.6),
                 etiquette_seg("3 cm", a, b, 28, SEG_C, cote=-1, buff=0.45).shift(RIGHT * 0.72))
        xl = 0.4
        self.au_mot("K est sur la médiatrice")
        l1 = self.t("K est sur la médiatrice :", 34, MED_C)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("K B égale K A")
        l2 = self.ligne([("KB = KA", WHITE), ("= 4 cm", MIL_C)], 42)
        self.col(l2, 1.2, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 centimètres")
        sb = segment(k, b, MIL_C, 6)
        e4b = etiquette_seg("4 cm", k, b, 28, MIL_C, cote=1, buff=0.6)
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(sb), FadeIn(e4b), run_time=0.4)
        self.au_mot("Le périmètre")
        l3 = self.t("Le périmètre :", 36)
        self.col(l3, 0.25, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("4 plus 4 plus 3")
        l4 = self.ligne([("4 + 4 + 3", BLEU_D), ("= 11 cm", VERT_OK)], 48, buff=0.35)
        self.col(l4, -0.75, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.35)
        self.au_mot("11 centimètres")
        self.play(FadeIn(l4[1], shift=UP * 0.1), Indicate(VGroup(sb, fig[2][0]), color=VERT_OK, scale_factor=1.03),
                  run_time=0.4)
        self.bring_to_front(e4b)
        self.insister(l4[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        a, b = P(-1.2, -1.0), P(1.2, -1.0)
        p = P(0, 1.2)
        fig = VGroup(segment(a, b, sw=7), croix(a), croix(b), Line(P(0, -1.9), P(0, 1.9), stroke_color=MED_C,
                                                                   stroke_width=6),
                     pointille(p, a), pointille(p, b), croix(p), codage_seg(p, a), codage_seg(p, b))
        lignes = self.finale_gauche(fig, textes=[
            ("Sur la médiatrice, alors", "à égale distance des deux bouts."),
            ("À égale distance des deux bouts,", "alors sur la médiatrice."),
            ("Les deux sens", "sont vrais.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Sur la médiatrice")
        self.montrer_ligne(lignes[0], Indicate(VGroup(fig[4], fig[5]), scale_factor=1.05))
        self.au_mot("À égale distance des deux bouts, alors")
        self.montrer_ligne(lignes[1], Indicate(fig[3], scale_factor=1.05))
        self.au_mot("Les deux sens")
        self.montrer_ligne(lignes[2], Indicate(fig, scale_factor=1.04))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_sens1()
        self.ecran_sens2()
        self.ecran_cote()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
