# brancher-limfct-shorts.py — the 4 "Limites de fonctions" shorts (Tle spé) made on poste 1 on 08/12/2026:
# entries in manim/manifeste-youtube.json, lib/videos/videos-r2.json and lib/videos/bilans-videos.json.
# ⛔ The 3 registries carry UNCOMMITTED changes from other sessions: we ADD our keys to the working file
#    (nothing else changes), and we STAGE HEAD + our keys only (git hash-object + update-index),
#    so the commit contains only our additions.
# Usage: python -X utf8 manim/poste1/brancher-limfct-shorts.py [--indexer]
import json, subprocess, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
COACH = "https://www.eleveai.fr/coach/serie?classe=terminale-spe&matiere=maths&notion=limite_fonction&microId={}&display=simple"
FIN = "\n\nFait à La Réunion 🌋 — Frédéric Lacoste\nEntraîne-toi sur eleveai.fr ou YouTube @eleveai974\n\n#Shorts #maths #terminale #bac #limites"

S = [
 dict(k="infini", micro="limite_fonction_infini", t="00:25", metier="boulanger",
      titre="Une baguette finit par ne plus rien coûter ? 🥖 — Tle spé #Shorts",
      accroche="Yanis est boulanger : plus il fait de baguettes, moins chacune lui coûte. Le coût d'une baguette vaut (0,4x + 150)/x. Tu paries qu'à la fin, une baguette ne coûte plus rien ?\n\n🥋 Ceinture verte.\n👉 À toi : avec (0,35x + 200)/x, vers quoi tend le coût quand x tend vers +∞ ? Ta réponse en commentaire !",
      q=("Quand x tend vers +∞, le coût (0,4x + 150)/x tend vers :", ["0", "150", "0,4"], 2,
         "On coupe la fraction : 0,4 + 150/x. 150/x tend vers 0, il reste 0,4 : jamais moins de 40 centimes la baguette."),
      tags=["limite en l'infini", "fonction rationnelle", "coût moyen", "boulanger"]),
 dict(k="point", micro="limite_fonction_point", t="00:25", metier="maraîchère",
      titre="Un robinet qui goutte remplit la cuve en 1 h ? 💧 — Tle spé #Shorts",
      accroche="Léa est maraîchère : sa cuve d'arrosage fait 120 litres. Avec un débit de d litres par minute, il lui faut 120/d minutes. Tu paries qu'un robinet qui goutte la remplit quand même en une heure ?\n\n🥋 Ceinture verte.\n👉 À toi : la limite de 1/(x − 4) quand x tend vers 4 par la gauche ? Ta réponse en commentaire !",
      q=("Quand d tend vers 0 (avec d > 0), 120/d tend vers :", ["+∞", "0", "120"], 0,
         "120 divisé par un nombre positif de plus en plus petit, ça s'envole : +∞. Un robinet qui goutte ne remplit presque rien."),
      tags=["limite en un point", "limite infinie", "asymptote verticale", "débit", "maraîchère"]),
 dict(k="asymptote", micro="limite_fonction_asymptote", t="00:29", metier="pâtissière",
      titre="Le gâteau finit par descendre sous 20 °C ? 🎂 — Tle spé #Shorts",
      accroche="Noémie est pâtissière : son gâteau sort du four à 180 °C. Sa température vaut T(t) = 22 + 158 e^(−0,05t). Tu paries qu'en attendant assez, il descend sous 20 °C ?\n\n🥋 Ceinture verte.\n👉 À toi : si la cuisine était à 25 °C, quelle serait l'asymptote ? Ta réponse en commentaire !",
      q=("L'asymptote de la courbe de T(t) = 22 + 158 e^(−0,05t) est la droite :", ["x = 22", "y = 22", "y = 180"], 1,
         "Une limite finie au loin donne une asymptote horizontale, et une horizontale s'écrit y = … : y = 22. Jamais sous 22 °C !"),
      tags=["asymptote horizontale", "limite en l'infini", "exponentielle", "refroidissement", "pâtissière"]),
 dict(k="defi", micro="limite_fonction_defi", t="00:23", metier="aquaculteur",
      titre="10 000 poissons dans le bassin ? 🐟 — Tle spé #Shorts",
      accroche="Teddy est aquaculteur : dans son bassin, N(t) = 800t/(t + 4) poissons, t en mois. Au bac, on calcule la limite ET on l'interprète. Tu paries qu'un jour, il en aura 10 000 ?\n\n🥋 Ceinture verte.\n👉 À toi : avec 1200t/(t + 5), vers combien de poissons va le bassin ? Ta réponse en commentaire !",
      q=("La limite de N(t) vaut 800. Au bac, on conclut :", ["800 poissons dans 800 mois", "l'asymptote x = 800", "à long terme, vers 800 poissons"], 2,
         "Une limite s'interprète en mots : à long terme, le bassin se stabilise vers 800 poissons. Et l'asymptote, c'est y = 800, pas x !"),
      tags=["exercice type bac", "interpréter une limite", "fonction rationnelle", "population", "aquaculteur"]),
]

