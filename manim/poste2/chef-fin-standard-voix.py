# manim/poste2/chef-fin-standard-voix.py
# LA PHRASE DE FIN DES VIDEOS — qui porte le standard du 26/11, qui ne le porte pas,
# et laquelle est DEJA SERVIE aux eleves.
#
# =====================================================================================
# ⛔⛔ POURQUOI CET INSTRUMENT EXISTE (05/12/2026)
# Le poste 1 a signale UN fichier der_* dont la fin ne portait pas la formule du 26/11.
# Le meme controle, passe sur les 2 238 JSON de voix, en a sorti 55 a 58 selon le
# compteur -- dont 46 DEJA SERVIES. ⭐⭐ Un garde ne fait pas que refuser : il trouve
# les soeurs du defaut qu'on lui a montre. Troisieme fois en trois jours (deux couloirs
# vus a l'oeil contre huit ; deux fins muettes remarquees contre six).
# ⭐ LA REGLE QUI EN SORT : quand un defaut est vu UNE fois, on ecrit le controle AVANT
# de corriger le cas.
#
# ⛔⛔ ET POURQUOI IL IMPRIME SON VOCABULAIRE, CE QUI EST SA VRAIE LECON
# Deux sessions ont compte le meme dossier et trouve 1 200 contre 713 pour « l'ancien
# standard ». Aucune n'avait tort : l'une exigeait « active la cloche », l'autre
# « Mets un pouce ». ⭐⭐ NOS DEUX COMPTEURS NE DISAIENT PAS CE QU'ILS SAVAIENT
# RECONNAITRE. Un instrument qui annonce un total sans annoncer son vocabulaire fait
# diverger deux mesures justes -- et il n'y a AUCUN moyen de savoir laquelle croire.
# D'ou, non negociable :
#   · il imprime les formulations qu'il connait, une par une, avec le compte de chacune ;
#   · il tient un seau NON CLASSE, affiche MEME A ZERO, et il ECHOUE si le seau est gros :
#     un fichier qu'on ne sait pas ranger n'est PAS un fichier conforme ;
#   · un JSON illisible se COMPTE et se NOMME -- il ne disparait pas du denominateur.
#
# ⚠️ Le vocabulaire ci-dessous a ete RELEVE SUR LES DONNEES le 05/12, pas ecrit de
# memoire : 8 familles, dont une en anglais. Il se perimera. C'est le seau NON CLASSE
# qui le dira, et c'est pour ca qu'il est une porte et pas une statistique.
#
# ⚠️ cp1252 : la sortie de cette machine tue les pictogrammes. `reconfigure` au-dessus
# des print, sinon la ligne de VERDICT meurt -- et un outil qui meurt en annoncant une
# faute laisse croire qu'il n'avait rien a dire.
#
#   python -X utf8 manim/poste2/chef-fin-standard-voix.py
#   python -X utf8 manim/poste2/chef-fin-standard-voix.py --depuis 2026-11-26
#
# CODES DE SORTIE — trois, et le troisieme est le plus important :
#   0  tout ce qui est ne depuis la bascule porte le standard
#   1  des ecarts MESURES  (la mesure a eu lieu, elle est mauvaise)
#   2  JE N'AI PAS PU MESURER (registre illisible, ou vocabulaire perime)
# ⛔ Confondre 1 et 2, c'est lire une panne comme un acquittement.
# =====================================================================================
import json
import pathlib
import subprocess
import sys
import collections

sys.stdout.reconfigure(encoding="utf-8")

R = pathlib.Path(__file__).resolve().parents[2]
VOIX = R / "manim" / "voix"
BASCULE = "2026-11-26"          # le jour ou le standard a change
SEUIL_NON_CLASSE = 0.02         # au-dela, le vocabulaire est perime : on rend 2

for i, a in enumerate(sys.argv):
    if a == "--depuis" and i + 1 < len(sys.argv):
        BASCULE = sys.argv[i + 1]

