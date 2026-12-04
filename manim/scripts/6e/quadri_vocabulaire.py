# quadri_vocabulaire.py
# EleveAI — Maths 6e — série « 6e fin », lot 4, QUADRILATÈRES Q1 : NOMMER, SOMMETS, CÔTÉS, DIAGONALES
# (micro quadrilatere_nommer_vocabulaire), AVEC VOIX. Paysage 16:9, CEINTURE VERTE.
# Short jumeau : 6e-quadri-vocabulaire-short (« Le nom du cerf-volant »).
# Décor et métier : Paul, FABRICANT DE CERFS-VOLANTS (la voile ABCD, les deux baguettes en croix = les diagonales).
# Q1 B (AC est une diagonale), Q2 A (CD est opposé à AB). Piège : ACBD traverse la voile.
# Voix : manim/voix/6e-quadri-vocabulaire.json (validée le 04/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py quadri:vocabulaire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/quadri_vocabulaire.py QuadriVocabulaire6e
# HD (par la file) : bash <notes>/quadri-paysage-hd.sh vocabulaire QuadriVocabulaire6e 01
# Sortie : manim/sorties/6e/maths/quadrilateres/01-vocabulaire/eleveai-maths-6e-quadri-vocabulaire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from quadri_6e_commun import *  # noqa: E402,F403

BOIS_B = "#a16207"    # les baguettes de bois
VOILE_C = QUAD_C


def baguettes(pts, sw=9):
    """Les deux baguettes de bois en croix (sur les diagonales)."""
    return VGroup(Line(pts[0], pts[2], stroke_color=BOIS_B, stroke_width=sw),
                  Line(pts[1], pts[3], stroke_color=BOIS_B, stroke_width=sw))


def queue(c, s=1.0):
    """La queue du cerf-volant, accrochée en c (le sommet du bas), avec trois nœuds."""
    c = np.array(c, dtype=float)
    pts = [c + P(0.35 * np.sin(k * 1.3), -0.32 * k) * s for k in range(8)]
    q = VMobject(stroke_color="#e2e8f0", stroke_width=3).set_points_smoothly(pts)
    noeuds = VGroup()
    for k, col in ((2, "#f87171"), (4, "#facc15"), (6, "#4ade80")):
        p = pts[k]
        noeuds.add(Polygon(p, p + P(-0.22, 0.12) * s, p + P(-0.22, -0.12) * s, fill_color=col, fill_opacity=1, stroke_width=0),
                   Polygon(p, p + P(0.22, 0.12) * s, p + P(0.22, -0.12) * s, fill_color=col, fill_opacity=1, stroke_width=0))
    return VGroup(q, noeuds)


def kite(c, l=1.7, hh=1.35, hb=2.4):
    """Le cerf-volant : A en haut, B à droite, C en bas, D à gauche (on tourne dans le sens des aiguilles)."""
    return pts_cerf_volant(c, l, hh, hb)


