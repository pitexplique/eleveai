# Un outil qui imprime un glyphe hors cp1252 MEURT en imprimant, sur la console de
# cette machine, APRES avoir fait son travail. Portee : les .py de manim/poste2.
# Ce que cet instrument NE fait pas : il lit le source, il n'execute rien. Il ne voit
# donc pas un glyphe construit a l'execution.
import ast, pathlib, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
D = pathlib.Path(r"C:\Users\acade\Documents\eleveai\eleveai-app\manim\poste2")
fichiers = sorted(D.glob("*.py"))
print(f"fichiers .py listes : {len(fichiers)}")
lus = 0; touches = []; sains = 0
for p in fichiers:
    try:
        src = p.read_text(encoding="utf-8")
        arbre = ast.parse(src)
    except Exception as e:
        print(f"  FAUTE {p.name} ILLISIBLE {e!r}"); continue
    lus += 1
    protege = "stdout.reconfigure" in src
    mauvais = set()
    for n in ast.walk(arbre):
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print":
            for a in list(n.args) + [k.value for k in n.keywords]:
                for c in ast.walk(a):
                    if isinstance(c, ast.Constant) and isinstance(c.value, str):
                        for ch in c.value:
                            try: ch.encode("cp1252")
                            except UnicodeEncodeError: mauvais.add(ch)
    if mauvais and not protege: touches.append((p.name, sorted(mauvais)))
    else: sains += 1
print(f"fichiers LUS : {lus} / {len(fichiers)}")
print(f"outils qui MEURENT en imprimant : {len(touches)}   |   hors de danger : {sains}")
for n, g in touches:
    print(f"  {n:<42} {' '.join(g)}")
