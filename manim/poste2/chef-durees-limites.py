import wave, pathlib, sys, json
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
R = pathlib.Path(r"C:\Users\acade\Documents\eleveai\eleveai-app")
SONS, VOIX = R / "public" / "sons", R / "manim" / "voix"
dossiers = sorted(p for p in SONS.iterdir() if p.is_dir() and p.name.startswith("terminale-lim-"))
print(f"dossiers terminale-lim-* listes : {len(dossiers)}")
ETALON_HERITE = 0.411
tot_s = tot_c = tot_m = 0; lignes = []; pb = []
for d in dossiers:
    wavs = sorted(d.glob("*.wav"))
    att = 6 if d.name.endswith("-short") else 15
    s = 0.0; lus = 0
    for w in wavs:
        try:
            with wave.open(str(w), "rb") as f:
                s += f.getnframes() / float(f.getframerate()); lus += 1
        except Exception as e:
            pb.append(f"{d.name}/{w.name} ILLISIBLE {e!r}")
    if lus != att: pb.append(f"{d.name} : {lus} wav lus, {att} attendus")
    jp = VOIX / (d.name + ".json")
    mots = sum(len(v.split()) for v in json.loads(jp.read_text(encoding="utf-8")).values()) if jp.exists() else 0
    if not jp.exists(): pb.append(f"{d.name} : pas de json de voix")
    tot_s += s; tot_c += lus; tot_m += mots
    lignes.append((d.name, lus, mots, s, mots * ETALON_HERITE))
print(f"clips LUS : {tot_c}  |  dossiers lus : {len(dossiers)} / {len(dossiers)}  |  mots : {tot_m}")
print(f"\n{'voix':<34}{'clips':>6}{'mots':>7}{'MESURE':>10}{'PREDIT':>10}{'ecart':>9}")
for n, c, m, s, p in sorted(lignes, key=lambda t: (not t[0].endswith('-short'), t[2])):
    e = (s / p - 1) * 100 if p else 0
    print(f"{n:<34}{c:>6}{m:>7}{s:>9.1f}s{p:>9.1f}s{e:>8.1f}%")
ep = tot_m * ETALON_HERITE
print(f"{'TOTAL':<34}{tot_c:>6}{tot_m:>7}{tot_s:>9.1f}s{ep:>9.1f}s{(tot_s/ep-1)*100:>8.1f}%")
print(f"   = {int(tot_s)//60} min {int(tot_s)%60} s   |  etalon MESURE de cette serie : {tot_s/tot_m:.3f} s/mot")
print("\nPLAFOND 118 s, les 6 shorts :")
dep = 0.0
for n, c, m, s, p in sorted([l for l in lignes if l[0].endswith("-short")], key=lambda t: t[3]):
    if s <= 118: print(f"  sous     {n:<34}{s:>7.1f}s ({int(s)//60}:{int(s)%60:02d})")
    else:
        dep += s - 118
        print(f"  AU-DESSUS {n:<33}{s:>7.1f}s ({int(s)//60}:{int(s)%60:02d})  +{s-118:.1f}s")
print(f"  a retirer pour tenir le plafond : {dep:.1f} s")
print(f"\nanomalies : {len(pb)}")
for x in pb: print("  FAUTE", x)