class QuadriVocabulaire6e(PaysageQuadri6e):
    nom_voix = "6e-quadri-vocabulaire"
    fichier_marques = "quadri_vocabulaire_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Nommer un quadrilatère", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Nommer")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        pts = kite(P(3.9, 0.55), 1.15, 0.85, 1.55)
        v = quad(pts, VOILE_C, 0.3)
        lettres = noms_sommets(pts, "ABCD", 34)
        q = self.bloc(["Ses sommets,", "ses côtés", "et ses diagonales."], 38)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(v), FadeIn(lettres), run_time=0.5)
        self.au_mot("Ses sommets")
        self.play(FadeIn(q[0], shift=UP * 0.2), LaggedStart(*[Indicate(t, scale_factor=1.5) for t in lettres], lag_ratio=0.15),
                  run_time=0.6)
        self.au_mot("ses côtés")
        self.play(FadeIn(q[1], shift=UP * 0.2), Indicate(v, color=JAUNE_TITRE, scale_factor=1.05), run_time=0.45)
        self.au_mot("et ses diagonales")
        q[2].set_color(DIAG_C)
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(diagonales(pts)), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Paul, fabricant de cerfs-volants ──────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        pa = paul(1.3).move_to(P(-5.2, -0.4))
        self.au_mot("Voici Paul")
        nom = self.t("Paul", 40, BLEU_CALCUL).next_to(pa, UP, buff=0.35)
        self.play(FadeIn(pa, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il fabrique des cerfs-volants")
        met = self.bloc(["fabricant de", "cerfs-volants"], 26, BLEU_CALCUL).next_to(pa, DOWN, buff=0.18)
        pts = kite(P(-1.7, 0.95))
        v = quad(pts, VOILE_C, 0.35)
        bg = baguettes(pts)
        qu = queue(pts[2], 0.7)
        fil = Line(pts[2], pa.get_right() + UP * 0.1, stroke_color="#e2e8f0", stroke_width=2)
        self.play(FadeIn(met, shift=DOWN * 0.1), Create(fil), DrawBorderThenFill(v), run_time=0.8)
        self.play(Create(bg), Create(qu), run_time=0.6)
        xl = 1.2
        self.au_mot("Sa voile a 4 côtés")
        l1 = self.ligne([("Sa voile a", WHITE), ("4 côtés", JAUNE_TITRE)], 40)
        self.col(l1, 2.3, xl)
        cotes = VGroup(*[Line(pts[i], pts[(i + 1) % 4], stroke_color=JAUNE_TITRE, stroke_width=9) for i in range(4)])
        self.play(FadeIn(l1, shift=UP * 0.1), LaggedStart(*[Create(c) for c in cotes], lag_ratio=0.3), run_time=0.8)
        self.au_mot("c'est un quadrilatère")
        l2 = self.bloc(["c'est un", "quadrilatère."], 44, QUAD_C)
        self.col(l2, 1.0, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeOut(cotes), run_time=0.45)
        self.insister(l2[1], 1.15, 0.3)
        self.au_mot("Ses 4 sommets")
        l3 = self.ligne([("Ses", WHITE), ("4 sommets :", JAUNE_TITRE)], 40)
        self.col(l3, -0.5, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        lettres = noms_sommets(pts, "ABCD", 44, ecart=0.24)
        l4 = self.t("A, B, C et D.", 44, WHITE)
        self.col(l4, -1.5, xl)
        for k, s in enumerate("ABCD"):
            self.au_mot(s if s != "A" else "A, B")
            self.play(FadeIn(lettres[k], scale=1.6), Flash(pts[k], color=JAUNE_TITRE, line_length=0.18), run_time=0.3)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 02 : nommer en tournant autour ──────────────────────────────────────
    def fig_gauche(self, c=P(-3.4, 0.1)):
        pts = kite(c)
        return pts, VGroup(quad(pts, VOILE_C, 0.3), noms_sommets(pts, "ABCD", 46, ecart=0.24))

    def ecran_nommer(self):
        self.ecran("02-nommer")
        pts, fig = self.fig_gauche()
        self.add(fig)
        xl = 0.6
        self.au_mot("Pour nommer la figure")
        l1 = self.bloc(["Pour nommer la figure,", "on tourne autour,", "sans sauter de sommet :"], 38)
        self.col(l1, 2.3, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("on tourne autour")
        tour = VMobject().set_points_as_corners([pts[0], pts[1], pts[2], pts[3], pts[0]])
        pion = Dot(pts[0], radius=0.14, color=JAUNE_TITRE)
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(pion), run_time=0.3)
        self.au_mot("sans sauter")
        self.play(FadeIn(l1[2], shift=UP * 0.1), run_time=0.3)
        trace = VGroup(*[Line(pts[i], pts[(i + 1) % 4], stroke_color=JAUNE_TITRE, stroke_width=8) for i in range(4)])
        nom = self.ligne([(s, JAUNE_TITRE) for s in "ABCD"], 64, buff=0.35)
        self.col(nom, 0.75, xl + 0.4)
        for k in range(4):
            self.au_mot(["A, B", "B, C", "C, D", "D. C"][k])
            self.play(FadeIn(nom[k], scale=1.5), Indicate(fig[1][k], color=JAUNE_TITRE, scale_factor=1.5),
                      Create(trace[k]), pion.animate.move_to(pts[(k + 1) % 4]), run_time=0.35)
        self.au_mot("C'est le quadrilatère")
        l2 = self.t("le quadrilatère ABCD.", 40, QUAD_C)
        self.col(l2, -0.4, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeOut(pion), run_time=0.4)
        self.au_mot("En partant de B")
        l3 = self.bloc(["En partant de B :", "BCDA marche aussi."], 38, VERT_OK)
        self.col(l3, -1.6, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), Indicate(fig[1][1], color=VERT_OK, scale_factor=1.6), run_time=0.4)
        self.au_mot("marche aussi")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.35)
        self.attendre_voix()

    # ── 03 : côtés consécutifs, côtés opposés ───────────────────────────────
    def ecran_cotes(self):
        self.ecran("03-cotes")
        pts, fig = self.fig_gauche()
        self.add(fig)
        xl = 0.6
        cote = lambda i, col: Line(pts[i], pts[(i + 1) % 4], stroke_color=col, stroke_width=10)
        self.au_mot("Les 4 côtés")
        l1 = self.ligne([("Les", WHITE), ("4 côtés :", JAUNE_TITRE)], 40)
        self.col(l1, 2.4, xl)
        noms = self.ligne([("AB,", WHITE), ("BC,", WHITE), ("CD,", WHITE), ("DA.", WHITE)], 40, buff=0.3)
        self.col(noms, 1.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        cs = VGroup()
        for k, ext in enumerate(["A B,", "B C,", "C D", "D A."]):
            self.au_mot(ext)
            c = cote(k, JAUNE_TITRE)
            cs.add(c)
            self.play(Create(c), FadeIn(noms[k], shift=UP * 0.1), run_time=0.3)
        self.bring_to_front(fig[1])
        self.au_mot("A B et B C se touchent")
        self.play(FadeOut(cs), run_time=0.2)
        ab, bc = cote(0, VERT_OK), cote(1, VERT_OK)
        l2 = self.bloc(["AB et BC se touchent en B :", "ils sont consécutifs."], 36)
        l2[1].set_color(VERT_OK)
        self.col(l2, 0.35, xl)
        self.play(Create(ab), Create(bc), FadeIn(l2[0], shift=UP * 0.1), run_time=0.45)
        self.play(Indicate(fig[1][1], color=VERT_OK, scale_factor=1.7), run_time=0.4)
        self.au_mot("ils sont consécutifs")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("A B et C D ne se touchent pas")
        cd = cote(2, PARA_C)
        ab2 = cote(0, PARA_C)
        l3 = self.bloc(["AB et CD ne se touchent pas :", "ils sont opposés."], 36)
        l3[1].set_color(PARA_C)
        self.col(l3, -1.25, xl)
        self.play(FadeOut(bc), ReplacementTransform(ab, ab2), Create(cd), FadeIn(l3[0], shift=UP * 0.1), run_time=0.5)
        self.bring_to_front(fig[1])
        self.au_mot("ils sont opposés")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.attendre_voix()

    # ── 04 : les diagonales (les baguettes) ─────────────────────────────────
    def ecran_diagonales(self):
        self.ecran("04-diagonales")
        pts, fig = self.fig_gauche()
        self.add(fig)
        xl = 0.6
        self.au_mot("Les deux baguettes en croix")
        bg = baguettes(pts)
        l1 = self.bloc(["Les deux baguettes en croix", "relient des sommets opposés :"], 36)
        self.col(l1, 2.3, xl)
        self.play(Create(bg[0]), Create(bg[1]), FadeIn(l1[0], shift=UP * 0.1), run_time=0.7)
        self.au_mot("relient des sommets opposés")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("A à C")
        l2 = self.ligne([("A à C,", DIAG_C), ("et B à D.", DIAG_C)], 40, buff=0.3)
        self.col(l2, 1.0, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Indicate(VGroup(fig[1][0], fig[1][2]), color=DIAG_C, scale_factor=1.5),
                  Indicate(bg[0], color=DIAG_C), run_time=0.5)
        self.au_mot("et B à D")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Indicate(VGroup(fig[1][1], fig[1][3]), color=DIAG_C, scale_factor=1.5),
                  Indicate(bg[1], color=DIAG_C), run_time=0.5)
        self.au_mot("Ce sont les deux diagonales")
        dg = diagonales(pts, DIAG_C, 7)
        l3 = self.bloc(["Ce sont les", "deux diagonales,", "[AC] et [BD]."], 42, DIAG_C)
        l3[0].set_color(WHITE)
        self.col(l3, -0.75, xl)
        self.play(FadeOut(bg), Create(dg), FadeIn(l3[0], shift=UP * 0.1), FadeIn(l3[1], shift=UP * 0.1), run_time=0.6)
        self.au_mot("A C et B D")
        self.play(FadeIn(l3[2], shift=UP * 0.1), run_time=0.35)
        self.insister(l3[1], 1.12, 0.3)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B : AC) ────────────────────────────────────
    def fig_q(self):
        pts = kite(P(-4.0, 1.95), 1.05, 0.8, 1.35)
        return pts, VGroup(quad(pts, VOILE_C, 0.3), noms_sommets(pts, "ABCD", 34, ecart=0.16))

    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        pts, fig = self.fig_q()

        def h0(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        def apres(sc):
            d = Line(pts[0], pts[2], stroke_color=VERT_OK, stroke_width=8)
            sc.play(Create(d), run_time=0.45)
            sc.bring_to_front(fig[1])

        self.question_cercle("05-question", "05b-reponse",
                             ["Dans le quadrilatère ABCD,", "quel segment", "est une diagonale ?"],
                             [self.choixn(["[AB]"], 34), self.choixn(["[AC]"], 34), self.choixn(["[CD]"], 34)], 1,
                             ["[AC] relie deux sommets opposés :", "c'est une diagonale.", "[AB] et [CD] sont des côtés."],
                             0.05, mot_q="Dans le quadrilatère", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (ACBD) ────────────────────────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        pts, fig = self.fig_gauche(P(-3.4, -0.25))
        self.add(fig)
        xl = 0.6
        self.au_mot("A C B D n'est pas un nom correct")
        faux = self.ligne([(s, FAUX_Q) for s in "ACBD"], 60, buff=0.3)
        self.col(faux, 1.9, xl + 0.3)
        l1 = self.t("n'est pas un nom correct.", 38, WHITE)
        self.col(l1, 1.0, xl)
        x = croix_rouge(faux.get_center(), 0.5, 8)
        self.play(FadeIn(faux, shift=UP * 0.1), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("De A à C")
        chemin = Line(pts[0], pts[2], stroke_color=FAUX_Q, stroke_width=9)
        l2 = self.bloc(["De A à C, on traverse la voile :", "c'est une diagonale,", "pas un côté."], 34)
        l2[1].set_color(DIAG_C)
        self.col(l2, -0.25, xl)
        self.play(Create(chemin), FadeIn(l2[0], shift=UP * 0.1), run_time=0.7)
        self.bring_to_front(fig[1])
        self.play(Indicate(chemin, color=FAUX_Q, scale_factor=1.05), run_time=0.4)
        self.au_mot("c'est une diagonale")
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(l2[2], shift=UP * 0.1), Create(x), run_time=0.45)
        self.au_mot("Deux lettres qui se suivent")
        l3 = self.bloc(["Deux lettres qui se suivent :", "deux sommets voisins."], 34, VERT_OK)
        l3[0].set_color(WHITE)
        self.col(l3, -1.95, xl)
        self.play(FadeIn(l3[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("deux sommets voisins")
        ab = Line(pts[0], pts[1], stroke_color=VERT_OK, stroke_width=9)
        self.play(FadeIn(l3[1], shift=UP * 0.1), Create(ab), run_time=0.45)
        self.bring_to_front(fig[1])
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A : CD) ────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        pts, fig = self.fig_q()
        ab = Line(pts[0], pts[1], stroke_color=JAUNE_TITRE, stroke_width=8)

        def h0(sc):
            sc.play(FadeIn(fig), run_time=0.35)

        def h1(sc):
            sc.play(Create(ab), run_time=0.35)
            sc.bring_to_front(fig[1])

        def apres(sc):
            cd = Line(pts[2], pts[3], stroke_color=VERT_OK, stroke_width=8)
            sc.play(Create(cd), run_time=0.45)
            sc.bring_to_front(fig[1])

        self.question_cercle("07-question", "07b-reponse",
                             ["Dans le quadrilatère ABCD,", "quel côté est opposé", "au côté [AB] ?"],
                             [self.choixn(["[CD]"], 34), self.choixn(["[BC]"], 34), self.choixn(["[DA]"], 34)], 0,
                             ["[CD] ne touche pas [AB] :", "c'est le côté opposé.", "[BC] et [DA] touchent [AB] :",
                              "ils sont consécutifs."],
                             0.05, mot_q="Dans le quadrilatère", hooks={0: h0, 2: h1}, autres_r=apres)

    # ── 08 : le défi (ficelles et baguettes) ────────────────────────────────
    def fig_defi(self):
        pts = kite(P(-3.5, -0.2), 1.5, 1.15, 2.1)
        return pts, VGroup(quad(pts, VOILE_C, 0.3), noms_sommets(pts, "ABCD", 40, ecart=0.22))

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        pts, fig = self.fig_defi()
        self.add(fig)
        xl = 0.6
        self.au_mot("Paul coud une ficelle")
        fic = VGroup(*[DashedLine(pts[i], pts[(i + 1) % 4], color="#fde68a", stroke_width=5, dash_length=0.1)
                       for i in range(4)])
        l1 = self.bloc(["Paul coud une ficelle", "sur chaque côté,"], 38, "#fde68a")
        self.col(l1, 2.1, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), LaggedStart(*[Create(f) for f in fic], lag_ratio=0.3), run_time=0.8)
        self.au_mot("et colle une baguette")
        bg = baguettes(pts, 8)
        l2 = self.bloc(["et une baguette", "sur chaque diagonale."], 38, BOIS_B)
        self.col(l2, 0.75, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(bg), run_time=0.6)
        self.bring_to_front(fig[1])
        self.au_mot("Combien de ficelles")
        q = self.bloc(["Combien de ficelles,", "et combien de baguettes ?"], 40, JAUNE_TITRE)
        self.col(q, -0.65, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-2.3)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        pts, fig = self.fig_defi()
        self.add(fig)
        xl = 0.6
        o = centre(pts)
        self.au_mot("4 côtés")
        fic = VGroup(*[Line(pts[i], pts[(i + 1) % 4], stroke_color="#fde68a", stroke_width=8) for i in range(4)])
        nums = VGroup(*[hors_audit(Text(str(i + 1), font_size=34, color="#fde68a", weight=BOLD))
                        .move_to((pts[i] + pts[(i + 1) % 4]) / 2 + 0.45 * _n_dehors(pts[i], pts[(i + 1) % 4], o))
                        for i in range(4)])
        l1 = self.bloc(["4 côtés,", "donc 4 ficelles."], 42)
        l1[1].set_color("#fde68a")
        self.col(l1, 1.9, xl)
        self.play(LaggedStart(*[AnimationGroup(Create(f), FadeIn(n)) for f, n in zip(fic, nums)], lag_ratio=0.25),
                  FadeIn(l1[0], shift=UP * 0.1), run_time=0.9)
        self.bring_to_front(fig[1])
        self.au_mot("donc 4 ficelles")
        self.play(FadeIn(l1[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l1[1], 1.12, 0.25)
        self.au_mot("2 diagonales")
        bg = baguettes(pts, 9)
        l2 = self.bloc(["2 diagonales,", "donc 2 baguettes."], 42)
        l2[1].set_color(BOIS_B)
        self.col(l2, -0.2, xl)
        self.play(Create(bg), FadeIn(l2[0], shift=UP * 0.1), run_time=0.5)
        self.bring_to_front(fig[1])
        self.au_mot("donc 2 baguettes")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l2[1], 1.12, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        pts = kite(ORIGIN, 1.2, 0.95, 1.7)
        fig = VGroup(quad(pts, VOILE_C, 0.3), noms_sommets(pts, "ABCD", 34, ecart=0.16), diagonales(pts, DIAG_C, 5))
        lignes = self.finale_gauche(fig, textes=[
            ("On nomme un quadrilatère", "en tournant autour : ABCD."),
            ("Il a 4 côtés,",),
            ("et 2 diagonales qui relient", "les sommets opposés.")],
            fs=32, xl=-2.1)
        self.add(fig[0], fig[1])
        self.au_mot("On nomme un quadrilatère")
        self.montrer_ligne(lignes[0], LaggedStart(*[Indicate(t, scale_factor=1.5) for t in fig[1]], lag_ratio=0.2))
        self.au_mot("Il a 4 côtés")
        self.montrer_ligne(lignes[1], Indicate(fig[0], color=JAUNE_TITRE, scale_factor=1.05))
        self.au_mot("et 2 diagonales")
        self.montrer_ligne(lignes[2], Create(fig[2]))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_nommer()
        self.ecran_cotes()
        self.ecran_diagonales()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")


def _n_dehors(a, b, o):
    """La normale unitaire au côté [ab], tournée vers l'extérieur (loin de o)."""
    a, b, o = (np.array(x, dtype=float) for x in (a, b, o))
    u = (b - a) / np.linalg.norm(b - a)
    n = np.array([-u[1], u[0], 0.0])
    return n if ((a + b) / 2 - o) @ n > 0 else -n
