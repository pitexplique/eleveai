# manim/poste2/mesurer-page-finale-limites.py
#
# LES POINTS DE `page_finale` DES SIX PAYSAGES, MESURES A LA LARGEUR RENDUE.
#
# ⛔⛔ POURQUOI IL EXISTE. `page_finale` donne A TOUS les points la MEME echelle,
# celle que reclame le plus large : `f = 10.4 / pire`. Un seul point trop long
# rapetisse donc les cinq. Pour savoir lequel couper, il faut sa LARGEUR RENDUE --
# et le socle porte lui-meme la trace de la faute inverse : « j'ai compare des
# longueurs de chaines la ou il fallait comparer des LARGEURS RENDUES ».
# ⭐ « elle monte LENTEMENT » fait 20 caracteres en corps 38 et bat une phrase de
# 32 caracteres en corps 32. Le nombre de caracteres ne predit RIEN.
#
# ⚠️ IL NE REND AUCUNE VIDEO et ne prend aucun verrou : il lit les sources a l'`ast`
# et construit les `Text` hors scene, exactement comme `t()` le fait
# (`Text(texte, font_size=fs)`, sans autre reglage -- verifie dans lim_ecrans.py).
#
#   python -X utf8 manim/poste2/mesurer-page-finale-limites.py
#
# ⭐ Ce qu'il faut lire : la colonne « pire » est celle qui decide, et `f = 10.4/pire`
# doit tomber sur le facteur du journal. S'il ne tombe pas, c'est que ce script ne
# mesure PAS ce que la scene mesure, et alors ses autres chiffres ne valent rien.
import ast
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE))
sys.path.insert(0, str(RACINE / "scripts" / "terminale"))

from manim import Text, config  # noqa: E402

SEUIL = 10.4          # la cote de `page_finale`, recopiee ici A DESSEIN : si elle
                      # bouge la-bas, ce script ment -- on le verifie par `f`.
EPISODES = [("e1", "lim_reference"), ("e2", "lim_operations"), ("e3", "lim_infini"),
            ("e4", "lim_point"), ("e5", "lim_asymptote"), ("e6", "lim_defi")]


def points_de(script):
    """Les arguments litteraux du seul appel `page_finale(...)` du fichier."""
    src = (RACINE / "scripts" / "terminale" / f"{script}.py").read_text(encoding="utf-8")
    trouves = []
    for n in ast.walk(ast.parse(src)):
        if (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)
                and n.func.attr == "page_finale" and n.args):
            trouves.append(ast.literal_eval(n.args[0]))
    if len(trouves) != 1:
        raise SystemExit(f"ECHEC {script} : {len(trouves)} appel(s) page_finale "
                         f"litteral(aux) trouve(s), il en faut EXACTEMENT un")
    return trouves[0]


def largeur(p):
    """La largeur rendue d'un point : une chaine, ou le max d'une paire de lignes."""
    if isinstance(p, (tuple, list)):
        return max(float(Text(x, font_size=30).width) for x in p)
    return float(Text(p, font_size=30).width)


print(f"cadre Manim : {config.frame_width:.3f} de large · seuil page_finale : {SEUIL}")
print()
total_sous = 0
for cle, script in EPISODES:
    pts = points_de(script)
    larg = [largeur(p) for p in pts]
    pire = max(larg)
    f = min(1.0, SEUIL / pire)
    print(f"=== {cle}  {script}  ·  {len(pts)} points  ·  pire {pire:6.3f}  "
          f"·  f = {f:.3f}" + ("" if f >= 1.0 else "  ⚠️"))
    for i, (p, w) in enumerate(zip(pts, larg), 1):
        deux = isinstance(p, (tuple, list))
        tete = (p[0] if deux else p)[:58]
        marque = "⛔" if w > SEUIL else "  "
        print(f"   {marque} {i}. {w:6.3f}{'  (2 lignes)' if deux else '            '}  {tete}")
    if f < 1.0:
        total_sous += 1
    print()
print(f"⭐ {total_sous} episode(s) sur 6 rapetissent leur finale.")
print("⛔ Un point au-dessus de 10,4 rapetisse LES CINQ : c'est lui qu'on coupe.")
