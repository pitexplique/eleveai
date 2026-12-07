# -*- coding: utf-8 -*-
# ⭐⭐ LA GRAVITE, ET SES SEUILS SONT ETALONNES SUR DEUX REFERENCES INDEPENDANTES :
#  . l'OEIL : les deux defauts des limites juges illisibles font 8,8 px et 10,3 px ;
#  . LA MAISON : `REPRISE-espace-terminale.md` appelle « defaut n° 3 » une question
#    tombee a 19 px, et sa correction l'a remontee a 28 px.
# D'ou les bandes :  < 11 px illisible · 11-19 px genant · 20-27 px a surveiller · >= 28 sain
# ⛔ CE QUE CES SEUILS NE SONT PAS : une mesure de lisibilite sur un telephone reel. Ce
#    sont deux points d'ancrage de la maison, pas une etude. Un cas en bande « genant »
#    se REGARDE, il ne se corrige pas sur la foi d'un nombre.
# ⛔ ET LE BADGE DE CEINTURE EST ECARTE, avec sa raison : `entete`/`entete_blocs` ajustent
#    un decor a 70 % du cadre (facteur 0,369, une fois par short, 4 socles) ; il porte du
#    texte, donc un filtre « sans texte » ne l'ecarte pas.
import pathlib, re, sys, collections
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

L = re.compile(r"^SONDE (?P<f>[0-9.]+) (?P<axe>larg|haut) (?P<ou>[^ ]+) cle=(?P<cle>[^ ]+) "
               r"nc=(?P<nc>\d+) saut=\d+ fs=(?P<fs>[0-9.?]+) fs_apres=(?P<ap>[0-9.?]+) « (?P<t>.*) »\s*$")
VOULU = {"entete", "entete_blocs"}
SER = {"ln": "logarithme", "der": "derivation", "trigo": "sinus-cosinus", "espace": "espace",
       "ps": "produit scalaire", "tvi": "continuite-TVI", "continuite": "continuite-TVI"}

D = pathlib.Path(sys.argv[1])
fichiers = [p for p in sorted(D.glob("*.txt")) if not p.name.endswith(".brut.txt")]
print(f"journaux listes : {len(fichiers)}")
lus = 0; sans = []; total = 0; ecartes = collections.Counter(); sans_fs = 0
bandes = collections.defaultdict(collections.Counter)
cas = []
for p in fichiers:
    txt = p.read_text(encoding="utf-8", errors="replace")
    if "SONDE-ARMEE" not in txt:
        sans.append(p.name); continue
    lus += 1
    serie = SER.get(p.stem.split("-")[1], p.stem.split("-")[1])
    court = p.stem.endswith("-short")
    for l in txt.splitlines():
        m = L.match(l)
        if not m:
            continue
        total += 1
        if int(m["nc"]) == 0:
            ecartes["decor sans texte"] += 1; continue
        if m["ou"].split(":")[-1] in VOULU:
            ecartes["badge de ceinture (voulu)"] += 1; continue
        if m["ap"] == "?":
            sans_fs += 1; ecartes["taille de police inconnue"] += 1; continue
        px = float(m["ap"])
        b = ("illisible" if px < 11 else "genant" if px < 20
             else "a surveiller" if px < 28 else "sain")
        bandes[f"{serie}{' (short)' if court else ''}"][b] += 1
        if px < 20:
            cas.append((px, float(m["f"]), p.stem, m["cle"], m["ou"], m["t"][:52]))

print(f"journaux LUS (sonde armee) : {lus} / {len(fichiers)}")
if sans: print(f"⛔ SANS sonde armee : {len(sans)} -> {', '.join(sans[:5])}")
print(f"gestes lus : {total}")
print("ECARTES, avec leur raison :")
for k, n in ecartes.most_common(): print(f"   {n:>5}  {k}")
print(f"\n{'serie':<26}{'illisible':>10}{'genant':>8}{'a surv.':>9}{'sain':>7}")
T = collections.Counter()
for k in sorted(bandes):
    c = bandes[k]; T.update(c)
    print(f"{k:<26}{c['illisible']:>10}{c['genant']:>8}{c['a surveiller']:>9}{c['sain']:>7}")
print(f"{'TOTAL':<26}{T['illisible']:>10}{T['genant']:>8}{T['a surveiller']:>9}{T['sain']:>7}")
print(f"\nTOUS LES CAS SOUS 20 px ({len(cas)}) :")
for px, f, vid, cle, ou, t in sorted(cas):
    print(f"  {px:>5.1f} px  f={f:.3f}  {vid}  {cle:<14} {ou.split(':')[-1]:<13} « {t} »")
