# Un commentaire entre un `\` de continuation et la suite de la commande.
# bash -n n'y voit RIEN. Cet instrument dit combien de fichiers et de lignes il a lus.
import pathlib, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
RACINE = pathlib.Path(r"C:\Users\acade\Documents\eleveai\eleveai-app")
fichiers = sorted(p for p in RACINE.rglob("*.sh")
                  if "node_modules" not in p.parts and ".claude" not in p.parts
                  and "media" not in p.parts)
print(f"fichiers .sh listes : {len(fichiers)}")
lus = 0; lignes_lues = 0; cas = []
for p in fichiers:
    try:
        L = p.read_text(encoding="utf-8", errors="replace").splitlines()
    except Exception as e:
        print(f"  FAUTE {p} ILLISIBLE {e!r}"); continue
    lus += 1; lignes_lues += len(L)
    for i, l in enumerate(L):
        if not l.rstrip().endswith("\\"):
            continue
        # la ligne logique continue : la suivante ne doit PAS etre un commentaire
        if i + 1 < len(L) and L[i + 1].lstrip().startswith("#"):
            cas.append((p.relative_to(RACINE).as_posix(), i + 2, L[i + 1].strip()[:70]))
print(f"fichiers LUS : {lus} / {len(fichiers)}  |  lignes lues : {lignes_lues}")
print(f"cas trouves : {len(cas)}")
for f, n, t in cas:
    print(f"  FAUTE {f}:{n}  {t}")
sys.exit(1 if cas else 0)
