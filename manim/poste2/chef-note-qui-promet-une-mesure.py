# -*- coding: utf-8 -*-
# ⭐⭐ LE MOTIF DU 01/12/2026, COMPTE AU LIEU D'ETRE RACONTE.
# Trois docstrings de ces socles ont ete prises en flagrant delit le meme soir :
#   . `sous()` : « elle ne refait PAS le garde-fou de col(), parce qu'il RETRECIT en
#     silence et que c'est precisement ce qu'on veut voir ». Puis elle retrecit en silence.
#   . `col()`  : la meme.
#   . `pose()` : « la reduction est SILENCIEUSE a l'image [...] QUAND ON L'EVITE, ON LE
#     MESURE. » Elle ne le mesurait pas.
# ⛔⛔ Une note ecrite dans le code A L'ENDROIT DU DANGER se lit comme un garde, et n'en
# est pas un. Elle DISPENSE meme le lecteur suivant de verifier -- trois fois ce soir.
#
# Ce que cet instrument mesure : les fonctions dont la docstring ou les commentaires
# PROMETTENT une vigilance (« en silence », « on le mesure », « sans un mot », « rien ne
# le dit »...) et dont le corps n'appelle NI `print` NI un garde connu.
# ⚠️ C'est une famille A LIRE, pas un verdict : beaucoup de ces notes decrivent un
#    danger qu'un AUTRE endroit mesure. L'instrument imprime donc la PHRASE, pour qu'un
#    humain tranche -- un temoin qui crie partout acquitte aussi surement qu'un muet.
# ⛔ CE QU'IL NE VOIT PAS : un garde pose dans une fonction appelee, un garde qui ecrit
#    ailleurs que sur la sortie standard, et une note posee hors de toute fonction.
import ast, pathlib, re, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
PROMESSE = re.compile(
    r"en silence|silencieu|sans un mot|sans rien dire|on le mesure|qu'on veut voir"
    r"|ne le dit pas|rien ne le dit|n'est jamais signal|sans le dire|personne ne le voit"
    r"|invisible|sans trace|aucun outil ne", re.I)
GARDES = {"_rapetisse", "_alarme", "_crier", "_dire_defaut", "sans_audit"}

cibles = sorted(p for p in (R / "manim").rglob("*.py")
                if "media" not in p.parts and ".claude" not in p.parts
                and ("poste2" in p.parts or "scripts" in p.parts))
print(f"fichiers .py listes : {len(cibles)}")

lus = 0; illisibles = []; fonctions = 0; promesses = 0; cas = []
for p in cibles:
    try:
        src = p.read_text(encoding="utf-8-sig"); arbre = ast.parse(src)
    except Exception as e:
        illisibles.append(f"{p.relative_to(R).as_posix()} : {type(e).__name__}"); continue
    lus += 1
    lignes = src.splitlines()
    for f in [n for n in ast.walk(arbre) if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef))]:
        fonctions += 1
        deb, fin = f.lineno, getattr(f, "end_lineno", f.lineno)
        texte = "\n".join(l for l in lignes[deb - 1:fin] if l.lstrip().startswith("#")) \
                + "\n" + (ast.get_docstring(f) or "")
        m = PROMESSE.search(texte)
        if not m:
            continue
        promesses += 1
        appels = [n for n in ast.walk(f) if isinstance(n, ast.Call)]
        crie = any(isinstance(n.func, ast.Name) and n.func.id == "print" for n in appels)
        garde = any(isinstance(n.func, ast.Attribute) and n.func.attr in GARDES for n in appels)
        if crie or garde:
            continue
        # la phrase qui promet, pour qu'un humain tranche
        i = texte.rfind("\n", 0, m.start()) + 1
        j = texte.find("\n", m.end()); j = len(texte) if j < 0 else j
        phrase = " ".join(texte[i:j].replace("#", " ").split())[:92]
        cas.append((p.relative_to(R).as_posix(), f.name, deb, phrase))

print(f"fichiers LUS : {lus} / {len(cibles)}  |  fonctions lues : {fonctions}")
if illisibles:
    print(f"ILLISIBLES, donc NON mesures : {len(illisibles)}")
    for x in illisibles: print("   FAUTE", x)
print(f"fonctions dont une note PROMET une vigilance : {promesses}")
print(f"  ... et dont le corps n'appelle ni print ni garde : {len(cas)}\n")
par = {}
for f, n, l, ph in cas: par.setdefault(f, []).append((n, l, ph))
for f in sorted(par):
    print(f"  {f}")
    for n, l, ph in par[f]:
        print(f"     ligne {l:>5}  {n:<26} « {ph} »")
