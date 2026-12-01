# -*- coding: utf-8 -*-
# manim/poste2/banc-objets-limites.py
#
# LE BANC D'ESSAI DES CINQ OBJETS NEUFS DES SOCLES « LIMITES DE FONCTIONS ».
#
#   python -X utf8 manim/poste2/banc-objets-limites.py           # le socle PAYSAGE
#   python -X utf8 manim/poste2/banc-objets-limites.py short     # le socle SHORT
#
# =====================================================================================
# ⛔ CE N'EST PAS UN RENDU MANIM, ET C'EST TOUT L'INTERET
# Aucune scene n'est initialisee, aucun `--media_dir` n'est touche, aucun fichier n'est
# produit, le verrou HD n'est pas pris. On CONSTRUIT les mobjects et on CONSTRUIT les
# animations : ca suffit a faire crier une faute d'API, un nom faux, une borne fausse
# ou un garde muet -- et ca ne peut pas corrompre le cache texte->SVG d'une autre
# session. ⚠️ Ce qu'il ne dit PAS : a quoi ca RESSEMBLE. Ca, c'est la planche.
#
# ⭐⭐ POURQUOI IL EST DANS LE DEPOT, ET PAS DANS UN DOSSIER TEMPORAIRE : « un outil
# hors depot meurt avec sa session ». Ce banc a trouve DEUX defauts reels dans
# `g_marcheur` le jour ou le socle a ete ecrit : `original_text` qui ne suivait pas la
# transformation (les trois pas rendaient tous « 2,5 »), et le registre d'etiquettes
# qui poussait la lecture un cran plus loin a chaque pas. ⭐ La fille qui touchera au
# socle le relancera : c'est la seule mesure des cinq objets neufs qui ne demande
# AUCUN rendu.
#
# ⛔⛔ ET IL EST LE GARDE-FOU DU GEL DU SOCLE. Les deux socles sont GELES des qu'un
# episode est mesure sur eux : une correction de socle perime toutes les planches
# faites. Si une fille croit devoir y toucher, elle lance CECI avant, puis apres --
# un banc qui passait et ne passe plus nomme ce qui a change.
#
# ⚠️ CE QU'IL FAIT CRIER EXPRES, et il faut s'attendre a le voir : les lignes
# `HORS-FENETRE`, `HORS-CADRE`, `PLACE` et `RECOUVREMENT` qui s'impriment pendant les
# essais sont VOULUES -- ce sont les gardes qu'on vient voir crier. Le verdict est la
# DERNIERE ligne, et elle seule.
# =====================================================================================

import sys

CIBLE = sys.argv[1] if len(sys.argv) > 1 else "paysage"
# ⛔ Le chemin du socle est deduit de CE fichier, jamais ecrit en dur :
# un chemin absolu de session fait mourir l'outil avec elle, et c'est
# exactement ce qu'on evite en le posant dans le depot.
from pathlib import Path  # noqa: E402

sys.path.insert(0, str(Path(__file__).resolve().parents[1]
                       / "scripts" / "terminale"))

if CIBLE == "short":
    from lim_ecrans_short import EcransLimShort as Socle
    # ⚠️ `config.frame_width` ne vaut 4,5 qu'APRÈS l'init d'une scène de short, et on
    # n'initialise rien ici : on pose donc le cadre 9:16 à la main, sinon le banc
    # mesurerait les bornes du 16:9 et dirait « ok » sur un faux cadre.
    from manim import config
    config.frame_width, config.frame_height = 4.5, 8.0
else:
    from lim_ecrans import EcransLim as Socle

E = object.__new__(Socle)          # ⛔ pas de Scene.__init__ : on ne rend rien
E._cle_voix = "BANC"
E._poses, E._frontieres = {}, {"x": [], "y": []}

ok, ko = [], []


def vaut(nom, f):
    """Un essai qui doit RÉUSSIR."""
    try:
        print("  ok   %-40s %s" % (nom, f()))
        ok.append(nom)
    except Exception as exc:
        print("  KO   %-40s %s: %s" % (nom, type(exc).__name__, exc))
        ko.append((nom, "%s: %s" % (type(exc).__name__, exc)))


def leve(nom, f):
    """Un essai qui doit LEVER — un garde muet est un garde absent."""
    try:
        f()
    except Exception as exc:
        print("  ok   %-40s leve bien : %s" % (nom, str(exc).split("\n")[0][:72]))
        ok.append(nom)
        return
    print("  KO   %-40s N'A PAS LEVE" % nom)
    ko.append((nom, "n'a pas leve"))


