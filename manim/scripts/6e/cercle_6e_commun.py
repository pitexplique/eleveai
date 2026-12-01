# cercle_6e_commun.py
# EleveAI — Maths 6e — série « 6e fin », lot 1, les 6 micros CERCLE (30/11/2026) :
# cercle_vocabulaire (C1), cercle_ensemble (C2), cercle_distance (C3), cercle_proportionnel (C4),
# cercle_perimetre (C5), cercle_defi (C6). Paysage Manim ; le short est un dessin animé Ti Margo
# (prototypes/ti-margo/films/6e-cercle*.js).
# Base : aire_6e_commun.py (→ CM2 → CM1 → calcul posé : synchro par jetons, audit, question-pause à gauche,
# LigneAlignee, finale « Ce que tu as appris »), IMPORTÉE sans la modifier. Ici : les personnages-métiers,
# les dessins du cercle (compas, pizza, arroseur, chèvre, roue, gâteau) et la FIN DU 26/11.
# Voix : manim/voix/6e-cercle-<ep>.json (validées par Frédéric le 30/11, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py cercle:<ep> (⛔ jamais sans argument)
#   → manim/scripts/6e/cercle_<ep>_marques.json.
# Code couleur de la série : le CERCLE (le bord) toujours ORANGE, le DISQUE (la surface) BLEU ciel,
# le rayon VERT, le diamètre VIOLET, le centre JAUNE.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "cm2"))

from aire_6e_commun import *  # noqa: E402,F401,F403
from aire_6e_commun import PaysageAire6eG  # noqa: E402,F401
from aire_cm2_commun import coiffe  # noqa: E402,F401
from mascotte import MascotteMargouillat  # noqa: E402,F401

BORD_C = "#fb923c"      # le cercle (le bord), toujours orange
DISQUE_C = "#38bdf8"    # le disque (la surface), bleu ciel
RAYON_C = "#4ade80"     # le rayon, vert
DIAM_C = "#c084fc"      # le diamètre, violet
CENTRE_C = "#facc15"    # le centre, jaune
DEHORS_C = "#f87171"    # dehors, rouge


# ── les personnages-métiers (5 filles, 5 garçons sur le lot ; ici les 6 du cercle) ─────────────

def jade(s=1.0):
    """Jade, pizzaïola : tablier rouge, toque blanche."""
    p = personne(peau="#e0ac69", tenue="#dc2626", cheveux="#111827", longs=True, s=s)
    p.add(coiffe(p, "#f8fafc"))
    return p


