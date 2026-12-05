# scripts/voix-equadiff-depuis-md.py
# Série « ÉQUATIONS DIFFÉRENTIELLES », terminale spé (05/12/2026, poste 1).
# Source de vérité : manim/SCRIPTS-tle-equations-differentielles.md (validé par Frédéric le 05/12).
# Les voix y sont dans des TABLEAUX « | clé | voix | écran | ».
# ⛔ Après extraction, ne plus éditer les JSON : on corrige le .md et on relance (--tout).
import json, re, sys
from pathlib import Path
RACINE = Path(__file__).resolve().parents[1]
texte = (RACINE / "manim" / "SCRIPTS-tle-equations-differentielles.md").read_text(encoding="utf-8")
DEBUT = re.compile(r"^# ((?:E|S)\d+) · `([a-z0-9-]+)`", re.M)
LIGNE = re.compile(r"^\| ([0-9]{2}b?-[a-z]+) \| (.+?) \| .+ \|$", re.M)
bornes = [(m.group(1), m.group(2), m.start()) for m in DEBUT.finditer(texte)]
for i, (num, ident, debut) in enumerate(bornes):
    fin = bornes[i + 1][2] if i + 1 < len(bornes) else len(texte)
    bloc = texte[debut:fin].split("## ✅ Passe MATHS")[0]
    voix = {c: v.strip() for c, v in LIGNE.findall(bloc)}
    cible = RACINE / "manim" / "voix" / f"{ident}.json"
    if cible.exists() and "--tout" not in sys.argv:
        print(f"= {cible.name} déjà là"); continue
    cible.write_text(json.dumps(voix, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{num} {cible.name} : {len(voix)} répliques, {sum(len(v.split()) for v in voix.values())} mots")