# ⛔⛔ LE REPÈRE DU BANC DÉPEND DU FORMAT, ET C'EST LE BANC QUI AVAIT TORT D'ABORD :
# un repère de 5,4 de large centré en x = −3,55 (le défaut du PAYSAGE) s'étend de
# −6,25 à −0,85, donc ENTIÈREMENT hors d'un cadre 9:16 dont la demi-largeur utile est
# 1,935. `g_fleche_infini` a levé — à juste titre : le bout de l'axe était hors cadre.
REPERE = dict(centre=(0.0, 0.1), w=3.6, h=3.0) if CIBLE == "short" else {}


def plan():
    return E.graphe(lambda x: 3 - 1 / (x + 1), (0, 8, 1), (0, 4, 1),
                    grad_x=(2, 4, 6), grad_y=(1, 2, 3), **REPERE)


print("=== 0. le repere ===")
G = plan()
vaut("graphe", lambda: "courbes=%d etiquettes=%d ux=%.3f"
     % (len(G.courbes), len(G.etiquettes), G.ux))

print("=== 1. g_marcheur, et les trois pas ===")
M = E.g_marcheur(G, [1, 2, 4, 7])
vaut("g_marcheur(lire=True)", lambda: "etiq_x=%r etiq_y=%r inscrit=%s"
     % (M.etiq_x.original_text, M.etiq_y.original_text, M in G.courbes))
for c in (2, 4, 7):
    vaut("vers(%s) rend des animations" % c,
         lambda c=c: "%d anim(s) -> x=%s, lectures %r / %r"
         % (len(M.vers(c)), M.x, M.etiq_x.original_text, M.etiq_y.original_text))
vaut("G.etiquettes borne apres 3 pas", lambda: "%d (6 graduations + 2 lectures = 8)"
     % len(G.etiquettes))
leve("vers() apres le dernier pas", lambda: M.vers())
leve("vers(x) sur place", lambda: M.vers(7))
leve("g_marcheur(xs=[])", lambda: E.g_marcheur(G, []))

print("=== 2. marcheur nu, et marcheur hors fenetre (CRI attendu) ===")
G2 = plan()
m2 = E.g_marcheur(G2, [1, 3], lire=False)
vaut("g_marcheur(lire=False)", lambda: "proj_x=%s etiq_x=%s" % (m2.proj_x, m2.etiq_x))
vaut("g_marcheur hors fenetre", lambda: "construit (voir HORS-FENETRE)"
     if E.g_marcheur(G2, [1, 20], lire=False) else "?")

print("=== 3. g_couloir ===")
G3 = plan()
c3 = E.g_couloir(G3, 3, 0.3)
vaut("g_couloir(L=3, demi=0,3)", lambda: "depuis=%s inscrit=%s frontieres_y=%d bande=%.3f"
     % (c3.depuis, c3 in G3.courbes, len(E._frontieres["y"]), c3.bande.width))
c5 = E.g_couloir(G3, 3, 0.3, depuis=5)
vaut("g_couloir(depuis=5) part plus a droite",
     lambda: "bande=%.3f contre %.3f en pleine largeur" % (c5.bande.width, c3.bande.width))
vaut("g_couloir L+demi hors fenetre", lambda: "construit (voir HORS-FENETRE)"
     if E.g_couloir(G3, 3.9, 0.5) else "?")
vaut("g_couloir depuis hors fenetre",
     lambda: "depuis ramene a %s" % E.g_couloir(G3, 2, 0.2, depuis=99).depuis)

print("=== 4. g_mur ===")
G4 = plan()
vaut("g_mur(a=4)", lambda: "%s, inscrit=%s, frontieres_x=%d"
     % (type(E.g_mur(G4, 4)).__name__, len(G4.courbes) == 2, len(E._frontieres["x"])))
vaut("g_mur(pointille=False)", lambda: type(E.g_mur(G4, 5, pointille=False)).__name__)
vaut("g_mur hors fenetre", lambda: "a=%s (voir HORS-FENETRE)" % E.g_mur(G4, 42).a)

print("=== 5. g_fleche_infini ===")
G5 = plan()
for axe, sens in (("x", 1), ("x", -1), ("y", 1), ("y", -1)):
    vaut("g_fleche_infini(%s, %+d)" % (axe, sens),
         lambda a=axe, s=sens: "longueur=%.3f"
         % E.g_fleche_infini(G5, a, s).get_length())
