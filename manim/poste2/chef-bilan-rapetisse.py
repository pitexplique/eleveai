import re, pathlib, sys, collections
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
D = pathlib.Path(sys.argv[1])
L = re.compile(r"^SONDE (?P<f>[0-9.]+) (larg|haut) (?P<ou>[^ ]+) cle=(?P<cle>[^ ]+) nc=(?P<nc>\d+) "
               r"saut=\d+(?: fs=(?P<fs>[0-9.?]+) fs_apres=(?P<ap>[0-9.?]+))? « (?P<t>.*) »\s*$")
# ⛔⛔ LE BADGE DE CEINTURE EST UN GESTE VOULU, PAS UN DEFAUT, et il porte du TEXTE
# (« Ceinture blanche »), donc un filtre « sans texte » ne l'ecarte pas. `entete()` et
# `entete_blocs()` ajustent ce badge decoratif a 70 % du cadre : facteur 0,369, une fois
# par short, dans QUATRE socles. ⭐ La session des limites l'avait deja etabli et avait
# RETIRE son garde pour cette raison. Un temoin qui crie sur du voulu s'apprend a etre
# ignore -- et il aurait fait passer les 30 vrais textes pour du bruit.
VOULU = {"entete", "entete_blocs"}
SER = {"ln": "logarithme", "der": "derivation", "trigo": "sinus-cosinus",
       "espace": "espace", "ps": "produit scalaire", "tvi": "continuite-TVI",
       "continuite": "continuite-TVI"}
fichiers = [p for p in sorted(D.glob("*.txt")) if not p.name.endswith(".brut.txt")]
print(f"journaux lus : {len(fichiers)}")
agg = collections.defaultdict(lambda: {"v": 0, "ecr": 0, "txt": 0, "pire": 1.0, "s5": 0, "s7": 0})
ecartes = collections.Counter()
for p in fichiers:
    s = agg[SER.get(p.stem.split("-")[1], p.stem.split("-")[1])]
    s["v"] += 1
    txt = p.read_text(encoding="utf-8", errors="replace")
    s["ecr"] += sum(1 for l in txt.splitlines() if l.startswith("ECRAN "))
    for l in txt.splitlines():
        m = L.match(l)
        if not m:
            continue
        if int(m["nc"]) == 0:
            ecartes["decor sans texte"] += 1; continue
        meth = m["ou"].split(":")[-1]
        if meth in VOULU:
            ecartes[f"badge de ceinture ({meth})"] += 1; continue
        f = float(m["f"]); s["txt"] += 1
        s["pire"] = min(s["pire"], f)
        if f < 0.50: s["s5"] += 1
        if f < 0.70: s["s7"] += 1
print("ECARTES, avec leur raison :")
for k, n in ecartes.most_common():
    print(f"   {n:>5}  {k}")
print(f"\n{'serie':<20}{'vid':>4}{'ecrans':>8}{'textes':>8}{'<0,70':>7}{'<0,50':>7}{'pire':>8}")
T = collections.Counter(); pire = 1.0
for k in sorted(agg):
    s = agg[k]
    for x in ("v", "ecr", "txt", "s5", "s7"): T[x] += s[x]
    pire = min(pire, s["pire"])
    print(f"{k:<20}{s['v']:>4}{s['ecr']:>8}{s['txt']:>8}{s['s7']:>7}{s['s5']:>7}{s['pire']:>8.3f}")
print(f"{'TOTAL':<20}{T['v']:>4}{T['ecr']:>8}{T['txt']:>8}{T['s7']:>7}{T['s5']:>7}{pire:>8.3f}")