# ⭐⭐ L'ETALON VIT DANS LE MEME FICHIER, ET C'EST VOULU : un etalon range a cote
# derive de son instrument sans que personne ne le voie. Ici il ne peut pas.
# ⛔⛔ Il FABRIQUE sa faute a partir de l'etat du jour (§ 7.4) -- il ne s'appuie sur
# AUCUN defaut reel. Le test : « si quelqu'un repare le defaut sur lequel ce cas
# s'appuie, que dit mon etalon ? » -- ici la question ne se pose pas, il n'y a rien a
# reparer : on retire une famille du vocabulaire et on exige le code 2.
# ⭐ Ce qu'il eprouve est precisement ce qu'un total NE MONTRE PAS : un vocabulaire
# perime ferait tomber 713 fichiers dans le seau NON CLASSE, et un instrument naif
# annoncerait « 713 ecarts » (code 1) au lieu de « je ne comprends plus mon
# echantillon » (code 2). ⛔ Confondre les deux, c'est lire une panne comme une mesure.
#
#   python -X utf8 manim/poste2/chef-fin-standard-voix.py --etalon
if "--etalon" in sys.argv:
    cas, echecs = [], 0

    def rejoue(familles, bascule):
        """Relance la logique du fichier dans un sous-processus propre."""
        src = pathlib.Path(__file__).read_text(encoding="utf-8")
        src = src.replace('     ("pouce", "cloche", "point f r"), ("neuf sept quatre",)),',
                          familles)
        tmp = pathlib.Path(__file__).with_name(".etalon-tmp-fin-standard.py")
        tmp.write_text(src, encoding="utf-8")
        try:
            r = subprocess.run([sys.executable, "-X", "utf8", str(tmp), "--depuis", bascule],
                               capture_output=True, text=True, encoding="utf-8",
                               errors="replace")
            return r.returncode
        finally:
            tmp.unlink(missing_ok=True)

    print("ETALON — trois cas FABRIQUES, aucun appuye sur un defaut reel\n")
    cas.append(("vocabulaire PERIME (une famille retiree) -> doit rendre 2",
                rejoue('     ("ZZZ_RETIREE_PAR_ETALON",), ()),', BASCULE), 2))
    cas.append(("bascule dans le futur (aucun ecart possible) -> doit rendre 0",
                rejoue('     ("pouce", "cloche", "point f r"), ("neuf sept quatre",)),',
                       "2099-01-01"), 0))
    cas.append(("etat du jour, bascule reelle -> doit rendre 1 (des ecarts mesures)",
                rejoue('     ("pouce", "cloche", "point f r"), ("neuf sept quatre",)),',
                       "2026-11-26"), 1))
    for lib, rc, attendu in cas:
        ok = rc == attendu
        echecs += not ok
        print(f"  {'OK  ' if ok else 'ECHEC'}  rendu {rc}, attendu {attendu}   {lib}")
    print(f"\nCAS JOUES : {len(cas)}   ECHECS : {echecs}")
    sys.exit(0 if not echecs else 2)

# ── LE VOCABULAIRE, releve sur les donnees le 05/12/2026 ────────────────────────────
# (libelle, marqueurs EXIGES tous presents, marqueurs INTERDITS)
# ⭐ L'ordre compte : la premiere famille qui matche gagne, donc du plus precis au plus
#    large. Le STANDARD est en tete.
FAMILLES = [
    ("STANDARD 26/11  « ...point f r, ou sur YouTube : eleveai neuf sept quatre ! »",
     ("neuf sept quatre", "point f r"), ()),
    ("ancien standard « ...Mets un pouce, abonne-toi et active la cloche ! »",
     ("pouce", "cloche", "point f r"), ("neuf sept quatre",)),
    ("fin breve      « ...point f r. Et abonne-toi ! »",
     ("point f r",), ("neuf sept quatre", "cloche", "pouce", "la chaîne")),
    ("fin coach      « ...va sur le coach... abonne-toi a la chaine ! »  (point f r)",
     ("point f r", "la chaîne"), ("neuf sept quatre",)),
    ("fin AROBASE    « ...point fr. Et abonne-toi : arobase eleveai neuf cent... »",
     ("arobase", "point fr"), ("neuf sept quatre",)),
    ("fin coach      « ...point fr. Et abonne-toi a la chaine. »  (point fr COLLE)",
     ("point fr", "la chaîne"), ("neuf sept quatre", "arobase")),
    ("fin nue        « Et si tu veux la suite, abonne-toi a la chaine ! »",
     ("la chaîne",), ("point f r", "point fr", "neuf sept quatre")),
    ("fin ANGLAISE   « ...subscribe to the channel! »",
     ("subscribe",), ()),
]
STANDARD = FAMILLES[0][0]


