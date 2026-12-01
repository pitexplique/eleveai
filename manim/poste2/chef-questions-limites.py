# Instrument du chef d'orchestre : il dit COMBIEN il a regarde.
# Lit les constantes Q* au niveau module des 12 fichiers de scene, a l'ast.
import ast, sys, pathlib, collections

D = pathlib.Path(__file__).resolve().parents[2] / 'manim/scripts/terminale'
tous = sorted(p for p in D.glob("lim_*.py"))
socle = [p for p in tous if p.name.startswith("lim_ecrans")]
scenes = [p for p in tous if not p.name.startswith("lim_ecrans")]

print(f"fichiers lim_*.py listes : {len(tous)}  (socle : {len(socle)} | scene : {len(scenes)})")

lus = 0
erreurs = []
questions = []   # (fichier, nom, nb_propositions, lettre)
for p in scenes:
    try:
        arbre = ast.parse(p.read_text(encoding="utf-8"), filename=str(p))
    except Exception as e:
        erreurs.append(f"{p.name} : ILLISIBLE {e!r}")
        continue
    lus += 1
    trouve = 0
    for n in arbre.body:
        if not isinstance(n, ast.Assign):
            continue
        for cible in n.targets:
            if not isinstance(cible, ast.Name):
                continue
            nom = cible.id
            if not (len(nom) > 1 and nom[0] == "Q" and nom[1:].isdigit()):
                continue
            v = n.value
            if not isinstance(v, (ast.Tuple, ast.List)):
                erreurs.append(f"{p.name}:{nom} n'est pas un tuple")
                continue
            el = v.elts
            if len(el) != 4:
                erreurs.append(f"{p.name}:{nom} a {len(el)} elements, pas 4")
                continue
            choix = el[1]
            if not isinstance(choix, (ast.Tuple, ast.List)):
                erreurs.append(f"{p.name}:{nom} choix non litteral")
                continue
            nb = len(choix.elts)
            lettre = el[3].value if isinstance(el[3], ast.Constant) else None
            if lettre not in ("A", "B", "C"):
                erreurs.append(f"{p.name}:{nom} lettre = {lettre!r}")
            questions.append((p.name, nom, nb, lettre))
            trouve += 1
    attendu = 1 if p.name.endswith("_short.py") else 2
    if trouve != attendu:
        erreurs.append(f"{p.name} : {trouve} question(s) au niveau module, {attendu} attendue(s)")

print(f"fichiers de scene LUS a l'ast : {lus} / {len(scenes)}")
print(f"questions trouvees : {len(questions)}")

cpt_nb = collections.Counter(q[2] for q in questions)
print("propositions par question :", dict(sorted(cpt_nb.items())))
cpt_l = collections.Counter(q[3] for q in questions)
print("repartition des lettres  :", {k: cpt_l.get(k, 0) for k in "ABC"})

print("\ndetail, fichier par fichier :")
for f, nom, nb, l in questions:
    print(f"  {f:<32} {nom:<5} {nb} propositions  -> {l}")

print(f"\nerreurs : {len(erreurs)}")
for e in erreurs:
    print("  ⛔", e)
sys.exit(1 if erreurs else 0)
