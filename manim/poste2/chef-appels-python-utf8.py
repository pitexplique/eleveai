# -*- coding: utf-8 -*-
# QUI EST REELLEMENT EXPOSE au `print` qui tue ?
# Pas l'outil : l'APPEL. Un outil qui imprime un glyphe hors cp1252 ne meurt que s'il
# est lance SANS `-X utf8` et sans `sys.stdout.reconfigure`. Cet instrument croise les
# deux : les outils fragiles (lus par chef-glyphes-console.py) et les appels ecrits
# dans les scripts et les notes de la maison.
# ⛔ CE QU'IL NE VOIT PAS : un appel tape a la main dans un terminal. C'est precisement
#    celui qui a tue le controleur chez le chef, et aucun fichier ne le porte.
import ast, pathlib, re, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
P2 = R / "manim" / "poste2"

# 1. les outils fragiles : un glyphe hors cp1252 dans un print, sans reconfigure
fragiles = set()
# ⛔ PORTEE ELARGIE le 01/12 : la version d'avant ne lisait que `manim/poste2`, et la
# chaine des planches appelle `scripts/planche-video.py`. 15 fichiers echappaient donc.
pys = sorted(P2.glob("*.py")) + sorted((R / "scripts").glob("*.py"))
illisibles = []
for p in pys:
    try:
        # ⛔⛔ `utf-8-sig` ET NON `utf-8` : un BOM fait echouer `ast.parse` avec une
        # SyntaxError, et la version d'avant faisait `continue` SANS LE DIRE -- un
        # fichier saute en silence compte comme un fichier sain. Un de scripts/ en a un.
        src = p.read_text(encoding="utf-8-sig"); arbre = ast.parse(src)
    except Exception as e:
        illisibles.append(f"{p.name} : {e!r}"); continue
    if "stdout.reconfigure" in src:
        continue
    for n in ast.walk(arbre):
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == "print":
            for a in list(n.args) + [k.value for k in n.keywords]:
                for c in ast.walk(a):
                    if isinstance(c, ast.Constant) and isinstance(c.value, str):
                        for ch in c.value:
                            try: ch.encode("cp1252")
                            except UnicodeEncodeError: fragiles.add(p.name)
print(f"outils lus (manim/poste2 + scripts) : {len(pys) - len(illisibles)} / {len(pys)}"
      f"  |  fragiles (glyphe hors cp1252 + pas de reconfigure) : {len(fragiles)}")
if illisibles:
    print(f"  ILLISIBLES, donc NON mesures : {len(illisibles)}")
    for x in illisibles: print("    FAUTE", x)

# 2. les appels ecrits dans les .sh, .ps1 et .md de manim/
APPEL = re.compile(r"\bpython3?(?:\.exe)?\b([^\n|>&;]*)")
sources = sorted(p for p in (R / "manim").rglob("*")
                 if p.suffix in (".sh", ".ps1", ".md") and "media" not in p.parts)
lus = 0; lignes = 0; appels = 0; nus = []
for p in sources:
    try: L = p.read_text(encoding="utf-8", errors="replace").splitlines()
    except Exception: continue
    lus += 1; lignes += len(L)
    for i, l in enumerate(L):
        for m in APPEL.finditer(l):
            reste = m.group(1)
            cible = [t for t in reste.split() if t.endswith(".py")]
            if not cible: continue
            appels += 1
            nom = pathlib.Path(cible[0]).name
            if nom in fragiles and "-X utf8" not in reste and "-Xutf8" not in reste:
                nus.append((p.relative_to(R).as_posix(), i + 1, nom))
print(f"fichiers .sh/.ps1/.md lus : {lus} / {len(sources)}  |  lignes lues : {lignes}")
print(f"appels a un .py trouves : {appels}")
print(f"APPELS EXPOSES (outil fragile, lance sans -X utf8) : {len(nus)}")
for f, n, o in nus: print(f"  FAUTE {f}:{n}  ->  {o}")
sys.exit(1 if nus else 0)
