# mediatrice_probleme.py
# EleveAI — Maths 6e — série « 6e fin », lot 2, MÉDIATRICE M4 : PROBLÈMES (micro mediatrice_probleme),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-mediatrice-probleme-short (la roue cassée).
# Décor et métier : Camille, ARCHÉOLOGUE (le morceau d'assiette ancienne, son centre perdu).
# Le milieu d'une corde (centre + équerre) ; le centre perdu (deux médiatrices de cordes).
# Q1 B (OP = OQ : deux rayons), Q2 C (deux médiatrices au minimum).
# Voix : manim/voix/6e-mediatrice-probleme.json (validée le 01/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py mediatrice:probleme
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/mediatrice_probleme.py MediatriceProbleme6e
# python -m manim render -qh --disable_caching manim/scripts/6e/mediatrice_probleme.py MediatriceProbleme6e -o eleveai-maths-6e-mediatrice-probleme --media_dir manim/scripts/6e/media-mediatrice-04
# Sortie : manim/sorties/6e/maths/mediatrice/04-probleme/eleveai-maths-6e-mediatrice-probleme.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from mediatrice_6e_commun import *  # noqa: E402,F403

MED2_C = "#c084fc"   # la deuxième médiatrice, violette


def pt(c, r, a):
    return np.array(c, dtype=float) + r * np.array([np.cos(a), np.sin(a), 0])


def morceau(c, r, a0=0.2, ang=3.4):
    """Le morceau d'assiette ancienne : le marli (le bord large) de l'angle a0 sur `ang` radians, des motifs bleus.
    Le BORD du cercle (là où sont A, B, C) est l'arc extérieur."""
    m = AnnularSector(inner_radius=r * 0.7, outer_radius=r, angle=ang, start_angle=a0, fill_color="#e7d3a8",
                      fill_opacity=1, stroke_color="#92400e", stroke_width=3).move_arc_center_to(c)
    deco = VGroup(*[Dot(pt(c, r * 0.85, a0 + ang * (k + 0.5) / 9), radius=r * 0.045, color="#1d4ed8")
                    for k in range(9)])
    return VGroup(m, deco)


def med_corde(c, p, q, au_dela=1.2, en_deca=0.9, couleur=MED_C, sw=6):
    """La médiatrice de la corde [pq] : la droite qui joint le centre c au milieu, prolongée des deux côtés."""
    c, p, q = (np.array(x, dtype=float) for x in (c, p, q))
    m = (p + q) / 2
    u = (m - c) / np.linalg.norm(m - c)
    return Line(c - u * en_deca, m + u * au_dela, stroke_color=couleur, stroke_width=sw)


