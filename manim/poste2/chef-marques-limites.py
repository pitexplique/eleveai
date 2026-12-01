# -*- coding: utf-8 -*-
# Les marques des 12 voix, confrontees a la duree REELLE des WAV.
# Ce que cet instrument mesure : combien de marques, combien de clips, et si une
# marque tombe APRES la fin de son WAV (une marque hors du son desynchronise l'image
# sans qu'aucun marqueur ne le dise). Il dit COMBIEN il a regarde.
# ⛔ Ce qu'il NE mesure pas : si une marque tombe sur le bon MOT. Seule l'oreille le dit.
import json, hashlib, pathlib, sys, wave
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
SCENES, SONS = R / "manim" / "scripts" / "terminale", R / "public" / "sons"
fichiers = sorted(SCENES.glob("lim_*_marques.json"))
print(f"fichiers de marques listes : {len(fichiers)}")

tot_m = tot_c = 0; lus = 0; md5 = {}; rapports = []; pb = []
for p in fichiers:
    slug = p.name[len("lim_"):-len("_marques.json")]
    voix = SONS / ("terminale-lim-" + slug.replace("_", "-"))
    if not voix.is_dir():
        pb.append(f"{p.name} : dossier de voix ABSENT ({voix.name})"); continue
    try:
        d = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:
        pb.append(f"{p.name} ILLISIBLE {e!r}"); continue
    lus += 1
    md5.setdefault(hashlib.md5(p.read_bytes()).hexdigest(), []).append(p.name)
    att = 6 if slug.endswith("_short") else 15
    if len(d) != att: pb.append(f"{p.name} : {len(d)} clips, {att} attendus")
    for cle, marques in d.items():
        w = voix / (cle + ".wav")
        if not w.exists():
            pb.append(f"{p.name}:{cle} : pas de WAV"); continue
        with wave.open(str(w), "rb") as f:
            duree = f.getnframes() / float(f.getframerate())
        tot_c += 1; tot_m += len(marques)
        if not marques:
            pb.append(f"{p.name}:{cle} : 0 marque"); continue
        derniere = max(float(t) for _, t in marques)
        if duree <= 0: pb.append(f"{p.name}:{cle} : WAV de duree nulle"); continue
        r = derniere / duree
        rapports.append((r, f"{p.name}:{cle}"))
        if r > 1.0:
            pb.append(f"{p.name}:{cle} : marque a {derniere:.3f}s APRES la fin du WAV ({duree:.3f}s), rapport {r:.3f}")
        if any(float(t) < 0 for _, t in marques):
            pb.append(f"{p.name}:{cle} : marque negative")
        ts = [float(t) for _, t in marques]
        if ts != sorted(ts): pb.append(f"{p.name}:{cle} : marques NON croissantes")

print(f"fichiers LUS : {lus} / {len(fichiers)}  |  clips confrontes a leur WAV : {tot_c}")
print(f"marques lues : {tot_m}")
print(f"empreintes md5 DISTINCTES : {len(md5)} sur {lus} fichiers")
for h, noms in md5.items():
    if len(noms) > 1: print(f"  FAUTE deux fichiers identiques : {noms}")
if rapports:
    rapports.sort()
    print(f"rapport derniere marque / duree du WAV  : min {rapports[0][0]:.3f} ({rapports[0][1]})")
    print(f"                                   moy  : {sum(r for r,_ in rapports)/len(rapports):.3f}")
    print(f"                                   max  : {rapports[-1][0]:.3f} ({rapports[-1][1]})")
    print(f"  clips dont le rapport depasse 1,000 : {sum(1 for r,_ in rapports if r > 1.0)}")
print(f"\nanomalies : {len(pb)}")
for x in pb: print("  FAUTE", x)
sys.exit(1 if pb else 0)
