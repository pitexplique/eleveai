# -*- coding: utf-8 -*-
# ⛔⛔ LE FORMAT D'UNE VIDEO N'EST JAMAIS DANS SON URL. La verite est le champ `short`
# de `videos-r2.json` -- et `?format=short` est la convention MORTE, celle qui avait
# fait servir un short a la place du cours sur 42 micros (27/11/2026).
# Cet outil recense, sur la PRODUCTION et sur les 44 paires que le coach sait servir,
# les lignes de `notion_ressources` dont l'URL porte encore `?format=`.
# ⭐ Il dit combien de paires il a interrogees et combien de lignes il a lues.
# ⛔ CE QU'IL NE VOIT PAS : la table elle-meme. Il lit ce que l'API RENVOIE, donc une
#    ligne filtree en amont (type != video) lui echappe.
import json, pathlib, re, subprocess, sys, urllib.request, collections
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
src = (R / "lib" / "tutor-v4" / "combinaisons.ts").read_text(encoding="utf-8")
bloc = src[src.index("CLASSES_PAR_MATIERE"):]
bloc = bloc[:bloc.index(chr(10) + "};")]
paires = []
for m in re.finditer(r'"?([\w-]+)"?:\s*\[(.*?)\]', bloc, re.S):
    if m.group(1) in ("Record", "readonly", "CLASSES_PAR_MATIERE"):
        continue
    for c in re.findall(r'"([a-z0-9_-]+)"', m.group(2)):
        paires.append((m.group(1), c))
print(f"paires lues : {len(paires)}")

reg = set(json.loads(subprocess.run(
    ["git", "-C", str(R), "show", "origin/main:lib/videos/videos-r2.json"],
    capture_output=True, text=True, encoding="utf-8").stdout))

interrogees = 0; muettes = []; lignes = 0
avec_format = collections.defaultdict(list)
for mat, cl in paires:
    try:
        with urllib.request.urlopen(
                f"https://www.eleveai.fr/api/notion-videos?matiere={mat}&classe={cl}",
                timeout=40) as r:
            d = json.loads(r.read().decode("utf-8"))
    except Exception as e:
        muettes.append(f"{cl}/{mat} : {type(e).__name__}"); continue
    interrogees += 1
    for champ in ("videos", "videosMicro"):
        for micro, liste in (d.get(champ) or {}).items():
            for v in liste:
                lignes += 1
                u = v.get("url", "") or ""
                if "?format=" in u:
                    k = re.search(r"/video/([A-Za-z0-9_-]+)", u)
                    avec_format[f"{cl}/{mat}"].append(
                        (micro, u, (k.group(1) in reg) if k else None))
print(f"paires INTERROGEES : {interrogees} / {len(paires)}")
if muettes:
    print(f"⛔ MUETTES, donc NON mesurees : {len(muettes)}")
    for x in muettes: print("   FAUTE", x)
print(f"lignes de video lues : {lignes}")
t = sum(len(v) for v in avec_format.values())
print(f"\nLIGNES PORTANT ENCORE `?format=` : {t}")
for p in sorted(avec_format):
    au_reg = sum(1 for _, _, r_ in avec_format[p] if r_)
    print(f"  {p} : {len(avec_format[p])} lignes, dont {au_reg} dont la cle est AU registre")
    for micro, u, r_ in sorted(avec_format[p])[:4]:
        print(f"      {micro:<34} {u}")
    if len(avec_format[p]) > 4:
        print(f"      ... et {len(avec_format[p]) - 4} autres")
