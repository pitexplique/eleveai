# Compte des mots de voix, par le chef. Dit COMBIEN il a lu.
import json, pathlib, re, collections
D = pathlib.Path(__file__).resolve().parents[2] / 'manim/voix'
fichiers = sorted(D.glob("terminale-lim-*.json"))
print(f"fichiers terminale-lim-*.json listes : {len(fichiers)}")
INTERDITS = "∞≤≥≠×÷→⇒±√∑∫παβθ"
total = 0; lus = 0; lignes = 0; pb = []
detail = []
for p in fichiers:
    try:
        d = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:
        pb.append(f"{p.name} ILLISIBLE {e!r}"); continue
    lus += 1
    if isinstance(d, dict):
        paires = list(d.items())
    else:
        pb.append(f"{p.name} n'est pas un objet ({type(d).__name__})"); continue
    m = 0
    for k, v in paires:
        if not isinstance(v, str):
            pb.append(f"{p.name}:{k} valeur non texte"); continue
        lignes += 1
        m += len(v.split())
        mauvais = sorted(set(c for c in v if c in INTERDITS))
        if mauvais:
            pb.append(f"{p.name}:{k} glyphe(s) interdit(s) {''.join(mauvais)}")
    total += m
    detail.append((p.name, len(paires), m))
print(f"fichiers LUS : {lus} / {len(fichiers)}  |  cles lues : {lignes}")
print(f"TOTAL mots de voix : {total}")
print()
for nom, nb, m in sorted(detail, key=lambda t: t[2]):
    att = 6 if nom.endswith("-short.json") else 15
    marque = "" if nb == att else f"  ⛔ {nb} cles, {att} attendues"
    print(f"  {nom:<40} {nb:>2} cles {m:>5} mots{marque}")
print(f"\nanomalies : {len(pb)}")
for x in pb: print("  ⛔", x)
