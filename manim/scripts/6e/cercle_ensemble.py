# cercle_ensemble.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, CERCLE C2 : LE CERCLE ET LE DISQUE, DES ENSEMBLES DE POINTS
# (micro cercle_ensemble), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-cercle-ensemble-short
# (Ti Margo à 3 m pile de l'arroseur : mouillé, il est sur le cercle).
# Décor et métier : Hugo, AGRICULTEUR, et son arroseur (jet de 5 m). Q1 B (OM = 5 cm : sur le cercle),
# Q2 A (ON = 4 cm : dans le disque, pas sur le cercle).
# Voix : manim/voix/6e-cercle-ensemble.json (validée le 30/11, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:ensemble
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/cercle_ensemble.py CercleEnsemble6e
# python -m manim render -qh --disable_caching manim/scripts/6e/cercle_ensemble.py CercleEnsemble6e -o eleveai-maths-6e-cercle-ensemble --media_dir manim/scripts/6e/media-cercle-02
# Sortie : manim/sorties/6e/maths/cercle/02-ensemble/eleveai-maths-6e-cercle-ensemble.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from cercle_6e_commun import *  # noqa: E402,F403

CHAMP_C, CHAMP_B = "#3f6212", "#1a2e05"   # le champ (vu de dessus)
SEC_C = "#a16207"                         # la terre sèche


def pt(c, r, a):
    return np.array(c) + r * np.array([np.cos(a), np.sin(a), 0])


def champ(c, w=6.0, h=5.7):
    f = RoundedRectangle(width=w, height=h, corner_radius=0.25, fill_color=CHAMP_C, fill_opacity=1, stroke_color=CHAMP_B,
                         stroke_width=4).move_to(c)
    rng = np.random.default_rng(4)
    sillons = VGroup(*[Line(f.get_left() + RIGHT * 0.2 + UP * (y - h / 2), f.get_right() + LEFT * 0.2 + UP * (y - h / 2),
                            color="#4d7c0f", stroke_width=3) for y in np.linspace(0.35, h - 0.35, 9)])
    return VGroup(f, sillons)


def tomate(s=1.0):
    return VGroup(Circle(0.17 * s, fill_color="#dc2626", fill_opacity=1, stroke_color="#7f1d1d", stroke_width=2),
                  Star(5, outer_radius=0.09 * s, inner_radius=0.04 * s, fill_color="#16a34a", fill_opacity=1,
                       stroke_width=0).shift(UP * 0.12 * s))


def salade(s=1.0):
    return VGroup(*[Circle(0.2 * s * k, fill_color=col, fill_opacity=1, stroke_color="#14532d", stroke_width=2)
                    for k, col in ((1, "#86efac"), (0.62, "#4ade80"), (0.3, "#bbf7d0"))])


def fleur(s=1.0, couleur="#f472b6"):
    pet = VGroup(*[Circle(0.08 * s, fill_color=couleur, fill_opacity=1, stroke_width=0)
                   .move_to(0.1 * s * np.array([np.cos(a), np.sin(a), 0])) for a in np.linspace(0, TAU, 6)[:-1]])
    return VGroup(pet, Circle(0.06 * s, fill_color="#facc15", fill_opacity=1, stroke_width=0))


