# -*- coding: utf-8 -*-
# L'INVENTAIRE DES SCENES QUI HERITENT D'UN SOCLE, confronte au REGISTRE.
# Il sert a savoir QUOI mesurer : fichier, classe, nom_voix, socle -- et si la video
# est reellement EN LIGNE (presente au registre d'origin/main).
# ⛔ CE QU'IL NE VOIT PAS : une scene dont la classe de base est calculee, et une video
#    servie sous une cle que `nom_voix` ne donne pas.
import ast, json, pathlib, subprocess, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
# ⛔⛔ LES NOMS DES SOCLES SE LISENT, ILS NE SE DEVINENT PAS. Une premiere version les
# ecrivait a la main (« EcransDerShort »...) : la maison appelle ces classes ,
# , , . Resultat : 35 scenes au lieu de 71, et les
# 36 shorts declares inexistants. ⭐ Un nom invente est un nom non mesure.
FICHIERS_SOCLES = sorted(
    [p for p in (R / "manim").rglob("*_ecrans*.py")
     if "media" not in p.parts and ".claude" not in p.parts]
    + [R / "manim" / "scripts" / "terminale" / "espace_commun_short.py"])
SOCLES = set()
for _p in FICHIERS_SOCLES:
    try:
        for _c in ast.walk(ast.parse(_p.read_text(encoding="utf-8-sig"))):
            if isinstance(_c, ast.ClassDef):
                SOCLES.add(_c.name)
    except Exception as _e:
        print(f"   FAUTE socle illisible {_p.name} : {type(_e).__name__}")
print(f"fichiers de socle lus : {len(FICHIERS_SOCLES)}  |  classes de socle : "
      f"{len(SOCLES)} -> {', '.join(sorted(SOCLES))}")

reg = set(json.loads(subprocess.run(
    ["git", "-C", str(R), "show", "origin/main:lib/videos/videos-r2.json"],
    capture_output=True, text=True, encoding="utf-8").stdout))
print(f"cles au registre d'origin/main : {len(reg)}")

cibles = sorted(p for p in (R / "manim").rglob("*.py")
                # ⛔⛔ TOUT dossier cache est ecarte, pas seulement .claude : le 02/12 l'inventaire a
                # avale `manim/poste2/.avant-correction-e12/ps_espace_defi_short.py`, une SAUVEGARDE,
                # et l'a listee comme une 31e video de production. Elle a echoue au rendu (code 1)
                # et j'ai failli rapporter « 1 video en echec » sur une copie de secours.
                if "media" not in p.parts and not any(x.startswith(".") for x in p.parts))
lus = 0; illisibles = []; brut = []
for p in cibles:
    try:
        arbre = ast.parse(p.read_text(encoding="utf-8-sig"))
    except Exception as e:
        illisibles.append(f"{p.name} : {type(e).__name__}"); continue
    lus += 1
    for c in [n for n in ast.walk(arbre) if isinstance(n, ast.ClassDef)]:
        bases = {b.id if isinstance(b, ast.Name) else getattr(b, "attr", "") for b in c.bases}
        voix = None
        for n in c.body:
            if isinstance(n, ast.Assign):
                for t in n.targets:
                    if isinstance(t, ast.Name) and t.id == "nom_voix" and isinstance(n.value, ast.Constant):
                        voix = n.value.value
        brut.append({"f": p.relative_to(R).as_posix(), "c": c.name,
                     "v": voix, "bases": bases})

# ⛔⛔ LA FILIATION SE RESOUT JUSQU'AU POINT FIXE : un SHORT herite de son PAYSAGE, pas
# du socle. Une premiere version ne regardait que les bases directes et rendait 35
# scenes -- les 36 shorts manquaient, et 35 aurait ete lu comme « tout ce qu'il y a ».
connu = dict(SOCLES and {s: s for s in SOCLES})
for _ in range(12):
    change = False
    for e in brut:
        if e["c"] in connu:
            continue
        h = e["bases"] & set(connu)
        if h:
            connu[e["c"]] = connu[sorted(h)[0]]
            change = True
    if not change:
        break
lignes = [(e["f"], e["c"], e["v"], connu[e["c"]]) for e in brut if e["c"] in connu
          and e["c"] not in SOCLES]
print(f"classes lues : {len(brut)}  |  descendantes d'un socle (filiation resolue) : {len(lignes)}")
print(f"fichiers LUS : {lus} / {len(cibles)}")
if illisibles:
    print(f"ILLISIBLES, donc NON mesures : {len(illisibles)}")
    for x in illisibles: print("   FAUTE", x)
print(f"scenes heritant d'un socle : {len(lignes)}")
en_ligne = [l for l in lignes if l[2] in reg]
hors = [l for l in lignes if l[2] not in reg]
print(f"  dont AU REGISTRE (en ligne) : {len(en_ligne)}   |   pas au registre : {len(hors)}")
print()
par = {}
for f, c, v, s in en_ligne: par.setdefault(s, []).append((f, c, v))
for s in sorted(par):
    print(f"  {s}  ({len(par[s])} en ligne)")
    for f, c, v in sorted(par[s], key=lambda t: t[2] or ""):
        print(f"     {v:<42} {c:<30} {f}")
print("\nPAS au registre (donc pas en ligne), par socle :")
ph = {}
for f, c, v, s in hors: ph.setdefault(s, []).append(v or "(sans nom_voix)")
for s in sorted(ph): print(f"  {s:<22} {len(ph[s])} : {', '.join(sorted(ph[s])[:8])}")