def hugo(s=1.0):
    """Hugo, agriculteur : salopette bleue, chapeau de paille."""
    p = personne(peau="#f1c27d", tenue="#1d4ed8", cheveux="#78350f", s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    bord = Ellipse(width=r * 3.0, height=r * 0.55, fill_color="#eab308", fill_opacity=1, stroke_width=0)
    dome = AnnularSector(inner_radius=0, outer_radius=r * 0.85, angle=PI, start_angle=0, fill_color="#eab308",
                         fill_opacity=1, stroke_width=0)
    bord.move_to(c + UP * r * 0.75)
    dome.move_to(c + UP * r * 1.1)
    p.add(dome, bord)
    return p


def maelle(s=1.0):
    """Maëlle, éleveuse de chèvres : tenue verte, foulard jaune."""
    p = personne(peau="#8d5524", tenue="#15803d", cheveux="#111827", longs=True, s=s)
    c, r = p.tete.get_center(), p.tete.width / 2
    p.add(Triangle(fill_color="#facc15", fill_opacity=1, stroke_width=0).scale(r * 0.45).rotate(PI)
          .move_to(c + DOWN * r * 1.35))
    return p


def sami(s=1.0):
    """Sami, mécanicien : bleu de travail, casquette grise."""
    p = personne(peau="#c68642", tenue="#1e40af", cheveux="#111827", s=s)
    p.add(casquette(p, "#6b7280"))
    return p


def lina_patissiere(s=1.0):
    """Lina, pâtissière : tenue rose, toque blanche (≠ lina du CM1)."""
    p = personne(peau="#f1c27d", tenue="#db2777", cheveux="#b45309", longs=True, s=s)
    p.add(coiffe(p, "#f8fafc"))
    return p


def yohan(s=1.0):
    """Yohan, travaux publics : gilet orange fluo, casque jaune."""
    p = personne(peau="#8d5524", tenue="#f97316", cheveux="#111827", s=s)
    p.add(casquette(p, "#facc15"))
    return p


# ── les dessins du cercle ──────────────────────────────────────────────────────────────────────

def centre_pt(c, nom="O", couleur=CENTRE_C, sens=DL, fs=34, audit=False):
    """Le centre : un point jaune et sa lettre (hors audit : la lettre n'est pas « dite » seule)."""
    d = Dot(c, radius=0.09, color=couleur)
    t = Text(nom, font_size=fs, color=couleur, weight=BOLD).next_to(d, sens, buff=0.1)
    if not audit:
        hors_audit(t)
    return VGroup(d, t)


def bord(c, r, couleur=BORD_C, sw=8):
    """Le cercle : le bord seul."""
    return Circle(radius=r, color=couleur, stroke_width=sw).move_to(c)


def disque(c, r, couleur=DISQUE_C, op=0.45, bord_c=BORD_C, sw=0):
    """Le disque : la surface (sans bord par défaut)."""
    return Circle(radius=r, fill_color=couleur, fill_opacity=op, stroke_color=bord_c, stroke_width=sw).move_to(c)


def seg(a, b, couleur=RAYON_C, sw=7):
    return Line(a, b, color=couleur, stroke_width=sw)


def etiquette(s, m, sens=UP, fs=30, couleur=WHITE, buff=0.12):
    """Une étiquette de longueur, posée contre un objet, hors audit (le nombre est écrit aussi dans le texte)."""
    return hors_audit(Text(s, font_size=fs, color=couleur, weight=BOLD).next_to(m, sens, buff=buff))


def etiquette_seg(s, a, b, fs=30, couleur=WHITE, cote=1, buff=0.28, fond=True):
    """Une étiquette au milieu d'un segment, décalée sur le côté (cote = +1 à gauche du sens a → b),
    sur un fond sombre (lisible sur une pizza, un plateau…)."""
    a, b = np.array(a), np.array(b)
    u = (b - a) / max(np.linalg.norm(b - a), 1e-6)
    n = np.array([-u[1], u[0], 0]) * cote
    t = Text(s, font_size=fs, color=couleur, weight=BOLD)
    t.move_to((a + b) / 2 + n * (buff + t.height / 2))
    if not fond:
        return hors_audit(t)
    bg = RoundedRectangle(width=t.width + 0.16, height=t.height + 0.12, corner_radius=0.06, fill_color="#0b1120",
                          fill_opacity=0.82, stroke_width=0).move_to(t)
    return hors_audit(VGroup(bg, t))


def compas(ecart=1.5, h=2.0, angle=0.0, couleur="#cbd5e1"):
    """Un compas debout : la pointe en ORIGIN, la mine à `ecart` dans la direction `angle`, la tête toujours
    au-dessus du milieu (on le voit de face, seule la mine tourne). Renvoie un VGroup ; on le place avec .shift(centre)."""
    pointe = np.array([0, 0, 0])
    mine = ecart * np.array([np.cos(angle), np.sin(angle), 0])
    tete = mine / 2 + np.array([0, h + max(0.0, mine[1]) * 0.5, 0])
    j1 = Line(tete, pointe, color=couleur, stroke_width=7)
    j2 = Line(tete, mine + UP * 0.25, color=couleur, stroke_width=7)
    crayon = Line(mine + UP * 0.25, mine, color="#facc15", stroke_width=9)
    charn = Circle(radius=0.12, fill_color="#64748b", fill_opacity=1, stroke_color=couleur, stroke_width=3).move_to(tete)
    poign = Rectangle(width=0.14, height=0.45, fill_color="#64748b", fill_opacity=1, stroke_width=0).next_to(charn, UP, buff=0)
    return VGroup(j1, j2, crayon, charn, poign)


def tracer_au_compas(scene, c, r, couleur=BORD_C, run_time=1.6, sw=8, h=None, garder_compas=False, depart=0.0):
    """Le compas tourne autour du centre c et trace le cercle de rayon r (le crayon suit l'arc)."""
    h = h or max(1.2, r * 1.1)
    v = ValueTracker(0.001)
    arc = always_redraw(lambda: Arc(radius=r, start_angle=depart, angle=v.get_value(), arc_center=c, color=couleur,
                                    stroke_width=sw))
    cp = always_redraw(lambda: compas(r, h, depart + v.get_value()).shift(c))
    scene.add(arc, cp)
    scene.play(v.animate.set_value(TAU), run_time=run_time, rate_func=linear)
    arc.clear_updaters()
    cp.clear_updaters()
    fini = Circle(radius=r, color=couleur, stroke_width=sw).move_to(c)
    scene.remove(arc)
    scene.add(fini)
    if not garder_compas:
        scene.play(FadeOut(cp), run_time=0.25)
        return fini
    return fini, cp


def pizza(r=1.6, c=ORIGIN):
    """Une pizza vue de dessus : la garniture (le disque), la croûte (le bord), des rondelles de chorizo, du basilic."""
    croute = Circle(radius=r, fill_color="#d97706", fill_opacity=1, stroke_color="#92400e", stroke_width=4)
    sauce = Circle(radius=r * 0.86, fill_color="#dc2626", fill_opacity=1, stroke_width=0)
    fromage = Circle(radius=r * 0.8, fill_color="#fde68a", fill_opacity=1, stroke_width=0)
    g = VGroup(croute, sauce, fromage)
    rng = np.random.default_rng(7)
    for k in range(9):
        a = k * TAU / 9 + rng.uniform(-0.2, 0.2)
        d = r * (0.32 if k % 3 == 0 else 0.58)
        g.add(Circle(radius=r * 0.1, fill_color="#b91c1c", fill_opacity=1, stroke_color="#7f1d1d", stroke_width=2)
              .move_to(d * np.array([np.cos(a), np.sin(a), 0])))
    for k in range(5):
        a = k * TAU / 5 + 0.5
        g.add(Ellipse(width=r * 0.14, height=r * 0.08, fill_color="#16a34a", fill_opacity=1, stroke_width=0)
              .rotate(a).move_to(r * 0.45 * np.array([np.cos(a), np.sin(a), 0])))
    return g.move_to(c)


def arroseur(s=1.0):
    """Un arroseur vu de côté : le pied, le tuyau, la buse."""
    pied = Polygon(P(-0.3 * s, 0), P(0.3 * s, 0), P(0.12 * s, 0.18 * s), P(-0.12 * s, 0.18 * s),
                   fill_color="#475569", fill_opacity=1, stroke_width=0)
    tige = Rectangle(width=0.1 * s, height=0.45 * s, fill_color="#94a3b8", fill_opacity=1, stroke_width=0) \
        .move_to(P(0, 0.4 * s))
    buse = RoundedRectangle(width=0.5 * s, height=0.14 * s, corner_radius=0.06 * s, fill_color="#eab308",
                            fill_opacity=1, stroke_width=0).move_to(P(0, 0.66 * s))
    return VGroup(pied, tige, buse)


def gouttes(c, r, n=12, couleur="#7dd3fc", taille=0.07):
    """Des gouttes posées sur le cercle de rayon r (les plus lointaines)."""
    return VGroup(*[Dot(c + r * np.array([np.cos(a), np.sin(a), 0]), radius=taille, color=couleur)
                    for a in np.linspace(0, TAU, n, endpoint=False)])


def chevre(s=1.0, couleur="#f5f5f4", vers=RIGHT):
    """Une chèvre de profil : corps, tête, cornes, barbiche, pattes, queue."""
    corps = Ellipse(width=1.1 * s, height=0.55 * s, fill_color=couleur, fill_opacity=1, stroke_color="#57534e",
                    stroke_width=3)
    tete = Ellipse(width=0.42 * s, height=0.32 * s, fill_color=couleur, fill_opacity=1, stroke_color="#57534e",
                   stroke_width=3).move_to(P(0.62 * s, 0.32 * s)).rotate(-0.4)
    corne = VGroup(*[Arc(radius=0.16 * s, start_angle=PI / 2, angle=PI * 0.6, color="#78716c", stroke_width=5)
                     .move_to(P((0.52 + dx) * s, 0.55 * s)) for dx in (0, 0.1)])
    oeil = Dot(P(0.7 * s, 0.36 * s), radius=0.035 * s, color="#1c1917")
    barbe = Polygon(P(0.66 * s, 0.17 * s), P(0.76 * s, 0.17 * s), P(0.7 * s, 0.02 * s), fill_color="#d6d3d1",
                    fill_opacity=1, stroke_width=0)
    pattes = VGroup(*[Line(P(x * s, -0.18 * s), P(x * s, -0.55 * s), color="#57534e", stroke_width=6)
                      for x in (-0.35, -0.2, 0.2, 0.35)])
    queue = Line(P(-0.53 * s, 0.1 * s), P(-0.65 * s, 0.25 * s), color="#57534e", stroke_width=5)
    g = VGroup(pattes, corps, queue, tete, corne, oeil, barbe)
    if vers is LEFT or (isinstance(vers, np.ndarray) and vers[0] < 0):
        g.flip(UP)
    return g


def piquet(s=1.0):
    """Un piquet planté (vu de dessus : un rond marron cerclé)."""
    return VGroup(Circle(radius=0.14 * s, fill_color="#92400e", fill_opacity=1, stroke_color="#451a03",
                         stroke_width=3))


def roue(r=1.0, c=ORIGIN, rayons=8, pneu="#1f2937", jante="#cbd5e1"):
    """Une roue de vélo : le pneu, la jante, les rayons, le moyeu."""
    p = Annulus(inner_radius=r * 0.84, outer_radius=r, fill_color=pneu, fill_opacity=1, stroke_width=0)
    j = Circle(radius=r * 0.84, color=jante, stroke_width=4)
    ray = VGroup(*[Line(ORIGIN, r * 0.84 * np.array([np.cos(a), np.sin(a), 0]), color=jante, stroke_width=2)
                   for a in np.linspace(0, TAU, rayons, endpoint=False)])
    m = Circle(radius=r * 0.1, fill_color="#64748b", fill_opacity=1, stroke_color=jante, stroke_width=2)
    return VGroup(p, j, ray, m).move_to(c)


def gateau(r=1.4, c=ORIGIN):
    """Un gâteau rond vu de dessus : le biscuit, le glaçage, des fraises."""
    g = VGroup(Circle(radius=r, fill_color="#a16207", fill_opacity=1, stroke_color="#713f12", stroke_width=4),
               Circle(radius=r * 0.88, fill_color="#fbcfe8", fill_opacity=1, stroke_width=0))
    for a in np.linspace(0, TAU, 7, endpoint=False):
        g.add(Circle(radius=r * 0.1, fill_color="#e11d48", fill_opacity=1, stroke_width=0)
              .move_to(r * 0.6 * np.array([np.cos(a + 0.3), np.sin(a + 0.3), 0])))
    g.add(Circle(radius=r * 0.14, fill_color="#e11d48", fill_opacity=1, stroke_width=0))
    return g.move_to(c)


def point_nomme(c, nom, couleur=WHITE, sens=UR, fs=32):
    d = Dot(c, radius=0.08, color=couleur)
    t = hors_audit(Text(nom, font_size=fs, color=couleur, weight=BOLD).next_to(d, sens, buff=0.08))
    return VGroup(d, t)


class PaysageCercle6e(PaysageAire6eG):
    """La base des 6 paysages cercle : celle des aires 6e (phrase de réponse à gauche, LigneAlignee),
    ceinture verte (bleue pour cercle_defi), fin du 26/11."""
    ceinture = "verte"
    _q_hooks = {}

    def dire(self, nom, dossier=None):
        """Chaque écran imprime son instant (« CHAP <clé> MM:SS ») : les chapitres YouTube, par dry run."""
        t = self.renderer.time
        print(f"CHAP {nom} {int(t // 60):02d}:{int(t % 60):02d}", flush=True)
        return super().dire(nom, dossier)

    # ── la figure d'une question-pause, dessinée AU FIL des lignes de la question ──
    # (question_pause ne connaît que autres_q, joué après les choix : la figure arrivait trop tard)
    def _disposer_q(self, question, choix, phrase):
        r = super()._disposer_q(question, choix, phrase)
        self._q_courante = r[1]
        self._eviter_mascotte(r[2], r[3], r[5])
        return r

    def _eviter_mascotte(self, *mobs, marge=0.18):
        """(01/12, relecture HD) Une carte ou « Mets pause » qui mord sur Ti-Margo (coin bas-droit) :
        réduite par son bord gauche, jusqu'à 0,18 de la mascotte. Rien ne bouge s'il n'y a pas de contact."""
        ms = [m for m in self.mobjects if isinstance(m, MascotteMargouillat)]
        if not ms:
            return
        mg = ms[0]
        for g in mobs:
            if g is None or not len(g.get_family()) or g.width < 1e-3:
                continue
            recouvre = g.get_bottom()[1] < mg.get_top()[1] + 0.05
            if recouvre and g.get_right()[0] > mg.get_left()[0] - marge:
                k = (mg.get_left()[0] - marge - g.get_left()[0]) / g.width
                g.scale(max(0.7, k), about_edge=UL)

    def poser_lignes(self, mob, anim="fade", run_time=0.4):
        hooks = self._q_hooks
        if not hooks or mob is not getattr(self, "_q_courante", None):
            return super().poser_lignes(mob, anim, run_time)
        if -1 in hooks:
            hooks[-1](self)
        for i, m in enumerate(mob.submobjects):
            super().poser_lignes(VGroup(m), anim, run_time)
            if i in hooks:
                hooks[i](self)
        return mob

    def pause_defi(self, y=-2.05, marge=2.0):
        """« Mets pause, et cherche ! » dans la colonne, sans toucher Ti-Margo (relecture HD du 01/12, C3)."""
        self.au_mot("Mets pause")
        p = self.col(self.t("Mets pause, et cherche !", 32, ORANGE_RETENUE), y)
        self._eviter_mascotte(p, marge=0.3)
        self.play(Write(p), run_time=0.8)
        self.attendre_voix(marge=marge)

    def question_cercle(self, *a, hooks=None, **kw):
        """question_gauche + hooks {i: f(scene)} : f joué juste après la i-ème ligne de la question (-1 : avant)."""
        self._q_hooks = dict(hooks or {})
        try:
            self.question_gauche(*a, **kw)
        finally:
            self._q_hooks = {}

    def ecran_fin_2611(self, voix="10-abonne"):
        """« Entraîne-toi sur » / « eleveai.fr » encadré / « ou sur YouTube » / « @eleveai974 »,
        Ti-Margo en bas à droite. Tailles et places de fin_commune.py (style du 24/10) ;
        recopie de terminale/exp_commun.py (fin du 26/11 : fin_commune écrit encore l'ancienne)."""
        self.clear()
        self.dire(voix)
        self.add(MascotteMargouillat().scale(0.9).to_corner(DOWN + RIGHT, buff=0.35))
        entraine = self.t("Entraîne-toi sur", 46, JAUNE_TITRE).move_to(P(0, 2.45))
        site = self.t("eleveai.fr", 62, BLEU_CALCUL).move_to(P(0, 1.4))
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.26, stroke_width=3)
        ytb = self.t("ou sur YouTube", 44, VERT_OK).move_to(P(0, -0.15))
        poignee = hors_audit(self.t("@eleveai974", 48, VERT_OK).move_to(P(0, -1.1)))
        self.au_mot("Entraîne-toi")
        self.play(Write(entraine), run_time=0.6)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.6)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(ytb, shift=UP * 0.15), run_time=0.4)
        self.au_mot("neuf")
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Indicate(poignee, color=VERT_OK, scale_factor=1.12), run_time=0.5)
        self.attendre_voix(marge=1.4)