class CercleEnsemble6e(PaysageCercle6e):
    nom_voix = "6e-cercle-ensemble"
    fichier_marques = "cercle_ensemble_marques.json"
    ceinture = "verte"

    C = P(-3.25, -0.2)   # l'arroseur, le centre O
    U = 0.42             # 1 m = 0,42 unité : rayon 5 m = 2,1

    def decor(self, avec_champ=True):
        g = VGroup()
        if avec_champ:
            g.add(champ(self.C))
        g.add(arroseur(0.55).move_to(self.C + UP * 0.12))
        return g

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le cercle et le disque", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Le cercle et le disque")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c, r = P(3.1, 0.4), 1.45
        q = self.bloc(["Des ensembles", "de points :", "la distance au centre."], 38)
        q.move_to(P(0, 0.4)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("des ensembles de points")
        pts = VGroup(*[Dot(pt(c, r, a), radius=0.06, color=BORD_C) for a in np.linspace(0, TAU, 28, endpoint=False)])
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(q[1], shift=UP * 0.2),
                  LaggedStart(*[FadeIn(p, scale=2) for p in pts], lag_ratio=0.04), run_time=0.9)
        self.au_mot("la distance au centre")
        o = centre_pt(c, sens=DL)
        ray = seg(c, pt(c, r, 0.6))
        self.play(FadeIn(q[2], shift=UP * 0.2), FadeIn(o, scale=1.5), Create(ray), run_time=0.5)
        self.play(FadeIn(disque(c, r, DISQUE_C, 0.35)), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Hugo, agriculteur ──────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        hg = hugo(1.2).move_to(P(4.4, 0.45))
        self.au_mot("Voici Hugo")
        nom = self.t("Hugo", 40, BLEU_CALCUL).next_to(hg, UP, buff=0.35)
        self.play(FadeIn(hg, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est agriculteur")
        met = self.t("agriculteur", 30, BLEU_CALCUL).next_to(hg, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        ch = champ(self.C)
        self.au_mot("Au milieu de son champ")
        self.play(FadeIn(ch, scale=0.95), run_time=0.5)
        ar = arroseur(0.55).move_to(self.C + UP * 0.12)
        self.au_mot("un arroseur tourne")
        jet = always_redraw(lambda: VGroup())
        v = ValueTracker(0)

        def jets():
            a = v.get_value()
            return VGroup(*[DashedLine(self.C, pt(self.C, 5 * self.U, a + k * TAU / 3), dash_length=0.12,
                                       color="#7dd3fc", stroke_width=4) for k in range(3)])
        jet = always_redraw(jets)
        self.play(FadeIn(ar, scale=1.3), run_time=0.35)
        self.add(jet)
        self.play(v.animate.set_value(TAU / 3), run_time=1.0, rate_func=linear)
        self.au_mot("Son jet porte")
        l = self.ligne([("Son jet porte", "#7dd3fc"), ("à 5 m,", "#7dd3fc")], 38)
        l.move_to(P(-3.6, 3.15))
        self.play(FadeIn(l[0], shift=DOWN * 0.1), v.animate.set_value(TAU / 2), run_time=0.5, rate_func=linear)
        self.au_mot("à 5 mètres")
        self.play(FadeIn(l[1], shift=DOWN * 0.1), v.animate.set_value(TAU * 2 / 3), run_time=0.4, rate_func=linear)
        self.au_mot("pas plus loin")
        stop = self.t("pas plus loin !", 34, ROUGE_ERREUR).next_to(l, RIGHT, buff=0.3)
        aligner_base(VGroup(l, stop))
        self.play(FadeIn(stop, shift=UP * 0.1), v.animate.set_value(TAU), run_time=0.6, rate_func=linear)
        jet.clear_updaters()
        self.attendre_voix()

    # ── 02 : le cercle ──────────────────────────────────────────────────────
    def ecran_cercle(self):
        self.ecran("02-cercle")
        self.add(self.decor())
        R = 5 * self.U
        xl = 0.45
        self.au_mot("Le cercle de centre O")
        l1 = self.ligne([("Le cercle", BORD_C), ("de centre O", CENTRE_C)], 40)
        self.col(l1, 2.55, xl)
        o = centre_pt(self.C + DOWN * 0.02, sens=DL)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(o, scale=1.5), run_time=0.4)
        self.au_mot("de rayon 5 mètres")
        l2 = self.t("et de rayon 5 m :", 38, RAYON_C)
        self.col(l2, 1.75, xl)
        ray = seg(self.C, pt(self.C, R, 0.5), RAYON_C, 7)
        e5 = etiquette_seg("5 m", self.C, pt(self.C, R, 0.5), 30, RAYON_C, cote=1)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(ray), FadeIn(e5), run_time=0.45)
        self.au_mot("tous les points")
        l3 = VGroup(self.t("tous les points", 38), self.ligne([("à 5 m", WHITE), ("exactement", WHITE)], 38),
                    self.t("du centre.", 38)).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(l3, 0.4, xl)
        pts = VGroup(*[Dot(pt(self.C, R, a), radius=0.07, color=BORD_C) for a in np.linspace(0, TAU, 24, endpoint=False)])
        self.play(FadeIn(l3[0], shift=UP * 0.1), LaggedStart(*[FadeIn(p, scale=2) for p in pts], lag_ratio=0.05),
                  run_time=0.9)
        self.au_mot("à 5 mètres exactement")
        self.play(FadeIn(l3[1][0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("exactement")
        self.play(FadeIn(l3[1][1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("du centre")
        cer = bord(self.C, R, BORD_C, 8)
        self.play(FadeIn(l3[2], shift=UP * 0.1), Create(cer), run_time=0.7)
        self.au_mot("les gouttes les plus lointaines")
        l4 = self.bloc(["Là tombent les gouttes", "les plus lointaines."], 32, "#7dd3fc")
        self.col(l4, -1.45, xl)
        gt = gouttes(self.C, R, 16, "#7dd3fc", 0.09)
        self.play(FadeIn(l4, shift=UP * 0.1), LaggedStart(*[FadeIn(g, shift=DOWN * 0.2) for g in gt], lag_ratio=0.06),
                  run_time=0.9)
        self.attendre_voix()

    # ── 03 : le disque ──────────────────────────────────────────────────────
    def ecran_disque(self):
        self.ecran("03-disque")
        self.add(self.decor())
        R = 5 * self.U
        cer = bord(self.C, R, BORD_C, 6)
        o = centre_pt(self.C + DOWN * 0.02, sens=DL)
        self.add(cer, o)
        xl = 0.45
        self.au_mot("Le disque")
        l1 = self.t("Le disque :", 44, DISQUE_C)
        self.col(l1, 2.5, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("tous les points")
        l2 = VGroup(self.t("tous les points", 38), self.ligne([("à 5 m", WHITE), ("ou moins", WHITE)], 38),
                    self.t("du centre.", 38)).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(l2, 1.3, xl)
        rng = np.random.default_rng(11)
        pts = VGroup(*[Dot(pt(self.C, R * np.sqrt(rng.uniform(0, 1)), rng.uniform(0, TAU)), radius=0.055,
                           color=DISQUE_C) for _ in range(45)])
        self.play(FadeIn(l2[0], shift=UP * 0.1), LaggedStart(*[FadeIn(p, scale=2) for p in pts], lag_ratio=0.02),
                  run_time=0.9)
        self.au_mot("5 mètres ou moins")
        self.play(FadeIn(l2[1][0], shift=UP * 0.1), run_time=0.25)
        self.au_mot("ou moins")
        self.play(FadeIn(l2[1][1], shift=UP * 0.1), run_time=0.25)
        self.au_mot("du centre")
        self.play(FadeIn(l2[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("toute la zone arrosée")
        l3 = self.t("toute la zone arrosée !", 38, DISQUE_C)
        self.col(l3, -0.5, xl)
        dq = disque(self.C, R, DISQUE_C, 0.55)
        self.play(FadeIn(l3, shift=UP * 0.1), GrowFromCenter(dq), FadeOut(pts), run_time=0.8)
        self.play(Indicate(dq, color=DISQUE_C, scale_factor=1.03), run_time=0.5)
        self.attendre_voix()

    # ── 04 : tester un point ────────────────────────────────────────────────
    def ecran_tester(self):
        self.ecran("04-tester")
        self.add(self.decor())
        R = 5 * self.U
        dq = disque(self.C, R, DISQUE_C, 0.4)
        cer = bord(self.C, R, BORD_C, 6)
        self.add(dq, cer, centre_pt(self.C + DOWN * 0.02, sens=DL))
        xl = 0.3
        self.au_mot("on mesure sa distance au centre")
        l0 = self.bloc(["On mesure sa distance", "au centre :"], 36, JAUNE_TITRE)
        self.col(l0, 2.55, xl)
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.4)
        cas = [(6.4, 2.55, DEHORS_C, "Plus de 5", ("Plus de 5 m :", "dehors, au sec.")),
               (5.0, 0.6, BORD_C, "5 mètres exactement", ("5 m", "exactement :", "sur le cercle.")),
               (3.0, -0.75, DISQUE_C, "Moins de 5", ("Moins de 5 m :", "dans le disque."))]
        y = 1.3
        for d, a, coul, mot, morceaux in cas:
            self.au_mot(mot)
            l = self.ligne([(m, coul) for m in morceaux], 34)
            self.col(l, y, xl)
            p = pt(self.C, d * self.U, a)
            s = DashedLine(self.C, p, dash_length=0.1, color=WHITE, stroke_width=4)
            dot = Dot(p, radius=0.12, color=coul)
            et = VGroup()  # pas de longueur écrite : 6,4 et 3 ne sont pas dits (seul « 5 mètres » l'est)
            self.play(FadeIn(l[0], shift=UP * 0.1), Create(s), FadeIn(dot, scale=2), FadeIn(et), run_time=0.45)
            for k in range(1, len(morceaux)):
                if k < len(morceaux) - 1:
                    self.au_mot(morceaux[k].rstrip(" :"))
                self.play(FadeIn(l[k], shift=UP * 0.1), run_time=0.3)
            self.play(Indicate(dot, scale_factor=1.6, color=coul), run_time=0.35)
            y -= 1.0
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.5), 1.25
        cer = bord(c, r, BORD_C, 7)
        o = centre_pt(c, sens=DL, fs=28)
        m = pt(c, r, 0.55)
        sm = seg(c, m, WHITE, 5)
        dm = point_nomme(m, "M", WHITE, UR, 30)
        e5 = etiquette_seg("5 cm", c, m, 26, WHITE, cote=-1, buff=0.12)

        def h0(sc):
            sc.play(FadeIn(o), Create(sm), FadeIn(dm), FadeIn(e5), run_time=0.4)

        def h1(sc):
            sc.play(Create(cer), run_time=0.45)

        def apres(sc):
            sc.play(Indicate(dm, color=BORD_C, scale_factor=1.6), cer.animate.set_stroke(width=11), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["OM = 5 cm.", "Le point M est-il", "sur le cercle de centre O", "et de rayon 5 cm ?"],
                             [self.choix("non, il est dedans"), self.choix("oui, il est sur le cercle"),
                              self.choix("non, il est dehors")], 1,
                             ["M est à 5 cm exactement", "de O : il est sur le cercle."],
                             -0.25, couper={0: ("M est à 5 cm", "exactement")}, mot_q="O M",
                             hooks={0: h0, 2: h1}, autres_r=apres)

    def choix2(self, a, b, fs=28):
        """Un choix sur deux lignes (trop long pour la carte sur une seule)."""
        g = VGroup(Text(a, font_size=fs, color=WHITE), Text(b, font_size=fs, color=WHITE)).arrange(
            DOWN, aligned_edge=LEFT, buff=0.08)
        for m in g:
            m._bloc = True
        return hors_audit(g)

    # ── 06 : le piège (dans le disque, pas sur le cercle) ───────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.au_mot("Attention")
        tit = self.t("Attention au piège !", 46, ROUGE_ERREUR)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.35)
        c, R = P(-3.5, -0.45), 2.3
        dq = disque(c, R, DISQUE_C, 0.4)
        cer = bord(c, R, BORD_C, 6)
        o = centre_pt(c, sens=DL)
        self.add(dq, cer, o)
        xl = 0.2
        self.au_mot("Un point à 3 mètres")
        l1 = self.ligne([("Un point à 3 m", WHITE), ("du centre :", WHITE)], 36)
        self.col(l1, 2.1, xl)
        p = pt(c, 3 / 5 * R, 2.2)
        s = DashedLine(c, p, dash_length=0.1, color=WHITE, stroke_width=4)
        dot = Dot(p, radius=0.13, color=JAUNE_TITRE)
        et = etiquette_seg("3 m", c, p, 28, WHITE, cote=-1, buff=0.12)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(s), FadeIn(dot, scale=2), FadeIn(et), run_time=0.5)
        self.au_mot("dans le disque")
        l2 = self.t("dans le disque : oui !", 36, VERT_OK)
        self.col(l2, 1.2, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(dq, color=DISQUE_C, scale_factor=1.03), run_time=0.45)
        self.au_mot("pas sur le cercle")
        l3 = self.t("sur le cercle : non !", 36, ROUGE_ERREUR)
        self.col(l3, 0.35, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Wiggle(dot), run_time=0.6)
        self.au_mot("Le cercle, c'est seulement le bord")
        l4 = self.ligne([("Le cercle :", BORD_C), ("seulement le bord", BORD_C)], 36)
        self.col(l4, -0.7, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), cer.animate.set_stroke(width=12), run_time=0.5)
        self.au_mot("5 mètres exactement")
        l5 = self.ligne([("à 5 m", BORD_C), ("exactement.", BORD_C)], 40)
        self.col(l5, -1.55, xl)
        r5 = seg(c, pt(c, R, -0.5), RAYON_C, 7)
        e5 = etiquette_seg("5 m", c, pt(c, R, -0.5), 28, RAYON_C, cote=1)
        self.play(FadeIn(l5[0], shift=UP * 0.1), Create(r5), FadeIn(e5), run_time=0.4)
        self.au_mot("exactement")
        self.play(FadeIn(l5[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l5, 1.12, 0.25)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.6, 1.4), 1.45
        dq = disque(c, r, DISQUE_C, 0.4)
        cer = bord(c, r, BORD_C, 6)
        o = centre_pt(c, sens=UL, fs=28)
        n = pt(c, r * 4 / 5, 0.35)
        sn = seg(c, n, WHITE, 5)
        dn = point_nomme(n, "N", WHITE, UR, 30)
        # (01/12) les étiquettes loin du centre : « 4 cm » au-dessus de ON, vers N ; « 5 cm » vers le bord
        e4 = etiquette_seg("4 cm", c + (n - c) * 0.3, n, 26, WHITE, cote=1, buff=0.12)
        r5 = seg(c, pt(c, r, PI * 1.2), RAYON_C, 5)
        e5 = etiquette_seg("5 cm", c + (pt(c, r, PI * 1.2) - c) * 0.4, pt(c, r, PI * 1.2), 26, RAYON_C, cote=-1,
                           buff=0.1)

        def h0(sc):
            sc.play(FadeIn(dq), Create(cer), FadeIn(o), run_time=0.4)

        def h1(sc):
            sc.play(Create(r5), FadeIn(e5), run_time=0.3)

        def h2(sc):
            sc.play(Create(sn), FadeIn(dn), FadeIn(e4), run_time=0.35)

        def apres(sc):
            sc.play(Indicate(dn, color=DISQUE_C, scale_factor=1.6), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["Le disque a pour centre O", "et pour rayon 5 cm.", "ON = 4 cm.",
                              "Où est le point N ?"],
                             [self.choix2("dans le disque,", "pas sur le cercle"), self.choix("sur le cercle"),
                              self.choix("en dehors du disque")], 0,
                             ["4 < 5 : N est dans le disque,", "à l'intérieur.", "Il n'est pas sur le bord."],
                             -0.15, mot_q="Le disque", hooks={0: h0, 1: h1, 2: h2}, autres_r=apres)

    # ── 08 : le défi (tomates, salade, fleur) ───────────────────────────────
    def plants(self):
        U = self.U
        return [("tomates", 6, tomate(1.4), PI * 0.78, "Un plant de tomates", "6 m"),
                ("salade", 4, salade(1.3), PI * 1.62, "Une salade", "4 m"),
                ("fleur", 5, fleur(1.6), PI * 0.12, "Une fleur", "5 m")]

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        dec = self.decor()
        self.play(FadeIn(dec), run_time=0.4)
        xl = 0.4
        y = 2.25
        for nom, d, mob, a, mot, et in self.plants():
            self.au_mot(mot)
            p = pt(self.C, d * self.U, a)
            mob.move_to(p)
            l = self.ligne([(mot.replace("Un plant de tomates", "Des tomates"), WHITE), (f"à {et}", JAUNE_TITRE)], 34)
            self.col(l, y, xl)
            s = DashedLine(self.C, p, dash_length=0.1, color=WHITE, stroke_width=3)
            self.play(FadeIn(mob, scale=1.5), FadeIn(l[0], shift=UP * 0.1), run_time=0.4)
            self.au_mot(f"{d} mètres")
            e = etiquette_seg(et, self.C, p, 26, JAUNE_TITRE, cote=1, buff=0.1)
            self.play(Create(s), FadeIn(e), FadeIn(l[1], shift=UP * 0.1), run_time=0.4)
            y -= 0.8
        self.au_mot("Lesquels reçoivent de l'eau")
        q = self.bloc(["Lesquels reçoivent", "de l'eau ?"], 40, JAUNE_TITRE)
        self.col(q, -0.6, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.25)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        R = 5 * self.U
        self.add(self.decor())
        dq = disque(self.C, R, DISQUE_C, 0.4)
        cer = bord(self.C, R, BORD_C, 6)
        self.play(FadeIn(dq), Create(cer), run_time=0.5)
        P_ = {}
        for nom, d, mob, a, mot, et in self.plants():
            p = pt(self.C, d * self.U, a)
            mob.move_to(p)
            P_[nom] = (mob, d, p)
            self.add(mob, etiquette_seg(et, self.C, p, 26, JAUNE_TITRE, cote=1, buff=0.1),
                     DashedLine(self.C, p, dash_length=0.1, color=WHITE, stroke_width=3))
        xl = 0.3
        lignes = [("salade", "La salade", ("La salade,", "à 4 m :", "dans le disque,"), "arrosée", VERT_OK, DISQUE_C),
                  ("fleur", "La fleur", ("La fleur,", "à 5 m :", "sur le cercle,"), "arrosée aussi", VERT_OK, BORD_C),
                  ("tomates", "Les tomates", ("Les tomates,", "à 6 m :", "dehors,"), "au sec", DEHORS_C, DEHORS_C)]
        y = 2.25
        for nom, mot, (t1, tm, t2), verdict, cv, c2 in lignes:
            self.au_mot(mot)
            l = self.ligne([(t1, WHITE), (tm, JAUNE_TITRE), (t2, c2)], 32)
            self.col(l, y, xl)
            mob = P_[nom][0]
            self.play(FadeIn(l[0], shift=UP * 0.1), Indicate(mob, scale_factor=1.4), run_time=0.35)
            self.au_mot(f"à {P_[nom][1]} mètres")
            self.play(FadeIn(l[1], shift=UP * 0.1), run_time=0.25)
            self.au_mot(t2.rstrip(","))
            self.play(FadeIn(l[2], shift=UP * 0.1), run_time=0.3)
            self.au_mot(verdict)
            v = self.t(verdict + " !", 34, cv)
            self.col(v, y - 0.55, xl + 0.4)
            marque = (self.coche(VERT_OK, 0.2) if cv == VERT_OK else Cross(stroke_color=DEHORS_C, stroke_width=6)
                      .scale(0.18)).next_to(mob, UP, buff=0.1)
            self.play(FadeIn(v, shift=UP * 0.1), FadeIn(marque, scale=1.4), run_time=0.35)
            y -= 1.35
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c, r = ORIGIN, 1.45
        fig = VGroup(disque(c, r, DISQUE_C, 0.4), bord(c, r, BORD_C, 7), seg(c, pt(c, r, 0.5), RAYON_C, 6),
                     Dot(c, radius=0.09, color=CENTRE_C),
                     hors_audit(Text("r", font_size=34, color=RAYON_C, weight=BOLD)).move_to(pt(c, r * 0.5, 0.5) + UL * 0.25))
        lignes = self.finale_gauche(fig, textes=[
            ("Le cercle :", "les points à la distance r exactement du centre."),
            ("Le disque :", "les points à r ou moins."),
            ("Pour placer un point, on compare", "sa distance au centre avec le rayon.")],
            fs=30, xl=-2.6)
        self.add(fig)
        self.au_mot("Le cercle")
        self.montrer_ligne(lignes[0], Indicate(fig[1], scale_factor=1.05))
        self.au_mot("Le disque")
        self.montrer_ligne(lignes[1], Indicate(fig[0], scale_factor=1.05))
        self.au_mot("Pour placer un point")
        self.montrer_ligne(lignes[2])
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_cercle()
        self.ecran_disque()
        self.ecran_tester()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
