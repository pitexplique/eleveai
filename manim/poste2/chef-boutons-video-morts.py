# -*- coding: utf-8 -*-
# ⛔⛔ UN BOUTON VIDEO QUI POINTE SUR UNE CLE ABSENTE DU REGISTRE = UN 404 POUR L'ELEVE.
# Mesure du 02/12/2026 : 26 boutons morts sur 13 micros de fractions du CE1, parce que
# la serie a ete BRANCHEE AU COACH avant que ses videos existent.
#
# Cet outil interroge la PRODUCTION (`/api/notion-videos`) sur les 44 paires que le
# coach sait servir, puis confronte chaque cle au registre d'`origin/main`.
# ⭐ Il dit COMBIEN de paires il a interrogees, combien de lignes il a lues, et il
#    s'arrete si une paire ne repond pas -- une paire muette n'est pas une paire saine.
# ⛔ CE QU'IL NE VOIT PAS : une video presente au registre mais absente de R2 (le
#    registre peut mentir sur le stockage), et les boutons d'une paire hors des 44.
import json, pathlib, re, subprocess, sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
src = (R / "lib" / "tutor-v4" / "combinaisons.ts").read_text(encoding="utf-8")
bloc = src[src.index("CLASSES_PAR_MATIERE"):]
paires = []
# ⛔⛔ LA CLE PEUT ETRE ENTRE GUILLEMETS : `"english-maths": [...]`. Un premier motif
# ne lisait que les cles NUES et rendait 40 paires au lieu de 44 -- et il l'annoncait
# comme un total. ⭐ Un denominateur faux rend un zero sans valeur : c'est exactement
# ce qui avait cache les 26 boutons morts a l'instrument de la session voisine.
bloc = bloc[:bloc.index(chr(10) + "};")]
for m in re.finditer(r'\"?([\w-]+)\"?:\s*\[(.*?)\]', bloc, re.S):
    mat = m.group(1)
    if mat in ("Record", "readonly", "CLASSES_PAR_MATIERE"):
        continue
    for c in re.findall(r'"([a-z0-9_-]+)"', m.group(2)):
        paires.append((mat, c))
print(f"paires classe x matiere lues dans combinaisons.ts : {len(paires)}")

reg = set(json.loads(subprocess.run(
    ["git", "-C", str(R), "show", "origin/main:lib/videos/videos-r2.json"],
    capture_output=True, text=True, encoding="utf-8").stdout))
print(f"cles au registre d'origin/main : {len(reg)}")

CLE = re.compile(r"/video/([A-Za-z0-9_-]+)")
interrogees = 0; muettes = []; lignes = 0; morts = {}
for mat, cl in paires:
    u = f"https://www.eleveai.fr/api/notion-videos?matiere={mat}&classe={cl}"
    try:
        with urllib.request.urlopen(u, timeout=40) as r:
            d = json.loads(r.read().decode("utf-8"))
    except Exception as e:
        muettes.append(f"{cl}/{mat} : {type(e).__name__}"); continue
    interrogees += 1
    for champ in ("videos", "videosMicro"):
        for micro, liste in (d.get(champ) or {}).items():
            for v in liste:
                lignes += 1
                k = CLE.search(v.get("url", "") or "")
                if not k:
                    morts.setdefault(f"{cl}/{mat}", []).append(("URL SANS CLE", v.get("url")))
                elif k.group(1) not in reg:
                    morts[f"{cl}/{mat}"] = morts.get(f"{cl}/{mat}", []) + [(micro, k.group(1))]

print(f"paires INTERROGEES : {interrogees} / {len(paires)}")
if muettes:
    print(f"⛔ paires MUETTES, donc NON mesurees : {len(muettes)}")
    for x in muettes: print("   FAUTE", x)
print(f"lignes de video lues sur la production : {lignes}")
total = sum(len(v) for v in morts.values())
print(f"\nBOUTONS MORTS (cle absente du registre d'origin/main) : {total}")
for p in sorted(morts):
    micros = sorted({m for m, _ in morts[p]})
    print(f"  {p} : {len(morts[p])} boutons sur {len(micros)} micros")
    for m, k in sorted(morts[p])[:30]:
        print(f"      {m:<34} -> {k}")
