# -*- coding: utf-8 -*-
# LES TROIS CHEMINS QUI RAPETISSENT UN TEXTE EN SILENCE, CHERCHES DANS TOUS LES SOCLES.
# Trouves le 01/12/2026 A L'OEIL sur 5 ecrans du socle des limites : `t(larg=)`, `col()`
# et `sous()` appellent `scale_to_fit_width` sans rien dire, et c'est la ligne la PLUS
# LONGUE qui devient la plus PETITE -- donc celle qui porte la raison.
# ⛔ La question qui compte : ces chemins existent-ils dans les socles des series DEJA
#    EN LIGNE ? Si oui, des eleves lisent des explications illisibles sur telephone.
#
# Ce que cet instrument mesure : pour chaque socle, chaque methode qui appelle
# `scale_to_fit_width` ou `scale_to_fit_height` sur un TEXTE, et si un garde
# (`_rapetisse` ou un `print` de famille) est appele dans la meme methode.
# ⛔ CE QU'IL NE VOIT PAS : si le rapetissement se produit a l'execution. Un chemin
#    present n'est pas un defaut vu ; c'est une planche qu'il faut regarder.
import ast, pathlib, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
# ⛔⛔ PORTEE : TOUT `manim/`, ET PAS `manim/scripts`. La premiere version de cet
# instrument ne cherchait que dans `manim/scripts` et a rendu 6 socles -- en ratant
# `trigo_ecrans*.py` et `analyse_ecrans.py` (sinus-cosinus et continuite-TVI), qui
# vivent dans `manim/poste2`. Un socle non lu est un socle declare sain.
socles = sorted(p for p in (R / "manim").rglob("*_ecrans*.py")
                if "media" not in p.parts and ".claude" not in p.parts)
print(f"socles *_ecrans*.py listes : {len(socles)}")

AJUSTE = {"scale_to_fit_width", "scale_to_fit_height"}
GARDES = {"_rapetisse"}
lus = 0; illisibles = []; tableau = []
for p in socles:
    try:
        arbre = ast.parse(p.read_text(encoding="utf-8-sig"))
    except Exception as e:
        illisibles.append(f"{p.relative_to(R).as_posix()} : {e!r}"); continue
    lus += 1
    for f in [n for n in ast.walk(arbre) if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef))]:
        appels = [n for n in ast.walk(f)
                  if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)]
        ajuste = [n.func.attr for n in appels if n.func.attr in AJUSTE]
        if not ajuste:
            continue
        garde = any(n.func.attr in GARDES for n in appels)
        crie = any(isinstance(n.func, ast.Name) and n.func.id == "print"
                   for n in ast.walk(f) if isinstance(n, ast.Call))
        tableau.append((p.relative_to(R).as_posix(), f.name, len(ajuste), garde, crie))

print(f"socles LUS : {lus} / {len(socles)}")
if illisibles:
    print(f"ILLISIBLES, donc NON mesures : {len(illisibles)}")
    for x in illisibles: print("   FAUTE", x)

muets = [t for t in tableau if not t[3] and not t[4]]
print(f"\nmethodes qui ajustent une taille : {len(tableau)}  |  SANS aucun garde ni print : {len(muets)}")
print(f"\n{'socle':<46}{'methode':<22}{'ajust.':>7}{'_rapetisse':>12}{'print':>7}")
for f, m, n, g, c in tableau:
    print(f"{pathlib.Path(f).name:<46}{m:<22}{n:>7}{('OUI' if g else 'non'):>12}{('oui' if c else 'NON'):>7}")
print("\nLES MUETS, socle par socle :")
par = {}
for f, m, n, g, c in muets: par.setdefault(pathlib.Path(f).name, []).append(m)
for s in sorted(par): print(f"  {s:<36} {', '.join(sorted(par[s]))}")