def entrees():
    man, r2, bil = [], {}, {}
    for s in S:
        id_ = f"terminale-lim-{s['k']}-short"
        dos = f"terminale/maths/analyse/lim-{s['k']}"
        base = f"{dos}/eleveai-maths-{id_}"
        q, choix, rep, expl = s["q"]
        man.append({"id": id_, "notionId": "limite_fonction", "microId": s["micro"], "classe": "terminale-spe",
                    "serie": "Maths Tle spé", "ceinture": "verte", "type": "short", "renvoie_vers": f"terminale-lim-{s['k']}",
                    "fichier": base + ".mp4", "miniature": base + ".png", "titre": s["titre"],
                    "accroche": s["accroche"] + "\n\n▶️ L'épisode complet : {{LONGUE}}\n🎯 Le coach : " + COACH.format(s["micro"]) + FIN,
                    "tags": s["tags"] + ["limites de fonctions", "maths", "terminale", "spé maths", "bac", "lycée", "EleveAI", "ceinture verte", "Shorts"],
                    "questions": [{"t": s["t"], "question": q, "choix": choix, "reponse": rep, "explication": expl}],
                    "centres": ["construction"], "plus_tard": True})
        r2[id_] = {"fichier": base + ".mp4", "poster": base + ".png", "vignette": base + ".vignette.webp",
                   "titre": s["titre"], "short": True, "youtube": None,
                   "coach": COACH.format(s["micro"]).replace("https://www.eleveai.fr", "")}
        bil[id_] = {"vus": [], "questions": [{"question": q, "choix": choix, "reponse": rep}]}
    return man, r2, bil

def git_head(chemin):
    return subprocess.run(["git", "show", f"HEAD:{chemin}"], cwd=RACINE, capture_output=True, check=True).stdout.decode("utf8")

def ecrire_obj(texte_json, ajouts, fmt):
    d = json.loads(texte_json)
    for k, v in ajouts.items():
        d[k] = v
    return fmt(d)

def appliquer(texte, quoi):
    man, r2, bil = entrees()
    if quoi == "man":
        d = json.loads(texte)
        ids = {v["id"] for v in man}
        d["videos"] = [v for v in d["videos"] if v.get("id") not in ids] + man
        return json.dumps(d, ensure_ascii=False, indent=2) + "\n"
    if quoi == "r2":
        return ecrire_obj(texte, r2, lambda d: json.dumps(d, ensure_ascii=False, indent=1) + "\n")
    return ecrire_obj(texte, bil, lambda d: json.dumps(d, ensure_ascii=False, separators=(",", ":")))

FICHIERS = [("manim/manifeste-youtube.json", "man"), ("lib/videos/videos-r2.json", "r2"), ("lib/videos/bilans-videos.json", "bil")]

if __name__ == "__main__":
    for chemin, quoi in FICHIERS:
        p = RACINE / chemin
        brut = p.read_bytes().decode("utf8")
        crlf = "\r\n" in brut
        # format check: re-serializing HEAD must give HEAD back, otherwise we would rewrite the whole file
        h_brut = git_head(chemin)
        h_crlf = "\r\n" in h_brut          # the HEAD blob keeps its CRLF: the staged blob must too
        h = h_brut.replace("\r\n", "\n")
        if quoi == "bil":
            same = json.dumps(json.loads(h), ensure_ascii=False, separators=(",", ":")) == h.rstrip("\n")
        else:
            same = json.dumps(json.loads(h), ensure_ascii=False, indent=2 if quoi == "man" else 1) + "\n" == h
        if not same:
            sys.exit(f"⛔ {chemin} : HEAD format not reproduced, nothing written")
        neuf = appliquer(brut.replace("\r\n", "\n"), quoi)
        if quoi == "bil" and brut.endswith("\n"):
            neuf += "\n"
        p.write_bytes((neuf.replace("\n", "\r\n") if crlf else neuf).encode("utf8"))
        if "--indexer" in sys.argv:
            hn = appliquer(h, quoi)
            if quoi == "bil" and h.endswith("\n"):
                hn += "\n"
            if h_crlf:
                hn = hn.replace("\n", "\r\n")
            sha =subprocess.run(["git", "hash-object", "-w", "--stdin"], cwd=RACINE, input=hn.encode("utf8"),
                                 capture_output=True, check=True).stdout.decode().strip()
            subprocess.run(["git", "update-index", "--cacheinfo", f"100644,{sha},{chemin}"], cwd=RACINE, check=True)
        print("ok", chemin)