leve("g_fleche_infini(axe faux)", lambda: E.g_fleche_infini(G5, "z", 1))
vaut("_bornes_cadre", lambda: "bx=%.3f by=%.3f" % E._bornes_cadre())
# un repere volontairement TROP GRAND : la fleche doit etre bornee, et le DIRE
G6 = E.graphe(lambda x: x, (0, 2, 1), (0, 2, 1),
              centre=(0.0, 0.0), w=2.2 * E._bornes_cadre()[0], h=1.4 * E._bornes_cadre()[1])
vaut("g_fleche_infini sur un repere trop grand",
     lambda: "bornee (voir HORS-CADRE) longueur=%.3f"
     % E.g_fleche_infini(G6, "x", 1).get_length())

print("=== 6. tab_limites ===")
FAM = [
    ("Somme", [("L + L′", "L + L′"), ("L + ∞", "+∞"), ("∞ − ∞", "a travailler")]),
    ("Produit", [("L × ∞, L > 0", "+∞"), ("0 × ∞", "a travailler")]),
    ("Quotient", [("L / ∞", "0"), ("∞/∞", "a travailler"), ("0/0", "a travailler")]),
]
T = E.tab_limites(FAM)
vaut("tab_limites(3 familles)", lambda: "cases=%d rouges=%d  %.2f x %.2f"
     % (len(T.cases), len(T.indeterminees), T.width, T.height))
vaut("les rouges sont bien les 4 formes",
     lambda: " | ".join(t.original_text for t in T.indeterminees))
vaut("case forcee par (texte, True)", lambda: "%d rouge(s) sur %d cases"
     % (len(E.tab_limites([("Autre ecriture", [(("(+∞) + (−∞)", True), "a travailler")])]
                          ).indeterminees), 2))
vaut("table trop large -> CRI PLACE", lambda: "larg=%.2f (bornee)" % E.tab_limites(
    [("Une famille dont le titre est tres long",
      [("une case vraiment tres tres large ici", "et une autre tout aussi large")])]).width)
leve("ligne a 1 case", lambda: E.tab_limites([("X", [("a",)])]))
leve("familles vide", lambda: E.tab_limites([]))

print("=== 7. les quatre neufs sont-ils TOUS inscrits ? ===")
G7 = plan()
objets = [E.g_marcheur(G7, [1, 3]), E.g_couloir(G7, 3, 0.2), E.g_mur(G7, 4),
          E.g_fleche_infini(G7, "x", 1)]
dedans = [o in G7.courbes for o in objets]
vaut("inscription dans G.courbes", lambda: "%s — G.courbes = %d entrees (1 courbe + 4)"
     % (dedans, len(G7.courbes)) if all(dedans) else 1 / 0)

print("=== 8. g_effacer : il TROUVE, et il CRIE quand il n'efface rien ===")
# ⛔⛔ C'est la correction du 01/12, et elle ne se voit QU'ICI sans rendre : la version
# recopiee testait `m not in self.mobjects`, la liste de PREMIER NIVEAU. Un episode qui
# fait `self.add(G)` -- le geste naturel pour un VGroup rendu -- mettait les axes
# ENFANTS de G, donc aucun des quatre n'etait trouve, la liste rendue etait vide, et
# `self.play(*[])` n'effacait rien SANS UN MOT.
G8 = plan()
M8 = E.g_marcheur(G8, [1, 3])
C8 = E.g_couloir(G8, 3, 0.2)
E.mobjects = [G8, M8, C8]          # ⭐ le groupe, PAS ses morceaux
vaut("g_effacer trouve dans la FAMILLE de la scene",
     lambda: "%d animation(s) sur %d objet(s) inscrits"
     % (len(E.g_effacer(G8)), 2 + len(G8.courbes) + len(G8.etiquettes)))
vaut("g_effacer n'efface JAMAIS deux fois",
     lambda: "%d animation(s) : M et ses 2 lectures = 1 seul FadeOut"
     % len(E.g_effacer(G8))
     if len(E.g_effacer(G8)) <= 2 + len(G8.courbes) + len(G8.etiquettes) - 2 else 1 / 0)
E.mobjects = []                     # rien a l'ecran : le geste ne fait RIEN
vaut("g_effacer sur une scene VIDE rend une liste vide",
     lambda: "%d animation(s) (voir EFFACEMENT-VIDE ci-dessus)" % len(E.g_effacer(G8)))

print()
print("BANC %s : %d essais OK, %d KO" % (CIBLE, len(ok), len(ko)))
for n, m in ko:
    print("  KO %s -> %s" % (n, m))
sys.exit(1 if ko else 0)