class MediatriceProbleme6e(PaysageMediatrice6e):
    nom_voix = "6e-mediatrice-probleme"
    fichier_marques = "mediatrice_probleme_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Problèmes de médiatrice", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Problèmes")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c, r = P(3.2, 0.1), 1.5
        p, q = pt(c, r, 2.4), pt(c, r, 0.4)
        q_ = self.bloc(["Le milieu d'une corde,", "le centre perdu", "d'un cercle."], 38)
        q_.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("Le milieu d'une corde")
        self.play(FadeIn(q_[0], shift=UP * 0.2), Create(bord(c, r, BORD_C, 6)), Create(segment(p, q, sw=6)), run_time=0.5)
        self.play(Create(med_corde(c, p, q, 0.6, 1.0)), FadeIn(croix((p + q) / 2, MIL_C)), run_time=0.4)
        self.au_mot("le centre perdu")
        qm = hors_audit(Text("?", font_size=56, color=JAUNE_TITRE, weight=BOLD)).move_to(c + DOWN * 0.15 + RIGHT * 0.4)
        self.play(FadeIn(q_[1], shift=UP * 0.2), FadeIn(qm, scale=1.5), run_time=0.4)
        self.play(FadeIn(q_[2], shift=UP * 0.2), run_time=0.3)
        self.attendre_voix(marge=0.6)

    # ── 01 : Camille, archéologue ───────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        cm = camille(1.3).move_to(P(-5.3, -0.4))
        self.au_mot("Voici Camille")
        nom = self.t("Camille", 40, BLEU_CALCUL).next_to(cm, UP, buff=0.35)
        self.play(FadeIn(cm, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est archéologue")
        met = self.t("archéologue", 30, BLEU_CALCUL).next_to(cm, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        c, r = P(1.6, -0.2), 2.5
        sable = Rectangle(width=8.2, height=6.0, fill_color="#a16207", fill_opacity=0.25, stroke_width=0).move_to(P(1.4, -0.3))
        mc = morceau(c, r, 0.5, 2.3)
        self.au_mot("un morceau d'assiette")
        self.play(FadeIn(sable), FadeIn(mc, shift=UP * 0.3), run_time=0.7)
        self.au_mot("très ancienne")
        self.play(Indicate(mc, color=JAUNE_TITRE, scale_factor=1.04), run_time=0.5)
        self.au_mot("l'assiette entière")
        ent = DashedVMobject(Circle(radius=r, color=GRAY_B, stroke_width=4).move_to(c), num_dashes=48)
        self.play(Create(ent), run_time=0.9)
        self.au_mot("son centre")
        qm = hors_audit(Text("?", font_size=72, color=JAUNE_TITRE, weight=BOLD)).move_to(c)
        self.play(FadeIn(qm, scale=1.6), run_time=0.4)
        self.play(Indicate(qm, color=JAUNE_TITRE, scale_factor=1.3), run_time=0.5)
        self.attendre_voix()

    # ── 02 : la corde ───────────────────────────────────────────────────────
    def fig_corde(self):
        c, r = P(-3.4, -0.6), 2.45
        p, q = pt(c, r, 2.55), pt(c, r, 0.59)
        return c, r, p, q

    def ecran_corde(self):
        self.ecran("02-corde")
        c, r, p, q = self.fig_corde()
        cer = bord(c, r, BORD_C, 6)
        self.add(cer)
        xl = 0.5
        self.au_mot("Une corde")
        l1 = self.bloc(["Une corde : un segment qui", "joint deux points du cercle."], 34, SEG_C)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("P et Q")
        pp, pq = point(p, "P", UL, 36), point(q, "Q", UR, 36)
        cord = segment(p, q, sw=7)
        self.play(FadeIn(pp), FadeIn(pq), Create(cord), run_time=0.5)
        self.au_mot("Le centre O")
        o = centre_pt(c, "O", sens=RIGHT, audit=False)
        l2 = self.bloc(["Le centre O est à la même", "distance de P et de Q :"], 34, CENTRE_C)
        self.col(l2, 1.15, xl)
        self.play(FadeIn(o, scale=1.5), FadeIn(l2, shift=UP * 0.1), run_time=0.45)
        self.au_mot("deux rayons")
        op, oq = seg(c, p, RAYON_C, 6), seg(c, q, RAYON_C, 6)
        l3 = self.t("ce sont deux rayons.", 34, RAYON_C)
        self.col(l3, 0.1, xl)
        self.play(Create(op), Create(oq), FadeIn(l3, shift=UP * 0.1), run_time=0.5)
        self.play(Create(codage_seg(c, p, 2, RAYON_C)), Create(codage_seg(c, q, 2, RAYON_C)), run_time=0.3)
        self.au_mot("Donc O est sur la médiatrice")
        md = med_corde(c, p, q, 1.0, 1.6)
        l4 = self.bloc(["Donc O est sur la médiatrice", "de la corde [PQ]."], 36, MED_C)
        self.col(l4, -1.2, xl)
        self.play(Create(md), FadeIn(l4, shift=UP * 0.1), run_time=0.7)
        self.bring_to_front(o)
        self.attendre_voix()

    # ── 03 : le milieu d'une corde ──────────────────────────────────────────
    def ecran_milieu(self):
        self.ecran("03-milieu")
        c, r, p, q = self.fig_corde()
        m = (p + q) / 2
        self.add(bord(c, r, BORD_C, 6), segment(p, q, sw=7), point(p, "P", UL, 36), point(q, "Q", UR, 36))
        o = centre_pt(c, "O", sens=RIGHT)
        self.add(o)
        xl = 0.5
        self.au_mot("Si on connaît le centre")
        l1 = self.t("On connaît le centre O :", 34, CENTRE_C)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(o, scale_factor=1.6), run_time=0.45)
        self.au_mot("à l'équerre")
        eq = equerre(m, RIGHT, 1.5)
        l2 = self.bloc(["à l'équerre, la perpendiculaire", "à [PQ] qui passe par O."], 34)
        self.col(l2, 1.6, xl)
        self.play(FadeIn(eq, shift=DOWN * 0.2), FadeIn(l2[0], shift=UP * 0.1), run_time=0.5)
        self.au_mot("qui passe par O")
        md = med_corde(c, p, q, 1.0, 1.6)
        self.play(Create(md), FadeIn(l2[1], shift=UP * 0.1), run_time=0.7)
        self.au_mot("C'est la médiatrice")
        l3 = self.t("C'est la médiatrice :", 36, MED_C)
        self.col(l3, 0.3, xl)
        self.play(FadeOut(eq), Create(angle_droit(m, RIGHT, DOWN, 0.28)), FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        self.au_mot("elle coupe la corde")
        l4 = self.bloc(["elle coupe la corde", "en son milieu."], 36, MIL_C)
        self.col(l4, -0.75, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), FadeIn(croix(m, MIL_C), scale=1.5), Create(codage_moities(p, q)),
                  run_time=0.5)
        self.attendre_voix()

    # ── 04 : le centre perdu ────────────────────────────────────────────────
    def fig_centre(self, c=P(-3.2, -0.5), r=2.3):
        a, b, cc = pt(c, r, 2.75), pt(c, r, 1.6), pt(c, r, 0.45)
        return c, r, a, b, cc

    def ecran_centre(self):
        self.ecran("04-centre")
        c, r, a, b, cc = self.fig_centre()
        mc = morceau(c, r, 0.15, 2.95)
        self.add(mc)
        xl = 0.5
        self.au_mot("Si le centre est perdu")
        l1 = self.t("Le centre est perdu :", 36, JAUNE_TITRE)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("3 points du bord")
        l2 = self.t("3 points du bord : A, B et C.", 34)
        self.col(l2, 1.7, xl)
        pa, pb, pc = point(a, "A", LEFT, 34), point(b, "B", UP, 34), point(cc, "C", RIGHT, 34)
        self.play(FadeIn(l2, shift=UP * 0.1), LaggedStart(FadeIn(pa), FadeIn(pb), FadeIn(pc), lag_ratio=0.3),
                  run_time=0.7)
        self.au_mot("la médiatrice de A B")
        l3 = self.t("La médiatrice de [AB],", 34, MED_C)
        self.col(l3, 0.7, xl)
        self.play(Create(segment(a, b, sw=5)), FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        m1 = med_corde(c, a, b, 0.9, 1.3)
        self.play(Create(m1), run_time=0.6)
        self.au_mot("celle de B C")
        l4 = self.t("puis celle de [BC].", 34, MED2_C)
        self.col(l4, -0.2, xl)
        self.play(Create(segment(b, cc, sw=5)), FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        m2 = med_corde(c, b, cc, 0.9, 1.3, MED2_C)
        self.play(Create(m2), run_time=0.6)
        self.au_mot("Le centre est là")
        o = centre_pt(c, "O", sens=RIGHT)
        l5 = self.bloc(["Le centre est là où", "elles se croisent !"], 38, CENTRE_C)
        self.col(l5, -1.45, xl)
        self.play(FadeIn(o, scale=2), FadeIn(l5, shift=UP * 0.1), run_time=0.45)
        tracer_au_compas(self, c, r, GRAY_B, run_time=1.4, sw=4, h=1.0)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.9, 1.5), 1.25
        p, q = pt(c, r, 3.75), pt(c, r, 5.67)
        cer = bord(c, r, BORD_C, 6)
        o = centre_pt(c, "O", sens=UR, fs=28)
        cord = VGroup(segment(p, q, sw=6), point(p, "P", LEFT, 28), point(q, "Q", RIGHT, 28))

        def h0(sc):
            sc.play(Create(cer), FadeIn(cord), run_time=0.45)

        def h1(sc):
            sc.play(FadeIn(o, scale=1.5), run_time=0.3)

        def apres(sc):
            sc.play(Create(seg(c, p, RAYON_C, 5)), Create(seg(c, q, RAYON_C, 5)), run_time=0.4)
            sc.play(Create(med_corde(c, p, q, 0.25, 0.25)), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["[PQ] est une corde d'un", "cercle de centre O. Pourquoi O", "est-il sur la médiatrice de [PQ] ?"],
                             [self.choix2("parce que O est", "sur la corde"), self.choixn(["parce que", "OP = OQ :", "deux rayons"]),
                              self.choix2("parce que [PQ]", "est un diamètre")], 1,
                             ["OP et OQ : deux rayons,", "la même longueur. O est", "à égale distance de P et Q :",
                              "sur la médiatrice."],
                             0.0, mot_q="P Q est", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 06 : le piège (une seule médiatrice ne suffit pas) ──────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        c, r, a, b, cc = self.fig_centre(P(-3.2, -0.9), 2.1)
        self.add(morceau(c, r, 0.15, 2.95), point(a, "A", LEFT, 32), point(b, "B", UP, 32))
        xl = 0.5
        self.au_mot("Une seule médiatrice")
        m1 = med_corde(c, a, b, 0.7, 1.9)
        l1 = self.bloc(["Une seule médiatrice", "ne suffit pas."], 38, FAUX_C)
        self.col(l1, 2.0, xl)
        self.play(Create(segment(a, b, sw=5)), Create(m1), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Le centre est sur cette droite")
        u = (m1.get_end() - m1.get_start()) / np.linalg.norm(m1.get_end() - m1.get_start())
        cands = VGroup(*[VGroup(croix(c + u * d, WHITE, 0.12, 5),
                                hors_audit(Text("?", font_size=34, color=JAUNE_TITRE, weight=BOLD))
                                .next_to(c + u * d, RIGHT, buff=0.15)) for d in (-1.2, 0.2, 1.4)])
        l2 = self.bloc(["Le centre est sur cette droite,", "mais où ?"], 34)
        self.col(l2, 0.6, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), LaggedStart(*[FadeIn(x, scale=1.4) for x in cands], lag_ratio=0.3),
                  run_time=0.8)
        self.au_mot("une deuxième médiatrice")
        l3 = self.bloc(["Il faut une deuxième", "médiatrice pour le trouver."], 34, MED2_C)
        self.col(l3, -0.8, xl)
        pc = point(cc, "C", RIGHT, 32)
        m2 = med_corde(c, b, cc, 0.7, 1.4, MED2_C)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeIn(pc), Create(segment(b, cc, sw=5)), run_time=0.45)
        self.play(Create(m2), FadeOut(cands), run_time=0.6)
        self.play(FadeIn(centre_pt(c, "O", sens=RIGHT), scale=2), run_time=0.35)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.9, 1.35), 1.35
        a, b, cc = pt(c, r, 2.75), pt(c, r, 1.6), pt(c, r, 0.45)
        mc = morceau(c, r, 0.15, 2.95)
        qm = hors_audit(Text("?", font_size=48, color=JAUNE_TITRE, weight=BOLD)).move_to(c)

        def h0(sc):
            sc.play(FadeIn(mc), FadeIn(qm, scale=1.4), run_time=0.45)

        def apres(sc):
            sc.play(FadeOut(qm), Create(segment(a, b, sw=4)), Create(segment(b, cc, sw=4)), run_time=0.35)
            sc.play(Create(med_corde(c, a, b, 0.4, 0.8)), Create(med_corde(c, b, cc, 0.4, 0.8, MED2_C)), run_time=0.6)
            sc.play(FadeIn(Dot(c, radius=0.1, color=CENTRE_C), scale=2), run_time=0.3)

        self.question_cercle("07-question", "07b-reponse",
                             ["Pour retrouver le centre perdu", "d'un cercle, combien de", "médiatrices de cordes faut-il",
                              "tracer, au minimum ?"],
                             [self.choix("une"), self.choix("trois"), self.choix("deux")], 2,
                             ["Deux médiatrices suffisent :", "elles se croisent en un", "seul point, le centre."],
                             -0.25, mot_q="Pour retrouver", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (OA = 12 cm, le diamètre) ──────────────────────────────
    def lab_defi(self, s, c, d, couleur, fs=26):
        """Une mesure posée à c + d, sur un fond sombre (relecture HD du 02/12 : « 12 cm » était sur l'anneau de
        l'assiette et touchait A, « 24 cm » sur la médiatrice rose). Places calculées hors des traits."""
        t = Text(s, font_size=fs, color=couleur, weight=BOLD).move_to(c + P(*d))
        bg = RoundedRectangle(width=t.width + 0.16, height=t.height + 0.12, corner_radius=0.06, fill_color="#0b1120",
                              fill_opacity=0.82, stroke_width=0).move_to(t)
        return hors_audit(VGroup(bg, t))

    def fig_defi(self):
        c, r = P(-3.6, -0.5), 2.2
        a, b, cc = pt(c, r, 2.75), pt(c, r, 1.6), pt(c, r, 0.45)
        g = VGroup(morceau(c, r, 0.15, 2.95), segment(a, b, sw=4), segment(b, cc, sw=4),
                   med_corde(c, a, b, 0.6, 1.4), med_corde(c, b, cc, 0.6, 1.4, MED2_C))
        return c, r, a, g

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        c, r, a, g = self.fig_defi()
        xl = 0.4
        self.au_mot("Camille trace")
        l1 = self.bloc(["Camille trace deux", "médiatrices de cordes."], 34, MED_C)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(g), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Elles se croisent en O")
        o = centre_pt(c, "O", sens=RIGHT)
        l2 = self.t("Elles se croisent en O.", 34, CENTRE_C)
        self.col(l2, 1.2, xl)
        self.play(FadeIn(o, scale=1.8), FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        self.au_mot("12 centimètres")
        pa = point(a, "A", LEFT, 34)
        oa = seg(c, a, RAYON_C, 7)
        e12 = self.lab_defi("12 cm", c, (-1.08, -0.18), RAYON_C)
        l3 = self.ligne([("OA", WHITE), ("= 12 cm", RAYON_C)], 42)
        self.col(l3, 0.3, xl)
        self.play(FadeIn(pa), Create(oa), FadeIn(e12), FadeIn(l3, shift=UP * 0.1), run_time=0.5)
        self.au_mot("avec A sur le bord")
        l3b = self.t("avec A sur le bord.", 32)
        self.col(l3b, -0.4, xl)
        self.play(FadeIn(l3b, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Quel était le diamètre")
        q = self.bloc(["Quel était le diamètre", "de l'assiette ?"], 38, JAUNE_TITRE)
        self.col(q, -1.25, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.35)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        c, r, a, g = self.fig_defi()
        o = centre_pt(c, "O", sens=DOWN)
        o[1].move_to(c + P(0.03, -0.62))   # O sous le centre, entre les deux médiatrices : le diamètre ne le barre pas
        self.add(g, o, point(a, "A", LEFT, 34))
        xl = 0.4
        self.au_mot("O est le centre")
        l1 = self.bloc(["O est le centre,", "et A est sur le bord :"], 34, CENTRE_C)
        self.col(l1, 2.3, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("O A est un rayon")
        l2 = self.ligne([("OA est un rayon :", RAYON_C), ("12 cm", RAYON_C)], 36)
        self.col(l2, 1.25, xl)
        oa = seg(c, a, RAYON_C, 7)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(oa), run_time=0.4)
        self.au_mot("12 centimètres")
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(self.lab_defi("12 cm", c, (-1.08, -0.18), RAYON_C)),
                  run_time=0.3)
        self.au_mot("Le diamètre vaut deux rayons")
        l3 = self.t("Le diamètre vaut deux rayons :", 34, DIAM_C)
        self.col(l3, 0.3, xl)
        dia = seg(a, 2 * c - a, DIAM_C, 7)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(dia), run_time=0.5)
        tracer_au_compas(self, c, r, GRAY_B, run_time=1.0, sw=4, h=0.9)
        self.au_mot("12 plus 12")
        l4 = self.ligne([("12 + 12", BLEU_D), ("= 24 cm", VERT_OK)], 48, buff=0.35)
        self.col(l4, -0.75, xl)
        self.play(FadeIn(l4[0], scale=1.2), run_time=0.3)
        self.au_mot("24 centimètres")
        e24 = self.lab_defi("24 cm", c, (2.95, -1.12), DIAM_C, 28)   # au bout du diamètre, hors des médiatrices
        self.play(FadeIn(l4[1], shift=UP * 0.1), FadeIn(e24), run_time=0.35)
        self.insister(l4[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c, r = ORIGIN, 1.5
        a, b, cc = pt(c, r, 2.75), pt(c, r, 1.6), pt(c, r, 0.45)
        fig = VGroup(bord(c, r, BORD_C, 5), segment(a, b, sw=4), segment(b, cc, sw=4),
                     med_corde(c, a, b, 0.4, 0.8), med_corde(c, b, cc, 0.4, 0.8, MED2_C),
                     Dot(c, radius=0.09, color=CENTRE_C))
        lignes = self.finale_gauche(fig, textes=[
            ("Le centre est sur la médiatrice", "de chaque corde."),
            ("Avec le centre et l'équerre :", "le milieu d'une corde."),
            ("Sans le centre : deux médiatrices,", "elles se croisent au centre.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Le centre d'un cercle")
        self.montrer_ligne(lignes[0], Indicate(fig[3], scale_factor=1.05))
        self.au_mot("Avec le centre")
        self.montrer_ligne(lignes[1], Indicate(fig[1], scale_factor=1.1))
        self.au_mot("Sans le centre")
        self.montrer_ligne(lignes[2], Indicate(fig[5], scale_factor=1.8))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_corde()
        self.ecran_milieu()
        self.ecran_centre()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