def classe(t):
    for lib, exiges, interdits in FAMILLES:
        if all(x in t for x in exiges) and not any(x in t for x in interdits):
            return lib
    return None


# ── LES DATES, en UNE passe de git (1 702 subprocess, c'est 4 minutes) ───────────────
def dates_des_fichiers():
    r = subprocess.run(
        ["git", "-C", str(R), "log", "--format=@%ad", "--date=format:%Y-%m-%d",
         "--name-only", "--", "manim/voix"],
        capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        return None
    dates, cur = {}, None
    for ligne in r.stdout.splitlines():
        if ligne.startswith("@"):
            cur = ligne[1:]
        elif ligne.strip() and cur:
            dates.setdefault(pathlib.PurePosixPath(ligne.strip()).name, cur)
    return dates


# ── LE REGISTRE SERVI — ⭐ origin/main, jamais `main` : `git show main:` lit un souvenir
def registre_servi():
    r = subprocess.run(["git", "-C", str(R), "show", "origin/main:lib/videos/videos-r2.json"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        return None, r.stderr.strip()[:160]
    try:
        d = json.loads(r.stdout)
    except Exception as e:
        return None, f"JSON illisible : {e}"
    cles = set(map(str, d)) if isinstance(d, dict) else {str(x.get("id")) for x in d}
    return cles, None


fichiers = sorted(VOIX.glob("*.json"))
print(f"JSON DE VOIX LISTES : {len(fichiers)}   (dossier {VOIX})")
# ⛔⛔ ZERO FICHIER N'EST PAS UNE BONNE NOUVELLE, c'est une panne. Trouve en eprouvant
# cet instrument meme : une copie lancee d'ailleurs a resolu `R` sur un autre dossier,
# a liste 0 JSON, et serait allee annoncer « aucun ecart » si git n'avait pas echoue
# juste apres. ⭐ « Un instrument dit COMBIEN il a regarde » : 0 regarde, ca se REFUSE.
if not fichiers:
    print(f"⛔ ECHEC : aucun JSON de voix sous {VOIX}.")
    print("   ⛔ Ce n'est pas « rien a signaler », c'est « je n'ai rien lu ». Un zero")
    print("      sans son compte ne vaut rien. Verifier le chemin, PUIS relancer.")
    sys.exit(2)

dates = dates_des_fichiers()
if dates is None:
    print("⛔ ECHEC : git log n'a pas repondu — je ne peux pas dater les ecarts.")
    sys.exit(2)
cles, err = registre_servi()
if cles is None:
    print(f"⛔ ECHEC : registre origin/main illisible — {err}")
    print("   ⛔ Sans lui je ne sais pas separer « rattrapable » de « DEJA SERVI »,")
    print("      et c'est la seule chose qui change la decision. Je ne devine pas.")
    sys.exit(2)
print(f"REGISTRE origin/main : {len(cles)} cles lues")

compte = collections.Counter()
exemple, non_classes, illisibles, sans_ecran, ecarts = {}, [], [], 0, []

for f in fichiers:
    try:
        d = json.load(open(f, encoding="utf-8"))
    except Exception as e:
        illisibles.append((f.name, str(e)[:70]))
        continue
    if not isinstance(d, dict):
        illisibles.append((f.name, "racine JSON non-objet"))
        continue
    ks = [k for k in d if "abonne" in k]
    if not ks or not isinstance(d[ks[-1]], str):
        sans_ecran += 1
        continue
    t = d[ks[-1]]
    lib = classe(t)
    if lib is None:
        non_classes.append((f.name, t[:110]))
        compte["(NON CLASSE)"] += 1
        continue
    compte[lib] += 1
    exemple.setdefault(lib, t)
    if lib != STANDARD and dates.get(f.name, "0000-00-00") >= BASCULE:
        ecarts.append((dates.get(f.name, "?"), f.stem, f.stem in cles, lib))

lus = len(fichiers) - len(illisibles)
avec = sum(compte.values())
print(f"FICHIERS LUS : {lus} / {len(fichiers)}   ·   ILLISIBLES : {len(illisibles)}")
print(f"PORTENT UN ECRAN `abonne` : {avec}   ·   sans ecran de fin : {sans_ecran}")
print("⭐ Les « sans ecran » ne sont ni conformes ni fautifs — ils sont HORS mesure.")

print(f"\n{'=' * 78}\nCE QUE JE SAIS RECONNAITRE — {len(FAMILLES)} formulations, relevees sur les donnees")
print(f"{'=' * 78}")
for lib, _, _ in FAMILLES:
    n = compte.get(lib, 0)
    marque = " ⭐ LE STANDARD" if lib == STANDARD else ""
    print(f"  {n:5d}  {lib}{marque}")
nc = compte.get("(NON CLASSE)", 0)
print(f"  {nc:5d}  (NON CLASSE)  ⛔ un fichier qu'on ne sait pas ranger n'est PAS conforme")
for n, t in non_classes[:12]:
    print(f"            {n}\n              « {t} »")
if len(non_classes) > 12:
    print(f"            … et {len(non_classes) - 12} autre(s)")

if illisibles:
    print(f"\n⛔ {len(illisibles)} JSON ILLISIBLE(S) — comptes et nommes, jamais effaces du total :")
    for n, e in illisibles[:10]:
        print(f"     {n} — {e}")

if avec and nc / avec > SEUIL_NON_CLASSE:
    print(f"\n{'=' * 78}")
    print(f"⛔⛔ VERDICT : JE N'AI PAS PU MESURER. {nc} fins sur {avec} "
          f"({100 * nc / avec:.1f} %) sortent de mon vocabulaire.")
    print("    Il s'est perime : une formulation nouvelle est apparue, ou une ancienne a")
    print("    bouge. ⛔ Tout compte rendu ici serait une mesure sur un echantillon que")
    print("    je ne comprends plus. Mettre FAMILLES a jour, PUIS relancer.")
    sys.exit(2)

print(f"\n{'=' * 78}\nLES ECARTS NES DEPUIS LA BASCULE DU {BASCULE}\n{'=' * 78}")
if not ecarts:
    print(f"✅ AUCUN. Les {compte.get(STANDARD, 0)} fins au standard couvrent tout ce qui")
    print(f"   est ne depuis le {BASCULE}.")
    sys.exit(0)

servis = [e for e in ecarts if e[2]]
rattr = [e for e in ecarts if not e[2]]
print(f"  ECARTS : {len(ecarts)}")
print(f"  ⛔⛔ DEJA SERVIS AUX ELEVES : {len(servis)}  — les corriger est une REMISE EN")
print(f"       PRODUCTION (voix + HD + R2), pas un geste de session.")
print(f"  ⭐ pas encore servis       : {len(rattr)}  — rattrapables sans un seul re-rendu.")

par_serie = collections.Counter()
for _, cle, _, _ in ecarts:
    p = cle.split("-")
    par_serie["-".join(p[1:2]) if p[0] in ("terminale", "premiere", "seconde") else p[0]] += 1
print("\n  par serie : " + " · ".join(f"{k} {n}" for k, n in par_serie.most_common()))

print(f"\n  {'date':12s}{'servi':8s}{'cle':46s}sa fin actuelle")
for dt, cle, srv, lib in sorted(ecarts):
    print(f"  {dt:12s}{'SERVI' if srv else '-':8s}{cle:46s}{lib.split('«')[0].strip()}")

print(f"\n⛔ VERDICT : {len(ecarts)} ecart(s) MESURE(S), dont {len(servis)} deja servi(s).")
sys.exit(1)
